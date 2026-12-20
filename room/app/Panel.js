'use client';
import { useEffect, useRef, useState } from 'react';

export default function Panel({ item, objects: OBJECTS, back, film, onFilm, onClose, onStep, flat }) {
  const [n, setN] = useState(0), head = useRef(null);
  useEffect(() => { if (!flat) head.current?.focus({ preventScroll: true }); }, [flat]);
  const clip = item.clips?.[n], pick = item.films?.[film];
  const at = OBJECTS.findIndex((o) => o.id === item.id);
  const prev = OBJECTS[(at - 1 + OBJECTS.length) % OBJECTS.length], next = OBJECTS[(at + 1) % OBJECTS.length];
  const rights = pick?.rights || item.rights;

  return (
    <section className={flat ? 'panel flat' : 'panel'} aria-labelledby={`t-${item.id}`}>
      <div className="scroll">
        <p className="thing">{item.thing}</p>
        <h2 id={`t-${item.id}`} ref={head} tabIndex={-1}>{item.title}</h2>
        <p className="sub">{item.sub}</p>

        {item.portrait && <img className="portrait" src={item.portrait} alt="Manas Upadhyay" width="900" height="900" />}

        {clip && (
          <figure>
            <video key={clip.src} src={clip.src} poster={clip.poster} autoPlay={!flat} controls={flat} muted loop playsInline aria-label={clip.caption} />
            <figcaption>{clip.caption}</figcaption>
            <div className="thumbs">
              {item.clips.map((c, i) => (
                <button key={c.src} type="button" aria-pressed={i === n} aria-label={c.caption} onClick={() => setN(i)}><img src={c.poster} alt="" /></button>
              ))}
            </div>
          </figure>
        )}

        {item.films && (
          <>
            <div className="films" role="group" aria-label="Films">
              {item.films.map((f, i) => <button key={f.name} type="button" aria-pressed={i === film} onClick={() => onFilm(i)}>{f.name}</button>)}
            </div>
            {flat && <video src={pick.src} controls muted playsInline />}
            <p>{pick.text}</p>
          </>
        )}

        {item.body?.map((p) => <p key={p}>{p}</p>)}
        {item.years && <ol className="years">{item.years.map(([y, t, p]) => <li key={y}><b>{y}</b><div><h3>{t}</h3><p>{p}</p></div></li>)}</ol>}
        {item.facts && <dl>{item.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {item.links && (
          <ul className="links">
            {item.links.map(([k, v, href]) => <li key={k}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}><span>{k}</span>{v}</a></li>)}
          </ul>
        )}
        {rights && <p className="rights">{rights}</p>}
      </div>
      {!flat && (
        <footer>
          <button type="button" onClick={() => onStep(-1)} aria-label={`Previous: ${prev.title}`}>←</button>
          <button type="button" onClick={() => onStep(1)} aria-label={`Next: ${next.title}`}>→</button>
          <button type="button" className="back" onClick={onClose}>{back}</button>
        </footer>
      )}
    </section>
  );
}
