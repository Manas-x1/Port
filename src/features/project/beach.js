/**
 * beach.js — what the EBB postman stands on and under: rippled wet sand, and the evening sky of the game's menu.
 * Both are worked out here, so there are no pictures to download.
 */
import { CanvasTexture, Color, Mesh, RepeatWrapping, ShaderMaterial, SphereGeometry, SRGBColorSpace } from 'three';

const { sin, PI, max, min } = Math;
const SIZE = 256;

/** Height of the sand at u, v from 0 to 1. It repeats without a seam */
function sand(u, v) {
  const [a, b] = [u * 2 * PI, v * 2 * PI];
  const bend = 0.9 * sin(a + sin(b)) + 0.5 * sin(2 * a - b + 1.3) + 0.35 * sin(3 * a + 2 * b);
  const ridge = 0.5 + 0.5 * sin(15 * b + bend * 1.6);
  return ridge ** 1.5 * (0.62 + 0.38 * sin(a * 2 + 2 * sin(b * 3))) + 0.12 * sin(23 * a + 5 * b) * sin(19 * b - 3 * a);
}

export function sandPictures() {
  const paint = (colour, pixel) => {
    const c = document.createElement('canvas');
    c.width = c.height = SIZE;
    const ink = c.getContext('2d');
    const data = ink.createImageData(SIZE, SIZE);
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) data.data.set(pixel(x / SIZE, 1 - y / SIZE), (y * SIZE + x) * 4);
    ink.putImageData(data, 0, 0);
    const t = new CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = 8;
    if (colour) t.colorSpace = SRGBColorSpace;
    return t;
  };
  const d = 1 / SIZE;
  const normalMap = paint(false, (u, v) => {
    const [x, y] = [(sand(u - d, v) - sand(u + d, v)) * 1.5, (sand(u, v - d) - sand(u, v + d)) * 1.5];
    const n = Math.hypot(x, y, 1);
    return [(x / n + 1) * 127.5, (y / n + 1) * 127.5, (1 / n + 1) * 127.5, 255];
  });
  // Dry on the ridges, wet and shining in between
  const map = paint(true, (u, v) => {
    const h = min(1, max(0, sand(u, v)));
    return [104 + 78 * h, 72 + 52 * h, 104 + 42 * h, 255];
  });
  const roughnessMap = paint(false, (u, v) => [0, 130 + 115 * min(1, max(0, sand(u, v) * 1.5)), 0, 255]);
  return { map, normalMap, roughnessMap };
}

/** Shallow pools between the ridges, as in the menu scene: smooth, and full of sky */
export function inPools(material) {
  const bend = material.onBeforeCompile;
  material.onBeforeCompile = (shader) => {
    bend(shader);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 spot;')
      .replace('#include <project_vertex>', 'spot = position.xz + modelMatrix[3].xz;\n#include <project_vertex>');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 spot;
        float wet;
        float depthAt(vec2 p) { return sin(p.x * .62 - 1.2 + 1.2 * sin(p.y * .41 + .8)) + sin(p.y * .83 + 1.1 * sin(p.x * .37)) + .3 * sin(p.x * 2.3 + 1.9 * p.y) + .12 * sin(p.x * 5.1 - 3.7 * p.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float deep = depthAt(spot);
        wet = smoothstep(.5, .56, deep);
        diffuseColor.rgb *= 1. - .35 * smoothstep(.1, .5, deep);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .66, .7) * diffuse, wet);
        diffuseColor.rgb += .22 * diffuse * smoothstep(.47, .52, deep) * (1. - smoothstep(.55, .6, deep));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .07, wet);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = .8 * wet;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, .95 * wet));');
  };
}

/** The sky: peach at the horizon, lavender above, brightest where the sun went down */
export function createSky(sun) {
  const sky = new Mesh(new SphereGeometry(60, 32, 20), new ShaderMaterial({
    side: 1,
    depthWrite: false,
    uniforms: { sun: { value: sun.clone().normalize() }, low: { value: new Color('#f3a48c') }, mid: { value: new Color('#c27fae') }, high: { value: new Color('#6366a4') }, glow: { value: new Color('#ffd79a') }, light: { value: 1 } },
    vertexShader: 'varying vec3 d; void main() { d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 sun, low, mid, high, glow; uniform float light; varying vec3 d;
      void main() {
        vec3 n = normalize(d);
        float h = max(n.y + .03, 0.);
        vec3 c = mix(mix(low, mid, smoothstep(0., .2, h)), high, smoothstep(.12, .75, h));
        float near = max(dot(normalize(vec3(n.x, 0., n.z)), normalize(vec3(sun.x, 0., sun.z))), 0.);
        c = mix(c, glow, pow(near, 5.) * exp(-h * 7.) * .75);
        gl_FragColor = vec4(c * light, 1.);
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  return sky;
}
