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
          }`,side:d.tw,transparent:!0,depthWrite:!1,blending:d.tq}),[]);return(0,c.useImperativeHandle)(a,()=>o,[o]),(0,c.useEffect)(()=>()=>o.dispose(),[o]),(0,b.jsx)("mesh",{geometry:g,material:o,frustumCulled:!1,renderOrder:-10,dispose:null})}])},25979,a=>{var b=a.i(43476),c=a.i(81353),d=a.i(3740);let e=(a,b)=>{let d=(0,c.p)(b);a.p=[420*d[0],420*d[1],420*d[2]],a.size=.32+1.5*Math.pow(b(),7);let e=b(),f=.35+.65*b(),g=e<.14?[1,.74,.55]:e<.3?[.68,.79,1]:[1,.97,.92];a.c=[g[0]*f,g[1]*f,g[2]*f]},f={motion:`
    p += cameraPosition;
    alpha *= 0.72 + 0.28 * sin(uTime * (0.5 + aSeed.x * 2.2) + aSeed.y * 50.0);
  `,maxSize:12};a.s(["f",0,function({ref:a,count:c=5200}){return(0,b.jsx)(d.z,{ref:a,count:c,seed:7,fill:e,opts:f,order:-8})}])},83703,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(19908),e=a.i(81353),f=a.i(3740),g=a.i(39338),h=a.i(25979);let i=[[5,1,-38,.08],[-28,10,-72,.2],[24,-8,-86,.26],[-10,-14,-112,.32],[40,16,-130,.37],[-46,4,-142,.41],[8,20,-160,.45],[-20,-6,-182,.49],[30,-18,-192,.52],[0,4,-214,.55]],j=(a,b,c)=>{let d=i[c%i.length],f=1.2+4.5*b(),g=[d[0]+(0,e.J)(b)*f,d[1]+(0,e.J)(b)*f,d[2]+(0,e.J)(b)*f],h=(0,e.p)(b),j=22+60*b();a.p=[g[0]+h[0]*j,g[1]+h[1]*j*.7,g[2]+h[2]*j],a.s=[g[0],g[1],g[2],d[3]],a.size=.18+.5*b()},k={motion:`
    vec3 target = aSeed.xyz; float delay = aSeed.w;
    float h = hash31(position);
    float k = smoothstep(delay, delay + 0.33, uT) * (0.7 + 0.3 * h);
    float kk = k * k * (3.0 - 2.0 * k);
    // gravity draws the gas inward along a spiralling path
    vec3 swirl = cross(normalize(position - target + 0.001), vec3(0.2, 1.0, 0.1));
    p = mix(position, target, kk * 0.96) + swirl * sin(kk * 3.14159) * 6.0;
    p += (vec3(vnoise(position * 0.05 + uTime * 0.03), vnoise(position.yzx * 0.05 - uTime * 0.03), vnoise(position.zxy * 0.05)) - 0.5) * 5.0 * (1.0 - k);
    float lit = smoothstep(delay + 0.33, delay + ${(.33+.08).toFixed(2)}, uT);
    // once the star ignites, its light pushes back and illuminates what is left
    p += normalize(p - target + 0.001) * lit * (2.0 + 7.0 * h);
    col = mix(vec3(0.15, 0.19, 0.34), vec3(0.62, 0.76, 1.0), lit * (0.3 + 0.7 * h));
    alpha *= mix(0.16, 0.26, lit);
    size *= mix(2.4, 1.1, k);
  `,maxSize:44};a.s(["default",0,function({shot:a}){let l=(0,c.useRef)(null),m=(0,c.useRef)(null),n=(0,c.useRef)(null),o=(0,c.useRef)([]);return(0,d.f)(a,(a,b)=>{(0,f.n)(l.current,"uT",a),(0,f.n)(l.current,"uFade",(0,e.C)(a,.02,.2)),(0,f.n)(m.current,"uFade",(0,e.h)(.12,.7,(0,e.C)(a,.35,1))),(0,f.n)(n.current,"uFade",.75*(0,e.C)(a,.6,1)),i.forEach((c,d)=>{let g=c[3]+.33,h=(0,e.C)(a,g,g+.035),i=(0,e.$)(a,g,g+.14,.05);(0,f.n)(o.current[d],"uIntensity",h*(.8+1.6*i)*(1+.04*Math.sin(2*b+d))),(0,f.n)(o.current[d],"uScale",(0===d?10:9)*(.4+.6*h+.5*i))})}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.f,{ref:m,a:"#0a1230",b:"#241640",c:"#7f9cff",density:.42,scale:1.4,seed:14}),(0,b.jsx)(h.f,{ref:n}),(0,b.jsx)(f.z,{ref:l,count:34e3,seed:9,fill:j,opts:k}),i.map((a,c)=>(0,b.jsx)(f.g,{ref:a=>{o.current[c]=a},position:[a[0],a[1],a[2]],color:c%3==0?"#cfe0ff":"#aecbff",rays:1,intensity:0,scale:12},c))]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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