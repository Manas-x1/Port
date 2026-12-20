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
          }`,side:d.tw,transparent:!0,depthWrite:!1,blending:d.tq}),[]);return(0,c.useImperativeHandle)(a,()=>o,[o]),(0,c.useEffect)(()=>()=>o.dispose(),[o]),(0,b.jsx)("mesh",{geometry:g,material:o,frustumCulled:!1,renderOrder:-10,dispose:null})}])},25729,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(81353),g=a.i(3740),h=a.i(39338);let i=(a,b)=>{let c=(0,f.p)(b),d=60*Math.cbrt(b());a.p=[c[0]*d,c[1]*d,c[2]*d],a.size=.03+.16*Math.pow(b(),3)},j={decl:"uniform float uA, uHeat;",motion:`
    // the expansion of space: every distance grows by the same scale factor
    p *= uA;
    p += (vec3(vnoise(position * 0.3 + uTime * 0.3), vnoise(position.yzx * 0.3 - uTime * 0.3), vnoise(position.zxy * 0.3 + 5.0)) - 0.5) * 1.5 * uA;
    vec3 hot = vec3(1.0, 0.95, 0.85), warm = vec3(1.0, 0.6, 0.2), cool = vec3(0.7, 0.15, 0.05);
    col = mix(mix(cool, warm, smoothstep(0.0, 0.5, uHeat)), hot, smoothstep(0.5, 1.0, uHeat)) * (0.45 + aSeed.x);
    size *= 0.3 + 0.7 * smoothstep(0.05, 0.5, uA);
    alpha *= 0.8;
  `,uniforms:{uA:{value:.07},uHeat:{value:1}},maxSize:70},k=(a,b)=>{let c=(0,f.p)(b),d=.15+3.2*Math.pow(b(),2);a.p=[c[0]*d,c[1]*d,c[2]*d],a.size=.02+.03*b()},l={motion:`
    float tick = floor(uTime * (4.0 + aSeed.x * 10.0) + aSeed.y * 100.0);
    float on = step(1.0 - 0.02 - uT * 0.14, hash31(vec3(tick, aSeed.z * 91.0, aSeed.w * 17.0)));
    // drawn inward as the tension builds
    p *= 1.0 - uT * uT * 0.75;
    alpha *= on;
    col = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.6), aSeed.z);
  `},m=new d.Es("#fff1d6"),n=new d.Es("#ffc46a"),o=new d.Es("#ff7a1c"),p=new d.Es("#d1320c"),q=new d.Es("#6b1408"),r=new d.Es("#2a0d06"),s=new d.Es,t=new d.Es;a.s(["default",0,function({shot:a}){let d=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)(null);return(0,e.f)(a,(a,b)=>{let c=(0,f.W)(a,0,.5),e=(0,f.W)(a,.5,1),h=+(a<.5);(0,g.n)(d.current,"uIntensity",h*(.03+1.8*Math.pow(c,2.6))*(1+.07*Math.sin(31*b)*c)),(0,g.n)(d.current,"uScale",.45+c*c*3.2),(0,g.n)(u.current,"uFade",h*(0,f.C)(c,.2,.7)),(0,g.n)(u.current,"uT",c),(0,g.n)(v.current,"uFade",1-h),(0,g.n)(v.current,"uA",.07+.93*Math.pow(e,.7)),(0,g.n)(v.current,"uHeat",1-(0,f.C)(e,.05,.85));let i=(0,f.C)(e,0,.28),j=(0,f.C)(e,.3,.95);(0,g.o)(w.current,"uA",s.lerpColors(m,o,i).lerp(q,j)),(0,g.o)(w.current,"uB",t.lerpColors(n,p,i).lerp(r,j)),(0,g.o)(w.current,"uC",s.lerpColors(m,n,i).lerp(p,j)),(0,g.n)(w.current,"uFade",(1-h)*(0,f.h)(2.4,.6,(0,f.C)(e,0,.45))),(0,g.n)(w.current,"uDensity",(0,f.h)(1.1,.62,(0,f.C)(e,.1,1))),(0,g.n)(w.current,"uScale",(0,f.h)(.7,2.2,(0,f.C)(e,0,1)))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(h.f,{ref:w,c:"#fff6e0",density:1,scale:1,seed:3,drift:3}),(0,b.jsx)(g.g,{ref:d,scale:.5,intensity:0,rays:.25}),(0,b.jsx)(g.z,{ref:u,count:900,seed:5,fill:k,opts:l}),(0,b.jsx)(g.z,{ref:v,count:42e3,seed:2,fill:i,opts:j})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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