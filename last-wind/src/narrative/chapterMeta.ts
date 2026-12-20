/**
 * Chapter bookkeeping shared by the narrative layer.
 * OWNER: Narrative. Pure data + tiny helpers; safe to import from chapters.
 */
import type { ChapterId } from '../core/types';

/** Canonical order of the journey. */
export const CHAPTER_ORDER: readonly ChapterId[] = [
  'crash-site',
  'red-canyons',
  'silent-architecture',
  'forgotten-city',
  'white-fields',
  'great-structure',
  'final-escape',
];

/** Flag / milestone id prefix owned by each chapter (`ch3-doors-open`, `ch3-complete`, …). */
export const CHAPTER_PREFIX: Readonly<Record<ChapterId, string>> = {
  'crash-site': 'ch1-',
  'red-canyons': 'ch2-',
  'silent-architecture': 'ch3-',
  'forgotten-city': 'ch4-',
  'white-fields': 'ch5-',
  'great-structure': 'ch6-',
  'final-escape': 'ch7-',
};

/**
 * Chapter 1 predates the prefix convention: these unprefixed flags belong to it
 * (TECHNICAL_ARCHITECTURE.md §6). Chapters 2–7 must prefix every flag they own.
 */
export const UNPREFIXED_CHAPTER_FLAGS: Readonly<Partial<Record<ChapterId, readonly string[]>>> = {
  'crash-site': ['awake', 'stones-awake', 'found-recorder', 'found-mark'],
};

/** Every "this once-beat has finished" record is stored as a flag starting with this. */
export const BEAT_FLAG_PREFIX = 'beat:';

/**
 * The persisted flag that records a finished `once` beat. Qualified by chapter
 * so two chapters may reuse a beat id (`intro`, `arrive`, …) without blocking
 * each other after a restore.
 */
export function beatDoneFlag(chapter: ChapterId, beatId: string): string {
  return `${BEAT_FLAG_PREFIX}${chapter}/${beatId}`;
}

/** The chapter after `id`, or undefined after the last one. */
export function nextChapter(id: ChapterId): ChapterId | undefined {
  const index = CHAPTER_ORDER.indexOf(id);
  return index >= 0 && index < CHAPTER_ORDER.length - 1 ? CHAPTER_ORDER[index + 1] : undefined;
}

/** 1-based chapter number (1…7). */
export function chapterNumber(id: ChapterId): number {
  return CHAPTER_ORDER.indexOf(id) + 1;
}
