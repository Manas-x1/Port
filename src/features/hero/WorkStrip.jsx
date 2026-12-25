/** WorkStrip.jsx — a slow strip of the work along the bottom of the hero. Every picture opens its project */
import React from 'react';
import catalog from 'virtual:catalog';
import ProjectLink from '../../ui/ProjectLink';
import useInView from '../../hooks/useInView';

const PICKS = [
  'ebb', 'night-shift', 'hollow', 'kaliya-daman', 'first-day-of-spring', 'paper-craft-shader', 'night-bazaar', 'phone-booth', 'shiv-mahapuran', 'painted-strokes-shader',
  'the-24th-hour', 'slow-line', 'watercolor-shader', 'the-reading-room', 'sunlit-signs', 'ramayan', 'stop-motion-clay-shader', 'the-last-wind', 'lunar-rover',
  'two-skies', 'stained-glass-shader', 'astronaut',
].map((slug) => catalog.find((p) => p.slug === slug)).filter(Boolean);

const Row = ({ copy = false }) => (
  // The second copy only fills the screen while the first one leaves it
  <ul className="flex shrink-0" aria-hidden={copy || undefined} inert={copy}>
    {PICKS.map((p) => (
      <li key={p.slug} className="pr-2 sm:pr-3">
        <ProjectLink project={p} aria-label={p.title} className="block h-[54px] sm:h-[76px] opacity-75 hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300 focus-visible:-outline-offset-2">
          <span data-art={copy ? undefined : p.slug} className="frame block h-full" style={{ aspectRatio: Math.min(p.ratio, 1.78) }}>
            <img src={`/cards/${p.slug}-240.webp`} alt="" decoding="async" fetchPriority="low" draggable={false} />
          </span>
        </ProjectLink>
      </li>
    ))}
  </ul>
);

export default function WorkStrip() {
  const [ref, inView] = useInView({ rootMargin: '0px', initial: true });
  return (
    <nav ref={ref} aria-label="Some of the work" data-away={inView ? undefined : ''} className="strip relative w-full overflow-hidden">
      <div className="strip-track">
        <Row />
        <Row copy />
      </div>
    </nav>
  );
}
