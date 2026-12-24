import { shader, spot } from '../shader.js';

export default shader({
  slug: 'watercolor-shader',
  title: 'Watercolor Shader',
  summary: 'Transparent washes, drying edges and real paper white for Blender EEVEE.',
  description:
    'A shader that paints 3D models in transparent layers, the way watercolour dries on paper. Colour pools and darkens at the edges, neighbouring washes bleed into each other, and the lightest areas are simply the paper showing through.',
  engine: 'EEVEE',
  accent: '#5fc6ea',
  count: 18,
  main: {
    id: 'koi-pond',
    shader: 'Watercolor Wash',
    how: 'The Watercolor Wash node paints every object here. Helper nodes add the patches on the fish, the loose strokes and the splashes around the pond.',
    spots: [
      spot(47, 21, 'Bridge', 'Vermilion Lacquer, Bridge Deck'),
      spot(68, 17, 'Stone lantern', 'Lantern Stone'),
      spot(56, 40, 'Koi', 'Koi Ogon, Fin Gold'),
      spot(38.5, 41, 'Koi', 'Koi Sanke, Fin White'),
      spot(67, 53, 'Koi', 'Koi Showa, Fin Ink'),
      spot(37, 68, 'Koi', 'Koi Hi Utsuri, Fin Orange'),
      spot(56, 78, 'Koi', 'Koi Kohaku, Fin Orange'),
      spot(32, 85, 'Lotus', 'Lotus Petal Pink'),
      spot(77, 48, 'Lily pad', 'Lily Pad Green'),
      spot(20, 31, 'Bank', 'Moss Bank, Mossy Stone'),
      spot(48, 58, 'Water', 'Pond Water'),
    ],
    name: 'Koi pond',
    alt: 'Five koi in a pond with a red arched bridge, a stone lantern and lotus flowers, painted in watercolour on white paper',
    model: 'a pond with koi, an arched bridge and lotus flowers',
  },
});
