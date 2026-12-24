/** Project.jsx — a project's own page */
import React from 'react';
import CaseStudy from '../features/project/CaseStudy';
import Footer from '../layout/Footer';

export default function Project({ project }) {
  return (
    // The project's colour runs through its page: the line over the title, links, focus and selection
    <div style={{ '--accent': project.accent }}>
      <CaseStudy project={project} />
      <Footer />
    </div>
  );
}
