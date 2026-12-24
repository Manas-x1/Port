/** icons.jsx — the few icons the site uses. One line weight, coloured by the text around them */
import React from 'react';

const Icon = ({ size = 20, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Close = (p) => <Icon {...p}><path d="M5 5l14 14M19 5L5 19" /></Icon>;
export const Previous = (p) => <Icon {...p}><path d="M15 4l-8 8 8 8" /></Icon>;
export const Next = (p) => <Icon {...p}><path d="M9 4l8 8-8 8" /></Icon>;
export const Sides = (p) => <Icon {...p}><path d="M8 6l-5 6 5 6M16 6l5 6-5 6" /></Icon>;
export const Play = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5v17l15-8.500z" /></svg>
);
