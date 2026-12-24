/** Work.jsx — the archive on a page of its own */
import React from 'react';
import Archive, { PROJECT_COUNT } from '../features/archive/Archive';
import PageHeader from '../ui/PageHeader';
import Footer from '../layout/Footer';

export default function Work() {
  return (
    <>
      <PageHeader voice={`All ${PROJECT_COUNT} projects,`} name="The archive" />
      <Archive />
      <Footer />
    </>
  );
}
