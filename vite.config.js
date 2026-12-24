import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * virtual:catalog — a light list of every project (src/data/card.js), worked out here so the browser
 * never downloads the full project data just to draw the archive.
 */
function catalog() {
  const ID = 'virtual:catalog';
  let server;
  const read = async (file) => (server ? server.ssrLoadModule(`/src/data/${file}`) : import(pathToFileURL(resolve('src/data', file)).href));
  return {
    name: 'catalog',
    configureServer(s) { server = s; },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return undefined;
      const [{ projects }, { toCard }] = await Promise.all([read('projects/index.js'), read('card.js')]);
      return `export default ${JSON.stringify(projects.map(toCard))}`;
    },
    // A changed project changes its card too
    handleHotUpdate({ file, server: s }) {
      if (!file.includes('/src/data/')) return;
      const mod = s.moduleGraph.getModuleById(`\0${ID}`);
      if (mod) s.moduleGraph.invalidateModule(mod);
      s.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  // The 3D models' unpacker finds its files next to itself, so the dev server must not bundle it
  optimizeDeps: { exclude: ['three/addons/loaders/DRACOLoader.js'], include: ['three', 'three/addons/loaders/GLTFLoader.js'] },
  plugins: [catalog(), react(), tailwindcss()],
  // The title card's worker is an ES module
  worker: { format: 'es' },
  build: isSsrBuild
    ? { outDir: '.build', copyPublicDir: false, minify: false }
    : {
        // Read by scripts/prerender.mjs to preload each page's own files
        manifest: true,
        target: 'es2022',
        rollupOptions: {
          output: {
            // React changes rarely: in its own long-cached file, a content edit only re-downloads the small app chunk
            manualChunks: (id) => (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id) ? 'react' : undefined),
          },
        },
      },
}));
