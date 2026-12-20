'use client';
import { PLACES } from '../../lib/bazaar';
import Stage, { early } from '../Stage';

const load = early(() => import('../../lib/street').then((m) => m.buildStreet));
const flags = { rain: true, cut: false, engine: false };
const corner = { label: (f) => (f.rain ? 'Stop the rain' : 'Let it rain'), press: (f) => ({ rain: !f.rain }) };
const switches = [
  { id: 'power', label: (f) => (f.cut ? 'Power back on' : 'Power cut'), press: (f) => ({ cut: !f.cut }) },
  { id: 'auto', label: (f) => (f.engine ? 'Stop the auto' : 'Start the auto'), press: (f) => ({ engine: !f.engine }) },
];

export default function Bazaar() {
  return (
    <Stage
      hindi
      {...{ load, objects: PLACES, flags, corner, switches }}
      title={<>Night<br />bazaar</>} name="Things in the street" back="Back to the street" loading="Opening the shops…"
      intro="Films and 3D work by Manas Upadhyay. Every shop has something to show you."
    />
  );
}
