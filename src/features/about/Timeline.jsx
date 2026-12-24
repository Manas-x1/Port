/**
 * Timeline.jsx — 2020 to 2026, one row per year. A line fills down the left edge and each year lights
 * up as it passes the middle of the screen; the browser drives both from the scroll position by itself.
 */
import React from 'react';
import Lockup from '../../ui/Lockup';

const TIMELINE = [
  {
    year: '2020',
    era: 'The Beginning',
    theme: 'Lockdown',
    body: "A guy who spent his days immersed in music, games, art, and the internet. The world stopped, but his curiosity didn't.",
  },
  {
    year: '2021',
    era: 'The Spark',
    theme: 'Discovering',
    body: "Started exploring those interests more deeply. Games weren't just something to play anymore; art wasn't just something to look at. The idea of creating things started taking shape.",
  },
  {
    year: '2022',
    era: 'The Awakening',
    theme: 'Choosing to be different',
    body: "10th class. A realization that he didn't want to follow the usual path. Started thinking differently about what he wanted to do and who he wanted to become.",
  },
  {
    year: '2023',
    era: 'Stepping Out',
    theme: 'Experimenting',
    body: 'Started stepping outside the familiar. Tried new things, explored creative fields, learned through trial and error, and began figuring out what actually felt right.',
  },
  {
    year: '2024',
    era: 'Learning to Walk',
    theme: 'Game design & animation',
    body: 'Started seriously learning game design, 3D, animation, Blender, and the fundamentals of creating digital worlds. Still learning, still falling, but finally moving.',
  },
  {
    year: '2025',
    era: 'The Sprints',
    theme: 'College & AI',
    body: 'Joined college and started getting hands-on experience with AI and creative technology. Started turning skills into actual work, projects, and experience.',
  },
  {
    year: '2026',
    era: 'Flying',
    theme: 'Breaking into the industry',
    body: 'Landed an internship/job and began working with AI art professionally. What started as an interest in games, music, and art had finally turned into something real.',
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section-next">
      <div className="shell">
        <Lockup voice="From curiosity" name="To creation" className="mb-[var(--stack)]" />
        <ol>
          {TIMELINE.map((item) => (
            <li key={item.year} className="lit relative grid-12 gap-y-3 pl-6 sm:pl-10 pb-14 sm:pb-20 last:pb-0">
              <span aria-hidden="true" className="absolute left-0 inset-y-0 w-px bg-white/20"><span className="grow-y block w-full h-full bg-bone" /></span>
              <span className="col-span-4 lg:col-span-5 font-light tabular-nums leading-[0.8] tracking-[-0.045em] text-[clamp(72px,11vw,168px)]">{item.year}</span>
              <div className="col-span-4 lg:col-start-7 lg:col-span-6 lg:pt-1">
                <h3 className="t-h2">{item.era}</h3>
                <p className="t-voice text-fog text-[clamp(22px,2vw,30px)] mt-1 mb-4">{item.theme}</p>
                <p className="t-body text-fog max-w-[54ch]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
