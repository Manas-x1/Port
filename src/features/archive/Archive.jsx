/**
 * Archive.jsx — every project on one wall, in the groups and rows of data/archive.js.
 * A bar of group names follows the scroll: it docks at the top of the screen, beside the name on large
 * screens and over it on phones.
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import catalog from 'virtual:catalog';
import { ARCHIVE } from '../../data/archive';
import { scrollTo } from '../../router/router';
import { TextTile, Tile } from './Tile';

// The build writes this page without a browser, where layout effects only print a warning
const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const bySlug = Object.fromEntries(catalog.map((p) => [p.slug, p]));
const count = (g) => g.parts.reduce((n, part) => n + part.rows.flat().length, 0);
export const PROJECT_COUNT = catalog.length;

// How much of the screen each picture takes, so the browser fetches the right size. Phones are told a
// little less than the truth: on their dense screens the next size down already looks sharp
function sizesFor(row, project, i) {
  const total = row.reduce((sum, p) => sum + p.ratio, 0);
  const share = project.ratio / total;
  const alone = row.length === 1 || project.ratio > 1.3 || (i === 0 && row.length % 2 === 1);
  return `(max-width: 639px) ${alone ? 62 : 38}vw, (max-width: 1700px) ${Math.round(share * 94)}vw, ${Math.round(share * 1600)}px`;
}

function Row({ slugs }) {
  const row = slugs.map((s) => bySlug[s]).filter(Boolean);
  if (!row[0].art) return <div>{row.map((p) => <TextTile key={p.slug} project={p} />)}</div>;
  return (
    <div className="media-row">
      {row.map((p, i) => <Tile key={p.slug} project={p} sizes={sizesFor(row, p, i)} />)}
    </div>
  );
}

function GroupBar({ active, onPick }) {
  const bar = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [pill, setPill] = useState(null);
  const target = hovered ?? active;

  // The pill is a light copy of the whole bar, cut down to one name. Moving the cut slides it along,
  // and the letters change colour exactly where its edge passes
  useLayout(() => {
    const el = bar.current;
    const place = () => {
      const item = el.querySelector(`[data-to="${target}"]`);
      setPill({ left: item.offsetLeft, right: item.offsetParent.offsetWidth - item.offsetLeft - item.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [target]);

  // Keep the current name in view inside the bar on narrow screens
  useEffect(() => {
    const el = bar.current;
    const item = el.querySelector('[aria-current]');
    if (item && el.scrollWidth > el.clientWidth) el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <nav aria-label="Archive groups" onPointerLeave={() => setHovered(null)} className="group-dock">
      <div className="group-bar">
        <div ref={bar} className="group-scroll">
          <div className="group-names">
            {ARCHIVE.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                data-to={g.id}
                aria-current={active === g.id ? 'true' : undefined}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(g.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onPick(g.id);
                  const top = document.getElementById(g.id).getBoundingClientRect().top + window.scrollY;
                  scrollTo(top - 110, { smooth: true });
                }}
                className={`group-name focus-visible:-outline-offset-4 ${active === g.id ? 'text-bone' : 'text-fog'}`}
              >
                {g.name}
              </a>
            ))}
            {pill && (
              <div aria-hidden="true" className="group-pill" style={{ clipPath: `inset(0 ${pill.right}px 0 ${pill.left}px round 99px)` }}>
                {ARCHIVE.map((g) => <span key={g.id} className="group-name">{g.name}</span>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function Archive() {
  const [active, setActive] = useState(ARCHIVE[0].id);
  const wall = useRef(null);
  const picked = useRef(0);

  // The group crossing the upper middle of the screen is the current one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        // On the way to a name that was just pressed, the pill does not stop at the groups in between
        if (Date.now() < picked.current) return;
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    wall.current.querySelectorAll('[data-group]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wall} className="shell">
      <GroupBar active={active} onPick={(id) => { picked.current = Date.now() + 1400; setActive(id); }} />
      <div className="space-y-24 sm:space-y-36">
        {ARCHIVE.map((g) => (
          <section key={g.id} id={g.id} data-group="" aria-labelledby={`${g.id}-name`}>
            <h3 id={`${g.id}-name`} className="mb-6 sm:mb-8 flex flex-wrap items-baseline gap-x-[0.35em] text-[clamp(38px,5.4vw,84px)]">
              <span className="t-name">{g.name}</span>
              <span className="t-voice text-fog text-[0.5em] whitespace-nowrap">{count(g) === 1 ? 'one project' : `${count(g)} projects`}</span>
            </h3>
            <div className="space-y-14 sm:space-y-20">
              {g.parts.map((part) => (
                <div key={part.name ?? g.id}>
                  {part.name && <h4 className="t-h2 mb-5 sm:mb-6">{part.name}</h4>}
                  <div className="space-y-[26px] sm:space-y-10">
                    {part.rows.map((slugs) => <Row key={slugs[0]} slugs={slugs} />)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
