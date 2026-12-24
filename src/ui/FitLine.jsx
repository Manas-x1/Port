/**
 * FitLine.jsx — one line of heavy type, sized so its letters run exactly from edge to edge (or up to `max`).
 *
 * The widths in data/titleWidths.js were measured from the font once, so the size is plain CSS and
 * right in the first frame. A line that isn't listed yet is measured in the browser instead.
 */
import React, { useEffect, useState } from 'react';
import { TITLE_WIDTHS } from '../data/titleWidths';

// How wide the visible letters are, and how far the first one sits inside its box, in em
export function measureLine(text) {
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '800 1000px Outfit';
  ctx.letterSpacing = '-45px'; // the tracking and word spacing of .t-name
  ctx.wordSpacing = '90px';
  const m = ctx.measureText(text.toUpperCase());
  return [m.actualBoundingBoxRight + m.actualBoundingBoxLeft, -m.actualBoundingBoxLeft].map((n) => Math.round(n) / 1000);
}

export default function FitLine({ text, max, rise = true, i = 0, render, className = '' }) {
  const [measured, setMeasured] = useState(null);
  const known = TITLE_WIDTHS[text.toUpperCase()];

  useEffect(() => {
    if (known) return;
    document.fonts.load('800 100px Outfit').then(() => {
      const size = measureLine(text);
      setMeasured(size);
      if (import.meta.env.DEV) console.info(`Add to data/titleWidths.js:  '${text.toUpperCase()}': [${size.join(', ')}],`);
    });
  }, [known, text]);

  const [width, inset] = known ?? measured ?? [text.length * 0.62, 0.05];
  const fit = `calc(100cqw / ${width})`;
  return (
    <span className={`block w-full @container ${className}`}>
      <span
        className={`t-name block whitespace-nowrap ${rise ? 'rise' : ''}`}
        style={{ fontSize: max ? `min(${fit}, ${max})` : fit, marginLeft: `${-inset}em`, paddingBlock: '0.03em', '--i': i }}
      >
        <span>{render || text}</span>
      </span>
    </span>
  );
}
