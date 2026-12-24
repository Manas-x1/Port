/**
 * Cover.jsx — the top of a project page: its picture in full colour with the title from edge to edge.
 * Upright pictures stand at the right on large screens, with the title running over them. Film projects
 * run through their shots once the page has settled.
 */
import React, { useState } from 'react';
import { travelling } from '../../router/router';
import { useArrived } from '../../router/travel';
import FitLine from '../../ui/FitLine';
import SilentVideo from '../../ui/SilentVideo';
import useIdle from '../../hooks/useIdle';
import useInView from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useMedia';
import { CARD_WIDTHS, cardPicture } from '../../data/card';
import Slideshow from './Slideshow';

function Picture({ project }) {
  const { slug, cover, pixel, thumbnail } = project;
  // The picture the visitor clicked sits underneath until the full one is in
  const [under] = useState(() => (travelling.slug === slug ? travelling.src : null));
  const image = cover ?? { src: thumbnail, srcSet: `${CARD_WIDTHS.map((w) => `${cardPicture(slug, w)} ${w}w`).join(', ')}, ${thumbnail} 1920w`, alt: '' };
  return (
    <picture className="absolute inset-0 bg-cover bg-center" style={under ? { backgroundImage: `url("${under}")` } : undefined}>
      {/* Phones get the tall crop where a project has one */}
      {cover?.tall && <source media="(max-width: 639px)" srcSet={cover.tall} sizes="70vw" />}
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={cover?.ratio < 1.2 ? '(max-width: 1023px) 80vw, 75svh' : '(max-width: 639px) 120vw, max(100vw, 164svh)'}
        alt={image.alt}
        fetchPriority="high"
        className={`w-full h-full object-cover ${pixel ? 'pixelated' : ''}`}
      />
    </picture>
  );
}

function Shots({ clips }) {
  const [ref, inView] = useInView({ rootMargin: '0px', initial: true });
  const reduceMotion = useReducedMotion();
  const idle = useIdle();
  const arrived = useArrived();
  return <div ref={ref} className="absolute inset-0">{idle && arrived && !reduceMotion && <Slideshow clips={clips} active={inView} />}</div>;
}

export default function Cover({ project }) {
  const { slug, title, category, cover, heroSlideshow, clips, thumbnail } = project;
  const upright = cover?.ratio < 1.2;
  const words = title.split(' ');
  const arrived = useArrived();
  const loops = arrived && Boolean(cover?.loop);

  // Upright pictures keep their own shape on phones and tablets, with the title starting over their lower edge
  const height = !thumbnail ? 'min-h-[60svh] pt-40' : upright ? 'lg:h-svh lg:min-h-[560px]' : 'h-svh min-h-[560px]';
  const place = upright
    ? 'aspect-[var(--shape)] max-lg:landscape:max-h-svh lg:!absolute lg:inset-y-0 lg:right-0 lg:h-full lg:[mask-image:linear-gradient(to_right,transparent,#000_20%)]'
    : '!absolute inset-0';

  return (
    <header data-cover="" className={`relative w-full flex flex-col justify-end overflow-hidden ${height}`}>
      {thumbnail && (
          <div data-art={slug} className={`frame ${place}`} style={{ '--shape': cover?.ratio }}>
            <Picture project={project} />
            {loops && <SilentVideo src={cover.loop} poster={cover.src} label={cover.alt} className="!absolute inset-0" />}
            {heroSlideshow && <Shots clips={clips} />}
          </div>
      )}
      <div data-words="" className={`relative pointer-events-none ${upright ? 'max-lg:-mt-24' : ''}`}>
        {/* The shade belongs to the title, so it is only ever as tall as the words need */}
        {thumbnail && <span data-shade="" aria-hidden="true" className="absolute inset-x-0 bottom-0 -top-32 sm:-top-44 bg-[linear-gradient(transparent,rgb(0_0_0/0.72)_8rem,#000_97%)]" />}
        <div className="shell relative pb-8 sm:pb-10">
          <p className="t-voice fade-in lockup-voice text-accent !text-[clamp(27px,4vw,60px)]">{category}</p>
          <h1 aria-label={title}>
            <span className="hidden sm:block" aria-hidden="true"><FitLine text={title} i={1} max="46svh" /></span>
            {/* Phones: a line per word */}
            <span className="sm:hidden" aria-hidden="true">{words.map((w, i) => <FitLine key={i} text={w} i={i + 1} max={`${Math.round(44 / words.length)}svh`} />)}</span>
          </h1>
        </div>
      </div>
    </header>
  );
}
