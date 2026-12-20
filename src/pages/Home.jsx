/**
 * Home.jsx — Hero → About (01) → Archive (02) → Contact (03) → Footer
 */
import React, { startTransition, useEffect, useState } from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ArchiveSection, { pad } from '../components/sections/ArchiveSection';
import ContactSection from '../components/sections/ContactSection';
import SectionHeader from '../components/ui/SectionHeader';
import Footer from '../components/layout/Footer';
import useReveal from '../hooks/useReveal';
import usePageMeta from '../hooks/usePageMeta';
import { PAGES } from '../data/pageMeta';
import { projects } from '../data/projects';

// While the title card covers the page, only the hero behind it needs to exist. The rest is built
// once the card is up and the browser has a moment, in small steps that leave the title's rise alone.
// A visitor who is already in, or who came for a section (/#contact), gets everything at once
const coveredByCard = () => {
  try {
    return sessionStorage.getItem('portfolio_entered') !== 'true' && !window.location.hash;
  } catch {
    return false;
  }
};

export default function Home() {
  const [rest, setRest] = useState(() => !coveredByCard());
  usePageMeta(PAGES['/']);
  useReveal(rest);

  useEffect(() => {
    if (rest) return;
    const build = () => startTransition(() => setRest(true));
    if (!window.requestIdleCallback) {
      const timer = setTimeout(build, 300);
      return () => clearTimeout(timer);
    }
    const id = window.requestIdleCallback(build, { timeout: 1500 });
    return () => window.cancelIdleCallback(id);
  }, [rest]);

  return (
    <div className="w-full">
      <HeroSection />
      {rest && (
        <>
          <AboutSection />
          <section id="projects" className="section bg-void-black">
            <div className="shell">
              <SectionHeader
                index="02"
                label="Archive"
                aside={<span className="tabular-nums">{pad(projects.length)} projects</span>}
                title={<>The <span className="t-serif">archive</span></>}
              />
            </div>
            <ArchiveSection />
          </section>
          <ContactSection />
          <Footer />
        </>
      )}
    </div>
  );
}
