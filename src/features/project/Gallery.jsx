/** Gallery.jsx — the pictures and silent shots of a project. Every one opens in the full-screen viewer */
import React from 'react';
import Lightbox from '../../ui/Lightbox';
import LoopVideo from '../../ui/LoopVideo';
import SilentVideo from '../../ui/SilentVideo';

const Caption = ({ children }) => (children ? <figcaption className="t-label text-steel mt-2.5">{children}</figcaption> : null);

// Stills ship an 800px version (stills/sm/) next to the 1600px one; the browser picks
function Still({ src, caption, ratio = 16 / 9, sizes }) {
  const small = src.includes('/stills/') ? src.replace('/stills/', '/stills/sm/') : null;
  return (
    <figure>
      <div className="frame" style={{ aspectRatio: ratio }}>
        <img src={src} srcSet={small ? `${small} 800w, ${src} 1600w` : undefined} sizes={small ? sizes : undefined} alt={caption || ''} loading="lazy" decoding="async" />
      </div>
      <Caption>{caption}</Caption>
    </figure>
  );
}

const THIRD = '(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 70vw';

/** Stills in the parts of the story they come from; the first of each part runs full width */
export function Stills({ stills, vertical }) {
  if (vertical) {
    return (
      <Lightbox className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-[var(--gap)] gap-y-7">
        {stills.map((s) => <Still key={s.src} {...s} ratio={9 / 16} sizes="(min-width: 1024px) 23vw, 40vw" />)}
      </Lightbox>
    );
  }
  const parts = [...new Set(stills.map((s) => s.section))].map((name) => [name, stills.filter((s) => s.section === name)]);
  return (
    <Lightbox className="space-y-16 sm:space-y-24">
      {parts.map(([name, [first, ...rest]]) => (
        <div key={name ?? 'all'}>
          {name && <h3 className="t-h3 mb-4">{name}</h3>}
          <Still {...first} sizes="(min-width: 1700px) 1600px, 94vw" />
          {rest.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[var(--gap)] gap-y-7 mt-7">
              {rest.map((s) => <Still key={s.src} {...s} sizes={THIRD} />)}
            </div>
          )}
        </div>
      ))}
    </Lightbox>
  );
}

/** Short silent shots that play on hover, or in view on touch screens */
export function Shots({ clips, ratio = 16 / 9 }) {
  return (
    <Lightbox className={`grid gap-x-[var(--gap)] gap-y-7 ${ratio < 1 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
      {clips.map((c) => (
        <figure key={c.src}>
          <div className="frame" style={{ aspectRatio: ratio }} data-video={c.src} data-alt={c.caption}>
            <img src={c.poster} alt={c.caption} loading="lazy" decoding="async" />
            <LoopVideo clips={[c.src]} label={c.caption} />
          </div>
          <Caption>{c.caption}</Caption>
        </figure>
      ))}
    </Lightbox>
  );
}

/** Rows of pictures and loops at one height (project.pieces) */
export function Rows({ rows }) {
  return (
    <Lightbox className="space-y-[26px] sm:space-y-10">
      {rows.map((row) => {
        const total = row.reduce((sum, m) => sum + m.ratio, 0);
        // An upright picture on its own would be taller than the screen: hold it to a readable height
        const width = total < 1.4 ? `min(100%, ${Math.round(total * 88)}svh)` : undefined;
        return (
          <div key={row[0].src ?? row[0].video} className="media-row mx-auto" style={{ width }}>
            {row.map((m) => (
              <figure key={m.src ?? m.video} data-wide={m.ratio > 1.3 ? '' : undefined} style={{ '--r': m.ratio }}>
                {m.video ? (
                  <SilentVideo src={m.video} poster={m.poster} label={m.alt} style={{ aspectRatio: m.ratio }} />
                ) : (
                  <div className="frame" style={{ aspectRatio: m.ratio }}>
                    <img src={m.src} srcSet={m.srcSet} sizes={`(max-width: 639px) ${row.length > 1 ? 46 : 80}vw, ${Math.round((m.ratio / Math.max(total, 1.4)) * 94)}vw`} alt={m.alt} loading="lazy" decoding="async" />
                  </div>
                )}
                <Caption>{m.caption}</Caption>
              </figure>
            ))}
          </div>
        );
      })}
    </Lightbox>
  );
}
