/**
 * Tile.jsx — a project in the archive: its picture in full colour (its clips play over it on hover, or in
 * view on touch screens) with the title underneath. A project without a picture yet is a line of text.
 */
import React from 'react';
import ProjectLink from '../../ui/ProjectLink';
import LoopVideo from '../../ui/LoopVideo';
import BrandBackdrop from './BrandBackdrop';

export function Tile({ project, sizes }) {
  const { slug, title, category, ratio, art, clips, brand, live, pixel, accent } = project;
  return (
    <ProjectLink project={project} data-wide={ratio > 1.3 ? '' : undefined} className="card block" style={{ '--r': ratio, '--accent': accent }}>
      <span data-art={slug} className="card-art frame block" style={{ aspectRatio: ratio }}>
        {brand ? (
          <BrandBackdrop brand={brand} name={title} />
        ) : (
          <img src={art.src} srcSet={art.srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" className={pixel ? 'pixelated' : ''} />
        )}
        {clips && <LoopVideo clips={clips} />}
      </span>
      <span className="card-title block t-h3 mt-3">{title}</span>
      <span className="block t-label text-steel mt-0.5">{category}{live && '. Opens in your browser'}</span>
    </ProjectLink>
  );
}

export function TextTile({ project }) {
  return (
    <ProjectLink project={project} className="card rule-t rule-b py-7 sm:py-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1" style={{ '--accent': project.accent }}>
      <span className="card-title t-h2">{project.title}</span>
      <span className="t-label text-steel">{project.category}</span>
    </ProjectLink>
  );
}
