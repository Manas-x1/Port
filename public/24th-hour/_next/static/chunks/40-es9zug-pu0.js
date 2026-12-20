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
        }`}),deep:a,shallow:b,light:c}},[]);return(0,c.useImperativeHandle)(a,()=>h,[h]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("mesh",{material:h.sky,frustumCulled:!1,renderOrder:-10,children:(0,b.jsx)("sphereGeometry",{args:[1,32,16]})}),(0,b.jsx)("mesh",{material:h.bed,"rotation-x":-Math.PI/2,"position-y":g,children:(0,b.jsx)("planeGeometry",{args:[400,400,96,96]})})]})}])},58171,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(19908),f=a.i(86306),g=a.i(81353),h=a.i(3740),i=a.i(24837);let j=(a,b)=>{let c,d;a.p=[(b()-.5)*60,-13+22*b(),(b()-.5)*60];let e=b();e<.55?(c=0,d=.03+.3*b(),a.size=.12+.14*b(),a.c=[.75,.8,.62]):e<.77?(c=1,d=.26+.2*b(),a.size=.15+.16*b(),a.c=[.25,.95,.5]):e<.85?(c=2,d=.32+.2*b(),a.size=.1+.22*b(),a.c=[.75,.95,1]):e<.95?(c=3,d=.5+.14*b(),a.size=.6+.6*b(),a.c=[.45,.85,.95]):(c=4,d=.64+.14*b(),a.size=1+.9*b(),a.c=[.95,.7,.85]),a.s[2]=c/4,a.s[1]=d},k={motion:`
    float cls = floor(aSeed.z * 4.0 + 0.5);
    float born = smoothstep(aSeed.y, aSeed.y + 0.05, uT);
    vec3 dr = vec3(vnoise(position * 0.2 + uTime * 0.12), vnoise(position.yzx * 0.2 - uTime * 0.1), vnoise(position.zxy * 0.2 + uTime * 0.09)) - 0.5;
    p += dr * (cls < 2.5 ? 3.0 : 1.6);
    if (cls > 1.5 && cls < 2.5) {
      // oxygen bubbles rise
      p.y = mod(p.y + uTime * (0.8 + aSeed.x) + 13.0, 22.0) - 13.0;
      p.x += sin(uTime * 2.0 + aSeed.w * 20.0) * 0.15;
    }
    p.xz = mod(p.xz - cameraPosition.xz + 30.0, 60.0) - 30.0 + cameraPosition.xz;
    float dist = length(p - cameraPosition);
    alpha *= born * smoothstep(30.0, 18.0, dist) * smoothstep(0.3, 1.6, dist) * (cls > 2.5 ? 0.8 : 0.6);
    size *= mix(0.3, 1.0, born) * (1.0 + 0.08 * sin(uTime * 1.5 + aSeed.w * 30.0));
  `,frag:`
    float cls = floor(vSeed.z * 4.0 + 0.5);
    if (cls < 1.5) {
      // prokaryote: a membrane and little else
      a = smoothstep(0.5, 0.42, d) * (0.3 + 0.7 * smoothstep(0.28, 0.45, d)) + smoothstep(0.2, 0.0, d) * 0.4;
    } else if (cls < 2.5) {
      a = smoothstep(0.5, 0.46, d) * smoothstep(0.34, 0.47, d) * 0.9 + smoothstep(0.1, 0.0, length(c - vec2(-0.15, -0.18))) * 0.8;
    } else if (cls < 3.5) {
      // eukaryote: membrane, nucleus, organelles
      float mem = smoothstep(0.5, 0.46, d) * smoothstep(0.38, 0.47, d);
      float nuc = smoothstep(0.16, 0.1, length(c - vec2(0.06, 0.04)));
      float org = smoothstep(0.05, 0.02, length(c - vec2(-0.2, 0.12))) + smoothstep(0.04, 0.02, length(c - vec2(0.1, -0.24))) + smoothstep(0.04, 0.02, length(c - vec2(-0.12, -0.2)));
      a = mem + smoothstep(0.47, 0.3, d) * 0.2 + nuc * 0.6 + org * 0.5;
      col = mix(col, vec3(1.0, 0.9, 0.6), nuc * 0.6);
    } else {
      // colony: several cells sharing walls
      float s = smoothstep(0.17, 0.14, d) * smoothstep(0.07, 0.15, d) + smoothstep(0.05, 0.0, d) * 0.5;
      for (int i = 0; i < 6; i++) {
        float an = float(i) * 1.0472 + vSeed.x * 6.0;
        float dd = length(c - vec2(cos(an), sin(an)) * 0.29);
        s += smoothstep(0.17, 0.14, dd) * smoothstep(0.07, 0.15, dd) + smoothstep(0.05, 0.0, dd) * 0.5;
      }
      a = s;
    }
    a = clamp(a, 0.0, 1.0);
  `,maxSize:160},l=new d.Es("#03130f"),m=new d.Es("#01101c"),n=new d.Es("#1f6a56"),o=new d.Es("#0d5d75"),p=new d.Es("#1789a2"),q=new d.Es("#d2e6b4"),r=new d.Es("#bfeee0");a.s(["default",0,function({shot:a}){let s=(0,c.useRef)(null),t=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useMemo)(()=>({value:new d.Es("#0a3a44")}),[]),w=(0,c.useMemo)(()=>{let a=Math.floor(190*f.Q.mult)+20,b=(0,g.E)(41),c=new d.CQ(1,1,1,10);c.translate(0,.5,0);let e=new d.Kx;e.index=c.index,e.setAttribute("position",c.getAttribute("position")),e.setAttribute("uv",c.getAttribute("uv"));let h=new Float32Array(4*a),i=new Float32Array(4*a);for(let c=0;c<a;c++){let a=(b()-.5)*84;i.set([a+7*Math.sign(a),-15.6,-8-70*b(),6.28*b()],4*c),h.set([.9+1.4*b(),3+4*b(),.6+.28*b(),b()],4*c)}return e.setAttribute("aAt",new d.VZ(i,4)),e.setAttribute("aInfo",new d.VZ(h,4)),e.instanceCount=a,{geo:e,mat:new d.Zg({uniforms:{uTime:f.G.uTime,uT:{value:0},uHaze:v},vertexShader:`
        uniform float uTime, uT; attribute vec4 aAt, aInfo; varying vec2 vUv; varying float vHue; varying vec3 vW;
        void main(){
          vUv = uv; vHue = aInfo.w;
          float g = smoothstep(aInfo.z, aInfo.z + 0.12, uT);
          vec3 p = position * vec3(aInfo.x, aInfo.y * g, 1.0);
          p.x += sin(uTime * 0.7 + aAt.w * 9.0 + p.y * 0.45) * 0.1 * p.y;
          float c = cos(aAt.w), s = sin(aAt.w);
          vW = aAt.xyz + vec3(p.x * c, p.y, p.x * s);
          gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
        }`,fragmentShader:`
        uniform vec3 uHaze; varying vec2 vUv; varying float vHue; varying vec3 vW;
        void main(){
          float w = sin(vUv.y * 3.14159) * (0.5 - vUv.y * 0.12);
          float x = abs(vUv.x - 0.5);
          if (x > w || vUv.y < 0.02) discard;
          // quilted ribs, like the Ediacaran rangeomorphs
          float rib = 0.55 + 0.45 * sin((vUv.y * 16.0 - x * 12.0) * 3.14159);
          vec3 col = mix(vec3(0.3, 0.1, 0.14), vec3(0.08, 0.2, 0.14), vHue) * rib * (0.35 + 0.65 * vUv.y);
          col *= smoothstep(0.0, 0.5, w - x) * 0.6 + 0.4;
          gl_FragColor = vec4(mix(col, uHaze, 1.0 - exp(-length(vW - cameraPosition) * 0.045)), 1.0);
        }`,side:d.Vs})}},[v]),x=(0,c.useMemo)(()=>{let a=Math.floor(70*f.Q.mult)+14,b=(0,g.E)(43),c=new d.Gu(1,18,10);c.scale(1,.26,.5);let e=new d.Kx;e.index=c.index,e.setAttribute("position",c.getAttribute("position")),e.setAttribute("normal",c.getAttribute("normal"));let h=new Float32Array(4*a),i=new Float32Array(4*a);for(let c=0;c<a;c++)h.set([(b()-.5)*50,-12+12*b(),-14-50*b(),3+9*b()],4*c),i.set([b(),(.12+.22*b())*(.5>b()?-1:1),.35+1.1*Math.pow(b(),2),b()],4*c);return e.setAttribute("aOrb",new d.VZ(h,4)),e.setAttribute("aInfo",new d.VZ(i,4)),e.instanceCount=a,{geo:e,mat:new d.Zg({uniforms:{uTime:f.G.uTime,uT:{value:0},uHaze:v},vertexShader:`
        uniform float uTime, uT; attribute vec4 aOrb, aInfo; varying vec3 vObj, vN, vW; varying float vHue;
        void main(){
          vHue = aInfo.w; vObj = position;
          float ang = uTime * aInfo.y + aInfo.x * 6.283;
          vec3 centre = aOrb.xyz + vec3(cos(ang), 0.0, sin(ang)) * aOrb.w;
          centre.y += sin(uTime * 0.6 + aInfo.x * 20.0) * 0.5;
          vec3 fwd = vec3(-sin(ang), 0.0, cos(ang)) * sign(aInfo.y);
          vec3 right = vec3(fwd.z, 0.0, -fwd.x);
          vec3 q = position;
          // the body undulates, most strongly at the tail
          q.y += sin(q.x * 3.0 - uTime * 5.0 + aInfo.x * 10.0) * 0.12 * (1.0 - q.x);
          float g = aInfo.z * smoothstep(0.8 + aInfo.x * 0.1, 0.9 + aInfo.x * 0.1, uT);
          vW = centre + (fwd * q.x + vec3(0.0, 1.0, 0.0) * q.y + right * q.z) * g;
          vN = normalize(fwd * normal.x + vec3(0.0, 1.0, 0.0) * normal.y * 3.0 + right * normal.z * 2.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
        }`,fragmentShader:`
        uniform vec3 uHaze; varying vec3 vObj, vN, vW; varying float vHue;
        void main(){
          float seg = 0.6 + 0.4 * smoothstep(-0.3, 0.3, sin(vObj.x * 24.0));
          vec3 col = mix(vec3(0.36, 0.09, 0.03), vec3(0.04, 0.2, 0.22), vHue) * seg;
          col *= 0.3 + 0.7 * max(normalize(vN).y * 0.5 + 0.5, 0.0);
          gl_FragColor = vec4(mix(col, uHaze, 1.0 - exp(-length(vW - cameraPosition) * 0.045)), 1.0);
        }`})}},[v]);return(0,e.f)(a,a=>{let b=s.current;if(b){let c=(0,g.C)(a,.3,.55);b.deep.lerpColors(l,m,c),b.shallow.lerpColors(n,o,c).lerp(p,(0,g.C)(a,.75,1)),b.light.lerpColors(q,r,c),b.sky.uniforms.uDepth.value=(0,g.h)(.6,0,(0,g.C)(a,0,.5)),b.sky.uniforms.uRays.value=(0,g.h)(.3,1.1,(0,g.C)(a,.1,.8)),v.value.copy(b.deep).lerp(b.shallow,.22)}(0,h.n)(t.current,"uFade",.6),(0,h.n)(u.current,"uT",a),w.mat.uniforms.uT.value=a,x.mat.uniforms.uT.value=a}),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(i.d,{ref:s}),(0,b.jsx)(i.b,{ref:t,count:1800}),(0,b.jsx)(h.z,{ref:u,count:5200,seed:29,fill:j,opts:k}),(0,b.jsx)("mesh",{geometry:w.geo,material:w.mat,frustumCulled:!1}),(0,b.jsx)("mesh",{geometry:x.geo,material:x.mat,frustumCulled:!1})]})}])},19908,11767,3740,a=>{var b=a.i(71645),c=a.i(98903),d=a.i(86306);a.s(["f",0,function(a,b){(0,c.f)(c=>{d.T.shot===a&&b(d.T.shotT,d.T.time,d.T.dt,c)})}],19908);var e=a.i(43476),f=a.i(90072),g=a.i(81353);let h=`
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