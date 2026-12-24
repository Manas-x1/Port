/*
 * Makes the 1200x630 link-preview image of every project from its thumbnail, into public/og/.
 * JPEG because several apps won't preview WebP. Needs ffmpeg. Run `npm run share-images` after
 * adding a project or changing a thumbnail; images newer than their thumbnail are skipped.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects/index.js';

const pub = fileURLToPath(new URL('../public', import.meta.url));
mkdirSync(`${pub}/og`, { recursive: true });

for (const p of projects) {
  if (!p.thumbnail) continue;
  const from = pub + p.thumbnail;
  const to = `${pub}/og/${p.slug}.jpg`;
  if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) continue;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', from, '-vf', 'scale=1200:630:force_original_aspect_ratio=increase:flags=lanczos,crop=1200:630', '-q:v', '4', '-pix_fmt', 'yuvj420p', to]);
  console.log(`${p.slug}.jpg  ${Math.round(statSync(to).size / 1024)} kB`);
}
