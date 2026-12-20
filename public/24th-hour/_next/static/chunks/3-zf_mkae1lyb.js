(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,24837,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(11767),g=a.i(3740);let h=(a,b)=>{a.p=[(b()-.5)*70,(b()-.5)*40,(b()-.5)*70],a.size=.03+.07*b();let c=.25+.5*b();a.c=[.7*c,.95*c,.9*c]},i={motion:`
    // drift, wrapped into a box that travels with the camera
    p.y -= uTime * (0.12 + aSeed.x * 0.2);
    p.x += sin(uTime * 0.3 + aSeed.y * 30.0) * 0.6;
    p.z += cos(uTime * 0.25 + aSeed.z * 30.0) * 0.6;
    vec3 box = vec3(70.0, 40.0, 70.0);
    p = mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition;
    alpha *= smoothstep(35.0, 20.0, length(p - cameraPosition)) * (0.5 + 0.5 * sin(uTime + aSeed.w * 20.0));
  `,maxSize:24};a.s(["b",0,function({ref:a,count:c=2600}){return(0,b.jsx)(g.z,{ref:a,count:c,seed:21,fill:h,opts:i})},"d",0,function({ref:a,bedY:g=-14}){let h=(0,c.useMemo)(()=>{let a=new d.Es("#01101c"),b=new d.Es("#0d5d75"),c=new d.Es("#bfeee0"),g={uDeep:{value:a},uShallow:{value:b},uLight:{value:c},uTime:e.G.uTime,uDepth:{value:0},uRays:{value:1}};return{sky:new d.Zg({uniforms:g,vertexShader:f.u,fragmentShader:`
        uniform vec3 uDeep, uShallow, uLight; uniform float uTime, uDepth, uRays; varying vec3 vDir;
        ${f.K}
        void main(){
          vec3 d = normalize(vDir); float up = d.y * 0.5 + 0.5;
          vec3 col = mix(uDeep, uShallow, pow(up, 2.0));
          col += uLight * pow(max(d.y, 0.0), 5.0) * 0.9;
          // light shafts: noise stretched along the direction to the surface
          vec2 uv = d.xz / max(d.y + 0.25, 0.12);
          float r = fbm3(vec3(uv * 1.4 + vec2(uTime * 0.02, 0.0), uTime * 0.06));
          float r2 = fbm3(vec3(uv * 4.0 - vec2(0.0, uTime * 0.03), uTime * 0.09 + 4.0));
          float rays = pow(r * 0.7 + r2 * 0.5, 4.0) * smoothstep(-0.25, 0.6, d.y);
          col += uLight * rays * 1.6 * uRays;
          col = mix(col, uDeep * 0.25, uDepth);
          gl_FragColor = vec4(col, 1.0);
        }`,side:d.tw,depthWrite:!1}),bed:new d.Zg({uniforms:{...g,uSand:{value:new d.Es("#5d6a5c")}},vertexShader:`
        varying vec3 vW;
        ${f.K}
        void main(){
          vec3 p = position;
          p.z += (fbm3(vec3(p.xy * 0.06, 1.0)) - 0.45) * 3.0;
          vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform vec3 uDeep, uShallow, uLight, uSand; uniform float uTime, uDepth, uRays; varying vec3 vW;
        ${f.K}
        void main(){
          float t = uTime * 0.25;
          vec2 q = vW.xz * 0.35;
          float c = fbm3(vec3(q + vec2(t * 0.3, 0.0), t * 0.4));
          float c2 = fbm3(vec3(q * 1.7 - vec2(0.0, t * 0.25), t * 0.3 + 5.0));
          float ca = pow(1.0 - abs(c - c2) * 2.4, 6.0);
          vec3 col = uSand * (0.35 + 0.4 * fbm3(vW * 0.5)) + uLight * ca * 0.35 * uRays;
          float dist = length(vW - cameraPosition);
          vec3 haze = mix(uDeep, uShallow, 0.22);
          col = mix(col, haze, 1.0 - exp(-dist * 0.045));
          col = mix(col, uDeep * 0.25, uDepth);
          gl_FragColor = vec4(col, 1.0);
        }`}),deep:a,shallow:b,light:c}},[]);return(0,c.useImperativeHandle)(a,()=>h,[h]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("mesh",{material:h.sky,frustumCulled:!1,renderOrder:-10,children:(0,b.jsx)("sphereGeometry",{args:[1,32,16]})}),(0,b.jsx)("mesh",{material:h.bed,"rotation-x":-Math.PI/2,"position-y":g,children:(0,b.jsx)("planeGeometry",{args:[400,400,96,96]})})]})}])},27054,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(19908),e=a.i(81353),f=a.i(3740),g=a.i(24837);let h=[[0,-14.5,0,4.2],[-3.2,-14.5,1.6,2.6],[2.6,-14.5,-2.2,3.3],[5.5,-14.5,2.5,1.9],[-6,-14.5,-3,2.3]],i=(a,b,c)=>{let d=h[c%h.length];a.p=[d[0],d[1]+d[3],d[2]],a.size=.25+.5*b()},j={motion:`
    // mineral-rich water billows up and spreads as it cools
    float life = fract(uTime * (0.05 + aSeed.x * 0.05) + aSeed.y);
    float h = life * 11.0;
    p += vec3((aSeed.z - 0.5) * (0.3 + h * 0.5), h, (aSeed.w - 0.5) * (0.3 + h * 0.5));
    p.x += sin(h * 0.9 + aSeed.x * 20.0 + uTime * 0.4) * 0.3 * life;
    col = mix(vec3(1.0, 0.45, 0.12), vec3(0.12, 0.18, 0.2), smoothstep(0.0, 0.2, life));
    alpha *= (1.0 - life) * smoothstep(0.0, 0.04, life) * 0.4;
    size *= 0.6 + life * 2.5;
  `,maxSize:80};a.s(["default",0,function({shot:a}){let k=(0,c.useRef)(null),l=(0,c.useRef)(null),m=(0,c.useRef)(null),n=(0,c.useRef)([]);return(0,d.f)(a,(a,b)=>{let c=k.current;c&&(c.sky.uniforms.uDepth.value=(0,e.h)(0,.6,(0,e.C)(a,.1,.9)),c.sky.uniforms.uRays.value=(0,e.h)(1,.3,(0,e.C)(a,.2,.9)),c.deep.set("#03130f"),c.shallow.set("#1f6a56"),c.light.set("#d2e6b4")),(0,f.n)(l.current,"uFade",.8),(0,f.n)(m.current,"uFade",(0,e.C)(a,.25,.6)),n.current.forEach((c,d)=>(0,f.n)(c,"uIntensity",(0,e.C)(a,.3,.7)*(.5+.12*Math.sin(3*b+2*d))))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.d,{ref:k}),(0,b.jsx)(g.b,{ref:l}),h.map((a,c)=>(0,b.jsxs)("group",{position:[a[0],a[1],a[2]],children:[(0,b.jsxs)("mesh",{"position-y":a[3]/2,children:[(0,b.jsx)("cylinderGeometry",{args:[.16,.5+.12*a[3],a[3],9,4]}),(0,b.jsx)("meshBasicMaterial",{color:"#020506"})]}),(0,b.jsx)(f.g,{ref:a=>{n.current[c]=a},position:[0,a[3]+.1,0],color:"#ff7a2a",scale:2.6,intensity:0})]},c)),(0,b.jsx)(f.z,{ref:m,count:1800,seed:23,fill:i,opts:j})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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