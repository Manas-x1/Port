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
  `,maxSize:12};a.s(["f",0,function({ref:a,count:c=5200}){return(0,b.jsx)(d.z,{ref:a,count:c,seed:7,fill:e,opts:f,order:-8})}])},69080,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(86306),f=a.i(11767),g=a.i(3740);a.s(["f",0,function({ref:a,position:h,rays:i=.5}){let j=(0,c.useRef)(null),k=(0,c.useMemo)(()=>{let a=new d.Zg({uniforms:{uTime:e.G.uTime,uColor:{value:new d.Es("#ff9a2a")},uHot:{value:new d.Es("#fff2c8")},uGran:{value:5},uIntensity:{value:1.6},uSpeed:{value:1}},vertexShader:`
        varying vec3 vN, vP, vW;
        void main(){
          vP = position; vN = normalize(mat3(modelMatrix) * normal);
          vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform vec3 uColor, uHot; uniform float uTime, uGran, uIntensity, uSpeed;
        varying vec3 vN, vP, vW;
        ${f.K}
        void main(){
          vec3 n = normalize(vN), sp = normalize(vP);
          float mu = max(dot(n, normalize(cameraPosition - vW)), 0.0);
          float t = uTime * 0.05 * uSpeed;
          float g = fbm(sp * uGran + vec3(t, t * 0.7, -t));
          float g2 = fbm3(sp * uGran * 3.1 - t * 2.0);
          float cells = g * 0.7 + g2 * 0.5;
          float limb = 0.4 + 0.6 * pow(mu, 0.6);
          vec3 col = mix(uColor * 0.5, uHot, smoothstep(0.35, 0.85, cells)) * limb;
          col += uColor * pow(1.0 - mu, 3.0) * 0.6;
          gl_FragColor = vec4(col * uIntensity, 1.0);
        }`}),b={surface:a,glow:null,group:null,set(c,d,e,f,g=1,h=7){b.group?.scale.setScalar(c),a.uniforms.uColor.value.copy(d),a.uniforms.uHot.value.copy(e),a.uniforms.uIntensity.value=f;let i=j.current;i&&(i.uniforms.uScale.value=c*h,i.uniforms.uIntensity.value=.5*f*g,i.uniforms.uColor.value.copy(d).lerp(e,.4))}};return b},[]);return(0,c.useImperativeHandle)(a,()=>k,[k]),(0,b.jsxs)("group",{position:h,children:[(0,b.jsx)("group",{ref:a=>{k.group=a},children:(0,b.jsx)("mesh",{material:k.surface,children:(0,b.jsx)("sphereGeometry",{args:[1,64,32]})})}),(0,b.jsx)(g.g,{ref:j,scale:7,rays:i,intensity:.8,color:"#ffcf8a"})]})}])},38655,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(81353),g=a.i(40097),h=a.i(3740),i=a.i(25979),j=a.i(69080),k=a.i(15138);let l=[3.6,1.2,25],m=(a,b)=>{let c=(0,f.p)(b);a.p=[c[0],.8*c[1],c[2]],a.size=.22+.55*b();let d=b();a.c=d<.6?[.25,.85,.72]:[1,.32,.26],a.s[2]=d<.6?0:1},n={decl:"uniform float uShell;",motion:`
    // a thin, clumpy shell: teal inside, red at the rim
    float rr = mix(9.0, 40.0, uShell) * (0.84 + 0.14 * aSeed.x * aSeed.x + aSeed.z * 0.2);
    p *= rr * (1.0 + 0.16 * vnoise(position * 2.5 + uTime * 0.04));
    alpha *= smoothstep(0.0, 0.2, uShell) * (1.0 - uShell * 0.4) * 0.2;
    size *= 1.0 + uShell * 0.8;
  `,uniforms:{uShell:{value:0}},maxSize:110},o=(0,g.l)([[0,"#ffb040"],[.4,"#ffa23a"],[.6,"#ee4416"],[.8,"#cc260c"],[.9,"#b8c8ff"]]),p=(0,g.l)([[0,"#fff4d2"],[.4,"#ffe9b0"],[.6,"#ff9446"],[.8,"#ff6a30"],[.9,"#ffffff"]]),q=new d.Es,r=new d.Es;a.s(["default",0,function({shot:a}){let d=(0,c.useRef)(null),s=(0,c.useRef)(null),t=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)([]);return(0,e.f)(a,(a,b)=>{let c=(0,f.h)(1,1.4,(0,f.C)(a,0,.4))+8*(0,f.C)(a,.4,.62)+7*(0,f.C)(a,.6,.8),e=(0,f.C)(a,.8,.9),i=(0,f.h)(c,.1,e),j=d.current;j&&(j.set(i,(0,g.x)(q,a,o),(0,g.x)(r,a,p),(0,f.h)(2.1,1.35,(0,f.C)(a,.4,.7))*(1-.6*e),(0,f.h)(1,.3,(0,f.C)(a,.4,.6))*(1-e),(0,f.h)(7,2.6,(0,f.C)(a,.4,.62))),j.surface.uniforms.uGran.value=(0,f.h)(5,2.4,(0,f.C)(a,.4,.7)),j.surface.uniforms.uSpeed.value=(0,f.h)(1,2.2,(0,f.C)(a,.4,.7)),j.group&&(j.group.visible=e<.999)),[3.2,5.6].forEach((a,c)=>{let d=w.current[c];if(!d)return;let e=.12*b/(c+1)+2.4*c+.9;d.position.set(Math.cos(e)*a,0,Math.sin(e)*a),d.visible=i<a-.2});let m=s.current;if(m){m.sun.set(-l[0],-l[1],-l[2]).normalize();let c=m.surface.uniforms;c.uOcean.value=0,c.uGreen.value=0,c.uIce.value=0,c.uCity.value=0,c.uDry.value=1,c.uMolten.value=.6*(0,f.C)(a,.42,.66)*(1-.8*(0,f.C)(a,.84,1)),c.uLight.value=1.4,m.clouds.uniforms.uClouds.value=0,(0,k.n)(m,0),m.group&&(m.group.rotation.y=.01*b)}(0,h.n)(t.current,"uShell",(0,f.C)(a,.78,1));let n=(0,f.C)(a,.86,.95);(0,h.n)(u.current,"uIntensity",3.2*n),(0,h.n)(u.current,"uScale",3+3*n),(0,h.n)(v.current,"uFade",(0,f.h)(.75,.3,(0,f.C)(a,.4,.65))+.5*(0,f.C)(a,.82,1))}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i.f,{ref:v}),(0,b.jsx)(j.f,{ref:d,rays:.3}),[.1,.16].map((a,c)=>(0,b.jsxs)("mesh",{ref:a=>{w.current[c]=a},scale:a,children:[(0,b.jsx)("sphereGeometry",{args:[1,16,12]}),(0,b.jsx)("meshBasicMaterial",{color:"#0c0503"})]},c)),(0,b.jsx)(k.k,{ref:s,position:l,scale:.5,seed:2}),(0,b.jsx)(h.z,{ref:t,count:15e3,seed:73,fill:m,opts:n}),(0,b.jsx)(h.g,{ref:u,color:"#d6e4ff",scale:3,intensity:0,rays:1})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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
      }`,transparent:!0,depthWrite:!1,depthTest:a.depthTest??!0,blending:a.blending??f.tq})})(k),[]);return(0,b.useImperativeHandle)(a,()=>n,[n]),(0,e.jsx)("points",{geometry:m,material:n,frustumCulled:!1,renderOrder:l})}],3740)},40097,a=>{var b=a.i(90072);a.s(["l",0,a=>a.map(([a,c])=>[a,new b.Es(c)]),"x",0,function(a,b,c){if(b<=c[0][0])return a.copy(c[0][1]);for(let d=1;d<c.length;d++)if(b<=c[d][0]){let e=(b-c[d-1][0])/(c[d][0]-c[d-1][0]);return a.lerpColors(c[d-1][1],c[d][1],e*e*(3-2*e))}return a.copy(c[c.length-1][1])}])}]);})()