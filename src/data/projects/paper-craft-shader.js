import { shader, spot } from '../shader.js';

export default shader({
  slug: 'paper-craft-shader',
  title: 'Paper Craft Shader',
  summary: 'Turn any mesh in Blender into cut, folded and layered paper, with real card edges.',
  description:
    'A shader that gives models the look of cut card: a pale edge where the paper was sliced, fibres in the surface and printed patterns such as newsprint, dots and gingham.',
  engine: 'EEVEE and Cycles',
  accent: '#f0b93a',
  count: 18,
  main: {
    id: 'popup',
    shader: 'Paper',
    how: 'The Paper node covers the whole book. Pattern nodes print the dots, waves, gingham and newsprint onto it.',
    spots: [
      spot(52, 43, 'Dragon', 'Book Red, Book Dark Red'),
      spot(51, 34, 'Wing', 'Book Wing'),
      spot(35, 35, 'Fire', 'Book Flame A, B and C'),
      spot(62, 14, 'Moon', 'Book Moon'),
      spot(50, 20, 'Tower roof', 'Book Roof, Book Roof Light'),
      spot(50, 66, 'Castle walls', 'Book Cream, Book White'),
      spot(77.5, 71, 'Tree', 'Book Mustard'),
      spot(17, 23, 'Cloud', 'Book Cloud'),
      spot(36, 92, 'Pages', 'Book Printed Page', { shader: 'Paper + Newsprint' }),
      spot(59, 92, 'Waterfall', 'Book Water'),
    ],
    name: 'Pop-up book',
    alt: 'An open pop-up book with a paper castle, a red dragon breathing fire and paper clouds hanging on strings',
    model: 'an open book with a castle, a dragon and trees',
  },
  second: {
    id: 'dragon',
    shader: 'Paper',
    how: 'The same book from close up. Every scale and feather is its own cut piece.',
    spots: [
      spot(58.5, 67, 'Dragon', 'Book Red, Book Dark Red'),
      spot(55, 45, 'Wing', 'Book Wing'),
      spot(39, 62.5, 'Eye', 'Book Eye'),
      spot(18, 51, 'Fire', 'Book Flame A, B and C'),
      spot(74, 27, 'Moon', 'Book Moon'),
      spot(53, 15, 'Tower roof', 'Book Roof, Book Roof Light'),
      spot(7.5, 66, 'Cloud', 'Book Cloud'),
    ],
    name: 'Dragon, close up',
    alt: 'A red paper dragon with an orange wing breathing paper flames past a castle tower and a paper moon',
    model: 'the dragon in front of the castle towers',
  },
});
