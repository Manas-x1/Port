export type TimeScale = 'lin' | 'log-since' | 'log-past' | 'log-future';

export type BeatKind = 'title' | 'line' | 'stamp' | 'big' | 'end';
export type BeatPos = 'c' | 'l' | 'r' | 'bl' | 'br' | 'bc';

export interface Beat {
  /** local chapter range in which the text is on screen */
  a: number;
  b: number;
  kind: BeatKind;
  text: string;
  sub?: string;
  pos?: BeatPos;
  /** scientific fact opened when the beat is clicked */
  fact?: string;
}

export interface Chapter {
  id: string;
  n: string;
  nav: string;
  era: string;
  title: string;
  /** scroll length in viewport heights */
  weight: number;
  /** years relative to the present (negative = past) */
  years: [number, number];
  scale: TimeScale;
  /** local t after which the clock reads infinity */
  infinityAt?: number;
  accent: string;
  beats: Beat[];
  facts: string[];
}

export type Certainty = 'observed' | 'model' | 'theory' | 'speculative';

export interface Fact {
  id: string;
  title: string;
  when: string;
  certainty: Certainty;
  body: string;
  sources: { label: string; url: string }[];
}
