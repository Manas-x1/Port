/**
 * shaderLabels.js — which material sits on which object in every shader scene, shown on the split view.
 * Read from the Blender scenes and their build scripts, not guessed from the pictures.
 * spot(x, y, object, material, options): x and y are percentages of the wide picture.
 *   shader: the node behind it when it is not the scene's own;  finishedOnly: hidden in the grey render.
 */
const spot = (x, y, object, material, options = {}) => ({ x, y, object, material, ...options });

export const shaderLabels = {
  island: {
    shader: 'Cel Shade',
    how: 'The Cel Shade node colours the solid pieces, each with its own palette. An Ink Outline material adds the black line. The waterfall and sky are flat colour with no lighting.',
    spots: [
      spot(76.5, 9, 'Balloon', 'Cel Balloon'),
      spot(88, 29, 'Cloud', 'Cel Cloud'),
      spot(65, 33, 'Tree', 'Cel Leaves Pink'),
      spot(32, 39, 'Tree', 'Cel Leaves Teal'),
      spot(46, 46, 'House walls', 'Cel Wall'),
      spot(45, 70, 'Grass and rock', 'Cel Island'),
      spot(63.5, 78, 'Waterfall', 'Cel Waterfall', { shader: 'Flat colour' }),
      spot(10, 62, 'Sky', 'Cel Sky', { shader: 'Flat colour', finishedOnly: true }),
    ],
  },
  knot: {
    shader: 'Cel shading',
    how: 'One striped cel material covers the knot. The planets share another, swapped between three sets of colours. An ink outline wraps every piece.',
    spots: [
      spot(54, 72, 'Knot', 'Stripes in teal, cream and pink'),
      spot(50, 50, 'Planet', 'Coral colours'),
      spot(29, 83, 'Planet', 'Indigo colours'),
      spot(72, 20.5, 'Planet', 'Mint colours'),
      spot(9, 38, 'Sky and sun', 'Painted sky', { shader: 'Flat colour', finishedOnly: true }),
    ],
  },
  ship: {
    shader: 'Ink Engrave',
    how: 'The Ink Engrave node draws the lines on the ship, sea, foam and clouds. Each material sets how those lines run. Red is its spot colour.',
    spots: [
      spot(48.5, 57, 'Sails', 'Ship Sails'),
      spot(50, 80, 'Hull', 'Ship Hull Planks'),
      spot(38.8, 57.5, 'Flag', 'Ship Red, Ship White Paint'),
      spot(30, 49, 'Hanging foam', 'Sea Foam'),
      spot(22, 76, 'Wave and sea', 'Sea'),
      spot(79, 43, 'Clouds', 'Cloud'),
      spot(61, 20, 'Gull', 'Ship Iron, Ship White Paint'),
    ],
  },
  shell: {
    shader: 'Ink Engrave',
    how: 'The Ink Engrave node draws every line here. On the shell they follow its ribs, and on the pearls they curve around the ball. Red is the same node with its spot colour on.',
    spots: [
      spot(50.5, 62, 'Shell', 'Shell, lines along the ribs'),
      spot(69.5, 84, 'Pearl', 'Pearl'),
      spot(13, 36, 'Pearl', 'Pearl'),
      spot(89, 74, 'Red pearl', 'Red Pearl, spot colour on'),
      spot(32, 10, 'Red pearl', 'Red Pearl, spot colour on'),
      spot(63, 17, 'Sky and sun', 'Engraved Backdrop', { finishedOnly: true }),
    ],
  },
  ramen: {
    shader: 'Pixel Shade',
    how: 'Every object uses the Pixel Shade node in its own colour. The Pixel Art node, set to the Neon Night 16 palette, then turns the whole picture into square pixels.',
    spots: [
      spot(48, 40, 'Awning', 'Ramen Red, Ramen Cream'),
      spot(36.5, 43, 'Lantern', 'Ramen Lantern Glow'),
      spot(61, 22, 'Neon bowl', 'Ramen Neon Magenta, Cyan'),
      spot(28, 56, 'Vending machine', 'Ramen Screen Cyan'),
      spot(30.5, 69, 'Cat', 'Ramen Cat Orange, Cat Cream'),
      spot(43, 61.5, 'Guest', 'Ramen Raincoat'),
      spot(57, 78, 'Counter', 'Ramen Wood'),
      spot(73, 84, 'Bicycle', 'Ramen Bike Paint'),
      spot(16, 34, 'Brick wall', 'Ramen Brick A, B and C'),
    ],
  },
  fox: {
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
  },
  desert: {
    shader: 'Gouache Paint',
    how: 'Gouache Paint colours the objects, and helper nodes add the rock layers, patches and stripes. The Gouache Painter node then repaints the whole picture in brush strokes.',
    spots: [
      spot(47, 73, 'Camper van', 'Van Blue, Van Cream'),
      spot(66, 66.5, 'Awning', 'Awning Stripe', { shader: 'Gouache Paint + Stripes' }),
      spot(68, 31, 'Rock tower', 'Canyon Rock', { shader: 'Gouache Paint + Strata' }),
      spot(27, 43, 'Far rocks', 'Mesa Near', { shader: 'Gouache Paint + Strata' }),
      spot(20, 60, 'Cactus', 'Cactus Skin', { shader: 'Gouache Paint + Patches' }),
      spot(72.5, 85.5, 'Agave', 'Agave Leaf'),
      spot(54, 91, 'Sand', 'Desert Sand', { shader: 'Gouache Paint + Patches' }),
      spot(34, 82, 'Dog', 'Dog Coat'),
      spot(16, 92, 'Road', 'Road', { shader: 'Gouache Paint + Patches' }),
      spot(35, 8.5, 'Cloud', 'Cloud'),
    ],
  },
  arcs: {
    shader: 'Gouache Paint',
    how: 'Every piece uses the Gouache Paint node in one of seven colours. The Gouache Painter node then repaints the whole picture in brush strokes.',
    spots: [
      spot(47, 48, 'Big arch', 'Terracotta, Ochre, Cream, Blue'),
      spot(47, 72, 'Ball', 'Terracotta'),
      spot(29, 77, 'Small arch', 'Rose, Navy'),
      spot(64, 83, 'Cradle', 'Navy, Sage, Rose'),
      spot(85, 71.5, 'Pebble stack', 'Navy, Sage, Rose'),
      spot(37, 25, 'Floating arc', 'Sage, Cream'),
      spot(58, 93, 'Ground', 'Ground', { shader: 'Gouache Paint + Patches' }),
      spot(80, 48, 'Sky', 'Backdrop', { shader: 'Colour gradient', finishedOnly: true }),
    ],
  },
  cafe: {
    shader: 'Riso Ink',
    how: 'The Riso Ink node gives each object its mix of coral, blue and yellow ink. The Riso Print node then prints the whole picture as halftone dots.',
    spots: [
      spot(51, 14, 'Coffee', 'Ink Coffee'),
      spot(46, 26.5, 'Cafe walls', 'Ink Pink'),
      spot(53, 49.5, 'Cafe ledge', 'Ink Red'),
      spot(62, 37, 'Water tank', 'Ink Orange'),
      spot(69.5, 47, 'Blossom tree', 'Ink Blossom'),
      spot(14, 74, 'Rocks', 'Ink Rock'),
      spot(14, 86, 'Water', 'Ink Harbour Water'),
      spot(29, 64, 'Van', 'Ink Yellow, Ink White'),
      spot(74, 9, 'Cloud', 'Ink Cloud'),
      spot(20, 38, 'City', 'Ink City Coral, City Blue'),
      spot(30, 17, 'Sky', 'Ink Sunset Sky', { shader: 'Riso Sunset', finishedOnly: true }),
    ],
  },
  toys: {
    shader: 'Riso Ink',
    how: 'The Riso Ink node gives each piece its ink mix, and stripes, checks and bands are patterns fed into it. The Riso Print node then prints the whole picture as halftone dots.',
    spots: [
      spot(48.5, 29, 'Striped ball', 'Toy Ball Stripes'),
      spot(45, 37, 'Arch', 'Toy Red'),
      spot(40.5, 53.5, 'Ring', 'Toy Blue'),
      spot(44, 64, 'Roof tiles', 'Toy Tiles'),
      spot(38.5, 85, 'Main tower', 'Toy Pink Bands'),
      spot(24.5, 82, 'Low tower', 'Toy Yellow Bands'),
      spot(72, 72, 'Tower', 'Toy Blue'),
      spot(78, 55, 'Cone', 'Toy Yellow'),
      spot(92.5, 38.5, 'Ring', 'Toy Coral'),
      spot(20, 23.5, 'Ball', 'Toy Yellow'),
      spot(80, 14, 'Sky and sun', 'Toy Sunset Sky', { shader: 'Riso Sunset', finishedOnly: true }),
    ],
  },
};
