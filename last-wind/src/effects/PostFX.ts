/**
 * PostFX — the final image: scene → bloom → grade → tone map / sRGB.
 * OWNER: Art Direction & Lighting.
 *
 * EffectComposer chain
 *   1. ScenePass   (RenderPass)       scene → `sceneTarget` (half-float, multisampled on medium / high)
 *   2. BloomPass   (UnrealBloomPass)  bright pass + 5 blurred mips of the scene, kept in its own buffers
 *   3. Grade       (ShaderPass)       scene + bloom, highlight diffusion, saturation, contrast, tint,
 *                                     vignette, grain — all in linear HDR, one fullscreen pass
 *   4. OutputPass                     tone mapping (renderer.toneMapping / exposure) + sRGB → canvas
 *
 * Why the bloom is "detached": three resolves a multisampled target when it is unbound and then
 * invalidates its samples, so nothing may draw into the scene target a second time. The stock
 * UnrealBloomPass blends its result back onto its input; here the blurred result stays in the
 * pass's own buffer and the grade shader adds it, which also saves a fullscreen blend.
 *
 * With `settings.postFx` off the scene is rendered straight to the canvas; materials then apply the
 * same tone mapping and sRGB conversion themselves, so the picture keeps its exposure and palette
 * (it only loses bloom, grade, vignette and grain).
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { clamp, clamp01 } from '../core/math';
import type { GameContext, ICameraRig, IPostFX, QualityLevel, Settings } from '../core/types';

/** Scene luminance (linear, before exposure) above which things start to bloom. Lit sand sits just below. */
const BLOOM_THRESHOLD = 0.92;
/** Soft knee above the threshold. */
const BLOOM_KNEE = 0.5;
const BLOOM_RADIUS = 0.62;
/** atmosphere.bloom (0..1) → composite strength. */
const BLOOM_GAIN = 0.85;
/** Display-referred grain amplitude (≈ ±0.8 % of full scale). */
const GRAIN = 0.016;
/** Lighten-only highlight diffusion amount. */
const DIFFUSION = 0.32;

const MSAA_SAMPLES: Record<QualityLevel, number> = { low: 0, medium: 2, high: 4 };

/** RenderPass that draws into a private (multisampled) target instead of the composer's ping-pong buffers. */
class ScenePass extends RenderPass {
  target: THREE.WebGLRenderTarget;

  constructor(scene: THREE.Scene, camera: THREE.Camera, target: THREE.WebGLRenderTarget) {
    super(scene, camera);
    this.target = target;
    this.needsSwap = false;
  }

  override render(
    renderer: THREE.WebGLRenderer,
    writeBuffer: THREE.WebGLRenderTarget,
    _readBuffer: THREE.WebGLRenderTarget,
    deltaTime: number,
    maskActive: boolean,
  ): void {
    super.render(renderer, writeBuffer, this.target, deltaTime, maskActive);
  }
}

/**
 * UnrealBloomPass without the final blend-onto-input. Uses the stock pass's materials and mip
 * chain; the composited bloom is left in `texture` for the grade shader to add.
 */
class BloomPass extends UnrealBloomPass {
  source: THREE.WebGLRenderTarget;

  private readonly quad = new FullScreenQuad();
  private readonly dirX = new THREE.Vector2(1, 0);
  private readonly dirY = new THREE.Vector2(0, 1);
  private readonly savedClear = new THREE.Color();

  constructor(resolution: THREE.Vector2, source: THREE.WebGLRenderTarget) {
    super(resolution, 0, BLOOM_RADIUS, BLOOM_THRESHOLD);
    this.source = source;
    this.needsSwap = false;
    this.materialHighPassFilter.uniforms['smoothWidth'].value = BLOOM_KNEE;
    // One NaN/Inf pixel in the HDR scene would be smeared by the blur chain into large black blocks.
    // Drop such texels before they enter the bloom.
    const highPass = this.materialHighPassFilter;
    highPass.fragmentShader = highPass.fragmentShader.replace(
      'vec4 texel = texture2D( tDiffuse, vUv );',
      `vec4 texel = texture2D( tDiffuse, vUv );
			if ( ! ( texel.r >= 0.0 && texel.g >= 0.0 && texel.b >= 0.0 ) || max( texel.r, max( texel.g, texel.b ) ) > 1.0e4 ) texel = vec4( 0.0 );`,
    );
    highPass.needsUpdate = true;
  }

  /** The composited bloom (linear HDR, already multiplied by `strength`). */
  get texture(): THREE.Texture {
    return this.renderTargetsHorizontal[0].texture;
  }

  override render(renderer: THREE.WebGLRenderer): void {
    renderer.getClearColor(this.savedClear);
    const savedAlpha = renderer.getClearAlpha();
    const savedAutoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setClearColor(this.clearColor, 0);

    // 1. bright pass
    const high = this.materialHighPassFilter.uniforms;
    high['tDiffuse'].value = this.source.texture;
    high['luminosityThreshold'].value = this.threshold;
    this.quad.material = this.materialHighPassFilter;
    renderer.setRenderTarget(this.renderTargetBright);
    renderer.clear();
    this.quad.render(renderer);

    // 2. separable blur down the mip chain
    let input = this.renderTargetBright;
    for (let i = 0; i < this.nMips; i++) {
      const blur = this.separableBlurMaterials[i];
      this.quad.material = blur;

      blur.uniforms['colorTexture'].value = input.texture;
      blur.uniforms['direction'].value = this.dirX;
      renderer.setRenderTarget(this.renderTargetsHorizontal[i]);
      renderer.clear();
      this.quad.render(renderer);

      blur.uniforms['colorTexture'].value = this.renderTargetsHorizontal[i].texture;
      blur.uniforms['direction'].value = this.dirY;
      renderer.setRenderTarget(this.renderTargetsVertical[i]);
      renderer.clear();
      this.quad.render(renderer);

      input = this.renderTargetsVertical[i];
    }

    // 3. composite the mips (stays in renderTargetsHorizontal[0])
    const composite = this.compositeMaterial.uniforms;
    composite['bloomStrength'].value = this.strength;
    composite['bloomRadius'].value = this.radius;
    composite['bloomTintColors'].value = this.bloomTintColors;
    this.quad.material = this.compositeMaterial;
    renderer.setRenderTarget(this.renderTargetsHorizontal[0]);
    renderer.clear();
    this.quad.render(renderer);

    renderer.setClearColor(this.savedClear, savedAlpha);
    renderer.autoClear = savedAutoClear;
  }

  override dispose(): void {
    super.dispose();
    this.quad.dispose();
  }
}

const GRADE_VERTEX = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const GRADE_FRAGMENT = /* glsl */ `
precision highp float;

uniform sampler2D tDiffuse;
uniform sampler2D tBloom;
uniform float uBloomMix;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uTint;
uniform float uVignette;
uniform float uGrain;
uniform float uDiffusion;
uniform float uTime;

varying vec2 vUv;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  // A NaN texel must not poison the frame: treat it as black.
  if (!(c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0)) c = vec3(0.0);

  // --- highlight diffusion: bright areas breathe softly into their darker neighbours ---
  // (lighten-only, so mid-tone detail and silhouettes stay crisp)
  vec2 r = uTexel * 2.6;
  vec3 soft = texture2D(tDiffuse, vUv + r * vec2( 1.00,  0.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.00,  0.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 0.00,  1.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 0.00, -1.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 1.55,  1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.55,  1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 1.55, -1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.55, -1.55)).rgb;
  soft *= 0.125;
  float softLuma = dot(soft, LUMA);
  if (!(softLuma >= 0.0)) { soft = c; softLuma = dot(c, LUMA); }
  c += max(soft - c, 0.0) * uDiffusion * smoothstep(0.3, 1.1, softLuma);

  // --- bloom ---------------------------------------------------------------
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  if (!(bloom.r >= 0.0 && bloom.g >= 0.0 && bloom.b >= 0.0)) bloom = vec3(0.0);
  c += bloom * uBloomMix;

  // --- saturation ----------------------------------------------------------
  float l = dot(c, LUMA);
  c = mix(vec3(l), c, uSaturation);

  // --- contrast: a power curve on luminance around mid grey (hue-preserving) ---
  l = max(dot(c, LUMA), 1e-5);
  c *= (0.18 * pow(l / 0.18, uContrast)) / l;

  // --- tint ----------------------------------------------------------------
  c *= uTint;

  // --- vignette: soft, slightly wider than tall -----------------------------
  vec2 q = vUv - 0.5;
  q.x *= mix(1.0, uAspect, 0.35);
  float d = length(q) * 1.6;
  float vig = smoothstep(0.42, 1.25, d);
  c *= 1.0 - vig * uVignette * 0.8;

  // --- grain: monochrome, shaped so it reads evenly after the sRGB curve -----
  float frame = mod(floor(uTime * 24.0), 61.0);
  float n = hash12(gl_FragCoord.xy + vec2(frame * 37.0, frame * 91.0)) - 0.5;
  float grainLuma = max(dot(c, LUMA), 0.0);
  c += n * uGrain * 2.2 * pow(grainLuma + 0.002, 0.55);

  gl_FragColor = vec4(max(c, 0.0), 1.0);
}
`;

const _size = new THREE.Vector2();

export class PostFX implements IPostFX {
  private readonly ctx: GameContext;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly composer: EffectComposer;
  private readonly sceneTarget: THREE.WebGLRenderTarget;
  private readonly scenePass: ScenePass;
  private readonly bloom: BloomPass;
  private readonly grade: ShaderPass;
  private readonly gradeMaterial: THREE.ShaderMaterial;
  private readonly output: OutputPass;
  private readonly placeholderCamera = new THREE.PerspectiveCamera();

  // typed grade uniforms
  private readonly uScene: { value: THREE.Texture | null } = { value: null };
  private readonly uBloomTex: { value: THREE.Texture | null } = { value: null };
  private readonly uBloomMix = { value: 0 };
  private readonly uTexel = { value: new THREE.Vector2(1 / 1280, 1 / 720) };
  private readonly uAspect = { value: 16 / 9 };
  private readonly uSaturation = { value: 1 };
  private readonly uContrast = { value: 1 };
  private readonly uTint = { value: new THREE.Color(1, 1, 1) };
  private readonly uVignette = { value: 0 };
  private readonly uGrain = { value: GRAIN };
  private readonly uDiffusion = { value: DIFFUSION };
  private readonly uTime = { value: 0 };

  private enabled = true;
  private quality: QualityLevel = 'high';
  private bufferWidth = 1;
  private bufferHeight = 1;
  private time = 0;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    this.renderer = ctx.renderer;
    const renderer = this.renderer;

    renderer.getDrawingBufferSize(_size);
    this.bufferWidth = Math.max(1, Math.round(_size.x));
    this.bufferHeight = Math.max(1, Math.round(_size.y));

    // The composer only ever sees device pixels (its own pixel ratio is pinned to 1).
    const postTarget = new THREE.WebGLRenderTarget(this.bufferWidth, this.bufferHeight, {
      type: THREE.HalfFloatType,
      depthBuffer: false,
    });
    postTarget.texture.name = 'PostFX.graded';
    this.composer = new EffectComposer(renderer, postTarget);
    this.composer.setPixelRatio(1);

    this.sceneTarget = new THREE.WebGLRenderTarget(this.bufferWidth, this.bufferHeight, {
      type: THREE.HalfFloatType,
      depthBuffer: true,
      samples: 0,
    });
    this.sceneTarget.texture.name = 'PostFX.scene';

    this.scenePass = new ScenePass(ctx.scene, this.placeholderCamera, this.sceneTarget);

    this.bloom = new BloomPass(new THREE.Vector2(this.bufferWidth, this.bufferHeight), this.sceneTarget);

    this.gradeMaterial = new THREE.ShaderMaterial({
      name: 'PostFX.grade',
      vertexShader: GRADE_VERTEX,
      fragmentShader: GRADE_FRAGMENT,
      uniforms: {
        tDiffuse: this.uScene,
        tBloom: this.uBloomTex,
        uBloomMix: this.uBloomMix,
        uTexel: this.uTexel,
        uAspect: this.uAspect,
        uSaturation: this.uSaturation,
        uContrast: this.uContrast,
        uTint: this.uTint,
        uVignette: this.uVignette,
        uGrain: this.uGrain,
        uDiffusion: this.uDiffusion,
        uTime: this.uTime,
      },
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
    });
    // textureID points at nothing: the grade reads the scene target, not the composer's read buffer
    this.grade = new ShaderPass(this.gradeMaterial, '__none');
    this.uScene.value = this.sceneTarget.texture;
    this.uBloomTex.value = this.bloom.texture;

    this.output = new OutputPass();

    this.composer.addPass(this.scenePass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.grade);
    this.composer.addPass(this.output);

    this.applySettings(ctx.settings);
    this.resizeBuffers();
  }

  render(dt: number): void {
    const rig: ICameraRig | undefined = this.ctx.camera;
    if (!rig) return;
    const camera = rig.camera;
    const renderer = this.renderer;

    if (!this.enabled) {
      renderer.setRenderTarget(null);
      renderer.render(this.ctx.scene, camera);
      return;
    }

    this.time += dt;
    if (this.time > 3600) this.time -= 3600;
    this.uTime.value = this.time;

    const atmosphere = this.ctx.atmosphere;
    if (atmosphere) {
      const look = atmosphere.current;
      const strength = clamp01(look.bloom) * BLOOM_GAIN;
      this.bloom.enabled = strength > 0.004;
      this.bloom.strength = strength;
      this.uBloomMix.value = this.bloom.enabled ? 1 : 0;
      this.uSaturation.value = clamp(look.saturation, 0, 2);
      this.uContrast.value = clamp(look.contrast, 0.5, 2);
      this.uVignette.value = clamp01(look.vignette);
      this.uTint.value.set(look.tint);
    }

    this.scenePass.camera = camera;
    this.composer.render(dt);

    // The grade pass is the only one that swaps. Swap back so it always writes the same buffer
    // (the composer's second buffer is then never allocated on the GPU).
    if (this.composer.writeBuffer !== this.composer.renderTarget1) this.composer.swapBuffers();
  }

  setSize(width: number, height: number, pixelRatio: number): void {
    this.bufferWidth = Math.max(1, Math.round(width * pixelRatio));
    this.bufferHeight = Math.max(1, Math.round(height * pixelRatio));
    this.resizeBuffers();
  }

  applySettings(settings: Settings): void {
    this.enabled = settings.postFx;
    this.quality = settings.quality;

    const samples = Math.min(MSAA_SAMPLES[settings.quality], this.renderer.capabilities.maxSamples);
    if (this.sceneTarget.samples !== samples) {
      this.sceneTarget.samples = samples;
      this.sceneTarget.dispose(); // re-created with the new sample count on next use
    }
    this.sizeBloom();
  }

  dispose(): void {
    this.bloom.dispose();
    this.output.dispose();
    this.grade.dispose();
    this.gradeMaterial.dispose();
    this.scenePass.dispose();
    this.sceneTarget.dispose();
    this.composer.dispose();
  }

  private resizeBuffers(): void {
    const w = this.bufferWidth;
    const h = this.bufferHeight;
    this.composer.setSize(w, h); // composer buffers + every pass
    this.sceneTarget.setSize(w, h);
    this.uTexel.value.set(1 / w, 1 / h);
    this.uAspect.value = w / h;
    this.sizeBloom();
  }

  /** Low quality runs the whole bloom chain at half resolution. */
  private sizeBloom(): void {
    const scale = this.quality === 'low' ? 0.5 : 1;
    this.bloom.setSize(Math.max(2, Math.round(this.bufferWidth * scale)), Math.max(2, Math.round(this.bufferHeight * scale)));
  }
}
