'use client';

import { CHAPTERS } from '@/data/chapters';
import { chapterEntry } from '@/lib/animation/timeline';
import { scroller } from '@/lib/animation/scroll';
import { useUI } from '@/lib/store';

/** A discreet rail of chapter marks; labels appear when the rail is hovered or focused. */
export function ChapterNavigation() {
  const chapter = useUI((s) => s.chapter);
  const entered = useUI((s) => s.entered);
  return (
    <nav
      aria-label="Chapters"
      className="chrome group fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col md:flex lg:left-7"
      style={{ opacity: entered ? 1 : 0 }}
    >
      {CHAPTERS.map((c, i) => {
        const on = i === chapter;
        return (
          <button key={c.id} onClick={() => scroller.toU(chapterEntry(i))} aria-current={on ? 'step' : undefined} className="flex h-[22px] items-center gap-3 text-left">
            <span className="block h-px transition-all duration-500" style={{ width: on ? 26 : i === 10 ? 16 : 10, background: on || i === 10 ? 'var(--accent)' : 'rgb(255 255 255 / 0.4)' }} />
            <span className={`label whitespace-nowrap transition-opacity duration-500 group-hover:opacity-80 group-focus-within:opacity-80 ${on ? 'opacity-80' : 'opacity-0'}`}>
              {c.nav}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
