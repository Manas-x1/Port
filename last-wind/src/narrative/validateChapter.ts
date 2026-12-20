/**
 * Dev-time lint for a chapter's story data. OWNER: Narrative.
 * Catches the authoring mistakes that otherwise show up as "nothing happened":
 * a trigger pointing at an id that does not exist, a duplicated beat id, a
 * sequence that takes control away and never gives it back, a gate nobody opens.
 * Returns human-readable warnings; the StoryManager logs them once per load in dev builds.
 */
import type { ChapterInstance, StoryBeat } from '../core/types';
import { CHAPTER_PREFIX, UNPREFIXED_CHAPTER_FLAGS } from './chapterMeta';

export function validateChapterStory(chapter: ChapterInstance): string[] {
  const warnings: string[] = [];
  const beats: readonly StoryBeat[] = chapter.storyBeats;
  const zoneIds = new Set(chapter.zones.map((zone) => zone.id));
  const clothBeatIds = new Set(chapter.route.beats.map((beat) => beat.id));
  const interactIds = new Set(chapter.interactables.map((item) => item.id));
  const prefix = CHAPTER_PREFIX[chapter.id];
  const unprefixed = new Set<string>(UNPREFIXED_CHAPTER_FLAGS[chapter.id] ?? []);

  /** A flag this chapter is responsible for (as opposed to one carried in from an earlier chapter). */
  const ownsFlag = (flag: string): boolean => flag.startsWith(prefix) || unprefixed.has(flag);

  const settableFlags = new Set<string>();
  const milestoneIds = new Set<string>();
  let releasesCloth = false;
  let holdsCloth = false;
  for (const beat of beats) {
    for (const action of beat.do) {
      if (action.type === 'flag') settableFlags.add(action.flag);
      if (action.type === 'milestone') milestoneIds.add(action.id);
      if (action.type === 'cloth-hold') {
        if (action.anchor === null) releasesCloth = true;
        else holdsCloth = true;
      }
    }
  }

  const seen = new Set<string>();
  let hasStart = false;
  let hasComplete = false;

  for (const beat of beats) {
    if (seen.has(beat.id)) warnings.push(`duplicate story beat id "${beat.id}"`);
    seen.add(beat.id);

    const when = beat.when;
    switch (when.type) {
      case 'start':
        hasStart = true;
        if (beat.requiresFlag !== undefined) {
          warnings.push(
            `start beat "${beat.id}" has requiresFlag "${beat.requiresFlag}": it only runs if that flag is already true when the chapter starts`,
          );
        }
        break;
      case 'zone':
        if (!zoneIds.has(when.id)) warnings.push(`beat "${beat.id}" waits for unknown zone "${when.id}"`);
        break;
      case 'cloth-beat':
        if (!clothBeatIds.has(when.beatId)) {
          warnings.push(`beat "${beat.id}" waits for unknown cloth beat "${when.beatId}"`);
        }
        if (beat.requiresFlag !== undefined) {
          // A cloth beat arrives once; if the gate is shut at that moment the trigger is gone for good.
          warnings.push(
            `beat "${beat.id}" gates a cloth-beat trigger on "${beat.requiresFlag}": if the flag is false when the cloth ${when.phase === 'arrived' ? 'arrives' : 'is released'}, the beat never fires`,
          );
        }
        break;
      case 'interact':
        if (!interactIds.has(when.id)) warnings.push(`beat "${beat.id}" waits for unknown interactable "${when.id}"`);
        break;
      case 'milestone':
        // Milestones from earlier chapters (ch1-…, ch2-…) are legitimate cross-chapter triggers.
        if (!milestoneIds.has(when.id) && !/^ch\d-/.test(when.id)) {
          warnings.push(`beat "${beat.id}" waits for milestone "${when.id}" that no beat in this chapter adds`);
        }
        break;
      case 'flag':
        // Flags may legitimately be set by interactables or carried over from earlier chapters.
        break;
    }

    const gate = beat.requiresFlag;
    if (gate !== undefined && ownsFlag(gate) && !settableFlags.has(gate)) {
      warnings.push(`beat "${beat.id}" requires flag "${gate}" that no story beat sets — make sure something else does`);
    }

    let controlOff = false;
    let fadedOut = false;
    let completes = false;
    for (const action of beat.do) {
      switch (action.type) {
        case 'player-control':
          controlOff = !action.enabled;
          break;
        case 'complete-chapter':
          hasComplete = true;
          completes = true;
          break;
        case 'wait':
          if (!(action.seconds >= 0)) warnings.push(`beat "${beat.id}" has a wait with an invalid duration`);
          break;
        case 'fade':
          if (!(action.seconds >= 0)) warnings.push(`beat "${beat.id}" has a fade with an invalid duration`);
          fadedOut = action.opacity > 0.5;
          break;
        case 'milestone':
          if (!action.id.startsWith(prefix)) {
            warnings.push(`beat "${beat.id}" adds milestone "${action.id}" without the chapter prefix "${prefix}"`);
          }
          break;
        case 'flag':
          if (!ownsFlag(action.flag)) {
            warnings.push(
              `beat "${beat.id}" sets flag "${action.flag}" without the chapter prefix "${prefix}" (Restart Chapter clears it with this chapter)`,
            );
          }
          break;
        case 'player-walk':
          if (!controlOff) {
            warnings.push(`beat "${beat.id}" starts a scripted walk while the player still has control — switch control off first`);
          }
          break;
        default:
          break;
      }
    }
    // After complete-chapter the Game owns control and the fade.
    if (controlOff && !completes) {
      warnings.push(
        `beat "${beat.id}" disables player control and never re-enables it (fine if a chained beat does; otherwise the watchdog hands control back after a few seconds)`,
      );
    }
    if (fadedOut && !completes) {
      warnings.push(
        `beat "${beat.id}" ends with the screen faded out (fine if a chained beat fades back in; otherwise the watchdog does after a few seconds)`,
      );
    }
  }

  if (holdsCloth && !releasesCloth) {
    warnings.push('the cloth is held (cloth-hold) and never released: its route stays suspended for the rest of the chapter');
  }

  for (const clothBeat of chapter.route.beats) {
    const flag = clothBeat.requiresFlag;
    if (flag && !settableFlags.has(flag)) {
      // Not necessarily wrong (an interactable or the Player may set it) but worth a look.
      warnings.push(`cloth beat "${clothBeat.id}" requires flag "${flag}" that no story beat sets — make sure something else does`);
    }
  }

  if (!hasStart) warnings.push('chapter has no { type: "start" } beat');
  if (!hasComplete) warnings.push('chapter has no complete-chapter action');
  return warnings;
}
