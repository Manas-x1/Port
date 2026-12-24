/**
 * RoverPanel.jsx — every control of the rover's Blender rig, one group at a time. Choosing a group turns the view to it.
 */
import React, { useEffect, useRef, useState } from 'react';
import { CONTROLS, GROUPS } from './roverControls';

const shown = ({ unit, step, min }, value) => (unit ? `${value.toFixed(step < 1 ? 2 : 0)}${unit}` : `${Math.round((min < 0 ? Math.abs(value) : value) * 100)}%`);

function Slider({ name, value, set }) {
  const { label, min, max, step, flip, springs, ...rest } = CONTROLS[name];
  // Left is a positive angle in the rig, and on the left of the slider here
  const at = flip ? -value : value;
  const share = (v) => ((v - min) / (max - min)) * 100;
  const from = min < 0 ? share(0) : 0;
  const back = springs ? () => set(name, 0) : undefined;
  return (
    <label className="rig-slider" style={{ '--from': `${Math.min(from, share(at))}%`, '--to': `${Math.max(from, share(at))}%` }}>
      <span>{label}</span>
      <output>{shown({ ...rest, step, min }, at)}</output>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={at}
        onChange={(e) => set(name, flip ? -e.target.value : +e.target.value)}
        // After a drag the arrow keys go back to driving
        onPointerUp={(e) => { back?.(); e.currentTarget.blur(); }}
        onPointerCancel={back}
        onKeyUp={back}
        onBlur={back}
      />
    </label>
  );
}

export default function RoverPanel({ goals, set, look, reset, makeRoom, Choice }) {
  const [open, setOpen] = useState(0);
  const sliders = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(min-width: 1024px)').matches) makeRoom(318);
    sliders.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return () => makeRoom(0);
  }, [makeRoom]);
  return (
    <div className="mt-5">
      <div className="rig-groups">
        {GROUPS.map((g, i) => <Choice key={g.name} on={open === i} onClick={() => { setOpen(i); look(g.view); }}>{g.name}</Choice>)}
        <button type="button" className="btn btn-small btn-ghost" onClick={reset}>Reset</button>
      </div>
      <div ref={sliders} className="rig-sliders">
        {Object.keys(GROUPS[open].controls).map((name) => <Slider key={name} name={name} value={goals[name]} set={set} />)}
      </div>
    </div>
  );
}
