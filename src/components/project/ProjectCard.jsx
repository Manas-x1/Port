/**
 * ProjectCard.jsx — title-card treatment shared by the home reel and the work archive.
 * Image fills the frame (its clips play over it on hover); number, category and title sit on a bottom scrim.
 */
import React from 'react';
import ProjectLink from './ProjectLink';
import MediaPlaceholder from './MediaPlaceholder';
import BrandBackdrop from './BrandBackdrop';
import LoopVideo from '../ui/LoopVideo';

export default function ProjectCard({ project, index, aspect = 'aspect-square lg:aspect-[4/3]', size = 'md', eager = false }) {
  const num = String(index + 1).padStart(2, '0');
  const titleClass = size === 'lg' ? 't-h2' : 't-h3';
  const clips = project.cardVideo ? [project.cardVideo] : project.clips?.map((c) => c.src) ?? [];
  const still = project.card || { src: project.thumbnail }; // some projects have a crop made for the card

  return (
    <ProjectLink project={project} className="group block" aria-label={`${project.title}, ${project.category}`}>
      <div className={`frame scrim ${aspect}`}>
        {project.brand ? (
          <BrandBackdrop brand={project.brand} name={project.title} />
        ) : project.thumbnail ? (
          <img src={still.src} srcSet={still.srcSet} sizes={still.srcSet && '(min-width: 1440px) 1000px, (min-width: 1024px) 70vw, (min-width: 640px) 94vw, 115vw'} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className={`brightness-[0.62] group-hover:brightness-[0.8] ${project.pixel ? 'pixelated' : ''}`} />
        ) : (
          <MediaPlaceholder />
        )}
        {/* The project's clips play in turn over the still on hover (in view on touch screens) */}
        {clips.length > 0 && (
          <LoopVideo
            srcs={clips}
            hoverTarget="a"
            fade
            className="absolute inset-0 w-full h-full object-cover brightness-[0.8]"
          />
        )}
        {/* Large faded project number, on every card */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-[6%] top-1/2 -translate-y-1/2 z-[1] font-display font-extrabold leading-none tracking-[-0.05em] select-none ${project.thumbnail ? 'text-bone-white/[0.18]' : 'text-bone-white/[0.12]'}`}
          style={{ fontSize: !project.thumbnail ? 'clamp(110px, 17vw, 240px)' : size === 'lg' ? 'clamp(140px, 30vw, 420px)' : 'clamp(120px, 22vw, 300px)' }}
        >
          {num}
        </span>
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 flex flex-col gap-3">
          <span className="t-label text-fog-light">
            <span className="text-bone-white tabular-nums">{num}</span> — {project.category}
          </span>
          <h3 className={`${titleClass} m-0 text-bone-white`}>{project.title}</h3>
        </div>
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 flex items-center justify-center border border-bone-white/30 text-bone-white bg-void-black/30 transition-colors duration-500 group-hover:bg-bone-white group-hover:text-void-black"
        >
          ↗
        </span>
      </div>
    </ProjectLink>
  );
}
