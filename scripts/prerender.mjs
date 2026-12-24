/*
 * The last step of the build: writes every page as a finished HTML file, so a page is readable before any
 * JavaScript has arrived, and a shared link previews the page it points to.
 *
 *   dist/index.html, dist/work.html, dist/project/<slug>.html ...  (the host serves them without .html)
 *
 * Each file gets its own title, description, image and address, the page drawn by src/entry-server.jsx,
 * the styles inline (one request less before the first paint) and early hints for the files the page needs.
 * The browser projects (/room/, /last-wind/ ...) are pages of their own and get their tags added.
 * Last, it makes sitemap-main.xml and sitemap.txt from sitemap.xml, the only one to edit by hand.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projects } from '../src/data/projects/index.js';
import { NOT_FOUND, PAGES, SITE, SHARE_IMAGE, projectMeta } from '../src/data/pageMeta.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const { render: draw } = await import(pathToFileURL(join(root, '.build/entry-server.js')).href);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// A missing share image would preview as a blank box
const imageFor = (image) => (image && existsSync(join(dist, image)) ? image : SHARE_IMAGE);

const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'));
const entry = manifest['index.html'];

// The shell, with its stylesheet moved inside
let shell = readFileSync(join(dist, 'index.html'), 'utf8');
for (const file of entry.css ?? []) {
  const css = readFileSync(join(dist, file), 'utf8');
  shell = shell.replace(new RegExp(`<link rel="stylesheet"[^>]*href="/${file}"[^>]*>`), () => `<style>${css}</style>`);
}
if (/<link rel="stylesheet"[^>]*href="\/assets/.test(shell)) throw new Error('a stylesheet was left out of the page');

// The files a page needs beyond the entry, so the browser asks for them straight away
function hints(sources) {
  const js = new Set();
  const css = new Set();
  const add = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk === entry || js.has(chunk.file)) return;
    js.add(chunk.file);
    (chunk.css ?? []).forEach((f) => css.add(f));
    (chunk.imports ?? []).forEach(add);
  };
  for (const s of sources) {
    if (!manifest[s]) throw new Error(`${s} is not in the build`);
    add(s);
  }
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...js].filter((f) => !shell.includes(f)).map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].join('');
}

// Sets one tag's value and insists it was there: a silent miss would bring the old problem back
function set(html, name, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has no ${name} tag to fill in`);
  return html.replace(pattern, (_, before, after) => before + esc(value) + after);
}

async function page(path, { title, description, image }, sources) {
  const url = SITE + path;
  const picture = SITE + imageFor(image);
  let html = shell;
  html = set(html, 'title', /(<title>)[^<]*(<\/title>)/, title);
  html = set(html, 'og:title', /(<meta property="og:title" content=")[^"]*(")/, title);
  if (description) {
    html = set(html, 'description', /(<meta name="description" content=")[^"]*(")/, description);
    html = set(html, 'og:description', /(<meta property="og:description" content=")[^"]*(")/, description);
    html = set(html, 'og:url', /(<meta property="og:url" content=")[^"]*(")/, url);
    html = set(html, 'og:image', /(<meta property="og:image" content=")[^"]*(")/, picture);
    html = set(html, 'twitter:image', /(<meta name="twitter:image" content=")[^"]*(")/, picture);
    html = set(html, 'canonical', /(<link rel="canonical" href=")[^"]*(")/, url);
  }
  html = html.replace('</head>', () => `${hints(sources)}</head>`);
  const body = await draw(path);
  if (!html.includes('<div id="root"></div>')) throw new Error('index.html has no empty root to fill');
  return html.replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`);
}

const PAGE_SOURCES = { '/': [], '/about': ['src/pages/About.jsx'], '/work': ['src/pages/Work.jsx'], '/skills': ['src/pages/Skills.jsx'] };
const pages = [
  ...Object.entries(PAGES).map(([path, meta]) => [path, meta, PAGE_SOURCES[path]]),
  ...projects.filter((p) => !p.live).map((p) => [`/project/${p.slug}`, projectMeta(p), ['src/pages/Project.jsx', `src/data/projects/${p.slug}.js`]]),
];
let heaviest = 0;
for (const [path, meta, sources] of pages) {
  const file = join(dist, path === '/' ? 'index.html' : `${path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  const html = await page(path, meta, sources);
  heaviest = Math.max(heaviest, html.length);
  writeFileSync(file, html);
}
// Served for every address that has no file (wrangler.jsonc), with a real "not found" answer
const lost = (await page('/404', NOT_FOUND, ['src/pages/NotFound.jsx']))
  .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');
writeFileSync(join(dist, '404.html'), lost);
rmSync(join(dist, '.vite'), { recursive: true });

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

console.log(`wrote ${pages.length} pages (largest ${Math.round(heaviest / 1024)} kB), tagged ${live} browser projects, ${urls.length} addresses in the sitemaps`);
