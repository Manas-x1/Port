/**
 * Research.jsx — the thinking behind a piece: summary, references, palette, type, the elements built for
 * it and how it moves. Draws only the parts present in project.research.
 */
import React from 'react';

// Pick black or white text for a swatch so its label stays readable
function inkFor(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.55 ? '#0a0a0a' : '#f2efe9';
}

const Sub = ({ children }) => <h3 className="t-h3 mb-4">{children}</h3>;
const Lines = ({ items, columns = false }) => (
  <ul className={columns ? 'sm:columns-2 gap-x-[var(--gap)]' : ''}>
    {items.map((text) => <li key={text} className="t-body text-fog pb-3 break-inside-avoid">{text}</li>)}
  </ul>
);

export default function Research({ research }) {
  const { summary, references = [], palette = [], type = [], elements = [], motion = [] } = research;

  return (
    <div className="space-y-14 sm:space-y-20">
      {(summary || references.length > 0) && (
        <div className="grid-12 gap-y-10">
          {summary && <p className="col-span-4 lg:col-span-7 t-lead">{summary}</p>}
          {references.length > 0 && (
            <div className="col-span-4 lg:col-start-9 lg:col-span-4"><Sub>References</Sub><Lines items={references} /></div>
          )}
        </div>
      )}

      {palette.length > 0 && (
        <div>
          <Sub>Palette</Sub>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex">
            {palette.map((c) => (
              <div key={c.hex + c.name} className="lg:flex-1 min-h-[170px] lg:min-h-[260px] p-4 flex flex-col justify-between" style={{ background: c.hex, color: inkFor(c.hex) }}>
                <span className="t-label tabular-nums">{c.hex.toUpperCase()}</span>
                <span>
                  <span className="block text-[17px] font-medium leading-tight mb-1">{c.name}</span>
                  <span className="block text-[14px] leading-snug">{c.role}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {type.length > 0 && (
        <div>
          <Sub>Typography</Sub>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[2px]">
            {type.map((t) => (
              <div key={t.family + t.use} className="bg-[#111] p-6 sm:p-8 flex items-end justify-between gap-6">
                <span aria-hidden="true" className="leading-none text-[clamp(64px,8vw,112px)]" style={{ fontFamily: `'${t.family}', system-ui, sans-serif` }}>Aa</span>
                <span className="text-right">
                  <span className="block t-h3">{t.family}</span>
                  {t.stands_in_for && <span className="block t-label text-steel mt-1">Stands in for {t.stands_in_for}</span>}
                  <span className="block t-label text-fog mt-2">{t.use}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {elements.length > 0 && (
        <div>
          <Sub>Elements</Sub>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[var(--gap)] gap-y-9">
            {elements.map((e) => (
              <figure key={e.name}>
                {e.src && (
                  <div className="aspect-[4/3] bg-[#111] flex items-center justify-center p-4">
                    <img src={e.src} alt={e.name} loading="lazy" decoding="async" className="max-w-full max-h-full" />
                  </div>
                )}
                <figcaption className="mt-3">
                  <span className="block font-medium">{e.name}</span>
                  {e.note && <span className="block t-label text-steel mt-1">{e.note}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {motion.length > 0 && <div><Sub>Motion</Sub><Lines items={motion} columns /></div>}
    </div>
  );
}
