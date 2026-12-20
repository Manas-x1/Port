// Small square-wave blips, off until the visitor turns sound on
let ac;
const NOTES = { open: [[520, 0, 0.05], [780, 0.05, 0.07]], close: [[620, 0, 0.05], [400, 0.05, 0.07]], coin: [[990, 0, 0.05], [1320, 0.05, 0.1]], turn: [[240, 0, 0.03]], crash: [[180, 0, 0.12], [120, 0.1, 0.2], [70, 0.26, 0.3]] };
export function sound(name) {
  if (!sound.on) return;
  ac ||= new AudioContext();
  ac.resume();
  for (const [f, at, len] of NOTES[name]) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = 'square'; o.frequency.value = f;
    g.gain.setValueAtTime(0.035, t); g.gain.linearRampToValueAtTime(0, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  }
}
sound.on = false;
