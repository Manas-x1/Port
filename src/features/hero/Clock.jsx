/** Clock.jsx — the time where Manas is, each digit rolling over as it changes */
import React, { useEffect, useRef, useState } from 'react';

const format = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

function Digit({ value }) {
  const before = useRef(value);
  const old = before.current;
  useEffect(() => { before.current = value; }, [value]);
  if (old === value) return <span className="digit"><span>{value}</span></span>;
  return (
    <span className="digit">
      <span key={`out-${old}`} className="out">{old}</span>
      <span key={`in-${value}`} className="in">{value}</span>
    </span>
  );
}

export default function Clock() {
  const [time, setTime] = useState(null); // unknown until the page runs: the HTML was written at build time
  useEffect(() => {
    let timer;
    const tick = () => {
      setTime(format.format(new Date()));
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <time className={`inline-flex items-baseline tabular-nums transition-opacity duration-500 ${time ? 'opacity-100' : 'opacity-0'}`}>
      <span className="sr-only">{time?.replace(/:\d\d /, ' ')}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {(time ?? '00:00:00 AM').split('').map((ch, i) => (/\d/.test(ch) ? <Digit key={i} value={ch} /> : <span key={i} className="whitespace-pre">{ch}</span>))}
      </span>
    </time>
  );
}
