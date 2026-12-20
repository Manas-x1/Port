/**
 * ArchiveSection.jsx — the full archive as one scroll (used on Home and /work).
 *
 * Projects sit in groups (AI work, AR, Motion design, Web design, Scroll story, Shaders, Games, 3D). On desktop a sticky index
 * in the left column follows the scroll: the item in view lights up, tapping an entry
 * scrolls to it.
 */
import React, { useEffect, useRef, useState } from 'react';
import { projects } from '../../data/projects';
import ProjectCard from '../project/ProjectCard';

export const pad = (n) => String(n).padStart(2, '0');

const GROUPS = [
  { id: 'ai-work', name: 'AI work', test: (p) => !['3D', 'Motion', 'Web', 'Story', 'Shader', 'Games'].includes(p.group) && !/\bAR\b/.test(p.category) },
  { id: 'ar', name: 'AR', test: (p) => /\bAR\b/.test(p.category) },
  { id: 'motion', name: 'Motion design', test: (p) => p.group === 'Motion' },
  { id: 'web', name: 'Web design', test: (p) => p.group === 'Web' },
  { id: 'story', name: 'Scroll story', test: (p) => p.group === 'Story' },
  { id: 'shaders', name: 'Shaders', test: (p) => p.group === 'Shader' },
  { id: 'games', name: 'Games', test: (p) => p.group === 'Games' },
  { id: '3d', name: '3D', test: (p) => p.group === '3D' },
];

const SECTIONS = GROUPS.map((g) => ({
  ...g,
  items: projects.map((p, i) => ({ p, i })).filter(({ p }) => g.test(p)),
})).filter((g) => g.items.length);

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -110 });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ArchiveSection() {
  const [activeGroup, setActiveGroup] = useState(SECTIONS[0]?.id);
  const [activeItem, setActiveItem] = useState(SECTIONS[0]?.items[0]?.p.slug);

  // Whatever crosses the middle band of the screen is "current"
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setActiveItem(e.target.dataset.slug);
          setActiveGroup(e.target.dataset.group);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    document.querySelectorAll('[data-slug]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The index can be taller than the screen: keep the current entry in view inside it
  const indexRef = useRef(null);
  useEffect(() => {
    const nav = indexRef.current;
    const entry = nav?.querySelector('[aria-current]');
    if (!entry || nav.scrollHeight <= nav.clientHeight) return;
    const y = entry.getBoundingClientRect().top - nav.getBoundingClientRect().top + nav.scrollTop;
    nav.scrollTo({ top: y - nav.clientHeight / 2, behavior: 'smooth' });
  }, [activeItem]);

  return (
    <div className="shell pt-[var(--col-gap)] lg:pt-0">
      <div className="grid-12">
        {/* Desktop: sticky index */}
        <aside className="hidden lg:block lg:col-span-3">
          <nav
            ref={indexRef}
            aria-label="Archive index"
            data-lenis-prevent
            className="sticky top-28 [@media(max-height:780px)]:top-20 max-h-[calc(100vh-11rem)] [@media(max-height:780px)]:max-h-[calc(100vh-8.5rem)] overflow-y-auto no-scrollbar rule-t pt-4"
          >
            {SECTIONS.map((g) => (
              <div key={g.id} className="mb-[clamp(8px,2vh,32px)] [@media(max-height:780px)]:mb-1.5">
                <button
                  type="button"
                  onClick={() => scrollToId(g.id)}
                  className={`block t-h3 text-left bg-transparent border-0 p-0 cursor-pointer transition-colors duration-500 ${
                    activeGroup === g.id ? 'text-bone-white' : 'text-steel-mid hover:text-fog-light'
                  }`}
                >
                  {g.name}
                </button>
                <ul className="list-none m-0 mt-[clamp(4px,1.2vh,12px)] [@media(max-height:780px)]:mt-0.5 p-0">
                  {g.items.map(({ p, i }) => {
                    const on = activeItem === p.slug;
                    return (
                      <li key={p.slug}>
                        <button
                          type="button"
                          onClick={() => scrollToId(`work-${p.slug}`)}
                          aria-current={on ? 'true' : undefined}
                          className={`flex items-baseline gap-3 min-h-[clamp(21px,3vh,36px)] w-full text-left bg-transparent border-0 p-0 cursor-pointer t-label transition-colors duration-500 ${
                            on ? 'text-bone-white' : 'text-steel-mid hover:text-fog-light'
                          }`}
                        >
                          <span className="tabular-nums w-6">{pad(i + 1)}</span>
                          <span className="truncate">{p.title}</span>
                          <span
                            aria-hidden="true"
                            className={`ml-auto h-px bg-bone-white transition-all duration-700 ${on ? 'w-6' : 'w-0'}`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Projects */}
        <div className="col-span-4 lg:col-start-4 lg:col-span-9 space-y-[var(--section-y)] pb-8">
          {SECTIONS.map((g) => (
            <section key={g.id} id={g.id} aria-label={g.name}>
              <div className="rule-t pt-4 mb-[var(--col-gap)] flex justify-between t-label text-steel-mid">
                <span className="text-bone-white">{g.name}</span>
                <span className="tabular-nums">{pad(g.items.length)}</span>
              </div>
              <div className="space-y-[var(--col-gap)]">
                {g.items.map(({ p, i }) => (
                  <div key={p.slug} id={`work-${p.slug}`} data-slug={p.slug} data-group={g.id} className="reveal">
                    {/* No media yet: a slim card, so an empty frame never fills the screen */}
                    <ProjectCard project={p} index={i} aspect={p.thumbnail ? 'aspect-[4/5] sm:aspect-[16/10]' : 'aspect-[3/2] sm:aspect-[3/1]'} size="lg" />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
