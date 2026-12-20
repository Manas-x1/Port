(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,39338,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(11767);let g=new d.Gu(1,32,16);a.s(["f",0,function({ref:a,a:h="#1a2350",b:i="#5a3a70",c:j="#ffd9a0",density:k=.5,scale:l=1.6,seed:m=0,drift:n=1}){let o=(0,c.useMemo)(()=>new d.Zg({uniforms:{uA:{value:new d.Es(h)},uB:{value:new d.Es(i)},uC:{value:new d.Es(j)},uDensity:{value:k},uScale:{value:l},uSeed:{value:m},uDrift:{value:n},uFade:{value:1},uTime:e.G.uTime},vertexShader:f.u,fragmentShader:`
          uniform vec3 uA, uB, uC; uniform float uDensity, uScale, uFade, uTime, uSeed, uDrift;
          varying vec3 vDir;
          ${f.K}
          void main(){
            if (uFade < 0.002) discard;
            vec3 d = normalize(vDir); float t = uTime * 0.012 * uDrift;
            vec3 q = d * uScale + uSeed;
            float w = fbm3(q * 0.8 + vec3(t, -t, t * 0.5));
            float n = fbm(q + w * 1.6 + vec3(-t, t, 0.0));
            float n2 = fbm3(q * 2.6 - w * 0.8 + 11.0);
            float m = smoothstep(0.95 - uDensity * 0.75, 1.2 - uDensity * 0.6, n + n2 * 0.5);
            vec3 col = mix(uA, uB, smoothstep(0.25, 0.75, n2)) * m;
            col += uC * pow(m, 3.0) * smoothstep(0.42, 0.8, w);
            gl_FragColor = vec4(col * uFade, 1.0);
          }`,side:d.tw,transparent:!0,depthWrite:!1,blending:d.tq}),[]);return(0,c.useImperativeHandle)(a,()=>o,[o]),(0,c.useEffect)(()=>()=>o.dispose(),[o]),(0,b.jsx)("mesh",{geometry:g,material:o,frustumCulled:!1,renderOrder:-10,dispose:null})}])},66655,a=>{let b;var c=a.i(43476),d=a.i(3740);let e=(b=[0,0,0],(a,c,d)=>{d%8==0&&(b=[(c()-.5)*56,(c()-.5)*56,(c()-.5)*56]),a.p=[b[0],b[1],b[2]];let e=d%8<4?0:d%8<6?.5:1;a.s[3]=e,a.size=0===e?.11+.05*c():.5===e?.06:.05+.04*c()}),f={decl:`
    uniform float uBind, uAtom, uFree, uHeat, uFog;
    vec3 jitter(vec3 q, float sp){ return vec3(vnoise(q + uTime * sp), vnoise(q.yzx - uTime * sp), vnoise(q.zxy + uTime * sp * 0.8 + 9.0)) - 0.5; }
  `,motion:`
    vec3 rnd = aSeed.xyz - 0.5;
    float kind = aSeed.w;
    vec3 box = vec3(56.0);
    vec3 c = mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition;
    float stagger = fract(aSeed.x * 7.3 + position.x * 0.37);
    if (kind < 0.25) {
      // nucleons: free and frantic, then bound into light nuclei
      vec3 freeP = c + rnd * 9.0 + jitter(position + rnd * 40.0, 1.4) * 3.5 * uHeat;
      float b = smoothstep(stagger * 0.6, stagger * 0.6 + 0.4, uBind);
      p = mix(freeP, c + rnd * 0.26, b);
      col = mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.86, 0.62), b);
    } else if (kind < 0.75) {
      // electrons: scattering everything, then captured into orbit
      vec3 wild = c + rnd * 14.0 + jitter(position + rnd * 60.0, 2.6) * 9.0;
      float a = uTime * (2.5 + aSeed.x * 3.0) + aSeed.y * 6.283;
      vec3 a1 = normalize(rnd + 0.001), a2 = normalize(cross(a1, vec3(0.3, 1.0, 0.2))), a3 = cross(a1, a2);
      vec3 orbit = c + (a2 * cos(a) + a3 * sin(a)) * 0.7;
      float b = smoothstep(stagger * 0.6, stagger * 0.6 + 0.4, uAtom);
      p = mix(wild, orbit, b);
      col = vec3(0.55, 0.72, 1.0);
    } else {
      // photons: trapped in a random walk, then travelling freely
      vec3 dir = normalize(rnd + 0.001);
      vec3 zig = c + rnd * 10.0 + jitter(position + rnd * 80.0, 3.2) * 10.0;
      vec3 fly = c + dir * (mod(uTime * 7.0 + aSeed.x * 50.0, 50.0) - 25.0);
      p = mix(zig, fly, uFree);
      col = vec3(1.0, 0.92, 0.72);
      size *= 1.0 + uFree;
    }
    float dist = length(p - cameraPosition);
    // while the universe is ionised, light cannot travel far
    alpha *= exp(-dist * uFog) * smoothstep(27.0, 17.0, dist);
  `,uniforms:{uBind:{value:0},uAtom:{value:0},uFree:{value:0},uHeat:{value:1},uFog:{value:.12}},maxSize:46};a.s(["f",0,function({ref:a,count:b=3e4}){return(0,c.jsx)(d.z,{ref:a,count:b-b%8,seed:4,fill:e,opts:f})}])},27527,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(81353),g=a.i(3740),h=a.i(39338),i=a.i(66655);let j=new d.Es("#c44a12"),k=new d.Es("#a8480f"),l=new d.Es("#f08a26"),m=new d.Es("#d67a1c"),n=new d.Es;a.s(["default",0,function({shot:a}){let d=(0,c.useRef)(null),o=(0,c.useRef)(null);return(0,e.f)(a,a=>{(0,g.n)(d.current,"uBind",(0,f.C)(a,.25,.95)),(0,g.n)(d.current,"uHeat",(0,f.h)(1,.45,a)),(0,g.n)(d.current,"uFog",.1),(0,g.n)(d.current,"uFade",(0,f.C)(a,0,.12)),(0,g.o)(o.current,"uA",n.lerpColors(j,k,a)),(0,g.o)(o.current,"uB",n.lerpColors(l,m,a)),(0,g.n)(o.current,"uFade",(0,f.h)(.72,.6,a))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(h.f,{ref:o,c:"#ffb860",density:1.25,scale:1.3,seed:8,drift:2.5}),(0,b.jsx)(i.f,{ref:d})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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