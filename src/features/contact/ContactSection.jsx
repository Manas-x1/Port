/** ContactSection.jsx — "Let's collaborate", at the end of the home, about and skills pages */
import React from 'react';
import Lockup from '../../ui/Lockup';
import { CONTACT, openContact } from '../../data/contact';
import ContactDetails from './ContactDetails';

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <Lockup voice="Let’s" name="Collaborate" />
        <div className="grid-12 gap-y-14 mt-10 sm:mt-14">
          <div className="col-span-4 lg:col-span-7">
            <p className="t-lead max-w-[34ch]">AI video, 3D scenes, effects or a full film. Tell me what you are making.</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <button type="button" onClick={openContact} className="btn btn-primary">Start a project</button>
              <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">{CONTACT.email}</a>
            </div>
          </div>
          <div className="col-span-4 lg:col-start-9 lg:col-span-4"><ContactDetails /></div>
        </div>
      </div>
    </section>
  );
}
