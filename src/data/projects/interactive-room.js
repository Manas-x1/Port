// Projects with `live` open straight into the scene; there is no case-study page in between.
// The clips play on the archive card. The scenes are built from room/ by `npm run build:room`.
export default {
  slug: 'interactive-room',
  title: 'Interactive Room',
  group: 'Web',
  category: 'Interactive 3D website',
  accent: '#f0b65a',
  tile: { ratio: 1.6 },
  live: '/room/index.html',
  thumbnail: '/projects/interactive-room/thumbnail.webp',
  clips: [
    { src: '/projects/interactive-room/clips/01-curtains-and-lamp.mp4', poster: '/projects/interactive-room/clips/01-curtains-and-lamp.webp', caption: 'Curtains and lamp' },
    { src: '/projects/interactive-room/clips/02-window-at-night.mp4', poster: '/projects/interactive-room/clips/02-window-at-night.webp', caption: 'The window open at night' },
    { src: '/projects/interactive-room/clips/03-bedsheet.mp4', poster: '/projects/interactive-room/clips/03-bedsheet.webp', caption: 'Pulling the bedsheet' },
    { src: '/projects/interactive-room/clips/04-shelf.mp4', poster: '/projects/interactive-room/clips/04-shelf.webp', caption: 'Zooming in on the shelf' },
  ],
};
