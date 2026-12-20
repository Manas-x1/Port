import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ROOM_EXPORT is set by the main site's `npm run build:room`, which serves /room/, /bazaar/ and /computer/ from static files
const exported = process.env.ROOM_EXPORT ? { output: 'export', trailingSlash: true } : {};

export default {
  ...exported,
  // This app sits inside another project, so pin the root here
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  devIndicators: false,
  agentRules: false,
};
