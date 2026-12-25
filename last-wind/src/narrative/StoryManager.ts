/**
 * THE LAST WIND — StoryManager.
 * OWNER: Narrative.
 *
 * Runs a chapter's scripted consequences (`StoryBeat`s): watches triggers
 * (start, flags, cloth beats, zones, interactions, milestones) and plays each
 * triggered beat's action list as a small sequence.
 *
 * Design notes
 * - Sequences are plain state machines advanced from `update(dt)`. Nothing uses
 *   setTimeout, so pausing the game pauses the story, and
 *   `game.debug.simulate()` (a synchronous loop) advances waits correctly.
 * - Awaited actions (shot / player-action / call) hold a `Pending` record. It is
 *   released by the promise settling, by an equivalent synchronous signal
 *   (camera left its shot, `player:woke`), or by a game-time timeout — so a
 *   promise that never resolves cannot stall or leak a sequence.
 * - `generation` increases on every loadChapter()/reset(). Anything started
 *   under an older generation is ignored when it finally reports back.
 * - A `once` beat is blocked from re-triggering for the session as soon as it
 *   fires, but it is only RECORDED as done (flag `beat:<chapter>/<id>`, which
 *   the save picks up with the other flags) when its sequence finishes. A beat
 *   interrupted by quitting therefore replays from its start on Continue
 *   instead of silently losing its remaining actions.
 * - Triggers arriving from other systems' events are queued and start on the
 *   next `update`, never re-entrantly inside the emitter.
 * - `StoryBeat.requiresFlag` gates the trigger. A trigger that occurs while the
 *   flag is false is dropped, except for standing conditions: when the flag later
 *   becomes true, a beat whose flag / milestone already holds, or whose zone the
 *   player is standing in, fires at that moment.
 * - Flags and milestones live for the whole journey (the Game carries them from
 *   chapter to chapter). "Has this chapter begun?" is answered per chapter, from
 *   that chapter's own milestones; done-beat records are qualified by chapter id.
 * - Whatever the story switches off — player control, the explorer's visibility,
 *   a held cloth, a look target, a fade to black — it switches back on if the
 *   sequence is cancelled or forgets to.
 */
import type { Vector3 } from 'three';
import type {
  ChapterInstance,
  GameContext,
  IStory,
  PlayerAction,
  StoryAction,
  StoryBeat,
  TriggerZone,
} from '../core/types';
import { BEAT_FLAG_PREFIX, CHAPTER_PREFIX, UNPREFIXED_CHAPTER_FLAGS, beatDoneFlag } from './chapterMeta';
import { validateChapterStory } from './validateChapter';

/** A zone is left only once the player is this far outside its radius (stops edge flicker). */
const ZONE_EXIT_MARGIN = 0.75;
/** Fallback blend lengths used to bound a shot whose blendIn/blendOut are left to the camera's defaults. */
const SHOT_BLEND_FALLBACK = 4;
const SHOT_TIMEOUT_MARGIN = 3;
/** Game-time seconds after which an awaited action is given up on. */
const PLAYER_ACTION_TIMEOUT = 20;
const PLAYER_WALK_TIMEOUT = 30;
/** A fade is given its own length plus this before the story stops waiting for the UI. */
const FADE_TIMEOUT_MARGIN = 2;
const CALL_TIMEOUT = 120;
/** IPlayer.walkTo's default stop distance, and the slack allowed when polling for arrival. */
const WALK_STOP_DEFAULT = 0.4;
const WALK_STOP_SLACK = 0.05;
/** If the story has taken control away and nothing is running for this long, control is handed back. */
const CONTROL_WATCHDOG_SECONDS = 3;
/** Blend used when re-applying ambient state on Continue (near-instant, hidden by the fade-in). */
const RESTORE_BLEND = 0.25;

type PendingKind = 'shot' | 'player-action' | 'player-walk' | 'fade' | 'call';

interface Pending {
  kind: PendingKind;
  settled: boolean;
  /** Game-time seconds left before we stop waiting. */
  timeout: number;
  /** shot: the camera was seen inside a shot after we asked for one. */
  sawInShot: boolean;
  /** player-action: which action is awaited. */
  action: PlayerAction | null;
  /** player-walk: where the explorer is going, and how close counts as arrived. */
  walkTarget: Vector3 | null;
  walkStop: number;
}

interface Sequence {
  beat: StoryBeat;
  /** Index of the next action to run. */
  index: number;
  /** Remaining seconds of the current `wait`. */
  wait: number;
  pending: Pending | null;
  /** True until the sequence has been stepped once (it gets no time budget on its first frame). */
  fresh: boolean;
  /** This sequence switched player control off and has not switched it back on. */
  holdsControl: boolean;
}

type BeginMode = 'none' | 'fresh' | 'resume';

const clamp01 = (value: number): number => (value < 0 ? 0 : value > 1 ? 1 : value);

const NO_BEATS: readonly StoryBeat[] = [];
const NO_ZONES: readonly TriggerZone[] = [];

export class StoryManager implements IStory {
  private readonly ctx: GameContext;

  /** Null-prototype store so flag names like "constructor" behave. Same object for the manager's lifetime. */
  private readonly flagStore: Record<string, boolean> = Object.create(null) as Record<string, boolean>;
  private readonly milestoneList: string[] = [];
  private readonly milestoneSet = new Set<string>();

  private chapter: ChapterInstance | null = null;
  private beats: readonly StoryBeat[] = NO_BEATS;
  private zones: readonly TriggerZone[] = NO_ZONES;

  /** Ids of zones the player is currently inside. */
  private readonly inside = new Set<string>();
  /** `once` beats that have fired this session (running or finished). */
  private readonly fired = new Set<string>();
  /** Triggered beats waiting for the next update. */
  private readonly queue: StoryBeat[] = [];
  private readonly sequences: Sequence[] = [];
  private unsubscribers: Array<() => void> = [];

  private generation = 0;
  private beginMode: BeginMode = 'none';
  /** The story (some sequence, running or finished) has left player control switched off. */
  private controlHeld = false;
  private controlIdle = 0;
  /** A complete-chapter action has run; the Game owns what happens next. */
  private chapterCompleted = false;
  /** Things the story has switched away from their defaults and must put back if it is cancelled. */
  private playerHidden = false;
  private clothHeld = false;
  private lookSet = false;
  /** The story has left the screen (mostly) faded out. */
  private fadedOut = false;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
  }

  // ------------------------------------------------------------------ IStory

  get flags(): Readonly<Record<string, boolean>> {
    return this.flagStore;
  }

  get milestones(): readonly string[] {
    return this.milestoneList;
  }

  /** Ids of the beats whose sequences are running right now (debug / QA). */
  get activeBeatIds(): string[] {
    return this.sequences.map((sequence) => sequence.beat.id);
  }

  loadChapter(chapter: ChapterInstance, restored?: { flags: Record<string, boolean>; milestones: string[] }): void {
    this.cancelRunning();

    this.chapter = chapter;
    this.beats = chapter.storyBeats;
    this.zones = chapter.zones;

    let begun = false;
    if (restored) {
      // A save is the whole truth: replace, silently.
      this.clearFlags();
      for (const key of Object.keys(restored.flags)) {
        if (restored.flags[key] === true) this.flagStore[key] = true;
      }
      this.clearMilestones();
      for (const id of restored.milestones) {
        if (!this.milestoneSet.has(id)) {
          this.milestoneSet.add(id);
          this.milestoneList.push(id);
        }
      }
      begun = this.chapterBegun(chapter);
    } else {
      // A fresh start of this chapter: keep what earlier chapters left behind
      // (discoveries carry through the whole journey), forget what this chapter owns.
      this.forgetChapterState(chapter);
    }

    this.beginMode = begun ? 'resume' : 'fresh';
    this.subscribe();

    if (import.meta.env?.DEV) {
      for (const warning of validateChapterStory(chapter)) {
        console.warn(`[story] ${chapter.id}: ${warning}`);
      }
    }
  }

  setFlag(flag: string, value: boolean = true): void {
    const current = this.flagStore[flag] === true;
    if (current === value) return;
    this.flagStore[flag] = value;
    this.ctx.events.emit('story:flag', { flag, value });
    if (!value) return;
    const beats = this.beats;
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (when.type === 'flag' && when.flag === flag) this.trigger(beats[i]);
    }
    // A gate has opened: beats that were waiting on this flag fire now if their condition already stands.
    for (let i = 0; i < beats.length; i++) {
      const beat = beats[i];
      if (beat.requiresFlag !== flag) continue;
      const when = beat.when;
      if (
        (when.type === 'flag' && this.getFlag(when.flag)) ||
        (when.type === 'milestone' && this.milestoneSet.has(when.id)) ||
        (when.type === 'zone' && this.inside.has(when.id))
      ) {
        this.trigger(beat);
      }
    }
  }

  getFlag(flag: string): boolean {
    return this.flagStore[flag] === true;
  }

  addMilestone(id: string): void {
    if (this.milestoneSet.has(id)) return;
    this.milestoneSet.add(id);
    this.milestoneList.push(id);
    this.ctx.events.emit('story:milestone', { id });
    const beats = this.beats;
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (when.type === 'milestone' && when.id === id) this.trigger(beats[i]);
    }
  }

  hasMilestone(id: string): boolean {
    return this.milestoneSet.has(id);
  }

  reset(): void {
    this.cancelRunning();
    this.chapter = null;
    this.beats = NO_BEATS;
    this.zones = NO_ZONES;
    this.beginMode = 'none';
    this.clearFlags();
    this.clearMilestones();
  }

  dispose(): void {
    this.reset();
  }

  // ------------------------------------------------------------------ update

  update(dt: number): void {
    if (!this.chapter) return;
    const generation = this.generation;

    if (this.beginMode !== 'none') {
      const mode = this.beginMode;
      this.beginMode = 'none';
      this.begin(mode);
      if (generation !== this.generation) return;
    }

    this.updateZones();
    if (generation !== this.generation) return;

    // Beats triggered since the last update (events from other systems, zones, start) begin now,
    // so their first instant actions land this frame. Beats triggered while stepping begin next frame.
    this.startQueued();
    this.stepSequences(dt, generation);
    if (generation !== this.generation) return;

    this.watchControl(dt);
  }

  // ----------------------------------------------------------- chapter setup

  /** Stops everything that is running and drops every subscription. Never leaves the player without control. */
  private cancelRunning(): void {
    this.generation++;
    for (const off of this.unsubscribers) off();
    this.unsubscribers = [];

    let heldControl = this.controlHeld;
    for (const sequence of this.sequences) {
      if (sequence.holdsControl) heldControl = true;
      sequence.pending = null;
    }
    this.sequences.length = 0;
    this.queue.length = 0;
    this.fired.clear();
    this.inside.clear();
    this.controlHeld = false;
    this.controlIdle = 0;
    this.chapterCompleted = false;

    if (heldControl) this.giveControlBack();
    this.releaseStoryHolds();
  }

  /** Puts back the explorer's visibility, the cloth's freedom and the head-look if the story changed them. */
  private releaseStoryHolds(): void {
    const hidden = this.playerHidden;
    const held = this.clothHeld;
    const looking = this.lookSet;
    this.playerHidden = false;
    this.clothHeld = false;
    this.lookSet = false;
    this.fadedOut = false; // the Game runs its own fade on every chapter load
    try {
      if (hidden) this.ctx.player.setVisible(true);
      if (looking) this.ctx.player.lookAt(null);
      if (held) this.ctx.cloth.holdAt(null);
    } catch (error) {
      console.error('[story] could not release story-held state', error);
    }
  }

  private subscribe(): void {
    const events = this.ctx.events;
    this.unsubscribers.push(
      events.on('cloth:beat-arrived', ({ beat }) => this.onClothBeat(beat.id, 'arrived')),
      events.on('cloth:beat-released', ({ beat }) => this.onClothBeat(beat.id, 'released')),
      events.on('interact:used', ({ id }) => this.onInteract(id)),
      events.on('player:woke', () => this.onPlayerWoke()),
    );
  }

  /** First update after loadChapter: every other system has finished its own chapter setup by now. */
  private begin(mode: BeginMode): void {
    const beats = this.beats;
    if (mode === 'resume') {
      this.restoreAmbience();
      this.giveControlBack();
      // The wake-up sequence is not replayed on Continue, but the explorer must never be left
      // lying down with no way to stand (e.g. the menu backdrop pose surviving the restore).
      try {
        if (this.ctx.player.state === 'lying') this.track(this.ctx.player.play('wake'), null, 'resume', 'wake');
      } catch (error) {
        console.error('[story] could not stand the explorer up on resume', error);
      }
    } else {
      for (let i = 0; i < beats.length; i++) {
        if (beats[i].when.type === 'start') this.trigger(beats[i]);
      }
    }
    // Conditions that already hold (carried over from a save or an earlier chapter) still count:
    // an unfinished beat waiting on them fires now.
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (beats[i].once === false) continue;
      if (when.type === 'flag' && this.getFlag(when.flag)) this.trigger(beats[i]);
      else if (when.type === 'milestone' && this.milestoneSet.has(when.id)) this.trigger(beats[i]);
    }
  }

  /**
   * Continue: the wake-up is not replayed, but the state the skipped and finished
   * beats established is put back so the chapter resumes in the right mood.
   * - A start beat that never finished (quit mid-opening) has its flags and
   *   milestones applied, so nothing downstream waits on them forever.
   * - Finished beats (and those start beats) re-apply their ambient actions —
   *   wind profile, atmosphere, music level, camera framing, explorer confidence and
   *   visibility, cloth temperament and hold — in declaration order.
   *   So does a beat that provably got going before the save (one of its own milestones is
   *   recorded) even if it never finished: its mood belongs to the saved moment.
   * Presentation (cards, shots, gusts, sounds, animations, calls) is never replayed.
   */
  private restoreAmbience(): void {
    const chapter = this.chapter;
    if (!chapter) return;
    const beats = this.beats;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < beats.length; i++) {
        const beat = beats[i];
        const isStart = beat.when.type === 'start';
        if ((pass === 0) !== isStart) continue; // start beats first, then the rest
        const done = this.getFlag(beatDoneFlag(chapter.id, beat.id));
        if (!done && !isStart && !this.reachedOwnMilestone(beat)) continue;

        for (const action of beat.do) {
          try {
            if (isStart && !done) {
              if (action.type === 'flag') this.setFlag(action.flag, action.value ?? true);
              else if (action.type === 'milestone') this.addMilestone(action.id);
            }
            switch (action.type) {
              case 'wind-profile':
                this.ctx.wind.setProfile(action.profile, RESTORE_BLEND);
                break;
              case 'atmosphere':
                this.ctx.atmosphere.adjust(action.partial, RESTORE_BLEND);
                break;
              case 'music':
                this.ctx.audio.setMusicIntensity(action.intensity, 2);
                break;
              case 'player-confidence':
                this.ctx.player.confidence = clamp01(action.value);
                break;
              case 'cloth-temperament':
                this.ctx.cloth.temperament = clamp01(action.value);
                break;
              case 'camera-framing':
                this.ctx.camera.setFraming(action.framing, RESTORE_BLEND);
                break;
              case 'player-visible':
                this.ctx.player.setVisible(action.visible);
                this.playerHidden = !action.visible;
                break;
              case 'cloth-hold':
                this.ctx.cloth.holdAt(action.anchor);
                this.clothHeld = action.anchor !== null;
                break;
              default:
                break;
            }
          } catch (error) {
            console.error(`[story] restoring "${beat.id}" (${action.type}) failed`, error);
          }
        }

        if (isStart) {
          if (beat.once !== false) this.fired.add(beat.id);
          if (!done) this.flagStore[beatDoneFlag(chapter.id, beat.id)] = true;
        }
      }
    }
  }

  /** True if a milestone this beat adds is already recorded, i.e. the beat ran at least that far. */
  private reachedOwnMilestone(beat: StoryBeat): boolean {
    for (const action of beat.do) {
      if (action.type === 'milestone' && this.milestoneSet.has(action.id)) return true;
    }
    return false;
  }

  /** True if the restored milestones show this chapter has already been started. */
  private chapterBegun(chapter: ChapterInstance): boolean {
    if (this.milestoneList.length === 0) return false;
    const prefix = CHAPTER_PREFIX[chapter.id];
    const owned = this.collectOwnedMilestones(chapter);
    for (const id of this.milestoneList) {
      if (id.startsWith(prefix) || owned.has(id)) return true;
    }
    return false;
  }

  private collectOwnedMilestones(chapter: ChapterInstance): Set<string> {
    const owned = new Set<string>();
    for (const beat of chapter.storyBeats) {
      for (const action of beat.do) {
        if (action.type === 'milestone') owned.add(action.id);
      }
    }
    return owned;
  }

  /** Fresh start: drop this chapter's flags, done-beat records and milestones; keep everyone else's. */
  private forgetChapterState(chapter: ChapterInstance): void {
    const prefix = CHAPTER_PREFIX[chapter.id];
    const beatPrefix = `${BEAT_FLAG_PREFIX}${chapter.id}/`;

    const ownedFlags = new Set<string>(UNPREFIXED_CHAPTER_FLAGS[chapter.id] ?? []);
    for (const beat of chapter.storyBeats) {
      for (const action of beat.do) {
        if (action.type === 'flag') ownedFlags.add(action.flag);
      }
    }
    for (const clothBeat of chapter.route.beats) {
      if (clothBeat.requiresFlag) ownedFlags.add(clothBeat.requiresFlag);
    }
    for (const key of Object.keys(this.flagStore)) {
      if (ownedFlags.has(key) || key.startsWith(prefix) || key.startsWith(beatPrefix)) delete this.flagStore[key];
    }

    const ownedMilestones = this.collectOwnedMilestones(chapter);
    let write = 0;
    for (let read = 0; read < this.milestoneList.length; read++) {
      const id = this.milestoneList[read];
      if (id.startsWith(prefix) || ownedMilestones.has(id)) {
        this.milestoneSet.delete(id);
      } else {
        this.milestoneList[write++] = id;
      }
    }
    this.milestoneList.length = write;
  }

  private clearFlags(): void {
    for (const key of Object.keys(this.flagStore)) delete this.flagStore[key];
  }

  private clearMilestones(): void {
    this.milestoneList.length = 0;
    this.milestoneSet.clear();
  }

  // ---------------------------------------------------------------- triggers

  private trigger(beat: StoryBeat): void {
    const chapter = this.chapter;
    if (!chapter) return;
    if (beat.requiresFlag !== undefined && !this.getFlag(beat.requiresFlag)) return;
    const once = beat.once !== false;
    if (once && (this.fired.has(beat.id) || this.getFlag(beatDoneFlag(chapter.id, beat.id)))) return;
    if (this.isActive(beat)) return; // a repeatable beat never overlaps itself
    if (once) this.fired.add(beat.id);
    this.queue.push(beat);
  }

  private isActive(beat: StoryBeat): boolean {
    for (let i = 0; i < this.queue.length; i++) if (this.queue[i] === beat) return true;
    for (let i = 0; i < this.sequences.length; i++) if (this.sequences[i].beat === beat) return true;
    return false;
  }

  private onClothBeat(beatId: string, phase: 'arrived' | 'released'): void {
    const beats = this.beats;
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (when.type === 'cloth-beat' && when.beatId === beatId && when.phase === phase) this.trigger(beats[i]);
    }
  }

  private onInteract(id: string): void {
    const beats = this.beats;
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (when.type === 'interact' && when.id === id) this.trigger(beats[i]);
    }
  }

  private onZoneEnter(id: string): void {
    const beats = this.beats;
    for (let i = 0; i < beats.length; i++) {
      const when = beats[i].when;
      if (when.type === 'zone' && when.id === id) this.trigger(beats[i]);
    }
  }

  /** `player:woke` is a synchronous stand-in for the 'wake' action's promise. */
  private onPlayerWoke(): void {
    for (let i = 0; i < this.sequences.length; i++) {
      const pending = this.sequences[i].pending;
      if (pending && pending.kind === 'player-action' && pending.action === 'wake') pending.settled = true;
    }
  }

  // ------------------------------------------------------------------- zones

  private updateZones(): void {
    const zones = this.zones;
    if (zones.length === 0) return;
    const generation = this.generation;
    const position = this.ctx.player.position;
    const px = position.x;
    const pz = position.z;
    for (let i = 0; i < zones.length; i++) {
      const zone = zones[i];
      const dx = px - zone.center.x;
      const dz = pz - zone.center.z;
      const distanceSq = dx * dx + dz * dz;
      if (this.inside.has(zone.id)) {
        const exit = zone.radius + ZONE_EXIT_MARGIN;
        if (distanceSq > exit * exit) {
          this.inside.delete(zone.id);
          this.ctx.events.emit('zone:exit', { id: zone.id });
        }
      } else if (distanceSq <= zone.radius * zone.radius && (zone.reach === undefined || Math.abs(position.y - zone.center.y) <= zone.reach)) {
        this.inside.add(zone.id);
        this.ctx.events.emit('zone:enter', { id: zone.id });
        if (generation !== this.generation) return; // a listener changed chapter
        this.onZoneEnter(zone.id);
      }
      if (generation !== this.generation) return;
    }
  }

  // --------------------------------------------------------------- sequencer

  private startQueued(): void {
    if (this.queue.length === 0) return;
    for (let i = 0; i < this.queue.length; i++) {
      this.sequences.push({
        beat: this.queue[i],
        index: 0,
        wait: 0,
        pending: null,
        fresh: true,
        holdsControl: false,
      });
    }
    this.queue.length = 0;
  }

  private stepSequences(dt: number, generation: number): void {
    const sequences = this.sequences;
    let finishedAny = false;
    for (let i = 0; i < sequences.length; i++) {
      const sequence = sequences[i];
      let finished: boolean;
      try {
        finished = this.step(sequence, dt, generation);
      } catch (error) {
        // The interpreter itself failed (should not happen; actions are guarded individually).
        console.error(`[story] beat "${sequence.beat.id}" aborted`, error);
        if (generation !== this.generation) return;
        this.abort(sequence);
        finished = true;
      }
      if (generation !== this.generation) return; // loadChapter()/reset() ran inside an action
      if (finished) {
        sequence.index = -1;
        finishedAny = true;
      }
    }
    if (!finishedAny) return;
    let write = 0;
    for (let read = 0; read < sequences.length; read++) {
      if (sequences[read].index >= 0) sequences[write++] = sequences[read];
    }
    sequences.length = write;
  }

  /** Advances one sequence as far as it can go this frame. Returns true when it has finished. */
  private step(sequence: Sequence, dt: number, generation: number): boolean {
    let budget = sequence.fresh ? 0 : dt;
    sequence.fresh = false;
    const actions = sequence.beat.do;

    for (;;) {
      if (sequence.wait > 0) {
        if (sequence.wait > budget) {
          sequence.wait -= budget;
          return false;
        }
        budget -= sequence.wait;
        sequence.wait = 0;
      }

      const pending = sequence.pending;
      if (pending) {
        if (!this.pendingDone(pending, dt, sequence.beat.id)) return false;
        sequence.pending = null;
      }

      if (sequence.index >= actions.length) {
        this.finish(sequence);
        return true;
      }

      const action = actions[sequence.index++];
      try {
        this.run(sequence, action);
      } catch (error) {
        // One bad action must not stall the story: log it and carry on with the next one.
        console.error(`[story] beat "${sequence.beat.id}" action "${action.type}" failed`, error);
      }
      if (generation !== this.generation) return false;
    }
  }

  private pendingDone(pending: Pending, dt: number, beatId: string): boolean {
    if (pending.settled) return true;
    if (pending.kind === 'shot') {
      const inShot = this.ctx.camera.inShot;
      if (inShot) pending.sawInShot = true;
      else if (pending.sawInShot) return true; // the camera has let go; same thing as the promise resolving
    } else if (pending.kind === 'player-walk' && pending.walkTarget) {
      const position = this.ctx.player.position;
      const dx = position.x - pending.walkTarget.x;
      const dz = position.z - pending.walkTarget.z;
      if (dx * dx + dz * dz <= pending.walkStop * pending.walkStop) return true; // arrived
    }
    pending.timeout -= dt;
    if (pending.timeout <= 0) {
      // A fade is real-time UI: running out its game-time bound is normal under debug.simulate(), not a fault.
      if (pending.kind !== 'fade') {
        console.warn(`[story] beat "${beatId}": awaited ${pending.kind} never finished — continuing`);
      }
      return true;
    }
    return false;
  }

  private finish(sequence: Sequence): void {
    const chapter = this.chapter;
    if (chapter && sequence.beat.once !== false) {
      this.setFlag(beatDoneFlag(chapter.id, sequence.beat.id), true);
    }
  }

  /** A sequence died: make sure it does not take the player's control with it. */
  private abort(sequence: Sequence): void {
    sequence.pending = null;
    if (!sequence.holdsControl) return;
    sequence.holdsControl = false;
    for (let i = 0; i < this.sequences.length; i++) {
      if (this.sequences[i] !== sequence && this.sequences[i].holdsControl) return; // another beat still wants it off
    }
    this.giveControlBack();
  }

  private giveControlBack(): void {
    this.controlHeld = false;
    this.controlIdle = 0;
    try {
      this.ctx.player.controlEnabled = true;
    } catch (error) {
      console.error('[story] could not restore player control', error);
    }
  }

  /**
   * Safety net: control was switched off (or the screen faded out), nothing is running any more,
   * and nobody switched it back on.
   */
  private watchControl(dt: number): void {
    if ((!this.controlHeld && !this.fadedOut) || this.chapterCompleted) {
      this.controlIdle = 0;
      return;
    }
    if (this.sequences.length > 0 || this.queue.length > 0) {
      this.controlIdle = 0;
      return;
    }
    this.controlIdle += dt;
    if (this.controlIdle >= CONTROL_WATCHDOG_SECONDS) {
      if (this.controlHeld) {
        console.warn('[story] player control was left disabled with no story sequence running — restoring it');
        this.giveControlBack();
      }
      if (this.fadedOut) {
        console.warn('[story] the screen was left faded out with no story sequence running — fading back in');
        this.fadedOut = false;
        this.controlIdle = 0;
        try {
          this.track(this.ctx.ui.fadeTo(0, 1.5), null, 'watchdog', 'fade');
        } catch (error) {
          console.error('[story] could not fade back in', error);
        }
      }
    }
  }

  // ----------------------------------------------------------------- actions

  private run(sequence: Sequence, action: StoryAction): void {
    const ctx = this.ctx;
    switch (action.type) {
      case 'wait':
        sequence.wait = action.seconds > 0 ? action.seconds : 0;
        break;

      case 'card':
        ctx.events.emit('story:card', {
          title: action.title,
          subtitle: action.subtitle,
          duration: action.duration,
          style: action.style,
        });
        break;

      case 'shot': {
        const shot = action.shot;
        const promise = ctx.camera.playShot(shot);
        if (action.wait === false) {
          this.track(promise, null, sequence.beat.id, 'shot');
        } else {
          const length =
            (shot.blendIn ?? SHOT_BLEND_FALLBACK) + Math.max(0, shot.hold) + (shot.blendOut ?? SHOT_BLEND_FALLBACK);
          this.awaitPromise(sequence, 'shot', length + SHOT_TIMEOUT_MARGIN, promise);
        }
        break;
      }

      case 'gust':
        ctx.wind.triggerGust(action.power, action.duration, action.heading);
        break;

      case 'flag':
        this.setFlag(action.flag, action.value ?? true);
        break;

      case 'milestone':
        this.addMilestone(action.id);
        break;

      case 'cloth-react':
        ctx.cloth.react(action.kind, action.target);
        break;

      case 'cloth-temperament':
        ctx.cloth.temperament = clamp01(action.value);
        break;

      case 'cloth-hold':
        ctx.cloth.holdAt(action.anchor);
        this.clothHeld = action.anchor !== null;
        break;

      case 'fade': {
        const seconds = action.seconds > 0 ? action.seconds : 0;
        this.fadedOut = action.opacity > 0.5;
        this.controlIdle = 0;
        const promise = ctx.ui.fadeTo(action.opacity, seconds);
        if (action.wait === false) {
          this.track(promise, null, sequence.beat.id, 'fade');
        } else {
          // ui.fadeTo runs on real time; the game-time bound keeps a paused or stalled UI from hanging the story.
          this.awaitPromise(sequence, 'fade', seconds + FADE_TIMEOUT_MARGIN, promise);
        }
        break;
      }

      case 'camera-framing':
        ctx.camera.setFraming(action.framing, action.blend);
        break;

      case 'wind-profile':
        ctx.wind.setProfile(action.profile, action.blend);
        break;

      case 'atmosphere':
        ctx.atmosphere.adjust(action.partial, action.blend);
        break;

      case 'sound':
        ctx.audio.play(action.id);
        break;

      case 'music':
        ctx.audio.setMusicIntensity(action.intensity, action.blend);
        break;

      case 'player-control':
        ctx.player.controlEnabled = action.enabled;
        sequence.holdsControl = !action.enabled;
        this.controlHeld = !action.enabled;
        this.controlIdle = 0;
        break;

      case 'player-action': {
        const promise = ctx.player.play(action.action);
        if (action.wait === false) {
          this.track(promise, null, sequence.beat.id, 'player-action');
        } else {
          const pending = this.awaitPromise(sequence, 'player-action', PLAYER_ACTION_TIMEOUT, promise);
          pending.action = action.action;
        }
        break;
      }

      case 'player-confidence':
        ctx.player.confidence = clamp01(action.value);
        break;

      case 'player-look':
        ctx.player.lookAt(action.target);
        this.lookSet = action.target !== null;
        break;

      case 'player-walk': {
        const promise = ctx.player.walkTo(action.target, { sprint: action.sprint, stopDistance: action.stopDistance });
        if (action.wait === false) {
          this.track(promise, null, sequence.beat.id, 'player-walk');
        } else {
          const pending = this.awaitPromise(sequence, 'player-walk', PLAYER_WALK_TIMEOUT, promise);
          pending.walkTarget = action.target;
          pending.walkStop = (action.stopDistance ?? WALK_STOP_DEFAULT) + WALK_STOP_SLACK;
        }
        break;
      }

      case 'player-visible':
        ctx.player.setVisible(action.visible);
        this.playerHidden = !action.visible;
        break;

      case 'call': {
        const result = action.fn(ctx); // a synchronous throw is caught by step()
        if (result && typeof (result as Promise<void>).then === 'function') {
          this.awaitPromise(sequence, 'call', CALL_TIMEOUT, result as Promise<void>);
        }
        break;
      }

      case 'complete-chapter': {
        const chapter = this.chapter;
        if (!chapter) break;
        this.chapterCompleted = true;
        ctx.events.emit('chapter:complete', { id: chapter.id, next: action.next, through: action.through });
        break;
      }

      default: {
        const unknown: never = action;
        console.warn('[story] unknown action', unknown);
      }
    }
  }

  /** Makes the sequence wait for `promise`, bounded by `timeout` seconds of game time. */
  private awaitPromise(sequence: Sequence, kind: PendingKind, timeout: number, promise: Promise<void>): Pending {
    const pending: Pending = {
      kind,
      settled: false,
      timeout,
      sawInShot: false,
      action: null,
      walkTarget: null,
      walkStop: 0,
    };
    sequence.pending = pending;
    this.track(promise, pending, sequence.beat.id, kind);
    return pending;
  }

  /**
   * Watches a promise owned by another system. The pending record (if any) is
   * released when it settles; a rejection is logged, never thrown. If the
   * chapter has changed in the meantime the record is an orphan and nothing happens.
   */
  private track(promise: Promise<void>, pending: Pending | null, beatId: string, label: string): void {
    const generation = this.generation;
    Promise.resolve(promise).then(
      () => {
        if (pending) pending.settled = true;
      },
      (error: unknown) => {
        if (pending) pending.settled = true;
        if (generation === this.generation) console.error(`[story] beat "${beatId}": ${label} failed`, error);
      },
    );
  }
}
