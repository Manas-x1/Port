/**
 * Work.jsx — the archive page: title card + the shared ArchiveSection.
 */
import React, { useEffect } from 'react';
import { projects } from '../data/projects';
import Footer from '../components/layout/Footer';
import PageHeader from '../components/ui/PageHeader';
import ArchiveSection, { pad } from '../components/sections/ArchiveSection';
import useReveal from '../hooks/useReveal';

export default function Work() {
  useEffect(() => {
    document.title = 'Archive | Manas Upadhyay (manasxz)';
  }, []);
  useReveal();

  return (
    <div className="w-full bg-void-black text-bone-white min-h-screen">
      <PageHeader
        label="Archive"
        aside={<span className="tabular-nums">{pad(projects.length)} projects</span>}
        title={<>The <span className="t-serif">archive</span></>}
      />
      <ArchiveSection />
      <Footer />
    </div>
  );
}
