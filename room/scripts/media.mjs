// The room reads its films, clips and pictures from the same paths as the main site.
// For local dev they are copied here from ../public; in the export the main site serves them.
import { cpSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

rmSync(new URL('../public', import.meta.url), { recursive: true, force: true });

const text = ['content', 'room', 'street', 'programs'].map((f) => readFileSync(new URL(`../lib/${f}.js`, import.meta.url), 'utf8')).join('\n');
const files = new Set(['/favicon.ico', ...[...text.matchAll(/['"](\/[\w./-]+\.(?:webp|mp4))['"]/g)].map((m) => m[1])]);
for (const [, project, name] of text.matchAll(/clip\('([\w-]+)', '([\w-]+)'/g)) for (const ext of ['mp4', 'webp']) files.add(`/projects/${project}/clips/${name}.${ext}`);

for (const p of ['stripe-concept-explainer', 'linear-concept-teaser', 'notion-concept-social']) files.add(`/projects/${p}/film-poster.webp`);
for (const f of files) {
  const out = new URL(`../public${f}`, import.meta.url);
  mkdirSync(new URL('./', out), { recursive: true });
  cpSync(new URL(`../../public${f}`, import.meta.url), out);
}
console.log(`room media: ${files.size} files`);
