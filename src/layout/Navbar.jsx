/**
 * Navbar.jsx — the name, top left, over a soft shade that keeps it readable. The links to the other pages
 * are in the footer. The contact form lives here because every page can open it (openContact).
 */
import React, { Suspense, lazy, useEffect, useState } from 'react';
import Logo from '../ui/Logo';
import { Link } from '../router/router';

// The form is only fetched when someone asks for it
const ContactDialog = lazy(() => import('../features/contact/ContactDialog'));

export default function Navbar() {
  const [contact, setContact] = useState(false);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    const open = () => {
      setAsked(true);
      setContact(true);
    };
    window.addEventListener('open-contact', open);
    return () => window.removeEventListener('open-contact', open);
  }, []);

  return (
    <>
      <div aria-hidden="true" className="nav-shade fixed inset-x-0 top-0 h-24 z-40 pointer-events-none bg-gradient-to-b from-black/80 to-transparent" />
      <header className="site-nav fixed inset-x-0 top-0 z-50 pointer-events-none">
        <div className="shell flex py-3 sm:py-4">
          <Link to="/" className="pointer-events-auto flex items-center gap-3 min-h-11 pr-3" aria-label="Manas Upadhyay, home">
            <Logo className="w-7 h-7" />
            <span className="hidden sm:inline t-label font-medium">Manas Upadhyay</span>
          </Link>
        </div>
      </header>

      {asked && (
        <Suspense fallback={null}>
          <ContactDialog open={contact} onClose={() => setContact(false)} />
        </Suspense>
      )}
    </>
  );
}
