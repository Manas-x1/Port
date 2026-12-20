'use client';

import dynamic from 'next/dynamic';

/** The experience is browser-only: WebGL, Web Audio and scroll have no server form. */
const Experience = dynamic(() => import('./Experience'), { ssr: false });

export function ExperienceLoader() {
  return <Experience />;
}
