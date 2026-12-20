'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { CHAPTERS } from '@/data/chapters';
import { T, setQuality } from '@/lib/animation/state';
import { useUI } from '@/lib/store';
import { scroller } from '@/lib/animation/scroll';
import { uToProgress } from '@/lib/animation/timeline';
import { useAudio } from '@/hooks/useAudio';
import { ScrollController } from './ScrollController';
import { ExperienceCanvas } from './ExperienceCanvas';
import { Veil } from '@/components/ui/Veil';
import { ChapterTitle } from '@/components/ui/ChapterTitle';
import { Clock } from '@/components/ui/Clock';
import { ChapterNavigation } from '@/components/ui/ChapterNavigation';
import { Controls } from '@/components/ui/CinematicMode';
import { InformationPanel } from '@/components/ui/InformationPanel';
import { TimelineOverview } from '@/components/ui/TimelineOverview';
import { Intro } from '@/components/ui/Intro';
import { Fallback } from '@/components/ui/Fallback';

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

/**
 * Root of the experience: one scroll track, one fixed canvas behind
 * everything, and a thin interface on top. Device capability is decided here,
 * before any scene is built.
 */
export default function Experience() {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const chapter = useUI((s) => s.chapter);
  const cinematic = useUI((s) => s.cinematic);
  const paused = useUI((s) => s.paused);
  useAudio();

  useEffect(() => {
    T.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const tier = small || memory <= 4 ? 'low' : 'high';
    setQuality(tier);
    useUI.getState().set({ quality: tier });
    setWebgl(hasWebGL());
    // development handle for inspecting any moment of the timeline from the console
    if (process.env.NODE_ENV !== 'production') {
      Object.assign(window, { __h24: { T, ui: useUI, tick: () => gsap.ticker.tick(), go: (u: number) => { scroller.toProgress(uToProgress(u), true); scroller.settle(); } } });
    }
  }, []);

  useEffect(() => {
    T.paused = paused;
  }, [paused]);

  if (webgl === null) return null;
  if (!webgl) return <Fallback />;

  return (
    <div className={`ui ${cinematic ? 'cinematic' : ''}`} style={{ '--accent': CHAPTERS[chapter].accent } as CSSProperties}>
      <ScrollController />
      <ExperienceCanvas />
      <Veil />
      <ChapterTitle />
      <Clock />
      <ChapterNavigation />
      <Controls />
      <InformationPanel />
      <TimelineOverview />
      <Intro />
    </div>
  );
}
