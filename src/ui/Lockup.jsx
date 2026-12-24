/**
 * Lockup.jsx — the site's signature: a quiet italic line over a heavy name.
 * Used for every section and page heading. `rise` is for the one at the top of a page.
 */
import React from 'react';
import FitLine from './FitLine';

export default function Lockup({ voice, name, as: Tag = 'h2', rise = false, className = '' }) {
  return (
    <Tag className={className}>
      <span className={`t-voice lockup-voice text-fog ${rise ? 'fade-in' : 'drift'}`}>{voice} </span>
      <FitLine text={name} rise={rise} max="clamp(56px, 13.2vw, 204px)" />
    </Tag>
  );
}
