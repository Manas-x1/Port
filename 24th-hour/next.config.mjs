import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// H24_EXPORT is set by the main site's `npm run build:24th-hour`, which serves this app
// as static files under /24th-hour/ (its own _next folder, so it never clashes with room/)
const exported = process.env.H24_EXPORT ? { output: 'export', trailingSlash: true, basePath: '/24th-hour' } : {};

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...exported,
  reactStrictMode: false,
  transpilePackages: ['three'],
  // this project lives inside another repository; pin the root to this folder
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
  devIndicators: false,
};

export default nextConfig;
