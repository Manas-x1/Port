(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,52260,33376,a=>{var b=a.i(90072);function c(a){let c,d,e,f=-1,g=0;for(let b=0;b<a.length;++b){let h=a[b];if(void 0===c&&(c=h.array.constructor),c!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(void 0===d&&(d=h.itemSize),d!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(void 0===e&&(e=h.normalized),e!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(-1===f&&(f=h.gpuType),f!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;g+=h.count*d}let h=new c(g),i=new b.f5(h,d,e),j=0;for(let b=0;b<a.length;++b){let c=a[b];if(c.isInterleavedBufferAttribute){let a=j/d;for(let b=0,e=c.count;b<e;b++)for(let e=0;e<d;e++){let d=c.getComponent(b,e);i.setComponent(b+a,e,d)}}else h.set(c.array,j);j+=c.count*d}return void 0!==f&&(i.gpuType=f),i}a.s(["f",0,function(a,d=!1){let e=null!==a[0].index,f=new Set(Object.keys(a[0].attributes)),g=new Set(Object.keys(a[0].morphAttributes)),h={},i={},j=a[0].morphTargetsRelative,k=new b.ld;k.morphTargetsRelative=j;let l=0;for(let b=0;b<a.length;++b){let c=a[b],m=0,n=0;if(e!==(null!==c.index))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let a in c.attributes){if(!f.has(a))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have compatible attributes; make sure "'+a+'" attribute exists among all geometries, or in none of them.'),null;void 0===h[a]&&(h[a]=[]),h[a].push(c.attributes[a]),m++}if(m!==f.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of attributes."),null;if(j!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in c.morphAttributes){if(!g.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[d].length!==a[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;void 0===i[d]&&(i[d]=[]),i[d].push(c.morphAttributes[d]),n++}if(n!==g.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". Make sure all geometries have the same number of morph attributes."),null;if(d){let a;if(e)a=c.index.count;else{if(void 0===c.attributes.position)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+b+". The geometry must have either an index or a position attribute"),null;a=c.attributes.position.count}k.addGroup(l,a,b),l+=a}}if(e){let b=0,c=[];for(let d=0;d<a.length;++d){let e=a[d].index;for(let a=0;a<e.count;++a)c.push(e.getX(a)+b);b+=a[d].attributes.position.count}k.setIndex(c)}for(let a in h){let b=c(h[a]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;k.setAttribute(a,b)}for(let a in i){let b=i[a][0].length;if(0!==b){k.morphAttributes=k.morphAttributes||{},k.morphAttributes[a]=[];for(let d=0;d<b;++d){let b=[];for(let c=0;c<i[a].length;++c)b.push(i[a][c][d]);let e=c(b);if(!e)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;k.morphAttributes[a].push(e)}}}return k}],52260);var d=a.i(43476),e=a.i(71645),f=a.i(86306),g=a.i(70053),h=a.i(11767);let i=`
uniform vec3 uSun, uSunCol, uFog, uAmb; uniform float uFogD, uTime;
vec3 landLight(vec3 albedo, vec3 n){ return albedo * (uAmb + uSunCol * max(dot(n, uSun), 0.0)); }
vec3 landFog(vec3 col, vec3 w){ return mix(col, uFog, 1.0 - exp(-length(w - cameraPosition) * uFogD)); }
`;a.s(["$",0,function(){return{uSun:{value:new b.cE(.4,.35,-.8).normalize()},uSunCol:{value:new b.Es("#ffe2b0")},uFog:{value:new b.Es("#b9c4b4")},uFogD:{value:.012},uAmb:{value:new b.Es("#4a5a60")},uTime:f.G.uTime}},"P",0,function({ref:a,u:c}){let f=(0,e.useMemo)(()=>new b.Zg({uniforms:{...c,uTop:{value:new b.Es("#4f7f9a")},uStars:{value:0},uSunSize:{value:1}},vertexShader:h.u,fragmentShader:`
          ${i}
          uniform vec3 uTop; uniform float uStars, uSunSize; varying vec3 vDir;
          ${h.K}
          void main(){
            vec3 d = normalize(vDir);
            vec3 col = mix(uFog, uTop, pow(max(d.y, 0.0), 0.5));
            float s = max(dot(d, uSun), 0.0);
            col += uSunCol * (pow(s, 900.0 / uSunSize) * 5.0 + pow(s, 28.0) * 0.3 + pow(s, 4.0) * 0.1);
            vec3 q = d * 130.0; float hs = hash31(floor(q));
            col += vec3(smoothstep(0.99, 1.0, hs) * smoothstep(0.35, 0.0, length(fract(q) - 0.5))) * uStars * smoothstep(0.02, 0.3, d.y) * 1.6;
            gl_FragColor = vec4(col, 1.0);
          }`,side:b.tw,depthWrite:!1}),[]);return(0,e.useImperativeHandle)(a,()=>f,[f]),(0,d.jsx)("mesh",{material:f,frustumCulled:!1,renderOrder:-10,children:(0,d.jsx)("sphereGeometry",{args:[1,32,16]})})},"R",0,function(a,c,d=!1){return new b.Zg({uniforms:{...a,uColor:{value:new b.Es(c)},uGrow:{value:1},uFade:{value:1}},vertexShader:`
      uniform float uGrow, uTime;
      ${d?"attribute float aDelay;":""}
      varying vec3 vW, vN; varying float vShade;
      void main(){
        vec3 p = position; vShade = 0.75 + 0.25 * clamp(position.y, 0.0, 1.0);
        #ifdef USE_INSTANCING
          float g = smoothstep(aDelay, aDelay + 0.18, uGrow);
          p *= g;
          p.x += sin(uTime * 0.7 + aDelay * 40.0) * 0.03 * p.y;
          vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
          vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        #else
          vec4 w = modelMatrix * vec4(p, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
        #endif
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      ${i}
      uniform vec3 uColor; uniform float uFade; varying vec3 vW, vN; varying float vShade;
      void main(){
        vec3 col = landLight(uColor * vShade, normalize(vN));
        gl_FragColor = vec4(mix(uFog, landFog(col, vW), uFade), 1.0);
      }`})},"f",0,function({ref:a,u:c}){let{geo:j,h:k}=(0,e.useMemo)(()=>{let a="high"===f.Q.tier?180:110,d=new b.CQ(460,460,a,a);d.rotateX(-Math.PI/2);let e=d.getAttribute("position");for(let a=0;a<e.count;a++)e.setY(a,(0,g.B)(e.getX(a),e.getZ(a)));return d.computeVertexNormals(),{geo:d,h:{land:new b.Zg({uniforms:{...c,uGreen:{value:0},uRock:{value:new b.Es("#5a4f45")},uGrassA:{value:new b.Es("#1f3a16")},uGrassB:{value:new b.Es("#4a6a28")}},vertexShader:`
        varying vec3 vW, vN;
        void main(){ vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        ${i}
        uniform vec3 uRock, uGrassA, uGrassB; uniform float uGreen;
        varying vec3 vW, vN;
        ${h.K}
        void main(){
          vec3 n = normalize(vN);
          float det = fbm3(vW * 0.09), det2 = fbm3(vW * 0.8);
          float slope = 1.0 - n.y;
          vec3 rock = uRock * (0.55 + 0.9 * det2);
          vec3 shore = uRock * 1.5 + 0.05;
          vec3 col = mix(shore, rock, smoothstep(0.2, 2.0, vW.y));
          // vegetation spreads from the wet lowlands up into the hills
          float spread = det * 0.75 + clamp(vW.y / 30.0, 0.0, 1.0) * 0.55;
          float g = (1.0 - smoothstep(uGreen * 1.45 - 0.25, uGreen * 1.45, spread)) * smoothstep(0.45, 0.2, slope * 2.0) * smoothstep(0.15, 1.2, vW.y);
          col = mix(col, mix(uGrassA, uGrassB, det2), g);
          col = landLight(col, n);
          gl_FragColor = vec4(landFog(col, vW), 1.0);
        }`}),water:new b.Zg({uniforms:{...c,uWater:{value:new b.Es("#12333a")}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
        ${i}
        uniform vec3 uWater; varying vec3 vW;
        ${h.K}
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float t = uTime * 0.2;
          float r1 = fbm3(vec3(vW.xz * 0.22 + t, t * 0.6)), r2 = fbm3(vec3(vW.zx * 0.22 - t, t * 0.5 + 3.0));
          vec3 n = normalize(vec3((r1 - 0.5) * 0.35, 1.0, (r2 - 0.5) * 0.35));
          float fr = pow(1.0 - max(dot(V, n), 0.0), 4.0);
          vec3 col = mix(uWater * (uAmb * 2.0 + uSunCol * 0.4), uFog, fr * 0.85);
          col += uSunCol * pow(max(dot(reflect(-V, n), uSun), 0.0), 180.0) * 2.5;
          gl_FragColor = vec4(landFog(col, vW), 1.0);
        }`})}}},[]);return(0,e.useImperativeHandle)(a,()=>k,[k]),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("mesh",{geometry:j,material:k.land}),(0,d.jsx)("mesh",{material:k.water,"rotation-x":-Math.PI/2,children:(0,d.jsx)("planeGeometry",{args:[1400,1400]})})]})}],33376)},31246,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(52260),f=a.i(19908),g=a.i(81353),h=a.i(70053),i=a.i(40097),j=a.i(3740),k=a.i(33376);let l=[3,(0,h.B)(3,-47)+.05,-47],m=(()=>{let a=(0,g.E)(61),b=[[l[0],l[2]]],c=0;for(;b.length<48&&c++<4e3;){let c=30+3.4*b.length,d=l[0]+(a()-.5)*2*c,e=l[2]+(a()-.5)*2*c;Math.abs(d)>170||e>30||e<-180||1.2>(0,h.B)(d,e)||b.some(a=>14>Math.hypot(a[0]-d,a[1]-e))||b.push([d,e])}return b})(),n=(a,b)=>{let c=Math.floor(Math.pow(b(),1.5)*m.length),d=m[c],e=.4+.42*Math.pow(c/m.length,.7),f=Math.min(.975,e+Math.pow(b(),1.4)*(.98-e)),i=(1.2+(1-c/m.length)*7)*(.25+(f-e)*2.2),j=d[0]+(0,g.J)(b)*i,k=d[1]+(0,g.J)(b)*i;f>.6&&(j=.9*Math.round(j/.9),k=.9*Math.round(k/.9)),a.p=[j,Math.max((0,h.B)(j,k),0)+.18,k],a.s[1]=f,a.size=.14+.14*b()},o={motion:`
    float born = smoothstep(aSeed.y, aSeed.y + 0.015, uT);
    float electric = smoothstep(0.69, 0.77, uT);
    float flicker = 0.6 + 0.4 * sin(uTime * (6.0 + aSeed.x * 8.0) + aSeed.w * 30.0);
    col = mix(vec3(1.0, 0.5, 0.15), mix(vec3(1.0, 0.8, 0.5), vec3(0.8, 0.9, 1.0), aSeed.x), electric);
    alpha *= born * mix(flicker, 1.0, electric);
    // seen from far above, a light must still cover a pixel
    size *= 1.0 + smoothstep(40.0, 300.0, length(p - cameraPosition)) * 5.0;
  `,maxSize:26},p=(a,b)=>{a.p=[l[0],l[1],l[2]],a.size=.12+.2*b()},q={motion:`
    float life = fract(uTime * (0.6 + aSeed.x * 0.7) + aSeed.y);
    p += vec3((aSeed.z - 0.5) * 0.55 * (1.0 - life), life * (0.9 + aSeed.x), (aSeed.w - 0.5) * 0.55 * (1.0 - life));
    p.x += sin(uTime * 3.0 + aSeed.y * 20.0) * 0.08 * life;
    col = mix(vec3(1.0, 0.8, 0.35), vec3(0.9, 0.14, 0.02), life);
    alpha *= (1.0 - life) * 0.9;
    size *= 1.0 - life * 0.6;
  `,maxSize:60},r=[0,1.7,2.9,5.2,6.4],s=[[-1.7,.6,1.1],[1.5,1.2,-1.2],[.4,-1.9,.1]],t=(0,i.l)([[0,"#3a332c"],[.08,"#c9b490"],[.24,"#d8b98a"],[.32,"#c9774a"],[.38,"#3a2b3c"],[.44,"#070a11"],[1,"#04060b"]]),u=(0,i.l)([[0,"#1a1613"],[.08,"#5f8db3"],[.25,"#57799e"],[.33,"#2a2f55"],[.42,"#02040a"],[1,"#010206"]]),v=(0,i.l)([[0,"#6a4a34"],[.08,"#ffe0aa"],[.25,"#ffcf8a"],[.33,"#ff8a40"],[.4,"#30364a"],[1,"#1c2232"]]),w=(0,i.l)([[0,"#2a2622"],[.08,"#59606a"],[.28,"#5a5560"],[.4,"#0d111b"],[1,"#080b12"]]);a.s(["default",0,function({shot:a}){let x=(0,c.useMemo)(k.$,[]),y=(0,c.useRef)(null),z=(0,c.useRef)(null),A=(0,c.useRef)(null),B=(0,c.useRef)(null),C=(0,c.useRef)(null),D=(0,c.useRef)(null),E=(0,c.useRef)(null),F=(0,c.useMemo)(()=>{let a,b,c,f,g,h;return{geo:(a=new d.aQ(.15,.45,3,8).rotateZ(-.08).translate(0,1.2,0),b=new d.Gu(.115,10,8).translate(.03,1.7,0),c=new d.aQ(.065,.7,2,6).rotateZ(.16).translate(.07,.48,.09),f=new d.aQ(.065,.7,2,6).rotateZ(-.16).translate(-.07,.48,-.09),g=new d.aQ(.05,.5,2,6).rotateZ(-.2).translate(.1,1.15,.22),h=new d.aQ(.05,.5,2,6).rotateZ(.2).translate(-.06,1.15,-.22),(0,e.f)([a,b,c,f,g,h])),walk:(0,k.R)(x,"#17120d"),sit:(0,k.R)(x,"#17120d")}},[x]),G=(0,c.useMemo)(()=>{let a=[];m.forEach((b,c)=>{m.map((a,c)=>[Math.hypot(b[0]-a[0],b[1]-a[1]),c]).filter(a=>a[1]!==c).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,d])=>{if(d<c&&m[d]){let c=m[d];for(let d=0;d<16;d++)for(let e of[d/16,(d+1)/16]){let d=(0,g.h)(b[0],c[0],e),f=(0,g.h)(b[1],c[1],e);a.push(d,Math.max((0,h.B)(d,f),0)+.3,f)}}})});let b=new d.ld;return b.setAttribute("position",new d.ki(a,3)),{geo:b,mat:new d.NQ({color:"#ffb46a",transparent:!0,opacity:0,blending:d.tq,depthWrite:!1})}},[]);return(0,f.f)(a,(a,b)=>{(0,i.x)(x.uFog.value,a,t),(0,i.x)(x.uSunCol.value,a,v),(0,i.x)(x.uAmb.value,a,w),x.uFogD.value=(0,g.h)(.03,.011,(0,g.C)(a,0,.1)),x.uSun.value.set(.42,(0,g.h)(.3,-.12,(0,g.C)(a,.2,.4)),-.82).normalize(),z.current&&((0,i.x)(z.current.uniforms.uTop.value,a,u),z.current.uniforms.uStars.value=(0,g.C)(a,.34,.46),z.current.uniforms.uSunSize.value=1+3*(0,g.C)(a,.2,.36));let c=y.current?.land;c&&(c.uniforms.uGreen.value=(0,g.h)(.1,.62,(0,g.C)(a,.02,.12)),c.uniforms.uGrassA.value.set("#5a5224"),c.uniforms.uGrassB.value.set("#8a7a36"));let d=(0,g.$)(a,.1,.34,.04);F.walk.uniforms.uFade.value=d,D.current&&(D.current.visible=d>.01,D.current.position.x=-16+60*a,D.current.children.forEach((b,c)=>{let d=D.current.position.x+r[c];b.position.y=(0,h.B)(d,-45)+.06*Math.abs(Math.sin(240*a+c)),b.rotation.z=.04*Math.sin(240*a+c)}));let e=(0,g.C)(a,.315,.36);F.sit.uniforms.uFade.value=e,E.current&&(E.current.visible=e>.01),(0,j.n)(B.current,"uFade",e),(0,j.n)(C.current,"uIntensity",e*(.9+.25*Math.sin(9*b)*Math.sin(5.3*b))),(0,j.n)(A.current,"uT",a),G.mat.opacity=.5*(0,g.C)(a,.7,.84)}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(k.P,{ref:z,u:x}),(0,b.jsx)(k.f,{ref:y,u:x}),(0,b.jsx)("group",{ref:D,children:r.map((a,c)=>(0,b.jsx)("mesh",{geometry:F.geo,material:F.walk,position:[a,0,-45+c%2*.8],"rotation-y":0,scale:1.4-c%3*.12},c))}),(0,b.jsx)("group",{ref:E,children:s.map((a,c)=>(0,b.jsx)("mesh",{geometry:F.geo,material:F.sit,position:[l[0]+a[0],(0,h.B)(l[0]+a[0],l[2]+a[1]),l[2]+a[1]],"rotation-y":Math.atan2(-a[1],a[0])+Math.PI,scale:1.4},c))}),(0,b.jsx)(j.z,{ref:B,count:420,seed:63,fill:p,opts:q}),(0,b.jsx)(j.g,{ref:C,position:[l[0],l[1]+.5,l[2]],color:"#ff8a30",scale:7,intensity:0}),(0,b.jsx)(j.z,{ref:A,count:17e3,seed:67,fill:n,opts:o}),(0,b.jsx)("lineSegments",{geometry:G.geo,material:G.mat,frustumCulled:!1})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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