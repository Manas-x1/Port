/*
 * Bakes earthrise's first frame (t = 0) into public/earthrise-poster.bin so the
 * title card can paint the scene the moment it mounts, instead of waiting for the
 * worker to download and run the scene's one-off setup. One byte per cell:
 * dot size (0-3) << 6 | palette index. Re-run (npm run bake:poster) after changing
 * the scene or its palette; the live worker frames take over from this one.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import earthrise, { DOTS } from '../src/components/ui/halftone/scenes/earthrise.js';
import { meta } from '../src/components/ui/halftone/scenes/earthrise-meta.js';

if (meta.palette.length > 64) throw new Error('palette no longer fits in 6 bits');

const N = meta.cols * meta.rows;
const color = new Uint8Array(N);
const text = earthrise()(0, { color });
const out = new Uint8Array(N);
// text rows are joined by "\n": skip one extra char per row
for (let r = 0, i = 0, k = 0; r < meta.rows; r++, i++) {
  for (let c = 0; c < meta.cols; c++, i++, k++) {
    const level = DOTS.indexOf(text[i]);
    if (level < 0) throw new Error(`unexpected character at row ${r}, col ${c}`);
    // an empty cell's colour is never drawn: leave it 0 so the file compresses well
    out[k] = level ? (level << 6) | color[k] : 0;
  }
}

const file = fileURLToPath(new URL('../public/earthrise-poster.bin', import.meta.url));
writeFileSync(file, out);
console.log(`wrote ${file} (${out.length} bytes)`);
