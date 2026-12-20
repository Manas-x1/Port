/*
 * Runs after the build. The site is one HTML file, so every shared link used to preview as the
 * home page: apps that draw previews read the HTML and never run the JavaScript. This writes a
 * copy of it per page (dist/work.html, dist/project/<slug>.html) with that page's own title,
 * description, image and address; Cloudflare serves them at /work and /project/<slug>.
 * The browser projects (/room/, /bazaar/, /24th-hour/ ...) are their own pages and get their tags added.
 * Last, it makes sitemap-main.xml and sitemap.txt from sitemap.xml, the only one to edit by hand.
 *
 *   node scripts/prerender-pages.mjs [dist folder]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/data/projects.js';
import { PAGES, SITE, SHARE_IMAGE, projectMeta } from '../src/data/pageMeta.js';

const dist = process.argv[2] || fileURLToPath(new URL('../dist', import.meta.url));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// A missing share image would preview as a blank box
const imageFor = (image) => (image && existsSync(join(dist, image)) ? image : SHARE_IMAGE);

const shell = readFileSync(join(dist, 'index.html'), 'utf8');

// Sets one tag's value and insists it was there: a silent miss would bring the old problem back
function set(html, name, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has no ${name} tag to fill in`);
  return html.replace(pattern, (_, before, after) => before + esc(value) + after);
}

function render(path, { title, description, image }) {
  const url = SITE + path;
  const picture = SITE + imageFor(image);
  let html = shell;
  html = set(html, 'title', /(<title>)[^<]*(<\/title>)/, title);
  html = set(html, 'description', /(<meta name="description" content=")[^"]*(")/, description);
  html = set(html, 'og:title', /(<meta property="og:title" content=")[^"]*(")/, title);
  html = set(html, 'og:description', /(<meta property="og:description" content=")[^"]*(")/, description);
  html = set(html, 'og:url', /(<meta property="og:url" content=")[^"]*(")/, url);
  html = set(html, 'og:image', /(<meta property="og:image" content=")[^"]*(")/, picture);
  html = set(html, 'twitter:image', /(<meta name="twitter:image" content=")[^"]*(")/, picture);
  html = set(html, 'canonical', /(<link rel="canonical" href=")[^"]*(")/, url);
  return html;
}

const pages = [
  ...Object.entries(PAGES).filter(([path]) => path !== '/'),
  ...projects.filter((p) => !p.live).map((p) => [`/project/${p.slug}`, projectMeta(p)]),
];
for (const [path, meta] of pages) {
  const file = join(dist, `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(path, meta));
}

// The browser projects keep the title and description they were built with
let live = 0;
for (const p of projects.filter((x) => x.live)) {
  const file = join(dist, p.live);
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  if (html.includes('property="og:title"')) continue;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title || !description) continue;
  const url = SITE + p.live.replace(/index\.html$/, '');
  const picture = SITE + imageFor(projectMeta(p).image);
  // title and description come out of HTML already escaped
  const tags = [
    `<link rel="canonical" href="${url}"/>`,
    '<meta property="og:type" content="website"/>',
    `<meta property="og:title" content="${title}"/>`,
    `<meta property="og:description" content="${description}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${picture}"/>`,
    '<meta name="twitter:card" content="summary_large_image"/>',
  ].join('');
  writeFileSync(file, html.replace('</head>', `${tags}</head>`));
  live++;
}

// Search engines were given all three addresses, so all three stay, from one source
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
writeFileSync(join(dist, 'sitemap-main.xml'), sitemap);
writeFileSync(join(dist, 'sitemap.txt'), `${urls.join('\n')}\n`);
const unlisted = pages.map(([path]) => SITE + path).filter((u) => !urls.includes(u));
if (unlisted.length) console.warn(`not in sitemap.xml: ${unlisted.join(', ')}`);

console.log(`prerendered ${pages.length} pages, tagged ${live} browser projects, ${urls.length} addresses in the sitemaps`);
