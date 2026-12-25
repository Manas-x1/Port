/**
 * The ground of a windy meadow: low grass that is only drawn, not modelled. Long bands of light run across it
 * with the wind (the same bands that bend the tall plumes), and a spiral can be laid into it. OWNER: World.
 */
import * as THREE from 'three';
import type { WindUniforms } from '../core/types';

export interface GrassGround {
  readonly material: THREE.MeshStandardMaterial;
  /** Same meaning as PlumeField.setSpiral. */
  setSpiral(x: number, z: number, radius: number, amount: number, turn: number): void;
}

export function createGrassGround(wind: WindUniforms, tips: THREE.ColorRepresentation, roots: THREE.ColorRepresentation): GrassGround {
  const spiral = { value: new THREE.Vector4(0, 0, 40, 0) };
  const turn = { value: 0 };
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uTime: wind.uTime,
      uWindDir: wind.uWindDir,
      uWindStrength: wind.uWindStrength,
      uGust: wind.uGust,
      uTips: { value: new THREE.Color(tips) },
      uRoots: { value: new THREE.Color(roots) },
      uSpiral: spiral,
      uSpiralTurn: turn,
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMeadow;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMeadow = vec3( ( modelMatrix * vec4( position, 1.0 ) ).xz, normal.y );');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vMeadow;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform vec3 uTips;
uniform vec3 uRoots;
uniform vec4 uSpiral;
uniform float uSpiralTurn;
float meadowHash( vec2 p ) { p = fract( p * vec2( 0.1031, 0.1137 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x ); }
float meadowNoise( vec2 p ) { vec2 i = floor( p ); vec2 f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( meadowHash( i ), meadowHash( i + vec2( 1.0, 0.0 ) ), f.x ), mix( meadowHash( i + vec2( 0.0, 1.0 ) ), meadowHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
{
  vec2 q = vMeadow.xy;
  float grown = smoothstep( 0.72, 0.9, vMeadow.z );
  float along = dot( q, uWindDir );
  float across = q.y * uWindDir.x - q.x * uWindDir.y;
  // blades: short strokes combed the way the wind goes, gone before they could shimmer
  float near = 1.0 - smoothstep( 25.0, 95.0, length( vViewPosition ) );
  float strokes = meadowNoise( vec2( across * 5.5, along * 1.3 - uTime * 0.5 * uWindStrength ) );
  float tufts = meadowNoise( q * 0.55 ) * 0.6 + meadowNoise( q * 0.14 + 7.0 ) * 0.4;
  float band = 0.5 + 0.5 * sin( along * 0.045 - uTime * 0.55 + sin( across * 0.021 + uTime * 0.11 ) * 1.8 );
  float ripple = 0.5 + 0.5 * sin( along * 0.21 - uTime * 1.7 + across * 0.045 + tufts * 2.4 );
  float wave = smoothstep( 0.35, 1.0, band * 0.62 + ripple * 0.38 ) * min( 1.0, uWindStrength * 1.25 + uGust * 0.5 );
  vec3 meadow = mix( diffuseColor.rgb, uRoots, ( 0.42 * ( 1.0 - tufts ) + 0.4 * near * ( 0.55 - strokes ) ) );
  meadow = mix( meadow, uTips, clamp( wave * ( 0.3 + 0.3 * tufts ) + 0.3 * near * max( 0.0, strokes - 0.5 ), 0.0, 1.0 ) );
  // the spiral laid into the field (matches the plume shader)
  vec2 fromCentre = q - uSpiral.xy;
  float radius = length( fromCentre );
  float arm = fract( radius / ( uSpiral.z / 3.0 ) - atan( fromCentre.y, fromCentre.x ) / 6.2831853 + uSpiralTurn );
  float stripe = 1.0 - smoothstep( 0.17, 0.27, abs( arm - 0.5 ) );
  float reach = uSpiral.w * uSpiral.z * 1.2;
  float inside = ( 1.0 - smoothstep( reach - 4.0, reach, radius ) ) * ( 1.0 - smoothstep( uSpiral.z * 0.88, uSpiral.z, radius ) ) * smoothstep( 1.5, 4.0, radius ) * step( 0.001, uSpiral.w );
  float combed = 0.88 + 0.24 * meadowNoise( vec2( radius * 3.0, atan( fromCentre.y, fromCentre.x ) * radius * 0.35 ) );
  meadow = mix( meadow, uTips * combed, stripe * inside * 0.92 );
  meadow *= 1.0 - 0.34 * ( 1.0 - stripe ) * inside;
  diffuseColor.rgb = mix( diffuseColor.rgb, meadow, grown );
}`,
      );
  };
  return {
    material,
    setSpiral: (x, z, radius, amount, value) => {
      spiral.value.set(x, z, Math.max(1, radius), Math.min(1, Math.max(0, amount)));
      turn.value = value;
    },
  };
}
