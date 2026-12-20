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
        }`})}}},[]);return(0,e.useImperativeHandle)(a,()=>k,[k]),(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("mesh",{geometry:j,material:k.land}),(0,d.jsx)("mesh",{material:k.water,"rotation-x":-Math.PI/2,children:(0,d.jsx)("planeGeometry",{args:[1400,1400]})})]})}],33376)},88679,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(52260),f=a.i(19908),g=a.i(86306),h=a.i(81353),i=a.i(70053),j=a.i(40097),k=a.i(3740),l=a.i(33376);let m=[[2,-52,.3,1],[-10,-61,.55,.85],[10,-46,.15,.45]],n=(0,j.l)([[0,"#8a7f6c"],[.22,"#97a492"],[.8,"#a3b5a4"],[.93,"#e8d6b0"],[1,"#fff1d6"]]),o=(0,j.l)([[0,"#5f6c78"],[.25,"#44789a"],[.85,"#4b7fa4"],[1,"#c9a070"]]),p=(0,j.l)([[0,"#ffd9b0"],[.3,"#ffe6b8"],[.85,"#ffe6b8"],[1,"#fff6e0"]]),q=(0,j.l)([[0,"#5a5650"],[.3,"#4a5a5e"],[1,"#5a5a56"]]);a.s(["default",0,function({shot:a}){let r=(0,c.useMemo)(l.$,[]),s=(0,c.useRef)(null),t=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useRef)([]),w=(0,c.useMemo)(()=>{let a,b,c,f,j=Math.floor(2600*g.Q.mult),k=(0,h.E)(51),m=(a=new d.o1(.07,.17,5,6).translate(0,2.5,0),b=new d.e0(1.35,1.2,7).translate(0,4.9,0),c=new d.e0(1,1.1,7).translate(0,5.7,0),f=new d.e0(.6,1,7).translate(0,6.4,0),(0,e.f)([a,b,c,f])),n=(0,l.R)(r,"#1c2b17",!0),o=new d.YJ(m,n,j),p=new Float32Array(j),q=new d.nd,s=new d.as,t=new d.cE,u=new d.cE,v=new d.cE(0,1,0),w=0,x=0;for(;w<j&&x++<40*j;){let a=(k()-.5)*340,b=(k()-.5)*340,c=(0,i.B)(a,b);if(c<.9||c>17||.4>(0,h.c)(.03*a+5,.03*b,3)||26>Math.hypot(a,b+50)||16>Math.hypot(a+14,b+36))continue;u.set(a,c-.15,b),s.setFromAxisAngle(v,6.28*k());let d=.7+1.2*k();t.set(d,d*(.85+.45*k()),d),o.setMatrixAt(w,q.compose(u,s,t)),p[w]=(0,h.g)(.05+c/17*.45+.3*k()),w++}return o.count=w,m.setAttribute("aDelay",new d.VZ(p,1)),o.instanceMatrix.needsUpdate=!0,o.frustumCulled=!1,{mesh:o,mat:n}},[r]),x=(0,c.useMemo)(()=>({geo:function(){let a=new d.$7([[-9,2,0],[-6,3,0],[-3.2,3.9,0],[0,4.3,0],[2.6,4.5,0],[4.2,5.6,0],[5.6,7.6,0],[6.8,9.6,0],[7.8,10.3,0],[8.6,10.1,0]].map(a=>new d.cE(a[0],a[1],a[2]))),b=a=>Math.max(.05,.1+.3*Math.sin(Math.PI*Math.min(1,1.08*a))+1.45*Math.exp(-Math.pow((a-.42)/.16,2))+.13*Math.exp(-Math.pow((a-.95)/.04,2)))*(a>.985?.55:1),c=a.computeFrenetFrames(48,!1),f=[],g=[],h=new d.cE;for(let d=0;d<=48;d++){a.getPointAt(d/48,h);let e=b(d/48),g=c.normals[d],i=c.binormals[d];for(let a=0;a<10;a++){let b=a/10*Math.PI*2,c=Math.cos(b)*e,d=Math.sin(b)*e*.82;f.push(h.x+g.x*c+i.x*d,h.y+g.y*c+i.y*d,h.z+g.z*c+i.z*d)}}for(let a=0;a<48;a++)for(let b=0;b<10;b++){let c=10*a+b,d=10*a+(b+1)%10,e=c+10,f=d+10;g.push(c,e,d,d,e,f)}let i=new d.ld;i.setAttribute("position",new d.ki(f,3)),i.setIndex(g),i.computeVertexNormals();let j=[[-2.7,.85],[-2.7,-.85],[2.1,.8],[2.1,-.8]].map(([a,b])=>{let c=new d.o1(.44,.34,4.3,7).translate(a,2.1,b);return c.deleteAttribute("uv"),c}),k=(0,e.f)([i,...j]);return k.computeVertexNormals(),k}(),mat:(0,l.R)(r,"#2b3026")}),[r]);return(0,f.f)(a,(a,b)=>{(0,j.x)(r.uFog.value,a,n),(0,j.x)(r.uSunCol.value,a,p),(0,j.x)(r.uAmb.value,a,q),r.uFogD.value=(0,h.h)(.014,.011,(0,h.C)(a,0,.3))+.02*(0,h.C)(a,.93,1),r.uSun.value.set(.42,.3,-.82).normalize(),t.current&&(0,j.x)(t.current.uniforms.uTop.value,a,o),(0,k.n)(s.current?.land,"uGreen",(0,h.C)(a,.1,.52)),w.mat.uniforms.uGrow.value=(0,h.C)(a,.2,.6),x.mat.uniforms.uFade.value=(0,h.C)(a,.46,.58),m.forEach((c,d)=>{let e=v.current[d];if(!e)return;let f=c[0]+(a-.6)*9*Math.cos(c[2]),g=c[1]-(a-.6)*9*Math.sin(c[2]);e.position.set(f,(0,i.B)(f,g)-.25+.05*Math.sin(1.1*b+2*d)*c[3],g)});let c=(0,h.C)(a,.8,1);(0,k.n)(u.current,"uIntensity",c*c*9),(0,k.n)(u.current,"uScale",16+90*c),u.current&&(u.current.uniforms.uRays.value=.6+c)}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(l.P,{ref:t,u:r}),(0,b.jsx)(l.f,{ref:s,u:r}),(0,b.jsx)("primitive",{object:w.mesh}),m.map((a,c)=>(0,b.jsx)("mesh",{ref:a=>{v.current[c]=a},geometry:x.geo,material:x.mat,"rotation-y":a[2],scale:a[3]},c)),(0,b.jsx)(k.g,{ref:u,position:[26,66,-200],color:"#fff0d0",scale:16,intensity:0,rays:.6})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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