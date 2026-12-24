/** ContactDetails.jsx — portrait and direct lines. On desktops the portrait is a dither the cursor clears */
import React, { Suspense, lazy } from 'react';
import useInView from '../../hooks/useInView';
import { useDesktopPointer } from '../../hooks/useMedia';
import { CONTACT, SOCIALS } from '../../data/contact';

// WebGL, in its own file so phones never download it
const DitherVeil = lazy(() => import('./DitherVeil'));

const LINES = [
  { label: 'Email', text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'Phone', text: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
  ...SOCIALS.map((s) => ({ label: s.label, text: s.handle, href: s.href, out: true })),
];

export default function ContactDetails() {
  const desktop = useDesktopPointer();
  const [ref, , near] = useInView({ rootMargin: '400px 0px' });
  return (
    <>
      <div ref={ref} className="frame aspect-[4/5] max-w-[360px] lg:max-w-none">
        {/* The plain greyscale photo: what phones see, and what shows while the veil loads */}
        <img src="/portrait.webp" alt="Portrait of Manas Upadhyay" loading="lazy" decoding="async" className="grayscale contrast-110" />
        {desktop && near && (
          <Suspense fallback={null}>
            <DitherVeil className="!absolute inset-0" src="/portrait.webp" fit="cover" pattern="floyd" pixelSize={2} inkColor="#000000" paperColor="#f2efe9" revealRadius={140} softness={0.6} linger={1} />
          </Suspense>
        )}
      </div>
      <dl className="mt-5">
        {LINES.map((l) => (
          <div key={l.label} className="rule-t first:border-0 flex justify-between items-center gap-4 t-label">
            <dt className="text-steel">{l.label}</dt>
            <dd>
              <a href={l.href} {...(l.out ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex items-center min-h-11 link-line">{l.text}</a>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
