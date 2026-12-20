/**
 * SaveManager — progress + settings persistence (localStorage, key prefix `last-wind:`).
 * OWNER: Audio & UI.
 *
 * Never throws: when storage is unavailable (private mode, sandboxed iframe,
 * quota exceeded) everything silently falls back to an in-memory map so the
 * session still behaves consistently.
 */
import { DEFAULT_SETTINGS } from '../core/defaults';
import type { ChapterId, ISave, QualityLevel, SaveData, Settings } from '../core/types';

const PREFIX = 'last-wind:';
const KEY_SAVE = `${PREFIX}save`;
const KEY_SETTINGS = `${PREFIX}settings`;
const SAVE_VERSION = 1;

const CHAPTER_IDS: readonly ChapterId[] = [
  'crash-site',
  'red-canyons',
  'silent-architecture',
  'forgotten-city',
  'white-fields',
  'great-structure',
  'final-escape',
];
const QUALITY_LEVELS: readonly QualityLevel[] = ['low', 'medium', 'high'];

/** Guards against absurd payloads (hand-edited or corrupted storage). */
const MAX_ENTRIES = 512;
const MAX_KEY_LENGTH = 96;

type Dict = Record<string, unknown>;

const isDict = (value: unknown): value is Dict => typeof value === 'object' && value !== null && !Array.isArray(value);
const isFiniteNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const clamp01 = (value: number): number => (value < 0 ? 0 : value > 1 ? 1 : value);

export class SaveManager implements ISave {
  private storage: Storage | null;
  private readonly memory = new Map<string, string>();
  private readonly removed = new Set<string>();

  constructor() {
    this.storage = SaveManager.probeStorage();
  }

  // ------------------------------------------------------------- progress

  hasSave(): boolean {
    return this.load() !== null;
  }

  load(): SaveData | null {
    const raw = this.read(KEY_SAVE);
    if (raw === null) return null;
    return SaveManager.validateSave(SaveManager.parse(raw));
  }

  save(data: SaveData): void {
    const clean = SaveManager.validateSave(data);
    if (!clean) return; // never persist something we could not load back
    this.write(KEY_SAVE, JSON.stringify(clean));
  }

  clear(): void {
    this.remove(KEY_SAVE);
  }

  // ------------------------------------------------------------- settings

  loadSettings(): Settings {
    const raw = this.read(KEY_SETTINGS);
    const stored = raw === null ? null : SaveManager.parse(raw);
    return SaveManager.sanitiseSettings(stored);
  }

  saveSettings(settings: Settings): void {
    this.write(KEY_SETTINGS, JSON.stringify(SaveManager.sanitiseSettings(settings)));
  }

  // ----------------------------------------------------------- validation

  private static parse(raw: string): unknown {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      return null;
    }
  }

  /** Returns a clean copy, or null if anything about the shape is wrong. */
  private static validateSave(value: unknown): SaveData | null {
    if (!isDict(value)) return null;
    if (value.version !== SAVE_VERSION) return null;

    const chapter = value.chapter;
    if (typeof chapter !== 'string' || !CHAPTER_IDS.includes(chapter as ChapterId)) return null;

    const beatIndex = value.beatIndex;
    if (!isFiniteNumber(beatIndex) || !Number.isInteger(beatIndex) || beatIndex < -1 || beatIndex > 4096) return null;

    if (!isDict(value.flags)) return null;
    const flagEntries = Object.entries(value.flags);
    if (flagEntries.length > MAX_ENTRIES) return null;
    const flags: Record<string, boolean> = {};
    for (const [key, flag] of flagEntries) {
      if (typeof flag !== 'boolean' || key.length === 0 || key.length > MAX_KEY_LENGTH) return null;
      flags[key] = flag;
    }

    if (!Array.isArray(value.milestones) || value.milestones.length > MAX_ENTRIES) return null;
    const milestones: string[] = [];
    for (const entry of value.milestones as unknown[]) {
      if (typeof entry !== 'string' || entry.length === 0 || entry.length > MAX_KEY_LENGTH) return null;
      if (!milestones.includes(entry)) milestones.push(entry);
    }

    let player: SaveData['player'] = null;
    if (value.player !== null && value.player !== undefined) {
      const p = value.player;
      if (!isDict(p) || !isFiniteNumber(p.x) || !isFiniteNumber(p.z) || !isFiniteNumber(p.heading)) return null;
      player = { x: p.x, z: p.z, heading: p.heading };
    }

    const savedAt = isFiniteNumber(value.savedAt) && value.savedAt >= 0 ? value.savedAt : 0;

    return { version: SAVE_VERSION, chapter: chapter as ChapterId, beatIndex, flags, milestones, player, savedAt };
  }

  /** Merges whatever is usable from `value` over the defaults. Always returns a fresh object. */
  private static sanitiseSettings(value: unknown): Settings {
    const out: Settings = { ...DEFAULT_SETTINGS };
    if (!isDict(value)) return out;

    if (typeof value.quality === 'string' && QUALITY_LEVELS.includes(value.quality as QualityLevel)) {
      out.quality = value.quality as QualityLevel;
    }
    if (typeof value.shadows === 'boolean') out.shadows = value.shadows;
    if (typeof value.postFx === 'boolean') out.postFx = value.postFx;
    if (isFiniteNumber(value.masterVolume)) out.masterVolume = clamp01(value.masterVolume);
    if (isFiniteNumber(value.musicVolume)) out.musicVolume = clamp01(value.musicVolume);
    if (isFiniteNumber(value.sfxVolume)) out.sfxVolume = clamp01(value.sfxVolume);
    return out;
  }

  // -------------------------------------------------------------- storage

  private static probeStorage(): Storage | null {
    try {
      if (typeof window === 'undefined') return null;
      const storage = window.localStorage;
      const probe = `${PREFIX}probe`;
      storage.setItem(probe, '1');
      storage.removeItem(probe);
      return storage;
    } catch {
      return null;
    }
  }

  private read(key: string): string | null {
    // Anything written or removed this session wins over what storage says, so a
    // failed write/remove (quota, revoked access) can never resurface stale data.
    if (this.removed.has(key)) return null;
    const cached = this.memory.get(key);
    if (cached !== undefined) return cached;
    if (!this.storage) return null;
    try {
      return this.storage.getItem(key);
    } catch {
      this.storage = null;
      return null;
    }
  }

  private write(key: string, value: string): void {
    this.removed.delete(key);
    this.memory.set(key, value);
    if (!this.storage) return;
    try {
      this.storage.setItem(key, value);
    } catch {
      // Quota exceeded or storage revoked: carry on in memory only.
    }
  }

  private remove(key: string): void {
    this.memory.delete(key);
    this.removed.add(key);
    if (!this.storage) return;
    try {
      this.storage.removeItem(key);
    } catch {
      // ignore
    }
  }
}
