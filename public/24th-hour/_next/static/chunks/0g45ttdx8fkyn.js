(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,15905,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(81353),g=a.i(11767),h=a.i(3740);let i={decl:"uniform float uSpin, uAge, uDissolve;",motion:`
    float kind = aSeed.z;
    // differential rotation: the inner disc laps the outer
    p.xz = rot2(uTime * uSpin / (0.25 + aSeed.x * 2.2)) * p.xz;
    // ageing: the bright, massive populations die first; red dwarfs linger
    float die = kind > 0.9 ? smoothstep(0.0, 0.22, uAge)
              : kind > 0.5 ? smoothstep(0.08, 0.45, uAge)
              : kind > 0.2 ? smoothstep(0.3, 0.75 + aSeed.y * 0.2, uAge)
              : smoothstep(0.4, 0.85 + aSeed.y * 0.15, uAge);
    col = mix(col, vec3(0.85, 0.2, 0.06) * (0.35 + aSeed.w * 0.4), smoothstep(0.15, 0.7, uAge));
    // a few remnants survive as cooling white dwarfs
    float remnant = step(0.93, aSeed.w);
    col = mix(col, vec3(0.6, 0.66, 0.8) * 0.5, remnant * smoothstep(0.6, 0.95, uAge));
    alpha *= 1.0 - die * (1.0 - remnant * 0.5);
    // rare collisions between dead stars: brief flares
    float cyc = uTime * 0.07 + aSeed.y * 37.0;
    float flare = step(0.997, aSeed.x * 0.3 + aSeed.w * 0.7) * smoothstep(0.92, 1.0, fract(cyc)) * smoothstep(0.5, 0.9, uAge);
    col += vec3(1.0, 0.9, 0.8) * flare * 6.0; alpha += flare; size *= 1.0 + flare * 4.0;
    // evaporation: remnants are flung out of the galaxy
    vec3 dir = normalize(p + (aSeed.xyw - 0.5) * 40.0);
    p += dir * uDissolve * (30.0 + 160.0 * aSeed.y);
    alpha *= 1.0 - uDissolve * (0.55 + 0.45 * aSeed.x);
    // tens of thousands of additive points: each one must be faint
    alpha *= kind < 0.2 ? 0.08 : 0.19;
  `,uniforms:{uSpin:{value:.02},uAge:{value:0},uDissolve:{value:0}},maxSize:40};a.s(["B",0,function({ref:a,count:h=700,extent:i=[500,260,900],seed:j=3}){let{geo:k,mat:l,n:m}=(0,c.useMemo)(()=>{let a=Math.floor(h*("high"===e.Q.tier?1:.6)),b=(0,f.E)(j),c=new d.Kx,k=new d.CQ(1,1);c.index=k.index,c.setAttribute("position",k.getAttribute("position")),c.setAttribute("uv",k.getAttribute("uv"));let l=new Float32Array(4*a),m=new d.nd,n=new d.as,o=new d.FS,p=new d.cE,q=new d.cE,r=new Float32Array(16*a),s=Array.from({length:22},()=>[(b()-.5)*i[0],(b()-.5)*i[1],(b()-.5)*i[2]]);for(let c=0;c<a;c++){if(.62>b()){let a=s[Math.floor(b()*s.length)],c=16+34*b();q.set(a[0]+(0,f.J)(b)*c,a[1]+(0,f.J)(b)*c*.7,a[2]+(0,f.J)(b)*c)}else q.set((b()-.5)*i[0],(b()-.5)*i[1],(b()-.5)*i[2]);o.set(6.28*b(),6.28*b(),6.28*b()),n.setFromEuler(o);let a=5+26*Math.pow(b(),3);p.set(a,a,a),m.compose(q,n,p),m.toArray(r,16*c),l.set([b(),b(),b(),b()],4*c)}return c.setAttribute("aInfo",new d.VZ(l,4)),c.setAttribute("aMat",new d.VZ(r,16)),c.instanceCount=a,{geo:c,mat:new d.Zg({uniforms:{uTime:e.G.uTime,uFade:{value:1},uRed:{value:0}},vertexShader:`
        attribute mat4 aMat; attribute vec4 aInfo; varying vec2 vUv; varying vec4 vInfo; varying float vDist;
        void main(){
          vUv = uv * 2.0 - 1.0; vInfo = aInfo;
          vec4 mv = modelViewMatrix * aMat * vec4(position, 1.0);
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime, uFade, uRed; varying vec2 vUv; varying vec4 vInfo; varying float vDist;
        ${g.K}
        void main(){
          float r = length(vUv);
          if (r > 1.0) discard;
          float ang = atan(vUv.y, vUv.x);
          float core = exp(-r * r * 26.0);
          float spiral = step(0.35, vInfo.y);
          float arms = floor(2.0 + vInfo.z * 3.0);
          float sw = cos(ang * arms - log(r + 0.03) * (3.5 + vInfo.w * 3.0) + vInfo.x * 6.28);
          float disc = exp(-r * 3.6) * (0.3 + 0.7 * pow(0.5 + 0.5 * sw, 2.0));
          float ell = exp(-r * 5.0) * 0.8;
          float lum = core * 1.6 + mix(ell, disc, spiral);
          vec3 warm = vec3(1.0, 0.82, 0.58), cool = vec3(0.6, 0.74, 1.0);
          vec3 col = mix(warm, mix(warm, cool, smoothstep(0.1, 0.6, r)), spiral);
          col = mix(col, vec3(1.0, 0.35, 0.18), uRed);
          float a = lum * smoothstep(1.0, 0.7, r) * uFade;
          // keep very close ones from blowing out
          a *= smoothstep(4.0, 30.0, vDist) * (0.55 + vInfo.x * 0.6);
          gl_FragColor = vec4(col * a, 1.0);
        }`,transparent:!0,depthWrite:!1,side:d.Vs,blending:d.tq}),n:a}},[]);return(0,c.useImperativeHandle)(a,()=>l,[l]),(0,b.jsx)("mesh",{geometry:k,material:l,frustumCulled:!1})},"Z",0,function({ref:a,count:d=6e4,radius:e=40,arms:g=4,seed:j=11}){let k=(0,c.useMemo)(()=>(a,b)=>{let c=b();if(c<.2){let c=(0,f.p)(b),d=Math.abs((0,f.J)(b))*e*.09;a.p=[c[0]*d,c[1]*d*.65,c[2]*d];let g=.5+.5*b();a.c=[+g,.8*g,.52*g],a.s[2]=0,a.size=.6+.9*b()}else{let d=e*(.08+.92*Math.pow(b(),.75)),h=Math.floor(b()*g),i=.28*(0,f.J)(b)*(1-d/e*.4),j=h/g*6.28318+2.1*Math.log(d/e+.08)+i,k=(0,f.J)(b)*e*.012*(1+(1-d/e));a.p=[Math.cos(j)*d,k,Math.sin(j)*d];let l=.16>Math.abs(i);if(c>.94&&l)a.c=[1,.3,.45],a.s[2]=1,a.size=1.6+1.6*b();else if(c>.58&&l){let c=.55+.45*b();a.c=[.55*c,.72*c,+c],a.s[2]=.66,a.size=.6+1.1*b()}else{let c=.3+.5*b();a.c=[+c,.84*c,.66*c],a.s[2]=.33,a.size=.45+.7*b()}}a.s[0]=Math.hypot(a.p[0],a.p[2])/e},[e,g]);return(0,b.jsx)(h.z,{ref:a,count:d,seed:j,fill:k,opts:i})}])},39338,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(11767);let g=new d.Gu(1,32,16);a.s(["f",0,function({ref:a,a:h="#1a2350",b:i="#5a3a70",c:j="#ffd9a0",density:k=.5,scale:l=1.6,seed:m=0,drift:n=1}){let o=(0,c.useMemo)(()=>new d.Zg({uniforms:{uA:{value:new d.Es(h)},uB:{value:new d.Es(i)},uC:{value:new d.Es(j)},uDensity:{value:k},uScale:{value:l},uSeed:{value:m},uDrift:{value:n},uFade:{value:1},uTime:e.G.uTime},vertexShader:f.u,fragmentShader:`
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
          }`,side:d.tw,transparent:!0,depthWrite:!1,blending:d.tq}),[]);return(0,c.useImperativeHandle)(a,()=>o,[o]),(0,c.useEffect)(()=>()=>o.dispose(),[o]),(0,b.jsx)("mesh",{geometry:g,material:o,frustumCulled:!1,renderOrder:-10,dispose:null})}])},25979,a=>{var b=a.i(43476),c=a.i(81353),d=a.i(3740);let e=(a,b)=>{let d=(0,c.p)(b);a.p=[420*d[0],420*d[1],420*d[2]],a.size=.32+1.5*Math.pow(b(),7);let e=b(),f=.35+.65*b(),g=e<.14?[1,.74,.55]:e<.3?[.68,.79,1]:[1,.97,.92];a.c=[g[0]*f,g[1]*f,g[2]*f]},f={motion:`
    p += cameraPosition;
    alpha *= 0.72 + 0.28 * sin(uTime * (0.5 + aSeed.x * 2.2) + aSeed.y * 50.0);
  `,maxSize:12};a.s(["f",0,function({ref:a,count:c=5200}){return(0,b.jsx)(d.z,{ref:a,count:c,seed:7,fill:e,opts:f,order:-8})}])},76769,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(19908),e=a.i(81353),f=a.i(3740),g=a.i(39338),h=a.i(25979),i=a.i(15905);a.s(["default",0,function({shot:a}){let j=(0,c.useRef)(null),k=(0,c.useRef)(null),l=(0,c.useRef)(null),m=(0,c.useRef)(null),n=(0,c.useRef)(null);return(0,d.f)(a,a=>{(0,f.n)(j.current,"uAge",.5*(0,e.C)(a,.04,.5)+.5*(0,e.C)(a,.5,.86)),(0,f.n)(j.current,"uDissolve",.92*(0,e.C)(a,.62,1)),(0,f.n)(j.current,"uSpin",.035),(0,f.n)(j.current,"uFade",(0,e.C)(a,0,.06)*(0,e.h)(1,.6,(0,e.C)(a,.5,1))),(0,f.n)(j.current,"uSize",(0,e.h)(1.25,1,(0,e.C)(a,.5,1)));let b=(0,e.C)(a,.3,.7);(0,f.n)(k.current,"uFade",(1-b)*.8),(0,f.n)(k.current,"uRed",b),l.current?.scale.setScalar(1+2.5*b),(0,f.n)(m.current,"uFade",.22*(1-(0,e.C)(a,.2,.6))),(0,f.n)(n.current,"uFade",.55*(1-(0,e.C)(a,.35,.8)))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.f,{ref:m,a:"#0a1030",b:"#1c1436",c:"#8fa6d8",density:.35,scale:1.2,seed:44}),(0,b.jsx)(h.f,{ref:n,count:3200}),(0,b.jsx)("group",{ref:l,children:(0,b.jsx)(i.B,{ref:k,count:320,extent:[1400,900,1400],seed:9})}),(0,b.jsx)("group",{rotation:[.5,0,.2],children:(0,b.jsx)(i.Z,{ref:j})})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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