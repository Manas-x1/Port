/**
 * UIManager — the whole interface: main menu, pause, settings, credits, the
 * fade overlay, quiet typographic cards and two tiny in-world hints.
 * OWNER: Audio & UI.
 *
 * A DOM overlay above the WebGL canvas. There is deliberately no HUD: no
 * minimap, no quest text, no markers. The cloth is the navigation system.
 *
 * Input: while a menu is open this class handles the keyboard itself
 * (arrows / W S, A D to adjust, Enter / Space / E to choose, Escape to go
 * back). While no menu is open it touches no key at all.
 *
 * Callbacks into Game are deferred by one animation frame so the key press
 * that chose "Resume" (or Escape) has already been consumed by the game's own
 * input edge-detection and cannot leak into play as a second pause / interact.
 */
import './styles.css';
import type {
  CardStyle,
  GameContext,
  IAudio,
  IInput,
  IPlayer,
  IUI,
  QualityLevel,
  Settings,
  SoundId,
  UICallbacks, FadeTone } from '../core/types';
import { clamp01, el, listen } from './dom';

type ScreenId = 'main' | 'pause' | 'settings' | 'credits';
type VolumeKey = 'masterVolume' | 'musicVolume' | 'sfxVolume';

interface MenuItem {
  readonly el: HTMLElement;
  activate?(): void;
  adjust?(direction: -1 | 1): void;
  /** Called when the selection leaves the item or its screen is reopened. */
  leave?(): void;
}

interface MenuScreen {
  readonly id: ScreenId;
  readonly el: HTMLElement;
  items: MenuItem[];
  index: number;
}

const TITLE = 'The Last Wind';
const TAGLINE = 'The wind knows the way.';
const HINT_KEY = 'last-wind:hint-move';
/** Seconds of standing still after waking before the movement hint appears. */
const MOVE_HINT_DELAY = 6;
const DEFAULT_CARD_SECONDS = 4.5;

export class UIManager implements IUI {
  private readonly root: HTMLDivElement;
  private readonly fadeEl: HTMLDivElement;
  private readonly cardEl: HTMLDivElement;
  private readonly cardTitle: HTMLDivElement;
  private readonly cardSubtitle: HTMLDivElement;
  private readonly interactEl: HTMLDivElement;
  private readonly moveEl: HTMLDivElement;
  private readonly mainList: HTMLElement;

  private readonly screens: Record<ScreenId, MenuScreen>;
  /** Open screens, root first. Empty = no menu. */
  private stack: ScreenId[] = [];

  private settings: Settings;
  /** Re-draw functions for the settings controls. */
  private readonly refreshers: (() => void)[] = [];

  private readonly disposers: (() => void)[] = [];
  /** Listeners of the main menu entries, which are rebuilt on every showMainMenu(). */
  private readonly mainDisposers: (() => void)[] = [];
  /** Where item builders currently register their listeners. */
  private bucket: (() => void)[] = this.disposers;
  private disposed = false;
  private audioUnlocked = false;

  private fadeTimer: ReturnType<typeof setTimeout> | null = null;
  private fadeResolve: (() => void) | null = null;

  private cardTimers: ReturnType<typeof setTimeout>[] = [];
  private lastCardKey = '';
  private lastCardAt = -Infinity;

  private moveHintDone: boolean;
  private moveHintTimer: ReturnType<typeof setInterval> | null = null;
  private moveHintIdle = 0;

  constructor(
    private readonly ctx: GameContext,
    private readonly callbacks: UICallbacks,
  ) {
    this.settings = { ...ctx.settings };
    this.moveHintDone = UIManager.readFlag(HINT_KEY);

    // ---- static layers
    this.interactEl = el('div', { class: 'lw-interact', attrs: { 'aria-hidden': 'true' } }, [
      el('span', { class: 'lw-interact__ring', text: 'E' }),
    ]);
    this.moveEl = el(
      'div',
      { class: 'lw-move', attrs: { 'aria-hidden': 'true' } },
      ['W', 'A', 'S', 'D'].map((key) => el('span', { text: key })),
    );
    const hints = el('div', { class: 'lw-hints' }, [this.interactEl, this.moveEl]);

    this.fadeEl = el('div', { class: 'lw-fade', attrs: { 'aria-hidden': 'true' } });

    this.cardTitle = el('div', { class: 'lw-card__title' });
    this.cardSubtitle = el('div', { class: 'lw-card__subtitle' });
    this.cardEl = el('div', { class: 'lw-card', attrs: { role: 'status', 'aria-live': 'polite' } }, [
      this.cardTitle,
      el('div', { class: 'lw-card__rule' }),
      this.cardSubtitle,
    ]);

    const scrim = el('div', { class: 'lw-scrim', attrs: { 'aria-hidden': 'true' } });

    // ---- screens
    this.mainList = el('nav', { class: 'lw-list', attrs: { role: 'menu', 'aria-label': 'Main menu' } });
    this.screens = {
      main: this.buildMain(),
      pause: this.buildPause(),
      settings: this.buildSettings(),
      credits: this.buildCredits(),
    };

    this.root = el('div', { class: 'lw-ui' }, [
      hints,
      this.fadeEl,
      this.cardEl,
      scrim,
      this.screens.main.el,
      this.screens.pause.el,
      this.screens.settings.el,
      this.screens.credits.el,
    ]);
    const host = ctx.renderer.domElement.parentElement ?? document.body;
    host.appendChild(this.root);
    this.render();

    // ---- input
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('pointerdown', this.onFirstGesture, true);
    this.disposers.push(
      () => window.removeEventListener('keydown', this.onKeyDown),
      () => window.removeEventListener('keyup', this.onKeyUp),
      () => window.removeEventListener('pointerdown', this.onFirstGesture, true),
    );

    // ---- game events
    const events = ctx.events;
    this.disposers.push(
      events.on('story:card', ({ title, subtitle, duration, style }) => this.showCard(title, subtitle, duration, style)),
      events.on('game:pause', ({ paused }) => this.setPaused(paused)),
      events.on('interact:available', ({ id }) => this.interactEl.classList.toggle('is-visible', id !== null)),
      events.on('player:woke', () => this.armMoveHint()),
      events.on('player:step', () => {
        if (this.moveHintTimer !== null) this.finishMoveHint();
      }),
      events.on('settings:changed', (settings) => {
        this.settings = { ...settings };
        this.refreshSettings();
      }),
    );
  }

  // --------------------------------------------------------------------- IUI

  showMainMenu(options: { canContinue: boolean }): void {
    if (this.disposed) return;
    this.buildMainList(options.canContinue);
    this.root.classList.add('is-fresh'); // the title "settles" only when the menu first appears
    this.stack = ['main'];
    this.interactEl.classList.remove('is-visible');
    this.render();
  }

  hideMainMenu(): void {
    if (this.stack[0] !== 'main') return;
    this.stack = [];
    this.render();
  }

  setPaused(paused: boolean): void {
    if (this.disposed) return;
    if (paused) {
      if (this.stack[0] === 'main' || this.stack[0] === 'pause') return;
      this.resetScreen(this.screens.pause);
      this.stack = ['pause'];
      this.render();
    } else if (this.stack[0] === 'pause') {
      this.stack = [];
      this.render();
    }
  }

  fadeTo(opacity: number, seconds: number, tone: FadeTone = 'dark'): Promise<void> {
    const target = clamp01(Number.isFinite(opacity) ? opacity : 0);
    const node = this.fadeEl;
    if (target > 0) node.classList.toggle('lw-fade--light', tone === 'light');

    // A newer fade supersedes the old one; whoever awaited the old one is released.
    if (this.fadeTimer !== null) clearTimeout(this.fadeTimer);
    this.fadeTimer = null;
    const previous = this.fadeResolve;
    this.fadeResolve = null;
    previous?.();

    if (this.disposed || !(seconds > 0)) {
      node.style.transition = 'none';
      node.style.opacity = String(target);
      return Promise.resolve();
    }

    // Start from wherever the overlay actually is right now.
    const current = getComputedStyle(node).opacity;
    node.style.transition = 'none';
    node.style.opacity = current;
    void node.offsetWidth; // commit the starting value
    node.style.transition = `opacity ${seconds}s cubic-bezier(0.45, 0, 0.55, 1)`;
    node.style.opacity = String(target);

    return new Promise<void>((resolve) => {
      this.fadeResolve = resolve;
      this.fadeTimer = setTimeout(
        () => {
          this.fadeTimer = null;
          this.fadeResolve = null;
          resolve();
        },
        seconds * 1000 + 30,
      );
    });
  }

  /**
   * Quiet typographic card.
   * - 'chapter' (default): thin numeral / title, red rule, small tracked subtitle, in the lower fifth.
   * - 'line': one quiet sentence in italic serif, no numeral or rule.
   * - 'title': the game-title treatment, centred, for the very end.
   */
  showCard(title?: string, subtitle?: string, duration?: number, style: CardStyle = 'chapter'): void {
    if (this.disposed) return;
    const first = (title ?? '').trim();
    const second = (subtitle ?? '').trim();
    if (!first && !second) return;
    const hold = duration !== undefined && Number.isFinite(duration) && duration > 0 ? duration : DEFAULT_CARD_SECONDS;

    // A 'chapter' card with no title is just a sentence: give it the sentence look.
    const look: CardStyle = style === 'chapter' && !first ? 'line' : style;
    let heading = first;
    let line = second;
    if (look === 'line') {
      heading = '';
      line = first && second ? `${first}\n${second}` : first || second;
    } else if (look === 'title' && !first) {
      heading = second;
      line = '';
    }

    // The same card can arrive twice in one breath (a direct call plus the 'story:card' event): show it once.
    const key = `${look}\n${heading}\n${line}`;
    const now = performance.now();
    if (key === this.lastCardKey && now - this.lastCardAt < 800) return;
    this.lastCardKey = key;
    this.lastCardAt = now;

    for (const timer of this.cardTimers) clearTimeout(timer);
    this.cardTimers = [];
    const card = this.cardEl;

    const present = (): void => {
      card.classList.remove('is-swapping');
      this.cardTitle.textContent = heading;
      this.cardSubtitle.textContent = line;
      card.classList.toggle('lw-card--single', !heading || !line);
      card.classList.toggle('lw-card--line', look === 'line');
      card.classList.toggle('lw-card--title', look === 'title');
      void card.offsetWidth;
      card.classList.add('is-visible');
      // Cards live where the hints live; the hints step aside while one is speaking.
      this.root.classList.toggle('has-card', look !== 'title');
      // 1.8 s in, hold, then the stylesheet's slow fade out.
      this.cardTimers.push(
        setTimeout(
          () => {
            card.classList.remove('is-visible');
            this.root.classList.remove('has-card');
          },
          (1.8 + hold) * 1000,
        ),
      );
    };

    if (card.classList.contains('is-visible')) {
      // Let the current card bow out quickly before the next one speaks.
      card.classList.add('is-swapping');
      card.classList.remove('is-visible');
      this.cardTimers.push(setTimeout(present, 560));
    } else {
      present();
    }
  }

  showCredits(): void {
    if (this.disposed || this.stack.includes('credits')) return;
    this.open('credits');
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const off of this.disposers) off();
    this.disposers.length = 0;
    for (const off of this.mainDisposers) off();
    this.mainDisposers.length = 0;
    if (this.fadeTimer !== null) clearTimeout(this.fadeTimer);
    this.fadeTimer = null;
    const pending = this.fadeResolve;
    this.fadeResolve = null;
    pending?.();
    for (const timer of this.cardTimers) clearTimeout(timer);
    this.cardTimers = [];
    if (this.moveHintTimer !== null) clearInterval(this.moveHintTimer);
    this.moveHintTimer = null;
    this.stack = [];
    this.root.remove();
  }

  // ----------------------------------------------------------- screen build

  private buildMain(): MenuScreen {
    const header = el('header', { class: 'lw-title' }, [
      el('h1', { class: 'lw-title__name', text: TITLE }),
      el('div', { class: 'lw-thread', attrs: { 'aria-hidden': 'true' } }),
      el('p', { class: 'lw-title__tagline', text: TAGLINE }),
    ]);
    const section = el('section', { class: 'lw-screen lw-screen--main', attrs: { 'aria-label': TITLE } }, [
      header,
      this.mainList,
      UIManager.footer([
        ['↑ ↓', 'Choose'],
        ['Enter', 'Select'],
      ]),
    ]);
    return { id: 'main', el: section, items: [], index: 0 };
  }

  /** (Re)creates the main menu entries; "Continue" only exists when there is something to continue. */
  private buildMainList(canContinue: boolean): void {
    const screen = this.screens.main;
    for (const off of this.mainDisposers) off();
    this.mainDisposers.length = 0;
    this.mainList.replaceChildren();
    const items: MenuItem[] = [];
    screen.items = items;
    this.bucket = this.mainDisposers;

    if (canContinue) {
      items.push(
        this.textItem(screen, 'Continue', () => {
          this.closeAll();
          this.defer(() => this.callbacks.onContinue());
        }),
      );
    }
    const start = (): void => {
      this.closeAll();
      this.defer(() => this.callbacks.onStart());
    };
    // Starting over erases the journey so far: ask once, quietly, in place.
    items.push(
      canContinue ? this.confirmItem(screen, 'New Journey', 'Begin again?', start) : this.textItem(screen, 'New Journey', start),
    );
    items.push(this.textItem(screen, 'Settings', () => this.open('settings')));
    items.push(this.textItem(screen, 'Credits', () => this.open('credits')));

    this.bucket = this.disposers;
    for (const item of items) this.mainList.appendChild(item.el);
    screen.index = 0;
  }

  private buildPause(): MenuScreen {
    const list = el('nav', { class: 'lw-list', attrs: { role: 'menu', 'aria-label': 'Pause menu' } });
    const section = el('section', { class: 'lw-screen lw-screen--pause', attrs: { 'aria-label': 'Paused' } }, [
      el('h2', { class: 'lw-heading', text: 'Paused' }),
      el('div', { class: 'lw-thread', attrs: { 'aria-hidden': 'true' } }),
      list,
      UIManager.footer([
        ['↑ ↓', 'Choose'],
        ['Enter', 'Select'],
        ['Esc', 'Resume'],
      ]),
    ]);
    const screen: MenuScreen = { id: 'pause', el: section, items: [], index: 0 };
    screen.items = [
      this.textItem(screen, 'Resume', () => this.resume()),
      this.confirmItem(screen, 'Restart Chapter', 'Restart the chapter?', () => {
        this.closeAll();
        this.defer(() => this.callbacks.onRestartChapter());
      }),
      this.textItem(screen, 'Photo Mode', () => this.callbacks.onPhoto()),
      this.textItem(screen, 'Settings', () => this.open('settings')),
      this.textItem(screen, 'Quit to Menu', () => {
        this.closeAll();
        this.defer(() => this.callbacks.onQuitToMenu());
      }),
    ];
    for (const item of screen.items) list.appendChild(item.el);
    return screen;
  }

  private buildSettings(): MenuScreen {
    const rows = el('div', { class: 'lw-rows' });
    const section = el('section', { class: 'lw-screen lw-screen--settings', attrs: { 'aria-label': 'Settings' } }, [
      el('h2', { class: 'lw-heading', text: 'Settings' }),
      el('div', { class: 'lw-thread', attrs: { 'aria-hidden': 'true' } }),
      rows,
      UIManager.footer([
        ['↑ ↓', 'Choose'],
        ['← →', 'Adjust'],
        ['Esc', 'Back'],
      ]),
    ]);
    const screen: MenuScreen = { id: 'settings', el: section, items: [], index: 0 };

    const quality: readonly (readonly [string, QualityLevel])[] = [
      ['Low', 'low'],
      ['Medium', 'medium'],
      ['High', 'high'],
    ];
    const onOff: readonly (readonly [string, boolean])[] = [
      ['On', true],
      ['Off', false],
    ];

    screen.items = [
      this.choiceRow(
        screen,
        'Graphics',
        quality,
        () => this.settings.quality,
        (value) => this.commit({ ...this.settings, quality: value }),
      ),
      this.choiceRow(
        screen,
        'Shadows',
        onOff,
        () => this.settings.shadows,
        (value) => this.commit({ ...this.settings, shadows: value }),
      ),
      this.choiceRow(
        screen,
        'Post-processing',
        onOff,
        () => this.settings.postFx,
        (value) => this.commit({ ...this.settings, postFx: value }),
      ),
      this.sliderRow(screen, 'Master volume', 'masterVolume'),
      this.sliderRow(screen, 'Music', 'musicVolume'),
      this.sliderRow(screen, 'Effects', 'sfxVolume'),
      this.textItem(screen, 'Back', () => this.back(), 'lw-item--back'),
    ];
    for (const item of screen.items) rows.appendChild(item.el);
    this.refreshSettings();
    return screen;
  }

  private buildCredits(): MenuScreen {
    const list = el('nav', { class: 'lw-list', attrs: { role: 'menu', 'aria-label': 'Credits' } });
    const section = el('section', { class: 'lw-screen lw-screen--credits', attrs: { 'aria-label': 'Credits' } }, [
      el('header', { class: 'lw-title' }, [
        el('h2', { class: 'lw-title__name', text: TITLE }),
        el('div', { class: 'lw-thread', attrs: { 'aria-hidden': 'true' } }),
      ]),
      el('div', { class: 'lw-credits' }, [
        el('p', { text: 'A journey in seven chapters' }),
        el('p', { text: 'Built with Three.js' }),
        el('p', { text: 'Design, code, models and music made for this game' }),
        el('p', { class: 'lw-credits__line', text: TAGLINE }),
      ]),
      list,
    ]);
    const screen: MenuScreen = { id: 'credits', el: section, items: [], index: 0 };
    screen.items = [this.textItem(screen, 'Back', () => this.back(), 'lw-item--back')];
    list.appendChild(screen.items[0].el);
    return screen;
  }

  private static footer(keys: readonly (readonly [string, string])[]): HTMLElement {
    const foot = el('p', { class: 'lw-foot', attrs: { 'aria-hidden': 'true' } });
    keys.forEach(([key, label], index) => {
      if (index > 0) foot.appendChild(document.createTextNode('\u2003·\u2003'));
      foot.appendChild(el('b', { text: key }));
      foot.appendChild(document.createTextNode(`\u2002${label}`));
    });
    return foot;
  }

  // ------------------------------------------------------------ item kinds

  private textItem(screen: MenuScreen, label: string, activate: () => void, extraClass = ''): MenuItem {
    const button = el('button', {
      class: extraClass ? `lw-item ${extraClass}` : 'lw-item',
      text: label,
      attrs: { type: 'button', role: 'menuitem', tabindex: '-1' },
    });
    const item: MenuItem = { el: button, activate };
    this.bindPointer(screen, item);
    return item;
  }

  /** An entry that asks once before doing something that cannot be undone. */
  private confirmItem(screen: MenuScreen, label: string, question: string, action: () => void): MenuItem {
    let armed = false;
    const item = this.textItem(screen, label, () => {
      if (!armed) {
        armed = true;
        item.el.textContent = question;
        item.el.classList.add('is-confirm');
        return;
      }
      reset();
      action();
    });
    const reset = (): void => {
      armed = false;
      item.el.textContent = label;
      item.el.classList.remove('is-confirm');
    };
    item.leave = reset;
    return item;
  }

  private choiceRow<T>(
    screen: MenuScreen,
    label: string,
    options: readonly (readonly [string, T])[],
    get: () => T,
    set: (value: T) => void,
  ): MenuItem {
    const group = el('span', { class: 'lw-seg' });
    const row = el('div', { class: 'lw-row', attrs: { role: 'group', 'aria-label': label, tabindex: '-1' } }, [
      el('span', { class: 'lw-row__label', text: label }),
      group,
    ]);
    const currentIndex = (): number => options.findIndex(([, value]) => value === get());
    const choose = (index: number): void => {
      if (index === currentIndex() || index < 0 || index >= options.length) return;
      set(options[index][1]);
    };
    const item: MenuItem = {
      el: row,
      adjust: (direction) => choose(currentIndex() + direction),
      activate: () => choose((currentIndex() + 1) % options.length),
    };

    const buttons = options.map(([text], index) => {
      const button = el('button', { class: 'lw-seg__opt', text, attrs: { type: 'button', tabindex: '-1' } });
      this.disposers.push(
        listen(button, 'click', (event) => {
          event.stopPropagation();
          this.select(screen, screen.items.indexOf(item), true);
          if (index !== currentIndex()) this.sound('ui-select');
          choose(index);
        }),
      );
      group.appendChild(button);
      return button;
    });
    this.refreshers.push(() => {
      const active = currentIndex();
      buttons.forEach((button, index) => {
        button.classList.toggle('is-on', index === active);
        button.setAttribute('aria-pressed', String(index === active));
      });
    });
    this.bindPointer(screen, item, false);
    return item;
  }

  private sliderRow(screen: MenuScreen, label: string, key: VolumeKey): MenuItem {
    const track = el('span', { class: 'lw-slider__track' }, [
      el('span', { class: 'lw-slider__fill' }),
      el('span', { class: 'lw-slider__thumb' }),
    ]);
    const readout = el('span', { class: 'lw-slider__value' });
    const slider = el(
      'span',
      { class: 'lw-slider', attrs: { role: 'slider', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100' } },
      [track, readout],
    );
    const row = el('div', { class: 'lw-row', attrs: { tabindex: '-1' } }, [
      el('span', { class: 'lw-row__label', text: label }),
      slider,
    ]);

    const setValue = (value: number): void => {
      const next = Math.round(clamp01(value) * 100) / 100;
      if (next === this.settings[key]) return;
      const settings = { ...this.settings };
      settings[key] = next;
      this.commit(settings);
      this.sound('ui-move'); // doubles as a level preview
    };
    const item: MenuItem = {
      el: row,
      adjust: (direction) => setValue(Math.round((this.settings[key] + direction * 0.05) * 20) / 20),
    };

    let dragging = false;
    const fromPointer = (event: PointerEvent): void => {
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) return;
      setValue((event.clientX - rect.left) / rect.width);
    };
    this.disposers.push(
      listen(track, 'pointerdown', (event) => {
        if (event.button !== 0 && event.pointerType === 'mouse') return;
        event.preventDefault();
        dragging = true;
        try {
          track.setPointerCapture(event.pointerId);
        } catch {
          // capture is a nicety, not a requirement
        }
        this.select(screen, screen.items.indexOf(item), true);
        fromPointer(event);
      }),
      listen(track, 'pointermove', (event) => {
        if (dragging) fromPointer(event);
      }),
      listen(track, 'pointerup', () => {
        dragging = false;
      }),
      listen(track, 'pointercancel', () => {
        dragging = false;
      }),
    );

    this.refreshers.push(() => {
      const value = clamp01(this.settings[key]);
      const percent = String(Math.round(value * 100));
      track.style.setProperty('--lw-value', String(value));
      readout.textContent = percent;
      slider.setAttribute('aria-valuenow', percent);
    });
    this.bindPointer(screen, item, false);
    return item;
  }

  /** Mouse hover selects; click chooses (for plain entries). */
  private bindPointer(screen: MenuScreen, item: MenuItem, clickActivates = true): void {
    this.bucket.push(
      listen(item.el, 'pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        this.select(screen, screen.items.indexOf(item));
      }),
    );
    if (!clickActivates) return;
    this.bucket.push(
      listen(item.el, 'click', () => {
        if (this.current() !== screen) return;
        this.select(screen, screen.items.indexOf(item), true);
        this.activate(item);
      }),
    );
  }

  // ------------------------------------------------------------- navigation

  private current(): MenuScreen | null {
    const id = this.stack[this.stack.length - 1];
    return id ? this.screens[id] : null;
  }

  private open(id: ScreenId): void {
    const screen = this.screens[id];
    this.resetScreen(screen);
    if (id === 'settings') this.refreshSettings();
    this.root.classList.remove('is-fresh');
    this.stack.push(id);
    this.render();
  }

  private resetScreen(screen: MenuScreen): void {
    for (const item of screen.items) item.leave?.();
    screen.index = 0;
  }

  private closeAll(): void {
    this.stack = [];
    this.render();
  }

  private resume(): void {
    this.closeAll();
    this.defer(() => this.callbacks.onResume());
  }

  /** Escape / Back. */
  private back(): void {
    const root = this.stack[0];
    if (this.stack.length > 1) {
      this.stack.pop();
      this.render();
      return;
    }
    if (root === 'pause') {
      this.resume();
    } else if (root === 'credits') {
      // Credits shown on their own (end of the journey): going back returns to the menu.
      this.closeAll();
      this.defer(() => this.callbacks.onQuitToMenu());
    }
    // The main menu is the bottom of the stack: nothing to go back to.
  }

  private select(screen: MenuScreen, index: number, silent = false): void {
    if (index < 0 || index >= screen.items.length) return;
    const changed = index !== screen.index;
    if (changed) screen.items[screen.index]?.leave?.();
    screen.index = index;
    this.paintSelection(screen);
    if (changed && !silent) this.sound('ui-move');
  }

  private paintSelection(screen: MenuScreen): void {
    screen.items.forEach((item, index) => item.el.classList.toggle('is-selected', index === screen.index));
    if (this.current() !== screen) return;
    const target = screen.items[screen.index]?.el;
    if (target && document.activeElement !== target) target.focus({ preventScroll: true });
  }

  private activate(item: MenuItem): void {
    if (!item.activate) return;
    this.sound('ui-select');
    item.activate();
  }

  private render(): void {
    const top = this.current();
    const root = this.stack[0];
    this.root.classList.toggle('is-menu', top !== null);
    if (top && root) {
      this.root.dataset.screen = top.id;
      this.root.dataset.root = root;
    } else {
      delete this.root.dataset.screen;
      delete this.root.dataset.root;
    }
    for (const screen of Object.values(this.screens)) {
      const active = screen === top;
      screen.el.classList.toggle('is-active', active);
      screen.el.toggleAttribute('inert', !active);
      screen.el.setAttribute('aria-hidden', String(!active));
    }
    if (top) {
      this.paintSelection(top);
    } else {
      // Hand the keyboard back to the game.
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && this.root.contains(focused)) focused.blur();
    }
  }

  // ------------------------------------------------------------------ input

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    this.onFirstGesture(event);
    const screen = this.current();
    if (!screen) return; // no menu: every key belongs to the game
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    switch (event.code) {
      case 'ArrowUp':
      case 'KeyW':
        this.move(screen, -1);
        break;
      case 'ArrowDown':
      case 'KeyS':
        this.move(screen, 1);
        break;
      case 'Tab':
        this.move(screen, event.shiftKey ? -1 : 1);
        break;
      case 'ArrowLeft':
      case 'KeyA':
        this.adjust(screen, -1);
        break;
      case 'ArrowRight':
      case 'KeyD':
        this.adjust(screen, 1);
        break;
      case 'Enter':
      case 'NumpadEnter':
      case 'Space':
      case 'KeyE': {
        const item = screen.items[screen.index];
        if (!event.repeat && item) this.activate(item);
        break;
      }
      case 'Escape':
      case 'Backspace':
        if (!event.repeat) {
          if (this.stack.length > 1) this.sound('ui-select');
          this.back();
        }
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  /** Stops Space / Enter from also "clicking" whichever button holds focus. */
  private readonly onKeyUp = (event: KeyboardEvent): void => {
    if (!this.current()) return;
    if (event.code === 'Space' || event.code === 'Enter' || event.code === 'NumpadEnter') event.preventDefault();
  };

  /** Audio may only start from a real user gesture. */
  private readonly onFirstGesture = (event: Event): void => {
    if (this.audioUnlocked || !event.isTrusted) return;
    this.audioUnlocked = true;
    window.removeEventListener('pointerdown', this.onFirstGesture, true);
    const audio = this.ctx.audio as IAudio | undefined;
    if (audio) void audio.unlock().catch(() => undefined);
  };

  private move(screen: MenuScreen, direction: -1 | 1): void {
    const count = screen.items.length;
    if (count === 0) return;
    this.select(screen, (screen.index + direction + count) % count);
  }

  private adjust(screen: MenuScreen, direction: -1 | 1): void {
    const item = screen.items[screen.index];
    if (!item?.adjust) return;
    const before = this.settings;
    item.adjust(direction);
    // Sliders voice themselves; choices get the small tick here.
    if (this.settings !== before && !item.el.querySelector('.lw-slider')) this.sound('ui-move');
  }

  // ---------------------------------------------------------------- helpers

  private commit(next: Settings): void {
    this.settings = next;
    this.refreshSettings();
    // Game persists and applies; it always receives a fresh object.
    this.callbacks.onSettingsChanged({ ...next });
  }

  private refreshSettings(): void {
    for (const refresh of this.refreshers) refresh();
  }

  private sound(id: SoundId): void {
    const audio = this.ctx.audio as IAudio | undefined;
    if (!audio) return;
    try {
      audio.play(id);
    } catch {
      // sound is never worth breaking a menu for
    }
  }

  /**
   * Runs `fn` after the game's next frame (see the header note). Falls back to
   * a timer so a throttled / hidden tab can never leave a choice un-acted.
   */
  private defer(fn: () => void): void {
    let done = false;
    const run = (): void => {
      if (done || this.disposed) return;
      done = true;
      fn();
    };
    requestAnimationFrame(run);
    setTimeout(run, 160);
  }

  // ----------------------------------------------------- first-movement hint

  private armMoveHint(): void {
    if (this.moveHintDone || this.moveHintTimer !== null || this.disposed) return;
    this.moveHintIdle = 0;
    const step = 0.25;
    this.moveHintTimer = setInterval(() => {
      if (this.stack.length > 0 || document.hidden) return; // menus and hidden tabs do not count as idling
      const input = this.ctx.input as IInput | undefined;
      const player = this.ctx.player as IPlayer | undefined;
      const moving = (input ? input.move.lengthSq() > 0.04 : false) || (player ? player.speed > 0.5 : false);
      if (moving) {
        this.finishMoveHint();
        return;
      }
      this.moveHintIdle += step;
      if (this.moveHintIdle >= MOVE_HINT_DELAY) this.moveEl.classList.add('is-visible');
    }, step * 1000);
  }

  /** The player has moved: the hint has done its job and never returns. */
  private finishMoveHint(): void {
    this.moveHintDone = true;
    if (this.moveHintTimer !== null) clearInterval(this.moveHintTimer);
    this.moveHintTimer = null;
    this.moveEl.classList.remove('is-visible');
    UIManager.writeFlag(HINT_KEY);
  }

  private static readFlag(key: string): boolean {
    try {
      return window.localStorage.getItem(key) === '1';
    } catch {
      return false;
    }
  }

  private static writeFlag(key: string): void {
    try {
      window.localStorage.setItem(key, '1');
    } catch {
      // private mode: the hint simply shows again next session
    }
  }
}
