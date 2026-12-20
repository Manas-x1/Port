// Builds The 24th Hour (24th-hour/, a Next.js app) to static files under /24th-hour/.
// The result is committed, so the normal site build needs nothing from 24th-hour/. Run after changing it.
import { execSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

execSync('npm run build', { cwd: '24th-hour', stdio: 'inherit', env: { ...process.env, H24_EXPORT: '1' } });
rmSync('public/24th-hour', { recursive: true, force: true });
for (const item of ['index.html', '_next']) cpSync(`24th-hour/out/${item}`, `public/24th-hour/${item}`, { recursive: true });
