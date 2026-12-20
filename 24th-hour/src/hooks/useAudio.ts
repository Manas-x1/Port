import { useEffect } from 'react';
import { audio } from '@/lib/audio/engine';
import { T } from '@/lib/animation/state';
import { useUI } from '@/lib/store';
import { useTick } from './useScrollProgress';

/**
 * Connects the soundscape to the timeline. Nothing plays until the reader
 * has chosen sound through a click, which also satisfies browser autoplay
 * rules.
 */
export function useAudio() {
  const sound = useUI((s) => s.sound);

  useEffect(() => {
    if (sound && !audio.running) audio.start();
    audio.setMuted(!sound);
  }, [sound]);

  useEffect(() => {
    const onVis = () => audio.suspend(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useTick(() => audio.update(T.u));
}

/** to be called inside a click handler */
export function toggleSound() {
  const { sound, set } = useUI.getState();
  if (!sound) audio.start();
  set({ sound: !sound });
}
