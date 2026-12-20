// Builds The Last Wind (last-wind/, a Vite + Three.js game) to static files under /last-wind/.
// The result is committed, so the normal site build needs nothing from last-wind/. Run after changing it.
import { execSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

execSync('npm run build', { cwd: 'last-wind', stdio: 'inherit' });
rmSync('public/last-wind', { recursive: true, force: true });
cpSync('last-wind/dist', 'public/last-wind', { recursive: true });
