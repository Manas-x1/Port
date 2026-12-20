'use client';
import { OBJECTS } from '../../lib/content';
import Stage, { early } from '../Stage';

const load = early(() => import('../../lib/room').then((m) => m.buildRoom));
const flags = { night: false, lamp: false, open: false, drawn: false, messy: false };
const corner = { label: (f) => (f.night ? 'Make it day' : 'Make it night'), press: (f) => ({ night: !f.night }) };
// The casements swing in through the curtains, so only one of the two can be in the way
const switches = [
  { id: 'lamp', label: (f) => (f.lamp ? 'Lamp off' : 'Lamp on'), press: (f) => ({ lamp: !f.lamp }) },
  { id: 'window', label: (f) => (f.open ? 'Close the window' : 'Open the window'), press: (f) => ({ open: !f.open, drawn: false }) },
  { id: 'curtains', label: (f) => (f.drawn ? 'Open the curtains' : 'Close the curtains'), press: (f) => ({ drawn: !f.drawn, open: false }) },
  { id: 'bed', label: (f) => (f.messy ? 'Make the bed' : 'Drag the sheet'), press: (f, engine) => engine?.tidy() },
];

export default function Room() {
  return (
    <Stage
      {...{ load, objects: OBJECTS, flags, corner, switches }}
      title={<>Manas’s<br />room</>} name="Things in the room" back="Back to the room" loading="Drawing the room…"
      intro="Films and 3D work by Manas Upadhyay. Pick anything that catches your eye."
    />
  );
}
