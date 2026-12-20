import { useEffect, useRef, useState } from 'react';
import { FILMS } from '../../lib/programs';

const time = (s) => `${Math.floor((s || 0) / 60)}:${String(Math.floor((s || 0) % 60)).padStart(2, '0')}`;

export default function Player({ id }) {
  const film = FILMS[id], video = useRef(null);
  const [n, setN] = useState(0), [tab, setTab] = useState('list'), [play, setPlay] = useState(true), [t, setT] = useState([0, 0]), [mute, setMute] = useState(true);
  const clip = film.list[n], step = (d) => setN((i) => (i + d + film.list.length) % film.list.length);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (play) v.play().catch(() => {}); else v.pause();
  }, [play, n]);
  const facts = film.facts || [];

  return (
    <div className="player">
      <div className="show">
        <video
          ref={video} key={clip.src} src={clip.src} poster={clip.poster} muted={mute} autoPlay={play} playsInline aria-label={clip.caption}
          onClick={() => setPlay((p) => !p)} onEnded={() => step(1)} onTimeUpdate={(e) => setT([e.target.currentTime, e.target.duration])}
        />
      </div>
      <div className="deck">
        <div className="keys">
          <button type="button" aria-label="Previous" onClick={() => step(-1)}><i className="pv" /></button>
          <button type="button" aria-label={play ? 'Pause' : 'Play'} onClick={() => setPlay((p) => !p)}><i className={play ? 'ps' : 'pl'} /></button>
          <button type="button" aria-label="Next" onClick={() => step(1)}><i className="nx" /></button>
        </div>
        <input type="range" aria-label="Position" min="0" max={t[1] || 1} step="0.05" value={t[0]} onChange={(e) => { video.current.currentTime = +e.target.value; setT([+e.target.value, t[1]]); }} />
        <output>{time(t[0])} / {time(t[1])}</output>
        {clip.sound && <button type="button" className="b" onClick={() => setMute((m) => !m)}>{mute ? 'Sound on' : 'Sound off'}</button>}
      </div>
      <div className="tabs" role="tablist">
        {[['list', 'Playlist'], ['info', 'About']].map(([k, name]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{name}</button>)}
      </div>
      <div className="page" role="tabpanel">
        {tab === 'list' ? (
          <ol className="tracks">
            {film.list.map((c, i) => <li key={c.src}><button type="button" aria-current={i === n} onClick={() => { setN(i); setPlay(true); }}><img src={c.poster} alt="" loading="lazy" /><span>{c.caption}</span></button></li>)}
          </ol>
        ) : (
          <div className="read">
            <h3>{film.list[0].text ? clip.caption : film.title}</h3>
            {film.sub && <p><b>{film.sub}</b></p>}
            {clip.text ? <p>{clip.text}</p> : film.body.map((p) => <p key={p}>{p}</p>)}
            {facts.map(([k, v]) => <p key={k}><b>{k}:</b> {v}</p>)}
            {(clip.page || film.page) && <p><a className="b" href={clip.page || film.page}>Open the full project page</a></p>}
            <p className="fine">{clip.rights || film.rights}</p>
          </div>
        )}
      </div>
    </div>
  );
}
