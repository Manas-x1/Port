/** Entry point. OWNER: Director. */
import { Game } from './game/Game';
import type { ChapterId } from './core/types';

const container = document.getElementById('app');
if (!container) throw new Error('#app container missing');

const params = new URLSearchParams(window.location.search);
const game = new Game(container, {
  skipMenu: params.has('skipmenu'),
  mute: params.has('mute'),
  startChapter: (params.get('chapter') as ChapterId | null) ?? undefined,
});

if (import.meta.env.DEV || params.has('debug')) {
  (window as unknown as { __lastWind: unknown }).__lastWind = { game, ctx: game.ctx, debug: game.debug };
}

game.init().catch((error) => {
  console.error('[the last wind] failed to start', error);
  const message = document.createElement('pre');
  message.style.cssText = 'position:fixed;inset:0;margin:0;padding:24px;color:#e9dfcc;background:#0c0b0a;font:14px/1.5 monospace;white-space:pre-wrap';
  message.textContent = `The Last Wind could not start.\n\n${error instanceof Error ? error.stack ?? error.message : String(error)}`;
  document.body.appendChild(message);
});
