// What is installed on the old computer. Words come from content.js; this adds the playlists and the jokes.
import { OBJECTS, TOOLS } from './content';

const clip = (p, n, caption) => ({ src: `/projects/${p}/clips/${n}.mp4`, poster: `/projects/${p}/clips/${n}.webp`, caption });
const from = (id) => OBJECTS.find((o) => o.id === id);

const PLAYLISTS = {
  kaliya: [
    clip('kaliya-daman', '01-kaliya-coils', 'Kaliya below the surface'),
    clip('kaliya-daman', '02-monkey-eyes', 'A watcher'),
    clip('kaliya-daman', '03-cows-under-trees', 'Cows under the trees'),
    clip('kaliya-daman', '04-flute-hands', 'The flute'),
    clip('kaliya-daman', '05-krishna-flute', 'Krishna with the flute'),
    clip('kaliya-daman', '06-yashoda-scolds', 'Yashoda'),
    clip('kaliya-daman', '07-the-dive', 'The dive'),
    clip('kaliya-daman', '08-jaws', 'Kaliya attacks'),
    clip('kaliya-daman', '09-into-the-coils', 'Into the coils'),
    clip('kaliya-daman', '11-yashoda-looks-up', 'Yashoda on the riverbank'),
    clip('kaliya-daman', '12-friend-speaks', 'A friend'),
    clip('kaliya-daman', '10-krishna-on-the-rock', 'Calm after the storm'),
    clip('kaliya-daman', '13-cows-at-dusk', 'Cows at dusk'),
    clip('kaliya-daman', '14-birds', 'Dusk'),
  ],
  shiv: [
    clip('shiv-mahapuran', '01-third-eye', 'The third eye opens'),
    clip('shiv-mahapuran', '02-fire-beam', 'Fire across the snow'),
    clip('shiv-mahapuran', '03-virabhadra', 'Virabhadra'),
    clip('shiv-mahapuran', '04-gana-army', 'The gana army'),
    clip('shiv-mahapuran', '05-sati-fire', 'Sati’s fire'),
    clip('shiv-mahapuran', '06-cosmos', 'Through the cosmos'),
    clip('shiv-mahapuran', '07-snow-ridge', 'The walk through the snow'),
    clip('shiv-mahapuran', '08-bhairav-light', 'Shiv as light'),
    clip('shiv-mahapuran', '09-bhairav', 'Bhairav'),
    clip('shiv-mahapuran', '10-frozen-shiv', 'Frozen Kailash'),
    clip('shiv-mahapuran', '11-gulal', 'The ganas arrive'),
    clip('shiv-mahapuran', '12-lotus', 'The lotus birth'),
    clip('shiv-mahapuran', '13-light-streams', 'The tej'),
    clip('shiv-mahapuran', '14-glowing-face', 'The gods’ council'),
  ],
  ramayan: [
    clip('ramayan', '01-pushpak-clouds', 'The Pushpak Viman'),
    clip('ramayan', '02-river-dawn', 'Ram and Sita fly home'),
    clip('ramayan', '03-gods-in-clouds', 'Brothers reunited'),
    clip('ramayan', '04-ayodhya-above', 'Rangoli for the return'),
    clip('ramayan', '05-golden-light', 'Gold light'),
    clip('ramayan', '06-heart', 'Ram and Sita in Hanuman’s heart'),
    clip('ramayan', '07-arrow', 'Lav and Kush, young'),
    clip('ramayan', '08-young-archer', 'A young archer'),
    clip('ramayan', '09-yagna', 'The Ashwamedha yagna'),
    clip('ramayan', '10-offering', 'The offering'),
    clip('ramayan', '11-horse-light', 'The yagna horse'),
    clip('ramayan', '12-twin-bows', 'Ram takes up the bow'),
    clip('ramayan', '13-the-bow', 'Sita at court'),
    clip('ramayan', '14-palace-dusk', 'The palace at dusk'),
    clip('ramayan', '15-moonlit-court', 'Moonlit courtyard'),
    clip('ramayan', '16-earth-cracks', 'The earth opens'),
    clip('ramayan', '17-ghats', 'Ram, the last morning'),
    clip('ramayan', '18-into-saryu', 'Into the Saryu'),
    clip('ramayan', '19-sunset-saryu', 'Sunrise over the Saryu'),
  ],
};
const PAGES = { kaliya: '/project/kaliya-daman', shiv: '/project/shiv-mahapuran', ramayan: '/project/ramayan', Stripe: '/project/stripe-concept-explainer', Linear: '/project/linear-concept-teaser', Notion: '/project/notion-concept-social' };

export const FILMS = Object.fromEntries(Object.entries(PLAYLISTS).map(([id, list]) => [id, { ...from(id), list, page: PAGES[id] }]));
FILMS.motion = { ...from('laptop'), sub: '', list: from('laptop').films.map((f) => ({ src: f.src, poster: f.src.replace('film.mp4', 'film-poster.webp'), caption: f.name, text: f.text, rights: f.rights, page: PAGES[f.name], sound: true })) };
export const ABOUT = from('about'), YEARS = from('timeline').years, SKILLS = from('books').facts, LINKS = from('phone').links, BOOK = from('arbook');
export { TOOLS };
export const GENERATORS = { river: from('figures').facts[0], cloud: from('figures').facts[1] };

export const SITES = [
  { name: 'Interactive Room', text: 'A drawn bedroom. Pull the sheet, open the window.', href: '/room/index.html', img: '/projects/interactive-room/thumbnail.webp' },
  { name: 'Night Bazaar', text: 'A rainy street where every shop shows some work.', href: '/bazaar/index.html', img: '/projects/night-bazaar/thumbnail.webp' },
  { name: 'The 24th Hour', text: 'The history of the universe, told as one day.', href: '/24th-hour/index.html', img: '/projects/the-24th-hour/thumbnail.webp' },
];

export const WALLPAPERS = [
  { id: 'palace', name: 'Palace at dusk', src: '/projects/ramayan/clips/14-palace-dusk.webp' },
  { id: 'vrindavan', name: 'Vrindavan', src: '/projects/kaliya-daman/stills/22-vrindavan-dusk.webp' },
  { id: 'snow', name: 'Snow ridge', src: '/projects/shiv-mahapuran/clips/07-snow-ridge.webp' },
  { id: 'plain', name: 'Plain teal', color: '#2f7f78' },
];

// id, name, starting size, and where it shows. Every one can be linked to: /computer/#paint
export const APPS = [
  { id: 'welcome', name: 'Read me', icon: 'note', w: 430, h: 330 },
  { id: 'kaliya', name: 'Kaliya Daman', icon: 'kaliya', w: 720, h: 520, desk: 1, kind: 'Films' },
  { id: 'shiv', name: 'Shiv Mahapuran', icon: 'shiv', w: 720, h: 520, desk: 1, kind: 'Films' },
  { id: 'ramayan', name: 'Ramayan', icon: 'ramayan', w: 720, h: 520, desk: 1, kind: 'Films' },
  { id: 'motion', name: 'Motion films', icon: 'reel', w: 720, h: 520, desk: 1, kind: 'Films' },
  { id: 'river', name: 'River maker', icon: 'river', w: 620, h: 480, desk: 1, kind: '3D and web' },
  { id: 'cloud', name: 'Cloud maker', icon: 'cloud', w: 620, h: 480, desk: 1, kind: '3D and web' },
  { id: 'web', name: 'Internet', icon: 'globe', w: 640, h: 500, desk: 1, kind: '3D and web' },
  { id: 'book', name: 'Hanuman Chalisa', icon: 'book', w: 430, h: 400, desk: 1, kind: '3D and web' },
  { id: 'about', name: 'About Manas', icon: 'person', w: 560, h: 480, desk: 2, kind: 'Manas' },
  { id: 'mail', name: 'Mail', icon: 'mail', w: 560, h: 430, desk: 2, kind: 'Manas' },
  { id: 'paint', name: 'Paint', icon: 'paint', w: 690, h: 520, desk: 2, kind: 'Fun' },
  { id: 'game', name: 'Auto Rush', icon: 'auto', w: 400, h: 540, desk: 2, kind: 'Fun' },
  { id: 'bin', name: 'Recycle Bin', icon: 'bin', w: 560, h: 430, desk: 2, kind: 'Fun' },
  { id: 'display', name: 'Display', icon: 'screen', w: 400, h: 400 },
];
