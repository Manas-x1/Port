/*
 * earthrise's size, frame rate and colours, apart from the scene code so the page
 * can build its dot sprites (and paint the baked first frame) without loading the
 * scene itself; the scene, the worker and the poster bake all read it from here.
 */
export const meta = {
  name: 'earthrise',
  cols: 200,
  rows: 100,
  cell: 1,
  fps: 15,
  ground: '#030408',
  palette: [
    '#18181b', '#232326', '#303033', '#414143', '#555556', '#6b6a69', '#83817d', '#9c9993',
    '#b6b2aa', '#cfcac1', '#e6e1d8', '#f7f4ee',
    '#0c1120', '#131a2e', '#1b2540', '#262f4a',
    '#dfe9ff',
    '#0a2259', '#0f2f72', '#15408c', '#1d53a6', '#2a69bf', '#4386d3',
    '#6eaeea', '#a8d3f6',
    '#e8f0fa', '#c2d0e3', '#8b9fbc',
    '#2f4a26', '#3b5a2c', '#5b7238', '#7a9150', '#77783f', '#8f8550', '#a8955e', '#6b5634',
    '#b9774a', '#8a4838',
  ],
};

// the subject's x position as a share of the width (the Earth), kept in view when cropped
export const FOCUS = 0.705;

// the baked frame t=0, one byte per cell: dot size (0-3) << 6 | palette index
export const POSTER_URL = '/earthrise-poster.bin';
