/**
 * CaseStudy.jsx — a project's page. Every part draws only when the project has it:
 *
 *   cover, overview (note, description, facts), 3D model, scenes, film, research, shader, pieces, stills, shots,
 *   credits, and the next project
 */
import React from 'react';
import catalog from 'virtual:catalog';
import { Link } from '../../router/router';
import FitLine from '../../ui/FitLine';
import ProjectLink from '../../ui/ProjectLink';
import Compare from './Compare';
import Cover from './Cover';
import { Film, SceneList } from './Film';
import { Rows, Shots, Stills } from './Gallery';
import Model from './Model';
import Research from './Research';
import Section from './Section';
import ShaderSections from './ShaderSections';

function Overview({ project }) {
  const { note, description, bullets, category, client, studio, role, skills, facts = [], shader } = project;
  const list = [
    ['Kind of work', category],
    client && ['Made for', client],
    studio && ['Studio', studio],
    role && ['My role', role],
    ...(shader ? [['Software', 'Blender'], ['Render engine', shader.engine]] : facts),
    skills?.length > 0 && ['Tools', skills.join(', ')],
  ].filter(Boolean);
  return (
    <section className="shell pt-12 sm:pt-20 section-next">
      <div className="grid-12 gap-y-12">
        <div className="col-span-4 lg:col-span-7">
          {note && <p className="t-voice text-[clamp(30px,3.6vw,54px)] !leading-[1.05] mb-8 text-balance">{note}</p>}
          <p className="t-lead text-fog">{description}</p>
          {bullets?.length > 0 && (
            <ul className="mt-8 space-y-3 list-disc pl-5 marker:text-accent">
              {bullets.map((b) => <li key={b} className="t-body text-fog">{b}</li>)}
            </ul>
          )}
        </div>
        <div className="col-span-4 lg:col-start-9 lg:col-span-4">
          <dl className="space-y-5">
            {list.map(([k, v]) => (
              <div key={k}>
                <dt className="t-label text-steel">{k}</dt>
                <dd className="text-[17px] leading-snug mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
          <Link to="/work" className="btn btn-ghost btn-small mt-9">See all the work</Link>
        </div>
      </div>
    </section>
  );
}

function Episode({ episode }) {
  return (
    <article aria-labelledby={`episode-${episode.number}`}>
      <header className="grid-12 gap-y-4 mb-10 sm:mb-14">
        <span className="col-span-4 lg:col-span-4 t-name text-[clamp(84px,13vw,200px)] tabular-nums">{episode.number}</span>
        <div className="col-span-4 lg:col-start-6 lg:col-span-7 lg:self-end">
          <h3 id={`episode-${episode.number}`} className="t-h2">{episode.title}</h3>
          {episode.original && <p className="t-voice text-fog text-2xl mt-1">{episode.original}</p>}
          <p className="t-body text-fog mt-4 max-w-[60ch]">{episode.synopsis}</p>
        </div>
      </header>
      <SceneList scenes={episode.scenes} />
    </article>
  );
}

function NextProject({ slug }) {
  // Skip projects still waiting for pictures, so there is always something to see
  const ready = catalog.filter((p) => p.art && p.slug !== slug);
  const here = catalog.findIndex((p) => p.slug === slug);
  const next = ready.find((p) => catalog.indexOf(p) > here) ?? ready[0];
  return (
    <section aria-label="Next project" data-cover="">
      <ProjectLink project={next} className="group block relative overflow-hidden" style={{ '--accent': next.accent }}>
        <span data-art={next.slug} className="frame block h-[78svh] min-h-[440px]">
          <img src={next.art.src} srcSet={next.art.srcSet} sizes="(max-width: 639px) 120vw, 100vw" alt="" loading="lazy" decoding="async" className={next.pixel ? 'pixelated' : ''} />
        </span>
        <span data-words="" className="absolute inset-0">
          <span data-shade="" aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#000_4%,rgb(0_0_0/0.6)_38%,transparent_70%)]" />
          <span className="shell absolute inset-x-0 bottom-0 pb-8 sm:pb-10">
            <span className="t-voice lockup-voice text-fog !text-[clamp(30px,4.4vw,68px)] group-hover:text-accent transition-colors duration-300">Next, </span>
            <FitLine text={next.title} rise={false} max="min(11vw, 26svh)" />
          </span>
        </span>
      </ProjectLink>
    </section>
  );
}

export default function CaseStudy({ project }) {
  const { slug, title, model, episodes, scenes, film, research, shader, pieces, stills, clips, rights, studio, pixel } = project;
  const vertical = film?.aspect === '9/16';
  return (
    <>
      <Cover project={project} />
      <Overview project={project} />

      {model && <Section title={model.title} aside="Drag to turn it"><Model model={model} title={title} accent={project.accent} /></Section>}

      {episodes?.length > 0 && (
        <Section title="Episodes" aside="Scenes play with sound">
          <div className="space-y-24 sm:space-y-36">{episodes.map((e) => <Episode key={e.number} episode={e} />)}</div>
        </Section>
      )}
      {scenes?.length > 0 && <Section title="Scenes" aside="With sound"><SceneList scenes={scenes} /></Section>}
      {film && <Section title="Film" aside="With sound"><Film film={film} title={title} /></Section>}
      {research && <Section title="Research"><Research research={research} /></Section>}
      {shader && <ShaderSections project={project} />}
      {pieces?.map((p) => (
        <Section key={p.title} title={p.title} text={p.text}>
          {p.compare ? <Compare pair={p.compare} ratio={p.compare.ratio} pixel={pixel} /> : <Rows rows={p.rows} />}
        </Section>
      ))}
      {stills?.length > 0 && <Section title="Stills" aside={`${stills.length} frames`} lazy><Stills stills={stills} vertical={vertical} /></Section>}
      {clips?.length > 0 && <Section title="Shots" aside={`${clips.length} short clips`} lazy><Shots clips={clips} ratio={vertical ? 9 / 16 : 16 / 9} /></Section>}

      {rights && (
        <Section title="Credits">
          <p className="t-body text-fog max-w-[68ch]">{rights}</p>
          {studio && <p className="t-label text-steel mt-4">© {studio}. All rights reserved.</p>}
        </Section>
      )}

      <NextProject slug={slug} />
    </>
  );
}
