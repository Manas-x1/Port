/**
 * Footer.jsx — links, then the wordmark from edge to edge; its letters thin out under the cursor.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from '../router/router';
import FitLine from '../ui/FitLine';
import VariableProximity from './VariableProximity';
import { useDesktopPointer } from '../hooks/useMedia';
import { CONTACT, NAV_LINKS, SOCIALS } from '../data/contact';

function Wordmark() {
  const box = useRef(null);
  const interactive = useDesktopPointer();
  const [radius, setRadius] = useState(300);
  useEffect(() => { setRadius(box.current.clientWidth * 0.21); }, [interactive]);
  return (
    <div ref={box} aria-hidden="true" className="select-none">
      <FitLine
        rise={false}
        text="Manasxz"
        render={interactive && (
          <VariableProximity
            label="Manasxz"
            fromFontVariationSettings="'wght' 800"
            toFontVariationSettings="'wght' 300"
            containerRef={box}
            radius={radius}
            falloff="gaussian"
            smoothing={0.25}
          />
        )}
      />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="shell pt-[var(--section-y)] pb-8">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-10 pb-14 sm:pb-20">
        <p className="t-lead text-fog max-w-[24ch]">AI films, 3D worlds and visual design by Manas Upadhyay.</p>
        <div className="flex gap-x-16 sm:gap-x-24">
          <nav aria-label="Footer">
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.path}><Link to={l.path} className="inline-flex items-center min-h-11 link-line">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 link-line">{s.label}</a></li>
            ))}
            <li><a href={`mailto:${CONTACT.email}`} className="inline-flex items-center min-h-11 link-line">Email</a></li>
          </ul>
        </div>
      </div>
      <Wordmark />
      <p className="t-label text-steel mt-5" suppressHydrationWarning>© {new Date().getFullYear()} Manas Upadhyay</p>
    </footer>
  );
}
