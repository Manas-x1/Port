/** ContactDialog.jsx — the message form on its own full screen, opened by every "Start a project" button */
import React from 'react';
import Dialog from '../../ui/Dialog';
import Lockup from '../../ui/Lockup';
import { Close } from '../../ui/icons';
import ContactForm from './ContactForm';

export default function ContactDialog({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} label="Contact">
      <div className="shell pb-16">
        <div className="flex justify-end py-3 sm:py-4">
          <button type="button" onClick={onClose} className="btn btn-ghost btn-small">Close <Close size={16} /></button>
        </div>
        <div className="grid-12 gap-y-10 pt-4 sm:pt-10">
          <div className="col-span-4 lg:col-span-6"><Lockup voice="Tell me what" name="You’re making" /></div>
          <div className="col-span-4 lg:col-start-8 lg:col-span-5">{open && <ContactForm onSent={onClose} />}</div>
        </div>
      </div>
    </Dialog>
  );
}
