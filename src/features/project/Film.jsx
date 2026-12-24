/** Film.jsx — a film or scene with sound. The picture comes first; the file loads when play is pressed */
import React, { useState } from 'react';
import { Play } from '../../ui/icons';

function PlayButton({ label, poster, onClick, children }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="group absolute inset-0 w-full h-full focus-visible:-outline-offset-4">
      <img src={poster} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      <span className="absolute left-4 bottom-4 sm:left-5 sm:bottom-5 inline-flex items-center gap-3 h-13 px-5 bg-black/75 text-bone font-medium transition-colors duration-200 group-hover:bg-bone group-hover:text-black">
        <Play /> {children}
      </span>
    </button>
  );
}

export function Film({ film, title, label = 'Play film' }) {
  const [started, setStarted] = useState(false);
  const width = { '9/16': 'max-w-[420px]', '1/1': 'max-w-[720px]' }[film.aspect] ?? '';
  return (
    <div className={`frame mx-auto w-full ${width}`} style={{ aspectRatio: film.aspect || '16/9' }}>
      {started ? (
        <video
          src={film.src}
          poster={film.poster}
          controls
          autoPlay
          playsInline
          data-solo=""
          // One piece with sound at a time: starting this one pauses the others
          onPlay={(e) => document.querySelectorAll('video[data-solo]').forEach((v) => v !== e.currentTarget && v.pause())}
          className="absolute inset-0 w-full h-full !object-contain bg-black"
        />
      ) : (
        <PlayButton label={`Play ${title}`} poster={film.poster} onClick={() => setStarted(true)}>
          {label}{film.duration ? <span className="font-normal tabular-nums opacity-80">{film.duration}</span> : null}
        </PlayButton>
      )}
    </div>
  );
}

/** Scenes with sound: each one's name and context beside its player */
export function SceneList({ scenes }) {
  return (
    <ol className="space-y-16 sm:space-y-24">
      {scenes.map((s) => (
        <li key={s.src} className="grid-12 gap-y-5 items-start">
          <div className="col-span-4 lg:col-start-9 lg:row-start-1 order-last lg:order-none lg:sticky lg:top-28">
            <h3 className="t-h3">{s.title}</h3>
            <p className="t-body text-fog mt-2 max-w-[46ch]">{s.context}</p>
          </div>
          <div className="col-span-4 lg:col-span-8 lg:row-start-1"><Film film={s} title={s.title} label="Play scene" /></div>
        </li>
      ))}
    </ol>
  );
}
