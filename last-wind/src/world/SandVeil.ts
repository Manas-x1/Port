/**
 * Lets blowing sand hide the ground: as `veil` goes to 1 the terrain loses its own colour and slope
 * shading and shows only streaming drift, which looks the same everywhere. Shadows still fall on it.
 * OWNER: World.
 */
import * as THREE from 'three';
import type { WindUniforms } from '../core/types';

export function applySandVeil(
  material: THREE.MeshStandardMaterial,
  veil: { value: number },
  wind: WindUniforms,
  light: THREE.ColorRepresentation,
  dark: THREE.ColorRepresentation,
): void {
  const uniforms = {
    uVeil: veil,
    uVeilTime: wind.uTime,
    uVeilShift: wind.uWorldShift,
    uVeilLight: { value: new THREE.Color(light) },
    uVeilDark: { value: new THREE.Color(dark) },
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vVeilXZ;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvVeilXZ = ( modelMatrix * vec4( position, 1.0 ) ).xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
varying vec2 vVeilXZ;
uniform float uVeil;
uniform float uVeilTime;
uniform vec2 uVeilShift;
uniform vec3 uVeilLight;
uniform vec3 uVeilDark;
float veilHash( vec2 p ) { p = fract( p * vec2( 0.1031, 0.1137 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x ); }
float veilNoise( vec2 p ) {
	vec2 i = floor( p ); vec2 f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( veilHash( i ), veilHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( veilHash( i + vec2( 0.0, 1.0 ) ), veilHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}`,
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `#include <color_fragment>
if ( uVeil > 0.001 ) {
	vec2 q = vVeilXZ - uVeilShift - vec2( 6.0, 2.6 ) * uVeilTime;
	vec2 s = vec2( dot( q, vec2( 0.917, 0.4 ) ) * 0.14, dot( q, vec2( -0.4, 0.917 ) ) * 0.85 );
	float n = 0.6 * veilNoise( s ) + 0.4 * veilNoise( s * 2.1 + 5.0 );
	diffuseColor.rgb = mix( diffuseColor.rgb, mix( uVeilDark, uVeilLight, 0.45 + 0.75 * n ), uVeil );
}`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `#include <normal_fragment_maps>
normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ), uVeil ) );`,
      );
  };
}
