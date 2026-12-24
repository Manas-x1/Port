/** ShaderSections.jsx — a shader's page after the overview: each scene before and after, then how it is built */
import React from 'react';
import Lightbox from '../../ui/Lightbox';
import SilentVideo from '../../ui/SilentVideo';
import Compare from './Compare';
import Section from './Section';

function Piece({ ratio, title, note, children }) {
  return (
    <figure style={{ '--r': ratio }}>
      {children}
      <figcaption className="mt-3">
        <span className="font-medium">{title}</span>
        {note && <span className="block t-label text-steel">{note}</span>}
      </figcaption>
    </figure>
  );
}

const Picture = ({ image, pixel }) => (
  <Lightbox>
    <div className="frame aspect-[4/5]"><img src={image.src} alt={image.alt} loading="lazy" decoding="async" className={pixel ? 'pixelated' : ''} /></div>
  </Lightbox>
);

export default function ShaderSections({ project }) {
  const { scenes, breakdown, film, looks, materials } = project.shader;
  const { pixel, title, slug } = project;
  const filmRatio = film?.aspect === '4/5' ? 0.8 : 1;

  return (
    <>
      {slug === 'gouache-paint-shader' && (
        // The brushed edge its pop-up cards use (shaderCards.css)
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="gouache-edge" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {scenes.map((scene, i) => (
        <Section key={scene.name} title={scene.name} aside={i === 0 && scene.spots ? 'Slide to either end, then pick a number' : undefined}>
          <Compare pair={scene} pixel={pixel} theme={slug} />
        </Section>
      ))}
      <Section title="How it is built">
        <div className="media-row">
          <Piece ratio={0.8} title="Breakdown" note={`${breakdown.seconds} seconds`}>
            <SilentVideo {...breakdown} className="aspect-[4/5]" label={`${title}: the ${breakdown.scene.toLowerCase()} scene wiping between the finished picture and the grey 3D model`} />
          </Piece>
          {film && (
            <Piece ratio={filmRatio} title={film.context ?? 'Film'} note={film.duration.replace(/ sec$/, ' seconds')}>
              <SilentVideo src={film.src} poster={film.poster} label={film.label} style={{ aspectRatio: filmRatio }} />
            </Piece>
          )}
          {looks && <Piece ratio={0.8} title="Same scene, other palettes"><Picture image={looks} pixel={pixel} /></Piece>}
          <Piece ratio={0.8} title="Materials" note={`${materials.count} in the set`}><Picture image={materials} pixel={pixel} /></Piece>
        </div>
      </Section>
    </>
  );
}
