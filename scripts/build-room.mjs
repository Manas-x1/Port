// Builds the 3D scenes (room/, a Next.js app) to static files: /room/ and /bazaar/, sharing /_next/.
// The result is committed, so the normal site build needs nothing from room/. Run after changing a scene.
import { execSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

execSync('npm run build', { cwd: 'room', stdio: 'inherit', env: { ...process.env, ROOM_EXPORT: '1' } });
for (const dir of ['room', 'bazaar', '_next']) rmSync(`public/${dir}`, { recursive: true, force: true });
for (const item of ['room/index.html', 'bazaar/index.html', '_next']) cpSync(`room/out/${item}`, `public/${item}`, { recursive: true });
