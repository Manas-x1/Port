/*
 * Makes the archive's card pictures (public/cards/<slug>-480/960/1600.webp) from each project's
 * thumbnail, so a phone never downloads a desktop-sized picture. Needs ffmpeg. Run `npm run cards`
 * after adding a project or changing a thumbnail; pictures newer than their source are skipped.
 */
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { CARD_WIDTHS, cardPicture, cardSource } from '../src/data/card.js';
import { projects } from '../src/data/projects/index.js';

const run = promisify(execFile);
const pub = fileURLToPath(new URL('../public', import.meta.url));
mkdirSync(`${pub}/cards`, { recursive: true });

const jobs = projects.flatMap((p) => {
  if (!cardSource(p) || p.tile?.srcSet) return [];
  const from = pub + cardSource(p);
  return CARD_WIDTHS.map((w) => ({ from, to: pub + cardPicture(p.slug, w), w }))
    .filter(({ to }) => !existsSync(to) || statSync(to).mtimeMs < statSync(from).mtimeMs);
});

// A few at a time: each one keeps a processor core busy
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    // Halftone dots and knitted stitches compress badly: go down a step until the file is a sensible size
    for (const quality of ['80', '68', '54', '40']) {
      await run('ffmpeg', ['-v', 'error', '-y', '-i', job.from, '-vf', `scale='min(${job.w},iw)':-2:flags=lanczos`, '-c:v', 'libwebp', '-quality', quality, '-compression_level', '6', job.to]);
      if (statSync(job.to).size < job.w * 200) break;
    }
  }
}
const total = jobs.length;
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(`${total} card pictures made`);
