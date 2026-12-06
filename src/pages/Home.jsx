/**
 * Home.jsx — Hero → About (01) → Archive (02) → Contact (03) → Footer
 */
import React, { useEffect } from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ArchiveSection, { pad } from '../components/sections/ArchiveSection';
import ContactSection from '../components/sections/ContactSection';
import SectionHeader from '../components/ui/SectionHeader';
import Footer from '../components/layout/Footer';
import useReveal from '../hooks/useReveal';
import { projects } from '../data/projects';

export default function Home() {
  useEffect(() => {
    document.title = 'Manas Upadhyay (manasxz) | AI Content Creator, 3D Artist & Visual Designer';
  }, []);
  useReveal();

  return (
    <div className="w-full">
      <HeroSection />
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
    </div>
  );
}
