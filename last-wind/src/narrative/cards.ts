/**
 * Every word the game ever puts on screen during play (NARRATIVE_BIBLE.md §9).
 * OWNER: Narrative. Chapters must take their card text from here instead of
 * typing it, so the whole script stays in one place: a title, seven chapter
 * cards and one sentence.
 *
 * Usage in a story beat — either form:
 *   chapterCard('red-canyons')                          // a ready-made StoryAction
 *   { type: 'card', ...CHAPTER_CARDS['red-canyons'] }   // the same thing, spelled out
 */
import type { CardStyle, ChapterId, StoryAction } from '../core/types';

export interface CardText {
  title?: string;
  subtitle?: string;
  /** Seconds on screen. */
  duration?: number;
  /** How the UI sets it: 'title' (the game's name), 'chapter' (numeral + place), 'line' (the one sentence). */
  style?: CardStyle;
}

/** The `card` member of StoryAction. */
export type CardAction = Extract<StoryAction, { type: 'card' }>;

/** The game's title. Belongs to the main menu; kept here so the words live in one file. */
export const TITLE_CARD: CardText = { title: 'THE LAST WIND', duration: 6, style: 'title' };

/**
 * Quiet chapter cards: numeral as the title, name as the subtitle (the form
 * Chapter 1 ships with). Shown a few seconds after control is given, never over
 * a camera shot, and only in the place they name.
 */
export const CHAPTER_CARDS: Readonly<Record<ChapterId, CardText>> = {
  'crash-site': { title: 'I', subtitle: 'The Crash', duration: 4.5, style: 'chapter' },
  'red-canyons': { title: 'II', subtitle: 'The Red Canyons', duration: 4.5, style: 'chapter' },
  'silent-architecture': { title: 'III', subtitle: 'The Silent Architecture', duration: 4.5, style: 'chapter' },
  'forgotten-city': { title: 'IV', subtitle: 'The Forgotten City', duration: 4.5, style: 'chapter' },
  'white-fields': { title: 'V', subtitle: 'The White Fields', duration: 4.5, style: 'chapter' },
  'great-structure': { title: 'VI', subtitle: 'The Great Structure', duration: 4.5, style: 'chapter' },
  'final-escape': { title: 'VII', subtitle: 'The Way Out', duration: 4.5, style: 'chapter' },
};

/** The only sentence in the game. Shown over the planet from orbit, just before the credits. */
export const CLOSING_CARD: CardText = { subtitle: 'The wind knows the way.', duration: 8, style: 'line' };

/**
 * Not story text: what the Game shows when a chapter completes and the next one
 * is not built yet. Kept here so that even the stop-gap wording has one home.
 */
export const ROAD_AHEAD_CARD: CardText = { title: 'The wind goes on', subtitle: 'To be continued', duration: 5, style: 'line' };

/** The chapter card of `chapter` as a story action. */
export function chapterCard(chapter: ChapterId): CardAction {
  return { type: 'card', ...CHAPTER_CARDS[chapter] };
}

/** The closing sentence as a story action (Chapter 7, over the orbit view). */
export function closingCard(): CardAction {
  return { type: 'card', ...CLOSING_CARD };
}
