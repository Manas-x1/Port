(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,15138,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(11767);let g=`
varying vec3 vN, vP, vW;
void main(){
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;a.s(["k",0,function({ref:a,seed:h=0,position:i,scale:j=1}){let k=(0,c.useMemo)(()=>{let a=new d.cE(1,.25,.6).normalize(),b={value:a},c=new d.Zg({uniforms:{uSun:b,uTime:e.G.uTime,uSeed:{value:h},uMolten:{value:0},uOcean:{value:1},uGreen:{value:1},uIce:{value:1},uCity:{value:0},uDry:{value:0},uAtmo:{value:1},uLight:{value:1},uAtmoCol:{value:new d.Es("#4d9dff")}},vertexShader:g,fragmentShader:`
        uniform vec3 uSun, uAtmoCol;
        uniform float uMolten, uOcean, uGreen, uIce, uCity, uDry, uAtmo, uTime, uSeed, uLight;
        varying vec3 vN, vP, vW;
        ${f.K}
        void main(){
          vec3 n = normalize(vN), sp = normalize(vP), V = normalize(cameraPosition - vW);
          float det = fbm3(sp * 18.0 + 5.0);
          float fine = fbm3(sp * 46.0 + 9.0);
          // the fine octaves keep coastlines crisp when the camera is close
          float h = fbm(sp * 1.9 + uSeed) + fbm3(sp * 7.0 + uSeed * 2.0) * 0.22 + (det - 0.5) * 0.05 + (fine - 0.5) * 0.025;
          float sea = mix(0.08, 0.63, uOcean);
          float land = smoothstep(sea - 0.004, sea + 0.012, h);
          float lat = abs(sp.y) + (det - 0.5) * 0.12;

          // dark basalt: values are linear, so they must sit well below how they should look
          vec3 rock = mix(vec3(0.022, 0.019, 0.018), vec3(0.11, 0.088, 0.07), det * 0.7 + fine * 0.3);
          vec3 sand = mix(vec3(0.50, 0.38, 0.24), vec3(0.66, 0.55, 0.38), det);
          vec3 veg = mix(vec3(0.03, 0.13, 0.04), vec3(0.14, 0.26, 0.08), det);
          float arid = smoothstep(0.38, 0.7, fbm3(sp * 3.0 + 20.0)) * (1.0 - smoothstep(0.4, 0.7, lat));
          float vegM = uGreen * (1.0 - arid * 0.85) * (1.0 - smoothstep(0.62, 0.86, lat)) * (1.0 - smoothstep(sea + 0.12, sea + 0.3, h));
          vec3 landCol = mix(rock, sand, max(arid * uGreen, uDry * 0.8));
          landCol = mix(landCol, veg, vegM);
          landCol = mix(landCol, vec3(0.7), smoothstep(sea + 0.3, sea + 0.42, h) * 0.5 * uIce);

          float depth = smoothstep(sea - 0.3, sea, h);
          vec3 oceanCol = mix(vec3(0.004, 0.022, 0.085), vec3(0.015, 0.15, 0.27), depth * depth);
          // empty basins: bare rock while the world is young, pale salt flats once uDry says the seas have gone
          vec3 seabed = mix(rock * 0.8, mix(vec3(0.22, 0.2, 0.17), vec3(0.5, 0.46, 0.4), det), uDry);
          float wet = smoothstep(0.0, 0.08, uOcean);
          vec3 albedo = mix(mix(seabed, oceanCol, wet), landCol, land);
          float ice = uIce * smoothstep(0.80, 0.9, lat);
          albedo = mix(albedo, vec3(0.85, 0.9, 0.95), ice);
          albedo = mix(albedo, albedo * vec3(0.5, 0.33, 0.25) + vec3(0.03, 0.01, 0.0), uDry * 0.7);

          float ndl = dot(n, uSun);
          float day = smoothstep(-0.08, 0.35, ndl);
          vec3 col = albedo * day * uLight;
          col += albedo * vec3(1.0, 0.35, 0.1) * smoothstep(0.25, 0.0, abs(ndl - 0.03)) * 0.25 * uAtmo;
          float water = (1.0 - land) * (1.0 - ice) * wet;
          col += vec3(1.0, 0.9, 0.75) * pow(max(dot(n, normalize(uSun + V)), 0.0), 90.0) * water * day * 1.6;

          // magma: a glowing ocean that cools into a dark crust veined with light
          float cr = 1.0 - abs(fbm(sp * 4.5 + vec3(0.0, uTime * 0.015, 0.0) + uSeed) * 2.0 - 1.0);
          cr = pow(cr, 5.0);
          float cr2 = fbm3(sp * 2.2 + uTime * 0.02);
          vec3 lava = mix(vec3(0.9, 0.12, 0.01), vec3(1.6, 0.75, 0.2), cr);
          float glow = uMolten * mix(cr * 1.4, 0.45 + cr * 1.1 + cr2 * 0.5, smoothstep(0.4, 1.0, uMolten));
          col = col * (1.0 - smoothstep(0.3, 1.0, uMolten) * 0.85) + lava * glow;

          float cities = smoothstep(0.55, 0.8, fbm3(sp * 26.0 + 3.0)) * smoothstep(0.35, 0.75, fbm3(sp * 5.0 + 40.0));
          col += vec3(1.0, 0.72, 0.38) * cities * land * (1.0 - ice) * uCity * smoothstep(0.12, -0.18, ndl) * 1.8;

          float rim = pow(1.0 - max(dot(n, V), 0.0), 3.2);
          col += uAtmoCol * rim * uAtmo * (day * 0.9 + 0.04);
          gl_FragColor = vec4(col, 1.0);
        }`});return{sun:a,surface:c,clouds:new d.Zg({uniforms:{uSun:b,uTime:e.G.uTime,uSeed:{value:h},uClouds:{value:1},uCloudCol:{value:new d.Es("#ffffff")}},vertexShader:g,fragmentShader:`
        uniform vec3 uSun, uCloudCol; uniform float uTime, uSeed, uClouds;
        varying vec3 vN, vP, vW;
        ${f.K}
        void main(){
          if (uClouds < 0.004) discard;
          vec3 n = normalize(vN), sp = normalize(vP);
          sp.xz = rot2(sp.y * 0.6 + uTime * 0.004) * sp.xz;
          float c = fbm(sp * 3.2 + vec3(0.0, 0.0, uSeed)), c2 = fbm3(sp * 9.0 + 2.0), c3 = fbm3(sp * 30.0 + 6.0);
          // weather systems with broken, textured edges rather than soft blobs
          float m = smoothstep(0.56, 0.72, c * 0.72 + c2 * 0.36 + c3 * 0.2);
          m *= 0.75 + 0.25 * smoothstep(0.3, 0.7, c3);
          float day = smoothstep(-0.1, 0.4, dot(n, uSun));
          // kept below the bloom threshold so cloud does not smear over the surface
          gl_FragColor = vec4(uCloudCol * (day * 0.8 + 0.012), clamp(m * uClouds, 0.0, 0.96));
        }`,transparent:!0,depthWrite:!1}),atmo:new d.Zg({uniforms:{uSun:b,uAtmo:{value:1},uAtmoCol:{value:new d.Es("#4d9dff")}},vertexShader:g,fragmentShader:`
        uniform vec3 uSun, uAtmoCol; uniform float uAtmo;
        varying vec3 vN, vP, vW;
        void main(){
          vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
          // seen from outside, the shell is brightest where it meets the limb
          float i = pow(clamp(-dot(n, V) / 0.33, 0.0, 1.0), 2.2);
          float s = dot(n, uSun);
          vec3 col = mix(vec3(1.0, 0.42, 0.16), uAtmoCol, smoothstep(-0.15, 0.3, s));
          gl_FragColor = vec4(col * i * smoothstep(-0.4, 0.35, s) * uAtmo * 1.5, 1.0);
        }`,side:d.tw,transparent:!0,depthWrite:!1,blending:d.tq}),group:null}},[]);(0,c.useImperativeHandle)(a,()=>k,[k]);let l="high"===e.Q.tier?96:48;return(0,b.jsxs)("group",{ref:a=>{k.group=a},position:i,scale:j,children:[(0,b.jsx)("mesh",{material:k.surface,children:(0,b.jsx)("sphereGeometry",{args:[1,l,l/2]})}),(0,b.jsx)("mesh",{material:k.clouds,scale:1.008,renderOrder:1,children:(0,b.jsx)("sphereGeometry",{args:[1,l,l/2]})}),(0,b.jsx)("mesh",{material:k.atmo,scale:1.06,renderOrder:2,children:(0,b.jsx)("sphereGeometry",{args:[1,48,24]})})]})},"n",0,function(a,b,c){a&&(a.surface.uniforms.uAtmo.value=b,a.atmo.uniforms.uAtmo.value=b,c&&(a.surface.uniforms.uAtmoCol.value.copy(c),a.atmo.uniforms.uAtmoCol.value.copy(c)))}])},25979,a=>{var b=a.i(43476),c=a.i(81353),d=a.i(3740);let e=(a,b)=>{let d=(0,c.p)(b);a.p=[420*d[0],420*d[1],420*d[2]],a.size=.32+1.5*Math.pow(b(),7);let e=b(),f=.35+.65*b(),g=e<.14?[1,.74,.55]:e<.3?[.68,.79,1]:[1,.97,.92];a.c=[g[0]*f,g[1]*f,g[2]*f]},f={motion:`
    p += cameraPosition;
    alpha *= 0.72 + 0.28 * sin(uTime * (0.5 + aSeed.x * 2.2) + aSeed.y * 50.0);
  `,maxSize:12};a.s(["f",0,function({ref:a,count:c=5200}){return(0,b.jsx)(d.z,{ref:a,count:c,seed:7,fill:e,opts:f,order:-8})}])},28033,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(81353),g=a.i(78394),h=a.i(3740),i=a.i(25979),j=a.i(15138);let k=(a,b)=>{let c=(0,f.p)(b);c[1]=.5*c[1]+.8;let d=Math.hypot(c[0],c[1],c[2]),e=[c[0]/d,c[1]/d,c[2]/d],g=(0,f.p)(b),h=e[1]*g[2]-e[2]*g[1],i=e[2]*g[0]-e[0]*g[2],j=e[0]*g[1]-e[1]*g[0],k=Math.hypot(h,i,j)||1,l=.86>b()?1.08+.3*b():2.1+.08*b();a.p=[h/k*l,i/k*l,j/k*l],a.s=[e[0],e[1],e[2],b()],a.size=.008+.012*b(),a.c=[.9,.95,1]},l={motion:`
    vec3 k = aSeed.xyz;
    float rr = length(p);
    float a = uTime * 0.5 / pow(rr, 1.5) + aSeed.w * 6.283;
    p = p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1.0 - cos(a));
    // they fall silent one by one
    alpha *= smoothstep(aSeed.w * 0.6, aSeed.w * 0.6 + 0.4, uFade) / max(uFade, 0.001) * (0.6 + 0.4 * sin(uTime * 2.0 + aSeed.w * 90.0));
  `,maxSize:8},m=new d.Es("#4d9dff"),n=new d.Es("#d8b890"),o=new d.Es;a.s(["default",0,function({shot:a}){let d=(0,c.useRef)(null),p=(0,c.useRef)(null),q=(0,c.useRef)(null),r=(0,c.useRef)(null),s=(0,c.useMemo)(g.moonMaterial,[]);return(0,e.f)(a,(a,b)=>{let c=d.current;if(c){c.sun.copy(g.SUN_DIR),c.group&&(c.group.rotation.y=1.2+.012*b);let d=(0,f.C)(a,.6,.97),e=c.surface.uniforms;e.uMolten.value=0,e.uCity.value=1-(0,f.C)(a,.22,.5),e.uOcean.value=1-d,e.uGreen.value=1-(0,f.C)(a,.55,.85),e.uIce.value=1-(0,f.C)(a,.5,.8),e.uDry.value=.7*d,e.uLight.value=(0,f.h)(1.15,1.5,d),c.clouds.uniforms.uClouds.value=(0,f.h)(.95,.12,(0,f.C)(a,.6,.95)),(0,j.n)(c,(0,f.h)(1,.55,d),o.lerpColors(m,n,d))}(0,h.n)(q.current,"uFade",1-(0,f.C)(a,.18,.48)),(0,h.n)(p.current,"uFade",.9),(0,h.n)(r.current,"uIntensity",(0,f.h)(2.2,3.4,(0,f.C)(a,.5,1))),(0,h.n)(r.current,"uScale",(0,f.h)(150,190,(0,f.C)(a,.5,1)))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i.f,{ref:p}),(0,b.jsx)(j.k,{ref:d,seed:2}),(0,b.jsx)("mesh",{position:[-7,1.4,-10],scale:.27,material:s,children:(0,b.jsx)("sphereGeometry",{args:[1,32,16]})}),(0,b.jsx)(h.z,{ref:q,count:1100,seed:71,fill:k,opts:l}),(0,b.jsx)(h.g,{ref:r,position:[300*g.SUN_DIR.x,300*g.SUN_DIR.y,300*g.SUN_DIR.z],color:"#fff2d8",scale:150,rays:1.2,intensity:2.2})]})}])},78394,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(3740),g=a.i(25979),h=a.i(15138);let i=new d.cE(.9,.25,.35).normalize(),j=new d.Es("#4d9dff");function k(){return new d.Zg({uniforms:{uSun:{value:i.clone()}},vertexShader:"varying vec3 vN, vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vP;
      float h(vec3 p){ return fract(sin(dot(floor(p * 7.0), vec3(12.9, 78.2, 37.7))) * 43758.5); }
      void main(){ float l = smoothstep(-0.05, 0.4, dot(normalize(vN), uSun));
        gl_FragColor = vec4(vec3(0.52, 0.5, 0.48) * (0.65 + 0.35 * h(vP)) * l, 1.0); }`})}a.s(["SUN_DIR",0,i,"default",0,function({shot:a}){let d=(0,c.useRef)(null),l=(0,c.useRef)(null),m=(0,c.useRef)(null),n=(0,c.useMemo)(k,[]);return(0,e.f)(a,(a,b)=>{let c=d.current;if(c){c.sun.copy(i),c.group&&(c.group.rotation.y=1.2+.012*b);let a=c.surface.uniforms;a.uMolten.value=0,a.uOcean.value=1,a.uGreen.value=1,a.uIce.value=1,a.uCity.value=1,a.uDry.value=0,a.uLight.value=1.15,c.clouds.uniforms.uClouds.value=.95,(0,h.n)(c,1,j)}(0,f.n)(l.current,"uFade",.9),(0,f.n)(m.current,"uIntensity",2.2)}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g.f,{ref:l}),(0,b.jsx)(h.k,{ref:d,seed:2}),(0,b.jsx)("mesh",{position:[-7,1.4,-10],scale:.27,material:n,children:(0,b.jsx)("sphereGeometry",{args:[1,32,16]})}),(0,b.jsx)(f.g,{ref:m,position:[300*i.x,300*i.y,300*i.z],color:"#fff2d8",scale:150,rays:1.2,intensity:2.2})]})},"moonMaterial",0,k])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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