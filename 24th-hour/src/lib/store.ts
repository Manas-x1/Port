import { create } from 'zustand';

/** Low-frequency UI state. Anything that changes per frame lives in `T`. */
export interface UIState {
  entered: boolean;
  chapter: number;
  shot: number;
  sound: boolean;
  paused: boolean;
  autoplay: boolean;
  cinematic: boolean;
  overview: boolean;
  /** open fact id, or 'list' for the chapter's fact list */
  fact: string | null;
  quality: 'high' | 'low';
  set: (p: Partial<UIState>) => void;
}

export const useUI = create<UIState>((set) => ({
  entered: false,
  chapter: 0,
  shot: 0,
  sound: false,
  paused: false,
  autoplay: false,
  cinematic: false,
  overview: false,
  fact: null,
  quality: 'high',
  set: (p) => set(p),
}));
