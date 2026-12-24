/**
 * Navbar.jsx — name on the left, "Contact" and "Menu" on the right, over a soft shade that keeps them readable.
 */
import React, { Suspense, lazy, useEffect, useState } from 'react';
import Logo from '../ui/Logo';
import { Link } from '../router/router';
import { openContact } from '../data/contact';
import Menu from './Menu';

// The form is only fetched when someone reaches for it
const loadContact = () => import('../features/contact/ContactDialog');
const ContactDialog = lazy(loadContact);

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [contact, setContact] = useState(false);
  const [asked, setAsked] = useState(false);

  // Any "Start a project" button on the site opens the dialog through openContact()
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
      <div aria-hidden="true" className="fixed inset-x-0 top-0 h-24 z-40 pointer-events-none bg-gradient-to-b from-black/80 to-transparent" />
      <header className="site-nav fixed inset-x-0 top-0 z-50 pointer-events-none">
        <div className="shell flex justify-between items-center py-3 sm:py-4">
          <Link to="/" className="pointer-events-auto flex items-center gap-3 min-h-11 pr-3" aria-label="Manas Upadhyay, home">
            <Logo className="w-7 h-7" />
            <span className="hidden sm:inline t-label font-medium">Manas Upadhyay</span>
          </Link>
          <div className="pointer-events-auto flex items-center gap-2">
            <button type="button" onPointerEnter={loadContact} onFocus={loadContact} onClick={openContact} className="btn btn-ghost btn-small bg-black/50">
              Contact
            </button>
            <button type="button" onClick={() => setMenu(true)} aria-haspopup="dialog" className="btn btn-ghost btn-small bg-black/50">
              Menu
            </button>
          </div>
        </div>
      </header>

      <Menu open={menu} onClose={() => setMenu(false)} />
      {asked && (
        <Suspense fallback={null}>
          <ContactDialog open={contact} onClose={() => setContact(false)} />
        </Suspense>
      )}
    </>
  );
}
