/**
 * Menu.jsx — full-screen menu. The page you are on is set in the italic voice.
 */
import React from 'react';
import Dialog from '../ui/Dialog';
import { Close } from '../ui/icons';
import { Link, useRoute } from '../router/router';
import { CONTACT, NAV_LINKS, SOCIALS } from '../data/contact';

export default function Menu({ open, onClose }) {
  const { path } = useRoute();
  return (
    <Dialog open={open} onClose={onClose} label="Menu">
      <div className="shell min-h-full flex flex-col">
        <div className="flex justify-end py-3 sm:py-4">
          <button type="button" onClick={onClose} className="btn btn-ghost btn-small">
            Close <Close size={16} />
          </button>
        </div>
        <nav aria-label="Main" className="flex-1 flex flex-col justify-center py-8">
          <ul className="layer-rise">
            {NAV_LINKS.map((item, i) => {
              const here = path === item.path;
              return (
                <li key={item.path} style={{ transitionDelay: `${i * 45}ms` }}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    aria-current={here ? 'page' : undefined}
                    className={`inline-block py-[0.06em] text-[clamp(60px,min(17vw,17dvh),176px)] transition-colors duration-200 ${here ? 't-voice text-fog' : 't-name hover:text-ember'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <ul className="pb-8 flex flex-wrap gap-x-8 gap-y-1 t-label text-fog">
          {[...SOCIALS, { label: 'Email', href: `mailto:${CONTACT.email}` }].map(({ label, href }) => (
            <li key={label}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="inline-flex items-center min-h-11 link-line hover:text-bone">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Dialog>
  );
}
