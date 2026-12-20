(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37983,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(19908),e=a.i(81353),f=a.i(3740),g=a.i(98903),h=a.i(90072),i=a.i(86306),j=a.i(11767);let k=new h.CQ(2,2);function l({ref:a}){let d=(0,c.useMemo)(()=>new h.Zg({defines:"high"===i.Q.tier?{STEPS:120,STEP:"0.09"}:{STEPS:84,STEP:"0.12"},uniforms:{uTime:i.G.uTime,uInvProj:{value:new h.nd},uCamWorld:{value:new h.nd},uRs:{value:1},uDisk:{value:1},uStars:{value:.5},uFade:{value:1},uTilt:{value:.18},uRing:{value:.12}},vertexShader:`
          uniform mat4 uInvProj, uCamWorld; varying vec3 vDir;
          void main(){
            vec4 v = uInvProj * vec4(position.xy, 1.0, 1.0);
            vDir = mat3(uCamWorld) * (v.xyz / v.w);
            gl_Position = vec4(position.xy, 0.9999, 1.0);
          }`,fragmentShader:`
          uniform float uTime, uRs, uDisk, uStars, uFade, uTilt, uRing; varying vec3 vDir;
          ${j.K}
          vec3 sky(vec3 d){
            vec3 q = d * 70.0; vec3 id = floor(q);
            float h = hash31(id);
            float s = smoothstep(0.988, 1.0, h) * smoothstep(0.3, 0.0, length(fract(q) - 0.5));
            return vec3(s) * mix(vec3(1.0, 0.75, 0.55), vec3(0.7, 0.8, 1.0), fract(h * 37.0)) * 1.4;
          }
          // Sampled from the direction around the disc, not the angle, so there
          // is no seam where the angle wraps. Broad streaks plus fine structure.
          float diskTex(vec2 q, float rr, float seed){
            float a = fbm3(vec3(q * 1.7 + seed, rr * 2.4));
            float b = fbm3(vec3(q * 5.0 - seed, rr * 6.5));
            return a * 0.75 + b * 0.35;
          }
          void main(){
            mat2 tilt = rot2(uTilt);
            vec3 p = cameraPosition, v = normalize(vDir);
            p.yz = tilt * p.yz; v.yz = tilt * v.yz;
            vec3 hv = cross(p, v); float h2 = dot(hv, hv);
            vec3 col = vec3(0.0); float acc = 0.0; bool hit = false; float rmin = 1e5;
            float outer = 10.0 * uRs;
            for (int i = 0; i < STEPS; i++) {
              float r2 = dot(p, p), r = sqrt(r2);
              rmin = min(rmin, r);
              if (r < uRs) { hit = true; break; }
              float dt = clamp(r * STEP, 0.03, 3.0);
              // approaching the disc: step up to its plane, so the crossing is found exactly
              if (r < outer * 1.3 && p.y * v.y < 0.0) dt = min(dt, max(abs(p.y) / max(abs(v.y), 0.02) * 0.96, 0.04));
              v += -1.5 * uRs * h2 * p / (r2 * r2 * r) * dt;
              vec3 np = p + v * dt;
              if (p.y * np.y < 0.0 && uDisk > 0.001 && acc < 0.995) {
                vec3 c = mix(p, np, p.y / (p.y - np.y));
                float rr = length(c.xz) / uRs;
                if (rr > 2.6 && rr < 10.0) {
                  vec2 dirc = c.xz / (rr * uRs);
                  // The inner disc orbits faster than the outer. Two looping phases
                  // are cross-faded so the pattern shears without ever winding up.
                  float om = 7.0 / pow(rr, 1.5);
                  float ph = uTime * 0.045, f1 = fract(ph), f2 = fract(ph + 0.5), w2 = abs(f1 * 2.0 - 1.0);
                  float sw = mix(
                    diskTex(rot2(om * (f1 - 0.5) * 2.4) * dirc, rr, 0.0),
                    diskTex(rot2(om * (f2 - 0.5) * 2.4) * dirc, rr, 5.3), w2);
                  float band = smoothstep(2.6, 3.2, rr) * smoothstep(10.0, 5.0, rr);
                  float temp = pow(3.0 / rr, 1.6);
                  vec3 dc = mix(vec3(0.9, 0.2, 0.04), vec3(1.0, 0.82, 0.55), clamp(temp, 0.0, 1.0));
                  // the side rotating towards the viewer is brighter
                  float dop = 1.0 + 0.65 * dot(normalize(vec3(-c.z, 0.0, c.x)), -normalize(v));
                  float dens = band * (0.3 + 1.5 * sw * sw);
                  col += (1.0 - acc) * dc * dens * temp * dop * 2.0 * uDisk;
                  // the disc is optically thick: its far-side images stay hidden behind the near side
                  acc += (1.0 - acc) * clamp(band * 1.6, 0.0, 1.0) * smoothstep(0.0, 0.35, uDisk);
                }
              }
              p = np;
              if (r > 45.0 && dot(p, v) > 0.0) break;
            }
            if (!hit) {
              col += (1.0 - acc) * sky(normalize(v)) * uStars;
              // light that skims the photon sphere: a thin ring that outlines the shadow
              col += vec3(0.7, 0.78, 1.0) * exp(-pow((rmin / uRs - 1.6) * 4.5, 2.0)) * uRing * (1.0 - acc);
            }
            gl_FragColor = vec4(col * uFade, 1.0);
          }`,depthTest:!1,depthWrite:!1}),[]);return(0,c.useImperativeHandle)(a,()=>d,[d]),(0,c.useEffect)(()=>()=>d.dispose(),[d]),(0,g.f)(({camera:a})=>{d.uniforms.uInvProj.value.copy(a.projectionMatrixInverse),d.uniforms.uCamWorld.value.copy(a.matrixWorld)}),(0,b.jsx)("mesh",{geometry:k,material:d,frustumCulled:!1,renderOrder:-20,dispose:null})}let m=(a,b)=>{let c=(0,e.p)(b);a.p=[c[0],c[1],c[2]],a.size=.05+.08*b(),a.c=[.7,.8,1]},n={decl:"uniform float uRs;",motion:`
    float life = fract(uTime * (0.015 + aSeed.x * 0.02) + aSeed.y);
    p *= uRs * 1.6 + life * 18.0;
    alpha *= (1.0 - life) * smoothstep(0.0, 0.08, life) * 0.45;
  `,uniforms:{uRs:{value:1}},maxSize:10};a.s(["default",0,function({shot:a}){let g=(0,c.useRef)(null),h=(0,c.useRef)(null),i=(0,c.useRef)(null);return(0,d.f)(a,a=>{let b=Math.max(0,1-Math.pow((0,e.C)(a,.72,.965),2.2));(0,f.n)(g.current,"uRs",Math.max(b,.001)),(0,f.n)(g.current,"uDisk",Math.max(.07*b,1-(0,e.C)(a,.14,.62))*(0,e.C)(a,0,.05)),(0,f.n)(g.current,"uStars",(0,e.h)(.45,.16,(0,e.C)(a,.2,.9))),(0,f.n)(g.current,"uRing",.16*Math.min(1,3*b)),(0,f.n)(g.current,"uFade",(0,e.C)(a,0,.04)),(0,f.n)(h.current,"uRs",b),(0,f.n)(h.current,"uFade",(0,e.C)(a,.48,.7)*(1-(0,e.C)(a,.95,1))),(0,f.n)(i.current,"uIntensity",4*(0,e.$)(a,.955,.995,.012))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(l,{ref:g}),(0,b.jsx)(f.z,{ref:h,count:1100,seed:81,fill:m,opts:n}),(0,b.jsx)(f.g,{ref:i,color:"#e6eeff",scale:5,intensity:0,rays:.6})]})}],37983)},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
float hash31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p){
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.02 + vec3(13.1, 7.7, 3.3); a *= 0.5; }
  return s;
}
float fbm3(vec3 p){
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = p * 2.02 + vec3(13.1, 7.7, 3.3); a *= 0.5; }
  return s;
}
mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`,i=`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
  gl_Position = p.xyww;
}
`;a.s(["K",0,h,"u",0,i],11767);let j=new f.CQ(1,1);a.s(["g",0,function({ref:a,color:c="#ffffff",scale:g=1,intensity:h=1,rays:i=0,position:k,order:l=2}){let m=(0,b.useMemo)(()=>new f.Zg({uniforms:{uColor:{value:new f.Es(c)},uScale:{value:g},uIntensity:{value:h},uRays:{value:i},uTime:d.G.uTime},vertexShader:`
          uniform float uScale; varying vec2 vUv;
          void main(){
            vUv = position.xy * 2.0;
            vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            mv.xy += position.xy * uScale;
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform vec3 uColor; uniform float uIntensity, uRays, uTime; varying vec2 vUv;
          void main(){
            float d = length(vUv);
            if (d > 1.0) discard;
            float g = pow(1.0 - d, 3.0) * 0.5 + exp(-d * d * 90.0) * 2.2 + 0.012 / (d * d + 0.012) * 0.22;
            vec2 a = abs(vUv);
            float sp = exp(-a.y * 70.0) * exp(-a.x * 3.0) + exp(-a.x * 70.0) * exp(-a.y * 3.0);
            g += sp * uRays * (0.9 + 0.1 * sin(uTime * 3.0));
            g *= smoothstep(1.0, 0.6, d);
            gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
          }`,transparent:!0,depthWrite:!1,blending:f.tq}),[]);return(0,b.useImperativeHandle)(a,()=>m,[m]),(0,b.useEffect)(()=>()=>m.dispose(),[m]),(0,e.jsx)("mesh",{geometry:j,material:m,position:k,frustumCulled:!1,renderOrder:l,dispose:null})},"n",0,function(a,b,c){a&&(a.uniforms[b].value=c)},"o",0,function(a,b,c,d,e=0){if(!a)return;let f=a.uniforms[b].value;d?f.lerpColors(c,d,e):f.copy(c)},"z",0,function({ref:a,count:c,seed:i=1,fill:j,opts:k,order:l=0}){let m=(0,b.useMemo)(()=>(function(a,b,c){let e=Math.max(8,Math.floor(a*d.Q.mult)),h=new Float32Array(3*e),i=new Float32Array(3*e),j=new Float32Array(4*e),k=new Float32Array(e),l=(0,g.E)(b),m={p:[0,0,0],c:[1,1,1],s:[0,0,0,0],size:1};for(let a=0;a<e;a++)m.s[0]=l(),m.s[1]=l(),m.s[2]=l(),m.s[3]=l(),m.size=1,m.c[0]=m.c[1]=m.c[2]=1,c(m,l,a,e),h.set(m.p,3*a),i.set(m.c,3*a),j.set(m.s,4*a),k[a]=m.size;let n=new f.ld;return n.setAttribute("position",new f.f5(h,3)),n.setAttribute("aColor",new f.f5(i,3)),n.setAttribute("aSeed",new f.f5(j,4)),n.setAttribute("aSize",new f.f5(k,1)),n.boundingSphere=new f.L0(new f.cE,1e5),n})(c,i,j),[]),n=(0,b.useMemo)(()=>(function(a={}){return new f.Zg({uniforms:{uTime:d.G.uTime,uPx:d.G.uPx,uT:{value:0},uFade:{value:1},uSize:{value:1},...a.uniforms?f.SP.clone(a.uniforms):{}},vertexShader:`
      uniform float uTime, uT, uSize, uPx, uFade;
      attribute vec4 aSeed; attribute float aSize; attribute vec3 aColor;
      varying vec3 vColor; varying float vAlpha; varying vec4 vSeed;
      ${h}
      ${a.decl??""}
      void main(){
        vec3 p = position; vec3 col = aColor; float size = aSize; float alpha = 1.0;
        ${a.motion??""}
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float px = size * uSize * uPx / max(-mv.z, 0.05);
        // sub-pixel points dim instead of flickering
        alpha *= clamp(px, 0.0, 1.0);
        gl_PointSize = clamp(px, 1.0, ${(a.maxSize??220).toFixed(1)});
        vColor = col; vAlpha = alpha * uFade; vSeed = aSeed;
      }`,fragmentShader:`
      uniform float uTime, uT;
      varying vec3 vColor; varying float vAlpha; varying vec4 vSeed;
      ${a.fragDecl??""}
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c);
        if (d > 0.5 || vAlpha < 0.002) discard;
        vec3 col = vColor;
        float a = smoothstep(0.5, 0.0, d); a *= a;
        ${a.frag??""}
        gl_FragColor = vec4(col, a * vAlpha);
      }`,transparent:!0,depthWrite:!1,depthTest:a.depthTest??!0,blending:a.blending??f.tq})})(k),[]);return(0,b.useImperativeHandle)(a,()=>n,[n]),(0,e.jsx)("points",{geometry:m,material:n,frustumCulled:!1,renderOrder:l})}],3740)}]);})()