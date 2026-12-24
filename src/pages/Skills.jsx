/** Skills.jsx — the disciplines, each with the tools it is done in */
import React from 'react';
import ContactSection from '../features/contact/ContactSection';
import PageHeader from '../ui/PageHeader';
import ToolLogo from '../ui/ToolLogo';
import Footer from '../layout/Footer';
import { SKILL_CATEGORIES } from '../data/skills';

export default function Skills() {
  return (
    <>
      <PageHeader voice="The production" name="Stack" lead="3D, film, design and generative AI: what I do, and the tools I do it with." />
      <div className="shell space-y-16 sm:space-y-28">
        {SKILL_CATEGORIES.map((c) => (
          <section key={c.category} className="grid-12 gap-y-8">
            <div className="col-span-4 lg:col-span-5">
              <h2 className="t-h2">{c.category}</h2>
              <p className="t-body text-fog mt-4 max-w-[42ch]">{c.detail}</p>
            </div>
            <ul className="col-span-4 lg:col-start-7 lg:col-span-6 grid grid-cols-2 gap-[2px]">
              {c.skills.map((tool) => (
                <li key={tool} className="group bg-[#111] min-h-[140px] sm:min-h-[176px] p-4 sm:p-5 flex flex-col justify-between text-fog transition-colors duration-300 hover:bg-bone hover:text-black last:odd:col-span-2">
                  <span className="h-10 flex items-center"><ToolLogo name={tool} size={38} /></span>
                  <span className="t-label text-bone group-hover:text-black">{tool}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ContactSection />
      <Footer />
    </>
  );
}
