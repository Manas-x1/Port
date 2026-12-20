// What is in the recycle bin: jokes about rejected drafts, each drawn badly on purpose.
const K = '#231f2e';
const bg = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, 320, 200); };
const type = (g, s, x, y, font, c = K) => { g.fillStyle = c; g.font = font; g.fillText(s, x, y); };
const ring = (g, x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); };

export const DRAFTS = [
  {
    id: 'logo', file: 'logo_but_BIGGER.bmp', note: 'The feedback was “make the logo bigger”. This is round four.',
    draw(g) { bg(g, '#ffb52e'); g.textAlign = 'center'; type(g, 'MU', 150, 262, '900 330px Arial Black, sans-serif', '#9c3b34'); g.textAlign = 'left'; type(g, 'is it big enough', 8, 14, '11px Verdana'); },
  },
  {
    id: 'dark', file: 'render_9_hours.bmp', note: 'Nine hours of rendering. No lamps in the scene.',
    draw(g) { bg(g, '#050507'); g.strokeStyle = '#121119'; g.lineWidth = 2; g.strokeRect(120, 70, 70, 70); g.strokeRect(140, 52, 70, 70); },
  },
  {
    id: 'donut', file: 'donut_attempt_31.bmp', note: 'Everyone starts with the donut. The icing had other plans.',
    draw(g) {
      bg(g, '#b9cbe6'); g.fillStyle = '#8aa3c8'; g.fillRect(0, 140, 320, 60);
      g.fillStyle = '#d99a6c'; ring(g, 130, 112, 88, 52); g.fill();
      g.fillStyle = '#f28cb1'; ring(g, 196, 134, 84, 36); g.fill(); for (let i = 0; i < 6; i++) g.fillRect(140 + i * 24, 150, 12, 18 + ((i * 17) % 28));
      g.fillStyle = '#b9cbe6'; ring(g, 130, 100, 26, 12); g.fill();
      ['#ffe36e', '#58c4d0', '#fff', '#7a3fa0'].forEach((c, i) => { g.fillStyle = c; for (let j = 0; j < 5; j++) g.fillRect(140 + ((i * 37 + j * 29) % 120), 116 + ((i * 13 + j * 7) % 34), 9, 4); });
    },
  },
  {
    id: 'hand', file: 'ai_take_14_so_close.bmp', note: 'Beautiful light. Count the fingers.',
    draw(g) {
      const s = g.createLinearGradient(0, 0, 320, 200); s.addColorStop(0, '#f0894a'); s.addColorStop(1, '#4a2f6a'); bg(g, s);
      g.strokeStyle = '#8a4f34'; g.lineCap = 'round';
      for (const [w, c] of [[23, '#6a3a2a'], [17, '#e0a37c']]) { g.lineWidth = w; g.strokeStyle = c; for (let i = 0; i < 8; i++) { const a = -2.5 + i * 0.27; g.beginPath(); g.moveTo(160 + Math.cos(a) * 34, 142 + Math.sin(a) * 28); g.lineTo(160 + Math.cos(a) * (88 + (i % 3) * 9), 142 + Math.sin(a) * (90 + (i % 3) * 9)); g.stroke(); } g.beginPath(); g.lineWidth = w + 52; g.moveTo(160, 152); g.lineTo(160, 240); g.stroke(); }
    },
  },
  {
    id: 'cube', file: 'default_cube.bmp', note: 'You are supposed to delete it first. I got attached.',
    draw(g) {
      bg(g, '#4b4b4b'); g.strokeStyle = '#5c5c5c'; for (let i = -10; i < 20; i++) { g.beginPath(); g.moveTo(i * 26, 200); g.lineTo(160 + (i - 5) * 9, 78); g.stroke(); }
      [['#b4b4b4', [[110, 70], [165, 92], [165, 162], [110, 134]]], ['#8c8c8c', [[165, 92], [216, 68], [216, 132], [165, 162]]], ['#d2d2d2', [[110, 70], [162, 50], [216, 68], [165, 92]]]].forEach(([c, p]) => { g.fillStyle = c; g.strokeStyle = '#ff9a2e'; g.lineWidth = 2; g.beginPath(); p.forEach((q) => g.lineTo(...q)); g.closePath(); g.fill(); g.stroke(); });
    },
  },
  {
    id: 'fonts', file: 'poster_all_the_fonts.bmp', note: 'Could not choose one, so nobody had to lose.',
    draw(g) {
      const s = g.createLinearGradient(0, 0, 320, 0); ['#ff3b3b', '#ffe23b', '#3bff6a', '#3bd1ff', '#b23bff'].forEach((c, i) => s.addColorStop(i / 4, c)); bg(g, s);
      [['Grand', 14, 48, '700 46px Comic Sans MS, cursive'], ['OPENING', 120, 84, '900 40px Impact, sans-serif'], ['of', 26, 100, 'italic 34px Georgia, serif'], ['something', 60, 134, '42px Brush Script MT, cursive'], ['very', 22, 178, '30px Courier New, monospace'], ['important', 110, 182, '700 38px Papyrus, fantasy']].forEach(([t, x, y, f], i) => { g.fillStyle = '#fff'; g.font = f; g.fillText(t, x + 3, y + 3); type(g, t, x, y, f, ['#27408b', K, '#9c3b34'][i % 3]); });
    },
  },
];
