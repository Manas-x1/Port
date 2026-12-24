/** PageHeader.jsx — the lockup at the top of an inner page, with an optional line of introduction */
import React from 'react';
import Lockup from './Lockup';

export default function PageHeader({ voice, name, lead }) {
  return (
    <header className="shell pt-32 sm:pt-40 lg:pt-44 pb-12 sm:pb-16">
      <Lockup as="h1" rise voice={voice} name={name} />
      {lead && <p className="fade-in t-lead text-fog mt-6 sm:mt-8 max-w-[44ch]" style={{ '--i': 6 }}>{lead}</p>}
    </header>
  );
}
