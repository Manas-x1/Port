import { shader, spot } from '../shader.js';

export default shader({
  slug: 'knitted-wool-shader',
  title: 'Knitted Wool Shader',
  summary: 'Chunky hand-knitted yarn for any mesh in Blender, with real stitches and colour patterns.',
  description:
    'Stitches, twisted yarn and soft fuzz on any model, with no image textures. Stripes, hearts, snowflakes and Fair Isle patterns follow whole stitches, the way real knitting does.',
  engine: 'EEVEE and Cycles',
  accent: '#f79a6c',
  main: {
    id: 'fox',
    shader: 'Knit',
    how: 'The Knit node makes the stitches and their patterns. Wool Felt covers the stars, ears and pom-poms, and Yarn Strand winds the yarn balls.',
    spots: [
      spot(45, 62, 'Fox head', 'Fox Head'),
      spot(47, 86, 'Tail', 'Fox Tail'),
      spot(63, 72, 'Scarf', 'Scarf'),
      spot(25, 42, 'Tree', 'Tree Fair Isle'),
      spot(56, 33, 'Tree', 'Tree Snowflake'),
      spot(18, 11, 'Star', 'Felt Mustard', { shader: 'Wool Felt' }),
      spot(77.5, 82, 'Yarn ball', 'Yarn Red', { shader: 'Yarn Strand' }),
      spot(21, 88, 'Yarn ball', 'Yarn Blue', { shader: 'Yarn Strand' }),
      spot(4, 80, 'Snow', 'Snow Blanket'),
    ],
    name: 'Sleeping fox',
    alt: 'A knitted fox asleep in a striped scarf, among balls of yarn and knitted winter trees',
    model: 'a sleeping fox among cone-shaped trees',
  },
});
