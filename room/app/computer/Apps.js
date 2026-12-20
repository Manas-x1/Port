// The smaller programs: read me, about, mail, internet, book, recycle bin, picture viewer, display settings.
import { useEffect, useRef, useState } from 'react';
import { ABOUT, BOOK, LINKS, SITES, SKILLS, WALLPAPERS, YEARS } from '../../lib/programs';
import { DRAFTS } from './drafts';
import Icon from './icons';

const out = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

export function Welcome({ ctx }) {
  return (
    <div className="read paper">
      <h3>Hello, I’m Manas.</h3>
      <p>This is my old computer. The films I worked on are installed as programs on the left.</p>
      <p>The rest is for wasting time: draw something, drive the auto, or go through my bin.</p>
      <p className="row">
        <button type="button" className="b" onClick={() => ctx.open('ramayan')}>Watch a film</button>
        <button type="button" className="b" onClick={() => ctx.open('paint')}>Draw</button>
        <button type="button" className="b" onClick={() => ctx.open('game')}>Play</button>
      </p>
    </div>
  );
}

export function About() {
  const [tab, setTab] = useState('me');
  return (
    <div className="stack">
      <div className="tabs" role="tablist">
        {[['me', 'General'], ['tools', 'Skills'], ['years', 'History']].map(([k, n]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{n}</button>)}
      </div>
      <div className="page" role="tabpanel">
        {tab === 'me' && (
          <div className="read me">
            <img src={ABOUT.portrait} alt="Manas Upadhyay" width="900" height="900" />
            <div><h3>{ABOUT.title}</h3><p><b>{ABOUT.sub}</b></p></div>
            {ABOUT.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        )}
        {tab === 'tools' && <div className="read">{SKILLS.map(([k, v]) => <section key={k} className="kit"><h3>{k}</h3><ul>{v.split(', ').map((t) => <li key={t}>{t}</li>)}</ul></section>)}</div>}
        {tab === 'years' && <ol className="read log">{YEARS.map(([y, t, p]) => <li key={y}><b>{y}</b><div><h3>{t}</h3><p>{p}</p></div></li>)}</ol>}
      </div>
    </div>
  );
}

export function Mail() {
  const [subject, setSubject] = useState(''), [text, setText] = useState('');
  const to = LINKS[0][1];
  return (
    <div className="mail">
      <div className="compose">
        <p className="to"><span>To</span><b>{to}</b></p>
        <label><span>Subject</span><input value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
        <textarea aria-label="Message" value={text} onChange={(e) => setText(e.target.value)} placeholder="Films, 3D, motion or something stranger" />
        <p className="row"><a className="b" href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>Open in your mail app</a></p>
      </div>
      <div className="contacts"><h3>Or find me here</h3>{LINKS.slice(1).map(([k, v, href]) => <a key={k} href={href} {...out(href)}><span>{k}</span>{v}</a>)}</div>
    </div>
  );
}

export function Web() {
  return (
    <div className="stack">
      <p className="address"><span>Address</span><b>manasxz.qzz.io</b></p>
      <div className="page site">
        <h3>Places I built</h3>
        <p>Three 3D websites to explore. Back brings you home again.</p>
        {SITES.map((s) => <a key={s.name} href={s.href}><img src={s.img} alt="" loading="lazy" /><span><b>{s.name}</b>{s.text}</span></a>)}
        <p><a className="plain-link" href="/work">All my work</a></p>
      </div>
    </div>
  );
}

export function Book() {
  return (
    <div className="read paper">
      <h3>{BOOK.title}</h3>
      <p><b>{BOOK.sub}</b></p>
      {BOOK.body.map((p) => <p key={p}>{p}</p>)}
      <p><a className="b" href="/project/hanuman-chalisa-ar-book">Open the full project page</a></p>
      <p className="fine">{BOOK.rights}</p>
    </div>
  );
}

function Drawing({ d }) {
  const ref = useRef(null);
  useEffect(() => { d.draw(ref.current.getContext('2d')); }, [d]);
  return <canvas ref={ref} width="320" height="200" role="img" aria-label={d.file} />;
}

export function Picture({ id, ctx }) {
  const d = DRAFTS.find((x) => `draft-${x.id}` === id);
  return <div className="picture"><Drawing key={ctx.small} d={d} /><p>{d.note}</p></div>;
}

export function Bin({ ctx }) {
  const [pick, setPick] = useState(null), [full, setFull] = useState(false);
  const left = DRAFTS.filter((d) => !ctx.restored.includes(d.id)), d = left.find((x) => x.id === pick);
  return (
    <div className="stack bin">
      <div className="row tool">
        <button type="button" className="b" onClick={() => setFull(true)}>Empty bin</button>
        <button type="button" className="b" disabled={!d} onClick={() => ctx.open(`draft-${d.id}`)}>Open</button>
        <button type="button" className="b" disabled={!d} onClick={() => { ctx.restore(d.id); setPick(null); }}>Restore</button>
      </div>
      <div className="page">
        {left.length === 0 && <p className="read">Empty. They are all on the desktop now, and that is your fault.</p>}
        <div className="files">{left.map((x) => <button key={x.id} type="button" className={x.id === pick ? 'on' : ''} aria-pressed={x.id === pick} onClick={() => setPick(x.id)} onDoubleClick={() => ctx.open(`draft-${x.id}`)}><Drawing d={x} /><span>{x.file}</span></button>)}</div>
      </div>
      <p className="status" role="status">{d ? d.note : `${left.length} rejected drafts`}</p>
      {full && (
        <div className="ask" role="alertdialog" aria-label="Empty bin">
          <div><p>The bin would not empty. The drafts say they were “ahead of their time”.</p><button type="button" className="b" autoFocus onClick={() => setFull(false)}>Fine, keep them</button></div>
        </div>
      )}
    </div>
  );
}

export function Display({ ctx }) {
  return (
    <div className="read">
      <h3>Wallpaper</h3>
      <div className="papers">
        {WALLPAPERS.map((p) => <button key={p.id} type="button" aria-pressed={ctx.paper === p.id} onClick={() => ctx.setPaper(p.id)}>{p.src ? <img src={p.src} alt="" /> : <i style={{ background: p.color }} />}<span>{p.name}</span></button>)}
        {ctx.drawing && <button type="button" aria-pressed={ctx.paper === 'drawing'} onClick={() => ctx.useDrawing(ctx.drawing)}><img src={ctx.drawing} alt="" /><span>Your drawing</span></button>}
      </div>
      <label className="check"><input type="checkbox" checked={ctx.lines} onChange={(e) => ctx.setLines(e.target.checked)} />Screen lines</label>
      <label className="check"><input type="checkbox" checked={ctx.loud} onChange={(e) => ctx.setLoud(e.target.checked)} />Sounds</label>
      <p><button type="button" className="b" onClick={ctx.showSaver}>Try the screensaver</button></p>
      <p className="fine">The film wallpapers come from work made by Durlabh Darshan (TechXR Innovatives) and are shown with credit.</p>
    </div>
  );
}
