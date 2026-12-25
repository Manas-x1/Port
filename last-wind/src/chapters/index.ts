/** Chapter registry. OWNER: Director. */
import type { ChapterFactory, ChapterId } from '../core/types';
import { createCrashSite } from './CrashSite';
import { createFinalEscape } from './FinalEscape';
import { createForgottenCity } from './ForgottenCity';
import { createGreatStructure } from './GreatStructure';
import { createRedCanyons } from './RedCanyons';
import { createSilentArchitecture } from './SilentArchitecture';
import { createWhiteFields } from './WhiteFields';

export const CHAPTER_ORDER: ChapterId[] = [
  'crash-site',
  'red-canyons',
  'silent-architecture',
  'forgotten-city',
  'white-fields',
  'great-structure',
  'final-escape',
];

export const FIRST_CHAPTER: ChapterId = 'crash-site';
export const LAST_CHAPTER: ChapterId = 'final-escape';

/** Only chapters that are actually built are registered. */
export const CHAPTERS: Partial<Record<ChapterId, ChapterFactory>> = {
  'crash-site': createCrashSite,
  'red-canyons': createRedCanyons,
  'silent-architecture': createSilentArchitecture,
  'forgotten-city': createForgottenCity,
  'white-fields': createWhiteFields,
  'great-structure': createGreatStructure,
  'final-escape': createFinalEscape,
};
