/** Home.jsx — hero, about, the whole archive, contact */
import React from 'react';
import Hero from '../features/hero/Hero';
import AboutSection from '../features/about/AboutSection';
import Archive, { PROJECT_COUNT } from '../features/archive/Archive';
import ContactSection from '../features/contact/ContactSection';
import Lockup from '../ui/Lockup';
import Footer from '../layout/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <section id="projects" className="pt-[var(--section-y)]">
        <div className="shell pb-10 sm:pb-14"><Lockup voice={`All ${PROJECT_COUNT} projects,`} name="The archive" /></div>
        <Archive />
      </section>
      <ContactSection />
      <Footer />
    </>
  );
}
