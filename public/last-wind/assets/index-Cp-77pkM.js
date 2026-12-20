(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,I=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function St(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ct(){let e=St(`canvas`);return e.style.display=`block`,e}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function en(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function tn(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nn(...e){let t=e.join(` `);t in wt||(wt[t]=!0,en(...e))}function rn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var an={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function fn(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yn={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:fn,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:en(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:en(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new R,Sn=new bn,Cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return nn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return nn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new Cn,Tn=new Cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new Cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:I},outputColorSpaceConfig:{drawingBufferColorSpace:I}},[I]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:I}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=St(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=St(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return en(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(en(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new R,ur=class r extends on{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=dn(),this.name=``,this.source=new or(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){en(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1;var dr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fr=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new R,vr=new gr,yr=new R(0,0,0),br=new R(1,1,1),xr=new R,Sr=new R,Cr=new R,wr=new gr,Tr=new bn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:en(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new R,ri=new bn,ii=new gr,ai=new R,oi=new R,si=new R,ci=new bn,li=new R(1,0,0),ui=new R(0,1,0),di=new R(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new Er,r=new bn,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gr},normalMatrix:{value:new Cn}}),this.matrix=new gr,this.matrixWorld=new gr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(tn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):tn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};gi.DEFAULT_UP=new R(0,1,0),gi.DEFAULT_MATRIX_AUTO_UPDATE=!0,gi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=I){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=pn(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=I){function n(t){t!==void 0&&parseFloat(t)<1&&en(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:en(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);en(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=I){let n=bi[e.toLowerCase()];return n===void 0?en(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=I){return er.workingToColorSpace(wi.copy(this),e),Math.round(fn(wi.r*255,0,255))*65536+Math.round(fn(wi.g*255,0,255))*256+Math.round(fn(wi.b*255,0,255))}getHexString(e=I){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=I){er.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si);let n=mn(xi.h,Si.h,t),r=mn(xi.s,Si.s,t),i=mn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new z;z.NAMES=bi;var Ti=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new z(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ei=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=new R,ta=new R,na=new R,ra=new R,ia=new R,aa=new R,oa=new R,sa=new R,ca=new R,la=new R,ua=new dr,da=new dr,fa=new dr,pa=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ea.subVectors(e,t),r.cross(ea);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ea.subVectors(r,t),ta.subVectors(n,t),na.subVectors(e,t);let a=ea.dot(ea),o=ea.dot(ta),s=ea.dot(na),c=ta.dot(ta),l=ta.dot(na),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ra)!==null&&ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ra)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ra.x),s.addScaledVector(a,ra.y),s.addScaledVector(o,ra.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ua,i.x),a.addScaledVector(da,i.y),a.addScaledVector(fa,i.z),a}static isFrontFacing(e,t,n,r){return ea.subVectors(n,t),ta.subVectors(e,t),ea.cross(ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ea.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),ea.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ia.subVectors(r,n),aa.subVectors(i,n),sa.subVectors(e,n);let s=ia.dot(sa),c=aa.dot(sa);if(s<=0&&c<=0)return t.copy(n);ca.subVectors(e,r);let l=ia.dot(ca),u=aa.dot(ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ia,a);la.subVectors(e,i);let f=ia.dot(la),p=aa.dot(la);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(aa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ia,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ma=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ga.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ga.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ga.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ga):ga.fromBufferAttribute(r,t),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),Ta.subVectors(this.max,wa),va.subVectors(e.a,wa),ya.subVectors(e.b,wa),ba.subVectors(e.c,wa),xa.subVectors(ya,va),Sa.subVectors(ba,ya),Ca.subVectors(va,ba);let t=[0,-xa.z,xa.y,0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,xa.z,0,-xa.x,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,-xa.y,xa.x,0,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0];return!to(t,va,ya,ba,Ta)||(t=[1,0,0,0,1,0,0,0,1],!to(t,va,ya,ba,Ta))?!1:(Ea.crossVectors(xa,Sa),t=[Ea.x,Ea.y,Ea.z],to(t,va,ya,ba,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ha=[new R,new R,new R,new R,new R,new R,new R,new R],ga=new R,_a=new ma,va=new R,ya=new R,ba=new R,xa=new R,Sa=new R,Ca=new R,wa=new R,Ta=new R,Ea=new R,eo=new R;function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eo.fromArray(e,a);let o=i.x*Math.abs(eo.x)+i.y*Math.abs(eo.y)+i.z*Math.abs(eo.z),s=t.dot(eo),c=n.dot(eo),l=r.dot(eo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new R,ro=new L,io=0,ao=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new ma,uo=new R,fo=new R,po=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new gr,go=new gi,_o=new R,vo=new ma,yo=new ma,bo=new R,xo=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(bt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&en(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bo),bo.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(vo.min,yo.min),vo.expandByPoint(bo),bo.addVectors(vo.max,yo.max),vo.expandByPoint(bo)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return en(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new R,Co=new R,wo=new Cn,To=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){en(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new R,ns=new R,rs=new R,is=new R,as=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new gr,cs=new as,ls=new po,us=new R,ds=new R,fs=new R,ps=new R,ms=new R,hs=new R,gs=new R,_s=new R,vs=class extends gi{constructor(e=new xo,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ms.fromBufferAttribute(s,e),a?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(t),r))}t.add(hs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ys(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}function bs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ds),e.getVertexPosition(c,fs),e.getVertexPosition(l,ps);let u=ys(e,t,n,r,ds,fs,ps,gs);if(u){let e=new R;pa.getBarycoord(gs,ds,fs,ps,e),i&&(u.uv=pa.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=pa.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=pa.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};pa.getNormal(ds,fs,ps,t.normal),u.face=t,u.barycoord=e}return u}var xs=class extends ur{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ss=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new gr,ws=new gr,Ts=[],Es=new ma,ec=new gr,tc=new vs,nc=new po,rc=class extends vs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ec)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ma),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Es.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Es)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),nc.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(nc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tc.geometry=this.geometry,tc.material=this.material,tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(n),e.ray.intersectsSphere(nc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cs),ws.multiplyMatrices(n,Cs),tc.matrixWorld=ws,tc.raycast(e,Ts);for(let e=0,n=Ts.length;e<n;e++){let n=Ts[e];n.instanceId=i,n.object=this,t.push(n)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new po,ac=new L(.5,.5),oc=new R,sc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new gr,lc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new gr,fc=new as,pc=new po,mc=new R,hc=class extends gi{constructor(e=new xo,t=new uc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mc.fromBufferAttribute(l,n),gc(mc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mc.fromBufferAttribute(l,a),gc(mc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=fc.distanceSqToPoint(e);if(s<n){let n=new R;fc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _c=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends ur{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends vc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new co(u,3)),this.setAttribute(`normal`,new co(d,3)),this.setAttribute(`uv`,new co(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function wc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Tc(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=al(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return el(a,o,n,s,c,l,0),o}function Tc(e,t,n,r,i){let a;if(i===nu(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=El(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=El(i/r|0,e[i],e[i+1],a);return a&&vl(a,a.next)&&(eu(a),a=a.next),a}function Ec(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vl(n,n.next)||_l(n.prev,n,n.next)===0)){if(eu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function el(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ul(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?nl(e,r,i,a):tl(e))t.push(c.i,e.i,l.i),eu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=rl(Ec(e),t),el(e,t,n,r,i,a,2)):o===2&&il(e,t,n,r,i,a):el(Ec(e),t,n,r,i,a,1);break}}}function tl(e){let t=e.prev,n=e,r=e.next;if(_l(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&hl(i,s,a,c,o,l,m.x,m.y)&&_l(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_l(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fl(p,m,t,n,r),v=fl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hl(s,u,c,d,l,f,y.x,y.y)&&_l(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hl(s,u,c,d,l,f,b.x,b.y)&&_l(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hl(s,u,c,d,l,f,y.x,y.y)&&_l(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hl(s,u,c,d,l,f,b.x,b.y)&&_l(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function rl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vl(r,i)&&yl(r,n,n.next,i)&&Cl(r,i)&&Cl(i,r)&&(t.push(r.i,n.i,i.i),eu(n),eu(n.next),n=e=i),n=n.next}while(n!==e);return Ec(n)}function il(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gl(o,e)){let s=Tl(o,e);o=Ec(o,o.next),s=Ec(s,s.next),el(o,t,n,r,i,a,0),el(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function al(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Tc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pl(o))}i.sort(ol);for(let e=0;e<i.length;e++)n=sl(i[e],n);return n}function ol(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function sl(e,t){let n=cl(e,t);if(!n)return t;let r=Tl(n,e);return Ec(r,r.next),Ec(n,n.next)}function cl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vl(e,n))return n;do{if(vl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ml(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ll(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ll(e,t){return _l(e.prev,e,t.prev)<0&&_l(t.next,e,e.next)<0}function ul(e,t,n,r){let i=e;do i.z===0&&(i.z=fl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,dl(i)}function dl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function fl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ml(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ml(e,t,n,r,i,a,o,s)}function gl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Sl(e,t)&&(Cl(e,t)&&Cl(t,e)&&wl(e,t)&&(_l(e.prev,e,t.prev)||_l(e,t.prev,t))||vl(e,t)&&_l(e.prev,e,e.next)>0&&_l(t.prev,t,t.next)>0)}function _l(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vl(e,t){return e.x===t.x&&e.y===t.y}function yl(e,t,n,r){let i=xl(_l(e,t,n)),a=xl(_l(e,t,r)),o=xl(_l(n,r,e)),s=xl(_l(n,r,t));return!!(i!==a&&o!==s||i===0&&bl(e,n,t)||a===0&&bl(e,r,t)||o===0&&bl(n,e,r)||s===0&&bl(n,t,r))}function bl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xl(e){return e>0?1:e<0?-1:0}function Sl(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Cl(e,t){return _l(e.prev,e,e.next)<0?_l(e,t,e.next)>=0&&_l(e,e.prev,t)>=0:_l(e,t,e.prev)<0||_l(e,e.next,t)<0}function wl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Tl(e,t){let n=tu(e.i,e.x,e.y),r=tu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function El(e,t,n,r){let i=tu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function eu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nu(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ru=class{static triangulate(e,t,n=2){return wc(e,t,n)}},iu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];au(e),ou(n,e);let a=e.length;t.forEach(au);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ou(n,t[e]);let o=ru.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function au(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ou(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var su=class e extends Cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cu=class e extends xo{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=fn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new co(a,3)),this.setAttribute(`uv`,new co(o,2)),this.setAttribute(`normal`,new co(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lu=class e extends Cc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uu=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},du=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fu=class e extends xo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hu(i))i.isRenderTargetTexture?(en(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mu(e){let t={};for(let n=0;n<e.length;n++){let r=pu(e[n]);for(let e in r)t[e]=r[e]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _u(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var vu={clone:pu,merge:mu},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xu=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pu(e.uniforms),this.uniformsGroups=gu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Su=class extends xu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cu=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wu=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tu=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eu=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ed(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function td(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rd=class extends nd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},id=class extends nd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ad=class extends nd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},od=class extends nd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ld(n,t,g,y,r);i[p]=sd(x,o,_,b,m)}return i}};function sd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ld(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ud=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ed(t,this.TimeBufferType),this.values=ed(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ed(e.times,Array),values:ed(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),td(e.settings)&&(n.settings={inTangents:ed(e.settings.inTangents,Array),outTangents:ed(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new od(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return en(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;td(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;td(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(tn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){tn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){tn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){tn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,td(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ud.prototype.ValueTypeName=``,ud.prototype.TimeBufferType=Float32Array,ud.prototype.ValueBufferType=Float32Array,ud.prototype.DefaultInterpolation=ct;var pd=class extends ud{constructor(e,t,n){super(e,t,n)}};pd.prototype.ValueTypeName=`bool`,pd.prototype.ValueBufferType=Array,pd.prototype.DefaultInterpolation=st,pd.prototype.InterpolantFactoryMethodLinear=void 0,pd.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends ud{constructor(e,t,n,r){super(e,t,n,r)}};md.prototype.ValueTypeName=`color`;var hd=class extends ud{constructor(e,t,n,r){super(e,t,n,r)}};hd.prototype.ValueTypeName=`number`;var gd=class extends nd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},_d=class extends ud{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}};_d.prototype.ValueTypeName=`quaternion`,_d.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends ud{constructor(e,t,n){super(e,t,n)}};vd.prototype.ValueTypeName=`string`,vd.prototype.ValueBufferType=Array,vd.prototype.DefaultInterpolation=st,vd.prototype.InterpolantFactoryMethodLinear=void 0,vd.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends ud{constructor(e,t,n,r){super(e,t,n,r)}};yd.prototype.ValueTypeName=`vector`;var bd=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xd=class extends bd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sd=new gr,Cd=new R,wd=new R,Td=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new gr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ed=new R,ef=new bn,tf=new R,nf=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gr,this.projectionMatrix=new gr,this.projectionMatrixInverse=new gr,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ed,ef,tf),tf.x===1&&tf.y===1&&tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ed,ef,tf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ed,ef,tf),tf.x===1&&tf.y===1&&tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ed,ef,tf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rf=new R,af=new L,of=new L,sf=class extends nf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rf.x,rf.y).multiplyScalar(-e/rf.z),rf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rf.x,rf.y).multiplyScalar(-e/rf.z)}getViewSize(e,t){return this.getViewBounds(e,af,of),t.subVectors(of,af)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cf=class extends nf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lf=class extends Td{constructor(){super(new cf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uf=class extends bd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new lf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},df=-90,ff=1,pf=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sf(df,ff,e,t);r.layers=this.layers,this.add(r);let i=new sf(df,ff,e,t);i.layers=this.layers,this.add(i);let a=new sf(df,ff,e,t);a.layers=this.layers,this.add(a);let o=new sf(df,ff,e,t);o.layers=this.layers,this.add(o);let s=new sf(df,ff,e,t);s.layers=this.layers,this.add(s);let c=new sf(df,ff,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mf=class extends sf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gf(){this._document.hidden===!1&&this.reset()}var _f=RegExp(`[\\[\\]\\.:\\/]`,`g`),vf=`[^\\[\\]\\.:\\/]`,yf=`((?:WC+[\\/:])*)`.replace(`WC`,vf),bf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vf),xf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vf),Sf=RegExp(`^`+yf+`([^\\[\\]:\\/]+)?`+bf+xf+`$`),Cf=[`material`,`materials`,`bones`,`map`],wf=class{constructor(e,t,n){let r=n||Tf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_f,``)}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){en(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){tn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){tn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){tn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){tn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){tn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){tn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){tn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){tn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tf.Composite=wf,Tf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tf.prototype.GetterByBindingType=[Tf.prototype._getValue_direct,Tf.prototype._getValue_array,Tf.prototype._getValue_arrayElement,Tf.prototype._getValue_toArray],Tf.prototype.SetterByBindingTypeAndVersioning=[[Tf.prototype._setValue_direct,Tf.prototype._setValue_direct_setNeedsUpdate,Tf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tf.prototype._setValue_array,Tf.prototype._setValue_array_setNeedsUpdate,Tf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tf.prototype._setValue_arrayElement,Tf.prototype._setValue_arrayElement_setNeedsUpdate,Tf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tf.prototype._setValue_fromArray,Tf.prototype._setValue_fromArray_setNeedsUpdate,Tf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ef(e,t,n,r){let i=ep(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ep(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?en(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function np(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var rp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},B={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},envMapRotation:{value:new Cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},ip={basic:{uniforms:mu([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:rp.meshbasic_vert,fragmentShader:rp.meshbasic_frag},lambert:{uniforms:mu([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:rp.meshlambert_vert,fragmentShader:rp.meshlambert_frag},phong:{uniforms:mu([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rp.meshphong_vert,fragmentShader:rp.meshphong_frag},standard:{uniforms:mu([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rp.meshphysical_vert,fragmentShader:rp.meshphysical_frag},toon:{uniforms:mu([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new z(0)}}]),vertexShader:rp.meshtoon_vert,fragmentShader:rp.meshtoon_frag},matcap:{uniforms:mu([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:rp.meshmatcap_vert,fragmentShader:rp.meshmatcap_frag},points:{uniforms:mu([B.points,B.fog]),vertexShader:rp.points_vert,fragmentShader:rp.points_frag},dashed:{uniforms:mu([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rp.linedashed_vert,fragmentShader:rp.linedashed_frag},depth:{uniforms:mu([B.common,B.displacementmap]),vertexShader:rp.depth_vert,fragmentShader:rp.depth_frag},normal:{uniforms:mu([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:rp.meshnormal_vert,fragmentShader:rp.meshnormal_frag},sprite:{uniforms:mu([B.sprite,B.fog]),vertexShader:rp.sprite_vert,fragmentShader:rp.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rp.background_vert,fragmentShader:rp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Cn}},vertexShader:rp.backgroundCube_vert,fragmentShader:rp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rp.cube_vert,fragmentShader:rp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rp.equirect_vert,fragmentShader:rp.equirect_frag},distance:{uniforms:mu([B.common,B.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rp.distance_vert,fragmentShader:rp.distance_frag},shadow:{uniforms:mu([B.lights,B.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:rp.shadow_vert,fragmentShader:rp.shadow_frag}};ip.physical={uniforms:mu([ip.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:rp.meshphysical_vert,fragmentShader:rp.meshphysical_frag};var ap={r:0,b:0,g:0},op=new gr,sp=new Cn;sp.set(-1,0,0,0,1,0,0,0,1);function cp(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ap,_u(e)),n.buffers.color.setClear(ap.r,ap.g,ap.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new vs(new xc(1,1,1),new xu({name:`BackgroundCubeMaterial`,uniforms:pu(ip.backgroundCube.uniforms),vertexShader:ip.backgroundCube.vertexShader,fragmentShader:ip.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(op.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sp),l.material.toneMapped=er.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vs(new uu(2,2),new xu({name:`BackgroundMaterial`,uniforms:pu(ip.background.uniforms),vertexShader:ip.background.vertexShader,fragmentShader:ip.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function lp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function up(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(en(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&en(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&en(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pp=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xc(5,5,5),i=new xu({name:`CubemapFromEquirect`,uniforms:pu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pf(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mp=256,hp=3,gp=20,_p=256,vp=16,yp=3,bp=new R,xp=new z,Sp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pf(1,10,null),this._boxMesh=new vs(new xc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xp));let h=new pf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mp,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cp(e,!1,!1),n=Math.log2(e)-hp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tp(),this._integrationMaterial=Ep());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_p*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=em());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Cp(e,t,n){return new pp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:pt,depthBuffer:n})}function wp(e,t,n){return new xu({name:e,uniforms:t,vertexShader:rp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tp(){return wp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_p}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ep(){return wp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function em(){return wp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function tm(){return wp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nm(){return wp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new pp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function im(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function am(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function om(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:tn(`WebGLInfo: Unknown draw mode:`,r)}}}}function cm(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new mr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new L(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var um={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dm(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let d=new Su({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vs(u,d),p=new cf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new pr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=um[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fm=new ur,pm=new vc(1,1),mm=new yc(1),hm=new mr,gm=new hr,_m=new _c,vm=[],ym=[],bm=new Float32Array(16),xm=new Float32Array(9),Sm=new Float32Array(4);function Cm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vm[i];if(a===void 0&&(a=new Float32Array(i),vm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Em(e,t){let n=ym[t];n===void 0&&(n=new Int32Array(t),ym[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wm(n,t))return;e.uniform2fv(this.addr,t),Tm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wm(n,t))return;e.uniform3fv(this.addr,t),Tm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wm(n,t))return;e.uniform4fv(this.addr,t),Tm(n,t)}}function ih(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tm(n,t)}else{if(wm(n,r))return;Sm.set(r),e.uniformMatrix2fv(this.addr,!1,Sm),Tm(n,r)}}function ah(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tm(n,t)}else{if(wm(n,r))return;xm.set(r),e.uniformMatrix3fv(this.addr,!1,xm),Tm(n,r)}}function oh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tm(n,t)}else{if(wm(n,r))return;bm.set(r),e.uniformMatrix4fv(this.addr,!1,bm),Tm(n,r)}}function sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wm(n,t))return;e.uniform2iv(this.addr,t),Tm(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wm(n,t))return;e.uniform3iv(this.addr,t),Tm(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wm(n,t))return;e.uniform4iv(this.addr,t),Tm(n,t)}}function dh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wm(n,t))return;e.uniform2uiv(this.addr,t),Tm(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wm(n,t))return;e.uniform3uiv(this.addr,t),Tm(n,t)}}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wm(n,t))return;e.uniform4uiv(this.addr,t),Tm(n,t)}}function hh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hh(pm):fm,n.setTexture2D(t||a,i)}function _h(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gm,i)}function vh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hh(mm):_m,n.setTextureCube(t||a,i)}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hm,i)}function bh(e){switch(e){case 5126:return eh;case 35664:return th;case 35665:return nh;case 35666:return rh;case 35674:return ih;case 35675:return ah;case 35676:return oh;case 5124:case 35670:return sh;case 35667:case 35671:return ch;case 35668:case 35672:return lh;case 35669:case 35673:return uh;case 5125:return dh;case 36294:return fh;case 36295:return ph;case 36296:return mh;case 35678:case 36198:case 36298:case 36306:case 35682:return gh;case 35679:case 36299:case 36307:return _h;case 35680:case 36300:case 36308:case 36293:return vh;case 36289:case 36303:case 36311:case 36292:return yh}}function xh(e,t){e.uniform1fv(this.addr,t)}function Sh(e,t){let n=Cm(t,this.size,2);e.uniform2fv(this.addr,n)}function Ch(e,t){let n=Cm(t,this.size,3);e.uniform3fv(this.addr,n)}function wh(e,t){let n=Cm(t,this.size,4);e.uniform4fv(this.addr,n)}function Th(e,t){let n=Cm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Eh(e,t){let n=Cm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function eg(e,t){let n=Cm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tg(e,t){e.uniform1iv(this.addr,t)}function ng(e,t){e.uniform2iv(this.addr,t)}function rg(e,t){e.uniform3iv(this.addr,t)}function ig(e,t){e.uniform4iv(this.addr,t)}function ag(e,t){e.uniform1uiv(this.addr,t)}function og(e,t){e.uniform2uiv(this.addr,t)}function sg(e,t){e.uniform3uiv(this.addr,t)}function cg(e,t){e.uniform4uiv(this.addr,t)}function lg(e,t,n){let r=this.cache,i=t.length,a=Em(n,i),o;wm(r,a)||(e.uniform1iv(this.addr,a),Tm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hh(pm):fm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ug(e,t,n){let r=this.cache,i=t.length,a=Em(n,i);wm(r,a)||(e.uniform1iv(this.addr,a),Tm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gm,a[e])}function dg(e,t,n){let r=this.cache,i=t.length,a=Em(n,i),o;wm(r,a)||(e.uniform1iv(this.addr,a),Tm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hh(mm):_m;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fg(e,t,n){let r=this.cache,i=t.length,a=Em(n,i);wm(r,a)||(e.uniform1iv(this.addr,a),Tm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hm,a[e])}function pg(e){switch(e){case 5126:return xh;case 35664:return Sh;case 35665:return Ch;case 35666:return wh;case 35674:return Th;case 35675:return Eh;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return rg;case 35669:case 35673:return ig;case 5125:return ag;case 36294:return og;case 36295:return sg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var mg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bh(t.type)}},hg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},gg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_g=/(\w+)(\])?(\[|\.)?/g;function vg(e,t){e.seq.push(t),e.map[t.id]=t}function yg(e,t,n){let r=e.name,i=r.length;for(_g.lastIndex=0;;){let a=_g.exec(r),o=_g.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vg(n,l===void 0?new mg(s,e,t):new hg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gg(s),vg(n,e)),n=e}}}var bg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sg=37297,Cg=0;function wg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tg=new Cn;function Eg(e){er._getMatrix(Tg,er.workingColorSpace,e);let t=`mat3( ${Tg.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return en(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function e_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wg(e.getShaderSource(t),r)}return i}var t_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},n_=new R;function r_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function i_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function a_(e){return e!==``}function o_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function l_(e){return e.replace(c_,u_)}function u_(e,t){let n=rp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l_(n)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f_(e){return e.replace(d_,p_)}function p_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g_={302:`ENVMAP_MODE_REFRACTION`},__={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:__[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a_).join(`
`),p=r_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(g+=`
`)):(h=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a_).join(`
`),g=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=t_[t];return n===void 0?(en(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rp.colorspace_pars_fragment,function(e,t){let n=Eg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(n_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${n_.x.toFixed(4)}, ${n_.y.toFixed(4)}, ${n_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a_).join(`
`)),o=l_(o),o=o_(o,n),o=s_(o,n),s=l_(s),s=o_(s,n),s=s_(s,n),o=f_(o),s=f_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xg(i,i.VERTEX_SHADER,v),x=xg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=e_(i,b,`vertex`),n=e_(i,x,`fragment`);tn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):en(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bg(i,m),w=i_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y_=0,b_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x_(e),t.set(e,n)),n}},x_=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function S_(e,t,n,r,i,a){let o=new ei,s=new b_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&en(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ip[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ip[t];n=vu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w_),r.length>1&&r.sort(t||T_),i.length>1&&i.sort(t||T_)}}}function e1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E_,e.set(t,[i])):n>=r.length?(i=new E_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new z};break;case`SpotLight`:n={position:new R,direction:new R,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function n1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var r1=0;function i1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a1(e){let t=new t1,n=n1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new gr,o=new gr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(i1);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=r1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o1(e){let t=new a1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o1(e),t.set(n,[a])):r>=i.length?(a=new o1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],d1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],f1=new gr,p1=new R,m1=new R;function h1(e,t,n){let i=new sc,a=new L,s=new L,c=new dr,l=new Tu,u=new Eu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new xu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:c1,fragmentShader:l1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new xo;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vs(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(en(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){en(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){en(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new pr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new pp(a.x),p.map.depthTexture=new yc(a.x,m)):(p.map=new pr(a.x,a.y),p.map.depthTexture=new vc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p1.setFromMatrixPosition(d.matrixWorld),e.position.copy(p1),m1.copy(e.position),m1.add(u1[t]),e.up.copy(d1[t]),e.lookAt(m1),e.updateMatrixWorld(),n.makeTranslation(-p1.x,-p1.y,-p1.z),f1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(f1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g1(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new dr().fromArray(ne),ie=new dr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:tn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:tn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:tn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){tn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){tn(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):St(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),en(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&en(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];en(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||en(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:er.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,en(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)en(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)en(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=er.getPrimaries(er.workingColorSpace),n=t.colorSpace===``?null:er.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=rt(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ef(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ef(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=it(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=it(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=er.getPrimaries(er.workingColorSpace),o=t.colorSpace===``?null:er.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&en(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):tn(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&en(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function v1(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xu({vertexShader:y1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vs(new uu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S1=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new x1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new L,k=null,A=null,ee=new sf;ee.viewport=new dr;let j=new sf;j.viewport=new dr;let te=[ee,j],M=new mf,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new vc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new tp;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new sf,o.layers.enable(n),o.viewport=new dr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},C1=new gr,w1=new Cn;w1.set(-1,0,0,0,1,0,0,0,1);function T1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_u(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?en(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):en(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t0=null;function n0(){return t0===null&&(t0=new xs(e0,16,16,k,g),t0.name=`DFG_LUT`,t0.minFilter=o,t0.magFilter=o,t0.wrapS=t,t0.wrapT=t,t0.generateMipmaps=!1,t0.needsUpdate=!0),t0}var r0=class{constructor(e={}){let{canvas:t=Ct(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=I;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new dr,me=new dr,he=null,ge=new z(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new dr(0,0,ve,ye),we=new dr(0,0,ve,ye),Te=!1,Ee=new sc,et=new lc,tt=!1,nt=!1,rt=new gr,it=new R,at=new dr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,wt,Et,nn,an,on,sn,cn,ln,un,dn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),tn(`WebGLRenderer: `+e.message),e}function fn(){ut=new im(P),ut.init(),ln=new v1(P,ut),dt=new dp(P,ut,e,ln),F=new g1(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new sm(P),pt=new C_,mt=new _1(P,ut,F,pt,dt,ln,ft),ht=new rm(N),gt=new np(P),un=new lp(P,gt),_t=new am(P,gt,ft,un),vt=new lm(P,_t,gt,un,ft),on=new cm(P,dt,mt),Et=new fp(pt),bt=new S_(N,ht,ut,dt,un,Et),xt=new T1(N,pt),St=new e1,wt=new s1(ut),an=new cp(N,ht,F,vt,x,s),nn=new h1(N,vt,dt),dn=new E1(P,ft,dt,F),sn=new up(P,ut,ft),cn=new om(P,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=pt,N.renderLists=St,N.shadowMap=nn,N.state=F,N.info=ft}S!==1009&&(ne=new dm(S,t.width,t.height,o,r,i));let pn=new S1(N,P);this.xr=pn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){pn.isPresenting?en(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)tn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){en(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(an.getClearColor())},this.setClearColor=function(){an.setClearColor(...arguments)},this.getClearAlpha=function(){return an.getClearAlpha()},this.setClearAlpha=function(){an.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=an.getClearColor(),r=an.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),an.dispose(),St.dispose(),wt.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),un.dispose(),dn.dispose(),bt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,L),pn.removeEventListener(`sessionend`,bn),xn.stop()};function mn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),re=!0}function hn(){Tt(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;fn(),ft.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function gn(e){tn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial&&bt.releaseShaderCache(e))})(e),pt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=or(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;un.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=gt.get(c),(g=cn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=wt.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Et.init(this.clippingPlanes,nt))===!0&&Et.setGlobalState(this.clippingPlanes,t),ie!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function L(){xn.stop()}function bn(){xn.start()}let xn=new tp;xn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){yn=e,pn.setAnimationLoop(e),e===null?xn.stop():xn.start()},pn.addEventListener(`sessionstart`,L),pn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){tn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=wt.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,yt,t.reversedDepth),nt=this.localClippingEnabled,tt=Et.init(this.clippingPlanes,nt),k=St.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,N.sortObjects)}Sn(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&an.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Et.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),tt===!0&&Et.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);st&&an.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(k,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),st&&an.render(e),Cn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),un.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&an.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Et.setGlobalState(N.clippingPlanes,r),Tn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=bt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=pt.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?rr(r,t,i,s,h):nr(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&on.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=n0()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&sr(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}bg.upload(P,ir(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bg.upload(P,ir(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dn.update(n,S),dn.bind(n,S)}}return S}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=pt.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=pt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function cr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){tn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ln.convert(c),ln.convert(l),a)}finally{let e=ue===null?null:pt.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=cr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ln.convert(l),ln.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=ue===null?null:pt.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ln.convert(t.format),_=ln.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),un.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},i0=class{handlers=new Map;on(e,t){let n=this.handlers.get(e);return n||(n=new Set,this.handlers.set(e,n)),n.add(t),()=>this.off(e,t)}once(e,t){let n=this.on(e,e=>{n(),t(e)});return n}off(e,t){this.handlers.get(e)?.delete(t)}emit(e,t){let n=this.handlers.get(e);if(n)for(let r of[...n])try{r(t)}catch(t){console.error(`[events] handler for "${String(e)}" threw`,t)}}clear(){this.handlers.clear()}},a0={quality:`high`,shadows:!0,postFx:!0,masterVolume:.8,musicVolume:.7,sfxVolume:.85},o0={distance:30,pitch:yn.degToRad(38),yaw:yn.degToRad(40),lookAhead:2.5,fov:30},s0={low:{pixelRatio:1,shadowMap:1024,particles:.4,vegetation:.4},medium:{pixelRatio:1.5,shadowMap:2048,particles:.7,vegetation:.7},high:{pixelRatio:2,shadowMap:4096,particles:1,vegetation:1}},c0={walk:3.4,sprint:6.2};function l0(){return{uTime:{value:0},uWindDir:{value:new L(0,1)},uWindStrength:{value:0},uGust:{value:0}}}var u0=class{target=null;heightAt(e,t){return this.target?this.target.heightAt(e,t):0}normalAt(e,t,n){return this.target?this.target.normalAt(e,t,n):n.set(0,1,0)}surfaceAt(e,t){return this.target?.surfaceAt?this.target.surfaceAt(e,t):`sand`}},V=Math.PI*2,H=(e,t,n)=>e<t?t:e>n?n:e,U=e=>e<0?0:e>1?1:e,W=(e,t,n)=>e+(t-e)*n,d0=(e,t,n)=>e===t?0:U((n-e)/(t-e)),G=(e,t,n)=>{let r=d0(e,t,n);return r*r*(3-2*r)},f0=(e,t,n,r)=>W(e,t,1-Math.exp(-n*r)),p0=(e,t)=>{let n=(t-e)%V;return n>Math.PI&&(n-=V),n<=-Math.PI&&(n+=V),n},m0=(e,t,n,r)=>e+p0(e,t)*(1-Math.exp(-n*r)),h0=(e,t)=>Math.atan2(e,t),g0=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,_0=e=>1-(1-e)**3,v0=e=>-(Math.cos(Math.PI*e)-1)/2;function y0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var b0=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},x0=(e,t,n)=>t+(n-t)*e(),S0=.5*(Math.sqrt(3)-1),C0=(3-Math.sqrt(3))/6,w0=new Float32Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1]);function T0(e){let t=y0(e),n=new Uint8Array(512),r=new Uint8Array(256);for(let e=0;e<256;e++)r[e]=e;for(let e=255;e>0;e--){let n=Math.floor(t()*(e+1)),i=r[e];r[e]=r[n],r[n]=i}for(let e=0;e<512;e++)n[e]=r[e&255];return(e,t)=>{let r=(e+t)*S0,i=Math.floor(e+r),a=Math.floor(t+r),o=(i+a)*C0,s=e-(i-o),c=t-(a-o),l=+(s>c),u=s>c?0:1,d=s-l+C0,f=c-u+C0,p=s-1+2*C0,m=c-1+2*C0,h=i&255,g=a&255,_=0,v=.5-s*s-c*c;if(v>0){let e=(n[h+n[g]]&7)*2;v*=v,_+=v*v*(w0[e]*s+w0[e+1]*c)}if((v=.5-d*d-f*f)>0){let e=(n[h+l+n[g+u]]&7)*2;v*=v,_+=v*v*(w0[e]*d+w0[e+1]*f)}if((v=.5-p*p-m*m)>0){let e=(n[h+1+n[g+1]]&7)*2;v*=v,_+=v*v*(w0[e]*p+w0[e+1]*m)}return 70*_}}function E0(e,t,n,r=4,i=2,a=.5){let o=1,s=1,c=0,l=0;for(let u=0;u<r;u++)c+=o*e(t*s,n*s),l+=o,o*=a,s*=i;return c/l}function ev(e,t,n,r=4,i=2,a=.5){let o=1,s=1,c=0,l=0;for(let u=0;u<r;u++){let r=1-Math.abs(e(t*s,n*s));c+=o*r*r,l+=o,o*=a,s*=i}return c/l}var tv=0xc2261c,nv=8197136,rv=0xe4553a,K={suit:9276032,suitDark:5592143,pack:4871520,helmet:3093560,visor:0x9fd0d4,strap:7035464,scarf:tv},iv={crashSite:{sandLight:0xe9dfcc,sand:0xd8cbb3,sandShadow:0xb3a892,rock:9209728,rockDark:6118232,hullLight:0xc9cdd0,hull:8358547,hullDark:3752522,rust:0xa3492e,scorch:2762275,plant:7305830,ancient:5065301,glow:0xffe6b8,skyTop:0x9fb3bd,skyHorizon:0xe6dfd2,fog:0xdfd8ca},redCanyons:{sand:0xe0b98a,sandstone:0xe8c9a0,terracotta:0xb9553a,burnt:0xc96a35,crimson:8006181,shadow:5908002,plant:7109202,skyTop:8365464,skyHorizon:0xa9bfae,fog:0xd9b596},silentArchitecture:{stone:5919344,stoneDark:2959424,stoneLight:9077920,dustBlue:7307168,ivory:0xfff1d6,gold:0xc9a455,leaf:6191722,skyTop:2762048,skyHorizon:6971264,fog:3880274},forgottenCity:{charcoal:2829361,blueGrey:5661296,purple:5984360,light:0xffb866,skyTop:0xb9b0bb,skyHorizon:0xcfc6cc,fog:0xc4bcc4},whiteFields:{ivory:0xf4efe2,grey:0xbfc0b8,green:9084026,stem:7175516,sun:0xffe2b0,skyTop:0xa9c4cf,skyHorizon:0xf0ead8,fog:0xe9e6da},greatStructure:{stone:3881544,edge:9407142,light:0xffd89a,turquoise:6534061,skyTop:4872816,skyHorizon:0xc0a98f,fog:9407128},finalEscape:{gold:0xe8b765,cream:0xf6ead0,turquoise:7322032,shipHull:4867672,skyTop:7319736,skyHorizon:0xf5d7a0,fog:0xf0d9b0}},av={"crash-site":{title:`I`,subtitle:`The Crash`,duration:4.5,style:`chapter`},"red-canyons":{title:`II`,subtitle:`The Red Canyons`,duration:4.5,style:`chapter`},"silent-architecture":{title:`III`,subtitle:`The Silent Architecture`,duration:4.5,style:`chapter`},"forgotten-city":{title:`IV`,subtitle:`The Forgotten City`,duration:4.5,style:`chapter`},"white-fields":{title:`V`,subtitle:`The White Fields`,duration:4.5,style:`chapter`},"great-structure":{title:`VI`,subtitle:`The Great Structure`,duration:4.5,style:`chapter`},"final-escape":{title:`VII`,subtitle:`The Way Out`,duration:4.5,style:`chapter`}},ov={title:`The wind goes on`,subtitle:`To be continued`,duration:5,style:`line`},sv=new R,cv=new R,lv=new R,uv=new R,dv=class{positions=[];colors=[];extra=[];get triangleCount(){return this.positions.length/9}tri(e,t,n,r,i=0,a=0,o=0){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<3;e++)this.colors.push(r.r,r.g,r.b);return this.extra.push(i,a,o),this}triGradient(e,t,n,r,i,a){return this.positions.push(e.x,e.y,e.z,n.x,n.y,n.z,i.x,i.y,i.z),this.colors.push(t.r,t.g,t.b,r.r,r.g,r.b,a.r,a.g,a.b),this.extra.push(0,0,0),this}quad(e,t,n,r,i){return this.tri(e,t,n,i),this.tri(e,n,r,i),this}tube(e,t,n,r){let i=[],a=new R,o=new R,s=new R(0,0,1);for(let r=0;r<e.length;r++){let c=e[Math.max(0,r-1)],l=e[Math.min(e.length-1,r+1)];a.subVectors(l,c).normalize(),Math.abs(a.dot(s))>.92&&s.set(1,0,0),o.crossVectors(s,a).normalize(),s.crossVectors(a,o).normalize();let u=[];for(let i=0;i<n;i++){let a=i/n*V+r*.35;u.push(new R().copy(e[r]).addScaledVector(o,Math.cos(a)*t[r]).addScaledVector(s,Math.sin(a)*t[r]))}i.push(u)}let c=new z;for(let e=0;e<i.length-1;e++){let t=(e+.5)/(i.length-1);for(let a=0;a<n;a++){let o=(a+1)%n;r(t,a,c),this.tri(i[e][a],i[e][o],i[e+1][o],c),this.tri(i[e][a],i[e+1][o],i[e+1][a],c)}}let l=i[i.length-1],u=a.subVectors(e[e.length-1],e[e.length-2]).normalize(),d=new R().copy(e[e.length-1]).addScaledVector(u,t[t.length-1]*2.2);r(1,0,c);for(let e=0;e<n;e++)this.tri(l[e],l[(e+1)%n],d,c);return this}build(e){let t=new xo;return t.setAttribute(`position`,new co(this.positions,3)),t.setAttribute(`color`,new co(this.colors,3)),e&&t.setAttribute(e,new co(this.extra,1)),t.computeVertexNormals(),t.computeBoundingBox(),t.computeBoundingSphere(),t}};function fv(e={}){return new Cu({vertexColors:!0,flatShading:!0,roughness:e.roughness??.96,metalness:0,side:e.side??0})}var pv=new R(0,1,0);function mv(e,t,n){let r=n.rotation??0,i=n.scale??1,a=t.heightAt(n.x,n.z);if(n.footprint&&n.footprint>0){let e=a;for(let r=0;r<8;r++){let i=r/8*V;e=Math.min(e,t.heightAt(n.x+Math.cos(i)*n.footprint,n.z+Math.sin(i)*n.footprint))}a=W(a,e,.7)}let o=a+(n.yOffset??0);e.object.position.set(n.x,o,n.z),e.object.rotation.set(0,r,0),e.object.scale.setScalar(i),e.object.updateMatrixWorld(!0);let s=Math.cos(r),c=Math.sin(r),l=e.colliders.map(e=>({...e,id:`${n.id}:${e.id}`,x:n.x+i*(e.x*s+e.z*c),z:n.z+i*(-e.x*c+e.z*s),radius:e.radius===void 0?void 0:e.radius*i,halfX:e.halfX===void 0?void 0:e.halfX*i,halfZ:e.halfZ===void 0?void 0:e.halfZ*i,rotation:e.kind===`box`?(e.rotation??0)+r:e.rotation,top:e.top===void 0?void 0:o+e.top*i})),u=(t,n=new R)=>n.copy(t).multiplyScalar(i).applyAxisAngle(pv,r).add(e.object.position),d=new R(0,1,0),f=!1;return{prop:e,id:n.id,colliders:l,baseY:o,toWorld:u,anchor(t,r=new R){let i=e.anchors[t];return i?u(i,r):(f||(f=!0,console.warn(`[world] prop "${n.id}" has no anchor "${t}"`)),u(d,r))}}}var hv=new su(1,1);function gv(e){let t=y0(e.seed),n=T0(e.seed^0x9e3779b9),{kind:r,radius:i,height:a}=e,o=r===`boulder`?5:r===`slab`?4:6,s=[];for(let e=0;e<o;e++){let e=new R(x0(t,-1,1),x0(t,-.25,1),x0(t,-1,1));(r===`spire`||r===`shard`)&&(e.y*=.35),e.normalize(),s.push({n:e,d:x0(t,.52,.86)})}r===`slab`&&s.push({n:new R(x0(t,-.2,.2),1,x0(t,-.2,.2)).normalize(),d:.45}),r===`spire`&&s.push({n:new R(x0(t,.35,.7),1,x0(t,-.3,.3)).normalize(),d:.78}),r===`shard`&&s.push({n:new R(x0(t,.8,1.2),1,0).normalize(),d:.6});let c=x0(t,.72,1),l=e.lean??0,u=e.leanHeading??t()*V,d=Math.sin(u)*l,f=Math.cos(u)*l,p=r===`spire`||r===`shard`?.18:.3,m=e=>{let t=1+.2*n(e.x*1.3+e.z*.7,e.y*1.4)+.1*n(e.z*2.6+5.1,e.x*2.6-3.3);e.multiplyScalar(t);for(let t of s){let n=e.dot(t.n)-t.d;n>0&&e.addScaledVector(t.n,-n)}let o=(e.y+1)*.5,l=1;r===`spire`&&(l=W(1,.55,G(.2,1,o))),r===`shard`&&(l=W(1,.25,G(.1,1,o)));let u=(o-p)/(1-p)*a;e.set(e.x*i*l,u,e.z*i*c*l),u>0&&(e.x+=d*u,e.z+=f*u)},h=hv.getAttribute(`position`),g=new dv,_=new z(e.palette.base),v=new z(e.palette.dark),y=new z(e.palette.band),b=new z(e.palette.dust),x=e.bandStrength??.5,S=a*x0(t,.16,.24),C=1+Math.floor(t()*3),w=x0(t,-.25,.25),T=new z,E=new R,D=new R(0,-1/0,0),O=0;for(let e=0;e<h.count;e+=3){sv.fromBufferAttribute(h,e),cv.fromBufferAttribute(h,e+1),lv.fromBufferAttribute(h,e+2),m(sv),m(cv),m(lv);for(let e of[sv,cv,lv])e.y>D.y&&D.copy(e),e.y>-.05&&e.y<a*.35&&(O=Math.max(O,Math.hypot(e.x,e.z)));let t=(sv.y+cv.y+lv.y)/3,r=(sv.x+cv.x+lv.x)/3;E.subVectors(cv,sv).cross(uv.subVectors(lv,sv)).normalize();let i=Math.floor((t+r*w+S*10)/S),o=i&1?.38:0;T.copy(_).lerp(v,o+.14*n(r*.9+i*3.1,t*.4)),i-10===C&&T.lerp(y,x),E.y<-.1&&T.lerp(v,.45),E.y>.72&&T.lerp(b,.32),T.lerp(b,.75*(1-G(0,Math.max(.18,a*.13),t))),g.tri(sv,cv,lv,T)}return{geometry:g.build(),radius:Math.max(O*.92,i*.6),height:D.y,top:D}}function _v(e){let t=gv(e),n=fv(),r=new vs(t.geometry,n);r.castShadow=!0,r.receiveShadow=!0;let i=new _i;return i.name=`rock-${e.kind}`,i.add(r),{object:i,colliders:[{id:`body`,kind:`circle`,x:0,z:0,radius:t.radius,top:t.height}],anchors:{top:t.top.clone()},dispose(){t.geometry.dispose(),n.dispose()}}}var vv=class{group=new _i;meshes=[];constructor(e,t,n,r={}){this.group.name=r.name??`scatter`;let i=new gr,a=new bn,o=new Er(0,0,0,`YXZ`),s=new R,c=new R;e.forEach((e,l)=>{let u=n.filter(e=>e.variant===l);if(u.length===0)return;let d=new rc(e,t,u.length);u.forEach((e,t)=>{o.set(e.pitch??0,e.yaw,e.roll??0),a.setFromEuler(o),s.set(e.x,e.y,e.z),c.set(e.scale,e.scaleY??e.scale,e.scale),i.compose(s,a,c),d.setMatrixAt(t,i)}),d.instanceMatrix.needsUpdate=!0,d.computeBoundingBox(),d.computeBoundingSphere(),d.castShadow=r.castShadow??!0,d.receiveShadow=r.receiveShadow??!0,d.matrixAutoUpdate=!1,this.meshes.push(d),this.group.add(d)})}dispose(){for(let e of this.meshes)e.dispose();this.meshes.length=0,this.group.clear()}},yv=class{group;colliders=[];shapes;scatter;material;constructor(e,t,n,r){this.shapes=e.map(e=>gv(e)),this.material=fv();let i=t.map((e,t)=>{let i=this.shapes[e.variant],a=n.heightAt(e.x,e.z)-(e.sink??0),o=e.scaleY??e.scale;return(e.collide??i.height*o>.7)&&this.colliders.push({id:`${r}:${t}`,kind:`circle`,x:e.x,z:e.z,radius:i.radius*e.scale,top:a+i.height*o}),{variant:e.variant,x:e.x,y:a,z:e.z,yaw:e.yaw??0,pitch:e.pitch,scale:e.scale,scaleY:o}});this.scatter=new vv(this.shapes.map(e=>e.geometry),this.material,i,{name:`rock-field`}),this.group=this.scatter.group}get triangleCount(){let e=0;for(let t of this.scatter.meshes)e+=t.geometry.getAttribute(`position`).count/3*t.count;return e}dispose(){this.scatter.dispose();for(let e of this.shapes)e.geometry.dispose();this.material.dispose()}},bv=class{mesh;triangleCount;material;constructor(e,t,n){let r=new dv;for(let i of e)xv(r,i,t,n);this.triangleCount=r.triangleCount,this.material=fv({roughness:1}),this.mesh=new vs(r.build(),this.material),this.mesh.name=`formations`,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.matrixAutoUpdate=!1}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};function xv(e,t,n,r){let i=y0(t.seed),a=T0(t.seed^0x7f4a7c15),o=t.sides??8,s=t.tiers??3,c=t.step??.16,l=t.yaw??i()*V,u=t.elongation??1,d=t.lean??0,f=t.leanHeading??i()*V,p=Math.cos(l),m=Math.sin(l),h=n.heightAt(t.x,t.z);for(let e=0;e<6;e++){let r=e/6*V;h=Math.min(h,n.heightAt(t.x+Math.cos(r)*t.radius,t.z+Math.sin(r)*t.radius))}let g=h-2,_=[],v=[];for(let e=0;e<o;e++)_.push((e+x0(i,-.3,.3))/o*V),v.push(x0(i,.72,1.08));let y=(e,n,r,i)=>{let a=Math.cos(_[e])*n*v[e]*u,o=Math.sin(_[e])*n*v[e],s=Math.max(0,r-2);return i.set(t.x+a*p+o*m+Math.sin(f)*d*s,g+r,t.z-a*m+o*p+Math.cos(f)*d*s)},b=new z(r.base),x=new z(r.dark),S=new z(r.band),C=new z(r.dust),w=new z,T=new z,E=Math.floor(i()*s),D=new R,O=new R,k=new R,A=new R,ee=new R,j=(e,t)=>1+.13*a(e*1.9+3.1,t*2.7+.4),te=(e,t,n)=>n*.16*a(e*2.3-1.7,t*3.1+5.5),M=t.radius,ne=0,N=t.height+2;for(let n=0;n<s;n++){let r=n===s-1,l=N/s*(r?1:x0(i,.75,1.25)),u=r?N:Math.min(N-1,ne+l),d=M*x0(i,.86,.95),f=d*(1-c*x0(i,.6,1.4));for(let i=0;i<o;i++){let s=(i+1)%o,c=u+te(i,n,l)*(r?.6:1),p=u+te(s,n,l)*(r?.6:1),m=n===0?0:ne+te(i,n-1,l),h=n===0?0:ne+te(s,n-1,l);y(i,M*(n===0?1:j(i,n+.5)),m,D),y(s,M*(n===0?1:j(s,n+.5)),h,O),y(s,d*j(s,n),p,k),y(i,d*j(i,n),c,A),w.copy(b).lerp(x,.25+.3*(n&1)+.18*a(i*2.3+n,9.1)),n===E&&w.lerp(S,.28),n===0&&w.lerp(C,.35),e.quad(D,A,k,O,w),T.copy(b).lerp(C,.45),r?(y(0,0,u+t.height*.03,ee),e.tri(A,ee,k,T)):(y(i,f*j(i,n+1.5),c,D),y(s,f*j(s,n+1.5),p,O),e.quad(A,D,O,k,T))}M=f,ne=u}}function Sv(e,t){let n=[];for(let r=0;r<3;r++){let i=gv({seed:e+r*31,kind:r===2?`slab`:`boulder`,radius:.1,height:r===2?.05:.08,palette:t,bandStrength:0});n.push(i.geometry)}return n}function Cv(e,t){let n=y0(e),r=new dv,i=new z(t.bark),a=new z(t.barkDark),o=new z(t.bone),s=new z(t.thorn),c=(e,t,n)=>n.copy(a).lerp(i,.35+.4*((t*7+Math.floor(e*9))%3)*.5).lerp(o,e*e*.55),l=(e,t,n)=>{let i=new R(t.z,.2,-t.x).normalize().multiplyScalar(n*.16),a=new R().crossVectors(t,i).normalize().multiplyScalar(n*.16),o=new R().copy(e).addScaledVector(t,n),c=new R().copy(e).add(i),l=new R().copy(e).sub(i).add(a),u=new R().copy(e).sub(i).sub(a);r.tri(c,l,o,s).tri(l,u,o,s).tri(u,c,o,s)},u=(e,t,i,a,o,s,u,d)=>{let f=[e.clone()],p=[o],m=e.clone(),h=i,g=t;for(let e=1;e<=s;e++){let t=e/s;g+=x0(n,-.35,.35),h+=x0(n,-.22,.22)-u*G(.45,1,t)*.9;let r=a/s*x0(n,.85,1.15);m.x+=Math.sin(g)*Math.cos(h)*r,m.y+=Math.sin(h)*r,m.z+=Math.cos(g)*Math.cos(h)*r,f.push(m.clone()),p.push(Math.max(.012,o*(1-t*.82)))}r.tube(f,p,d,c);let _=new R;for(let e=Math.floor(s/2);e<f.length-1;e++)_.set(x0(n,-1,1),x0(n,.1,1),x0(n,-1,1)).normalize(),l(f[e],_,x0(n,.1,.2));return f},d=[],f=[];for(let e=0;e<=6;e++){let t=e/6;d.push(new R(Math.sin(t*2.4+.4)*.28*t+t*t*.35,-.5+t*3.1,Math.cos(t*3.1)*.22*t-t*t*.5)),f.push(W(.3,.09,t**.8)*(e===0?1.25:1))}r.tube(d,f,6,c);for(let e=0;e<4;e++){let t=e/4*V+x0(n,-.4,.4),i=[new R(Math.sin(t)*.12,.35,Math.cos(t)*.12),new R(Math.sin(t)*.42,.08,Math.cos(t)*.42),new R(Math.sin(t)*.8,-.3,Math.cos(t)*.8)];r.tube(i,[.13,.09,.04],4,c)}let p=u(d[4],2.2,.55,2.3,.1,7,1,5),m=p[5].clone();u(p[3],2.9,.5,.9,.04,4,.8,4),u(d[3],-1.1,.7,1.9,.09,6,.9,5),u(d[5],.3,.9,1.5,.07,5,1.1,4);let h=u(d[6],-2.3,1,1.6,.08,6,.7,4);u(h[2],-.6,.6,.8,.035,4,1.2,4),u(d[2],1,.3,.7,.05,3,.6,4);let g=0,_=new R;for(let e of[...h,...p,...d])e.y>g&&(g=e.y,_.copy(e));let v=r.build(),y=fv({roughness:1,side:2}),b=new vs(v,y);b.castShadow=!0,b.receiveShadow=!0;let x=new _i;return x.name=`thorn-tree`,x.add(b),{object:x,colliders:[{id:`trunk`,kind:`circle`,x:.05,z:-.05,radius:.42,top:g}],anchors:{snag:m,top:_},dispose(){v.dispose(),y.dispose()}}}function wv(e,t,n){let r=n.step??.4,i=n.lift??.03,a=[];for(let t=0;t<e.length-1;t++){let[n,i]=e[t],[o,s]=e[t+1],c=Math.hypot(o-n,s-i),l=Math.max(1,Math.ceil(c/r));for(let e=t===0?0:1;e<=l;e++){let t=e/l;a.push({x:W(n,o,t),z:W(i,s,t),dx:(o-n)/c,dz:(s-i)/c})}}let o=new dv,s=new z,c=new R,l=new R,u=new R,d=new R,f=(e,r,o)=>{let s=a[e],c=e/(a.length-1),l=n.width(c)*.5,u=s.x-s.dz*l,d=s.z+s.dx*l,f=s.x+s.dz*l,p=s.z-s.dx*l;r.set(u,t.heightAt(u,d)+i,d),o.set(f,t.heightAt(f,p)+i,p)};for(let e=0;e<a.length-1;e++)f(e,c,l),f(e+1,u,d),n.color((e+.5)/(a.length-1),s),o.tri(c,u,l,s).tri(l,u,d,s);return o.build()}var Tv=iv.crashSite;function Ev(e,t,n,r){let i=Math.min(n,e*.9,t*.9);return[new R(e,r,-t+i),new R(e,r,t-i),new R(e-i,r,t),new R(-e+i,r,t),new R(-e,r,t-i),new R(-e,r,-t+i),new R(-e+i,r,-t),new R(e-i,r,-t)]}function ey(e,t){let n=Ev(t.halfX,t.halfZ,t.chamfer,t.y0),r=t.taper??1,i=Ev(t.halfX*r,t.halfZ*r,t.chamfer*r,t.y1);if(t.transform){for(let e of n)e.applyMatrix4(t.transform);for(let e of i)e.applyMatrix4(t.transform)}let a=new z,o=n.length;for(let r=0;r<o;r++){let s=(r+1)%o;t.side(r,a),e.quad(n[r],i[r],i[s],n[s],a)}if(t.top){let n=new R;for(let e of i)n.add(e);n.multiplyScalar(1/o);for(let r=0;r<o;r++)e.tri(i[r],n,i[(r+1)%o],t.top)}if(t.bottom){let r=new R;for(let e of n)r.add(e);r.multiplyScalar(1/o);for(let i=0;i<o;i++)e.tri(n[(i+1)%o],r,n[i],t.bottom)}return i}function ty(e){let t=y0(e),n=new dv,r=new z(Tv.hullLight),i=new z(Tv.hull),a=new z(Tv.hullDark),o=new z(Tv.rust),s=new z(Tv.scorch).lerp(new z(Tv.hullDark),.5),c=new z(Tv.sand),l=.55,u=.34,d=.44,f=new gr().makeRotationFromEuler(new Er(-.1,0,.16));f.setPosition(0,-.13,0);for(let e of[-1,1]){let t=f.clone().multiply(new gr().makeTranslation(e*.36,0,0));ey(n,{halfX:.07,halfZ:u*.96,y0:-.04,y1:.05,chamfer:.02,transform:t,side:(e,t)=>t.copy(a),bottom:a})}let p=[[.04,.16,i.clone().lerp(c,.45)],[.16,.25,o],[.25,d,r]],m=[];for(let[e,t,r]of p)m=ey(n,{halfX:l,halfZ:u,y0:e,y1:t,chamfer:.07,transform:f,side:(e,t)=>t.copy(r).multiplyScalar(e%2==0?1:.9)});let h=Ev(.5,.29000000000000004,.05,d).map(e=>e.applyMatrix4(f)),g=Ev(.5,.29000000000000004,.05,.14).map(e=>e.applyMatrix4(f)),_=new R(0,.14,0).applyMatrix4(f);for(let e=0;e<m.length;e++){let t=(e+1)%m.length;n.quad(m[e],h[e],h[t],m[t],a),n.quad(g[e],g[t],h[t],h[e],s),n.tri(g[e],_,g[t],s)}let v=new gr().makeTranslation(0,d,-.34).multiply(new gr().makeRotationX(-1.95)).multiply(new gr().makeTranslation(0,0,u));ey(n,{halfX:l,halfZ:u,y0:0,y1:.1,chamfer:.07,taper:.94,transform:f.clone().multiply(v),side:(e,t)=>t.copy(r).multiplyScalar(e%2==0?.96:.86),top:i,bottom:s});for(let e of[-.3,.3])ey(n,{halfX:.05,halfZ:.018,y0:0,y1:.1,chamfer:.01,transform:f.clone().multiply(new gr().makeTranslation(e,.33,.35200000000000004)),side:(e,t)=>t.copy(a),top:a});let y=(e,t)=>{let r=.07,i=[],o=[];for(let t=0;t<6;t++){let n=t/6*V;i.push(new R(Math.cos(n)*r,0,Math.sin(n)*r).applyMatrix4(e)),o.push(new R(Math.cos(n)*r,.3,Math.sin(n)*r).applyMatrix4(e))}let s=new R(0,-.015,0).applyMatrix4(e),c=new R(0,.315,0).applyMatrix4(e),l=new z;for(let e=0;e<6;e++){let r=(e+1)%6;l.copy(t).multiplyScalar(.82+.18*(e*2%3)*.5),n.quad(i[e],o[e],o[r],i[r],l),n.tri(o[e],c,o[r],a),n.tri(i[r],s,i[e],a)}},b=i.clone().lerp(r,.3);y(f.clone().multiply(new gr().makeTranslation(-.22,.16,-.06)),b),y(f.clone().multiply(new gr().makeTranslation(.06,.16,.08)),b),y(new gr().makeTranslation(.95+t()*.2,.05,.35).multiply(new gr().makeRotationFromEuler(new Er(Math.PI/2,0,x0(t,.3,1.1)))),b.clone().lerp(c,.3));let x=n.build(),S=fv({roughness:.8,side:2}),C=new vs(x,S);C.castShadow=!0,C.receiveShadow=!0;let w=new _i;return w.name=`supply-crate`,w.add(C),{object:w,colliders:[{id:`case`,kind:`box`,x:0,z:-.1,halfX:.6,halfZ:.5,rotation:0,top:.6}],anchors:{lid:new R(0,.75,-.55)},dispose(){x.dispose(),S.dispose()}}}function ny(e){let t=y0(e),n=new dv,r=new z(Tv.hull),i=new z(Tv.hullDark),a=new z(Tv.rust),o=new z(Tv.scorch),s=x0(t,.25,.4),c=[new R(0,-.5,0),new R(.03,.7,-.02),new R(.1,1.5,-.08),new R(.1+s,2,-.2),new R(.1+s*2.1,2.28,-.32)];n.tube(c,[.075,.065,.058,.05,.04],5,(e,t,n)=>n.copy(t%2==0?r:i).lerp(o,e<.25?.5:0).lerp(a,e>.55&&e<.75?.45:0));let l=c[2].clone().add(new R(0,.12,0));n.tube([new R(l.x-.16,l.y-.02,l.z+.02),l.clone(),new R(l.x+.17,l.y+.03,l.z-.02)],[.028,.03,.022],4,(e,t,n)=>n.copy(i)),ey(n,{halfX:.26,halfZ:.2,y0:-.12,y1:.05,chamfer:.06,transform:new gr().makeRotationFromEuler(new Er(.12,.5,-.1)),side:(e,t)=>t.copy(i).multiplyScalar(e%2==0?1.1:.9),top:r.clone().lerp(new z(Tv.sand),.3)});let u=n.build(),d=fv({roughness:.75,side:2}),f=new vs(u,d);f.castShadow=!0,f.receiveShadow=!0;let p=new _i;return p.name=`tether-spar`,p.add(f),{object:p,colliders:[{id:`spar`,kind:`circle`,x:.05,z:-.04,radius:.22,top:2.28}],anchors:{tie:l,top:c[c.length-1].clone()},dispose(){u.dispose(),d.dispose()}}}function ry(e,t,n=1.3,r=.26){let i=y0(t),a=[],o=[],s=[],c=[],l=new z(tv),u=new z(nv),d=new z,f=x0(i,.78,.9),p=x0(i,.98,1.08);for(let e=0;e<=12;e++){let t=e/12,i=.25+.75*Math.min(1,t*3.5);for(let e=0;e<3;e++){let c=(e-1)*.5*r*i,m=e===0?f:e===2?p:(f+p)*.5+.05,h=t*n*iy(t,m);a.push(c,-h,0),d.copy(l).lerp(u,.15+.5*t*t+(e===1?.08:0)),o.push(d.r,d.g,d.b),s.push(0)}}for(let e=0;e<12;e++)for(let t=0;t<2;t++){let n=e*3+t;c.push(n,n+3,n+1,n+1,n+3,n+4)}let m=a.length/3;for(let e=0;e<2;e++)for(let t=0;t<5;t++){let n=t/5*V,r=e===0?.075:.06;a.push(Math.cos(n)*r,e===0?-.05:.05,Math.sin(n)*r),d.copy(u).lerp(l,t%2==0?.5:.15),o.push(d.r,d.g,d.b),s.push(1)}for(let e=0;e<5;e++){let t=m+e,n=m+(e+1)%5;c.push(t,t+5,n,n,t+5,n+5)}let h=new xo;h.setAttribute(`position`,new co(a,3)),h.setAttribute(`color`,new co(o,3)),h.setAttribute(`aRigid`,new co(s,1)),h.setIndex(c),h.computeVertexNormals(),h.boundingSphere=new po(new R(0,0,0),n*1.25),h.boundingBox=new ma(new R(-n*1.25,-n*1.25,-n*1.25),new R(n*1.25,n*1.25,n*1.25));let g=new Cu({vertexColors:!0,flatShading:!0,roughness:.92,metalness:0,side:2});g.onBeforeCompile=t=>{t.uniforms.uTime=e.uTime,t.uniforms.uWindDir=e.uWindDir,t.uniforms.uWindStrength=e.uWindStrength,t.uniforms.uGust=e.uGust,t.uniforms.uFabricLength={value:n},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aRigid;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform float uFabricLength;`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3( position );
if ( aRigid < 0.5 ) {
	float fs = -position.y;
	float fk = fs / uFabricLength;
	vec3 fWind = vec3( uWindDir.x, 0.0, uWindDir.y );
	vec3 fSide = vec3( -uWindDir.y, 0.0, uWindDir.x );
	float fLift = clamp( uWindStrength * 1.5 + uGust * 0.6, 0.0, 1.3 );
	float fAngle = fLift * ( 0.9 + 0.22 * sin( uTime * 1.7 + fs * 2.1 ) ) * ( 1.0 - 0.32 * fk );
	vec3 fAlong = fWind * sin( fAngle ) - vec3( 0.0, 1.0, 0.0 ) * cos( fAngle );
	vec3 fUp = fWind * cos( fAngle ) + vec3( 0.0, 1.0, 0.0 ) * sin( fAngle );
	float fWave = sin( uTime * ( 2.4 + 6.0 * fLift ) - fs * 5.5 );
	float fTwist = sin( uTime * ( 1.3 + 2.5 * fLift ) + fs * 3.1 );
	transformed = fAlong * fs
		+ fSide * position.x * ( 1.0 - 0.25 * fLift * abs( fWave ) )
		+ fUp * ( fWave * 0.07 * fk * ( 0.15 + fLift ) + position.x * fTwist * 0.6 * fk * ( 0.1 + fLift ) )
		+ fSide * fTwist * 0.05 * fk * ( 0.2 + fLift );
}`)},g.customProgramCacheKey=()=>`lw-torn-fabric`;let _=new vs(h,g);return _.name=`torn-fabric`,_.castShadow=!1,_.receiveShadow=!0,{mesh:_,dispose(){h.dispose(),g.dispose()}}}function iy(e,t){let n=Math.max(0,(e-.7)/.3);return 1+(t-1)*n*n}function ay(e,t,n,r,i,a,o){let s=i-n,c=a-r,l=s*s+c*c,u=l>0?((e-n)*s+(t-r)*c)/l:0;u=U(u);let d=n+s*u,f=r+c*u,p=e-d,m=t-f;o.distance=Math.sqrt(p*p+m*m),o.t=u,o.side=c*(e-n)-s*(t-r)>=0?1:-1}var oy=(e,t,n)=>1-G(t,n,e);function sy(e,t,n,r){let i=T0(e),a=Math.sin(t),o=Math.cos(t);return(e,t)=>{let s=(e*a+t*o)/n,c=(e*o-t*a)/r;return i(s,c)*.8+i(s*1.9+17.1,c*2.1-9.3)*.2}}var cy={distance:0,t:0,side:1};function ly(e,t,n,r,i){switch(e.type){case`ridge`:{let a=e.points,o=1/0,s=1,c=0,l=0,u=0;for(let e=0;e<a.length-1;e++){let r=a[e],i=a[e+1],d=Math.hypot(i[0]-r[0],i[1]-r[1]);ay(t,n,r[0],r[1],i[0],i[1],cy),cy.distance<o&&(o=cy.distance,s=cy.side,c=l+cy.t*d),u=l+=d}let d=s>0?e.widthLeft:e.widthRight;if(o>=d)return r;let f=.5+.5*Math.cos(Math.PI*o/d),p=e.height;return e.variation&&(p*=1+e.variation*i(c/55+(e.variationPhase??0),3.7)),e.taper&&e.taper>0&&(p*=G(0,e.taper,c)*G(0,e.taper,u-c)),r+p*f}case`trench`:{ay(t,n,e.from[0],e.from[1],e.to[0],e.to[1],cy);let i=e.width*.5,a=i*2.2;if(cy.distance>=a)return r;let o=W(e.depthStart,e.depthEnd,cy.t),s=cy.distance/i,c=s<1?.5+.5*Math.cos(Math.PI*s):0,l=e.berm?e.berm*Math.exp(-((s-1.15)*(s-1.15))/.12)*U(o/.6):0;return r-o*c+l}case`flatten`:{let i=Math.hypot(t-e.x,n-e.z),a=e.radius+e.falloff;if(i>=a)return r;let o=oy(i,e.radius,a)*(e.strength??1);return W(r,e.height??r,o)}case`raise`:{let i=Math.hypot(t-e.x,n-e.z),a=e.radius+e.falloff;return i>=a?r:r+e.amount*oy(i,e.radius,a)}case`crater`:{let i=Math.hypot(t-e.x,n-e.z)/e.radius;if(i>=1.8)return r;let a=i<1?-e.depth*(1-i*i):0,o=e.rim*Math.exp(-((i-1)*(i-1))/.08);return r+a+o}case`custom`:return e.apply(t,n,r)}}var uy=class{group=new _i;material;triangleCount=0;chunkCount=0;levels=[];layers=[];features;flattenHeights=new Map;crestNoise;surfaceFn;ownsMaterial;geometries=[];constructor(e){this.group.name=`terrain`,this.features=e.features??[],this.surfaceFn=e.surface,this.crestNoise=T0(e.seed^5370206),this.ownsMaterial=!e.material,this.material=e.material??new Cu({vertexColors:!0,flatShading:!1,roughness:1,metalness:0}),e.layers.forEach((t,n)=>{let r=t.rotation??0;this.layers.push({layer:t,noise:T0(e.seed+n*7919+13),warpNoise:t.warp?T0(e.seed+n*104729+71):null,cos:Math.cos(r),sin:Math.sin(r)})});for(let e of this.features)e.type===`flatten`&&e.height===void 0&&this.flattenHeights.set(e,this.baseHeight(e.x,e.z));this.buildLevels(e),this.paintLevels(e),this.stitch(),this.buildMeshes(e)}heightAt(e,t){let n=this.levels;for(let r=0;r<n.length;r++){let i=n[r];if(e>=i.minX&&e<=i.maxX&&t>=i.minZ&&t<=i.maxZ)return this.sampleLevel(i,e,t)}let r=n[n.length-1];return this.sampleLevel(r,H(e,r.minX,r.maxX),H(t,r.minZ,r.maxZ))}normalAt(e,t,n){let r=1.2,i=this.heightAt(e+r,t)-this.heightAt(e-r,t),a=this.heightAt(e,t+r)-this.heightAt(e,t-r);return n.set(-i,2*r,-a).normalize()}surfaceAt(e,t){if(!this.surfaceFn)return`sand`;let n=1.2,r=this.heightAt(e,t),i=this.heightAt(e+n,t)-this.heightAt(e-n,t),a=this.heightAt(e,t+n)-this.heightAt(e,t-n),o=2*n/Math.sqrt(i*i+a*a+4*n*n);return this.surfaceFn(e,t,r,1-o)}analyticHeightAt(e,t){let n=this.baseHeight(e,t);for(let r=0;r<this.features.length;r++){let i=this.features[r];if(i.type===`flatten`&&i.height===void 0){let r=Math.hypot(e-i.x,t-i.z),a=i.radius+i.falloff;if(r<a){let e=oy(r,i.radius,a)*(i.strength??1);n=W(n,this.flattenHeights.get(i)??n,e)}}else n=ly(i,e,t,n,this.crestNoise)}return n}dispose(){for(let e of this.geometries)e.dispose();this.geometries.length=0,this.ownsMaterial&&this.material.dispose(),this.group.clear()}baseHeight(e,t){let n=0;for(let r=0;r<this.layers.length;r++){let i=this.layers[r],a=i.layer,o=a.mask?a.mask(e,t):1;if(o<=0)continue;let s=e,c=t;if(i.warpNoise&&a.warp){let n=a.wavelength*1.7;s+=i.warpNoise(e/n,t/n)*a.warp,c+=i.warpNoise(e/n+31.4,t/n-12.7)*a.warp}let l=(s*i.cos-c*i.sin)/(a.wavelength*(a.stretch??1)),u=(s*i.sin+c*i.cos)/a.wavelength,d=a.octaves??4,f=a.kind===`ridged`?ev(i.noise,l,u,d,a.lacunarity??2,a.gain??.5):E0(i.noise,l,u,d,a.lacunarity??2,a.gain??.5);a.power&&a.power!==1&&(f=Math.sign(f)*Math.abs(f)**+a.power),n+=f*a.amplitude*o}return n}buildLevels(e){let t=e.levels;if(t.length===0)throw Error(`Terrain needs at least one level`);let n=t.map(e=>({...e}));for(let e=n.length-1;e>=0;e--){let t=e<n.length-1?n[e+1].cell:n[e].cell,r=n[e];if(r.minX=Math.floor(r.minX/t)*t,r.maxX=Math.ceil(r.maxX/t)*t,r.minZ=Math.floor(r.minZ/t)*t,r.maxZ=Math.ceil(r.maxZ/t)*t,e<n.length-1){let i=n[e+1];r.minX=Math.max(r.minX,Math.ceil(i.minX/t)*t+t),r.maxX=Math.min(r.maxX,Math.floor(i.maxX/t)*t-t),r.minZ=Math.max(r.minZ,Math.ceil(i.minZ/t)*t+t),r.maxZ=Math.min(r.maxZ,Math.floor(i.maxZ/t)*t-t)}}for(let e of n){let t=Math.round((e.maxX-e.minX)/e.cell),n=Math.round((e.maxZ-e.minZ)/e.cell),r=new Float32Array((t+1)*(n+1));for(let i=0;i<=n;i++){let n=e.minZ+i*e.cell;for(let a=0;a<=t;a++)r[i*(t+1)+a]=this.analyticHeightAt(e.minX+a*e.cell,n)}this.levels.push({minX:e.minX,minZ:e.minZ,maxX:e.minX+t*e.cell,maxZ:e.minZ+n*e.cell,cell:e.cell,nx:t,nz:n,chunkCells:e.chunkCells??48,heights:r,colors:new Float32Array((t+1)*(n+1)*3)})}}paintLevels(e){let t={x:0,z:0,height:0,nx:0,ny:1,nz:0,slope:0,hollow:0,cell:1},n=new z,r=e.hollowRadius??7;for(let i of this.levels){let{nx:a,nz:o,cell:s,heights:c,colors:l}=i,u=a+1,d=Math.max(1,Math.round(r/s)),f=(e,t)=>c[H(t,0,o)*u+H(e,0,a)];t.cell=s;for(let r=0;r<=o;r++)for(let o=0;o<=a;o++){let a=c[r*u+o],p=(f(o+1,r)-f(o-1,r))/(2*s),m=(f(o,r+1)-f(o,r-1))/(2*s),h=1/Math.sqrt(p*p+m*m+1),g=(f(o+d,r)+f(o-d,r)+f(o,r+d)+f(o,r-d)+f(o+d,r+d)+f(o-d,r-d)+f(o+d,r-d)+f(o-d,r+d))/8;t.x=i.minX+o*s,t.z=i.minZ+r*s,t.height=a,t.nx=-p*h,t.ny=h,t.nz=-m*h,t.slope=1-h,t.hollow=g-a,e.paint(t,n);let _=(r*u+o)*3;l[_]=n.r,l[_+1]=n.g,l[_+2]=n.b}}}stitch(){for(let e=0;e<this.levels.length-1;e++){let t=this.levels[e],n=this.levels[e+1],r=t.nx+1,i=(e,i)=>{let a=t.minX+e*t.cell,o=t.minZ+i*t.cell,s=i*r+e;t.heights[s]=this.sampleLevel(n,a,o),this.sampleColor(n,a,o,t.colors,s*3)};for(let e=0;e<=t.nx;e++)i(e,0),i(e,t.nz);for(let e=1;e<t.nz;e++)i(0,e),i(t.nx,e)}}sampleLevel(e,t,n){let r=(t-e.minX)/e.cell,i=(n-e.minZ)/e.cell,a=Math.floor(r),o=Math.floor(i);a<0?a=0:a>=e.nx&&(a=e.nx-1),o<0?o=0:o>=e.nz&&(o=e.nz-1);let s=U(r-a),c=U(i-o),l=e.nx+1,u=e.heights,d=o*l+a,f=u[d],p=u[d+1],m=u[d+l],h=u[d+l+1];return a+o&1?s>=c?f+s*(p-f)+c*(h-p):f+c*(m-f)+s*(h-m):s+c<=1?f+s*(p-f)+c*(m-f):h+(1-s)*(m-h)+(1-c)*(p-h)}sampleColor(e,t,n,r,i){let a=(t-e.minX)/e.cell,o=(n-e.minZ)/e.cell,s=H(Math.floor(a),0,e.nx-1),c=H(Math.floor(o),0,e.nz-1),l=U(a-s),u=U(o-c),d=e.nx+1,f=e.colors,p=(c*d+s)*3,m=p+3,h=p+d*3,g=h+3;for(let e=0;e<3;e++){let t=W(f[p+e],f[m+e],l),n=W(f[h+e],f[g+e],l);r[i+e]=W(t,n,u)}}buildMeshes(e){let t=e.facetJitter??.012,n=H(e.facetSoftness??0,0,1),r=T0(e.seed^49734321);for(let i=0;i<this.levels.length;i++){let a=this.levels[i],o=i>0?this.levels[i-1]:null,s=a.chunkCells,c=a.nx+1;for(let l=0;l<a.nz;l+=s)for(let u=0;u<a.nx;u+=s){let d=Math.min(u+s,a.nx),f=Math.min(l+s,a.nz),p=0;for(let e=l;e<f;e++)for(let t=u;t<d;t++)o&&this.cellInside(a,t,e,o)||p++;if(p===0)continue;let m=new Float32Array(p*18),h=new Float32Array(p*18),g=new Float32Array(p*18),_=0,v=(e,o,s)=>{let l=a.heights,u=a.colors,d=a.minX+e%c*a.cell,f=a.minZ+Math.floor(e/c)*a.cell,p=a.minX+o%c*a.cell,v=a.minZ+Math.floor(o/c)*a.cell,y=a.minX+s%c*a.cell,b=a.minZ+Math.floor(s/c)*a.cell,x=l[e],S=l[o],C=l[s],w=p-d,T=S-x,E=v-f,D=y-d,O=C-x,k=b-f,A=T*k-E*O,ee=E*D-w*k,j=w*O-T*D,te=1/Math.sqrt(A*A+ee*ee+j*j);A*=te,ee*=te,j*=te;let M=1+t*r((d+p+y)*.131+i*9.1,(f+v+b)*.131-i*4.3),ne=[d,p,y],N=[x,S,C],re=[f,v,b],ie=[e,o,s];for(let e=0;e<3;e++){m[_]=ne[e],m[_+1]=N[e],m[_+2]=re[e];let t=A,r=ee,i=j;if(n>0){let o=ie[e]%c,s=Math.floor(ie[e]/c),u=o>0?o-1:o,d=o<a.nx?o+1:o,f=s>0?s-1:s,p=s<a.nz?s+1:s,m=-(l[s*c+d]-l[s*c+u])/((d-u)*a.cell),h=-(l[p*c+o]-l[f*c+o])/((p-f)*a.cell),g=1/Math.sqrt(m*m+1+h*h);t=A+(m*g-A)*n,r=ee+(g-ee)*n,i=j+(h*g-j)*n;let _=1/Math.sqrt(t*t+r*r+i*i);t*=_,r*=_,i*=_}h[_]=t,h[_+1]=r,h[_+2]=i;let o=ie[e]*3;g[_]=u[o]*M,g[_+1]=u[o+1]*M,g[_+2]=u[o+2]*M,_+=3}};for(let e=l;e<f;e++)for(let t=u;t<d;t++){if(o&&this.cellInside(a,t,e,o))continue;let n=e*c+t,r=n+1,i=n+c,s=i+1;t+e&1?(v(n,i,s),v(n,s,r)):(v(n,i,r),v(r,i,s))}let y=new xo;y.setAttribute(`position`,new ao(m,3)),y.setAttribute(`normal`,new ao(h,3)),y.setAttribute(`color`,new ao(g,3)),y.computeBoundingBox(),y.computeBoundingSphere(),this.geometries.push(y);let b=new vs(y,this.material);b.name=`terrain-L${i}-${u}-${l}`,b.receiveShadow=!0,b.castShadow=e.castShadow??!1,b.matrixAutoUpdate=!1,this.group.add(b),this.triangleCount+=p*2,this.chunkCount++}}}cellInside(e,t,n,r){let i=e.minX+(t+.5)*e.cell,a=e.minZ+(n+.5)*e.cell;return i>r.minX&&i<r.maxX&&a>r.minZ&&a<r.maxZ}};function dy(e){return new uy(e)}function fy(e,t,n){let r=n.speed??1;e.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uWindDir=t.uWindDir,e.uniforms.uWindStrength=t.uWindStrength,e.uniforms.uGust=t.uGust,e.uniforms.uSwayAmount={value:n.amount},e.uniforms.uSwaySpeed={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSway;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform float uSwayAmount;
uniform float uSwaySpeed;`).replace(`#include <project_vertex>`,`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
{
	vec4 swayWorld = modelMatrix * mvPosition;
	float swayPhase = swayWorld.x * 0.37 + swayWorld.z * 0.29;
	float swayFlutter = sin( uTime * 2.3 * uSwaySpeed + swayPhase ) * 0.6
		+ sin( uTime * 5.1 * uSwaySpeed + swayPhase * 1.7 ) * 0.4;
	float swayLean = uWindStrength * ( 0.6 + 0.4 * swayFlutter ) + uGust * 0.45;
	float swayReach = swayLean * aSway * uSwayAmount;
	swayWorld.xz += uWindDir * swayReach;
	swayWorld.y -= swayReach * swayReach * 0.6;
	mvPosition = viewMatrix * swayWorld;
}
gl_Position = projectionMatrix * mvPosition;`)},e.customProgramCacheKey=()=>`lw-sway-${n.amount.toFixed(3)}-${r.toFixed(2)}`,e.needsUpdate=!0}function py(e,t,n){let r=y0(e),i=new dv,a=new z(t.cap),o=new z(t.capDark),s=new z(t.stalk),c=new z,l=.22*(1-n*.45),u=.022+n*.01,d=.085+n*.05,f=.06-n*.02,p=x0(r,-.03,.03),m=x0(r,-.03,.03),h=e=>e/l*(e/l)*l,g=[],_=[];for(let e=0;e<4;e++){let t=e/4*V+.4;g.push(new R(Math.cos(t)*u*1.5,-.04,Math.sin(t)*u*1.5)),_.push(new R(p+Math.cos(t)*u,l-f,m+Math.sin(t)*u))}for(let e=0;e<4;e++){let t=(e+1)%4;c.copy(s).multiplyScalar(.88+.12*(e&1)),i.tri(g[t],g[e],_[e],c,0,0,h(_[e].y)),i.tri(g[t],_[e],_[t],c,0,h(_[e].y),h(_[t].y))}let v=[],y=new R(p+x0(r,-.012,.012),l,m+x0(r,-.012,.012)),b=new R(p,l-f*.75,m);for(let e=0;e<6;e++){let t=e/6*V+r()*.3,n=d*x0(r,.85,1.1);v.push(new R(p+Math.cos(t)*n,l-f+x0(r,-.01,.008),m+Math.sin(t)*n))}for(let e=0;e<6;e++){let t=(e+1)%6;c.copy(a).lerp(o,.2+.5*(e*5%3)*.5),i.tri(v[t],v[e],y,c,h(v[t].y),h(v[e].y),h(y.y)),c.copy(s).multiplyScalar(.7),i.tri(v[e],v[t],b,c,h(v[e].y),h(v[t].y),h(b.y))}return i.build(`aSway`)}function my(e,t,n){let r=y0(e),i=new dv,a=new z(t.blade),o=new z(t.bladeDark),s=new z(t.bladeTip),c=new z;for(let e=0;e<n;e++){let t=e/n*V+x0(r,-.4,.4),l=x0(r,.15,.75),u=x0(r,.28,.55)*(e===0?1.15:1),d=x0(r,.018,.034),f=Math.sin(t),p=Math.cos(t),m=new R(f*.02,-.03,p*.02),h=u*.55*Math.cos(l*.6),g=u*.55*Math.sin(l*.6)+.02,_=h+u*.45*Math.cos(l*1.5),v=g+u*.45*Math.sin(l*1.5),y=new R(f*g,h,p*g),b=new R(f*v,_,p*v),x=p*d,S=-f*d,C=new R(m.x-x,m.y,m.z-S),w=new R(m.x+x,m.y,m.z+S),T=new R(y.x-x*.8,y.y,y.z-S*.8),E=new R(y.x+x*.8,y.y,y.z+S*.8),D=h/.5*h,O=_/.5*_+v*.3;c.copy(o).lerp(a,.4+.5*r()),i.tri(C,w,E,c,0,0,D),i.tri(C,E,T,c,0,D,D),c.lerp(s,.55),i.tri(T,E,b,c,D,D,O)}return i.build(`aSway`)}var hy=3,gy=2,_y=class{group=new _i;instanceCount=0;triangleCount=0;geometries=[];materials=[];meshes=[];constructor(e){this.group.name=`vegetation`;let t=y0(e.seed),n=e.density??1,r=[];for(let t=0;t<hy;t++)r.push(py(e.seed+101*t,e.colors,t/2));let i=[];for(let t=0;t<gy;t++)i.push(my(e.seed+733*t,e.colors,5+t*2));this.geometries.push(...r,...i);let a=new Cu({vertexColors:!0,flatShading:!0,roughness:.85});fy(a,e.windUniforms,{amount:.22,speed:.8});let o=new Cu({vertexColors:!0,flatShading:!0,roughness:1,side:2});fy(o,e.windUniforms,{amount:.5,speed:1.3}),this.materials.push(a,o);let s=r.map(()=>[]),c=i.map(()=>[]),l=new R,u=new bn,d=new Er(0,0,0,`YXZ`),f=new R;for(let r of e.clusters){let i=r.kind===`mushroom`?s:c,a=r.scale??1;for(let o=0;o<r.count;o++){let s=t()*V,c=t()**.7*r.radius,p=Math.floor(t()*i.length),m=W(.6,1.5,t()*t())*a,h=t()*V,g=x0(t,-.16,.16),_=t();if(o>0&&_>n)continue;let v=r.x+Math.cos(s)*c,y=r.z+Math.sin(s)*c;l.set(v,e.terrain.heightAt(v,y),y),d.set(g,h,g*.6),u.setFromEuler(d),f.setScalar(m),i[p].push(new gr().compose(l,u,f))}}let p=(e,t,n,r,i)=>{e.forEach((e,a)=>{let o=t[a];if(o.length===0)return;let s=new rc(e,n,o.length);o.forEach((e,t)=>s.setMatrixAt(t,e)),s.instanceMatrix.needsUpdate=!0,s.computeBoundingBox(),s.computeBoundingSphere(),s.castShadow=r,s.receiveShadow=!0,s.matrixAutoUpdate=!1,s.name=`${i}-${a}`,this.meshes.push(s),this.group.add(s),this.instanceCount+=o.length,this.triangleCount+=e.getAttribute(`position`).count/3*o.length})};p(r,s,a,!0,`mushroom`),p(i,c,o,!1,`tuft`)}dispose(){for(let e of this.meshes)e.dispose();for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();this.meshes.length=0,this.group.clear()}},vy=e=>new z(e),yy=(e,t,n,r=1)=>vy(e).lerp(vy(t),n).multiplyScalar(r),by=e=>(t,n,r)=>{r.copy(e)},q=(e,t,n)=>new R(e,t,n),J=(e,t,n)=>t+(n-t)*e();function xy(e,t=0){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Sy(e,t=new R){t.set(0,0,0);for(let n of e)t.add(n);return t.multiplyScalar(1/e.length)}function Cy(e,t,n){let r=new R,i=new R,a=new R,o=e.length,s=n?o:o-1;for(let n=0;n<s;n++)i.subVectors(e[n],t),a.subVectors(e[(n+1)%o],t),r.add(i.cross(a));return r}function wy(e,t){let n=Sy(e);return e.map(e=>e.clone().sub(n).multiplyScalar(t).add(n))}function Ty(e,t,n,r,i=0){for(let a of e)a.x+=(t()-.5)*2*n,a.y+=(t()-.5)*2*n,a.z+=(t()-.5)*2*n,r&&a.addScaledVector(r,(t()-.5)*2*i);return e}var Ey=new R,e2=new R,t2=new R,n2=new R,r2=new R,i2=new R,a2=new R,o2=new R,s2=new R,c2=new R,l2=new R,u2=new R,d2=new z,f2=new R,p2=new R,m2=new R,h2=class{pos=[];rgb=[];matrix=new gr;transformed=!1;rng;skyShade;faceJitter;dust;constructor(e){this.rng=e.rng,this.skyShade=e.skyShade??.14,this.faceJitter=e.faceJitter??.05,this.dust=e.dust??null}get triangles(){return this.pos.length/9}setTransform(e){return e?(this.matrix.copy(e),this.transformed=!0):(this.matrix.identity(),this.transformed=!1),this}jitter(){return 1+(this.rng()-.5)*2*this.faceJitter}pushVertex(e,t){let n=d2.r*t,r=d2.g*t,i=d2.b*t,a=this.dust;if(a){let t=e.y/a.height,o=a.amount*(t<=0?1:t>=1?0:1-t);o>0&&(n+=(a.color.r-n)*o,r+=(a.color.g-r)*o,i+=(a.color.b-i)*o)}this.pos.push(e.x,e.y,e.z),this.rgb.push(n,r,i)}pushTri(e,t,n,r){r2.copy(e),i2.copy(t),a2.copy(n),this.transformed&&(r2.applyMatrix4(this.matrix),i2.applyMatrix4(this.matrix),a2.applyMatrix4(this.matrix)),Ey.subVectors(i2,r2),e2.subVectors(a2,r2),o2.crossVectors(Ey,e2);let i=o2.length();if(i<1e-9)return;let a=(1+this.skyShade*o2.y/i)*r;this.pushVertex(r2,a),this.pushVertex(i2,a),this.pushVertex(a2,a)}tri(e,t,n,r){Ey.subVectors(t,e),e2.subVectors(n,e),t2.crossVectors(Ey,e2);let i=t2.length();i<1e-9||(t2.multiplyScalar(1/i),n2.copy(e).add(t).add(n).multiplyScalar(1/3),r(n2,t2,d2),this.pushTri(e,t,n,this.jitter()))}quad(e,t,n,r,i){Ey.subVectors(n,e),e2.subVectors(r,t),t2.crossVectors(Ey,e2);let a=t2.length();if(a<1e-9)return;t2.multiplyScalar(1/a),n2.copy(e).add(t).add(n).add(r).multiplyScalar(.25),i(n2,t2,d2);let o=this.jitter();this.pushTri(e,t,n,o),this.pushTri(e,n,r,o)}quadDouble(e,t,n,r,i){this.quad(e,t,n,r,i),this.quad(r,n,t,e,i)}triOut(e,t,n,r,i,a=!1){s2.subVectors(t,e),c2.subVectors(n,e),l2.crossVectors(s2,c2),u2.copy(e).add(t).add(n).multiplyScalar(1/3).sub(r),l2.dot(u2)<0===a?this.tri(e,t,n,i):this.tri(e,n,t,i)}quadOut(e,t,n,r,i,a,o=!1){s2.subVectors(n,e),c2.subVectors(r,t),l2.crossVectors(s2,c2),u2.copy(e).add(t).add(n).add(r).multiplyScalar(.25).sub(i),l2.dot(u2)<0===o?this.quad(e,t,n,r,a):this.quad(e,r,n,t,a)}loft(e,t,n={}){let r=e.length;if(r<2)return;let i=!n.open,a=e.map(e=>Sy(e)),o=e.map((e,t)=>Cy(e,a[t],i)),s=[],c=new R,l=new R;for(let e=0;e<r-1;e++){c.subVectors(a[e+1],a[e]),l.addVectors(o[e],o[e+1]);let t=c.lengthSq()<1e-10?0:l.dot(c);s.push(t>0?1:t<0?-1:0)}for(let e=1;e<s.length;e++)s[e]===0&&(s[e]=s[e-1]);for(let e=s.length-2;e>=0;e--)s[e]===0&&(s[e]=s[e+1]);let u=n.inward??!1;for(let i=0;i<r-1;i++){let r=e[i],a=e[i+1],o=r.length,c=n.open?o-1:o,l=s[i]>=0!==u;for(let e=0;e<c;e++){if(n.skip?.(i,e))continue;let s=(e+1)%o,c=n.facePaint?.(i,e)??t;l?this.quad(r[e],r[s],a[s],a[e],c):this.quad(r[e],a[e],a[s],r[s],c)}}let d=n.capPaint??t,f=s.length-1;n.capStart&&this.fan(e[0],a[0],d,s[0]>=0!==u),n.capEnd&&this.fan(e[r-1],a[r-1],d,s[f]<0!==u)}fan(e,t,n,r){let i=e.length;for(let a=0;a<i;a++){let o=(a+1)%i;r?this.tri(t,e[o],e[a],n):this.tri(t,e[a],e[o],n)}}cap(e,t,n,r,i=!1){let a=Sy(e),o=new R().subVectors(a,n);o.lengthSq()<1e-10&&o.subVectors(t,n),this.fan(e,t,r,Cy(e,a,!0).dot(o)<0!==i)}shell(e,t,n,r,i,a={}){this.loft(e,n,a),this.loft(t,r,{skip:a.skip,open:a.open,inward:!0});let o=e.length-1,s=e[0].length,c=a.open?s-1:s,l=(e,t)=>{if(e<0)return!a.capStart;if(e>=o)return!a.capEnd;if(t<0||t>=c){if(a.open)return!0;t=(t+s)%s}return a.skip?a.skip(e,t):!1},u=new R;for(let n=0;n<o;n++)for(let r=0;r<c;r++){if(l(n,r))continue;let a=(r+1)%s,o=e[n][r],c=e[n][a],d=e[n+1][a],f=e[n+1][r];u.copy(o).add(c).add(d).add(f).multiplyScalar(.25),l(n-1,r)&&this.quadOut(o,c,t[n][a],t[n][r],u,i),l(n+1,r)&&this.quadOut(f,d,t[n+1][a],t[n+1][r],u,i),l(n,r-1)&&this.quadOut(o,f,t[n+1][r],t[n][r],u,i),l(n,r+1)&&this.quadOut(c,d,t[n+1][a],t[n][a],u,i)}}frame(e,t,n,r,i,a){let o=r/2,s=e.length,c=e.map(e=>e.clone().addScaledVector(n,-o)),l=e.map(e=>e.clone().addScaledVector(n,o)),u=t.map(e=>e.clone().addScaledVector(n,-o)),d=t.map(e=>e.clone().addScaledVector(n,o)),f=Sy(e),p=a?a[0]:0,m=a?a[1]:s;for(let e=0;e<m;e++){let t=(p+e)%s,n=(t+1)%s;this.quadOut(c[t],c[n],u[n],u[t],f,i),this.quadOut(l[t],l[n],d[n],d[t],f,i),this.quadOut(u[t],u[n],d[n],d[t],f,i,!0),this.quadOut(c[t],c[n],l[n],l[t],f,i)}if(a&&m<s){let n=p%s,r=(n+1)%s,a=(p+m)%s,o=(a-1+s)%s,f=new R().addVectors(e[r],t[r]).multiplyScalar(.5),h=new R().addVectors(e[o],t[o]).multiplyScalar(.5);this.quadOut(c[n],u[n],d[n],l[n],f,i),this.quadOut(c[a],u[a],d[a],l[a],h,i)}}strut(e,t,n,r,i,a,o=0,s=!0){let c=new R().subVectors(t,e);if(c.lengthSq()<1e-10)return;c.normalize();let l=Math.abs(c.y)>.9?q(1,0,0):q(0,1,0),u=new R().crossVectors(l,c).normalize(),d=new R().crossVectors(c,u),f=[],p=[];for(let a=0;a<i;a++){let s=o+a/i*V,c=Math.cos(s),l=Math.sin(s);f.push(e.clone().addScaledVector(u,c*n).addScaledVector(d,l*n)),p.push(t.clone().addScaledVector(u,c*r).addScaledVector(d,l*r))}this.loft([f,p],a,{capStart:s,capEnd:s})}beam(e,t,n,r,i,a){let o=new R().subVectors(t,e);if(o.lengthSq()<1e-10)return;o.normalize();let s=a??(Math.abs(o.y)>.9?q(1,0,0):q(0,1,0)),c=new R().crossVectors(s,o);c.lengthSq()<1e-8&&c.set(1,0,0),c.normalize();let l=new R().crossVectors(o,c),u=e=>[e.clone().addScaledVector(c,n/2).addScaledVector(l,r/2),e.clone().addScaledVector(c,-n/2).addScaledVector(l,r/2),e.clone().addScaledVector(c,-n/2).addScaledVector(l,-r/2),e.clone().addScaledVector(c,n/2).addScaledVector(l,-r/2)];this.loft([u(e),u(t)],i,{capStart:!0,capEnd:!0})}tube(e,t,n,r,i={capStart:!0,capEnd:!0}){let a=e.length;if(a<2)return;let o=[],s=new R,c=new R,l=new R;for(let r=0;r<a;r++){if(s.subVectors(e[Math.min(a-1,r+1)],e[Math.max(0,r-1)]).normalize(),r===0){let e=Math.abs(s.y)>.9?q(1,0,0):q(0,1,0);c.crossVectors(e,s).normalize()}else c.addScaledVector(s,-c.dot(s)),c.lengthSq()<1e-8&&c.set(1,0,0),c.normalize();l.crossVectors(s,c);let i=typeof t==`number`?t:t(r/(a-1)),u=[];for(let t=0;t<n;t++){let a=t/n*V;u.push(e[r].clone().addScaledVector(c,Math.cos(a)*i).addScaledVector(l,Math.sin(a)*i))}o.push(u)}this.loft(o,r,i)}plate(e,t,n,r=()=>0,i=n){let a=e.map(e=>q(e.x,r(e.x,e.y)+t,e.y)),o=e.map(e=>q(e.x,r(e.x,e.y),e.y)),s=Sy(a),c=Sy(o);s.y=r(s.x,s.z)+t,c.y=r(c.x,c.z);let l=new R().addVectors(s,c).multiplyScalar(.5);this.cap(a,s,l,n),this.cap(o,c,l,n);let u=e.length;for(let e=0;e<u;e++){let t=(e+1)%u;this.quadOut(a[e],a[t],o[t],o[e],l,i)}}addGeometry(e,t,n,r=!1){let i=e.index?e.toNonIndexed():e,a=i.getAttribute(`position`);for(let e=0;e+2<a.count;e+=3)f2.fromBufferAttribute(a,e),p2.fromBufferAttribute(a,e+1),m2.fromBufferAttribute(a,e+2),t&&(f2.applyMatrix4(t),p2.applyMatrix4(t),m2.applyMatrix4(t)),this.tri(f2,p2,m2,n),r&&this.tri(f2,m2,p2,n);i!==e&&i.dispose()}build(){let e=new xo;return e.setAttribute(`position`,new co(this.pos,3)),e.setAttribute(`color`,new co(this.rgb,3)),e.computeVertexNormals(),e.computeBoundingBox(),e.computeBoundingSphere(),e}};function g2(e,t,n){let r=e.length,i=[0];for(let t=1;t<r;t++)i.push(i[t-1]+e[t].distanceTo(e[t-1]));let a=i[r-1]>0?i[r-1]:1,o=[],s=[];for(let c=0;c<r;c++){let r=typeof n==`number`?n:n(i[c]/a);o.push(e[c].clone().addScaledVector(t[c],r)),s.push(e[c].clone().addScaledVector(t[c],-r))}let c=[],l=[],u=(e,t)=>{c.push(e.x,e.y,e.z),l.push(t)};for(let e=0;e<r-1;e++){let t=i[e]/a,n=i[e+1]/a;u(o[e],t),u(s[e],t),u(s[e+1],n),u(o[e],t),u(s[e+1],n),u(o[e+1],n)}return{positions:c,along:l,length:a}}function _2(e){let t=0;for(let n of e)t+=n.length;t<=0&&(t=1);let n=[],r=[],i=0;for(let a of e){for(let e of a.positions)n.push(e);for(let e of a.along)r.push((i+e*a.length)/t);i+=a.length}return{positions:n,along:r,length:t}}var v2=new R;function y2(e,t){let n=e.positions;for(let e=0;e<n.length;e+=3)v2.set(n[e],n[e+1],n[e+2]).applyMatrix4(t),n[e]=v2.x,n[e+1]=v2.y,n[e+2]=v2.z;return e}var b2=class{mesh;sections=[];along;colors;attr;feather;dr;dg;db;gr;gg;gb;constructor(e,t){let n=t.gain??2.3;this.feather=t.feather??.2,this.dr=t.dark.r,this.dg=t.dark.g,this.db=t.dark.b,this.gr=t.glow.r*n,this.gg=t.glow.g*n,this.gb=t.glow.b*n;let r=0;for(let t of e)r+=t.along.length;let i=new Float32Array(r*3);this.along=new Float32Array(r),this.colors=new Float32Array(r*3);let a=0;for(let t of e){let e=a;i.set(t.positions,a*3),this.along.set(t.along,a),a+=t.along.length,this.sections.push({start:e,end:a,fill:0,level:0,floor:0})}for(let e=0;e<r;e++)this.colors[e*3]=this.dr,this.colors[e*3+1]=this.dg,this.colors[e*3+2]=this.db;let o=new xo;o.setAttribute(`position`,new ao(i,3)),this.attr=new ao(this.colors,3),this.attr.setUsage(vt),o.setAttribute(`color`,this.attr),o.computeBoundingBox(),o.computeBoundingSphere();let s=new os({vertexColors:!0,toneMapped:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new vs(o,s),this.mesh.name=`glow`,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1}get sectionCount(){return this.sections.length}setSection(e,t,n,r=0){let i=this.sections[e];if(!i||i.fill===t&&i.level===n&&i.floor===r)return;i.fill=t,i.level=n,i.floor=r;let a=this.feather,o=t*(1+a),s=this.colors,c=this.along;for(let e=i.start;e<i.end;e++){let t=(o-c[e])/a;(t=(t<0?0:t>1?1:t)*n)<r&&(t=r);let i=e*3;s[i]=this.dr+(this.gr-this.dr)*t,s[i+1]=this.dg+(this.gg-this.dg)*t,s[i+2]=this.db+(this.gb-this.db)*t}this.attr.needsUpdate=!0}setAll(e){for(let t=0;t<this.sections.length;t++)this.setSection(t,1,e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function x2(e){let t=e.radius,n=e.turns??3,r=e.width??t*.09,i=e.tail??.45,a=e.segmentsPerTurn??18,o=[],s=Math.round(n*a),c=t*.07;for(let e=0;e<=s;e++){let r=e/s,i=r*n*V,a=c+(t-c)*r**.92;o.push(q(Math.cos(i)*a,0,Math.sin(i)*a))}let l=o[s],u=new R().subVectors(o[s],o[s-1]).normalize(),d=l.clone().normalize(),f=i>0?7:0,p=i*t;for(let e=1;e<=f;e++){let t=e/f;o.push(l.clone().addScaledVector(u,p*t).addScaledVector(d,p*(.4*t*t+.07*Math.sin(t*Math.PI*2))))}let m=o.length,h=[],g=new R;for(let e=0;e<m;e++)g.subVectors(o[Math.min(m-1,e+1)],o[Math.max(0,e-1)]).normalize(),h.push(q(-g.z,0,g.x));let _=s/(m-1);return g2(o,h,e=>{if(e<=_){let t=Math.min(1,e/_*n*1.4);return r/2*(.45+.55*t)}let t=(e-_)/(1-_);return r/2*(1-.6*t**1.2)})}function S2(e){e.traverse(e=>{let t=e;if(!t.isMesh)return;t.geometry.dispose();let n=t.material;if(Array.isArray(n))for(let e of n)e.dispose();else n.dispose()})}function C2(e,t,n){let r=new vs(e,t);return r.name=n,r.castShadow=!0,r.receiveShadow=!0,r}function w2(e,t,n,r=0,i=0,a=0){return new gr().compose(q(e,t,n),new bn().setFromEuler(new Er(r,i,a,`YXZ`)),q(1,1,1))}var T2=iv.crashSite,E2=vy(T2.ancient),e4=vy(T2.ancient).multiplyScalar(.68),t4=yy(T2.ancient,T2.rock,.3),n4=yy(T2.ancient,T2.rock,.42),r4=vy(T2.sand),i4=vy(T2.glow),a4=vy(T2.ancient).multiplyScalar(.42),o4=yy(iv.silentArchitecture.gold,T2.ancient,.5,.85),s4=yy(iv.silentArchitecture.gold,T2.ancient,.72,.72),c4=yy(T2.sandShadow,T2.rockDark,.45,.85);function l4(){return new Cu({vertexColors:!0,flatShading:!0,roughness:.96,metalness:0})}function u4(e,t,n){return(r,i,a)=>{let o=e(r.y*n+t*1.7,t*.37+(r.x+r.z)*.04),s=e(r.y*n*2.7+11.3,t+5.1+(r.x-r.z)*.09);a.copy(E2),o>.2?a.lerp(t4,.66):o<-.28&&a.lerp(e4,.75),a.lerp(n4,U(.1+s*.24))}}var d4=(e,t,n)=>{n.copy(o4).lerp(s4,xy(Math.floor(e.y*9)+Math.floor(e.x*7),3.3)*.6)},f4=(e,t,n)=>{n.copy(c4).multiplyScalar(.8+xy(Math.floor(e.y*5),1.9)*.3)},p4=()=>({positions:[],along:[],length:0});function m4(e,t,n,r,i,a){let o=i,s=a.clone().negate(),c=new R().crossVectors(s,r);c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize(),e.strut(n.clone().addScaledVector(r,-.04*o),n.clone().addScaledVector(r,.06*o),.17*o,.13*o,5,d4,.3);let l=n.clone().addScaledVector(r,-.05*o),u=n.clone().addScaledVector(r,.44*o).addScaledVector(a,.04*o);e.strut(l,u,.075*o,.05*o,4,d4,Math.PI/4);let d=u.clone().addScaledVector(s,.17*o).addScaledVector(r,.05*o);e.strut(u,d,.05*o,.028*o,4,d4,Math.PI/4);let f=.17*o,p=n.clone().addScaledVector(r,.3*o).addScaledVector(a,f+.03*o),m=new R().crossVectors(r,c).normalize(),h=new gr().makeBasis(c,m,r).setPosition(p),g=new fu(f,.036*o,4,7);e.addGeometry(g,h,d4),g.dispose();let _=p.clone().addScaledVector(a,f),v=3+Math.floor(t()*2);for(let n=0;n<v;n++){let n=J(t,.45,1.5)*o,i=.03*o,s=_.clone().addScaledVector(c,J(t,-.07,.07)*o),l=s.clone().addScaledVector(a,n*.55).addScaledVector(c,J(t,-.08,.08)*o).addScaledVector(r,J(t,-.05,.06)*o),u=s.clone().addScaledVector(a,n).addScaledVector(c,J(t,-.14,.14)*o).addScaledVector(r,J(t,-.04,.1)*o),d=s.clone().addScaledVector(c,i),f=s.clone().addScaledVector(c,-i),p=l.clone().addScaledVector(c,-i*.7),m=l.clone().addScaledVector(c,i*.7);e.quadDouble(d,f,p,m,f4),e.tri(m,p,u,f4),e.tri(p,m,u,f4)}}function h4(e,t,n,r){let i={ys:[],mids:[],dirs:[],norms:[]},a=new R;for(let o=r;o<e.length;o++){let r=e[o][t],s=e[o][n],c=new R().addVectors(r,s).multiplyScalar(.5),l=new R().subVectors(s,r).normalize();Sy(e[o],a);let u=new R().subVectors(c,a);u.y=0,u.addScaledVector(l,-u.dot(l)),u.lengthSq()<1e-8&&u.set(0,0,1),u.normalize(),i.ys.push(c.y),i.mids.push(c),i.dirs.push(l),i.norms.push(u)}return i}function g4(e,t){let n=e.ys.length-1,r=0;for(;r<n-1&&e.ys[r+1]<t;)r++;let i=e.ys[r+1]-e.ys[r],a=i>1e-6?U((t-e.ys[r])/i):0;return{pos:new R().lerpVectors(e.mids[r],e.mids[r+1],a),normal:new R().lerpVectors(e.norms[r],e.norms[r+1],a).normalize()}}function _4(e,t,n,r){let i=[],a=[];for(let r=0;r<e.ys.length&&!(r>0&&e.ys[r]>t);r++)i.push(e.mids[r].clone().addScaledVector(e.norms[r],n)),a.push(e.dirs[r]);return i.length<2?p4():g2(i,a,e=>r*(1-.35*e))}function v4(e,t,n,r,i){let a=i.height,{halfW:o,halfD:s,sides:c}=i,l=i.sink??.6,u=i.chips??1;e.setTransform(r);let d=u4(n,i.salt,H(5/a,.15,1.3)),f=V/c,p=[],m=[];for(let e=0;e<c;e++){let n=e<2,r=Math.PI/2+f/2-e*f+(n?0:J(t,-.2,.2)*f),i=n?1:J(t,.78,1.14);p.push(Math.cos(r)*i),m.push(Math.sin(r)*i)}let h=[],g=[];for(let e=0;e<c;e++){let n=(e-1+c)%c,r=(e+1)%c,i=J(t,.06,.22);h.push(W(p[e],p[n],i),W(p[e],p[r],i)),g.push(W(m[e],m[n],i),W(m[e],m[r],i))}let _=c*2,v=H(Math.round(a/1.3)+1,3,12),y=l>0?[-l]:[];for(let e=0;e<=v;e++){let n=e/v,r=e>0&&e<v?J(t,-.22,.22)/v:0;y.push(a*(n+r))}let b=y.length,x=+(l>0),S=J(t,0,V),C=J(t,0,V),w=(t()<.5?-1:1)*J(t,.4,.95),T=J(t,-.35,.35)*(i.broken?1.5:1),E=[];for(let e=0;e<b;e++){let n=y[e],r=U(n/a),c=W(1,i.topScale,r**1.3)*(1+.035*Math.sin(r*6.5+S));e===0&&l>0&&(c*=1.1);let u=i.twist*r,d=Math.cos(u),f=Math.sin(u),p=Math.sin(r*3.1+C)*.04*o,m=Math.cos(r*2.3+C)*.04*s,v=[];for(let r=0;r<_;r++){let l=r===1||r===2?1:1+J(t,-.03,.03),u=h[r]*o*c*l,_=g[r]*s*c*l,y=n;e===b-1&&(y+=w*u+T*_,i.broken&&(y+=J(t,-.5,.5)*Math.min(1,a*.09))),v.push(q(u*d+_*f+p,y,-u*f+_*d+m))}E.push(v)}let D=new R;if(!i.broken&&a>4&&t()<.8){let e=2+Math.floor(t()*(c-2)),n=e+1<c?e+1:e-1,r=H(Math.round(W(.4,.72,t())*(b-1)),x+1,b-1),i=J(t,.16,.3);for(let t=r;t<b;t++){Sy(E[t],D);for(let[r,a]of[[e,i],[n,n>=2?i*.55:0]])for(let e of[2*r,2*r+1]){let n=E[t][e];n.x=W(n.x,D.x,a),n.z=W(n.z,D.z,a)}}}for(let e=x+1;e<b-1;e++)for(let n=2;n<c;n++){if(t()>.24*u)continue;let r=J(t,.1,.26),i=J(t,0,.3)*(y[e]-y[e-1]);Sy(E[e],D);for(let t of[2*n,2*n+1]){let n=E[e][t];n.x=W(n.x,D.x,r),n.z=W(n.z,D.z,r),n.y-=i}}e.loft(E,d,{capStart:i.capBase});let O=E[b-1],k=(o+s)*.5*i.topScale,A=Sy(O).add(q(J(t,-.35,.35)*o*i.topScale,k*(i.broken?J(t,-.12,.15):J(t,.3,.6)),J(t,-.3,.3)*s*i.topScale));e.cap(O,A,Sy(E[b-2]),d);let ee=h4(E,1,2,x),j=p4();i.seam!==!1&&(j=y2(_4(ee,a*.84,.015+a*.002,H(a*.0052,.03,.12)),r));let te=i.hookScale??H(a/9,.8,1.3),M=g4(ee,a*.9);if(i.hook){let n=q(0,-1,0).transformDirection(new gr().copy(r).invert());m4(e,t,M.pos,M.normal,te,n)}e.setTransform(null);let ne=A.clone().applyMatrix4(r),N=new R;for(let e of O)N.copy(e).applyMatrix4(r),N.y>ne.y&&ne.copy(N);return{top:ne,hook:M.pos.clone().addScaledVector(M.normal,.44*te).applyMatrix4(r),seam:j}}function y4(e){let{seed:t,height:n}=e,r=e.lean??0,i=y0(t),a=T0(t+7919),o=new h2({rng:i,skyShade:.2,faceJitter:.07,dust:{color:r4,height:H(n*.14,.45,1.6),amount:.42}}),s=(.5+.09*n)*J(i,.9,1.1),c=s*J(i,.56,.72),l=v4(o,i,a,new gr().makeRotationX(r),{height:n,halfW:s,halfD:c,sides:5+Math.floor(i()*3),topScale:J(i,.42,.6),twist:J(i,-.3,.3),salt:t%97,hook:e.hook??!1}),u=new _i;u.name=`standing-stone`,u.add(C2(o.build(),l4(),`stone`));let d=new b2([l.seam],{glow:i4,dark:a4});return u.add(d.mesh),{object:u,colliders:[{id:`${t}-stone`,kind:`box`,x:0,z:0,halfX:s*.92,halfZ:c*.92,rotation:0,top:l.top.y}],anchors:{top:l.top,hook:l.hook},setGlow(e){d.setAll(U(e))},dispose(){S2(u)}}}var b4=11,x4=7,S4=1.05,C4=1.5,w4=.55,T4=.5,E4=.3,e3=.9,t3=6.000000000000001;function n3(e,t,n){let r=0,i=e.length;for(let a=0;a<i;a++){let o=e[a],s=e[(a+1)%i],c=s.x-o.x,l=s.z-o.z,u=c*n-l*t;if(Math.abs(u)<1e-9)continue;let d=-(o.x*n-o.z*t)/u;if(d<0||d>1)continue;let f=(o.x+c*d)*t+(o.z+l*d)*n;f>r&&(r=f)}return r}function r3(e){let t=y0(e),n=T0(e+104729),r=new h2({rng:t,skyShade:.2,faceJitter:.07,dust:{color:r4,height:1.3,amount:.42}}),i=[],a={},o=[9.4,7,11,6.3,8.6,10.2,6.9],s=Math.floor(t()*x4),c=[];for(let e=0;e<x4;e++){let n=(e+s)%x4,r=n===3,i=n===4,a=H(o[n]+J(t,-.25,.25),6,11),l=(.5+.09*a)*J(t,.92,1.08);c.push({theta:-V/14+e*V/x4+J(t,-.05,.05),radius:b4+J(t,-.35,.35),height:a,halfW:l,halfD:l*J(t,.56,.7),leanIn:i?-.1:J(t,.06,.2),leanSide:i?t()<.5?-.36:.36:J(t,-.09,.09),broken:r})}let l=u4(n,31.7,1.7),u=(e,t,r)=>{r.copy(E2).lerp(n4,.45+.2*n(e.x*1.3,e.z*1.3))},d=[[-.5,2.1],[.1,1.98],[.3,1.56],[.62,1.42],[.86,1.6],[1,1.72],[S4,1.62]],f=[],p=[],m=[];for(let e=0;e<11;e++)f.push(e/11*V+J(t,-.12,.12)),p.push(J(t,.94,1.05)),m.push(t()<.3?J(t,.9,.95):1);let h=d.map(([e,n],r)=>{let i=[];for(let a=0;a<11;a++){let o=n*p[a]*(r>=4?m[a]:1),s=r===d.length-1?e:e+J(t,-.03,.03);i.push(q(Math.cos(f[a])*o,s,Math.sin(f[a])*o))}return i});r.setTransform(null),r.loft(h,l),r.cap(h[h.length-1],q(0,S4,0),q(0,0,0),u),i.push({id:`${e}-heart`,kind:`circle`,x:0,z:0,radius:1.85,top:S4}),a.heart=q(0,S4,0),a.above=q(0,4.05,0);let g=y2(x2({radius:1,width:.1,tail:.42}),w2(0,1.07,0,0,J(t,0,V),0)),_=u4(n,12.9,2.2),v=[];for(let e=0;e<x4;e++){let n=c[e],i=Math.sin(n.theta),a=Math.cos(n.theta),o=q(a,0,-i),s=[q(i*1.3,1.07,a*1.3)],l=[o];for(let e=h.length-1;e>=1;e--){let t=e===h.length-1,n=n3(h[e],i,a)+(t?.015:.035);s.push(q(i*n,d[e][0]+(t?.02:0),a*n)),l.push(o)}let u=[g2(s,l,.05)],f=w2(0,0,0,0,n.theta,0);r.setTransform(f);let p=2.55,m=n.radius-n.halfD-.9;for(;p<m-.8;){let e=Math.min(J(t,1.2,1.9),m-p),n=J(t,.42,.6),i=J(t,.05,.09),a=()=>J(t,.85,1.05),o=[new L(-n*a(),p),new L(-n*1.08,p+e*J(t,.35,.65)),new L(-n*a(),p+e),new L(n*a(),p+e),new L(n*1.08,p+e*J(t,.35,.65)),new L(n*a(),p)],s=J(t,-.03,.03);r.plate(o,.5,_,e=>i-.5+e*s);let c=g2([q(0,i+.02,p+.08),q(0,i+.02,p+e-.08)],[q(1,0,0),q(1,0,0)],.05);u.push(y2(c,f)),p+=e+J(t,.15,.4)}v.push(_2(u))}let y=[];for(let o=0;o<x4;o++){let s=c[o],l=Math.sin(s.theta)*s.radius,u=Math.cos(s.theta)*s.radius,d=s.theta+Math.PI,f=v4(r,t,n,w2(l,0,u,s.leanIn,d,s.leanSide),{height:s.height,halfW:s.halfW,halfD:s.halfD,sides:5+Math.floor(t()*3),topScale:s.broken?.78:J(t,.42,.6),twist:J(t,-.3,.3),salt:3+o*4.3,broken:s.broken,hook:!s.broken});if(y.push(f.seam),a[`stone${o}`]=f.top,i.push({id:`${e}-stone${o}`,kind:`circle`,x:l,z:u,radius:s.halfW*.85,top:f.top.y}),s.broken){let a=2.7,c=s.halfD*.6,f=w2(l,0,u,0,d,0).multiply(w2(.5,c*.55,-(s.halfD+.7),-Math.PI/2+.14,Math.PI/2+J(t,-.35,.35),-(Math.PI/2-.1)));v4(r,t,n,f,{height:a,halfW:s.halfW*.62,halfD:c,sides:5,topScale:.72,twist:.1,salt:77.7,sink:0,capBase:!0,chips:1.6,hook:!0,hookScale:1,seam:!1});let p=q(0,a/2,0).applyMatrix4(f);i.push({id:`${e}-stone${o}-fallen`,kind:`circle`,x:p.x,z:p.z,radius:1.3,top:1})}}let b=new _i;b.name=`listening-stones`,b.add(C2(r.build(),l4(),`stones`));let x=new b2([g,...v,...y],{glow:i4,dark:a4});b.add(x.mesh);let S=-1,C=0,w=0,T=e=>e>0?1+.45*Math.exp(-e*2.5):1,E=e=>{if(S<0){let t=.5+.12*Math.sin(e*2.2);x.setSection(0,1,C*t);return}let t=S>=t3,n=v0(U(S/C4)),r=t?.86+.14*Math.sin(e*.9):T(S-C4);x.setSection(0,n,r,C*.5*(1-n));for(let n=0;n<x4;n++){let r=C4+n*w4,i=U((S-r)/T4),a=S-r-E4,o=v0(U(a/e3)),s=t?.84+.16*Math.sin(e*.9-(n+1)*.55):1;x.setSection(1+n,i,t?s:T(S-r-T4)),x.setSection(8+n,o,t?s:T(a-e3))}};return{object:b,colliders:i,anchors:a,get awake(){return S<0?0:U(S/t3)},setHeartHighlight(e){let t=U(e);t!==C&&(C=t,E(w))},wake(){S<0&&(S=0)},setAwake(){S=t3,E(w)},update(e,t){w=t,S>=0&&S<t3&&(S=Math.min(t3,S+e)),E(t)},dispose(){S2(b)}}}var i3=3.5,a3=3.3,o3=2.6;function s3(e,t,n,r,i,a,o){e.setTransform(null);let s=u4(n,o,.17),c=[.17,.38,.59,.8].map(e=>(e+J(t,-.04,.04))*a),l=[{y:-.7,s:1.07}];for(let e=0;e<=20;e++){let n=a*(e/20+(e>0&&e<20?J(t,-.22,.22)/20:0));c.some(e=>Math.abs(e-n)<.75)||l.push({y:n,s:1})}for(let e of c){let n=J(t,.925,.95);l.push({y:e-.5,s:1},{y:e-.26,s:n},{y:e+.26,s:n},{y:e+.5,s:1})}l.sort((e,t)=>e.y-t.y);let u=[J(t,.2,.36),J(t,.18,.4),J(t,.22,.42),J(t,.2,.36)],d=J(t,0,V),f=J(t,-.14,.14),p=l.length,m=[];for(let e=0;e<p;e++){let{y:n,s:r}=l[e],o=U(n/a),s=i3-2.9*o**1.7,c=W(a3,1.05,o**.85),h=c*r,g=W(o3,.9,o**.9)*r,_=s+c,v=.5*o*Math.sin(o*2.4+d),y=u.map(e=>e*Math.min(h,g)),b=[[-h,g-y[0]],[-h+y[0],g],[h-y[1],g],[h,g-y[1]],[h,-g+y[2]],[h-y[2],-g],[-h+y[3],-g],[-h,-g+y[3]]],x=f*o,S=Math.cos(x),C=Math.sin(x),w=[];for(let r=0;r<8;r++){let a=r>=3&&r<=6,o=a?1+J(t,-.035,.035):1,s=a&&e>2&&e<p-1&&t()<.1?J(t,.86,.93):1,c=b[r][0]*o*s,l=b[r][1]*o*s,u=n;e===p-1&&(u+=-c/h*1.4),w.push(q(i*(_+c*S+l*C),u,v-c*C+l*S))}m.push(w)}e.loft(m,s);let h=m[p-1],g=Sy(h).add(q(-i*.45,1.3,J(t,-.3,.3)));e.cap(h,g,Sy(m[p-2]),s);let _=l.findIndex(e=>e.y>=0),v=q(0,-1,0),y=h4(m,1,2,_);r.push(_4(y,a*.9,.07,.12));let b=g4(y,a*.72);m4(e,t,b.pos,b.normal,2.6,v);let x=h4(m,7,0,_);r.push(_4(x,a*.93,.07,.12));let S=g4(x,a*.52);m4(e,t,S.pos,S.normal,2.2,v)}function c3(e){let t=y0(e),n=T0(e+0xec4ba7),r=new h2({rng:t,skyShade:.2,faceJitter:.07,dust:{color:r4,height:3.2,amount:.4}}),i=[],a=[],o=[30.6,28.6];s3(r,t,n,i,-1,o[0],5.1),s3(r,t,n,i,1,o[1],9.4),a.push({id:`${e}-gate-west`,kind:`box`,x:-6.8,z:0,halfX:a3,halfZ:2.7,rotation:0,top:o[0]},{id:`${e}-gate-east`,kind:`box`,x:6.8,z:0,halfX:a3,halfZ:2.7,rotation:0,top:o[1]});let s=u4(n,2.2,2),c=-3.4;for(;c<3.1;){let e=Math.min(J(t,1.7,2.6),3.4-c),n=J(t,.8,1.05),i=J(t,.05,.09),a=()=>J(t,.86,1.04);r.plate([new L(c,-n*a()),new L(c+e*.5,-n*1.08),new L(c+e,-n*a()),new L(c+e,n*a()),new L(c+e*.45,n*1.08),new L(c,n*a())],.5,s,()=>i-.5),c+=e+J(t,.1,.22)}i.push(g2([q(-3.55,.115,0),q(3.55,.115,0)],[q(0,0,1),q(0,0,1)],.09)),[{x:-11.299999999999999,z:1.5,h:12.5,lean:.2,yaw:Math.PI/2,roll:.05},{x:11,z:-1.3,h:9.2,lean:.25,yaw:-Math.PI/2,roll:-.04},{x:-8.4,z:-4.3,h:5.6,lean:.12,yaw:2.5,roll:.1}].forEach((i,o)=>{let s=.55+.085*i.h;v4(r,t,n,w2(i.x,0,i.z,i.lean,i.yaw,i.roll),{height:i.h,halfW:s,halfD:s*.66,sides:5+o%2,topScale:.5,twist:J(t,-.25,.25),salt:40+o*6.1,seam:!1}),a.push({id:`${e}-gate-shard${o}`,kind:`circle`,x:i.x,z:i.z,radius:s*.95,top:i.h*.95})});for(let i=0;i<6;i++){let o=(i%2==0?-1:1)*J(t,5.6,13.2),s=(i<3?1:-1)*J(t,4.2,8.2),c=J(t,1.5,3.3),l=J(t,.6,1.05),u=w2(o,J(t,.15,.4),s,J(t,-.3,.3),J(t,0,V),(Math.PI/2-J(t,0,.4))*(t()<.5?1:-1));v4(r,t,n,u,{height:c,halfW:l,halfD:l*J(t,.6,.8),sides:5,topScale:J(t,.7,.9),twist:.1,salt:60+i*3.7,sink:0,capBase:!0,broken:!0,chips:1.5,seam:!1});let d=q(0,c/2,0).applyMatrix4(u);a.push({id:`${e}-gate-block${i}`,kind:`circle`,x:d.x,z:d.z,radius:c*.4+.45,top:1.1})}let l=new _i;l.name=`wind-gate`,l.add(C2(r.build(),l4(),`gate`));let u=new b2(i,{glow:i4,dark:a4});return l.add(u.mesh),{object:l,colliders:a,anchors:{centre:q(0,4,0),threshold:q(0,0,0),top:q(0,Math.min(o[0],o[1]),0)},setGlow(e){u.setAll(U(e))},dispose(){S2(l)}}}function l3(e){let t=y0(e),n=u4(T0(e+331),e%53+.5,2.4),r=by(e4),i=new h2({rng:t,skyShade:.2,faceJitter:.07}),a=[],o=[];for(let e=0;e<5;e++)a.push(e/5*V+J(t,-.16,.16)),o.push(J(t,.9,1.08));let s=[[-.7,.3],[0,.27],[.32,.235],[1.18,.165],[1.26,.215],[1.38,.215],[1.44,.15],[1.5,.125]],c=J(t,-.25,.25),l=s.map(([e,t])=>a.map((n,r)=>{let i=n+c*e/1.5,a=t*(e>1.2&&e<1.42?1:o[r]);return q(Math.cos(i)*a,e,Math.sin(i)*a)}));i.loft(l,n,{capEnd:!0,facePaint:e=>e===4?r:null});let u=new h2({rng:t,skyShade:.12,faceJitter:.05}),d=by(n4.clone().lerp(i4,.18)),f=[[1.5,.085],[1.6,.16],[1.7,.125]].map(([e,t])=>[0,1,2,3].map(n=>{let r=Math.PI/4+n/4*V+c;return q(Math.cos(r)*t,e,Math.sin(r)*t*.85)}));u.loft(f,d,{capStart:!0}),u.cap(f[2],q(.02,1.83,0),Sy(f[1]),d);let p=new _i;p.name=`pylon`;let m=new _i;m.name=`pylon-rise`,p.add(m),m.add(C2(i.build(),l4(),`shaft`));let h=new Cu({vertexColors:!0,flatShading:!0,roughness:.9,metalness:0,emissive:i4,emissiveIntensity:0}),g=C2(u.build(),h,`cap`);m.add(g);let _=q(0,1.83,0),v=e=>{m.position.y=-1.5*(1-U(e)),_.y=1.83+m.position.y};return v(0),{object:p,colliders:[{id:`${e}-pylon`,kind:`circle`,x:0,z:0,radius:.28,top:1.8}],anchors:{top:_},setRise:v,setGlow(e){h.emissiveIntensity=2.6*U(e)},dispose(){S2(p)}}}function u3(e){let t=y0(e),n=T0(e+613),r=new h2({rng:t,skyShade:.2,faceJitter:.07,dust:{color:r4,height:.6,amount:.5}}),i=u4(n,e%41+.3,2.6),a=(e,t,r)=>{r.copy(E2).lerp(n4,.4+.2*n(e.x*2.1,e.z*2.1))},o=.45,s=Math.tan(o),c=e=>.5-s*e,l=[],u=[];for(let e=0;e<8;e++)l.push(e/8*V+J(t,-.15,.15)),u.push(J(t,.9,1.08));let d=(e,n)=>l.map((r,i)=>{let a=Math.cos(r)*.98*u[i]*e,o=Math.sin(r)*.8*u[i]*e;return q(a,n===null?c(o):n+J(t,-.04,.04),o)}),f=[d(1.1,-.5),d(1,.1),d(.8,null)];for(let e=0;e<8;e++)f[1][e].y=Math.min(f[1][e].y,f[2][e].y-.06);r.loft(f,i),r.cap(f[2],q(0,.5,0),q(0,0,0),a);let p=q(0,Math.cos(o),Math.sin(o)),m=new gr().makeTranslation(p.x*.02,.5+p.y*.02,p.z*.02).multiply(new gr().makeRotationX(o)).multiply(new gr().makeRotationY(J(t,0,V))),h=y2(x2({radius:.4,width:.055,tail:.38}),m),g=new _i;g.name=`mark-stone`,g.add(C2(r.build(),l4(),`stone`));let _=new b2([h],{glow:i4,dark:a4});g.add(_.mesh);let v=0,y=!1,b=0,x=e=>{let t=y?.42+.06*Math.sin(e*1.1):0;_.setSection(0,1,Math.max(t,v*.85))};return{object:g,colliders:[{id:`${e}-mark`,kind:`circle`,x:0,z:0,radius:.8,top:.8}],anchors:{glyph:q(0,.5,0)},setHighlight(e){v=U(e),x(b)},setFound(){y=!0,x(b)},update(e,t){b=t,y&&x(t)},dispose(){S2(g)}}}var d3=iv.crashSite,f3=vy(d3.hull),p3=vy(d3.hullLight),m3=vy(d3.hullDark),h3=vy(d3.rust),g3=vy(d3.scorch),_3=vy(d3.sand),v3=yy(d3.rust,d3.sandLight,.16,1.12),y3=yy(d3.hullLight,K.visor,.45,.9),b3=vy(K.visor),x3=q(1,0,0),S3=q(0,1,0),C3=q(0,0,1),w3=(e,t)=>new L(e,t),T3=q(1,.7,1);function E3(){return new Cu({vertexColors:!0,flatShading:!0,roughness:.88,metalness:.08})}function e6(e,t,n=()=>0){let r=r=>{let i=U((e(r.z*.45+t,r.y*2.3+r.x*1.1)-.15)*1.6)*.8;return U(Math.max(n(r),i))};return{skin:(n,i,a)=>{let o=Math.round(Math.atan2(i.y,i.x)/(Math.PI/4)),s=xy(Math.floor(n.z/.85)*13+o*3+Math.floor(n.x/1.3)*7,t);a.copy(f3).lerp(p3,.3+.55*s),s<.1&&a.copy(m3).lerp(f3,.5),a.lerp(m3,(e(n.x*.9+t,n.z*.9+n.y*.7)*.5+.5)*.18),a.lerp(g3,r(n))},stripe:(e,n,i)=>{i.copy(h3).lerp(m3,xy(Math.floor(e.z/.85)+Math.floor(e.x/1.3)*3,t+2)*.22),i.lerp(g3,r(e)*.85)},inner:(n,r,i)=>{i.copy(m3).lerp(g3,.3+.35*(e(n.z*1.1,n.y*1.3+t)*.5+.5))},rim:(e,n,r)=>{r.copy(p3).lerp(g3,.2+.5*xy(Math.floor(e.x*5)+Math.floor(e.z*5)*3,t+4))},frame:(e,n,r)=>{let i=xy(Math.floor(e.z*2.3)+Math.floor(e.x*1.7)*5,t+6);r.copy(m3).lerp(f3,.3+.25*i),i>.8&&r.lerp(h3,.3)},dark:(e,n,r)=>{r.copy(m3).lerp(g3,.25+.3*xy(Math.floor(e.x*3)+Math.floor(e.z*3)*7,t+8))}}}var t6=(e,t,n)=>{n.copy(y3).multiplyScalar(.85+.25*xy(Math.floor(e.z*4)+Math.floor(e.y*4),5.5))};function n6(e,t,n,r=0,i=0){let a=Math.min(t,n)*.36,o=a*1.25,s=r+n*.02,c=r+n*.36,l=t*1.035;return[q(i+t,r-n+a,e),q(i+l,s,e),q(i+l,c,e),q(i+t*.97,r+n-o,e),q(i+t-o,r+n,e),q(i-t+o,r+n,e),q(i-t*.97,r+n-o,e),q(i-l,c,e),q(i-l,s,e),q(i-t,r-n+a,e),q(i-t+a,r-n,e),q(i+t-a,r-n,e)]}function r6(e,t,n,r,i){return[q(e,i,t),q(e,i+.5*r,t-.14*n),q(e,i+.48*r,t-.45*n),q(e,i+.24*r,t-.8*n),q(e,i,t-n),q(e,i-.2*r,t-.8*n),q(e,i-.44*r,t-.45*n),q(e,i-.44*r,t-.14*n)]}var i6=(e,t)=>t===1||t===7;function a6(e,t,n,r){e.setTransform(r);let i=q(1.5,.3,-.45),a=e6(n,1.3,e=>Math.max(G(2,.5,e.distanceTo(i))*.85,G(.2,1.15,e.z)*.6)),o=1.4,s=1.15,c=[-2.1,-1.3,-.45,.4,1.15],l=c.map((e,n)=>Ty(n6(e,o,s),t,.03,C3,n===0||n===c.length-1?.3:.04));for(let e of[1,2,3])for(let n of[0,1,2,3,4])l[e][n].x+=J(t,.04,.2),l[e][n].y+=J(t,-.06,.12);let u=new Set([`1:1`,`1:2`,`1:3`,`1:4`,`2:0`,`2:1`,`2:2`,`2:3`]);e.shell(l,l.map(e=>wy(e,.9)),a.skin,a.inner,a.rim,{skip:(e,t)=>u.has(`${e}:${t}`),facePaint:(e,t)=>i6(e,t)?a.stripe:null});let d=e=>n6(e,o*.895,s*.895),f=e=>n6(e,o*.74,s*.74);for(let t of[-.9,0,.85])e.frame(d(t),f(t),C3,.08,a.frame);e.frame(d(1.55),f(1.55),C3,.08,a.frame,[6,9]),e.frame(d(1.95),f(1.95),C3,.08,a.frame,[8,5]);let p=n6(.95,o*.93,s*.93),m=n6(2.08,o*.93,s*.93);for(let[t,n,r]of[[9,1,0],[0,.55,-.2],[10,.85,0],[11,1,-.05],[6,.42,-.28],[8,.9,0]]){let i=p[t].clone().lerp(m[t],n);i.y+=r,e.beam(p[t],i,.07,.07,a.frame)}e.beam(q(0,-.42,-2),q(0,-.42,1.9),2.3,.07,a.dark,S3),e.strut(q(-.62,-.4,-.3),q(-.66,.38,-.36),.36,.3,4,a.dark,.6),e.strut(q(.25,-.4,.55),q(.25,.12,.6),.3,.27,4,a.frame,.3);let h=[r6(-1.2,.75,2.3,.36,-.25),r6(-2,.66,2.05,.3,-.42),Ty(r6(-2.75,.58,1.85,.26,-.78),t,.03,x3,.22)];e.shell(h,h.map(e=>wy(e,.8)),a.skin,a.inner,a.rim,{capStart:!0}),e.beam(q(-2.3,-.55,.1),q(-3.3,-1,.02),.12,.16,a.frame),e.beam(q(-2.3,-.6,-.75),q(-3.05,-.98,-.8),.1,.12,a.frame)}function o6(e,t,n,r){e.setTransform(r);let i=e6(n,4.7,e=>Math.max(G(-.9,-2.1,e.z)*.7,G(1.5,2.4,e.z)*.5)),a=[[-2,1.38,1.12,0],[-1.1,1.36,1.1,0],[-.3,1.28,1.02,-.03],[.5,1.12,.9,-.08],[1.3,.88,.7,-.16],[1.95,.55,.45,-.26],[2.35,.24,.2,-.33]],o=a.map(([e,n,r,i],a)=>Ty(n6(e,n,r,i),t,a===0?.03:.02,C3,a===0?.32:.02));e.shell(o,o.map(e=>wy(e,.9)),i.skin,i.inner,i.rim,{skip:(e,t)=>(e===2||e===3)&&t>=3&&t<=5,capEnd:!0,capPaint:i.dark,facePaint:(e,t)=>i6(e,t)&&e<5?i.stripe:null}),e.frame(n6(-1.5,1.22615,.99345),n6(-1.5,1.0138,.8214),C3,.08,i.frame);let s=(t,n)=>e.beam(t,n,.075,.075,i.frame),c=[.44,.46,.16],l=[2,3,4].map((e,t)=>{let[n,r,i,s]=a[e],l=n+(t===2?-.12:0);return{sillR:o[e][3],sillL:o[e][6],topR:q(r*.42,s+i+c[t],l),topL:q(-r*.42,s+i+c[t],l)}});l.forEach((e,t)=>{s(e.sillL,e.topL),s(e.topL,e.topR),t===1?s(e.topR,e.topR.clone().lerp(e.sillR,.45).add(q(.25,.1,.1))):s(e.topR,e.sillR)}),s(l[0].topL,l[1].topL),s(l[1].topL,l[2].topL),s(l[0].topR,l[1].topR),s(l[2].topR,l[2].topR.clone().lerp(l[1].topR,.4).add(q(.05,-.12,0))),e.quadDouble(l[0].sillL,l[1].sillL,l[1].topL,l[0].topL,t6);let u=l[1].topL.clone().lerp(l[1].topR,.3);return e.tri(l[0].topL,l[0].topR,u,t6),e.tri(l[0].topL,u,l[0].topR,t6),e.beam(q(-.38,-.55,-.05),q(-.38,.6,-.3),.55,.14,i.dark,C3),e.beam(q(-.38,-.55,-.05),q(-.38,-.5,.5),.55,.14,i.dark,S3),e.beam(q(0,-.45,1.12),q(0,.42,1.02),1.1,.4,i.dark,C3),e.tube([q(.05,-.3,2.3),q(.08,-.26,2.85),q(.2,-.12,3.15)],.03,4,i.frame),{cockpit:q(0,1.4,.4).applyMatrix4(r),lamp:q(.3,.47,1).applyMatrix4(r)}}function s6(e,t,n,r){e.setTransform(r);let i=e6(n,8.2,e=>Math.max(G(.6,1.6,e.z)*.7,G(-1.3,-2,e.z)*.8)),a=[[1.6,1.36,1.1,0,0],[.8,1.3,1.05,0,.02],[0,1.14,.95,.1,.13],[-.9,.95,.78,.12,.05],[-1.6,.78,.62,.15,0],[-1.85,.66,.52,.15,0],[-2,.6,.47,.15,0]].map(([e,n,r,i,a],o)=>Ty(n6(e,n,r,i,a),t,o===0?.03:.025,C3,o===0?.34:.02));a[2][4].y-=.18,a[2][5].y-=.1,e.shell(a,a.map(e=>wy(e,.9)),i.skin,i.inner,i.rim,{capEnd:!0,capPaint:by(g3),skip:(e,t)=>e===1&&(t===8||t===9),facePaint:(e,t)=>e>=4?i.dark:i6(e,t)?i.stripe:null}),e.frame(n6(1.1,1.19035,1.07*.895),n6(1.1,1.33*.74,1.07*.74),C3,.08,i.frame),e.frame(n6(-2.04,.66,.52,.15),n6(-2.04,.48,.37,.15),C3,.14,i.dark);let o=[[q(0,.8,.35),q(.08,.8,-.55),q(0,.8,-1.6),q(-.08,.8,-.55)],[q(-.1,1.85,-.35),q(-.045,1.85,-1),q(-.1,1.85,-1.68),q(-.155,1.85,-1)],[q(-.3,2.55,-.9),q(-.27,2.5,-1.3),q(-.3,2.42,-1.66),q(-.33,2.5,-1.3)]];e.loft(o,i.skin,{capEnd:!0,capPaint:i.rim,facePaint:e=>e===1?i.stripe:null});let s=[r6(-.7,-.75,1,.12,.3),r6(-1.7,-.95,.8,.08,.38),Ty(r6(-2.3,-1.1,.65,.06,.42),t,.02,x3,.12)];e.loft(s,i.skin,{capEnd:!0,capPaint:i.rim}),e.beam(q(.7,.3,-1.25),q(1.25,.24,-1.32),.5,.09,i.frame,S3)}function c6(e,t,n,r,i,a,o=.035){let s=[];for(let e=0;e<=5;e++){let a=e/5,o=1-(1-a)*(1-a);s.push(q(t.x+n*o,t.y-i*a**1.6,t.z+r*o))}e.tube(s,o,3,a)}function l6(e){let t=y0(e),n=T0(e+2203),r=new h2({rng:t,skyShade:.16,faceJitter:.05,dust:{color:_3,height:.6,amount:.3}}),i=.24,a=.05,o=-.35,s=w2(.9,.62,5.5,.1,i,-.17),c=w2(0,.75,-.2,-.02,a,.14),l=w2(-.5,.55,-4.3,.3,o,.42);a6(r,t,n,c);let u=o6(r,t,n,s);s6(r,t,n,l),r.setTransform(null);let d=e6(n,5.9,e=>U(n(e.x*.8,e.z*.8)*.7)),f=(e,t,n,r)=>q(t,n,r).applyMatrix4(e),p=[[f(c,.7,1.02,1.2),.3,1,-1,d.dark],[f(c,-.8,.98,1.25),-.2,.7,1.1,d.frame],[f(c,1.5,.78,-.95),.55,.1,-1,d.dark],[f(s,.3,.98,-2),-.1,-.8,-1,d.dark],[f(s,-.9,.6,-2.05),-.3,-.5,.8,d.stripe],[f(l,.5,.88,1.6),.3,.6,-1,d.dark]];for(let[e,t,n,i,a]of p)c6(r,e,t,n,i<0?e.y-.03:i,a);r.setTransform(w2(2.75,.02,-.95,.06,.5,-.05)),r.plate([w3(-.55,-.34),w3(-.4,-.42),w3(.42,-.42),w3(.56,-.3),w3(.56,.32),w3(.4,.42),w3(-.42,.42),w3(-.56,.3)],.06,d.skin,e=>Math.max(0,e-.15)*.3,d.rim),r.setTransform(w2(-1.7,.03,2.95,-.1,1.9,.08)),r.plate([w3(-.5,-.3),w3(.6,-.2),w3(.1,.45)],.05,d.stripe,e=>e*e*.3,d.rim),r.setTransform(w2(2.3,.02,3.3,.05,.4,.3)),r.plate([w3(-.45,-.3),w3(.2,-.38),w3(.5,.05),w3(.1,.36),w3(-.4,.22)],.05,d.skin,(e,t)=>Math.abs(t)*.2,d.rim),r.setTransform(null),r.beam(q(1.6,-.2,2.6),q(1.95,.75,2.85),.09,.09,d.frame);let m=new _i;m.name=`wreck`,m.add(C2(r.build(),E3(),`hull`));let h=new os({color:b3,toneMapped:!1}),g=new vs(new lu(.055,0),h);g.name=`instrument-light`,g.scale.set(1,.6,1),g.position.copy(u.lamp),m.add(g);let _=f(s,0,0,.2),v=f(c,-2.3,0,-.5),y=f(l,0,0,-.2);return{object:m,colliders:[{id:`${e}-wreck-nose`,kind:`box`,x:_.x,z:_.z,halfX:1.55,halfZ:2.25,rotation:i,top:1.9},{id:`${e}-wreck-mid`,kind:`box`,x:0,z:-.35,halfX:1.6,halfZ:2.2,rotation:a,top:2},{id:`${e}-wreck-wingroot`,kind:`box`,x:v.x,z:v.z,halfX:.8,halfZ:1.15,rotation:a,top:1},{id:`${e}-wreck-tail`,kind:`box`,x:y.x,z:y.z,halfX:1.45,halfZ:2.1,rotation:o,top:2.4}],anchors:{cockpit:u.cockpit,hatch:f(c,1.75,.2,-.45),light:u.lamp.clone()},update(e,t){let n=t%1.9,r=Math.max(Math.exp(-n*14),n>.28?.6*Math.exp(-(n-.28)*18):0);h.color.copy(b3).multiplyScalar(.05+2.6*r)},dispose(){S2(m)}}}function u6(e){let t=y0(e),n=T0(e+4409),r=new h2({rng:t,skyShade:.16,faceJitter:.05,dust:{color:_3,height:.5,amount:.4}}),i=e6(n,2.9),a=by(p3.clone().lerp(f3,.15)),o=w2(0,0,0,0,0,-.436);r.setTransform(o),r.strut(q(0,-.6,0),q(0,.22,0),.46,.34,6,i.dark,.3),r.plate([w3(-.7,-.5),w3(.55,-.62),w3(.8,.1),w3(.3,.66),w3(-.6,.5)],.06,i.skin,e=>.12+e*.14,i.rim);let s=[.2,.75,1.3,1.85],c=(e,t)=>{let n=e/3*V+.5,r=W(.22,.1,(t-.2)/1.65);return q(Math.cos(n)*r,t,Math.sin(n)*r)};for(let e=0;e<3;e++)r.strut(c(e,.2),c(e,1.85),.03,.024,3,i.frame);for(let e of s)for(let t=0;t<3;t++)r.strut(c(t,e),c((t+1)%3,e),.018,.018,3,i.frame);for(let e=0;e<3;e++)for(let t=0;t<3;t++)(e!==1||t!==2)&&r.strut(c(t,s[e]),c((t+1)%3,s[e+1]),.016,.016,3,i.dark);r.strut(q(0,1.8,0),q(0,1.99,0),.12,.07,5,i.dark,.4);let l=[q(0,1.95,0),q(0,2.5,0),q(.04,2.95,.02),q(.24,3.38,.06),q(.55,3.8,.12)];r.tube(l,e=>W(.05,.03,e),5,a,{capStart:!0,capEnd:!0,facePaint:e=>e%2==1?i.stripe:null}),r.strut(l[4],l[4].clone().add(q(.06,.08,.01)),.045,.02,5,i.dark),r.strut(q(0,2.2,-.58),q(0,2.2,.58),.016,.016,3,i.frame),r.strut(q(0,2.56,-.45),q(0,2.56,.05),.015,.015,3,i.frame),r.strut(q(0,2.56,.05),q(.05,2.36,.4),.015,.012,3,i.frame),r.strut(q(.03,2.92,-.31),q(.03,2.92,.31),.014,.014,3,i.frame);let u=w2(-.17,2.04,.1,-.9,.6,.5),d=new cu([w3(.02,0),w3(.2,.035),w3(.36,.13)],7);r.addGeometry(d,u,a,!0),d.dispose(),r.strut(q(0,0,0).applyMatrix4(u),q(0,.32,0).applyMatrix4(u),.015,.03,3,i.dark),r.setTransform(null),c6(r,q(0,2.5,0).applyMatrix4(o),-.5,.8,q(0,2.5,0).applyMatrix4(o).y-.03,i.dark,.02);let f=new _i;f.name=`antenna-mast`,f.add(C2(r.build(),E3(),`mast`));let p=l[4].clone().applyMatrix4(o);return{object:f,colliders:[{id:`${e}-mast`,kind:`circle`,x:0,z:0,radius:.25,top:p.y}],anchors:{tip:p},dispose(){S2(f)}}}function d6(e){let t=y0(e),n=T0(e+6007),r=new h2({rng:t,skyShade:.16,faceJitter:.05,dust:{color:_3,height:.7,amount:.4}}),i=e6(n,6.1,e=>G(4.2,5.9,e.x)*.75),a=Math.PI/6,o=w2(-7*Math.cos(a)/2,-.35,.2,0,0,a);r.setTransform(o);let s=[[0,.15,.85,.07,.1],[.5,.4,1.3,.14,.12],[1.8,.62,1.6,.2,.03],[3.2,.82,1.95,.26,0],[4.6,.98,2.25,.3,0],[5.7,1.08,2.45,.33,0],[7.1,1.2,2.68,.35,0]],c=e=>{let t=0;for(;t<s.length-2&&s[t+1][0]<e;)t++;let n=s[t],r=s[t+1],i=U((e-n[0])/(r[0]-n[0]));return[W(n[1],r[1],i),W(n[2],r[2],i),W(n[3],r[3],i),W(n[4],r[4],i)]},l=(e,t=1)=>{let[n,r,i,a]=c(e),o=r6(e,n,r,i,a);return t===1?o:wy(o,t)},u=s.slice(0,6).map(([e],n)=>Ty(l(e),t,.015,x3,n===5?.4:0));r.shell(u,u.map(e=>wy(e,.82)),i.skin,i.inner,i.rim,{capStart:!0,skip:(e,t)=>e===3&&(t===1||t===2)||e===4&&t===5,facePaint:(e,t)=>e===1&&t!==0&&t!==7?i.stripe:null});for(let e of[3.9,6.15,6.85])r.frame(l(e,.94),l(e,.6),x3,.06,i.frame);let d=(e,t,n=0)=>{let[r,i,,a]=c(e);return q(e,a+n,r-i*t)},f=d(7.05,.25,.04);r.beam(d(4.9,.25),f,.1,c(6)[2]*.8,i.frame,C3),r.beam(d(4.9,.62),d(6.65,.62,-.18),.09,c(6)[2]*.6,i.frame,C3),r.beam(d(5.5,.42,.13),d(6.5,.42,.1),.05,.05,i.frame),r.beam(d(5.4,.8,.06),d(6.3,.82,-.1),.05,.05,i.frame);let p=q(0,-.43,-.3),m=e=>{let t=d(e,.98),n=t.clone().add(p);return[t.clone().add(q(0,.03,.02)),t.clone().add(q(0,-.03,-.02)),n.clone().add(q(0,-.015,-.01)),n.clone().add(q(0,.015,.01))]};r.loft([m(2),m(3.5)],i.skin,{capStart:!0,capEnd:!0}),r.beam(q(3,-.08,.15),q(3,-.52,.15),.14,.75,i.dark,C3),r.tube([q(3,-.9,1.3),q(3,-.9,1),q(3,-.9,.45),q(3,-.9,-.4),q(3,-.9,-.95),q(3,-.9,-1.2)],e=>[.03,.27,.4,.4,.31,.2][Math.round(e*5)],7,i.skin,{capStart:!0,capEnd:!0,capPaint:i.dark,facePaint:e=>e===2?i.stripe:null}),r.setTransform(null);let h=(e,t,n,a,s)=>{let c=d(e,t,-.1).applyMatrix4(o);c6(r,c,n,a,s<0?c.y-.03:s,i.dark,.03)};h(6.7,.3,.25,.2,-1),h(6.4,.6,.1,-.3,1.9),h(6,.45,-.1,.15,-1);let g=new _i;g.name=`wing-fragment`,g.add(C2(r.build(),E3(),`wing`));let _=f.clone().applyMatrix4(o);return _.y+=.14,{object:g,colliders:[{id:`${e}-wing`,kind:`box`,x:0,z:0,halfX:3.1,halfZ:1.45,rotation:0,top:_.y}],anchors:{perch:_},dispose(){S2(g)}}}function f6(e){let t=y0(e),n=T0(e+8111),r=new h2({rng:t,skyShade:.16,faceJitter:.06,dust:{color:_3,height:.6,amount:.4}}),i=e6(n,7.3),a=w2(0,-.35,-.6,.95,0,0);r.setTransform(a);let o=1.56,s=[[0,.34],[.25,.42],[.6,.58],[1,.78],[1.35,.93],[o,1]],c=(e,t)=>{let n=[];for(let r=0;r<10;r++){let i=r/10*V;n.push(q(Math.cos(i)*t,e,Math.sin(i)*t))}return n},l=s.map(([e,n],r)=>{let i=Ty(c(e,n),t,.012);if(r>=4)for(let e of[2,3])i[e].x*=.8,i[e].z*=.8,i[e].y-=.07;return i});r.shell(l,l.map(e=>wy(e,.9)),(e,t,n)=>{let r=e.y/o,i=xy(Math.floor(Math.atan2(e.z,e.x)*1.6)+Math.floor(r*4)*5,2.2);n.copy(m3).lerp(f3,.25+.3*i),n.lerp(h3,G(.45,.72,r)*.5),n.lerp(g3,G(.74,1,r)*.9)},(e,t,r)=>{r.copy(g3).lerp(m3,.15+.2*(n(e.x*3,e.z*3+e.y)*.5+.5))},(e,t,n)=>{n.copy(g3).lerp(f3,.2+.25*xy(Math.floor(Math.atan2(e.z,e.x)*3),4.4))},{capStart:!0,skip:(e,t)=>e===4&&(t===6||t===7)});for(let[e,t]of[s[2],s[3]])r.frame(c(e,t*1.09),c(e,t*.99),S3,.07,i.dark);r.strut(q(0,-.95,0),q(0,.06,0),.52,.4,8,i.dark,.2),r.strut(q(.3,-.5,0),q(.98,-.45,.1),.26,.2,6,i.frame),r.tube([q(.5,-.3,.3),q(.6,.15,.4),q(.64,.56,.36)],.05,4,i.frame),r.tube([q(-.45,-.35,-.3),q(-.56,.1,-.4),q(-.62,.58,-.34)],.045,4,i.dark),r.setTransform(null);let u=new _i;u.name=`engine-bell`,u.add(C2(r.build(),E3(),`bell`));let d=q(0,o,-1).applyMatrix4(a);return{object:u,colliders:[{id:`${e}-engine`,kind:`circle`,x:0,z:.15,radius:1.2,top:d.y}],anchors:{top:d},dispose(){S2(u)}}}function p6(e){let t=y0(e),n=T0(e+9973),r=new h2({rng:t,skyShade:.16,faceJitter:.04,dust:{color:_3,height:.28,amount:.35}}),i=w2(0,.17,0,.16,.5+J(t,-.4,.4),-.2);r.setTransform(i);let a=(e,t,n)=>{n.copy(m3).lerp(g3,.2+.3*xy(Math.floor(e.y*9)+Math.floor(e.z*9)*3,1.1))},o=(e,t,r)=>{r.copy(v3).lerp(m3,U(n(e.x*6,e.z*6+e.y*4)*.5)*.45)},s=by(p3),c=(e,t)=>{let n=.2*t,r=.22*t,i=.06*t;return[q(e,-n+i,r),q(e,n-i,r),q(e,n,r-i),q(e,n,-r+i),q(e,n-i,-r),q(e,-n+i,-r),q(e,-n,-r+i),q(e,-n,r-i)]},l=[c(-.36,1.1),c(-.27,1.1),c(-.245,1),c(-.07,1),c(.07,1),c(.245,1),c(.27,1.1),c(.36,1.1)],u=[a,a,o,s,o,a,a];r.loft(l,o,{capStart:!0,capEnd:!0,capPaint:a,facePaint:e=>u[e]}),r.beam(q(-.16,.19,0),q(-.16,.31,0),.035,.035,a),r.beam(q(-.175,.31,0),q(.175,.31,0),.04,.04,a),r.beam(q(.16,.31,0),q(.16,.19,0),.035,.035,a),r.strut(q(.19,.19,.12),q(.19,.24,.12),.06,.05,6,a),r.setTransform(null);let d=new _i;d.name=`flight-recorder`,d.add(C2(r.build(),E3(),`case`));let f=new os({color:b3,toneMapped:!1}),p=new vs(new lu(.045,0),f);p.name=`recorder-light`;let m=q(.19,.262,.12).applyMatrix4(i);p.position.copy(m),p.scale.set(1,.7,1),d.add(p);let h=0,g=!1,_=0,v=e=>{let t;if(g)t=.5+.06*Math.sin(e*1.3);else{let n=e%2.6;t=Math.max(.04,Math.exp(-n*4.5))*(1+1.4*h)+.3*h}f.color.copy(b3).multiplyScalar(.05+2.4*t),p.scale.setScalar(1+.35*h).multiply(T3)};return v(0),{object:d,colliders:[{id:`${e}-recorder`,kind:`circle`,x:0,z:0,radius:.38,top:.45}],anchors:{light:m},setHighlight(e){h=U(e),v(_)},setFound(){g=!0,v(_)},update(e,t){_=t,v(t)},dispose(){S2(d)}}}function m6(e){let t=y0(e),n=T0(e+911),r=e6(n,3.3,e=>U(n(e.x*1.7,e.z*1.7)*.6)),i=e=>{let n=new h2({rng:t,skyShade:.16,faceJitter:.06});return e(n),n.build()},a=(e,t,n)=>e.x>-.02?r.stripe(e,t,n):r.skin(e,t,n),o=(e,t,n)=>{let r=.11*t,i=.03;return[q(e,-r+i,.14*t+n),q(e,r-i,.14*t+n),q(e,r,.14*t-i+n),q(e,r,-.14*t+i),q(e,r-i,-.14*t),q(e,-r+i,-.14*t),q(e,-r,-.14*t+i),q(e,-r,.14*t-i+n)]};return[i(e=>e.plate([w3(-.55,-.32),w3(.1,-.42),w3(.58,-.2),w3(.5,.3),w3(-.1,.4),w3(-.5,.22)],.035,r.skin,(e,t)=>Math.max(0,e-.1)*.45+Math.abs(t)*.05,r.rim)),i(e=>{let t=q(-.6,.012,0),n=q(.05,.012,.06),i=q(.55,.2,-.1),a=q(0,.045,.05);e.beam(t,n,.1,.024,r.frame,S3),e.beam(t.clone().add(a),n.clone().add(a),.024,.09,r.frame,S3),e.beam(n,i,.1,.024,r.frame,S3),e.beam(n.clone().add(a),i.clone().add(a),.024,.09,r.dark,S3)}),i(e=>{let t=[];for(let e=0;e<=5;e++){let n=-.6+e*.24;t.push(q(Math.sin(n)*.9,.05+(e===5?.08:0),Math.cos(n)*.9-.8))}e.tube(t,.05,4,r.frame)}),i(e=>e.plate([w3(-.4,-.25),w3(.45,-.12),w3(.05,.38)],.04,a,e=>e*e*.35,r.rim)),i(e=>{e.tube([q(-.3,.036,-.05),q(0,.04,0),q(.22,.05,.12),q(.3,.17,.2)],.035,5,r.dark),e.tube([q(-.25,.026,.08),q(.05,.03,.1),q(.28,.028,-.02)],.025,4,r.frame)}),i(e=>{e.setTransform(w2(0,.1,0,.12,0,.1)),e.loft([o(-.17,1,0),o(.02,1,.03),o(.17,.78,.05)],r.dark,{capStart:!0,capEnd:!0,capPaint:r.frame,facePaint:e=>e===0?r.stripe:null})})]}var h6=iv.crashSite,g6=6743,_6={minX:-110,maxX:110,minZ:-260,maxZ:60},v6={x:0,z:0},y6=[6,55],b6=[.7,7],x6=-1.72,S6={x:-4,z:3,heading:yn.degToRad(200)},C6={x:3,z:-5},w6={x:7,z:6},T6={x:10.5,z:26},E6={x:-6,z:-30},eb={x:10,z:-62},tb={x:-55,z:-80},nb={x:-14,z:-100},rb={x:4,z:-145},ib={x:0,z:-200},ab={x:-20,z:-245},ob=Math.atan2(ab.x-ib.x,ab.z-ib.z)+V,sb={x:Math.sin(ob),z:Math.cos(ob)},cb=Math.hypot(ab.x-ib.x,ab.z-ib.z),lb=Math.PI,ub=[[-340,-128],[-250,-152],[-170,-136],[-105,-151],[-48,-141],[rb.x,rb.z],[52,-153],[112,-139],[185,-155],[260,-137],[340,-150]],db={direction:lb,strength:.03,gustiness:.05,gustInterval:[16,28],turbulence:.1},fb={direction:lb,strength:.22,gustiness:.25,gustInterval:[9,18],turbulence:.3},pb={direction:ob,strength:.45,gustiness:.4,gustInterval:[6,12],turbulence:.35},mb=yn.degToRad(24),hb={skyTop:h6.skyTop,skyHorizon:h6.skyHorizon,skyBottom:h6.fog,fogColor:h6.fog,fogDensity:.0065,sunColor:0xfff1de,sunIntensity:3.3,sunDirection:new R(sb.x*Math.cos(mb),Math.sin(mb),sb.z*Math.cos(mb)).normalize(),hemiSky:0xb6c6d6,hemiGround:0xcbb898,hemiIntensity:1.45,exposure:1.16,sunDisc:.6,saturation:.93,contrast:1.04,tint:0xf8f9fb,vignette:.28,bloom:.26,dustColor:0xe6dcc8,dustAmount:.28},gb={sunColor:0xffe2b6,sunIntensity:3.7,tint:0xfff5e6,saturation:1,bloom:.4,sunDisc:.75,dustAmount:.4};function _b(e,t){let n=Math.max(_6.minX-e,0,e-_6.maxX),r=Math.max(_6.minZ-t,0,t-_6.maxZ);return Math.hypot(n,r)}var vb={distance:0,t:0,side:1};function yb(e,t){let n=G(-266,-360,t)*(.12+.88*function(e,t){return ay(e,t,ab.x,ab.z,ab.x+sb.x*700,ab.z+sb.z*700,vb),G(16,70,vb.distance)}(e,t)),r=G(230,430,Math.abs(e))*.55,i=G(260,520,t)*.35;return Math.max(n,r,i)}function bb(){let e=T0(6754),t=T0(6766),n=sy(6780,yn.degToRad(196),340,24),r=sy(6784,yn.degToRad(202),520,62),i=new z(h6.sandLight),a=new z(h6.sand),o=new z(h6.sandShadow),s=new z(h6.sand).lerp(new z(h6.rust),.07),c=new z(h6.sandShadow).lerp(new z(h6.skyTop),.3),l=new z(h6.rock),u=new z(h6.rockDark),d=new z(h6.scorch),f=new z(h6.sandShadow).lerp(new z(h6.ancient),.32),p=new z;return dy({seed:g6,levels:[{minX:-160,maxX:160,minZ:-330,maxZ:110,cell:2,chunkCells:55},{minX:-440,maxX:440,minZ:-640,maxZ:360,cell:10,chunkCells:30},{minX:-1e3,maxX:1e3,minZ:-1240,maxZ:760,cell:40,chunkCells:25}],layers:[{kind:`fbm`,amplitude:1.1,wavelength:150,octaves:3},{kind:`ridged`,amplitude:1.5,wavelength:62,stretch:3.2,rotation:.2,warp:14,octaves:2,power:1.6,mask:(e,t)=>{let n=_b(e,t);return(.5+.5*G(0,30,n))*(1-G(30,48,n))}},{kind:`ridged`,amplitude:5.5,wavelength:150,stretch:2.5,rotation:.35,warp:30,octaves:1,power:1.5,mask:(e,t)=>G(20,170,_b(e,t))},{kind:`ridged`,amplitude:44,wavelength:220,warp:40,octaves:3,gain:.5,power:1.4,mask:yb}],features:[{type:`ridge`,points:ub,height:7.4,widthLeft:23,widthRight:31,variation:.16,variationPhase:.8,taper:70},{type:`crater`,x:y6[0]+.8,z:y6[1]+3,radius:4,depth:.55,rim:.35},{type:`trench`,from:y6,to:b6,width:6.5,depthStart:.25,depthEnd:1,berm:.45},{type:`crater`,x:T6.x,z:T6.z,radius:3.2,depth:.5,rim:.3},{type:`flatten`,x:v6.x,z:v6.z,radius:6,falloff:5,strength:.8},{type:`raise`,x:v6.x-.5,z:v6.z-3.8,radius:2.5,falloff:4.5,amount:.55},{type:`raise`,x:tb.x,z:tb.z,radius:1.5,falloff:5,amount:-.45},{type:`raise`,x:nb.x,z:nb.z,radius:1.2,falloff:5,amount:.45},{type:`raise`,x:eb.x+1.5,z:eb.z-2,radius:2,falloff:6,amount:.4},{type:`flatten`,x:ib.x,z:ib.z,radius:16,falloff:18,strength:.92},{type:`raise`,x:ib.x,z:ib.z,radius:13,falloff:19,amount:-1.7},{type:`custom`,apply:(e,t,n)=>{let r=Math.hypot(e-ib.x,t-ib.z);return r>31||r<12.5?n:n+.11*Math.cos(r*V/8)*oy(r,22,31)*G(12.5,16,r)}},{type:`flatten`,x:ab.x,z:ab.z,radius:9,falloff:12,strength:.9},{type:`raise`,x:ab.x,z:ab.z,radius:6,falloff:22,amount:1.4}],paint:(m,h)=>{let{x:g,z:_}=m,v=E0(e,g/210,_/210,2),y=m.cell<=2?1:m.cell<=10?.45:0,b=.5+.18*v+(.15*n(g,_)+.12*r(g,_))*y;b+=.3*H(m.nz*3.4,-1,1);let x=H(m.hollow/.9,-1,1);b-=.22*x,(b=U(b))<.5?h.copy(o).lerp(a,b*2):h.copy(a).lerp(i,(b-.5)*2),x>0&&h.lerp(c,.38*x);let S=E0(e,g/330+40,_/330-17,2);S>0&&h.lerp(s,.6*S);let C=U(G(.1,.3,m.slope)*G(3,9,m.height)+.55*G(16,34,m.height));if(C>0){let e=Math.sin(m.height*.5+v*2.4)>0?.25:.7;p.copy(l).lerp(u,e),h.lerp(p,C*.9)}if(ay(g,_,y6[0],y6[1],v6.x,v6.z,vb),vb.distance<6.5){let e=.62+.38*t(g/4.5,_/4.5),n=4.2+1.6*t(_/9,3.3),r=oy(vb.distance,.8,n)*(.3+.7*vb.t)*e;h.lerp(d,.8*U(r))}let w=Math.hypot(g-v6.x,_-(v6.z+1));w<13&&h.lerp(d,.42*oy(w,4,13)*(.7+.3*t(g/3.1+9,_/3.1)));let T=Math.hypot(g-T6.x,_-T6.z);T<6&&h.lerp(d,.5*oy(T,1,6));let E=Math.hypot(g-ib.x,_-ib.z);E<32&&h.lerp(f,.5*oy(E,11,32));let D=Math.hypot(g-ab.x,_-ab.z);D<24&&h.lerp(f,.4*oy(D,7,24)),ay(g,_,ib.x,ib.z,ab.x,ab.z,vb),vb.distance<4.5&&E>13&&h.lerp(i,.3*oy(vb.distance,1.2,4.5))},surface:(e,t,n,r)=>Math.hypot(e-ib.x,t-ib.z)<2.6||r>.12&&n>4&&yb(e,t)>.2||n>20?`stone`:`sand`,facetJitter:.012,facetSoftness:.82})}var xb={base:h6.rock,dark:h6.rockDark,band:h6.rust,dust:h6.sand},Sb=[{seed:6844,kind:`boulder`,radius:1,height:.95,palette:xb,bandStrength:.25},{seed:6845,kind:`boulder`,radius:1.1,height:.7,palette:xb,bandStrength:0},{seed:6846,kind:`slab`,radius:1.2,height:.45,palette:xb,bandStrength:.2},{seed:6847,kind:`spire`,radius:.55,height:2.6,lean:.27,leanHeading:.9,palette:xb,bandStrength:.55},{seed:6848,kind:`shard`,radius:.5,height:1.6,lean:.3,leanHeading:2.4,palette:xb,bandStrength:.4}],Cb=[{variant:1,x:-4.3,z:-29.1,scale:.36,yaw:1.1},{variant:2,x:-7.7,z:-31.5,scale:.5,yaw:.4},{variant:3,x:58,z:-22,scale:2.6,yaw:.2},{variant:3,x:61.6,z:-25.2,scale:1.9,yaw:2.3,pitch:.06},{variant:3,x:55.4,z:-26.6,scale:1.25,yaw:4.1},{variant:4,x:63.2,z:-20.1,scale:1.2,yaw:1.4},{variant:0,x:56.8,z:-18.4,scale:.8,yaw:3},{variant:2,x:-58.6,z:-82.6,scale:1.1,yaw:2},{variant:4,x:-52.1,z:-83.5,scale:.9,yaw:5.2},{variant:0,x:-12.3,z:-101.7,scale:.5,yaw:.7},{variant:3,x:-62,z:-146.5,scale:1.6,yaw:1},{variant:0,x:-58.4,z:-145.2,scale:1.3,yaw:2.2},{variant:0,x:78,z:-146.2,scale:1.6,yaw:4},{variant:1,x:81.2,z:-143.6,scale:1,yaw:.3},{variant:2,x:28,z:-183,scale:1.3,yaw:.9},{variant:0,x:-30,z:-215,scale:1.2,yaw:3.3},{variant:4,x:25,z:-223,scale:1.4,yaw:.2},{variant:0,x:-43,z:-235,scale:2.2,yaw:1.9},{variant:1,x:3,z:-258,scale:1.8,yaw:.5},{variant:3,x:-41,z:-257,scale:2,yaw:3.6},{variant:2,x:4,z:-235,scale:1.5,yaw:2.7},{variant:0,x:-26,z:37,scale:1.1,yaw:5},{variant:3,x:-142,z:-42,scale:4.2,yaw:.6},{variant:0,x:136,z:-96,scale:4,yaw:2.1},{variant:3,x:-130,z:-178,scale:5,yaw:3.9},{variant:1,x:131,z:-207,scale:5,yaw:1.2},{variant:0,x:142,z:22,scale:3.5,yaw:4.4},{variant:2,x:-136,z:46,scale:4,yaw:.1},{variant:3,x:62,z:-291,scale:6,yaw:2.9},{variant:0,x:-80,z:-289,scale:6,yaw:5.6},{variant:1,x:4,z:96,scale:3,yaw:1.7}],wb=[{seed:1,x:40,z:-300,radius:6.5,height:34,tiers:3,sides:6,lean:.2,leanHeading:4.2,step:.08},{seed:2,x:52,z:-313,radius:5,height:24,tiers:2,sides:6,lean:.27,leanHeading:4,step:.06},{seed:3,x:31,z:-318,radius:4,height:16,tiers:2,sides:5,lean:.14,leanHeading:4.6,step:.06},{seed:4,x:-112,z:-312,radius:27,height:38,tiers:3,elongation:1.3,yaw:.5},{seed:5,x:-10,z:-372,radius:31,height:46,tiers:4,elongation:1.6,yaw:2},{seed:6,x:-150,z:-385,radius:34,height:58,tiers:4,elongation:1.4,yaw:.9},{seed:7,x:-45,z:-470,radius:42,height:66,tiers:5,elongation:1.5,yaw:2.2},{seed:8,x:-200,z:-470,radius:46,height:74,tiers:5,elongation:1.3,yaw:.4},{seed:9,x:75,z:-405,radius:34,height:50,tiers:4,elongation:1.8,yaw:1.2},{seed:10,x:150,z:-338,radius:24,height:30,tiers:3,elongation:1.5,yaw:2.6},{seed:11,x:232,z:-120,radius:30,height:26,tiers:3,elongation:1.9,yaw:1.5},{seed:12,x:-244,z:-62,radius:34,height:30,tiers:3,elongation:1.6,yaw:1.8},{seed:13,x:-214,z:-252,radius:26,height:36,tiers:3},{seed:14,x:214,z:-262,radius:9,height:38,tiers:3,sides:6,lean:.16,leanHeading:5,step:.07},{seed:15,x:252,z:58,radius:28,height:22,tiers:2,elongation:2,yaw:.7},{seed:16,x:-192,z:152,radius:30,height:20,tiers:2,elongation:1.7,yaw:2.4},{seed:17,x:118,z:214,radius:36,height:24,tiers:3,elongation:1.6,yaw:.2},{seed:18,x:-42,z:252,radius:30,height:18,tiers:2,elongation:2.1,yaw:1.4}],Tb=[{kind:`mushroom`,x:-6.9,z:-28.3,count:7,radius:1.3},{kind:`mushroom`,x:11.6,z:-60.4,count:6,radius:1.5},{kind:`mushroom`,x:-13.1,z:-98.9,count:8,radius:1.6},{kind:`mushroom`,x:-54.2,z:-79,count:9,radius:1.5,scale:1.2},{kind:`mushroom`,x:59.4,z:-23.6,count:9,radius:2.2,scale:1.3},{kind:`mushroom`,x:-60.2,z:-144.6,count:5,radius:1.4},{kind:`mushroom`,x:9.5,z:-186.5,count:6,radius:1.6},{kind:`mushroom`,x:-13,z:-210,count:5,radius:1.4},{kind:`tuft`,x:-18,z:-52,count:4,radius:2.5},{kind:`tuft`,x:-3.4,z:-33.2,count:3,radius:1.2},{kind:`tuft`,x:16,z:-84,count:5,radius:3},{kind:`tuft`,x:-40,z:-70,count:3,radius:2.4},{kind:`tuft`,x:-9.4,z:-97.2,count:3,radius:1.5},{kind:`tuft`,x:-22,z:-118,count:5,radius:3},{kind:`tuft`,x:10,z:-126,count:4,radius:2.6},{kind:`tuft`,x:48,z:-30,count:4,radius:2.5},{kind:`tuft`,x:30,z:-170,count:4,radius:2.5},{kind:`tuft`,x:-25,z:-232,count:4,radius:2.5}],Eb=[[E6.x,E6.z,3.2,12],[v6.x-2,v6.z-9,6,16],[eb.x,eb.z,5,10],[nb.x,nb.z,3.5,10],[tb.x,tb.z,3.5,9],[59,-23,7,16],[-60,-146,5,10],[79.5,-145,5,10],[27,-184,4,8],[-22,-246,16,22]],e8=e=>{let t=new _i;t.name=`chapter:crash-site`;let n=[],r=[],i=[],a=y0(6750),o=t=>{for(let n of t)e.collision.add(n),r.push(n.id)},s=bb();t.add(s.group),n.push(s);let c=(e,t,n=0)=>new R(e,s.heightAt(e,t)+n,t),l=(e,r,a,c,l=0,u={})=>{let d=mv(e,s,{id:`ch1:${r}`,x:a,z:c,rotation:l,footprint:u.footprint,yOffset:u.yOffset});return t.add(e.object),u.collide!==!1&&o(d.colliders),e.update&&i.push(e),n.push(e),d},u=(t,n,r)=>{let i=new R(t,0,n);return e.collision.resolve(i,r),{x:i.x,z:i.z}},d=l(l6(6744),`wreck`,v6.x,v6.z,x6,{footprint:5}),f=l(u6(6745),`mast`,C6.x,C6.z,.7);l(f6(6746),`engine`,T6.x,T6.z,2.1,{yOffset:-.15});let p=u(w6.x,w6.z,.7),m=l(p6(6747),`recorder`,p.x,p.z,.9),h=u(-7.6,6.4,.9);l(ty(6748),`crate`,h.x,h.z,.55);let g=u(C6.x-2.1,C6.z+.5,.5),_=l(ny(6751),`spar`,g.x,g.z,2.6),v=ry(e.wind.uniforms,6752);v.mesh.position.copy(_.anchor(`tie`)),t.add(v.mesh),n.push(v);let y=u(S6.x,S6.z,.9),b=c(y.x,y.z),x=d.anchor(`hatch`),S=fv({roughness:1});S.polygonOffset=!0,S.polygonOffsetFactor=-2,S.polygonOffsetUnits=-2;let C=new z(h6.sandShadow).lerp(new z(h6.scorch),.38),w=wv([[x.x,x.z],[(x.x+y.x)*.5+.5,(x.z+y.z)*.5-.4],[y.x+.25,y.z-.2]],s,{width:e=>.55-.2*e+.08*Math.sin(e*19),color:(e,t)=>t.copy(C).multiplyScalar(1+.06*Math.sin(e*31)),step:.35,lift:.035}),T=new vs(w,S);T.name=`drag-marks`,T.receiveShadow=!0,t.add(T),n.push({dispose:()=>(w.dispose(),S.dispose())});let E=m6(6753),D=E3(),O=[],k=(t,n,r)=>{e.collision.blocked(t,n,.3)||O.push({variant:Math.floor(a()*E.length),x:t,y:s.heightAt(t,n)-.04*r,z:n,yaw:a()*V,pitch:x0(a,-.35,.35),roll:x0(a,-.35,.35),scale:r})};for(let e=0;e<22;e++){let e=a()**.8,t=(a()<.5?-1:1)*x0(a,2.6,7.5);k(y6[0]+(b6[0]-y6[0])*e+t,y6[1]+(b6[1]-y6[1])*e+x0(a,-1.5,1.5),x0(a,.6,1.25))}for(let e=0;e<14;e++){let e=a()*V,t=x0(a,6.5,14);k(v6.x+Math.cos(e)*t,v6.z+Math.sin(e)*t,x0(a,.6,1.3))}for(let e=0;e<6;e++)k(x0(a,-7,9),x0(a,-24,-13),x0(a,.5,1));for(let e=0;e<4;e++)k(T6.x+x0(a,-4,4),T6.z+x0(a,-4,4),x0(a,.7,1.2));for(let e=0;e<5;e++)k(eb.x+x0(a,-6,6),eb.z+x0(a,-5,5),x0(a,.6,1.1));let A=new vv(E,D,O,{name:`debris`});t.add(A.group),n.push(A,{dispose:()=>{for(let e of E)e.dispose();D.dispose()}});let ee=l(_v({seed:6763,kind:`boulder`,radius:1.15,height:1.2,palette:xb,bandStrength:.35}),`rest-rock`,E6.x,E6.z,.6),j=l(d6(6764),`wing`,eb.x,eb.z,.7),te=l(u3(6765),`mark`,tb.x,tb.z,.5,{yOffset:-.1}),M=l(Cv(6766,{bark:h6.rockDark,barkDark:h6.scorch,bone:h6.sandShadow,thorn:h6.rust}),`thorn`,nb.x,nb.z,-1.3),ne=l(y4({seed:6767,height:4.2,lean:.12,hook:!0}),`sentinel`,-9.5,-146.2,2.2),N=l(r3(6773),`ring`,ib.x,ib.z,0,{footprint:11}),re=l(c3(6774),`gate`,ab.x,ab.z,ob-Math.PI,{footprint:6}),ie=[];for(let e=0;e<6;e++){let t=15.5+e*((cb-11-15.5)/5),n=(e%2==0?1:-1)*1.7,r=ib.x+sb.x*t+sb.z*n,i=ib.z+sb.z*t-sb.x*n,a=l(l3(6783+e),`pylon${e}`,r,i,ob+e*.4,{collide:!1});a.prop.setRise(0),a.prop.setGlow(0),ie.push({placed:a,rise:0,solid:!1,chimed:!1})}let ae=new yv(Sb,Cb,s,`ch1:rock`);t.add(ae.group),o(ae.colliders),n.push(ae);let oe=new bv(wb,s,{...xb,dust:h6.sandShadow});t.add(oe.mesh),n.push(oe);let se=Sv(6793,{...xb,band:h6.rock}),ce=fv(),le=[];for(let[e,t,n,r]of Eb)for(let i=0;i<r;i++){let r=a()*V,i=a()**.6*n,o=e+Math.cos(r)*i,c=t+Math.sin(r)*i,l=x0(a,.5,2.3);le.push({variant:Math.floor(a()*se.length),x:o,y:s.heightAt(o,c)-.01,z:c,yaw:a()*V,pitch:x0(a,-.3,.3),scale:l})}let ue=new vv(se,ce,le,{name:`pebbles`,castShadow:!1});t.add(ue.group),n.push(ue,{dispose:()=>{for(let e of se)e.dispose();ce.dispose()}});let de=new _y({seed:6803,clusters:Tb,terrain:s,windUniforms:e.wind.uniforms,density:s0[e.settings.quality].vegetation,colors:{cap:h6.rockDark,capDark:h6.scorch,stalk:h6.sandShadow,blade:h6.plant,bladeDark:h6.rockDark,bladeTip:h6.sand}});t.add(de.group),n.push(de);let fe=c(rb.x,rb.z,1.7),pe=N.anchor(`heart`),me=re.anchor(`centre`),he=re.anchor(`threshold`),ge={beats:[{id:`snag-mast`,kind:`caught`,position:f.anchor(`tip`),releaseRadius:5,hold:2,requiresFlag:`awake`},{id:`first-rest`,kind:`rest`,travel:`drift`,position:ee.anchor(`top`).add(new R(0,.1,0)),releaseRadius:5,hold:2},{id:`debris-wait`,kind:`wait`,travel:`lead`,position:j.anchor(`perch`).add(new R(0,.15,0)),releaseRadius:7},{id:`thorn-snag`,kind:`caught`,travel:`lead`,position:M.anchor(`snag`),releaseRadius:5,hold:2.5},{id:`ridge-crest`,kind:`wait`,travel:`rush`,position:fe,releaseRadius:9},{id:`stones-circle`,kind:`circle`,travel:`lead`,position:N.anchor(`above`),circleRadius:5,requiresFlag:`stones-awake`},{id:`gate-reveal`,kind:`reveal`,travel:`lead`,position:me.clone(),releaseRadius:10}]},_e=[{id:`ridge-crest`,center:c(rb.x,rb.z),radius:14},{id:`stones-approach`,center:c(ib.x,ib.z),radius:30},{id:`wind-gate`,center:he.clone(),radius:9}],ve=[{id:`ch1-hull-lee`,kind:`calm`,center:b.clone(),radius:6,strength:.65},{id:`ch1-ring-vortex`,kind:`vortex`,center:N.anchor(`above`),radius:15,strength:.35},{id:`ch1-gate-funnel`,kind:`funnel`,center:me.clone(),radius:17,strength:.8,direction:ob}],ye=[{id:`listening-stones`,position:c(ib.x,ib.z,4.5),radius:36,weight:.55,framing:{distance:44,pitch:yn.degToRad(29)}},{id:`wind-gate`,position:me.clone().add(new R(0,8,0)),radius:30,weight:.6,framing:{distance:64,pitch:yn.degToRad(17),fov:34}}],be={id:`heart-stone`,position:pe.clone(),radius:3.4,enabled:!0,once:!0,setHighlight:e=>N.prop.setHeartHighlight(e),onInteract:()=>void 0},xe={id:`flight-recorder`,position:m.anchor(`light`),radius:2.4,enabled:!0,once:!0,setHighlight:e=>m.prop.setHighlight(e),onInteract:()=>void 0},Se={id:`mark-stone`,position:te.anchor(`glyph`),radius:2.4,enabled:!0,once:!0,setHighlight:e=>te.prop.setHighlight(e),onInteract:()=>void 0},Ce={wakeStarted:!1,wakeClock:0,pylonsDone:!1,recorderFound:!1,markFound:!1},we=()=>{Ce.wakeStarted||(Ce.wakeStarted=!0,Ce.wakeClock=0,N.prop.wake())},Te=()=>{Ce.wakeStarted=!0,Ce.wakeClock=9.6,N.prop.setAwake();for(let e of ie)e.chimed=!0;e.wind.setProfile(pb,.5),e.atmosphere.adjust(gb,.5)},Ee=new R(ib.x+sb.x*14,s.heightAt(ib.x,ib.z)+7,ib.z+sb.z*14),et=me.clone().add(new R(0,6,0)),tt=[{id:`ch1-start`,when:{type:`start`},do:[{type:`player-control`,enabled:!1},{type:`call`,fn:e=>e.player.setLying()},{type:`music`,intensity:0,blend:.5},{type:`wait`,seconds:2.5},{type:`player-action`,action:`wake`,wait:!0},{type:`flag`,flag:`awake`},{type:`milestone`,id:`ch1-awake`},{type:`player-control`,enabled:!0},{type:`wait`,seconds:2},{type:`wind-profile`,profile:fb,blend:8},{type:`gust`,power:.25,duration:3,heading:lb},{type:`card`,...av[`crash-site`]}]},{id:`ch1-first-follow`,when:{type:`cloth-beat`,beatId:`first-rest`,phase:`released`},do:[{type:`milestone`,id:`ch1-first-follow`},{type:`player-confidence`,value:.15},{type:`music`,intensity:.2,blend:6}]},{id:`ch1-ridge`,when:{type:`zone`,id:`ridge-crest`},do:[{type:`milestone`,id:`ch1-ridge`},{type:`gust`,power:.6,duration:3.5,heading:lb},{type:`music`,intensity:.45,blend:4},{type:`shot`,wait:!0,shot:{target:Ee,framing:{distance:108,pitch:yn.degToRad(11),yaw:yn.degToRad(9),fov:30},blendIn:3,hold:4,blendOut:2.5,keepPlayer:.3}}]},{id:`ch1-stones-approach`,when:{type:`zone`,id:`stones-approach`},do:[{type:`cloth-react`,kind:`attend`},{type:`music`,intensity:.55,blend:5}]},{id:`ch1-heart-stone`,when:{type:`interact`,id:`heart-stone`},do:[{type:`player-control`,enabled:!1},{type:`sound`,id:`resonate`},{type:`call`,fn:()=>we()},{type:`cloth-react`,kind:`still`},{type:`flag`,flag:`stones-awake`},{type:`milestone`,id:`ch1-stones-awake`},{type:`wait`,seconds:2.2},{type:`atmosphere`,partial:gb,blend:7},{type:`wind-profile`,profile:pb,blend:6},{type:`gust`,power:.55,duration:4,heading:ob},{type:`shot`,wait:!0,shot:{target:et,framing:{distance:72,pitch:yn.degToRad(9),yaw:ob-Math.PI,fov:32},blendIn:2.5,hold:3.5,blendOut:2.5,keepPlayer:.35}},{type:`player-control`,enabled:!0},{type:`player-confidence`,value:.4},{type:`music`,intensity:.7,blend:4}]},{id:`ch1-recorder`,when:{type:`interact`,id:`flight-recorder`},do:[{type:`flag`,flag:`found-recorder`},{type:`sound`,id:`chime`}]},{id:`ch1-mark`,when:{type:`interact`,id:`mark-stone`},do:[{type:`flag`,flag:`found-mark`},{type:`sound`,id:`chime`},{type:`cloth-react`,kind:`attend`}]},{id:`ch1-gate-threshold`,when:{type:`zone`,id:`wind-gate`},once:!1,do:[{type:`call`,fn:e=>{e.story.getFlag(`stones-awake`)&&!e.story.getFlag(`ch1-gate-passed`)&&e.story.setFlag(`ch1-gate-passed`)}}]},{id:`ch1-complete`,when:{type:`flag`,flag:`ch1-gate-passed`},do:[{type:`milestone`,id:`ch1-complete`},{type:`gust`,power:.8,duration:4,heading:ob},{type:`complete-chapter`,next:`red-canyons`}]}];return{id:`crash-site`,title:`The Crash`,group:t,terrain:s,spawn:{position:b,heading:S6.heading},route:ge,windProfile:db,windZones:ve,atmosphere:hb,interactables:[be,xe,Se],zones:_e,storyBeats:tt,cameraInterests:ye,bounds:_6,update:(t,n)=>{for(let e=0;e<i.length;e++)i[e].update?.(t,n);let r=e.story,a=r.getFlag(`stones-awake`);if(a&&!Ce.wakeStarted&&Te(),a&&be.enabled&&(be.enabled=!1),!Ce.recorderFound&&r.getFlag(`found-recorder`)&&(Ce.recorderFound=!0,m.prop.setFound(),xe.enabled=!1),!Ce.markFound&&r.getFlag(`found-mark`)&&(Ce.markFound=!0,te.prop.setFound(),Se.enabled=!1),Ce.wakeStarted&&!Ce.pylonsDone){Ce.wakeClock+=t;let n=N.prop.awake,r=!0;for(let t=0;t<ie.length;t++){let i=ie[t],a=U((Ce.wakeClock-2.4-t*.6)/2.6);a>0&&!i.chimed&&(i.chimed=!0,e.audio.play(`chime`,{position:i.placed.prop.object.position,volume:.3}));let s=_0(a);s!==i.rise&&(i.rise=s,i.placed.prop.setRise(s),i.placed.prop.setGlow(s*(.55+.45*n))),!i.solid&&s>.5&&(i.solid=!0,o(i.placed.colliders)),a<1&&(r=!1)}let i=G(.55,1,n);re.prop.setGlow(i*.85),ne.prop.setGlow(i*.6),r&&n>=1&&(Ce.pylonsDone=!0)}},dispose:()=>{for(let t of r)e.collision.remove(t);r.length=0;for(let t of ve)e.wind.removeZone(t.id);for(let e of n)e.dispose();n.length=0,i.length=0,t.clear()},stats:{terrainTriangles:s.triangleCount,terrainChunks:s.chunkCount}}};function t8(e,t,n=new R){let r=yn.degToRad(e),i=yn.degToRad(t),a=Math.cos(i);return n.set(Math.sin(r)*a,Math.sin(i),Math.cos(r)*a).normalize()}var n8={"crash-site":{skyTop:iv.crashSite.skyTop,skyHorizon:iv.crashSite.skyHorizon,skyBottom:iv.crashSite.fog,fogColor:iv.crashSite.fog,fogDensity:.0075,sunColor:0xfff0d9,sunIntensity:3.4,sunDirection:t8(328,31),hemiSky:0xb4c4d4,hemiGround:0xcbb696,hemiIntensity:1.35,exposure:1,sunDisc:.5,saturation:.94,contrast:1.04,tint:0xfffaf1,vignette:.28,bloom:.25,dustColor:0xe6dcc8,dustAmount:.3},"red-canyons":{skyTop:iv.redCanyons.skyTop,skyHorizon:iv.redCanyons.skyHorizon,skyBottom:iv.redCanyons.fog,fogColor:iv.redCanyons.fog,fogDensity:.006,sunColor:0xffd0a0,sunIntensity:3.9,sunDirection:t8(284,22),hemiSky:8825502,hemiGround:0xc46a45,hemiIntensity:1,exposure:1,sunDisc:.65,saturation:1.08,contrast:1.1,tint:0xfff2e4,vignette:.3,bloom:.3,dustColor:iv.redCanyons.sand,dustAmount:.55},"silent-architecture":{skyTop:iv.silentArchitecture.skyTop,skyHorizon:iv.silentArchitecture.skyHorizon,skyBottom:iv.silentArchitecture.fog,fogColor:iv.silentArchitecture.fog,fogDensity:.012,sunColor:iv.silentArchitecture.ivory,sunIntensity:4.4,sunDirection:t8(232,14),hemiSky:5327484,hemiGround:2959424,hemiIntensity:.9,exposure:1.05,sunDisc:.25,saturation:.96,contrast:1.16,tint:0xf4eeff,vignette:.45,bloom:.6,dustColor:iv.silentArchitecture.ivory,dustAmount:.35},"forgotten-city":{skyTop:iv.forgottenCity.skyTop,skyHorizon:iv.forgottenCity.skyHorizon,skyBottom:iv.forgottenCity.fog,fogColor:iv.forgottenCity.fog,fogDensity:.022,sunColor:0xd9d0da,sunIntensity:1.3,sunDirection:t8(300,42),hemiSky:0xc6bdca,hemiGround:7037554,hemiIntensity:1.7,exposure:1,sunDisc:.15,saturation:.8,contrast:.97,tint:0xf6f0f6,vignette:.35,bloom:.5,dustColor:iv.forgottenCity.skyHorizon,dustAmount:.6},"white-fields":{skyTop:iv.whiteFields.skyTop,skyHorizon:iv.whiteFields.skyHorizon,skyBottom:iv.whiteFields.fog,fogColor:iv.whiteFields.fog,fogDensity:.0055,sunColor:iv.whiteFields.sun,sunIntensity:3,sunDirection:t8(262,46),hemiSky:0xbcd3dc,hemiGround:0xd6d9bd,hemiIntensity:1.45,exposure:1,sunDisc:.7,saturation:1,contrast:1,tint:0xfffbf0,vignette:.2,bloom:.45,dustColor:iv.whiteFields.ivory,dustAmount:.4},"great-structure":{skyTop:iv.greatStructure.skyTop,skyHorizon:iv.greatStructure.skyHorizon,skyBottom:iv.greatStructure.fog,fogColor:iv.greatStructure.fog,fogDensity:.014,sunColor:iv.greatStructure.light,sunIntensity:4,sunDirection:t8(250,24),hemiSky:6122628,hemiGround:4867668,hemiIntensity:1,exposure:1,sunDisc:.55,saturation:.94,contrast:1.14,tint:0xfbf4ee,vignette:.42,bloom:.55,dustColor:0xb9ab9c,dustAmount:.5},"final-escape":{skyTop:iv.finalEscape.skyTop,skyHorizon:iv.finalEscape.skyHorizon,skyBottom:iv.finalEscape.fog,fogColor:iv.finalEscape.fog,fogDensity:.007,sunColor:0xffc888,sunIntensity:4,sunDirection:t8(238,17),hemiSky:9422020,hemiGround:0xe0c490,hemiIntensity:1.25,exposure:1,sunDisc:.9,saturation:1.08,contrast:1.04,tint:0xfff6e4,vignette:.25,bloom:.6,dustColor:iv.finalEscape.cream,dustAmount:.5}},r8=`
varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vAlong;

void main() {
  vAlong = uv.y;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPosition = world.xyz;
  vec4 mv = viewMatrix * world;
  vViewPosition = mv.xyz;
  vViewNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`,i8=`
precision highp float;

uniform vec3 uColor;
uniform float uIntensity;
uniform float uDust;
uniform float uSoftness;
uniform float uFadeIn;
uniform float uTime;
uniform vec3 uAxis; // world-space direction the light travels

#ifdef USE_FOG
  uniform float fogDensity;
#endif

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vAlong;

float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

void main() {
  // feathered silhouette: transparent where the cone turns edge-on
  vec3 n = normalize(vViewNormal);
  vec3 v = normalize(-vViewPosition);
  float facing = abs(dot(n, v));
  float edge = pow(facing, uSoftness);

  // along the beam: quick fade-in at the opening, long fall-off toward the end
  // (clamped: MSAA extrapolates vAlong past 1 at the rim, and pow() of a negative is NaN, which the bloom spreads to black)
  float along = smoothstep(0.0, max(uFadeIn, 0.0001), vAlong) * pow(max(1.0 - vAlong, 0.0), 1.35);

  // dust: slow billows sliding down the beam, plus a faint sparkle of motes
  vec3 p = vWorldPosition;
  vec3 drift = uAxis * (uTime * 0.35);
  float billow = vnoise(p * 0.42 - drift) * 0.65 + vnoise(p * 1.15 - drift * 1.8 + 7.3) * 0.35;
  float motes = pow(vnoise(p * 6.5 + vec3(0.0, uTime * 0.22, uTime * 0.1)), 9.0) * 3.0;
  float dust = mix(1.0, 0.45 + billow * 1.1 + motes, uDust);

  float alpha = edge * along * dust;

  // the beam is light in air: thicker haze swallows it with distance
  #ifdef USE_FOG
    float fogDepth = length(vViewPosition);
    alpha *= exp(-fogDensity * fogDensity * fogDepth * fogDepth);
  #endif

  gl_FragColor = vec4(uColor * (uIntensity * alpha), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,a8=new R,o8=new bn,s8=new R(0,0,1),c8=new R,l8=class{object;color=new z;uIntensity={value:1};uDust={value:.5};uTime={value:0};axis=new R(0,0,1);constructor(e={}){let t=e.length??20,n=e.startWidth??3,r=e.startHeight??3,i=new Sc(e.endScale??2,1,1,e.segments??28,1,!0);i.translate(0,.5,0),i.rotateX(Math.PI/2),i.scale(n*.5,r*.5,t),i.computeBoundingSphere(),this.color.set(e.color??0xfff1d6),this.uIntensity.value=e.intensity??1,this.uDust.value=e.dust??.5;let a=new xu({name:`LightShaft`,vertexShader:r8,fragmentShader:i8,uniforms:vu.merge([B.fog,{}]),transparent:!0,blending:2,depthWrite:!1,side:2,fog:!0});a.uniforms.uColor={value:this.color},a.uniforms.uIntensity=this.uIntensity,a.uniforms.uDust=this.uDust,a.uniforms.uSoftness={value:e.softness??2},a.uniforms.uFadeIn={value:e.fadeIn??.04},a.uniforms.uTime=this.uTime,a.uniforms.uAxis={value:this.axis},this.object=new vs(i,a),this.object.name=`LightShaft`,this.object.castShadow=!1,this.object.receiveShadow=!1,this.object.renderOrder=20}get intensity(){return this.uIntensity.value}set intensity(e){this.uIntensity.value=e,this.object.visible=e>.001}get dust(){return this.uDust.value}set dust(e){this.uDust.value=e}pointAlong(e){return c8.copy(e).normalize(),this.object.quaternion.setFromUnitVectors(s8,c8),this}pointAt(e){return this.object.getWorldPosition(a8),c8.copy(e).sub(a8),c8.lengthSq()>1e-8&&this.pointAlong(c8),this}alignToSun(e){return c8.copy(e).multiplyScalar(-1),this.pointAlong(c8)}update(e,t){this.uTime.value=t,this.object.getWorldQuaternion(o8),this.axis.set(0,0,1).applyQuaternion(o8)}dispose(){this.object.geometry.dispose(),this.object.material.dispose(),this.object.removeFromParent()}},u8=iv.redCanyons,d8=iv.crashSite,Y={sand:vy(u8.sand),sandstone:vy(u8.sandstone),terracotta:vy(u8.terracotta),burnt:vy(u8.burnt),crimson:vy(u8.crimson),shadow:vy(u8.shadow),dust:yy(u8.sand,u8.terracotta,.3),terracottaDeep:yy(u8.terracotta,u8.crimson,.45),burntPale:yy(u8.burnt,u8.sandstone,.38),carved:yy(u8.sandstone,u8.terracotta,.34),carvedDark:yy(u8.terracotta,u8.crimson,.25),ancient:vy(d8.ancient),ancientDark:vy(d8.ancient).multiplyScalar(.66),ancientLight:yy(d8.ancient,d8.rock,.42),bronze:yy(iv.silentArchitecture.gold,d8.ancient,.5,.85),bronzeDark:yy(iv.silentArchitecture.gold,d8.ancient,.72,.72),glow:vy(d8.glow),groove:vy(u8.shadow).multiplyScalar(.55),husk:yy(u8.sandstone,u8.plant,.3),pigment:yy(u8.burnt,u8.sandstone,.55),plaster:yy(u8.sandstone,d8.sandLight,.45)},f8=(()=>{let e=[[4.3,Y.terracotta,.5],[1.6,Y.crimson,.9],[5.5,Y.burnt,.4],[1.4,Y.sandstone,1],[6.4,Y.terracottaDeep,.55],[2.1,Y.crimson,.85],[4.9,Y.burntPale,.4],[1.5,Y.sandstone,1]],t=[{y0:-40,y1:.9,color:Y.dust,hard:.3}],n=.9;for(let r=0;n<140;r++){let[i,a,o]=e[r%e.length],s=i*(.82+.36*xy(r,2.7));t.push({y0:n,y1:n+s,color:a,hard:o}),n+=s}return t})();function p8(e){for(let t=0;t<f8.length;t++)if(e<f8[t].y1)return t;return f8.length-1}function m8(e,t){return t.copy(f8[p8(e)].color)}var h8=new R,g8=new R,_8=new R,v8=new z,y8=new R,b8=new R,x8=new R;new R;var S8=class{soup=new dv;rng;corners=Array.from({length:8},()=>new R);constructor(e){this.rng=y0(e)}get triangleCount(){return this.soup.triangleCount}tri(e,t,n,r,i,a,o){h8.crossVectors(g8.subVectors(t,e),_8.subVectors(n,e)),h8.lengthSq()<1e-10||(h8.x*r+h8.y*i+h8.z*a>=0?this.soup.tri(e,t,n,o):this.soup.tri(e,n,t,o))}quad(e,t,n,r,i,a,o,s){h8.crossVectors(g8.subVectors(n,e),_8.subVectors(r,t)),h8.x*i+h8.y*a+h8.z*o>=0?(this.tri(e,t,n,i,a,o,s),this.tri(e,n,r,i,a,o,s)):(this.tri(e,r,n,i,a,o,s),this.tri(e,n,t,i,a,o,s))}box(e,t,n,r,i,a,o,s=0){let c=Math.cos(s),l=Math.sin(s),u=this.corners,d=0;for(let o=-1;o<=1;o+=2)for(let s=-1;s<=1;s+=2)for(let f=-1;f<=1;f+=2)u[d++].set(e+o*r*c+f*a*l,t+s*i,n-o*r*l+f*a*c);this.quad(u[4],u[5],u[7],u[6],c,0,-l,o),this.quad(u[0],u[1],u[3],u[2],-c,0,l,o),this.quad(u[2],u[3],u[7],u[6],0,1,0,o),this.quad(u[0],u[1],u[5],u[4],0,-1,0,o),this.quad(u[1],u[3],u[7],u[5],l,0,c,o),this.quad(u[0],u[2],u[6],u[4],-l,0,-c,o)}shade(e,t,n){return v8.copy(e),n?.tint&&n.tintAmount&&v8.lerp(n.tint,n.tintAmount),v8.multiplyScalar(1+(this.rng()-.5)*2*t)}addSolid(e,t){let n=this.rng,r=e.map(e=>[e[0],e[1]]),i=0;for(let e=0;e<r.length;e++){let t=(e+1)%r.length;i+=r[e][0]*r[t][1]-r[t][0]*r[e][1]}i<0&&r.reverse();let a=r.length,o=t.baseY??-3,s=t.topY,c=t.mode===`radial`,l=t.rough??.35,u=t.ledge??.9,d=t.minFraction??.12,f=t.jitter??.045,p=t.lean?t.lean[0]:0,m=t.lean?t.lean[1]:0,h=t.profile??(()=>1),g=0,_=0;if(t.centre)g=t.centre[0],_=t.centre[1];else for(let e of r)g+=e[0]/a,_+=e[1]/a;let v=new Float32Array(a),y=new Float32Array(a),b=new Float32Array(a),x=new Float32Array(a),S=new Float32Array(a),C=new Float32Array(a),w=new Float32Array(a);for(let e=0;e<a;e++){let n=r[(e-1+a)%a],i=r[(e+1)%a],o=r[e],s=o[1]-n[1],c=-(o[0]-n[0]),l=Math.hypot(s,c)||1;s/=l,c/=l;let u=i[1]-o[1],d=-(i[0]-o[0]),f=Math.hypot(u,d)||1;u/=f,d/=f;let p=s+u,m=c+d,h=Math.hypot(p,m);h<1e-4?(p=s,m=c):(p/=h,m/=h),v[e]=p,y[e]=m,b[e]=Math.min(1.7,1/Math.max(.4,p*s+m*c));let T=o[0]-g,E=o[1]-_;C[e]=Math.hypot(T,E)||1,x[e]=T/C[e],S[e]=E/C[e],w[e]=t.run?t.run(p,m,e):.12}let T=new Float32Array(a),E=Math.max(1,s-Math.max(0,o)),D=e=>{let t=U(e/E),i=[],o=Math.max(0,e);for(let s=0;s<a;s++){let a=(n()-.5)*2*l;if(c){let n=Math.max(C[s]*d,C[s]*h(t)-T[s]+a);i.push(new R(g+x[s]*n+p*o,e,_+S[s]*n+m*o))}else{let t=(T[s]+a*.6)*b[s];i.push(new R(r[s][0]-v[s]*t+p*o,e,r[s][1]-y[s]*t+m*o))}}return i},O=[],k=new z,A=o,ee=D(A),j=ee,te=f8[0];for(let e=p8(o+1e-4);;e++){te=f8[Math.min(e,f8.length-1)];let r=Math.min(te.y1,s),i=r-A,o=r>=s-1e-5||e>=f8.length-1;for(let e=0;e<a;e++)T[e]+=i*Math.min(w[e],.3)*(1.25-te.hard)*(.7+.6*n());if(j=D(r),o)for(let e of j)e.y+=(n()-.5)*Math.min(.8,l*1.6);O.push({bottom:ee,top:j});for(let e=0;e<a;e++){let n=(e+1)%a;this.quad(ee[e],ee[n],j[n],j[e],v[e]+v[n],0,y[e]+y[n],this.shade(te.color,f,t))}if(o)break;let c=f8[e+1],d=0;for(let e=0;e<a;e++){let t=i*Math.max(0,w[e]-.3);te.hard>.8?t+=u*(.35+n())*Math.min(1,.4+w[e]*4):c.hard>.8&&w[e]<.5&&(t-=.32*n()),T[e]+=t,d+=t}let p=D(r),m=d>=0;k.copy(te.color).lerp(m?Y.sandstone:Y.shadow,m?.5:.6);for(let e=0;e<a;e++){let n=(e+1)%a;this.quad(j[e],j[n],p[n],p[e],0,m?1:-1,0,this.shade(k,f,t))}ee=p,A=r}let M=j.map(e=>new L(e.x,e.z)),ne=iu.triangulateShape(M,[]);k.copy(Y.sandstone).lerp(te.color,.22);for(let e of ne)this.tri(j[e[0]],j[e[1]],j[e[2]],0,1,0,this.shade(k,f,t));let N=new R;for(let e of j)N.add(e);return N.multiplyScalar(1/a),{top:N,faceAt(e,t){let n=Math.sin(e),r=Math.cos(e),i=O[O.length-1];for(let e of O)if(t<=e.top[0].y){i=e;break}let o=0,s=-1/0,c=N.x-p*(N.y-Math.max(0,t)),l=N.z-m*(N.y-Math.max(0,t));for(let e=0;e<a;e++){let t=(e+1)%a,u=(i.bottom[e].x+i.bottom[t].x+i.top[e].x+i.top[t].x)*.25-c,d=(i.bottom[e].z+i.bottom[t].z+i.top[e].z+i.top[t].z)*.25-l,f=Math.hypot(u,d)||1,p=(u*n+d*r)/f;p>s&&(s=p,o=e)}let u=(o+1)%a,d=i.bottom[o].y,f=i.top[o].y,h=f>d?U((t-d)/(f-d)):0,g=new R().lerpVectors(i.bottom[o],i.top[o],h),_=new R().lerpVectors(i.bottom[u],i.top[u],h),v=g.clone().lerp(_,.5),y=_.sub(g),b=new R(y.z,0,-y.x).normalize();return b.x*(v.x-c)+b.z*(v.z-l)<0&&b.negate(),{position:v,normal:b}}}}addBenches(e){let{cell:t,minX:n,minZ:r}=e,i=Math.round((e.maxX-n)/t),a=Math.round((e.maxZ-r)/t),o=i+1,s=new Float32Array(o*(a+1));for(let c=0;c<=a;c++)for(let a=0;a<=i;a++)s[c*o+a]=e.level(n+a*t,r+c*t);let c=t=>t<0?e.floorY:e.floorY+e.first+e.rise*t,l=new z,u=new z,d=(e,t,n)=>(m8(c(e)-.4,l).lerp(Y.sandstone,.55),l.multiplyScalar(.95+.1*xy(Math.floor(t/13)*7+Math.floor(n/11)*13+e*3,1.7))),f=new R,p=new R,m=new R,h=new R,g=[0,0,0,0],_=[0,0,0,0],v=[0,0,0,0],y=[],b=[],x=[],S=(e,t)=>{let n=t*o+e,r=Math.min(s[n],s[n+1],s[n+o],s[n+o+1]),i=Math.max(s[n],s[n+1],s[n+o],s[n+o+1]);return[Math.floor(r),Math.floor(i)]};for(let l=0;l<a;l++){let a=r+l*t,C=a+t,w=i,[T,E]=S(i-1,l);if(T===E&&T>=0){for(;w>0;){let[e,t]=S(w-1,l);if(e!==T||t!==T)break;w--}let r=c(T);f.set(n+w*t,r,a),p.set(e.maxX,r,a),m.set(e.maxX,r,C),h.set(n+w*t,r,C),this.quad(f,p,m,h,0,1,0,d(T,(n+w*t+e.maxX)/2,a))}for(let r=0;r<w;r++){let i=l*o+r,S=n+r*t;g[0]=S,_[0]=a,v[0]=s[i],g[1]=S+t,_[1]=a,v[1]=s[i+1],g[2]=S+t,_[2]=C,v[2]=s[i+o+1],g[3]=S,_[3]=C,v[3]=s[i+o];let w=Math.floor(Math.min(v[0],v[1],v[2],v[3])),T=Math.floor(Math.max(v[0],v[1],v[2],v[3]));if(!(T<0)){if(w>=0){let e=c(w);f.set(g[0],e,_[0]),p.set(g[1],e,_[1]),m.set(g[2],e,_[2]),h.set(g[3],e,_[3]),this.quad(f,p,m,h,0,1,0,d(w,S,a))}for(let t=Math.max(w+1,0);t<=T;t++){y.length=0,b.length=0,x.length=0;for(let e=0;e<4;e++){let n=(e+1)%4,r=v[e]>=t,i=v[n]>=t;if(r&&(y.push(g[e]),b.push(_[e]),x.push(!1)),r!==i){let r=(t-v[e])/(v[n]-v[e]);y.push(g[e]+(g[n]-g[e])*r),b.push(_[e]+(_[n]-_[e])*r),x.push(!0)}}let n=y.length;if(n<3)continue;let r=c(t),i=t===0?e.floorY-1.5:c(t-1),a=0,o=0;for(let e=0;e<n;e++)a+=y[e]/n,o+=b[e]/n;let s=d(t,a,o);f.set(y[0],r,b[0]);for(let e=1;e<n-1;e++)p.set(y[e],r,b[e]),m.set(y[e+1],r,b[e+1]),this.tri(f,p,m,0,1,0,s);for(let e=0;e<n;e++){let s=(e+1)%n;x[e]&&x[s]&&(m8((r+i)*.5+.3,u),t===0&&u.lerp(Y.dust,.35),u.multiplyScalar(.95+.1*this.rng()),f.set(y[e],i,b[e]),p.set(y[s],i,b[s]),m.set(y[s],r,b[s]),h.set(y[e],r,b[e]),this.quad(f,p,m,h,(y[e]+y[s])/2-a,0,(b[e]+b[s])/2-o,u))}}}}}return{heightAt(l,u){let d=(l-n)/t,f=(u-r)/t;if(d<0||f<0||d>=i||f>=a)return e.floorY;let p=Math.floor(d),m=Math.floor(f),h=d-p,g=f-m,_=m*o+p,v=W(W(s[_],s[_+1],h),W(s[_+o],s[_+o+1],h),g);return c(Math.floor(v))}}}build(e,t){let n=new vs(this.soup.build(),fv({roughness:1}));return n.name=e,n.castShadow=t,n.receiveShadow=!0,n.matrixAutoUpdate=!1,n.updateMatrix(),n}};function C8(e,t,n,r,i,a={}){let o=y0(e),s=a.elongation??1,c=a.yaw??0,l=a.irregularity??.22,u=Math.cos(c),d=Math.sin(c),f=[];for(let e=0;e<i;e++){let a=(e+(o()-.5)*.5)/i*V,c=r*(1-l+2*l*o()),p=Math.cos(a)*c*s,m=Math.sin(a)*c;f.push([t+p*u+m*d,n-p*d+m*u])}return f}var w8={column:e=>W(1,.76,G(0,.85,e))+.2*G(.86,.92,e),needle:e=>W(1,.3,e**.9)+.14*G(.05,0,e),hoodoo:e=>W(1,.5,G(0,.7,e))+.4*G(.76,.83,e)-.14*G(.93,1,e),stepped:e=>1-.2*G(.28,.31,e)-.2*G(.58,.61,e)-.14*G(.84,.87,e),pedestal:e=>W(1,.36,e**1.4)};function T8(e,t){let n=new _i;n.name=t;let r=e.build(t,!0);return n.add(r),{object:n,mesh:r}}function E8(e){e.traverse(e=>{let t=e;if(!t.isMesh&&!e.isPoints)return;t.geometry.dispose();let n=t.material;if(Array.isArray(n))for(let e of n)e.dispose();else n.dispose()})}function ex(e,t,n,r){let i=Math.atan2(n.x,n.z),a=r,o=(e,r,i)=>i.set(t.x+n.x*e,t.y+r,t.z+n.z*e),s=new R;o(.03*a,0,s),e.box(s.x,s.y,s.z,.16*a,.2*a,.035*a,Y.bronzeDark,i),o(.24*a,-.02*a,s),e.box(s.x,s.y,s.z,.05*a,.05*a,.22*a,Y.bronze,i),o(.44*a,.07*a,s),e.box(s.x,s.y,s.z,.05*a,.13*a,.05*a,Y.bronze,i);let c=o(.36*a,-.06*a,new R),l=new R(n.z,0,-n.x);for(let t=0;t<2;t++){let r=(.5+.35*t)*a,i=c.clone().addScaledVector(l,(t-.5)*.06*a),o=i.clone().addScaledVector(l,.03*a),s=o.clone().add(q(.02*t,-r,.03*a)),u=i.clone().add(q(.02*t,-r,.03*a));e.quad(i,o,s,u,n.x,0,n.z,Y.husk),e.quad(i,o,s,u,-n.x,0,-n.z,Y.husk)}return c}function tx(e,t,n,r,i,a){let o=y0(a),s=new z,c=new R(t+(o()-.5)*i*.3,n+i*.34,r+(o()-.5)*i*.3),l=[];for(let e=0;e<7;e++){let a=e/7*V,s=i*(.75+.5*o());l.push(new R(t+Math.cos(a)*s,n-.05,r+Math.sin(a)*s))}for(let t=0;t<7;t++)s.copy(Y.husk).multiplyScalar(.85+.3*o()),e.tri(c,l[t],l[(t+1)%7],0,1,0,s);for(let a=0;a<5;a++){let a=o()*V,c=i*(.9+.9*o()),l=t+Math.cos(a)*c,u=r+Math.sin(a)*c,d=.07+.08*o(),f=o()*V;s.copy(Y.husk).multiplyScalar(.9+.25*o()),y8.set(l+Math.cos(f)*d*1.6,n+.03,u+Math.sin(f)*d*1.6),b8.set(l-Math.sin(f)*d,n+.05,u+Math.cos(f)*d),x8.set(l+Math.sin(f)*d,n+.03,u-Math.cos(f)*d),e.tri(y8,b8,x8,0,1,0,s)}}function nx(e){let t=new S8(e);t.addSolid(C8(e+1,0,0,2.5,7),{seed:e,topY:5.5,baseY:-1.5,mode:`radial`,profile:w8.pedestal,rough:.16,ledge:.25,lean:[.03,-.02]});let{object:n}=T8(t,`balanced-rock`),r=gv({seed:e+5,kind:`boulder`,radius:2.7,height:4.3,palette:{base:u8.burnt,dark:u8.crimson,band:u8.sandstone,dust:u8.terracotta},bandStrength:.75}),i=new vs(r.geometry,fv({roughness:1}));i.name=`balanced-boulder`,i.castShadow=!0,i.receiveShadow=!0,i.position.set(.45,4.9,-.25),i.rotation.set(.09,.7,-.07),i.updateMatrixWorld(!0),n.add(i);let a=r.top.clone().applyMatrix4(i.matrixWorld);return{object:n,colliders:[{id:`pedestal`,kind:`circle`,x:0,z:0,radius:2.4,top:a.y}],anchors:{top:a},dispose(){E8(n)}}}function rx(e){let t=y0(e),n=new dv,r=[q(0,-.7,0),q(.1,.9,.05),q(.32,2.2,.12),q(.74,3.4,.16),q(1.3,4.3,.12),q(1.9,4.85,.04)],i=[1.05,.86,.68,.5,.33,.17],a=new z;n.tube(r,i,6,(t,n,r)=>(m8(W(-.5,5,t),a),r.copy(a).multiplyScalar(.94+.12*xy(n*7+Math.floor(t*9),e%13))));let o=[q(-.9,-.5,.5),q(-1,.5,.62),q(-.95,1.15,.7)];n.tube(o,[.6,.45,.26],5,(e,n,r)=>m8(W(-.5,1.2,e),r).multiplyScalar(.95+.1*t()));let s=new _i;s.name=`rock-horn`;let c=new vs(n.build(),fv({roughness:1}));return c.castShadow=!0,c.receiveShadow=!0,s.add(c),{object:s,colliders:[{id:`horn`,kind:`circle`,x:.1,z:.1,radius:1.05,top:3.2}],anchors:{tip:q(2.2,5,0)},dispose(){E8(s)}}}var ix=yn.degToRad(70);function ax(e){let t=y0(e),n=new S8(e),r=C8(e+1,0,0,1.05,8,{irregularity:.06}),i=[-.5,.28,.36].map((e,t)=>r.map(([n,r])=>new R(n*(t===2?.86:1),e,r*(t===2?.86:1)))),a=new z;for(let e=0;e<2;e++)for(let r=0;r<8;r++){let o=(r+1)%8;a.copy(e===0?Y.ancient:Y.ancientLight).multiplyScalar(.93+.14*t()),n.quad(i[e][r],i[e][o],i[e+1][o],i[e+1][r],i[e][r].x+i[e][o].x,e,i[e][r].z+i[e][o].z,a)}let o=q(0,.36,0);for(let e=0;e<8;e++)n.tri(o,i[2][e],i[2][(e+1)%8],0,1,0,Y.ancientLight);n.box(0,.42,0,.52,.07,.52,Y.bronzeDark,Math.PI/4),n.box(0,.37,-.82,.05,.02,.16,Y.bronze,0),n.box(Math.sin(ix)*-.82,.37,Math.cos(ix)*-.82,.05,.02,.16,Y.bronze,ix);let s=new _i;s.name=`vane`,s.add(n.build(`vane-socket`,!0));let c=new S8(e+9),l=[[0,-.86],[.17,-.3],[.14,.5],[0,.86],[-.14,.5],[-.17,-.3]],u=[.42,1,1.7,2.4,2.95],d=u.map((e,t)=>{let n=t/(u.length-1),r=W(1,.66,n**1.4),i=W(1,.7,n),a=.1*n*n;return l.map(([n,o])=>{let s=t===u.length-1?.22*o:0;return new R(n*i,e+s,o*r+a)})});for(let n=0;n<d.length-1;n++)for(let r=0;r<6;r++){let i=(r+1)%6,o=(u[n]+u[n+1])*.5;a.copy(xy(Math.floor(o*2.3),e%11)>.55?Y.ancientLight:Y.ancient).multiplyScalar(.92+.16*t()),xy(n*6+r,4.2)>.86&&a.lerp(Y.ancientDark,.6),c.quad(d[n][r],d[n][i],d[n+1][i],d[n+1][r],d[n][r].x+d[n][i].x,0,d[n][r].z+d[n][i].z,a)}let f=d[d.length-1],p=q(0,3.12,.12);for(let e=0;e<6;e++)c.tri(p,f[e],f[(e+1)%6],0,1,0,Y.ancientLight);c.box(0,.5,0,.2,.12,.62,Y.bronze,0),c.box(0,1.55,-.74,.035,1,.035,Y.bronzeDark,0);let m=new _i;m.name=`vane-fin`;let h=c.build(`vane-fin-stone`,!0);m.add(h);let g=[];for(let e of[1,-1]){let t=[],n=[];for(let r=0;r<=6;r++){let i=W(.72,2.7,r/6),a=(i-.42)/(2.95-.42);t.push(q(e*(.165*W(1,.7,a)+.012),i,.08*a*a+.06)),n.push(q(0,0,1))}g.push(g2(t,n,.035));let r=x2({radius:.2,turns:2,width:.035,tail:.4,segmentsPerTurn:12}),i=new gr().makeRotationZ(e*Math.PI/2).setPosition(e*.172,1.42,-.32);g.push(y2(r,i))}let _=new b2(g,{glow:Y.glow,dark:Y.ancientDark.clone().multiplyScalar(.6)});m.add(_.mesh),s.add(m);let v=0,y=0,b=()=>{for(let e=0;e<_.sectionCount;e++)_.setSection(e,1,Math.max(y,v*.75),0)};return b(),{object:s,colliders:[{id:`vane`,kind:`circle`,x:0,z:0,radius:.95,top:3.1}],anchors:{top:q(0,3.2,0),pivot:q(0,1.3,0)},setAngle(e){m.rotation.y=U(e)*ix+Math.max(0,e-1)*ix},setHighlight(e){let t=U(e);t!==v&&(v=t,b())},setLit(e){let t=U(e);t!==y&&(y=t,b())},dispose(){_.dispose(),E8(s)}}}var ox=240;function sx(e){let t=y0(e),n=new _i;n.name=`sand-plug`;let r=new S8(e+1),i=new z,a=(e,n,a)=>{let o=Math.round(n/1.15);for(let s=0;s<o;s++){let c=-.6+s*(n+.6)/o,l=-.6+(s+1)*(n+.6)/o;i.copy(s%2==0?Y.carved:Y.carvedDark).lerp(Y.carved,.55).multiplyScalar(.95+.1*t());let u=1-.03*s;r.box(e,(c+l)*.5,-.2,.5*u,(l-c)*.5,a*u,i,0)}i.copy(Y.sandstone),r.box(e,n+.12,-.2,.6,.14,a+.1,i,0)};a(-2.5,5.2,1),a(2.5,2.9,.9);let o=ex(r,q(-2.5,3.5,.82),q(0,0,1),1);tx(r,-2.7,.02,1.9,.6,e+3),n.add(r.build(`slot-piers`,!0));let s=new S8(e+2),c=[{z:6.2,h:0,w:4.6},{z:4,h:1,w:3.9},{z:1.6,h:3.1,w:2.6},{z:-.6,h:4.5,w:2.02},{z:-3.6,h:4.3,w:2.02},{z:-7,h:3,w:2.02},{z:-10,h:.5,w:2.02},{z:-11.5,h:0,w:2.02}],l=[-1,-.5,0,.5,1],u=[.78,.95,1,.93,.74],d=c.map(e=>l.map((n,r)=>new R(n*e.w,e.h===0?-.2:e.h*u[r]*(.93+.14*t()),e.z+(t()-.5)*.5))),f=new z;for(let e=0;e<d.length-1;e++)for(let n=0;n<l.length-1;n++)f.copy(Y.sand).lerp(Y.sandstone,t()*.7).lerp(Y.dust,.25*t()),s.quad(d[e][n],d[e][n+1],d[e+1][n+1],d[e+1][n],0,1,0,f);let p=s.build(`plug-sand`,!0);p.matrixAutoUpdate=!0,n.add(p);let m=x2({radius:.82,turns:3,width:.085,tail:.5});y2(m,new gr().makeRotationZ(-Math.PI/2).setPosition(-1.985,2.3,-.2));let h=new b2([m],{glow:Y.glow,dark:Y.groove});n.add(h.mesh);let g=new Float32Array(720),_=new Float32Array(720),v=new Float32Array(ox),y=new Float32Array(720);for(let e=0;e<ox;e++)g[e*3]=(t()-.5)*3.6,g[e*3+1]=.2+t()*3.8,g[e*3+2]=2.5-t()*9,_[e*3]=(t()-.5)*5,_[e*3+1]=1.5+t()*6.5,_[e*3+2]=-(9+t()*17),v[e]=t()*.55,y[e*3+1]=-60;let b=new xo,x=new ao(y,3);x.setUsage(vt),b.setAttribute(`position`,x),b.boundingSphere=new po(new R(0,4,-12),40);let S=new uc({color:Y.sandstone,size:.5,sizeAttenuation:!0,transparent:!0,opacity:.85,depthWrite:!1}),C=new hc(b,S);C.name=`plug-burst`,C.visible=!1,n.add(C);let w=-1,T={object:n,colliders:[{id:`pier-west`,kind:`box`,x:-2.6,z:-.2,halfX:.6,halfZ:1.1,rotation:0,top:5.2},{id:`pier-east`,kind:`box`,x:2.6,z:-.2,halfX:.6,halfZ:1,rotation:0,top:2.9}],anchors:{mouth:q(0,0,0),hook:o,glyph:q(-1.9,2.3,-.2)},get cleared(){return Math.max(0,w)},setCleared(e){let t=U(e);if(t===w)return;w=t;let n=g0(U(t/.8));p.scale.set(1,Math.max(.001,1-n),1),p.position.z=-7*n*n,p.visible=t<.8,h.setSection(0,G(.3,.95,t),1,0);let r=t>0&&t<1;if(C.visible=r,r){for(let e=0;e<ox;e++){let n=(t-v[e])/.42,r=e*3;if(n<=0||n>=1){y[r+1]=-60;continue}let i=n*1.5;y[r]=g[r]+_[r]*i,y[r+1]=Math.max(.05,g[r+1]+_[r+1]*i-4.5*i*i),y[r+2]=g[r+2]+_[r+2]*i}x.needsUpdate=!0,S.opacity=.85*(1-G(.8,1,t))}},dispose(){h.dispose(),E8(n)}};return T.setCleared(0),T}function cx(e,t,n,r,i){let a=y0(e),o=new S8(e),s=new z,c=new R,l=new R,u=new R,d=new R,f=(e,t,n,r)=>{let i=Math.max(2,Math.round(t/1.15));for(let f=0;f<e.length-1;f++){let p=e[f],m=e[f+1];for(let e=0;e<i;e++){let r=-.4+e*(t+.4)/i,h=-.4+(e+1)*(t+.4)/i;s.copy((f+e)%2==0?Y.carved:Y.carvedDark).lerp(Y.carved,.5).multiplyScalar(.93+.12*a());let g=-.035*n;c.set(p.x+g*Math.max(0,r),p.y+r,p.z),l.set(m.x+g*Math.max(0,r),m.y+r,m.z),u.set(m.x+g*h,m.y+h,m.z),d.set(p.x+g*h,p.y+h,p.z),o.quad(c,l,u,d,n,0,0,s)}let h=t;s.copy(Y.sandstone).multiplyScalar(.95+.08*a());let g=-.035*n*h;c.set(p.x+g,p.y+h,p.z),l.set(m.x+g,m.y+h,m.z),u.set(m.x+g-n*r,m.y+h,m.z),d.set(p.x+g-n*r,p.y+h,p.z),o.quad(c,l,u,d,0,1,0,s),s.copy(Y.carvedDark),c.set(p.x+g-n*r,p.y-.4,p.z),l.set(m.x+g-n*r,m.y-.4,m.z),o.quad(c,l,u,d,-n,0,0,s)}for(let i of[0,e.length-1]){let a=e[i],s=-.035*n*t;c.set(a.x,a.y-.4,a.z),l.set(a.x-n*r,a.y-.4,a.z),u.set(a.x+s-n*r,a.y+t,a.z),d.set(a.x+s,a.y+t,a.z),o.quad(c,l,u,d,0,0,i===0?1:-1,Y.carved)}};f(t,r,1,.7),f(n,i,-1,1.3);let p=o.build(`throat-liner`,!0);return{mesh:p,dispose(){p.geometry.dispose(),p.material.dispose()}}}var lx=23,ux=6.5,dx=-6.5,fx=24,px=7.2,mx=-1.2,hx=1.9,gx=-4.9,_x=[[0,1.2,hx],[1.2,2.4,hx],[2.4,3.6,hx],[3.6,4.8,hx],[4.8,5.4,1.25],[5.4,6,.6],[6,px,0]];function vx(e){let t=y0(e),n=new S8(e),r=new z,i=(r,i,a,o,s)=>{let c=[],l=Math.max(2,Math.round((i-r)/9));for(let e=0;e<=l;e++)c.push([W(r,i,e/l),a+(e>0&&e<l?(t()-.5)*1.2:0)]);c.push([i+2,a-34],[r-2,a-34]),n.addSolid(c,{seed:e+s,topY:o,baseY:-4,run:(e,t)=>t>.5?.035:.12,rough:.3,ledge:.7})};i(-34,34,dx,95,1),i(-62,-30,-7,85,2),i(30,62,-7,82,3),i(-90,-58,-7.6,73,4),i(58,90,-7.6,70,5);let a=[],o=[];for(let i=0;i<lx;i++){let s=(i-11)*ux,c=1-Math.abs(i-11)/11,l=2.15+.5*xy(i,5.1)+.25*c,u=56+30*c**1.25-(i%2==1?4.5:0)+2*xy(i,9.3),d=Math.abs(s)<fx?14.5+i%2*1.4:11.5+i%2*1.4,f=dx+l*.3,p=Math.abs(s)<fx,m=p?6.8:-3,h=p?1.2:1.42,g=[m,W(m,d-.5,.4),W(m,d-.5,.75),d-.5,d,d+2.6];for(let e=p8(d+2.6);f8[e].y1<u-2.4;e++)f8[e].y1>d+3.4&&g.push(f8[e].y1);g.push(u-1.7,u-.7,u);let _=e=>e<d-.5?W(h,1,G(m,d-.5,e)):e>=u-.01?1.1:e>=u-.75?1.22:W(1,.9,U((e-d)/(u-d))),v=g.map(e=>{let n=e<d-.6||e>u-1,r=[];for(let i=0;i<10;i++){let a=(i-.5)/10*V,o=l*_(e)*(n?.9+.22*t():1);r.push(new R(s+Math.sin(a)*o,e+(n&&e>0?(t()-.5)*.5:0),f+Math.cos(a)*o))}return r});for(let e=0;e<v.length-1;e++){let i=(g[e]+g[e+1])*.5,a=g[e]>=d-.6&&g[e+1]<=u-1.7;for(let o=0;o<10;o++){let s=o/10*V;if(Math.cos(s)<-.4)continue;let c=(o+1)%10;m8(i,r),a?r.lerp(Y.carved,.3).multiplyScalar(.97+.06*t()):r.multiplyScalar(.9+.2*t()),g[e+1]>u-.71&&r.copy(Y.sandstone).multiplyScalar(.92+.12*t()),n.quad(v[e][o],v[e][c],v[e+1][c],v[e+1][o],Math.sin(s),0,Math.cos(s),r)}}let y=v[v.length-1],b=new R(s+(t()-.5)*l*.5,u+l*.3,f);r.copy(Y.sandstone);for(let e=0;e<10;e++)n.tri(b,y[e],y[(e+1)%10],0,1,0,r);let x=f+l*Math.cos(Math.PI/10)*1,S=l*Math.sin(Math.PI/10)*.82,C=new R(s,d+1.3,x+.05);o.push(C.clone()),n.box(s,d+2.72,x+.08,S+.18,.13,.14,Y.bronze,0),n.box(s,d-.1,x+.14,S+.12,.1,.2,Y.bronzeDark,0),ex(n,q(s,d-.75,x+.06),q(0,0,1),1.25);let w=p?px:0,T=p?-2.3:x+l*.5+.9;tx(n,s+.2,w+.02,T,.75,e+40+i),a.push(g2([q(s,d+.08,x+.06),q(s,d+2.56,x+.06)],[q(1,0,0),q(1,0,0)],S));let E=u-4.5,D=[],O=[];for(let e=0;e<=6;e++){let t=W(d+3.4,E,e/6);D.push(q(s,t,f+l*_(t)*Math.cos(Math.PI/10)+.07)),O.push(q(1,0,0))}a.push(g2(D,O,e=>.27*(1-.4*e)))}let s=e=>mx-.07*e,c=new R,l=new R,u=new R,d=new R;for(let[e,i,a]of _x)for(let o of[-1,1]){let f=a,p=0;for(;f<23.99;){let a=Math.min(fx,f+2.6+2.6*t()+(p===0?.4*(e*.7%1):0));r.copy(Y.carved).lerp(Y.carvedDark,.12+.5*xy(Math.round(e*10)+p*3,o+2)).multiplyScalar(.95+.08*t()),c.set(o*f,e,s(e)),l.set(o*a,e,s(e)),u.set(o*a,i,s(i)),d.set(o*f,i,s(i)),n.quad(c,l,u,d,0,0,1,r),f=a,p++}a>0&&(c.set(o*a,e,s(e)),l.set(o*a,i,s(i)),u.set(o*a,i,-5),d.set(o*a,e,-5),r.copy(Y.carvedDark).lerp(Y.shadow,.5),n.quad(c,l,u,d,-o,0,0,r))}for(let e=3;e<_x.length-1;e++){let t=_x[e][1],r=_x[e][2],i=_x[e+1][2];for(let e of[-1,1])c.set(e*i,t,s(t)),l.set(e*r,t,s(t)),u.set(e*r,t,-5),d.set(e*i,t,-5),n.quad(c,l,u,d,0,-1,0,Y.shadow)}r.copy(Y.sandstone).lerp(Y.carved,.4),c.set(-24,px,s(px)),l.set(fx,px,s(px)),u.set(fx,px,-7.5),d.set(-24,px,-7.5),n.quad(c,l,u,d,0,1,0,r);for(let e of[-1,1])c.set(e*fx,-1,s(0)),l.set(e*fx,px,s(px)),u.set(e*fx,px,-7.5),d.set(e*fx,-1,-7.5),n.quad(c,l,u,d,e,0,0,Y.carvedDark);n.box(0,6.98,s(px)+.12,24.35,.26,.3,Y.sandstone,0);for(let e of[-1,1])n.box(e*26.7*.5,.5,s(.5)+.1,10.85,.55,.22,Y.carvedDark,0);for(let e of[-1,1])n.box(e*2.1999999999999997,2.4,s(2.4)+.1,.3,2.4,.16,Y.sandstone,0),n.box(e*1.87,5.1,s(5.1)+.1,.62,.3,.16,Y.sandstone,0),n.box(e*1.22,5.7,s(5.7)+.1,.62,.3,.16,Y.sandstone,0);n.box(0,6.32,s(6.3)+.1,1.5,.32,.16,Y.sandstone,0);for(let e=0;e<3;e++)r.copy(Y.carved).multiplyScalar(.96+.05*e),n.box(0,-.28-.26*e,-.29999999999999993+1.15*e,5+1.4*e,.26,1.2,r,0);n.box(0,-.2,-3.6,2,.22,2.9,Y.carvedDark,0);let f={positions:[],along:[],length:6};for(let[e,t,n]of _x){if(n<=0)continue;let r=n-.03,i=gx;f.positions.push(-r,e,i,r,e,i,r,t,i,-r,e,i,r,t,i,-r,t,i),f.along.push(e/6,e/6,t/6,e/6,t/6,t/6)}let p=a.length;a.push(f);let m=new _i;m.name=`organ-cliff`,m.add(n.build(`organ-cliff-rock`,!0));let h=new b2(a,{glow:Y.glow,dark:Y.groove,gain:2.5,feather:.25});return m.add(h.mesh),{object:m,colliders:[{id:`cliff`,kind:`box`,x:0,z:-23.5,halfX:92,halfZ:17,rotation:0,top:70},{id:`plinth-west`,kind:`box`,x:-12.95,z:-3.9,halfX:11.25,halfZ:2.9,rotation:0,top:px},{id:`plinth-east`,kind:`box`,x:12.95,z:-3.9,halfX:11.25,halfZ:2.9,rotation:0,top:px},{id:`door-back`,kind:`box`,x:0,z:-6.1000000000000005,halfX:2.1,halfZ:1.3,rotation:0,top:6},{id:`pipes-west`,kind:`box`,x:-58,z:-4.4,halfX:34,halfZ:2.6,rotation:0,top:50},{id:`pipes-east`,kind:`box`,x:58,z:-4.4,halfX:34,halfZ:2.6,rotation:0,top:50}],anchors:{door:q(0,0,0),above:q(0,4,4),inside:q(0,2.2,-3.2),top:q(0,95,dx)},pipeCount:lx,mouths:o,setPipeGlow(e,t){if(e<0||e>=lx)return;let n=H(t,0,1.4);h.setSection(e*2,1,n,0),h.setSection(e*2+1,U(n*1.2),n,0)},setDoorGlow(e){h.setSection(p,1,H(e,0,1.5),0)},dispose(){h.dispose(),E8(m)}}}var yx=6;function bx(e){let t=y0(e),n=new S8(e),r=2.7;n.box(0,.12,.42,3.45,.32,.62,Y.carved,0);for(let e of[-1,1])n.box(e*3.08,1.95,.3,.38,1.55,.42,Y.carved,0),n.box(e*2.5,3.52,.3,.75,.26,.46,Y.burntPale,0);n.box(0,4,.32,3.6,.24,.5,Y.sandstone,0),n.box(0,1.9,-.42,3.6500000000000004,2.15,.48,Y.carvedDark,0);let i=new z,a=new R,o=new R,s=new R,c=new R,l=.07;for(let e=0;e<6;e++){let u=-2.7+e*2*r/6,d=-2.7+(e+1)*2*r/6;i.copy(Y.plaster).multiplyScalar(.93+.1*t()),a.set(u,.4,l),o.set(d,.4,l),s.set(d,3.8,l),c.set(u,3.8,l),n.quad(a,o,s,c,0,0,1,i)}let u=.095;a.set(-2.7+.15,.82,u),o.set(2.5500000000000003,.82,u),s.set(2.5500000000000003,.9,u),c.set(-2.7+.15,.9,u),n.quad(a,o,s,c,0,0,1,Y.pigment);for(let e=0;e<17;e++){let t=-2.7+.3+(2*r-.6)/16*e;i.copy(e%2==0?Y.pigment:Y.ancient),a.set(t-.08,3.3,u),o.set(t+.08,3.3,u),s.set(t+.08,3.46,u),c.set(t-.08,3.46,u),n.quad(a,o,s,c,0,0,1,i)}let d=[];for(let e=0;e<yx;e++){let l=-2.08+(2*r-1)/5*e*.94,f=1.55+.22*xy(e,3.1),p=.9;i.copy(Y.ancient).multiplyScalar(.8+.2*t()),a.set(l-.15,p,u),o.set(l+.17,p,u),s.set(l+.08,p+f,u),c.set(l-.07,p+f,u),n.quad(a,o,s,c,0,0,1,i),a.set(l-.07,p+f+.04,u),o.set(l+.09,p+f+.04,u),s.set(l+.07,p+f+.22,u),c.set(l-.05,p+f+.22,u),n.quad(a,o,s,c,0,0,1,i);let m=l+.26,h=p+f+.52;a.set(m-.018,1.15,u),o.set(m+.018,1.15,u),s.set(m+.018,h,u),c.set(m-.018,h,u),n.quad(a,o,s,c,0,0,1,Y.pigment);let g=[],_=[];for(let t=0;t<=7;t++){let n=t/7;g.push(q(m-n*.62,h-.06+.07*Math.sin(n*5.5+e)-.05*n,.107)),_.push(q(0,1,0))}d.push(g2(g,_,e=>.055*(1-.55*e)))}let f=x2({radius:.2,turns:2.5,width:.035,tail:.5,segmentsPerTurn:12});y2(f,new gr().makeRotationX(Math.PI/2).setPosition(2.2800000000000002,2.3,.107)),d.push(f);let p=ex(n,q(0,3.45,.09000000000000001),q(0,0,1),.7);tx(n,.1,.44,.45,.34,e+7);let m=new _i;m.name=`weavers-niche`,m.add(n.build(`niche`,!0));let h=new b2(d,{glow:Y.glow,dark:Y.pigment,feather:.3});m.add(h.mesh);let g=0,_=-1,v=!1,y=()=>{for(let e=0;e<d.length;e++){let t=v?.6:0,n=1;if(_>=0){let r=_-e*.5;n=U(r/.7),t=n>0?W(1.25,.6,U((r-.7)/1.5)):0}h.setSection(e,t>0?n:1,t,g*.5)}};return{object:m,colliders:[{id:`niche`,kind:`box`,x:0,z:.2,halfX:3.6,halfZ:.75,rotation:0,top:4.2}],anchors:{centre:q(0,1.3,1.5),hook:p},setHighlight(e){let t=U(e);t!==g&&(g=t,_<0&&y())},play(){_>=0||v||(_=0)},setFound(){v=!0,_=-1,y()},update(e){_<0||(_+=e,y(),_>d.length*.5+2.4&&(v=!0,_=-1,y()))},dispose(){h.dispose(),E8(m)}}}function xx(e){let t=new S8(17),n=[];for(let r of e){let e=r.normal.clone().normalize(),i=new R(e.z,0,-e.x),a=new R(0,1,0),o=r.position.clone().addScaledVector(e,.06),s=[];for(let e=0;e<9;e++){let t=e/9*V;s.push(o.clone().addScaledVector(i,Math.cos(t)*r.radius).addScaledVector(a,Math.sin(t)*r.radius))}let c=o.clone().addScaledVector(e,-.5);for(let n=0;n<9;n++)t.tri(c,s[n],s[(n+1)%9],e.x,0,e.z,Y.groove);let l=[],u=[];for(let t=0;t<=18;t++){let n=t/18*V,s=i.clone().multiplyScalar(Math.cos(n)).addScaledVector(a,Math.sin(n));l.push(o.clone().addScaledVector(s,r.radius*1.32).addScaledVector(e,.03)),u.push(s)}n.push(g2(l,u,Math.max(.035,r.radius*.11)))}let r=new _i;r.name=`pillar-voice`;let i=t.build(`bores`,!1);r.add(i);let a=new b2(n,{glow:Y.glow,dark:Y.groove});return r.add(a.mesh),{object:r,setGlow(e){let t=H(e,0,1.4);for(let e=0;e<a.sectionCount;e++)a.setSection(e,1,t,0)},dispose(){a.dispose(),E8(r)}}}var Sx=new gr,Cx=new bn,wx=new R,Tx=new R,Ex=new R(0,1,0),e5=class{mesh;reach;path;cumulative=[0];total;along;lane;pace;size;halfWidth;geometry;material;clock=0;constructor(e,t,n,r){this.path=e;for(let t=1;t<e.length;t++)this.cumulative.push(this.cumulative[t-1]+e[t].distanceTo(e[t-1]));this.total=this.cumulative[this.cumulative.length-1],this.reach=this.total,this.halfWidth=r;let i=y0(n);this.along=new Float32Array(t),this.lane=new Float32Array(t),this.pace=new Float32Array(t),this.size=new Float32Array(t);for(let e=0;e<t;e++)this.along[e]=i()*this.total,this.lane[e]=i()*2-1,this.pace[e]=.7+.6*i(),this.size[e]=1.4+2.2*i();this.geometry=new xo,this.geometry.setAttribute(`position`,new co([0,0,-.5,-.5,0,0,0,0,.5,0,0,-.5,0,0,.5,.5,0,0],3)),this.geometry.setAttribute(`normal`,new co([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),this.material=new wu({color:Y.sandstone,transparent:!0,opacity:.5,depthWrite:!1,side:2}),this.mesh=new rc(this.geometry,this.material,t),this.mesh.name=`dust-streamers`,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),this.update(0,.5)}update(e,t){this.clock+=e;let n=1.5+9*t,r=H(t*2.4,.12,1),i=Math.min(this.reach,this.total),a=this.path,o=this.cumulative;for(let s=0;s<this.along.length;s++){let c=this.along[s]+n*this.pace[s]*e;c>i&&(c=i>0?c%i:0),this.along[s]=c;let l=0;for(;l<o.length-2&&o[l+1]<c;)l++;let u=a[l],d=a[l+1],f=o[l+1]-o[l]||1,p=(c-o[l])/f,m=(d.x-u.x)/f,h=(d.z-u.z)/f,g=this.lane[s]*this.halfWidth*(.65+.35*Math.sin(c*.21+s));wx.set(u.x+(d.x-u.x)*p-h*g,u.y+(d.y-u.y)*p+.1+.07*Math.sin(this.clock*3+s*1.7),u.z+(d.z-u.z)*p+m*g);let _=G(0,5,c)*(1-G(i-6,i,c))*r;Cx.setFromAxisAngle(Ex,Math.atan2(m,h)),Tx.set(.05+.09*_,1,Math.max(.001,this.size[s]*_*(.7+.5*t))),Sx.compose(wx,Cx,Tx),this.mesh.setMatrixAt(s,Sx)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.dispose(),this.geometry.dispose(),this.material.dispose()}},t5=iv.redCanyons,n5=11342,r5={minX:-130,maxX:130,minZ:-470,maxZ:50},i5=14,a5={x:0,z:46},o5={x:0,z:22,heading:Math.PI},s5={x:0,z:-8},c5={x:3,z:-33},l5={x:10,z:-40},u5={x:-22,z:-84},d5={x:-70,z:-108},f5={x:14,z:-128},p5={x:64,z:-152},m5={x:-6,z:-205},h5={x:-6,z:-204},g5=[[-6,-205],[-18,-236],[4,-264],[-10,-292],[-2,-316]],_5={x:-18,z:-237},v5={x:5,z:-263},y5={x:-2,z:-318,r:9},b5={x:-5,z:-315},x5={x:-2,z:-327},S5={x:0,z:-354},C5={x:0,z:-358},w5={x:0,z:-362},T5={x:0,z:-400,r:46},E5={x:0,z:-440},e7={x:0,z:-438},t7={x:-104,z:-96},n7=Math.PI,r7=yn.degToRad(200),i7=Math.sin(r7),a7=Math.cos(r7),o7=Math.sin(yn.degToRad(40)),s7=Math.cos(yn.degToRad(40)),c7=[{id:`first`,x:c5.x,z:c5.z,radius:4.4,height:34,profile:`column`,lean:[.02,-.03]},{id:`needle-a`,x:34,z:-112,radius:3.5,height:36,profile:`needle`,lean:[-.03,.02]},{id:`needle-b`,x:41,z:-121,radius:3,height:28,profile:`needle`,lean:[.035,.01]},{id:`singing`,x:d5.x,z:d5.z,radius:4.2,height:26,profile:`hoodoo`,lean:[.01,.01]},{id:`answer-1`,x:-58,z:-127,radius:3.9,height:30,profile:`column`,lean:[-.02,-.02]},{id:`answer-2`,x:-46,z:-145,radius:4.3,height:34,profile:`stepped`,lean:[.015,-.01]},{id:`answer-3`,x:-34,z:-163,radius:3.6,height:24,profile:`hoodoo`,lean:[.02,.02]},{id:`tall`,x:-44,z:-52,radius:5,height:40,profile:`stepped`,lean:[-.015,.02]},{id:`lonely`,x:56,z:-66,radius:4,height:22,profile:`hoodoo`,lean:[.03,-.01]}],l7=3,u7=[4,5,6],d7=[[-204,-58,46,84,9,1.3,.4],[-222,-168,54,98,10,1.4,1.2],[-176,2,30,52,8,1.2,2.2],[-196,-302,50,78,9,1.5,.2],[-132,-446,42,88,9,1.2,1],[-178,-396,36,66,8,1.3,2.6],[202,-92,44,72,9,1.4,.9],[204,-204,50,88,10,1.3,2],[178,-20,28,48,8,1.2,.3],[128,-458,40,76,9,1.2,1.7],[166,-392,34,60,8,1.3,.6],[198,-318,45,80,9,1.4,2.4],[-64,-528,50,106,10,1.3,.5],[72,-536,55,98,10,1.2,1.9],[0,-596,70,120,11,1.5,.1],[-262,-420,60,110,10,1.3,1.4]];function f7(e){if(e>=g5[0][1])return g5[0][0];for(let t=0;t<g5.length-1;t++){let n=g5[t],r=g5[t+1];if(e<=n[1]&&e>=r[1])return W(n[0],r[0],(n[1]-e)/(n[1]-r[1]))}return g5[g5.length-1][0]}function p7(e){return(f7(e-4)+f7(e-2)+f7(e)+f7(e+2)+f7(e+4))/5}function m7(e){return W(x5.x,S5.x,U((x5.z-e)/(x5.z-S5.z)))}var h7=e=>3.6+.6*Math.sin(e*.13+1),g7=e=>3.7+.7*Math.sin(e*.09+2.2);function _7(e,t,n){let r=e-t;return Math.abs(r)<n?Math.sqrt(n*n-r*r):0}function v7(e){if(e<S5.z)return-Math.max(2,_7(e,T5.z,T5.r));if(e<x5.z)return m7(e)-2;if(e<y5.z)return y5.x-Math.max(2,_7(e,y5.z,y5.r));let t=p7(e)-h7(e);return e<y5.z+y5.r?Math.min(t,y5.x-_7(e,y5.z,y5.r)):t}function y7(e){if(e<S5.z)return Math.max(2,_7(e,T5.z,T5.r));if(e<x5.z)return m7(e)+2;if(e<y5.z)return y5.x+Math.max(2,_7(e,y5.z,y5.r));let t=p7(e)+g7(e);return e<y5.z+y5.r?Math.max(t,y5.x+_7(e,y5.z,y5.r)):t}function b7(e,t,n,r,i){let a=[[e(t),t]],o=(t,n,r)=>{if(r<5&&Math.abs(e(n)-e(t))>i){let e=(t+n)/2;o(t,e,r+1),o(e,n,r+1)}else a.push([e(n),n])};for(let e=t;e>n+1e-6;e-=r)o(e,Math.max(n,e-r),0);return a}function x7(e){return e>-262?11.5:e>-290?W(11.5,7.5,(-262-e)/28):e>-352?7.5:e>-366?W(7.5,3.5,(-352-e)/14):3.5}var S7=e=>W(4,5.5,G(-350,-362,e)),C7=1.1,w7=2,T7=-201.5;function E7(){let e=b7(y7,-196,-447,.75,.75),t=T0(11345);return(n,r)=>{let i=1/0;for(let t=0;t<e.length;t++){let a=n-e[t][0],o=r-e[t][1],s=a*a+o*o;s<i&&(i=s)}let a=r<-196&&r>-447&&n<y7(r)?-Math.sqrt(i):Math.sqrt(i),o=.14*t(n*.07,r*.07)*G(1,5,a),s=a/S7(r)+o;return Math.min(s,x7(r),(T7-r)/.4)}}function e9(e){let t=Math.abs(e);return 10+4*Math.sin(e/41+.6)*G(18,60,t)+2.2*Math.sin(e/17)*G(18,40,t)}var t9=e=>W(40,25,G(12,34,Math.abs(e-2)));function n9(e,t){let n=(e9(e)-t)/t9(e);return n<=0?1:n>=1?0:1-n*n*(3-2*n)}var r9={direction:r7,strength:.38,gustiness:.5,gustInterval:[7,14],turbulence:.3},i9={direction:n7,strength:.55,gustiness:.7,gustInterval:[4,9],turbulence:.2},a9={direction:n7,strength:.05,gustiness:0,gustInterval:[30,40],turbulence:0},o9={direction:n7,strength:.3,gustiness:.35,gustInterval:[6,11],turbulence:.6},s9={...n8[`red-canyons`],fogDensity:.0046},c9={fogDensity:.012,exposure:1.12,vignette:.42,dustAmount:.7,hemiSky:t5.sandstone,hemiIntensity:1.3},l9={fogDensity:.004,bloom:.45,sunDisc:.8,exposure:1,vignette:.3,hemiSky:n8[`red-canyons`].hemiSky,hemiIntensity:n8[`red-canyons`].hemiIntensity},u9={distance:0,t:0,side:1};function d9(e,t){let n=Math.max(r5.minX-e,0,e-r5.maxX),r=Math.max(r5.minZ-t,0,t-r5.maxZ);return Math.hypot(n,r)}var f9=e=>G(-196,-203,e);function p9(e,t){let n=0,r=Math.hypot(e-T5.x,t-T5.z);r<T5.r&&(n=-3.2*(1-r/T5.r*(r/T5.r))**1.3);let i=Math.hypot(e-E5.x,t-(E5.z-1.5));return i<13&&(n=W(n,.55,oy(i,4.5,13))),n}function m9(e){let t=T0(11353),n=sy(11379,r7,420,15),r=sy(11383,r7+.06,640,48),i=sy(11385,n7,160,2.4),a=Y.dust.clone().lerp(Y.terracotta,.3),o=Y.sand.clone(),s=Y.sandstone.clone().lerp(new z(iv.crashSite.sandLight),.25),c=Y.terracotta.clone().lerp(Y.crimson,.35),l=new z(iv.crashSite.sand),u=new z(iv.crashSite.sandLight),d=new z,f=(t,n)=>{let r=1/0;for(let i=-2;i<=2;i+=2)for(let a=-2;a<=2;a+=2)r=Math.min(r,e.heightAt(t+a,n+i));return r-.3};return dy({seed:n5,levels:[{minX:-92,maxX:92,minZ:-462,maxZ:60,cell:2,chunkCells:52},{minX:-164,maxX:164,minZ:-524,maxZ:104,cell:4,chunkCells:44},{minX:-528,maxX:528,minZ:-864,maxZ:432,cell:16,chunkCells:34},{minX:-1104,maxX:1104,minZ:-1440,maxZ:1008,cell:48,chunkCells:24}],layers:[{kind:`fbm`,amplitude:.7,wavelength:130,octaves:3,mask:(e,t)=>1-f9(t)},{kind:`ridged`,amplitude:1,wavelength:44,stretch:3.4,rotation:.35,warp:12,octaves:2,power:1.6,mask:(e,t)=>(ay(e,t,f5.x,f5.z,m5.x,m5.z,u9),(1-.85*oy(u9.distance,22,50))*(1-f9(t))*(1-G(30,48,d9(e,t))))},{kind:`ridged`,amplitude:5,wavelength:170,stretch:2.6,rotation:.35,warp:30,octaves:1,power:1.5,mask:(e,t)=>G(40,190,d9(e,t))},{kind:`ridged`,amplitude:34,wavelength:260,warp:40,octaves:3,power:1.4,mask:(e,t)=>G(240,520,d9(e,t))}],features:[{type:`custom`,apply:(e,t,n)=>n+i5*n9(e,t)},{type:`flatten`,x:a5.x,z:a5.z,radius:10,falloff:12,height:14.3,strength:.9},{type:`raise`,x:l5.x+.5,z:l5.z-1,radius:2,falloff:5,amount:-.35},{type:`raise`,x:f5.x,z:f5.z,radius:1.2,falloff:5,amount:.4},{type:`custom`,apply:(e,t,n)=>{let r=f9(t)*G(-178,-160,e)*(1-G(150,230,e));if(r<=0)return n;let i=p9(e,t);return t<-200&&t>-444&&e>y7(t)+.5&&(i=Math.max(i,f(e,t))),W(n,i,r)}}],paint:(e,f)=>{let{x:p,z:m}=e,h=E0(t,p/190,m/190,2),g=e.cell<=4?1:e.cell<=16?.4:0,_=f9(m),v=.47+.13*h+(.34*n(p,m)+.18*r(p,m))*g*(1-_);v+=.2*H(e.nz*3.2,-1,1),v-=.2*H(e.hollow/.9,-1,1),v+=_*(.16*i(p,m)-.1)*(1-oy(Math.hypot(p-T5.x,m-T5.z),T5.r-6,T5.r+4)),ay(p,m,f5.x,f5.z,m5.x,m5.z+5,u9),v-=.13*oy(u9.distance,16,46)*(1-_);let y=Math.hypot(p-T5.x,m-T5.z);y<T5.r-2&&y>7&&(v+=.09*Math.cos(y*V/7)*oy(y,30,T5.r-2)),(v=U(v))<.5?f.copy(a).lerp(o,v*2):f.copy(o).lerp(s,(v-.5)*2);let b=G(.14,.32,e.slope)*(1-.6*G(.55,1,n9(p,m))*G(-14,14,p)*G(18,-14,p));b>0&&(m8(e.height+.8*h,d),f.lerp(d,b*.9)),_>0&&p<v7(m)+1.5&&p>v7(m)-3&&f.lerp(c,.35);let x=G(4.5,12.5,e.height)*G(-40,-6,m);x>0&&(d.copy(l).lerp(u,U(.45+.9*n(p,m)*g+.3*h)),f.lerp(d,x*.92*(1-.8*b)))},surface:(e,t,n,r)=>r>.3||t<x5.z+1&&t>S5.z-1&&Math.abs(e-m7(t))<2.6||Math.hypot(e-E5.x,t-E5.z)<7?`stone`:`sand`,facetJitter:.014,facetSoftness:.8})}var h9=e=>{let t=new _i;t.name=`chapter:red-canyons`;let n=[],r=[],i=[],a=y0(11349),o=t=>{e.collision.add(t),r.push(t.id)},s=e=>{t.add(e),n.push({dispose:()=>{e.geometry.dispose(),e.material.dispose()}})},c=new S8(11343),l=m9(c.addBenches({minX:-24,maxX:171,minZ:-444,maxZ:-198,cell:3,level:E7(),first:C7,rise:w7,floorY:0}));t.add(l.group),n.push(l);let u=(e,t,n=0)=>new R(e,l.heightAt(e,t)+n,t),d=(e,r,a,s,c=0,u={})=>{let d=mv(e,l,{id:`ch2:${r}`,x:a,z:s,rotation:c,footprint:u.footprint,yOffset:u.yOffset});if(t.add(e.object),u.collide!==!1)for(let e of d.colliders)o(e);return e.update&&i.push(e),n.push(e),d},f=new S8(11344),p=c7.map((e,t)=>{let n=f.addSolid(C8(11442+t,e.x,e.z,e.radius,9,{irregularity:.16}),{seed:11462+t,topY:e.height,mode:`radial`,profile:w8[e.profile],lean:e.lean,run:()=>.03,ledge:.34,rough:.34});return o({id:`ch2:sentinel-${e.id}`,kind:`circle`,x:e.x,z:e.z,radius:e.radius*1.02,top:e.height}),n}),m=(e,t)=>.07+1.9*G(.1,.6,-(e*o7+t*s7));f.addSolid(C8(11472,t7.x,t7.z,28,10,{elongation:1.25,yaw:.3,irregularity:.16}),{seed:11473,topY:52,mode:`radial`,centre:[t7.x+7,t7.z+8],run:m,rough:.5,ledge:1.1,minFraction:.1}),o({id:`ch2:shadow-butte`,kind:`circle`,x:t7.x,z:t7.z,radius:37,top:52}),f.addSolid([[40,-158],[60,-154.5],[68,-154.5],[93,-158.5],[101,-180],[89,-201],[52,-201],[38,-184]],{seed:11482,topY:30,mode:`radial`,centre:[74,-170],run:m,rough:.18,ledge:.9}),o({id:`ch2:niche-mesa-a`,kind:`box`,x:67.5,z:-167.6,halfX:29,halfZ:13,rotation:0,top:30}),o({id:`ch2:niche-mesa-b`,kind:`box`,x:69,z:-190,halfX:31.5,halfZ:11.5,rotation:0,top:30}),s(f.build(`desert-rock`,!0));let h=new S8(11346);d7.forEach(([e,t,n,r,i,a,o],s)=>{h.addSolid(C8(11542+s,e,t,n,i,{elongation:a,yaw:o,irregularity:.2}),{seed:11572+s,topY:r,baseY:-8,mode:`radial`,run:()=>.1,rough:.7,ledge:1.6})}),s(h.build(`far-mesas`,!1));let g=(e,t)=>b7(v7,e,t,3,3.2).map(([e,t])=>[e-.2,t]),_=e=>e>.3?.05:.11;c.addSolid([...g(-202,-337.5),[-22,-338.5],[-40,-339.5],[-41.5,-349],[-44,-357],[-68,-355.5],[-98,-358],[-132,-354],[-152,-338],[-158,-298],[-151,-256],[-159,-216],[-150,-199],[-121,-204.5],[-96,-201],[-71,-205],[-49,-202],[-29,-204.5],[-17,-202.5]],{seed:11362,topY:32,run:_,rough:.4,ledge:.8}),c.addSolid([...g(-337.5,-343.5),[-40.5,-344.4],[-40,-338.8]],{seed:11363,topY:11,run:_,rough:.3,ledge:.6}),c.addSolid([...g(-343.5,-349.5),[-42,-350.3],[-40.5,-343.4]],{seed:11364,topY:5,run:_,rough:.3,ledge:.5}),c.addSolid([...g(-349.5,-355),[-30,-358.6],[-43.5,-357.2],[-42,-349.3]],{seed:11365,topY:1.3,run:_,rough:.2,ledge:.4}),c.addSolid([[-20.8,-227.2],[-16.4,-229.2],[-15.5,-231.2],[-17,-232.8],[-20.8,-232.6]],{seed:11366,topY:6.6,run:()=>.06,rough:.2,ledge:.3}),o({id:`ch2:bend-rib`,kind:`circle`,x:-17.9,z:-230.4,radius:2.5,top:6.6});let v=[];for(let e=0;e<=13;e++){let t=yn.degToRad(W(14,162,e/13));v.push([T5.x-Math.sin(t)*(T5.r+.5),T5.z+Math.cos(t)*(T5.r+.5)])}for(let e=13;e>=0;e--){let t=yn.degToRad(W(10,166,e/13)),n=T5.r+17+5*Math.sin(e*1.7);v.push([T5.x-Math.sin(t)*n,T5.z+Math.cos(t)*n])}c.addSolid(v,{seed:11367,topY:8.6,run:(e,t,n)=>n<=13?.06:.5,rough:.35,ledge:.7}),[[-66,-384,7,58,`column`],[-75,-415,8,70,`stepped`],[-60,-359,6,44,`hoodoo`],[80,-420,7,50,`hoodoo`],[92,-392,6.5,40,`column`]].forEach(([e,t,n,r,i],a)=>{c.addSolid(C8(11642+a,e,t,n,8),{seed:11652+a,topY:r,baseY:-4,mode:`radial`,profile:w8[i],run:()=>.03,ledge:.45,rough:.35,lean:[.02*Math.sin(a*2.1),.02*Math.cos(a*1.3)]})}),s(c.build(`canyon-rock`,!0));let y=(e,t,n,r,i,a,s,c,l=2.4)=>{let u=b7(e,n,r,i,l);for(let e=0;e<u.length-1;e++){let[n,r]=u[e],[i,l]=u[e+1],d=Math.hypot(i-n,l-r);if(d<.001)continue;let f=(i-n)/d,p=(l-r)/d,m=-p,h=f;m*t<0&&(m=-m,h=-h),o({id:`ch2:${a}-${e}`,kind:`box`,x:(n+i)/2+m*s,z:(r+l)/2+h*s,halfX:d/2+.6,halfZ:s,rotation:Math.atan2(-p,f),top:c})}};y(v7,-1,-200,-327,9,`reed-west`,3,32),y(y7,1,-200,-327,9,`reed-east`,2,2.6),y(v7,-1,-327,-354,27,`throat-west`,3,30),y(e=>y7(e)-.6,1,-327,-354,27,`throat-east`,2,2.6),y(v7,-1,-354,E5.z-.5,12,`bowl-west`,3,8.6,5),y(y7,1,-354,E5.z-.5,12,`bowl-east`,3,1.4,5),o({id:`ch2:west-mesa-south`,kind:`box`,x:-84.6,z:-206,halfX:73.9,halfZ:3.5,rotation:0,top:32}),o({id:`ch2:shoulder-south`,kind:`box`,x:69.3,z:-206.3,halfX:71.5,halfZ:4.6,rotation:0,top:2.6}),d(c3(11373),`gate`,a5.x,a5.z,0,{footprint:6}).prop.setGlow(.7);let b={base:t5.terracotta,dark:t5.crimson,band:t5.burnt,dust:t5.sand};d(_v({seed:11374,kind:`slab`,radius:1.5,height:.95,palette:b,bandStrength:.4}),`lee-slab`,l5.x+1.3,l5.z+3.1,.5);let x=d(nx(11375),`balanced`,u5.x,u5.z,.4),S=d(Cv(11376,{bark:t5.crimson,barkDark:t5.shadow,bone:t5.sandstone,thorn:t5.terracotta}),`tree`,f5.x,f5.z,-1.3),C=d(_v({seed:11377,kind:`boulder`,radius:1.35,height:1.5,palette:b,bandStrength:.5}),`mouth-boulder`,h5.x,h5.z,1.2),w=d(rx(11378),`horn`,v5.x+1.95,v5.z+.8,2.76),T=d(ax(11379),`vane`,b5.x,b5.z,.1),E=-Math.atan2(S5.x-x5.x,x5.z-S5.z),D=d(sx(11380),`plug`,x5.x,x5.z,E),O={id:`ch2-plug`,kind:`box`,x:x5.x+.1,z:x5.z-1.6,halfX:2.4,halfZ:2.6,rotation:E,top:8};o(O);let k=d(vx(11381),`organ`,E5.x,E5.z,0);k.prop.setDoorGlow(.5);let A=d(bx(11382),`niche`,p5.x,-154.1,0),ee=[],j=[];for(let e=0;e<=8;e++){let t=W(x5.z-1.6,S5.z,e/8);ee.push(new R(v7(t)+.1,0,t)),j.push(new R(y7(t)-.12,0,t))}let te=cx(11383,ee,j,3.4,2.2);t.add(te.mesh),n.push(te);let M=yn.degToRad(32),ne=[l7,...u7].map((e,r)=>{let i=p[e],a=xx((r===0?[1.35,3]:[3.4+r*.5]).map((e,t)=>{let n=i.faceAt(M,e);return{position:n.position,normal:n.normal,radius:r===0?t===0?.3:.42:.5}}));return t.add(a.object),n.push(a),a}),N=p[l7].faceAt(M,1.35),re=[l7,...u7].map(e=>new R(c7[e].x,4,c7[e].z)),ie=new l8({color:iv.crashSite.glow,intensity:.35,length:15,startWidth:3.4,startHeight:5.2,endScale:2.3,dust:.6});ie.object.position.copy(k.anchor(`inside`)).add(new R(0,.6,.6)),ie.pointAlong(new R(0,-.14,1)),t.add(ie.object),n.push(ie);let ae=[];for(let e=-197;e>y5.z;e-=6)ae.push(new R(p7(e),.05,e));let oe=ae.length;ae.push(new R(y5.x,.05,y5.z),new R(x5.x,.05,x5.z+2));for(let e=x5.z-4;e>S5.z;e-=6)ae.push(new R(m7(e),.05,e));ae.push(new R(0,0,-360),new R(1,-.8,-376));let se=0;for(let e=1;e<=oe;e++)se+=ae[e].distanceTo(ae[e-1]);let ce=new e5(ae,Math.round(90*s0[e.settings.quality].particles),11392,2.5);ce.reach=se,t.add(ce.mesh),n.push(ce);let le=Sv(11402,{base:t5.terracotta,dark:t5.crimson,band:t5.burnt,dust:t5.sand}),ue=fv(),de=[],fe=[[c5.x+4,c5.z+3,6,16],[u5.x+1,u5.z+2,5,14],[f5.x,f5.z,3.5,9],[m5.x,m5.z+3,6,16],[d5.x+3,d5.z+3,5,10],[p5.x,p5.z+3,5,10],[-12,-222,3,8],[3,-262,3,8],[y5.x+3,y5.z+3,4,10],[-20,-372,6,10]];for(let[t,n,r,i]of fe)for(let o=0;o<i;o++){let i=a()*V,o=a()**.6*r,s=t+Math.cos(i)*o,c=n+Math.sin(i)*o;e.collision.blocked(s,c,.2)||de.push({variant:Math.floor(a()*le.length),x:s,y:l.heightAt(s,c)-.01,z:c,yaw:a()*V,pitch:x0(a,-.3,.3),scale:x0(a,.6,2.6)})}let pe=new vv(le,ue,de,{name:`pebbles`,castShadow:!1});t.add(pe.group),n.push(pe,{dispose:()=>{for(let e of le)e.dispose();ue.dispose()}});let me=new _y({seed:11403,clusters:[{kind:`tuft`,x:l5.x-2.5,z:l5.z+4,count:4,radius:2},{kind:`tuft`,x:u5.x+4,z:u5.z+3,count:4,radius:2.4},{kind:`tuft`,x:f5.x+1.5,z:f5.z+1.2,count:5,radius:2},{kind:`tuft`,x:22,z:-100,count:3,radius:2.5},{kind:`tuft`,x:d5.x+5,z:d5.z+4,count:4,radius:2.4},{kind:`tuft`,x:p5.x-5,z:p5.z+4,count:4,radius:2.4},{kind:`tuft`,x:m5.x+5,z:m5.z+8,count:4,radius:2.2},{kind:`tuft`,x:16,z:-372,count:4,radius:3},{kind:`mushroom`,x:f5.x-1,z:f5.z+1.6,count:6,radius:1.4},{kind:`mushroom`,x:p5.x+2.5,z:p5.z+1.5,count:6,radius:1.3}],terrain:l,windUniforms:e.wind.uniforms,density:s0[e.settings.quality].vegetation,colors:{cap:t5.crimson,capDark:t5.shadow,stalk:t5.sandstone,blade:t5.plant,bladeDark:t5.shadow,bladeTip:t5.sand}});t.add(me.group),n.push(me);let he=u(o5.x,o5.z),ge=u(l5.x,l5.z,.25),_e=u(b5.x,b5.z,2),ve=u(C5.x,C5.z,2),ye=k.anchor(`above`),be=w.anchor(`tip`),xe={beats:[{id:`sentinel-lee`,kind:`rest`,position:ge,releaseRadius:6,hold:2},{id:`balanced-rock`,kind:`wait`,travel:`lead`,position:x.anchor(`top`).add(new R(0,.15,0)),releaseRadius:8},{id:`dry-tree`,kind:`caught`,travel:`lead`,position:S.anchor(`snag`),releaseRadius:5,hold:2.5},{id:`canyon-mouth`,kind:`wait`,travel:`drift`,position:C.anchor(`top`).add(new R(0,.1,0)),releaseRadius:9},{id:`first-bend`,kind:`hide`,travel:`rush`,position:u(_5.x,_5.z,.5),releaseRadius:7},{id:`rock-horn`,kind:`caught`,travel:`lead`,position:be.clone(),releaseRadius:6,hold:2},{id:`choke`,kind:`investigate`,travel:`lead`,position:_e,circleRadius:2.5,requiresFlag:`ch2-passage-open`},{id:`throat-exit`,kind:`wait`,travel:`rush`,position:ve,releaseRadius:10},{id:`organ-door`,kind:`reveal`,travel:`lead`,position:ye.clone(),releaseRadius:10}]},Se=[{id:`ch2-overlook`,center:u(s5.x,s5.z),radius:12},{id:`ch2-first-sentinel`,center:u(l5.x,l5.z),radius:15},{id:`ch2-canyon-mouth`,center:u(m5.x,m5.z),radius:10},{id:`ch2-choke`,center:u(y5.x,y5.z),radius:y5.r},{id:`ch2-amphitheatre`,center:u(w5.x,w5.z),radius:9},{id:`ch2-door`,center:u(e7.x,e7.z),radius:7}],Ce=(e,t,n,r)=>({id:`ch2-lee-${e}`,kind:`calm`,center:u(t+i7*r,n+a7*r),radius:7,strength:.8}),we=[{id:`ch2-lee-first`,kind:`calm`,center:u(l5.x,l5.z),radius:7,strength:.8},Ce(`balanced`,u5.x,u5.z,4),Ce(`needle-a`,c7[1].x,c7[1].z,6),Ce(`needle-b`,c7[2].x,c7[2].z,6),Ce(`singing`,d5.x,d5.z,6),{id:`ch2-choke-calm`,kind:`calm`,center:u(y5.x,y5.z),radius:12,strength:.9},{id:`ch2-amphitheatre-vortex`,kind:`vortex`,center:u(T5.x,T5.z,2),radius:40,strength:.35}];for(let e=0;e<g5.length-1;e++){let[t,n]=g5[e],[r,i]=g5[e+1],a=Math.atan2(r-t,i-n);for(let o of[.22,.72])we.push({id:`ch2-reed-${e}-${o<.5?`a`:`b`}`,kind:`funnel`,center:u(W(t,r,o),W(n,i,o),1),radius:12,strength:.7,direction:a})}let Te={id:`ch2-choke-funnel`,kind:`funnel`,center:u(y5.x,y5.z,1),radius:12,strength:.9,direction:n7},Ee={id:`ch2-throat-funnel`,kind:`funnel`,center:u(-1,-341,1),radius:14,strength:.9,direction:n7},et={distance:24,pitch:yn.degToRad(52)},tt=[{id:`ch2-vista`,position:u(o5.x,o5.z+2,2),radius:20,weight:.1,framing:{distance:56,pitch:yn.degToRad(7.5),fov:36}},{id:`ch2-first-sentinel`,position:u(c5.x,c5.z,9),radius:24,weight:.25,framing:{distance:40,pitch:yn.degToRad(32)}},{id:`ch2-balanced-rock`,position:u(u5.x,u5.z,5),radius:20,weight:.3,framing:{distance:36}},{id:`ch2-reed-0`,position:u(-11,-219),radius:30,weight:0,framing:et},{id:`ch2-reed-1`,position:u(-8,-249),radius:30,weight:0,framing:et},{id:`ch2-reed-2`,position:u(-2,-279),radius:30,weight:0,framing:et},{id:`ch2-reed-3`,position:u(-5,-306),radius:30,weight:0,framing:et},{id:`ch2-throat`,position:u(-1,-340),radius:24,weight:0,framing:{distance:22,pitch:yn.degToRad(62)}},{id:`ch2-organ-cliff`,position:k.anchor(`door`).add(new R(0,16,0)),radius:72,weight:.3,framing:{distance:46,pitch:yn.degToRad(31),fov:32}}],nt={id:`ch2-vane`,position:T.anchor(`pivot`),radius:2.6,enabled:!0,once:!0,setHighlight:e=>T.prop.setHighlight(e),onInteract:()=>void 0},rt={id:`ch2-niche`,position:A.anchor(`centre`),radius:3,enabled:!0,once:!0,setHighlight:e=>A.prop.setHighlight(e),onInteract:()=>void 0},it={value:0},at={id:`ch2-singing-pillar`,position:N.position.clone().addScaledVector(N.normal,.6),radius:2.5,enabled:!0,once:!0,setHighlight:e=>{it.value=e},onInteract:()=>void 0},ot=.32,st=.4,ct=[0,1.5,2.4,3.3],P=[-5,-7,-9,-12],lt=[7,5,2,0,-2,-5,-7,-10,-12,-14,-17,-19],ut=k.prop.pipeCount,dt=new Float32Array(ut),F=new Float32Array(ne.length),ft=new R,I={vaneStarted:!1,vaneClock:0,vaneDone:!1,zonesSwapped:!1,plugStarted:!1,plugClock:0,plugDone:!1,plugSolid:!0,organStarted:!1,organClock:0,organSpoken:0,organDone:!1,singStarted:!1,singClock:0,singSpoken:0,singDone:!1,muralFound:!1,whistle:0},pt=()=>{I.zonesSwapped||(I.zonesSwapped=!0,e.wind.removeZone(`ch2-choke-calm`),e.wind.addZone(Te),e.wind.addZone(Ee))},mt=()=>{I.plugSolid&&(I.plugSolid=!1,e.collision.remove(O.id),ce.reach=1/0)},ht=()=>{I.vaneStarted||(I.vaneStarted=!0,I.vaneClock=0,e.audio.play(`stone-grind`,{position:nt.position,volume:.9})),pt(),I.plugStarted||(I.plugStarted=!0,I.plugClock=0)},gt=()=>{I.vaneStarted=!0,I.vaneDone=!0,T.prop.setAngle(1),T.prop.setLit(1),pt()},_t=()=>{I.plugStarted=!0,I.plugDone=!0,D.prop.setCleared(1),mt()},vt=()=>{I.organStarted||(I.organStarted=!0,I.organClock=0)},yt=()=>{I.organStarted=!0,I.organDone=!0;for(let e=0;e<ut;e++)k.prop.setPipeGlow(e,ot);k.prop.setDoorGlow(1.15),ie.intensity=.95},bt=()=>{I.singStarted||(I.singStarted=!0,I.singClock=0)},xt=()=>{I.singStarted=!0,I.singDone=!0;for(let e of ne)e.setGlow(st)},St=e.events.on(`wind:gust`,({power:t})=>{if(I.singStarted||t<.3)return;let n=e.player.position;Math.hypot(n.x-d5.x,n.z-d5.z)>70||(I.whistle=1,e.audio.play(`pipe`,{position:re[0],volume:.22+.2*t,pitch:0}))}),Ct=k.anchor(`door`).add(new R(0,37,-6)),wt=[{id:`ch2-intro`,when:{type:`start`},do:[{type:`player-confidence`,value:.3},{type:`cloth-temperament`,value:.15},{type:`music`,intensity:0,blend:2},{type:`wait`,seconds:4},{type:`milestone`,id:`ch2-arrived`}]},{id:`ch2-card`,when:{type:`zone`,id:`ch2-overlook`},do:[{type:`card`,...av[`red-canyons`]}]},{id:`ch2-sentinel-gust`,when:{type:`zone`,id:`ch2-first-sentinel`},do:[{type:`gust`,power:.5,duration:3.5,heading:r7},{type:`cloth-react`,kind:`attend`}]},{id:`ch2-enter-canyon`,when:{type:`zone`,id:`ch2-canyon-mouth`},do:[{type:`wind-profile`,profile:i9,blend:4},{type:`atmosphere`,partial:c9,blend:5},{type:`music`,intensity:.25,blend:6},{type:`milestone`,id:`ch2-canyon`}]},{id:`ch2-dead-end`,when:{type:`zone`,id:`ch2-choke`},do:[{type:`wind-profile`,profile:a9,blend:3},{type:`music`,intensity:0,blend:3},{type:`player-action`,action:`look-around`,wait:!1}]},{id:`ch2-vane`,when:{type:`interact`,id:`ch2-vane`},do:[{type:`player-control`,enabled:!1},{type:`player-action`,action:`inspect`,wait:!0},{type:`sound`,id:`metal-creak`},{type:`call`,fn:()=>ht()},{type:`flag`,flag:`ch2-vane-turned`},{type:`gust`,power:.9,duration:4,heading:n7},{type:`wait`,seconds:1.5},{type:`cloth-react`,kind:`startle`,target:u(x5.x,x5.z,2)},{type:`player-control`,enabled:!0},{type:`wait`,seconds:2.5},{type:`flag`,flag:`ch2-passage-open`},{type:`wind-profile`,profile:i9,blend:2},{type:`player-confidence`,value:.35},{type:`cloth-temperament`,value:.3},{type:`milestone`,id:`ch2-vane-turned`}]},{id:`ch2-reveal`,when:{type:`zone`,id:`ch2-amphitheatre`},do:[{type:`atmosphere`,partial:l9,blend:4},{type:`wind-profile`,profile:o9,blend:4},{type:`music`,intensity:.8,blend:3},{type:`sound`,id:`reveal`},{type:`call`,fn:()=>vt()},{type:`flag`,flag:`ch2-organ-awake`},{type:`gust`,power:.55,duration:5,heading:n7},{type:`shot`,wait:!0,shot:{target:Ct,framing:{distance:195,pitch:yn.degToRad(2.6),yaw:yn.degToRad(20),fov:36},blendIn:3.5,hold:4.5,blendOut:3,keepPlayer:.15}},{type:`sound`,id:`resonate`},{type:`player-confidence`,value:.4},{type:`milestone`,id:`ch2-amphitheatre`}]},{id:`ch2-found-mural`,when:{type:`interact`,id:`ch2-niche`},do:[{type:`player-action`,action:`inspect`,wait:!0},{type:`sound`,id:`resonate`},{type:`call`,fn:()=>A.prop.play()},{type:`flag`,flag:`ch2-found-mural`}]},{id:`ch2-found-pillar`,when:{type:`interact`,id:`ch2-singing-pillar`},do:[{type:`player-action`,action:`inspect`,wait:!0},{type:`sound`,id:`resonate`},{type:`call`,fn:()=>bt()},{type:`flag`,flag:`ch2-found-pillar`},{type:`cloth-react`,kind:`attend`,target:u(m5.x,m5.z,2)}]},{id:`ch2-exit`,when:{type:`zone`,id:`ch2-door`},do:[{type:`player-control`,enabled:!1},{type:`milestone`,id:`ch2-complete`},{type:`complete-chapter`,next:`silent-architecture`}]}];return{id:`red-canyons`,title:`The Red Canyons`,group:t,terrain:l,spawn:{position:he,heading:o5.heading},route:xe,windProfile:r9,windZones:we,atmosphere:s9,interactables:[nt,rt,at],zones:Se,storyBeats:wt,cameraInterests:tt,cameraFraming:{distance:32},bounds:r5,update:(t,n)=>{for(let e=0;e<i.length;e++)i[e].update?.(t,n);ie.update(t,n),ce.update(t,e.wind.uniforms.uWindStrength.value);let r=e.story,a=r.getFlag(`ch2-vane-turned`),o=r.getFlag(`ch2-passage-open`);if(a&&!I.vaneStarted&&gt(),o&&!I.plugStarted&&_t(),o&&nt.enabled&&(nt.enabled=!1),r.getFlag(`ch2-organ-awake`)&&!I.organStarted&&yt(),r.getFlag(`ch2-found-pillar`)&&(I.singStarted||xt(),at.enabled&&=!1),!I.muralFound&&r.getFlag(`ch2-found-mural`)&&(I.muralFound=!0,A.prop.setFound(),rt.enabled=!1),I.vaneStarted&&!I.vaneDone){I.vaneClock+=t;let e=U(I.vaneClock/3.2);T.prop.setAngle(g0(e)+.05*Math.sin(Math.PI*U((e-.75)/.25))),T.prop.setLit(G(.25,1,e)),e>=1&&(I.vaneDone=!0,T.prop.setAngle(1),T.prop.setLit(1))}if(I.plugStarted&&!I.plugDone){I.plugClock+=t;let e=U((I.plugClock-.8)/3.2);D.prop.setCleared(e),e>.85&&mt(),e>=1&&(I.plugDone=!0)}if(I.organStarted&&!I.organDone){I.organClock+=t;let n=Math.ceil(ut/2),r=Math.min(n,Math.floor((I.organClock-3.4)/.32)+1);for(;I.organSpoken<r;){let t=I.organSpoken++,n=ut-1-t;dt[t]=1.35,dt[n]=1.35;let r=k.toWorld(k.prop.mouths[t],ft);e.audio.play(`pipe`,{position:r,volume:.42,pitch:lt[Math.min(t,lt.length-1)]})}let i=I.organSpoken>=n;for(let e=0;e<ut;e++)Math.min(e,ut-1-e)<I.organSpoken&&(dt[e]=Math.max(ot,dt[e]-t*.42),dt[e]>.33&&(i=!1),k.prop.setPipeGlow(e,dt[e]));let a=G(0,n,I.organSpoken);k.prop.setDoorGlow(.5+.65*a),ie.intensity=.35+.6*a,i&&yt()}if(I.singStarted&&!I.singDone){for(I.singClock+=t;I.singSpoken<ne.length&&I.singClock>=ct[I.singSpoken];){let t=I.singSpoken++;F[t]=1.35,e.audio.play(`pipe`,{position:re[t],volume:.55,pitch:P[t]})}let n=I.singSpoken>=ne.length;for(let e=0;e<I.singSpoken;e++)F[e]=Math.max(st,F[e]-t*.4),F[e]>.41000000000000003&&(n=!1),ne[e].setGlow(F[e]);n&&(I.singDone=!0)}else I.singStarted||(I.whistle=Math.max(0,I.whistle-t*.9),ne[0].setGlow(Math.max(it.value*.7,I.whistle*.5)))},dispose:()=>{St();for(let t of r)e.collision.remove(t);r.length=0;for(let t of we)e.wind.removeZone(t.id);e.wind.removeZone(Te.id),e.wind.removeZone(Ee.id);for(let e of n)e.dispose();n.length=0,i.length=0,t.clear()},stats:{terrainTriangles:l.triangleCount,terrainChunks:l.chunkCount,rockTriangles:f.triangleCount+h.triangleCount+c.triangleCount}}},g9=`crash-site`,_9={"crash-site":e8,"red-canyons":h9},v9=.18,y9=.35,b9=1,x9=0,S9=1,C9=7,w9=9,T9=12,E9=13,eS=14,tS=15,nS=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`]);function rS(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName;return t===`INPUT`||t===`TEXTAREA`||t===`SELECT`||e.isContentEditable}function iS(e){if(!(e instanceof HTMLElement))return!1;let t=e.tagName;return t===`BUTTON`||t===`A`||e.getAttribute(`role`)===`button`||e.getAttribute(`role`)===`slider`}var aS=class{move=new L;enabled=!0;dom;held=new Set;sprintHeld=!1;anyFlag=!1;interactFlag=!1;pauseFlag=!1;override=null;overrideStore={x:0,y:0,sprint:!1};padKnown=!1;padProbeAt=0;padX=0;padY=0;padSprint=!1;padInteractWas=!1;padPauseWas=!1;padAnyWas=!1;constructor(e){this.dom=e,window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),window.addEventListener(`gamepadconnected`,this.onPadConnected),window.addEventListener(`gamepaddisconnected`,this.onPadDisconnected),document.addEventListener(`visibilitychange`,this.onVisibility),e.addEventListener(`pointerdown`,this.onPointerDown)}get sprint(){return this.enabled&&this.sprintHeld}get anyPressed(){return this.anyFlag}get interactPressed(){return this.enabled&&this.interactFlag}get pausePressed(){return this.pauseFlag}update(){if(this.pollGamepad(),!this.enabled){this.move.set(0,0),this.sprintHeld=!1;return}let e=this.override;if(e)this.move.set(e.x,e.y),this.sprintHeld=e.sprint;else{let e=this.held,t=0,n=0;(e.has(`KeyD`)||e.has(`ArrowRight`))&&(t+=1),(e.has(`KeyA`)||e.has(`ArrowLeft`))&&--t,(e.has(`KeyW`)||e.has(`ArrowUp`))&&(n+=1),(e.has(`KeyS`)||e.has(`ArrowDown`))&&--n,t+=this.padX,n+=this.padY,this.move.set(t,n),this.sprintHeld=e.has(`ShiftLeft`)||e.has(`ShiftRight`)||this.padSprint}let t=this.move.lengthSq();t>1?this.move.multiplyScalar(1/Math.sqrt(t)):t<1e-6&&this.move.set(0,0)}endFrame(){this.anyFlag=!1,this.interactFlag=!1,this.pauseFlag=!1}setOverride(e){if(!e){this.override=null;return}let t=this.overrideStore;t.x=Number.isFinite(e.x)?e.x:0,t.y=Number.isFinite(e.y)?e.y:0,t.sprint=e.sprint===!0,this.override=t}dispose(){window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur),window.removeEventListener(`gamepadconnected`,this.onPadConnected),window.removeEventListener(`gamepaddisconnected`,this.onPadDisconnected),document.removeEventListener(`visibilitychange`,this.onVisibility),this.dom.removeEventListener(`pointerdown`,this.onPointerDown),this.clearHeld()}onKeyDown=e=>{if(rS(e.target))return;let t=e.code;!nS.has(t)||e.ctrlKey||e.metaKey||e.altKey||iS(e.target)||e.preventDefault(),e.ctrlKey||e.metaKey||e.altKey||(e.repeat||(this.anyFlag=!0,t===`KeyE`?this.interactFlag=!0:t===`Escape`&&(this.pauseFlag=!0)),this.held.add(t))};onKeyUp=e=>{this.held.delete(e.code),(e.code===`MetaLeft`||e.code===`MetaRight`)&&this.held.clear()};onBlur=()=>{this.clearHeld()};onVisibility=()=>{document.hidden&&this.clearHeld()};onPointerDown=e=>{(e.target===this.dom||e.target instanceof HTMLCanvasElement)&&(this.anyFlag=!0)};clearHeld(){this.held.clear(),this.sprintHeld=!1,this.padX=0,this.padY=0,this.padSprint=!1}onPadConnected=()=>{this.padKnown=!0};onPadDisconnected=()=>{this.padKnown=!1,this.padProbeAt=0,this.padX=0,this.padY=0,this.padSprint=!1};pollGamepad(){if(typeof navigator>`u`||typeof navigator.getGamepads!=`function`)return;if(!this.padKnown){let e=performance.now()/1e3;if(e<this.padProbeAt)return;this.padProbeAt=e+b9}let e;try{e=navigator.getGamepads()}catch{return}let t=null;for(let n=0;n<e.length;n++){let r=e[n];if(r&&r.connected&&(r.mapping===`standard`||!t)&&(t=r,r.mapping===`standard`))break}if(!t){this.padKnown=!1,this.padX=0,this.padY=0,this.padSprint=!1,this.padInteractWas=!1,this.padPauseWas=!1,this.padAnyWas=!1;return}this.padKnown=!0;let n=t.buttons,r=t.axes,i=(e,t=.5)=>{let r=n[e];return!!r&&(r.pressed||r.value>t)},a=r.length>0?r[0]:0,o=r.length>1?-r[1]:0,s=Math.hypot(a,o);if(s<v9)o=a=0;else{let e=Math.min(1,(s-v9)/.8200000000000001)/s;a*=e,o*=e}i(tS)&&(a+=1),i(eS)&&--a,i(T9)&&(o+=1),i(E9)&&--o,this.padX=a,this.padY=o,this.padSprint=i(C9,y9)||i(S9);let c=i(x9);c&&!this.padInteractWas&&(this.interactFlag=!0),this.padInteractWas=c;let l=i(w9);l&&!this.padPauseWas&&(this.pauseFlag=!0),this.padPauseWas=l;let u=!1;for(let e=0;e<n.length;e++)if(n[e].pressed){u=!0;break}u&&!this.padAnyWas&&(this.anyFlag=!0),this.padAnyWas=u}},oS=`last-wind:`,sS=`${oS}save`,cS=`${oS}settings`,lS=1,uS=[`crash-site`,`red-canyons`,`silent-architecture`,`forgotten-city`,`white-fields`,`great-structure`,`final-escape`],dS=[`low`,`medium`,`high`],fS=512,pS=96,mS=e=>typeof e==`object`&&!!e&&!Array.isArray(e),hS=e=>typeof e==`number`&&Number.isFinite(e),gS=e=>e<0?0:e>1?1:e,_S=class e{storage;memory=new Map;removed=new Set;constructor(){this.storage=e.probeStorage()}hasSave(){return this.load()!==null}load(){let t=this.read(sS);return t===null?null:e.validateSave(e.parse(t))}save(t){let n=e.validateSave(t);n&&this.write(sS,JSON.stringify(n))}clear(){this.remove(sS)}loadSettings(){let t=this.read(cS),n=t===null?null:e.parse(t);return e.sanitiseSettings(n)}saveSettings(t){this.write(cS,JSON.stringify(e.sanitiseSettings(t)))}static parse(e){try{return JSON.parse(e)}catch{return null}}static validateSave(e){if(!mS(e)||e.version!==lS)return null;let t=e.chapter;if(typeof t!=`string`||!uS.includes(t))return null;let n=e.beatIndex;if(!hS(n)||!Number.isInteger(n)||n<-1||n>4096||!mS(e.flags))return null;let r=Object.entries(e.flags);if(r.length>fS)return null;let i={};for(let[e,t]of r){if(typeof t!=`boolean`||e.length===0||e.length>pS)return null;i[e]=t}if(!Array.isArray(e.milestones)||e.milestones.length>fS)return null;let a=[];for(let t of e.milestones){if(typeof t!=`string`||t.length===0||t.length>pS)return null;a.includes(t)||a.push(t)}let o=null;if(e.player!==null&&e.player!==void 0){let t=e.player;if(!mS(t)||!hS(t.x)||!hS(t.z)||!hS(t.heading))return null;o={x:t.x,z:t.z,heading:t.heading}}let s=hS(e.savedAt)&&e.savedAt>=0?e.savedAt:0;return{version:lS,chapter:t,beatIndex:n,flags:i,milestones:a,player:o,savedAt:s}}static sanitiseSettings(e){let t={...a0};return mS(e)&&(typeof e.quality==`string`&&dS.includes(e.quality)&&(t.quality=e.quality),typeof e.shadows==`boolean`&&(t.shadows=e.shadows),typeof e.postFx==`boolean`&&(t.postFx=e.postFx),hS(e.masterVolume)&&(t.masterVolume=gS(e.masterVolume)),hS(e.musicVolume)&&(t.musicVolume=gS(e.musicVolume)),hS(e.sfxVolume)&&(t.sfxVolume=gS(e.sfxVolume))),t}static probeStorage(){try{if(typeof window>`u`)return null;let e=window.localStorage,t=`${oS}probe`;return e.setItem(t,`1`),e.removeItem(t),e}catch{return null}}read(e){if(this.removed.has(e))return null;let t=this.memory.get(e);if(t!==void 0)return t;if(!this.storage)return null;try{return this.storage.getItem(e)}catch{return this.storage=null,null}}write(e,t){if(this.removed.delete(e),this.memory.set(e,t),this.storage)try{this.storage.setItem(e,t)}catch{}}remove(e){if(this.memory.delete(e),this.removed.add(e),this.storage)try{this.storage.removeItem(e)}catch{}}},vS={baseSpeed:7,gustSpeed:5,frontSpeed:20,frontLead:7,swirlSpeed:2.4,turnRate:.7,defaultBlend:3,gustLean:.55},yS=4,bS=9,xS={direction:Math.PI,strength:.3,gustiness:.3,gustInterval:[7,14],turbulence:.3};function SS(e,t){if(e<=0||e>=t)return 0;let n=Math.min(.7,t*.25),r=t*.5;return(e>=n?1:G(0,n,e))*(e<=t-r?1:1-G(t-r,t,e))}var CS=class{uniforms=l0();direction=new R(0,0,-1);ctx;rng=y0(0x57494e44);from={...xS,gustInterval:[7,14]};to={...xS,gustInterval:[7,14]};current={...xS,gustInterval:[7,14]};blendTime=0;blendDuration=0;heading=xS.direction;time=0;liveStrength=xS.strength;gustValue=0;nextGust=6;gActive=new Uint8Array(yS);gStart=new Float64Array(yS);gDuration=new Float32Array(yS);gPower=new Float32Array(yS);gDirX=new Float32Array(yS);gDirZ=new Float32Array(yS);gHeading=new Float32Array(yS);gRef=new Float32Array(yS);zones=[];refPoint=new R;constructor(e){this.ctx=e,this.direction.set(Math.sin(this.heading),0,Math.cos(this.heading)),this.uniforms.uWindDir.value.set(this.direction.x,this.direction.z),this.uniforms.uWindStrength.value=this.current.strength}get strength(){return this.current.strength}get gust(){return this.gustValue}setProfile(e,t=vS.defaultBlend){wS(this.from,this.current),wS(this.to,e),this.blendTime=0,this.blendDuration=Math.max(0,t),this.blendDuration===0&&(wS(this.current,e),this.heading=e.direction,this.liveStrength=e.strength),this.nextGust=Math.min(this.nextGust,W(e.gustInterval[0],e.gustInterval[1],this.rng()))}triggerGust(e,t,n){this.startGust(U(e),Math.max(.3,t),n??this.heading)}startGust(e,t,n){let r=-1,i=1/0;for(let e=0;e<yS;e++){if(!this.gActive[e]){r=e;break}this.gStart[e]<i&&(i=this.gStart[e],r=e)}let a=Math.sin(n),o=Math.cos(n),s=this.referencePoint();this.gActive[r]=1,this.gStart[r]=this.time,this.gDuration[r]=t,this.gPower[r]=e,this.gDirX[r]=a,this.gDirZ[r]=o,this.gHeading[r]=n,this.gRef[r]=s.x*a+s.z*o-vS.frontLead,this.ctx.events.emit(`wind:gust`,{power:e,duration:t,heading:n})}referencePoint(){let e=this.ctx.player;return e&&this.refPoint.copy(e.position),this.refPoint}addZone(e){this.removeZone(e.id),this.zones.push(e)}removeZone(e){let t=this.zones.findIndex(t=>t.id===e);t>=0&&this.zones.splice(t,1)}clearZones(){this.zones.length=0}update(e,t){this.time=t;let n=this.current;if(this.blendTime<this.blendDuration){this.blendTime=Math.min(this.blendDuration,this.blendTime+e);let t=v0(this.blendTime/this.blendDuration);n.strength=W(this.from.strength,this.to.strength,t),n.gustiness=W(this.from.gustiness,this.to.gustiness,t),n.turbulence=W(this.from.turbulence,this.to.turbulence,t),n.direction=this.from.direction+p0(this.from.direction,this.to.direction)*t,n.gustInterval[0]=W(this.from.gustInterval[0],this.to.gustInterval[0],t),n.gustInterval[1]=W(this.from.gustInterval[1],this.to.gustInterval[1],t)}if(this.nextGust-=e,this.nextGust<=0){let e=Math.max(1.5,n.gustInterval[0]),t=Math.max(e,n.gustInterval[1]);this.nextGust=W(e,t,this.rng());let r=G(.02,.2,n.strength),i=n.gustiness*W(.45,1,this.rng())*r;i>.03&&this.startGust(i,W(2.2,4.6,this.rng()),this.heading+(this.rng()-.5)*.5)}let r=this.referencePoint(),i=0,a=0;for(let e=0;e<yS;e++){if(!this.gActive[e])continue;let t=this.time-this.gStart[e];if(t>this.gDuration[e]+bS||t<0){this.gActive[e]=0;continue}let o=r.x*this.gDirX[e]+r.z*this.gDirZ[e]-this.gRef[e],s=this.gPower[e]*SS(t-o/vS.frontSpeed,this.gDuration[e]);i+=s,a+=p0(n.direction,this.gHeading[e])*s}this.gustValue=U(i);let o=n.direction+H(a,-1.2,1.2)*vS.gustLean;this.heading=m0(this.heading,o,vS.turnRate+this.gustValue*1.2,e),this.direction.set(Math.sin(this.heading),0,Math.cos(this.heading));let s=1+n.gustiness*.22*(Math.sin(t*.31)*.6+Math.sin(t*.117+1.7)*.4)*G(0,.1,n.strength);this.liveStrength=f0(this.liveStrength,n.strength*s,2.5,e);let c=this.uniforms;c.uTime.value=t,c.uWindDir.value.set(this.direction.x,this.direction.z),c.uWindStrength.value=H(this.liveStrength+this.gustValue*.6,0,1.6),c.uGust.value=this.gustValue}sample(e,t){let n=e.x,r=e.z,i=this.time,a=this.current,o=this.direction.x,s=this.direction.z,c=n*o+r*s,l=r*o-n*s,u=.5+.5*Math.sin(c*.045-i*.55+Math.sin(l*.021+i*.11)*1.8),d=this.liveStrength*(1-a.gustiness*.3+a.gustiness*.6*u)*vS.baseSpeed,f=o*d,p=s*d,m=d;for(let e=0;e<yS;e++){if(!this.gActive[e])continue;let t=this.gDirX[e],a=this.gDirZ[e],o=i-this.gStart[e]-(n*t+r*a-this.gRef[e])/vS.frontSpeed,s=this.gPower[e]*SS(o,this.gDuration[e])*vS.gustSpeed;f+=t*s,p+=a*s,m+=s}let h=0;if(m>.001&&a.turbulence>0){let e=a.turbulence*vS.swirlSpeed*Math.min(1.3,m/vS.baseSpeed*1.6),t=n*.093+i*.61,o=r*.117-i*.47;f+=Math.sin(o+1.7*Math.sin(t*.6+i*.2))*e,p+=Math.sin(t+1.3*Math.cos(o*.7-i*.25))*e,h=Math.sin(n*.071+r*.083+i*.9)*e*.35}let g=this.zones;for(let e=0;e<g.length;e++){let t=g[e],i=n-t.center.x,a=r-t.center.z,o=i*i+a*a,s=t.radius;if(o>=s*s)continue;let c=Math.sqrt(o),l=1-G(s*.5,s,c);switch(t.kind){case`calm`:{let e=1-U(t.strength)*l;f*=e,h*=e,p*=e;break}case`boost`:{let e=1+(t.strength-1)*l;f*=e,h*=e,p*=e;break}case`vortex`:{let e=U(t.strength)*l,n=Math.sqrt(f*f+p*p);if(c>.001){let t=1/c,r=-a*t,o=i*t,l=.25;f=W(f,(r-i*t*l)*n,e),p=W(p,(o-a*t*l)*n,e),h+=n*.18*e*(1-c/s)}break}case`funnel`:{let e=U(t.strength)*l,n=t.direction??this.heading,r=Math.sqrt(f*f+p*p)*(1+.2*e);f=W(f,Math.sin(n)*r,e),p=W(p,Math.cos(n)*r,e)}}}return t.set(f,h,p)}};function wS(e,t){e.direction=t.direction,e.strength=t.strength,e.gustiness=t.gustiness,e.turbulence=t.turbulence,e.gustInterval[0]=t.gustInterval[0],e.gustInterval[1]=t.gustInterval[1]}var TS=(e,t)=>Math.sqrt(e*e+t*t),ES=.9,eC=2.4,tC={emissiveFloor:.26,translucency:.55,fogKeep:.55,fray:1,roughness:.9},nC=1/120,rC=5,iC=3,aC=.3,oC=.03,sC=.045,cC=8,lC=3,uC=4,dC=7,fC=1,pC=(e,t)=>t*9+e;function mC(e,t){return e<0||t<0||e>=8||t>=21||t===0&&e===7||(t===6||t===7)&&e===0||t===9&&e===3||t===10&&(e===3||e===4)||(t===11||t===12)&&e===7||t>=14&&e===4?!1:t>=14&&e>4?t>=19?!1:t===18?e===5:t>=16?e<=6:!0:t>=14?t>=20?e===1:t>=18?e>=1&&e<=2:t>=16?e<=2:!0:!0}var hC=class{mesh;params={gravity:6,loft:0,windScale:1,drag:1,aero:8,flutter:.3,stiffness:.4,curl:0};carrier={position:new R,right:new R(1,0,0),spread:1,strength:0};apparentWind=new R;centroid=new R;centroidVelocity=new R;energy=0;minY=0;count=198;pos=new Float32Array(this.count*3);prev=new Float32Array(this.count*3);acc=new Float32Array(this.count*3);nrm=new Float32Array(this.count*3);active=new Uint8Array(this.count);activeCount=0;phase=new Float32Array(this.count);triangles=new Uint16Array;cA=new Uint16Array;cB=new Uint16Array;cRest=new Float32Array;cType=new Uint8Array;pinIndex=new Int16Array(lC).fill(-1);pinTarget=new Float32Array(9);pinStrength=new Float32Array(lC);pinHard=new Uint8Array(lC);rowWind=new Float32Array(66);rowAirSpeed=new Float32Array(22);stationRow=new Int16Array(uC);stationIndex=new Int16Array(uC);stationWind=new Float32Array(12);ground=new Float32Array(49);groundOriginX=0;groundOriginZ=0;groundValid=!1;groundMax=0;groundActive=!1;nearCount=0;nearBox=new Uint8Array(cC);nearX=new Float32Array(cC);nearZ=new Float32Array(cC);nearR=new Float32Array(cC);nearHX=new Float32Array(cC);nearHZ=new Float32Array(cC);nearCos=new Float32Array(cC);nearSin=new Float32Array(cC);nearTop=new Float32Array(cC);accumulator=0;simTime=0;positionAttr;normalAttr;scratch=new R;scratch2=new R;shaderUniforms={uClothFray:{value:tC.fray},uClothFogKeep:{value:tC.fogKeep},uClothTranslucency:{value:tC.translucency},uClothSunView:{value:new R(0,1,0)},uClothSunColor:{value:new z(1,.95,.85)}};constructor(e=49415){this.buildTopology(e);let t=new xo;this.positionAttr=new ao(new Float32Array(this.count*3),3),this.positionAttr.setUsage(vt),this.normalAttr=new ao(new Float32Array(this.count*3),3),this.normalAttr.setUsage(vt),t.setAttribute(`position`,this.positionAttr),t.setAttribute(`normal`,this.normalAttr),this.buildStaticAttributes(t,e),t.setIndex(new ao(this.triangles,1)),t.boundingSphere=new po(new R,4.5);let n=this.buildMaterial();this.mesh=new vs(t,n),this.mesh.name=`red-cloth`,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.matrixAutoUpdate=!1,this.reset(new R(0,2,0),0)}buildTopology(e){let t=[],n=y0(e);for(let e=0;e<21;e++)for(let n=0;n<8;n++){if(!mC(n,e))continue;let r=pC(n,e),i=pC(n+1,e),a=pC(n,e+1),o=pC(n+1,e+1);this.active[r]=this.active[i]=this.active[a]=this.active[o]=1,(n+e)%2==0?t.push(r,a,o,r,o,i):t.push(r,a,i,i,a,o)}this.triangles=new Uint16Array(t),this.activeCount=0;for(let e=0;e<this.count;e++)this.active[e]&&this.activeCount++,this.phase[e]=n()*Math.PI*2;let r=ES/8,i=eC/21,a=TS(r,i),o=[],s=[],c=[],l=[],u=(e,t,n,r)=>{o.push(e),s.push(t),c.push(n),l.push(r)};for(let e=0;e<22;e++)for(let t=0;t<9;t++){if(t<8&&(mC(t,e)||mC(t,e-1))&&u(pC(t,e),pC(t+1,e),r,0),e<21&&(mC(t,e)||mC(t-1,e))&&u(pC(t,e),pC(t,e+1),i,0),mC(t,e)&&(u(pC(t,e),pC(t+1,e+1),a,1),u(pC(t+1,e),pC(t,e+1),a,1)),t+2<9){let n=mC(t,e)||mC(t,e-1),i=mC(t+1,e)||mC(t+1,e-1);n&&i&&u(pC(t,e),pC(t+2,e),r*2,2)}if(e+2<22){let n=mC(t,e)||mC(t-1,e),r=mC(t,e+1)||mC(t-1,e+1);n&&r&&u(pC(t,e),pC(t,e+2),i*2,2)}}this.cA=new Uint16Array(o),this.cB=new Uint16Array(s),this.cRest=new Float32Array(c),this.cType=new Uint8Array(l);for(let e=0;e<uC;e++){let t=Math.round(e/3*21),n=-1,r=1/0;for(let e=0;e<9;e++){let i=pC(e,t),a=Math.abs(e-4);this.active[i]&&a<r&&(n=i,r=a)}this.stationRow[e]=t,this.stationIndex[e]=n>=0?n:pC(4,0)}}buildStaticAttributes(e,t){let n=new Float32Array(this.count*3),r=new Float32Array(this.count*2),i=new Float32Array(this.count),a=T0(t^0x5bd1e995),o=new z(tv),s=new z(nv),c=new z(rv),l=new z,u=new Uint8Array(this.count).fill(2);for(let e=0;e<22;e++)for(let t=0;t<9;t++){let n=pC(t,e);this.active[n]&&(mC(t,e)&&mC(t-1,e)&&mC(t,e-1)&&mC(t-1,e-1)||(u[n]=0))}for(let e=0;e<22;e++)for(let t=0;t<9;t++){let n=pC(t,e);if(!this.active[n]||u[n]===0)continue;let r=!1;for(let n=-1;n<=1&&!r;n++)for(let i=-1;i<=1;i++){let a=t+i,o=e+n;if(!(a<0||o<0||a>=9||o>=22)&&u[pC(a,o)]===0){r=!0;break}}r&&(u[n]=1)}for(let e=0;e<22;e++)for(let t=0;t<9;t++){let d=pC(t,e),f=t/8,p=e/21;r[d*2]=f,r[d*2+1]=p,i[d]=u[d]===0?0:u[d]===1?.72:1;let m=U(.5+.9*E0(a,f*2.2+3.1,p*4.4,3))*.55,h=U(.35*(1-i[d])+.55*p**2.4+.5*E0(a,f*5+11,p*9+7,2)-.12);l.copy(o).lerp(c,m*.6).lerp(s,h*.7),n[d*3]=l.r,n[d*3+1]=l.g,n[d*3+2]=l.b}e.setAttribute(`color`,new ao(n,3)),e.setAttribute(`aClothUv`,new ao(r,2)),e.setAttribute(`aClothEdge`,new ao(i,1))}buildMaterial(){let e=new Cu({color:0xffffff,vertexColors:!0,roughness:tC.roughness,metalness:0,side:2,emissive:tv,emissiveIntensity:tC.emissiveFloor});e.shadowSide=2;let t=this.shaderUniforms;return e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aClothUv;
attribute float aClothEdge;
varying vec2 vClothUv;
varying float vClothEdge;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vClothUv = aClothUv;
vClothEdge = aClothEdge;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vClothUv;
varying float vClothEdge;
uniform float uClothFray;
uniform float uClothFogKeep;
uniform float uClothTranslucency;
uniform vec3 uClothSunView;
uniform vec3 uClothSunColor;
float clothHash( vec2 p ) {
	p = fract( p * vec2( 123.34, 456.21 ) );
	p += dot( p, p + 45.32 );
	return fract( p.x * p.y );
}
float clothNoise( vec2 p ) {
	vec2 i = floor( p );
	vec2 f = fract( p );
	f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( clothHash( i ), clothHash( i + vec2( 1.0, 0.0 ) ), f.x ),
		mix( clothHash( i + vec2( 0.0, 1.0 ) ), clothHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
	// frayed, torn outline: bite into the outermost ring of the sheet
	float clothBite = clothNoise( vClothUv * vec2( 34.0, 90.0 ) ) * 0.65 + clothNoise( vClothUv * vec2( 91.0, 243.0 ) ) * 0.35;
	if ( vClothEdge < uClothFray * ( clothBite - 0.5 ) * 1.1 ) discard;
	// weave (fades out with distance so it never shimmers) and blotchy fade
	float clothThreads = sin( vClothUv.x * 940.0 ) * sin( vClothUv.y * 2500.0 );
	float clothWeaveFade = 1.0 - smoothstep( 0.2, 0.9, fwidth( vClothUv.x * 940.0 ) );
	diffuseColor.rgb *= 1.0 + 0.09 * clothThreads * clothWeaveFade;
	diffuseColor.rgb *= 0.9 + 0.2 * clothNoise( vClothUv * vec2( 7.0, 19.0 ) );
	// worn thin near the torn edges
	diffuseColor.rgb *= mix( 0.86, 1.0, smoothstep( 0.0, 0.7, vClothEdge ) );
}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
	// thin fabric: the sun shines through the side that faces away from it
	float clothBack = max( dot( - normal, uClothSunView ), 0.0 );
	totalEmissiveRadiance += diffuseColor.rgb * uClothSunColor * ( clothBack * uClothTranslucency );
}`).replace(`#include <fog_fragment>`,`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor * uClothFogKeep );
#endif`)},e.customProgramCacheKey=()=>`last-wind-cloth-v1`,e}setSun(e,t,n){this.shaderUniforms.uClothSunView.value.copy(e);let r=H(n,0,4)*.32;this.shaderUniforms.uClothSunColor.value.setRGB(t.r*r,t.g*r,t.b*r)}reset(e,t){let n=Math.sin(t),r=Math.cos(t),i=r,a=-n,o=this.pos;for(let t=0;t<22;t++){let s=t/21;for(let c=0;c<9;c++){let l=c/8-.5,u=pC(c,t)*3,d=Math.sin(s*9+l*3)*.03;o[u]=e.x+i*l*ES-n*s*eC*.92,o[u+1]=e.y-s*eC*.32+d,o[u+2]=e.z+a*l*ES-r*s*eC*.92}}this.prev.set(o),this.acc.fill(0),this.pinIndex.fill(-1),this.carrier.position.copy(e),this.carrier.right.set(i,0,a),this.carrier.strength=0,this.apparentWind.set(0,0,0),this.accumulator=0,this.groundValid=!1,this.energy=0,this.centroidVelocity.set(0,0,0),this.finish(0,!0)}prewarm(e,t){let n=Math.ceil(e/(nC*2));for(let e=0;e<n;e++)this.step(nC*2,t);this.energy=0}pin(e,t,n,r,i=12){e<0||e>=lC||!this.active[t]||(this.pinIndex[e]=t,this.pinTarget[e*3]=n.x,this.pinTarget[e*3+1]=n.y,this.pinTarget[e*3+2]=n.z,this.pinHard[e]=+!!r,this.pinStrength[e]=i)}unpin(e){e>=0&&e<lC&&(this.pinIndex[e]=-1)}unpinAll(){this.pinIndex.fill(-1)}isPinned(e){return this.pinIndex[e]>=0}particle(e,t){let n=e*3;return t.set(this.pos[n],this.pos[n+1],this.pos[n+2])}head(e){let t=0,n=0,r=0,i=0;for(let e=0;e<9;e++){let a=pC(e,0);this.active[a]&&(t+=this.pos[a*3],n+=this.pos[a*3+1],r+=this.pos[a*3+2],i++)}return e.set(t/i,n/i,r/i)}isHealthy(){for(let e=0;e<this.pos.length;e++)if(!Number.isFinite(this.pos[e]))return!1;return!0}step(e,t){this.accumulator+=e;let n=Math.floor(this.accumulator/nC);if(n>rC?(n=rC,this.accumulator=0):this.accumulator-=n*nC,n===0)return;this.sampleWind(t.wind),this.gatherColliders(t),this.prepareGround(t.terrain);let r=this.centroid.x,i=this.centroid.y,a=this.centroid.z;for(let e=0;e<n;e++){this.simTime+=nC,this.accumulateForces(),this.integrate(),this.applyCarrier();for(let e=0;e<iC;e++)this.solveConstraints(),this.applyPins();this.collide(),this.applyPins()}this.finish(n*nC,!1);let o=1/(n*nC);this.centroidVelocity.set((this.centroid.x-r)*o,(this.centroid.y-i)*o,(this.centroid.z-a)*o)}sampleWind(e){let t=this.params.windScale,n=this.stationWind,r=this.scratch,i=this.scratch2;for(let a=0;a<uC;a++){let o=this.stationIndex[a]*3;r.set(this.pos[o],this.pos[o+1],this.pos[o+2]),e.sample(r,i),n[a*3]=i.x*t+this.apparentWind.x,n[a*3+1]=i.y*t+this.apparentWind.y,n[a*3+2]=i.z*t+this.apparentWind.z}let a=this.centroidVelocity.x,o=this.centroidVelocity.y,s=this.centroidVelocity.z,c=this.simTime;for(let e=0;e<22;e++){let t=e/21*3,r=Math.min(2,Math.floor(t)),i=t-r,l=r*3,u=l+3,d=n[l]+(n[u]-n[l])*i,f=n[l+1]+(n[u+1]-n[l+1])*i,p=n[l+2]+(n[u+2]-n[l+2])*i,m=Math.sqrt((d-a)*(d-a)+(p-s)*(p-s));if(m>.05){let t=e/21,n=m*.5*this.params.flutter*(.35+.65*t),r=-(p-s)/m,i=(d-a)/m,o=Math.sin(t*4.4-c*2.7+.6*Math.sin(c*.7))*n;d+=r*o,p+=i*o,f+=Math.sin(t*3.6-c*3.3+1.9)*n}this.rowWind[e*3]=d,this.rowWind[e*3+1]=f,this.rowWind[e*3+2]=p;let h=d-a,g=f-o,_=p-s;this.rowAirSpeed[e]=Math.min(16,Math.sqrt(h*h+g*g+_*_))}}accumulateForces(){let{gravity:e,loft:t,drag:n,aero:r,flutter:i,curl:a}=this.params,o=this.pos,s=this.prev,c=this.acc,l=this.nrm,u=this.rowWind,d=1/nC,f=this.simTime,p=t-e;for(let e=0;e<22;e++){let t=u[e*3],r=u[e*3+1],m=u[e*3+2],h=this.rowAirSpeed[e],g=e/21,_=5+1.6*h,v=i*(3+11*h)*(.3+.7*g),y=g*eC;for(let i=0;i<9;i++){let u=e*9+i;if(!this.active[u])continue;let h=u*3,g=i/8,b=(o[h]-s[h])*d,x=(o[h+1]-s[h+1])*d,S=(o[h+2]-s[h+2])*d,C=n*(t-b),w=p+n*(r-x),T=n*(m-S),E=g*2-1,D=this.phase[u]*.35,O=Math.sin(y*4.2-_*f+D+1.4*Math.sin(g*3.1+f*1.3))+.4*Math.sin(y*9.5-_*1.73*f+D*2+g*2)+E*.9*Math.sin(y*2.6-_*.61*f+2.1),k=a*26*(E*E-.35),A=O*v+k;C+=l[h]*A,w+=l[h+1]*A,T+=l[h+2]*A,c[h]=C,c[h+1]=w,c[h+2]=T}}let m=this.triangles,h=r/(6*(ES/8*(eC/21))),g=d/3;for(let e=0;e<m.length;e+=3){let t=m[e],n=t*3,r=m[e+1]*3,i=m[e+2]*3,a=o[r]-o[n],l=o[r+1]-o[n+1],d=o[r+2]-o[n+2],f=o[i]-o[n],p=o[i+1]-o[n+1],_=o[i+2]-o[n+2],v=l*_-d*p,y=d*f-a*_,b=a*p-l*f,x=Math.sqrt(v*v+y*y+b*b);if(x<1e-9)continue;let S=t/9|0,C=u[S*3]-(o[n]-s[n]+o[r]-s[r]+o[i]-s[i])*g,w=u[S*3+1]-(o[n+1]-s[n+1]+o[r+1]-s[r+1]+o[i+1]-s[i+1])*g,T=u[S*3+2]-(o[n+2]-s[n+2]+o[r+2]-s[r+2]+o[i+2]-s[i+2])*g,E=(C*v+w*y+T*b)*h/x,D=v*E,O=y*E,k=b*E;c[n]+=D,c[n+1]+=O,c[n+2]+=k,c[r]+=D,c[r+1]+=O,c[r+2]+=k,c[i]+=D,c[i+1]+=O,c[i+2]+=k}}integrate(){let e=this.pos,t=this.prev,n=this.acc,r=nC*nC,i=aC;for(let a=0;a<this.count;a++){if(!this.active[a])continue;let o=a*3,s=(e[o]-t[o])*.998+n[o]*r,c=(e[o+1]-t[o+1])*.998+n[o+1]*r,l=(e[o+2]-t[o+2])*.998+n[o+2]*r,u=s*s+c*c+l*l;if(u>i*i){let e=i/Math.sqrt(u);s*=e,c*=e,l*=e}t[o]=e[o],t[o+1]=e[o+1],t[o+2]=e[o+2],e[o]+=s,e[o+1]+=c,e[o+2]+=l}}solveConstraints(){let e=this.pos,t=this.cA,n=this.cB,r=this.cRest,i=this.cType,a=.04+.5*U(this.params.stiffness);for(let o=0;o<t.length;o++){let s=t[o]*3,c=n[o]*3,l=e[c]-e[s],u=e[c+1]-e[s+1],d=e[c+2]-e[s+2],f=Math.sqrt(l*l+u*u+d*d);if(f<1e-7)continue;let p=i[o],m=1;if(p===1)m=.7;else if(p===2){if(f>=r[o])continue;m=a}let h=(f-r[o])/f*.5*m,g=l*h,_=u*h,v=d*h;e[s]+=g,e[s+1]+=_,e[s+2]+=v,e[c]-=g,e[c+1]-=_,e[c+2]-=v}}applyPins(){let e=this.pos,t=this.prev;for(let n=0;n<lC;n++){let r=this.pinIndex[n];if(r<0)continue;let i=r*3,a=this.pinTarget[n*3],o=this.pinTarget[n*3+1],s=this.pinTarget[n*3+2];if(this.pinHard[n])e[i]=t[i]=a,e[i+1]=t[i+1]=o,e[i+2]=t[i+2]=s;else{let t=(1-Math.exp(-this.pinStrength[n]*nC))/4;e[i]+=(a-e[i])*t,e[i+1]+=(o-e[i+1])*t,e[i+2]+=(s-e[i+2])*t}}}applyCarrier(){let e=this.carrier;if(e.strength<=.01)return;let t=this.pos,n=1-Math.exp(-e.strength*nC),r=ES*U(e.spread);for(let i=0;i<9;i++){let a=pC(i,0);if(!this.active[a])continue;let o=a*3,s=i/8-.5,c=n*(.4+.6*(1-Math.abs(s)*2)),l=e.position.x+e.right.x*s*r,u=e.position.y+e.right.y*s*r,d=e.position.z+e.right.z*s*r;t[o]+=(l-t[o])*c,t[o+1]+=(u-t[o+1])*c,t[o+2]+=(d-t[o+2])*c}}gatherColliders(e){this.nearCount=0;let t=e.colliders,n=this.centroid.x,r=this.centroid.z;for(let i=0;i<t.length&&this.nearCount<cC;i++){let a=t[i],o=a.kind===`box`,s=a.halfX??.5,c=a.halfZ??.5,l=o?TS(s,c):a.radius??.5,u=l+3.2,d=a.x-n,f=a.z-r;if(d*d+f*f>u*u)continue;let p=a.top??e.terrain.heightAt(a.x,a.z)+3;if(this.minY>p+.5)continue;let m=a.rotation??0,h=Math.cos(m),g=Math.sin(m),_=!1;for(let e=0;e<lC&&!_;e++){if(this.pinIndex[e]<0||!this.pinHard[e])continue;let t=this.pinTarget[e*3]-a.x,n=this.pinTarget[e*3+2]-a.z;if(!(this.pinTarget[e*3+1]>p+sC)){if(o){let e=t*h-n*g,r=t*g+n*h;_=Math.abs(e)<s+.15&&Math.abs(r)<c+.15}else _=t*t+n*n<(l+.15)*(l+.15)}}if(_)continue;let v=this.nearCount++;this.nearBox[v]=+!!o,this.nearX[v]=a.x,this.nearZ[v]=a.z,this.nearR[v]=l,this.nearHX[v]=s,this.nearHZ[v]=c,this.nearCos[v]=h,this.nearSin[v]=g,this.nearTop[v]=p}}prepareGround(e){let t=this.centroid.x,n=this.centroid.z;if(this.groundValid){let e=t-(this.groundOriginX+3),r=n-(this.groundOriginZ+3);if(Math.abs(e)<=fC&&Math.abs(r)<=fC){this.groundActive=this.minY<this.groundMax+.6;return}}let r=e.heightAt(t,n);if(this.minY>r+3.2){this.groundActive=!1,this.groundValid=!1;return}let i=Math.round(t/fC)*fC-3,a=Math.round(n/fC)*fC-3,o=-1/0;for(let t=0;t<dC;t++)for(let n=0;n<dC;n++){let r=e.heightAt(i+n*fC,a+t*fC);this.ground[t*dC+n]=r,r>o&&(o=r)}this.groundOriginX=i,this.groundOriginZ=a,this.groundMax=o,this.groundValid=!0,this.groundActive=this.minY<o+.6}groundAt(e,t){let n=5.9990000000000006,r=H((e-this.groundOriginX)/fC,0,n),i=H((t-this.groundOriginZ)/fC,0,n),a=r|0,o=i|0,s=r-a,c=i-o,l=this.ground,u=o*dC+a,d=l[u]+(l[u+1]-l[u])*s;return d+(l[u+dC]+(l[u+dC+1]-l[u+dC])*s-d)*c}collide(){let e=this.pos,t=this.prev,n=this.nearCount,r=this.groundActive&&this.groundValid;if(!r&&n===0)return;let i=.55;for(let a=0;a<this.count;a++){if(!this.active[a])continue;let o=a*3;for(let r=0;r<n;r++){let n=this.nearTop[r]+sC,a=e[o+1];if(a>=n)continue;let s=e[o]-this.nearX[r],c=e[o+2]-this.nearZ[r],l=n-a;if(this.nearBox[r]){let a=this.nearCos[r],u=this.nearSin[r],d=s*a-c*u,f=s*u+c*a,p=this.nearHX[r]+sC-Math.abs(d),m=this.nearHZ[r]+sC-Math.abs(f);if(p<=0||m<=0)continue;if(l<=p&&l<=m)e[o+1]=n,t[o+1]=n,t[o]+=(e[o]-t[o])*i,t[o+2]+=(e[o+2]-t[o+2])*i;else{let t=d,n=f;p<m?t=(d<0?-1:1)*(this.nearHX[r]+sC):n=(f<0?-1:1)*(this.nearHZ[r]+sC),e[o]=this.nearX[r]+t*a+n*u,e[o+2]=this.nearZ[r]-t*u+n*a}}else{let a=this.nearR[r]+sC,u=s*s+c*c;if(u>=a*a)continue;let d=Math.sqrt(u);if(l<=a-d||d<1e-5)e[o+1]=n,t[o+1]=n,t[o]+=(e[o]-t[o])*i,t[o+2]+=(e[o+2]-t[o+2])*i;else{let t=a/d;e[o]=this.nearX[r]+s*t,e[o+2]=this.nearZ[r]+c*t}}}if(r){let n=this.groundAt(e[o],e[o+2])+oC;e[o+1]<n&&(e[o+1]=n,t[o+1]=n,t[o]+=(e[o]-t[o])*i,t[o+2]+=(e[o+2]-t[o+2])*i)}}}finish(e,t){let n=this.pos,r=this.prev,i=this.nrm,a=0,o=0,s=0,c=1/0;for(let e=0;e<this.count;e++){if(!this.active[e])continue;let t=e*3;a+=n[t],o+=n[t+1],s+=n[t+2],n[t+1]<c&&(c=n[t+1])}let l=1/this.activeCount;a*=l,o*=l,s*=l,this.centroid.set(a,o,s),this.minY=c,i.fill(0);let u=this.triangles;for(let e=0;e<u.length;e+=3){let t=u[e]*3,r=u[e+1]*3,a=u[e+2]*3,o=n[r]-n[t],s=n[r+1]-n[t+1],c=n[r+2]-n[t+2],l=n[a]-n[t],d=n[a+1]-n[t+1],f=n[a+2]-n[t+2],p=s*f-c*d,m=c*l-o*f,h=o*d-s*l;i[t]+=p,i[t+1]+=m,i[t+2]+=h,i[r]+=p,i[r+1]+=m,i[r+2]+=h,i[a]+=p,i[a+1]+=m,i[a+2]+=h}let d=this.positionAttr.array,f=this.normalAttr.array,p=0,m=0,h=0,g=0;for(let e=0;e<this.count;e++){if(!this.active[e])continue;let t=e*3;m+=n[t]-r[t],h+=n[t+1]-r[t+1],g+=n[t+2]-r[t+2]}m*=l,h*=l,g*=l;for(let e=0;e<this.count;e++){let t=e*3;if(!this.active[e]){n[t]=r[t]=a,n[t+1]=r[t+1]=o,n[t+2]=r[t+2]=s,d[t]=d[t+1]=d[t+2]=0;continue}let c=Math.sqrt(i[t]*i[t]+i[t+1]*i[t+1]+i[t+2]*i[t+2]);if(c>1e-9){let e=1/c;i[t]*=e,i[t+1]*=e,i[t+2]*=e}else i[t]=0,i[t+1]=1,i[t+2]=0;d[t]=n[t]-a,d[t+1]=n[t+1]-o,d[t+2]=n[t+2]-s,f[t]=i[t],f[t+1]=i[t+1],f[t+2]=i[t+2];let l=n[t]-r[t]-m,u=n[t+1]-r[t+1]-h,_=n[t+2]-r[t+2]-g;p+=Math.sqrt(l*l+u*u+_*_)}if(this.positionAttr.needsUpdate=!0,this.normalAttr.needsUpdate=!0,!t&&e>0){let t=p*l/nC;this.energy=f0(this.energy,U(t/2.6),7,e)}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},gC={RESTING:{speed:0,accel:2,height:.25,bob:0,weave:0,roll:0,spin:0,flutter:.035,gravity:9.8,loft:0,windScale:.1,trail:0,stiffness:.2,curl:0,spread:.6,hold:0,drag:2.6},DRIFTING:{speed:2.7,accel:1.1,height:1.25,bob:.65,weave:.85,roll:1,spin:1.25,flutter:.34,gravity:3.4,loft:.9,windScale:.55,trail:.55,stiffness:.16,curl:.35,spread:.45,hold:5,drag:1},WAITING:{speed:1.5,accel:2,height:1.45,bob:.22,weave:.2,roll:.25,spin:0,flutter:.22,gravity:3.6,loft:.9,windScale:.5,trail:.25,stiffness:.4,curl:.05,spread:.82,hold:8,drag:1.4},LEADING:{speed:4.7,accel:2.2,height:2.6,bob:.85,weave:.9,roll:.55,spin:.5,flutter:.52,gravity:2.6,loft:1,windScale:.6,trail:.9,stiffness:.42,curl:0,spread:.85,hold:10,drag:.8},RUSHING:{speed:10.5,accel:3.4,height:1.6,bob:.25,weave:.16,roll:.3,spin:1.1,flutter:.9,gravity:1.5,loft:.6,windScale:.9,trail:1.25,stiffness:.85,curl:.2,spread:.5,hold:16,drag:.5},CAUGHT:{speed:0,accel:2,height:1.5,bob:0,weave:0,roll:0,spin:0,flutter:.78,gravity:7.5,loft:0,windScale:1.15,trail:0,stiffness:.3,curl:0,spread:.5,hold:0,drag:.6},RETURNING:{speed:6.8,accel:2.6,height:3.4,bob:.5,weave:.3,roll:.4,spin:.6,flutter:.6,gravity:2.4,loft:1,windScale:.5,trail:1,stiffness:.5,curl:0,spread:.8,hold:12,drag:.8},REACTING:{speed:2,accel:3,height:2.2,bob:.2,weave:.1,roll:.3,spin:0,flutter:.5,gravity:3,loft:1,windScale:.5,trail:.4,stiffness:.45,curl:0,spread:.8,hold:10,drag:1},CIRCLING:{speed:3.4,accel:2.4,height:2.6,bob:.7,weave:.1,roll:.5,spin:.45,flutter:.58,gravity:2.6,loft:1,windScale:.5,trail:.95,stiffness:.45,curl:0,spread:.85,hold:10,drag:.8},INVESTIGATING:{speed:1.6,accel:2.2,height:1.4,bob:.18,weave:.12,roll:.2,spin:0,flutter:.24,gravity:3.2,loft:1,windScale:.35,trail:.3,stiffness:.5,curl:.1,spread:.7,hold:9,drag:1.5},REVEALING:{speed:2.2,accel:1.2,height:4,bob:.14,weave:.06,roll:.06,spin:0,flutter:.2,gravity:4.5,loft:0,windScale:1,trail:.15,stiffness:.9,curl:0,spread:1,hold:16,drag:1.2},HIDING:{speed:3,accel:2,height:.45,bob:.04,weave:.1,roll:.1,spin:0,flutter:.06,gravity:8,loft:0,windScale:.1,trail:.1,stiffness:.08,curl:.9,spread:.25,hold:5,drag:2.4},ESCAPING:{speed:5.5,accel:2,height:12,bob:.6,weave:.4,roll:.6,spin:.9,flutter:.7,gravity:1.6,loft:2.4,windScale:.8,trail:.9,stiffness:.35,curl:0,spread:.8,hold:10,drag:.7},COMPANION:{speed:4,accel:2.4,height:1.9,bob:.32,weave:.22,roll:.35,spin:.22,flutter:.3,gravity:3,loft:1.1,windScale:.45,trail:.45,stiffness:.4,curl:0,spread:.8,hold:8,drag:1.1}},_C={rest:`RESTING`,caught:`CAUGHT`,wait:`WAITING`,investigate:`INVESTIGATING`,circle:`CIRCLING`,reveal:`REVEALING`,companion:`COMPANION`,hide:`HIDING`,escape:`ESCAPING`},vC={drift:`DRIFTING`,lead:`LEADING`,rush:`RUSHING`},yC=class{events;getBeat;current=`RESTING`;last=`RESTING`;elapsed=0;constructor(e,t){this.events=e,this.getBeat=t}get state(){return this.current}get previous(){return this.last}get time(){return this.elapsed}get character(){return gC[this.current]}set(e){if(e===this.current)return!1;let t=this.current;return this.last=t,this.current=e,this.elapsed=0,this.events.emit(`cloth:state`,{from:t,to:e,beat:this.getBeat()}),!0}force(e){this.last=this.current,this.current=e,this.elapsed=0}update(e){this.elapsed+=e}},bC=(e,t)=>Math.sqrt(e*e+t*t),xC={maxLead:45,rushMaxLead:46,pauseGap:[13,26],comfortGap:[8,15],hopLength:[11,42],resumeRadius:[6.5,9],closeGap:5,lookBackChance:[.4,.1],teaseChance:[.4,.15],restAfter:[10,18],lostRadius:40,lostDelay:[13,21],returnCooldown:45,returnStandOff:11,stillDelay:[7,12],visitChance:.6,visitRange:[9,32],visitCooldown:45,interludeChance:.07,hiddenGrace:2.5,hiddenLift:5.5,releaseGust:{drift:[.22,.32],lead:[.32,.5],rush:[.85,.85]},defaultTemperament:.2},SC=pC(0,0),CC=pC(1,0),wC=pC(0,1),TC=pC(4,4),EC=pC(4,0),ew=pC(2,0),tw=pC(6,0),nw=1.6,rw={startle:1.3,still:3.2,joy:1.8,attend:2.8},iw=class{temperament=xC.defaultTemperament;beatIndex=-1;ctx;sim;machine;rng=y0(441958663);beats=[];phase=`idle`;phaseTime=0;baseState=`DRIFTING`;time=0;cp=new R;cv=new R;heading=0;tumble=0;turnRate=0;free=!1;silent=!1;liftKick=0;overfly=0;cmdX=0;cmdZ=0;cmdY=0;cmdAbs=!1;cmdHeight=1.5;cmdSpeed=0;cmdAccel=2;cmdWeave=0;cmdBob=0;cmdSlow=2.5;cmdFace=NaN;cmdRise=2.2;cmdVis=0;mod={flutter:1,wind:1,gravity:0,hold:1,stiffness:0,curl:0,spread:1,drag:0,trail:1};burst=new R;gap=0;ground=0;gust=0;playerSpeed=0;playerActive=!1;stillTime=0;movingTime=0;hiddenTime=0;visLift=0;losTimer=0;lostTime=0;returnCooldown=0;visitCooldown=0;hopLeft=0;legLength=0;liftDelay=0;rushSpent=!1;interludeUsed=!1;interludeTime=0;chanceTimer=0;loopIn=6;loopTime=0;dipIn=4;dipTime=0;hesitateIn=4;hesitateTime=0;stuckTimer=0;stuckTime=0;progressRef=0;companionSide=1;weavePhase=0;anchor=new R;anchorTop=NaN;restAfter=12;pauseMin=1.5;settled=!1;tease=!1;resumeRadius=7;stillDelay=9;visitRoll=!1;lostDelay=16;arrivedEmitted=!1;beatTime=0;perchMode=`land`;perchTimer=0;nextLift=6;liftTimer=0;catchTime=0;pinFrom=new R;struggleIn=1;tugTime=0;tugDuration=.5;tugAngle=0;beaconIn=8;orbitDir=1;investAngle=0;investTimer=0;nosing=!1;peekIn=6;peekTime=0;releaseDelay=.7;returnOrigin=new R;noticeY=0;holdAnchor=null;holdAttached=!1;holdBlend=0;holdFromDone=!1;holdPoint=new R;holdLast=new R;reaction=null;reactTime=0;reactTarget=new R;reactOrigin=new R;reactSide=1;idleAnchor=new R;v1=new R;v2=new R;windHere=new R;constructor(e,t,n){this.ctx=e,this.sim=t,this.machine=n}get currentBeat(){return this.beatIndex>=0&&this.beatIndex<this.beats.length?this.beats[this.beatIndex]:null}get phaseName(){return this.phase}get carrierPosition(){return this.cp}setRoute(e,t=0){this.beats=e.beats;let n=441958663;for(let e=0;e<this.beats.length;e++)n=(n^b0(this.beats[e].id))>>>0;if(this.rng=y0(n+t*7919>>>0),this.reaction=null,this.resetTimers(),this.beats.length===0){this.beatIndex=-1,this.phase=`idle`,this.baseState=`DRIFTING`,this.machine.force(`DRIFTING`);return}this.beatIndex=H(Math.floor(t),0,this.beats.length-1);let r=this.beats[this.beatIndex],i=Math.atan2(this.ctx.wind.direction.x,this.ctx.wind.direction.z);this.v1.copy(r.position),r.kind===`circle`||r.kind===`investigate`?this.v1.x+=r.circleRadius??2.5:r.kind===`companion`&&(this.v1.copy(this.ctx.player.position),this.v1.x+=2,this.v1.y+=1.9),this.sim.reset(this.v1,i+Math.PI),this.cp.copy(this.v1),this.cv.set(0,0,0),this.heading=i,this.idleAnchor.copy(this.v1),this.phase=`beat`,this.phaseTime=0,this.beatTime=0,this.arrivedEmitted=!0,this.silent=!0,this.enterKind(r,!0),this.silent=!1,this.machine.force(this.baseState),this.snapCharacter(),this.sim.prewarm(4,this.world())}placeAt(e){let t=Math.atan2(this.ctx.wind.direction.x,this.ctx.wind.direction.z);this.sim.reset(e,t+Math.PI),this.cp.copy(e),this.cv.set(0,0,0),this.heading=t,this.idleAnchor.copy(e),this.reaction=null,this.resetTimers(),this.silent=!0,this.currentBeat?this.beginTravel(!1):(this.phase=`idle`,this.setBase(`DRIFTING`)),this.silent=!1,this.machine.force(this.baseState),this.snapCharacter()}react(e,t){this.reaction=e,this.reactTime=0,this.reactOrigin.copy(this.cp),t?this.reactTarget.copy(t):this.reactTarget.copy(this.ctx.player.position).setY(this.ctx.player.position.y+nw),this.reactSide=this.rng()<.5?-1:1,this.publish()}holdAt(e){e!==this.holdAnchor&&(e?(this.phase!==`held`&&(this.holdFromDone=this.phase===`done`),this.holdAnchor=e,this.phase=`held`,this.phaseTime=0,this.holdAttached=!1,this.holdBlend=0,this.free&&this.sim.head(this.cp),this.sim.unpinAll(),this.free=!1,this.settled=!1,this.perchMode=`land`,this.interludeTime=0,this.readHoldAnchor(),this.holdLast.copy(this.holdPoint),this.cp.distanceTo(this.holdPoint)>1.5?(this.ctx.wind.triggerGust(.35,2.2,Math.atan2(this.holdPoint.x-this.cp.x,this.holdPoint.z-this.cp.z)),this.liftKick=.8,this.setBase(`RETURNING`)):this.setBase(this.holdState())):(this.holdAnchor=null,this.phase===`held`&&this.releaseHold()))}get held(){return this.phase===`held`}update(e,t){if(!(e<=0)){switch(this.time=t,this.phaseTime+=e,this.sense(e),this.resetCommand(),this.phase){case`idle`:this.updateIdle();break;case`travel`:this.updateTravel(e);break;case`pause`:this.updatePause(e);break;case`beat`:this.updateBeat(e,!1);break;case`releasing`:this.updateBeat(e,!0),this.phaseTime>=this.releaseDelay&&this.finishRelease();break;case`notice`:this.updateNotice();break;case`return`:this.updateReturn();break;case`visit`:this.updateVisit(e);break;case`held`:this.updateHeld(e);break;case`done`:this.updateDone(e)}this.updateReaction(e),this.moveCarrier(e),this.applyCharacter(e,!1),this.machine.update(e)}}world(){return{wind:this.ctx.wind,terrain:this.ctx.terrain,colliders:this.ctx.collision.colliders}}sense(e){let t=this.ctx.player,n=t.position;this.free&&this.sim.head(this.cp),this.gap=bC(this.cp.x-n.x,this.cp.z-n.z),this.ground=this.ctx.terrain.heightAt(this.cp.x,this.cp.z),this.gust=this.ctx.wind.gust,this.ctx.wind.sample(this.cp,this.windHere),this.playerSpeed=t.speed,this.playerActive=t.state!==`lying`&&t.state!==`waking`,this.playerActive&&this.playerSpeed<.3?(this.stillTime+=e,this.movingTime=0):(this.stillTime=0,this.movingTime+=e),this.losTimer-=e,this.losTimer<=0&&(this.losTimer=.25,this.hiddenTime=this.playerActive&&this.gap>6&&this.isHidden()?Math.min(this.hiddenTime+.25,xC.hiddenGrace+5):Math.max(0,this.hiddenTime-.6));let r=G(xC.hiddenGrace,xC.hiddenGrace+3.5,this.hiddenTime);this.visLift=f0(this.visLift,r,1.2,e),this.playerActive&&this.gap>xC.lostRadius?this.lostTime+=e:this.lostTime=Math.max(0,this.lostTime-e*2),this.returnCooldown=Math.max(0,this.returnCooldown-e),this.visitCooldown=Math.max(0,this.visitCooldown-e),this.liftKick=f0(this.liftKick,0,1.3,e)}isHidden(){let e=this.v1.copy(this.ctx.player.position);e.y+=nw;let t=this.sim.centroid;if(this.ctx.collision.occluded(e,t))return!0;let n=this.ctx.terrain;for(let r=1;r<=6;r++){let i=r/7,a=W(e.y,t.y,i);if(n.heightAt(W(e.x,t.x,i),W(e.z,t.z,i))>a+.15)return!0}return!1}resetTimers(){let e=this.rng;this.loopIn=W(5,10,e()),this.dipIn=W(3,7,e()),this.hesitateIn=W(2.5,7,e()),this.loopTime=this.dipTime=this.hesitateTime=0,this.weavePhase=e()*V,this.hiddenTime=this.visLift=this.lostTime=0,this.stillTime=this.movingTime=0,this.returnCooldown=this.visitCooldown=0,this.liftKick=this.overfly=this.liftDelay=0,this.interludeTime=0,this.tumble=0,this.free=!1,this.settled=!1,this.anchorTop=NaN,this.burst.set(0,0,0),this.holdAnchor=null,this.holdAttached=!1}pair(e){return W(e[0],e[1],U(this.temperament))}between(e){return W(e[0],e[1],this.rng())}setBase(e){this.baseState=e,this.publish()}publish(){this.silent||this.machine.set(this.reaction&&this.baseState!==`CAUGHT`?`REACTING`:this.baseState)}resetCommand(){this.cmdX=this.cp.x,this.cmdZ=this.cp.z,this.cmdAbs=!1,this.cmdHeight=1.5,this.cmdSpeed=0,this.cmdAccel=2,this.cmdWeave=0,this.cmdBob=0,this.cmdSlow=2.5,this.cmdFace=NaN,this.cmdRise=2.2,this.cmdVis=0;let e=this.mod;e.flutter=e.wind=e.hold=e.spread=e.trail=1,e.gravity=e.stiffness=e.curl=e.drag=0,this.burst.set(0,0,0)}fly(e,t){let n=gC[this.baseState];this.cmdX=e,this.cmdZ=t,this.cmdSpeed=n.speed,this.cmdAccel=n.accel,this.cmdWeave=n.weave,this.cmdBob=n.bob,this.cmdHeight=n.height}headingToPlayer(){let e=this.ctx.player.position;return Math.atan2(e.x-this.cp.x,e.z-this.cp.z)}updateIdle(){this.setBase(`DRIFTING`);let e=this.time;this.fly(this.idleAnchor.x+Math.sin(e*.13)*6,this.idleAnchor.z+Math.cos(e*.17+1)*6),this.cmdSpeed*=.6}hopLength(){return this.pair(xC.hopLength)*W(.8,1.25,this.rng())}travelStyle(e){return e.travel??`lead`}beginTravel(e){let t=this.currentBeat;if(!t){this.phase=`idle`;return}let n=this.travelStyle(t);this.phase=`travel`,this.phaseTime=0,this.free=!1,this.settled=!1,this.perchMode=`land`,this.sim.unpinAll(),this.setBase(vC[n===`rush`&&this.rushSpent?`lead`:n]),this.hopLeft=this.hopLength(),this.approachPoint(t,this.v1),this.legLength=bC(this.v1.x-this.cp.x,this.v1.z-this.cp.z),this.progressRef=this.legLength,this.stuckTime=this.stuckTimer=0,this.overfly=0,this.interludeTime=0,this.chanceTimer=1,e&&(this.liftKick=1.1)}approachPoint(e,t){let n=e.position;if(e.kind===`circle`||e.kind===`investigate`){let r=e.circleRadius??2.5,i=this.cp.x-n.x,a=this.cp.z-n.z,o=bC(i,a);return o<.001?(i=1,a=0):(i/=o,a/=o),t.set(n.x+i*r,n.y,n.z+a*r)}return e.kind===`companion`?this.companionPoint(t,n):t.copy(n)}companionPoint(e,t){let n=this.ctx.player,r=n.position,i=Math.sin(n.heading),a=Math.cos(n.heading);if(t){let e=t.x-r.x,n=t.z-r.z,o=bC(e,n);if(o>3){i=W(i,e/o,.6),a=W(a,n/o,.6);let t=bC(i,a)||1;i/=t,a/=t}}if(this.playerSpeed<.3){let t=this.time*.22*this.companionSide+this.weavePhase;return e.set(r.x+Math.sin(t)*3,r.y+1.9,r.z+Math.cos(t)*3)}let o=this.companionSide;return e.set(r.x+i*1.7+a*2.1*o,r.y+1.9,r.z+a*1.7-i*2.1*o)}pickCompanionSide(){let e=this.ctx.player,t=Math.sin(e.heading),n=Math.cos(e.heading),r=this.cp.x-e.position.x,i=this.cp.z-e.position.z;this.companionSide=r*n-i*t>=0?1:-1}updateTravel(e){let t=this.currentBeat;if(!t){this.phase=`idle`;return}let n=this.travelStyle(t),r=this.approachPoint(t,this.v1),i=this.ctx.player.position,a=bC(r.x-this.cp.x,r.z-this.cp.z),o=a<bC(r.x-i.x,r.z-i.z)-1,s=t.kind===`companion`;if(this.liftDelay>0){this.liftDelay-=e,this.fly(this.cp.x,this.cp.z),this.cmdSpeed=0,this.cmdHeight=Math.max(1.2,gC[this.baseState].height*.6),this.mod.flutter=1.5;return}if(this.interludeTime>0){this.interludeTime-=e;let i=this.companionPoint(this.v2,t.position);this.fly(i.x,i.z),this.cmdSpeed=Math.max(2.4,this.playerSpeed*1.15+1.2),this.cmdSlow=1.6,(this.interludeTime<=0||this.stillTime>2||a<14)&&(this.interludeTime=0,this.setBase(vC[n===`rush`?`lead`:n]),this.ctx.wind.triggerGust(.2,1.6,Math.atan2(r.x-this.cp.x,r.z-this.cp.z)),this.liftKick=.8);return}if(a<(t.kind===`caught`?.9:s?2.6:1.3)&&Math.abs(this.cp.y-r.y)<1.5){this.arrive(t);return}if(this.playerActive&&!s&&o){let e=this.baseState===`RUSHING`,t=Math.min(this.pair(xC.pauseGap),xC.maxLead),n=e?this.gap>xC.rushMaxLead&&a>10:a>7&&this.gap>t;if(!e&&!n&&this.hopLeft<=0&&a>9&&(this.gap>this.pair(xC.resumeRadius)+2||this.rng()<this.pair(xC.lookBackChance)?n=!0:this.hopLeft=this.hopLength()),n){e&&(this.rushSpent=!0),this.beginPause(!1);return}}let c=gC[this.baseState];this.fly(r.x,r.z);let l=c.speed*W(.92,1.08,this.temperament),u=this.pair(xC.comfortGap),d=this.pair(xC.pauseGap);this.baseState===`LEADING`?o?this.gap<xC.closeGap?l=Math.max(l,this.playerSpeed*1.22+.4):l*=W(1,.6,G(u,d,this.gap)):l=Math.max(l*1.35,this.playerSpeed*1.35+1):this.baseState===`DRIFTING`&&(!o||this.gap<4?l=Math.max(l,Math.min(this.playerSpeed*1.05,c0.walk*1.25)):l*=W(1,.7,G(u,d,this.gap))),l*=1+.3*this.gust,this.baseState!==`RUSHING`&&(this.hesitateIn-=e,this.hesitateIn<=0&&(this.hesitateIn=W(3,8,this.rng()),this.rng()>this.temperament*.9+.15&&(this.hesitateTime=W(.5,1.1,this.rng()))),this.hesitateTime>0&&(this.hesitateTime-=e,l*=.3),this.dipIn-=e,this.dipIn<=0&&a>9&&(this.dipIn=W(4,8.5,this.rng()),this.dipTime=1.4),this.loopIn-=e,this.loopIn<=0&&(this.loopIn=W(4,8.5,this.rng()),this.baseState===`LEADING`&&a>13&&o&&(this.loopTime=1.9))),this.cmdSpeed=l,this.cmdWeave=c.weave*W(1.25,.8,this.temperament),this.cmdRise=this.baseState===`RUSHING`?4:2.2;let f=c.height*W(.82,1.12,this.temperament);this.dipTime>0&&(this.dipTime-=e,f-=(f-.95)*Math.sin(Math.PI*U(1-this.dipTime/1.4))),f+=this.overfly;let p=G(1.5,7.5,a);this.cmdAbs=!0,this.cmdY=W(r.y+.25,this.ground+f,p),this.cmdBob=c.bob*p,this.cmdVis=xC.hiddenLift*.5*p,this.cmdSlow=this.baseState===`RUSHING`?4:2.5,this.hopLeft-=bC(this.cv.x,this.cv.z)*e,this.stuckTimer+=e,this.stuckTimer>=1&&(this.stuckTimer=0,a>this.progressRef-.35&&l>1?this.stuckTime+=1:this.stuckTime=Math.max(0,this.stuckTime-1),this.progressRef=a),this.overfly=f0(this.overfly,G(2,5,this.stuckTime)*14,1.5,e),this.baseState===`LEADING`&&!this.interludeUsed&&this.legLength>28&&this.phaseTime>5&&(this.chanceTimer-=e,this.chanceTimer<=0&&(this.chanceTimer=1,this.gap<8&&o&&this.playerSpeed>2&&a>18&&this.rng()<xC.interludeChance&&(this.interludeUsed=!0,this.interludeTime=W(6,10,this.rng()),this.pickCompanionSide(),this.setBase(`COMPANION`))))}beginPause(e){this.phase=`pause`,this.phaseTime=0,this.setBase(`WAITING`),this.free=!1,this.settled=!1,this.anchor.copy(this.cp),this.anchorTop=NaN,this.restAfter=this.between(xC.restAfter),this.pauseMin=W(1.2,2.6,this.rng()),this.tease=!e&&this.rng()<this.pair(xC.teaseChance),this.resumeRadius=this.pair(xC.resumeRadius)+W(-.8,.8,this.rng()),this.stillDelay=this.between(xC.stillDelay),this.visitRoll=this.rng()<xC.visitChance,this.lostDelay=this.between(xC.lostDelay),e&&this.findLandmark()}findLandmark(){let e=this.ctx.collision.colliders,t=this.ctx.player.position,n=81;for(let r=0;r<e.length;r++){let i=e[r];if(i.top===void 0)continue;let a=i.x-this.cp.x,o=i.z-this.cp.z,s=a*a+o*o;if(s>=n)continue;let c=i.top-this.ctx.terrain.heightAt(i.x,i.z);if(c<.4||c>4.5)continue;let l=bC(i.x-t.x,i.z-t.z);l<5||l>17||(n=s,this.anchor.set(i.x,i.top,i.z),this.anchorTop=i.top)}}updatePause(e){let t=this.currentBeat,n=this.ctx.player.position,r=this.time;if(this.settled)this.free=!0,this.hiddenTime>xC.hiddenGrace+2&&(this.settled=!1,this.free=!1,this.setBase(`WAITING`),this.restAfter=this.phaseTime+this.between(xC.restAfter),this.ctx.wind.triggerGust(.25,1.8),this.liftKick=.8);else{let e=n.x-this.anchor.x,t=n.z-this.anchor.z,i=bC(e,t)||1,a=.9+this.visLift*5;this.fly(this.anchor.x+e/i*a+Math.sin(r*.5+this.weavePhase)*.6,this.anchor.z+t/i*a+Math.sin(r*.83+this.weavePhase)*.45),this.cmdFace=this.headingToPlayer(),this.cmdSlow=1.2,this.cmdVis=xC.hiddenLift,Number.isNaN(this.anchorTop)||(this.cmdAbs=!0,this.cmdY=this.anchorTop+.8),this.phaseTime>this.restAfter&&this.hiddenTime<.5&&Number.isNaN(this.anchorTop)&&(this.settled=!0,this.free=!0,this.setBase(`RESTING`))}if(!this.playerActive)return;let i=!1;if(t){let e=this.approachPoint(t,this.v1),r=bC(e.x-this.cp.x,e.z-this.cp.z);i=bC(e.x-n.x,e.z-n.z)<r-1.5}(this.gap<this.resumeRadius||i)&&this.phaseTime>this.pauseMin?this.resumeTravel(this.tease&&!i):this.visitRoll&&this.visitCooldown<=0&&this.phaseTime>4&&this.stillTime>this.stillDelay&&this.gap>xC.visitRange[0]&&this.gap<xC.visitRange[1]?this.beginVisit():this.lostTime>this.lostDelay&&this.returnCooldown<=0&&this.beginNotice()}resumeTravel(e){let t=this.currentBeat,n=this.settled,r;t&&(r=Math.atan2(t.position.x-this.cp.x,t.position.z-this.cp.z));let i=G(2,6,this.phaseTime);this.ctx.wind.triggerGust(W(.14,W(.25,.4,this.temperament),i),1.8,r),this.beginTravel(!0),this.liftDelay=n?.75:.35,e&&(this.hopLeft=W(4,7,this.rng()))}beginNotice(){this.phase=`notice`,this.phaseTime=0,this.sim.unpinAll(),this.free=!1,this.settled=!1,this.returnOrigin.copy(this.cp),this.noticeY=Math.max(this.cp.y,this.ground+1.2)+2.2,this.setBase(`REACTING`)}updateNotice(){this.fly(this.returnOrigin.x,this.returnOrigin.z),this.cmdAbs=!0,this.cmdY=this.noticeY,this.cmdFace=this.headingToPlayer(),this.cmdSlow=1,this.mod.flutter=1.7,this.phaseTime>1.5&&(this.ctx.wind.triggerGust(.5,3,this.headingToPlayer()),this.phase=`return`,this.phaseTime=0,this.setBase(`RETURNING`))}updateReturn(){let e=this.ctx.player.position,t=this.returnOrigin.x-e.x,n=this.returnOrigin.z-e.z,r=bC(t,n)||1;t/=r,n/=r;let i=Math.min(xC.returnStandOff,r*.6),a=e.x+t*i,o=e.z+n*i;this.fly(a,o),this.cmdSpeed=Math.max(this.cmdSpeed,this.playerSpeed+2.8),this.cmdVis=xC.hiddenLift*.7,(bC(a-this.cp.x,o-this.cp.z)<2.2||this.gap<i*.85||this.phaseTime>40)&&(this.returnCooldown=xC.returnCooldown,this.lostTime=0,this.beginPause(!0))}beginVisit(){this.phase=`visit`,this.phaseTime=0,this.sim.unpinAll(),this.free=!1,this.settled=!1,this.visitCooldown=xC.visitCooldown,this.pickCompanionSide(),this.setBase(`COMPANION`),this.ctx.wind.triggerGust(.2,1.6,this.headingToPlayer()),this.liftKick=.7}updateVisit(e){let t=this.ctx.player.position,n=this.cp.x-t.x,r=this.cp.z-t.z,i=bC(n,r)||1;n/=i,r/=i;let a=.16*this.companionSide*e,o=Math.cos(a),s=Math.sin(a),c=n*o+r*s,l=r*o-n*s;this.fly(t.x+c*3.1,t.z+l*3.1),this.cmdSpeed=i>6?2.8:1.4,this.cmdHeight=1.7,this.cmdFace=this.headingToPlayer(),this.cmdSlow=2,this.cmdVis=xC.hiddenLift*.5,(this.movingTime>.7&&this.playerSpeed>1||this.phaseTime>26)&&this.beginTravel(!0)}holdState(){return this.holdAnchor instanceof R?`REVEALING`:`COMPANION`}readHoldAnchor(){let e=this.holdAnchor;e&&(e instanceof R?this.holdPoint.copy(e):e.getWorldPosition(this.holdPoint))}updateHeld(e){this.readHoldAnchor();let t=this.holdPoint;if(!this.holdAttached){this.free=!1;let e=bC(t.x-this.cp.x,t.z-this.cp.z);e>4&&this.setBase(`RETURNING`);let n=gC[this.baseState];this.fly(t.x,t.z),this.cmdSpeed=Math.max(gC.RETURNING.speed*Math.min(1,.35+e/8),this.playerSpeed+2.5);let r=G(1.5,7,e);this.cmdAbs=!0,this.cmdY=W(t.y+.12,this.ground+n.height,r),this.cmdBob=n.bob*r,this.cmdWeave=n.weave*r,this.cmdSlow=1.2,this.cmdRise=3,this.cmdVis=xC.hiddenLift*.5*r,this.cp.distanceTo(t)<.9&&(this.holdAttached=!0,this.holdBlend=0,this.sim.particle(EC,this.pinFrom),this.holdLast.copy(t),this.setBase(this.holdState()),this.free=!0);return}this.free=!0,this.holdLast.distanceToSquared(t)>16&&(this.sim.reset(t,this.heading+Math.PI),this.holdBlend=1),this.holdLast.copy(t),this.holdBlend+=e;let n=_0(U(this.holdBlend/.35)),r=this.v2.copy(this.pinFrom).lerp(t,n);this.sim.pin(0,EC,r,!0),this.sim.pin(1,ew,r,!1,70),this.sim.pin(2,tw,r,!1,70),this.baseState===`COMPANION`&&(this.mod.gravity=2.5,this.mod.wind=1.3)}releaseHold(){this.holdAttached&&this.sim.head(this.cp),this.sim.unpinAll(),this.free=!1,this.holdAttached=!1,this.cv.set(this.windHere.x*.25,0,this.windHere.z*.25),this.ctx.wind.triggerGust(.3,2),this.holdFromDone?(this.phase=`done`,this.phaseTime=0,this.liftKick=1):this.currentBeat?this.beginTravel(!0):(this.phase=`idle`,this.idleAnchor.copy(this.cp))}arrive(e){this.phase=`beat`,this.phaseTime=0,this.arrivedEmitted||(this.arrivedEmitted=!0,this.beatTime=0,this.ctx.events.emit(`cloth:beat-arrived`,{beat:e,index:this.beatIndex})),this.enterKind(e,!1)}enterKind(e,t){switch(this.setBase(_C[e.kind]),this.lostDelay=this.between(xC.lostDelay),this.stillDelay=this.between(xC.stillDelay),this.visitRoll=this.rng()<xC.visitChance,e.kind){case`caught`:this.sim.particle(SC,this.pinFrom),this.catchTime=+!!t,t&&(this.pinFrom.copy(e.position),this.pinSnag(e.position)),this.struggleIn=W(.8,2,this.rng()),this.tugTime=0,this.beaconIn=W(7,12,this.rng()),this.free=!0;break;case`rest`:case`wait`:t?(this.perchMode=`sit`,this.perchTimer=0,this.nextLift=W(5,9,this.rng()),this.sim.pin(0,TC,this.perchPoint(e,this.v2),!1,9),this.free=!0):(this.perchMode=`land`,this.perchTimer=0,this.free=!1);break;case`circle`:case`escape`:{let t=e.position,n=(this.cp.x-t.x)*this.cv.z-(this.cp.z-t.z)*this.cv.x;this.orbitDir=Math.abs(n)>.05?n>0?-1:1:this.rng()<.5?-1:1,this.free=!1;break}case`investigate`:this.investAngle=Math.atan2(this.cp.x-e.position.x,this.cp.z-e.position.z),this.investTimer=W(1.5,3,this.rng()),this.nosing=!1,this.free=!1;break;case`hide`:this.peekIn=W(4,8,this.rng()),this.peekTime=0,this.free=!1;break;case`companion`:this.pickCompanionSide(),this.free=!1;break;case`reveal`:this.free=!1}}perchPoint(e,t){return t.copy(e.position).setY(e.position.y+.1)}updateBeat(e,t){let n=this.currentBeat;if(!n){this.phase=`idle`;return}if(this.beatTime+=e,this.performKind(n,e,t),t){this.mod.flutter*=1.5,this.mod.wind*=1.25;return}if(!this.playerActive)return;let r=this.ctx.player.position,i=n.position,a=this.sim.centroid,o=bC(r.x-i.x,r.z-i.z),s=bC(r.x-a.x,r.z-a.z),c=n.releaseRadius??6,l=n.kind===`companion`?o<c:Math.min(o,s)<c,u=!n.requiresFlag||this.ctx.story.getFlag(n.requiresFlag);l&&u&&this.beatTime>=(n.hold??1.5)?this.startRelease(n):(n.kind===`rest`||n.kind===`wait`||n.kind===`investigate`||n.kind===`circle`||n.kind===`reveal`)&&(n.kind===`wait`&&this.visitRoll&&this.visitCooldown<=0&&this.stillTime>this.stillDelay&&this.gap>Math.max(xC.visitRange[0],c+3)&&this.gap<xC.visitRange[1]?this.beginVisit():this.lostTime>this.lostDelay&&this.returnCooldown<=0&&this.beginNotice())}performKind(e,t,n){switch(e.kind){case`caught`:this.performCaught(e,t,n);break;case`rest`:this.performPerch(e,t,!1,n);break;case`wait`:this.performPerch(e,t,!0,n);break;case`circle`:this.performCircle(e);break;case`investigate`:this.performInvestigate(e,t);break;case`reveal`:this.performReveal(e);break;case`hide`:this.performHide(e,t);break;case`escape`:this.performEscape(e);break;case`companion`:this.performCompanion(e.position)}}pinSnag(e){this.sim.pin(0,SC,e,!0),this.sim.pin(1,CC,e,!1,70),this.sim.pin(2,wC,e,!1,70)}performCaught(e,t,n){this.free=!0,this.catchTime+=t;let r=_0(U(this.catchTime/.4)),i=this.v2.copy(this.pinFrom).lerp(e.position,r);this.pinSnag(i);let a=(this.gap<(e.releaseRadius??6)+8?.5:0)+this.gust*1.2+(n?1.2:0);if(this.struggleIn-=t*(1+a),this.struggleIn<=0&&(this.struggleIn=W(1.2,3.2,this.rng()),this.tugDuration=W(.35,.7,this.rng()),this.tugTime=this.tugDuration,this.tugAngle=this.rng()*V),this.tugTime>0){this.tugTime-=t;let e=Math.sin(Math.PI*U(1-this.tugTime/this.tugDuration)),n=Math.min(9,.6+4.5*a+9*this.ctx.wind.strength)*e;this.burst.set(Math.sin(this.tugAngle)*n,.55*n,Math.cos(this.tugAngle)*n)}this.mod.flutter=1+.35*a,!n&&this.playerActive&&this.gap>30&&(this.beaconIn-=t,this.beaconIn<=0&&(this.beaconIn=W(8,13,this.rng()),this.ctx.wind.triggerGust(.3,2.2)))}performPerch(e,t,n,r){let i=this.perchPoint(e,this.v2),a=_C[e.kind];if(this.perchTimer+=t,this.perchMode===`land`){this.free=!1,this.fly(i.x,i.z),this.cmdAbs=!0,this.cmdY=i.y+.15,this.cmdSpeed=1.6,this.cmdSlow=1.4,this.cmdWeave=0,this.cmdBob=0,(this.cp.distanceTo(i)<.5||this.perchTimer>4)&&(this.perchMode=`sit`,this.perchTimer=0,this.nextLift=W(5,9,this.rng()),this.sim.pin(0,TC,i,!1,9),this.free=!0,this.setBase(a));return}if(this.perchMode===`sit`){this.free=!0,this.sim.pin(0,TC,i,!1,9),n&&(this.mod.gravity=2.5);let t=e.releaseRadius??6,a=this.hiddenTime>xC.hiddenGrace+1.5&&this.gap>t,o=n&&this.playerActive&&this.gap>t+3&&this.perchTimer>this.nextLift;(r||a||o)&&(this.perchMode=`lift`,this.perchTimer=0,this.liftTimer=a?3.5:W(1.8,2.8,this.rng()),this.sim.unpin(0),this.free=!1,this.setBase(`WAITING`),!r&&o&&this.ctx.wind.triggerGust(.15,1.5));return}this.free=!1;let o=this.ctx.player.position,s=o.x-i.x,c=o.z-i.z,l=bC(s,c)||1;this.fly(i.x+s/l*.9,i.z+c/l*.9),this.cmdAbs=!0,this.cmdY=i.y+(r?.7:1.25),this.cmdVis=xC.hiddenLift,this.cmdSpeed=1.4,this.cmdSlow=1,this.cmdFace=this.headingToPlayer(),r||(this.hiddenTime<.5&&(this.liftTimer-=t),this.liftTimer<=0&&(this.perchMode=`land`,this.perchTimer=0))}performCircle(e){let t=e.position,n=(e.circleRadius??2.5)*(1+.12*Math.sin(this.time*.5)),r=gC.CIRCLING,i=r.speed*(.85+.25*Math.sin(this.time*.23+this.weavePhase)),a=Math.atan2(this.cp.x-t.x,this.cp.z-t.z)+this.orbitDir*H(i/Math.max(n,.5)*.9,.3,.95);this.fly(t.x+Math.sin(a)*n,t.z+Math.cos(a)*n),this.cmdSpeed=i,this.cmdSlow=.05,this.cmdAbs=!0,this.cmdY=Math.max(t.y,this.ground+1.2)+Math.sin(this.time*.6)*r.bob,this.cmdBob=0,this.cmdWeave=0}performInvestigate(e,t){let n=e.position,r=e.circleRadius??2.5;this.investTimer-=t,this.investTimer<=0&&(this.nosing=!this.nosing,this.investTimer=this.nosing?W(1.6,2.8,this.rng()):W(2.2,4,this.rng()),this.nosing||(this.investAngle+=W(1.3,2.5,this.rng())*(this.rng()<.5?-1:1)));let i=this.nosing?Math.min(.8,r*.4):r;this.fly(n.x+Math.sin(this.investAngle)*i,n.z+Math.cos(this.investAngle)*i),this.cmdAbs=!0,this.cmdY=Math.max(n.y+(this.nosing?.15:.6),this.ground+.6),this.cmdFace=Math.atan2(n.x-this.cp.x,n.z-this.cp.z),this.cmdSlow=1.2,this.nosing&&(this.mod.flutter=.6)}performReveal(e){let t=e.position;this.fly(t.x,t.z),this.cmdAbs=!0,this.cmdY=t.y+.25*Math.sin(this.time*.4),this.cmdFace=this.headingToPlayer(),this.cmdSlow=3,this.cmdWeave=0}performHide(e,t){let n=e.position;this.fly(n.x,n.z),this.peekIn-=t,this.peekIn<=0&&(this.peekIn=W(5,9,this.rng()),this.peekTime=1.4);let r=0;this.peekTime>0&&(this.peekTime-=t,r=Math.sin(Math.PI*U(1-this.peekTime/1.4))*1.5,this.mod.curl=-.6,this.mod.spread=2.4),this.cmdAbs=!0,this.cmdY=Math.max(n.y,this.ground+.4)+r,this.cmdSlow=1.5,this.cmdRise=3.5}performEscape(e){let t=e.position,n=Math.min(gC.ESCAPING.height,this.beatTime*2.4),r=2+Math.min(2.5,this.beatTime*.3),i=Math.atan2(this.cp.x-t.x,this.cp.z-t.z)+this.orbitDir*.8;this.fly(t.x+Math.sin(i)*r,t.z+Math.cos(i)*r),this.cmdSlow=.05,this.cmdAbs=!0,this.cmdY=Math.max(t.y,this.ground+1)+n,this.cmdRise=1.6}performCompanion(e){let t=this.companionPoint(this.v2,e);this.fly(t.x,t.z),this.cmdSpeed=Math.max(2.2,this.playerSpeed*1.2+1),this.cmdSlow=1.6,this.cmdHeight=1.9,this.cmdVis=xC.hiddenLift*.5,this.playerSpeed<.3&&(this.cmdFace=this.headingToPlayer())}startRelease(e){let t=this.beatIndex+1<this.beats.length?this.beats[this.beatIndex+1]:null,n=t?this.travelStyle(t):`lead`,r=this.pair(xC.releaseGust[n]),i=t?Math.atan2(t.position.x-this.cp.x,t.position.z-this.cp.z):void 0;this.ctx.wind.triggerGust(r,n===`rush`?3.4:2.2,i),this.releaseDelay=n===`rush`?1.15:e.kind===`caught`?.9:.7,this.phase=`releasing`,this.phaseTime=0}finishRelease(){let e=this.currentBeat;if(!e)return;let t=this.beatIndex;this.ctx.events.emit(`cloth:beat-released`,{beat:e,index:t}),this.free&&this.sim.head(this.cp),this.sim.unpinAll(),this.free=!1,this.cv.set(this.windHere.x*.25,0,this.windHere.z*.25),t+1>=this.beats.length?(this.phase=`done`,this.phaseTime=0,this.ctx.events.emit(`cloth:route-complete`,{}),this.pickCompanionSide()):(this.beatIndex=t+1,this.arrivedEmitted=!1,this.beatTime=0,this.rushSpent=!1,this.interludeUsed=!1,this.beginTravel(!0))}updateDone(e){let t=this.currentBeat;t&&(t.kind===`reveal`||t.kind===`circle`||t.kind===`investigate`||t.kind===`hide`||t.kind===`escape`)?(this.setBase(_C[t.kind]),this.performKind(t,e,!1)):(this.setBase(`COMPANION`),this.performCompanion(null))}updateReaction(e){let t=this.reaction;if(!t)return;this.reactTime+=e;let n=this.reactTime/rw[t];if(n>=1)this.reaction=null,this.publish();else switch(t){case`startle`:{let e=this.cp.x-this.reactTarget.x,t=this.cp.z-this.reactTarget.z,r=bC(e,t)||1;e/=r,t/=r;let i=Math.sin(Math.PI*Math.min(1,n*1.1)),a=Math.max(0,1-n*3.5);this.cmdX+=e*2.4*i,this.cmdZ+=t*2.4*i,this.cmdAbs||(this.cmdAbs=!0,this.cmdY=this.ground+this.cmdHeight),this.cmdY+=1.9*i,this.cmdSpeed=Math.max(this.cmdSpeed,6.5),this.cmdAccel=6,this.cmdRise=6,this.cmdSlow=.6,this.mod.flutter*=2.1,this.burst.x+=e*7*a,this.burst.y+=5*a,this.burst.z+=t*7*a;break}case`still`:{let e=G(0,.12,n)*(1-G(.85,1,n));this.cmdX=W(this.cmdX,this.reactOrigin.x,e),this.cmdZ=W(this.cmdZ,this.reactOrigin.z,e),this.cmdAbs||(this.cmdAbs=!0,this.cmdY=this.ground+this.cmdHeight),this.cmdY=W(this.cmdY,this.reactOrigin.y,e),this.cmdSpeed*=1-e*.9,this.cmdWeave*=1-e,this.cmdBob*=1-e,this.cmdVis=0,this.mod.flutter*=1-e*.97,this.mod.wind*=1-e*.95,this.mod.trail*=1-e,this.mod.drag+=2.6*e,this.mod.gravity+=2*e,this.burst.multiplyScalar(1-e);break}case`joy`:{let e=n*V*2*this.reactSide,t=1.25*Math.sin(Math.PI*n);this.cmdX=this.reactOrigin.x+Math.sin(e)*t,this.cmdZ=this.reactOrigin.z+Math.cos(e)*t,this.cmdAbs=!0,this.cmdY=Math.max(this.reactOrigin.y,this.ground+1.2)+2*Math.sin(Math.PI*Math.min(1,n*1.05)),this.cmdSpeed=8,this.cmdAccel=7,this.cmdRise=5,this.cmdSlow=.4,this.cmdWeave=0,this.mod.flutter*=1.6,this.burst.y+=3*Math.sin(Math.PI*n);break}case`attend`:{let e=this.reactTarget.x-this.reactOrigin.x,t=this.reactTarget.z-this.reactOrigin.z,r=bC(e,t)||1;e/=r,t/=r;let i=Math.min(1.2,r*.4)*G(0,.25,n);this.cmdX=this.reactOrigin.x+e*i,this.cmdZ=this.reactOrigin.z+t*i,this.cmdAbs||(this.cmdAbs=!0,this.cmdY=this.ground+this.cmdHeight),this.cmdY=W(this.cmdY,Math.max(this.reactOrigin.y,this.ground+1.1),.8),this.cmdSpeed=2,this.cmdSlow=1.2,this.cmdWeave=0,this.cmdBob*=.3,this.cmdFace=Math.atan2(this.reactTarget.x-this.cp.x,this.reactTarget.z-this.cp.z),this.mod.flutter*=.45,this.mod.wind*=.6,this.mod.spread*=1.2,this.burst.x-=e*2.2,this.burst.z-=t*2.2}}}moveCarrier(e){let t=this.cp,n=this.cv,r=this.time,i=gC[this.baseState];if(this.free)this.sim.head(t),n.multiplyScalar(Math.exp(-6*e)),this.turnRate=0;else{let i=this.cmdX-t.x,a=this.cmdZ-t.z,o=bC(i,a),s=Math.atan2(i,a);if(this.cmdWeave>0){let e=Math.sin(r*.62+this.weavePhase)*.7+Math.sin(r*1.17+this.weavePhase*2.3)*.3;s+=this.cmdWeave*e*G(2.5,11,o)}let c=this.cmdSpeed*Math.min(1,o/Math.max(.01,this.cmdSlow)),l=0;if(this.loopTime>0){this.loopTime-=e;let t=U(1-this.loopTime/1.9);s+=V*v0(t),c=Math.max(c,3.6),l=Math.sin(Math.PI*t)*1.3}let u=1-Math.exp(-this.cmdAccel*e);n.x+=(Math.sin(s)*c-n.x)*u,n.z+=(Math.cos(s)*c-n.z)*u,t.x+=n.x*e,t.z+=n.z*e;let d=this.avoidObstacles();this.ground=this.ctx.terrain.heightAt(t.x,t.z);let f=this.cmdAbs?this.cmdY:this.ground+this.cmdHeight;this.cmdBob>0&&(f+=this.cmdBob*(Math.sin(r*.9+this.weavePhase)*.6+Math.sin(r*.37+1.3)*.4)),f+=l+this.liftKick+this.visLift*this.cmdVis,f=Math.max(f,this.ground+.4,d);let p=t.y;t.y=f0(t.y,f,this.cmdRise,e),t.y<this.ground+.3&&(t.y=this.ground+.3),n.y=(t.y-p)/e;let m=bC(n.x,n.z),h=this.heading;m>.6?this.heading=m0(this.heading,Math.atan2(n.x,n.z),6,e):Number.isNaN(this.cmdFace)||(this.heading=m0(this.heading,this.cmdFace,2.5,e));let g=m>.6?p0(h,this.heading)/e:0;this.turnRate=f0(this.turnRate,g,4,e)}if(i.spin>0&&!this.free)this.tumble+=e*i.spin;else{let t=Math.round(this.tumble/Math.PI)*Math.PI;this.tumble=f0(this.tumble,t,2,e)}let a=Math.sin(r*.7+this.weavePhase)*.6+Math.sin(r*1.9+.4)*.4,o=this.tumble+i.roll*a+H(-this.turnRate*.35,-.7,.7),s=Math.cos(this.heading),c=-Math.sin(this.heading),l=Math.cos(o),u=this.sim.carrier;u.position.copy(t),u.right.set(s*l,Math.sin(o),c*l)}avoidObstacles(){let e=this.ctx.collision.colliders,t=this.cp,n=this.cv,r=.8,i=-1/0;for(let a=0;a<e.length;a++){let o=e[a],s=t.x-o.x,c=t.z-o.z;if(o.kind===`circle`){let e=(o.radius??.5)+r,a=s*s+c*c;if(a>=e*e)continue;let l=this.cmdX-o.x,u=this.cmdZ-o.z;if(l*l+u*u<e*e)continue;let d=o.top??this.ctx.terrain.heightAt(o.x,o.z)+3;if(t.y>d+.5)continue;if(d-t.y<2.5){i=Math.max(i,d+.9);continue}let f=Math.sqrt(a)||.001,p=s/f,m=c/f;t.x=o.x+p*e,t.z=o.z+m*e;let h=n.x*p+n.z*m;h<0&&(n.x-=p*h,n.z-=m*h)}else{let e=(o.halfX??.5)+r,a=(o.halfZ??.5)+r,l=o.rotation??0,u=Math.cos(l),d=Math.sin(l),f=s*u-c*d,p=s*d+c*u;if(Math.abs(f)>=e||Math.abs(p)>=a)continue;let m=this.cmdX-o.x,h=this.cmdZ-o.z;if(Math.abs(m*u-h*d)<e&&Math.abs(m*d+h*u)<a)continue;let g=o.top??this.ctx.terrain.heightAt(o.x,o.z)+3;if(t.y>g+.5)continue;if(g-t.y<2.5){i=Math.max(i,g+.9);continue}let _=f,v=p,y=0,b=0;if(e-Math.abs(f)<a-Math.abs(p)){let t=f<0?-1:1;_=t*e,y=t*u,b=-t*d}else{let e=p<0?-1:1;v=e*a,y=e*d,b=e*u}t.x=o.x+_*u+v*d,t.z=o.z-_*d+v*u;let x=n.x*y+n.z*b;x<0&&(n.x-=y*x,n.z-=b*x)}}return i}applyCharacter(e,t){let n=gC[this.baseState],r=this.mod,i=this.sim.params,a=this.sim.carrier,o=t?1:1-Math.exp(-3.5*e),s=this.time;i.gravity+=(n.gravity+r.gravity-i.gravity)*o,i.loft+=(n.loft-i.loft)*o,i.windScale+=(n.windScale*r.wind-i.windScale)*o,i.drag+=(n.drag+r.drag-i.drag)*o,i.flutter+=(U(n.flutter*r.flutter*(.8+.5*this.gust))-i.flutter)*o,i.stiffness+=(U(n.stiffness+r.stiffness)-i.stiffness)*o;let c=this.baseState===`DRIFTING`?n.curl*Math.sin(s*.8+this.weavePhase)*1.6:n.curl;i.curl+=(H(c+r.curl,-1,1)-i.curl)*o;let l=.84+.16*Math.sin(s*1.1+this.weavePhase);a.spread+=(U(n.spread*r.spread*l)-a.spread)*o;let u=this.free?0:n.hold*r.hold,d=t?1:1-Math.exp(-(u>a.strength?2.4:9)*e);a.strength+=(u-a.strength)*d;let f=n.trail*r.trail;this.sim.apparentWind.set(this.burst.x-this.cv.x*f,this.burst.y-this.cv.y*f*.5,this.burst.z-this.cv.z*f)}snapCharacter(){this.resetCommand(),this.applyCharacter(0,!0),this.sim.carrier.position.copy(this.cp)}},aw=class{object=new _i;position=new R;simulation;behaviour;ctx;machine;sunDir=new R;sunTarget=new R;world={wind:null,terrain:null,colliders:[]};placed=!1;constructor(e){this.ctx=e,this.simulation=new hC,this.machine=new yC(e.events,()=>this.behaviour.currentBeat),this.behaviour=new iw(e,this.simulation,this.machine),this.object.name=`cloth-guide`,this.object.add(this.simulation.mesh),this.object.visible=!1,e.scene.add(this.object)}get state(){return this.machine.state}get beatIndex(){return this.behaviour.beatIndex}get currentBeat(){return this.behaviour.currentBeat}get energy(){return this.simulation.energy}get temperament(){return this.behaviour.temperament}set temperament(e){this.behaviour.temperament=U(e)}setRoute(e,t=0){this.behaviour.setRoute(e,t),this.syncTransform(),this.placed=!0,this.object.visible=!0}react(e,t){this.behaviour.react(e,t)}placeAt(e){this.behaviour.placeAt(e),this.syncTransform(),this.placed=!0,this.object.visible=!0}holdAt(e){e&&!this.placed&&(e instanceof R?this.sunTarget.copy(e):e.getWorldPosition(this.sunTarget),this.placeAt(this.sunTarget)),this.behaviour.holdAt(e)}update(e,t){if(!this.placed||e<=0)return;this.behaviour.update(e,t);let n=this.world;n.wind=this.ctx.wind,n.terrain=this.ctx.terrain,n.colliders=this.ctx.collision.colliders,this.simulation.step(e,n),this.syncTransform(),this.updateSun()}syncTransform(){this.position.copy(this.simulation.centroid),this.object.position.copy(this.position)}updateSun(){let e=this.ctx.atmosphere.sun,t=this.ctx.camera.camera;e.getWorldPosition(this.sunDir),e.target.getWorldPosition(this.sunTarget),this.sunDir.sub(this.sunTarget),this.sunDir.lengthSq()<1e-8&&this.sunDir.set(.3,1,.2),this.sunDir.normalize().transformDirection(t.matrixWorldInverse),this.simulation.setSun(this.sunDir,e.color,e.intensity)}dispose(){this.ctx.scene.remove(this.object),this.simulation.dispose()}},ow={maxParticles:3600,streakShare:.42,volume:new R(64,13,64),opacity:.55,streakSpeed:1.35},sw=`
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform vec3 uCenter;
uniform vec3 uVolume;
uniform vec3 uOffset;
uniform vec3 uGround;      // slope x, slope z, height at the centre
uniform float uPixelScale; // half the drawing-buffer height
uniform float uFogDensity;
uniform float uStreakSpeed;

attribute vec4 aSeed;      // xyz: position in the volume, w: random
attribute vec2 aKind;      // x: 0 mote / 1 streak, y: size

varying float vAlpha;
varying vec2 vAxis;        // screen-space wind direction for streaks
varying float vStretch;
varying float vKind;

void main() {
	float streak = aKind.x;
	float rnd = aSeed.w;

	// advection: every particle rides the integrated wind, at its own pace
	// (quantised to 1/64 so the CPU can wrap the offset by a multiple of the volume without a pop)
	float pace = mix( 0.75 + 0.5 * rnd, uStreakSpeed * ( 0.8 + 0.5 * rnd ), streak );
	pace = floor( pace * 64.0 + 0.5 ) / 64.0;
	vec3 p = aSeed.xyz * uVolume + uOffset * pace;
	p.xz = mod( p.xz - uCenter.xz + 0.5 * uVolume.xz, uVolume.xz ) - 0.5 * uVolume.xz;

	// how much air is moving here and now
	float air = uWindStrength;

	// height: motes fill the volume (denser near the ground), streaks hug the sand
	float churn = floor( ( 0.5 + rnd ) * 64.0 ) / 64.0;
	float h01 = fract( aSeed.y + uOffset.y * 0.02 * churn );
	float hTri = abs( h01 * 2.0 - 1.0 );
	float moteHeight = pow( h01, 1.9 ) * uVolume.y - 1.0;
	float streakHeight = 0.06 + hTri * hTri * 0.75 + 0.25 * uGust * rnd;
	float groundY = uGround.z + uGround.x * p.x + uGround.y * p.z;
	float y = groundY + mix( moteHeight, streakHeight, streak );

	// wobble: lazy swirl for motes, tight shiver for streaks — scales with the wind so still air is still
	float t = uTime;
	vec3 wobble = vec3(
		sin( t * ( 0.6 + rnd ) + rnd * 40.0 + p.z * 0.21 ),
		sin( t * ( 0.45 + rnd * 0.7 ) + rnd * 17.0 ) * 0.6,
		cos( t * ( 0.5 + rnd * 0.8 ) + rnd * 29.0 + p.x * 0.19 ) );
	float wobbleAmp = mix( 0.05 + 1.0 * air, 0.02 + 0.16 * air, streak );
	vec3 world = vec3( p.x + uCenter.x, y, p.z + uCenter.z ) + wobble * wobbleAmp * vec3( 1.0, mix( 1.0, 0.25, streak ), 1.0 );

	vec4 mv = viewMatrix * vec4( world, 1.0 );
	gl_Position = projectionMatrix * mv;
	float depth = max( 0.1, - mv.z );

	// streaks stretch along the wind as it rises; motes stay round
	float stretch = mix( 1.0, 2.2 + 7.0 * clamp( air - 0.15, 0.0, 1.4 ) + 5.0 * uGust, streak );
	vStretch = stretch;
	float size = aKind.y * mix( 1.0, stretch, streak );
	gl_PointSize = clamp( size * uPixelScale * projectionMatrix[ 1 ][ 1 ] / depth, 1.0, 96.0 );

	// screen-space direction of the wind at this particle
	vec4 ahead = projectionMatrix * viewMatrix * vec4( world + vec3( uWindDir.x, 0.0, uWindDir.y ), 1.0 );
	vec2 axis = ahead.xy / max( ahead.w, 0.001 ) - gl_Position.xy / max( gl_Position.w, 0.001 );
	axis.x *= projectionMatrix[ 1 ][ 1 ] / projectionMatrix[ 0 ][ 0 ]; // aspect
	vAxis = length( axis ) > 1e-5 ? normalize( axis ) : vec2( 1.0, 0.0 );

	// visibility
	vec2 edge = 1.0 - abs( p.xz ) / ( 0.5 * uVolume.xz );
	float wrapFade = smoothstep( 0.0, 0.14, min( edge.x, edge.y ) );      // hides the wrap-around
	float nearFade = smoothstep( 1.5, 6.0, depth );
	float fog = exp( - uFogDensity * uFogDensity * depth * depth );       // dust dissolves into the haze
	// streaks wake up as the wind rises: each has its own threshold, so gusts visibly add more
	float wake = mix( 1.0, smoothstep( rnd * 0.75, rnd * 0.75 + 0.22, air + uGust * 0.5 ), streak );
	float moteLife = ( 0.35 + 0.65 * smoothstep( 0.0, 0.25, air ) + 0.3 * uGust ) * ( 1.0 - smoothstep( 0.86, 1.0, h01 ) );
	float twinkle = 0.7 + 0.3 * sin( t * ( 1.0 + rnd * 2.0 ) + rnd * 60.0 );
	vAlpha = wrapFade * nearFade * fog * mix( moteLife * twinkle, wake * ( 0.55 + 0.6 * uGust ), streak );
	// a point clamped to one pixel would otherwise sparkle
	vAlpha *= clamp( size * uPixelScale * projectionMatrix[ 1 ][ 1 ] / depth, 0.25, 1.0 );
	vKind = streak;
}
`,cw=`
uniform vec3 uColor;
uniform float uOpacity;

varying float vAlpha;
varying vec2 vAxis;
varying float vStretch;
varying float vKind;

void main() {
	vec2 c = gl_PointCoord * 2.0 - 1.0;
	c.y = - c.y;
	// rotate into the wind's screen direction, then squash across it
	float along = dot( c, vAxis );
	float across = dot( c, vec2( - vAxis.y, vAxis.x ) ) * vStretch;
	float d2 = along * along + across * across;
	float soft = exp( - d2 * 3.2 ) - 0.04;
	// streaks have a brighter head and a fading tail
	float tail = mix( 1.0, 0.55 + 0.45 * smoothstep( - 1.0, 0.6, along ), vKind );
	float alpha = clamp( soft, 0.0, 1.0 ) * tail * vAlpha * uOpacity;
	if ( alpha < 0.004 ) discard;
	gl_FragColor = vec4( uColor, alpha );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}
`,lw=class{points;ctx;capacity;offset=new R;center=new R;wind=new R;color=new z(0xd8cbb3);size=new L;ground=new R;groundTarget=new R;density=0;groundTimer=0;started=!1;constructor(e){this.ctx=e;let t=this.capacity=ow.maxParticles,n=y0(53335),r=new Float32Array(t*4),i=new Float32Array(t*2),a=new Float32Array(t*3);for(let e=0;e<t;e++){let t=n()<ow.streakShare;r[e*4]=n(),r[e*4+1]=n(),r[e*4+2]=n(),r[e*4+3]=n(),i[e*2]=+!!t,i[e*2+1]=t?.035+n()*.035:.03+n()*n()*.07}let o=new xo;o.setAttribute(`position`,new ao(a,3)),o.setAttribute(`aSeed`,new ao(r,4)),o.setAttribute(`aKind`,new ao(i,2)),o.boundingSphere=new po(new R,1e6),o.setDrawRange(0,0);let s=new xu({vertexShader:sw,fragmentShader:cw,uniforms:{uTime:{value:0},uWindDir:{value:new L(0,-1)},uWindStrength:{value:0},uGust:{value:0},uCenter:{value:this.center},uVolume:{value:ow.volume.clone()},uOffset:{value:this.offset},uGround:{value:this.ground},uPixelScale:{value:540},uFogDensity:{value:.01},uStreakSpeed:{value:ow.streakSpeed},uColor:{value:this.color},uOpacity:{value:ow.opacity}},transparent:!0,depthWrite:!1,depthTest:!0,blending:1});this.points=new hc(o,s),this.points.name=`wind-dust`,this.points.frustumCulled=!1,this.points.renderOrder=5,this.points.matrixAutoUpdate=!1,e.scene.add(this.points)}update(e,t){let n=this.ctx,r=this.points.material.uniforms,i=n.wind;this.started||(this.started=!0,r.uTime=i.uniforms.uTime,r.uWindDir=i.uniforms.uWindDir,r.uWindStrength=i.uniforms.uWindStrength,r.uGust=i.uniforms.uGust,this.points.material.uniformsNeedUpdate=!0,this.center.copy(n.player.position),this.groundTimer=0);let a=n.player.position;this.center.set(a.x,0,a.z),i.sample(a,this.wind),this.offset.x+=this.wind.x*e,this.offset.z+=this.wind.z*e,this.offset.y+=(.4+this.wind.length()*.25)*e;let o=ow.volume,s=o.x*64,c=o.z*64;if(Math.abs(this.offset.x)>s&&(this.offset.x-=Math.sign(this.offset.x)*s),Math.abs(this.offset.z)>c&&(this.offset.z-=Math.sign(this.offset.z)*c),this.offset.y>3200&&(this.offset.y-=3200),this.groundTimer-=e,this.groundTimer<=0){this.groundTimer=.12;let e=n.terrain,t=e.heightAt(a.x,a.z),r=(e.heightAt(a.x+7,a.z)-e.heightAt(a.x-7,a.z))/14,i=(e.heightAt(a.x,a.z+7)-e.heightAt(a.x,a.z-7))/14;this.groundTarget.set(H(r,-.6,.6),H(i,-.6,.6),t)}let l=1-Math.exp(-6*e);this.ground.x+=(this.groundTarget.x-this.ground.x)*l,this.ground.y+=(this.groundTarget.y-this.ground.y)*l,this.ground.z+=(this.groundTarget.z-this.ground.z)*(1-Math.exp(-10*e));let u=n.atmosphere.current;this.color.set(u.dustColor);let d=n.scene.fog;r.uFogDensity.value=d instanceof Ti?d.density:u.fogDensity;let f=U(u.dustAmount)*s0[n.settings.quality].particles;this.density=f0(this.density,f,1.5,e),this.points.geometry.setDrawRange(0,Math.floor(this.capacity*U(this.density))),this.points.visible=this.density>.002,n.renderer.getDrawingBufferSize(this.size),r.uPixelScale.value=this.size.y*.5}dispose(){this.ctx.scene.remove(this.points),this.points.geometry.dispose(),this.points.material.dispose()}},uw=4,dw=1e-5,fw=class{list=[];entries=[];get colliders(){return this.list}add(e){this.remove(e.id);let t=e.rotation??0,n=e.kind===`circle`?e.radius??0:Math.hypot(e.halfX??0,e.halfZ??0);this.list.push(e),this.entries.push({collider:e,bound:n,cos:Math.cos(t),sin:Math.sin(t)})}remove(e){for(let t=this.list.length-1;t>=0;t--)this.list[t].id===e&&(this.list.splice(t,1),this.entries.splice(t,1))}clear(){this.list.length=0,this.entries.length=0}resolve(e,t){let n=!1;for(let r=0;r<uw;r++){let r=!1;for(let n=0;n<this.entries.length;n++){let i=this.entries[n],a=i.collider;if(a.ghost)continue;let o=e.x-a.x,s=e.z-a.z,c=i.bound+t;if(!(o*o+s*s>=c*c)){if(a.kind===`circle`){let t=Math.sqrt(o*o+s*s),n=c-t;if(n<=dw)continue;t>dw?(e.x+=o/t*n,e.z+=s/t*n):e.x+=n,r=!0}else{let n=a.halfX??0,c=a.halfZ??0,l=o*i.cos-s*i.sin,u=o*i.sin+s*i.cos,d=l<-n?-n:l>n?n:l,f=u<-c?-c:u>c?c:u,p=0,m=0;if(d===l&&f===u){let e=n-Math.abs(l),r=c-Math.abs(u);e<r?p=(l>=0?1:-1)*(e+t):m=(u>=0?1:-1)*(r+t)}else{let e=l-d,n=u-f,r=Math.sqrt(e*e+n*n),i=t-r;if(i<=dw)continue;p=e/r*i,m=n/r*i}e.x+=p*i.cos+m*i.sin,e.z+=-p*i.sin+m*i.cos,r=!0}}}if(!r)break;n=!0}return n}blocked(e,t,n){for(let r=0;r<this.entries.length;r++){let i=this.entries[r],a=i.collider;if(a.ghost)continue;let o=e-a.x,s=t-a.z,c=i.bound+n;if(o*o+s*s>=c*c)continue;if(a.kind===`circle`)return!0;let l=a.halfX??0,u=a.halfZ??0,d=o*i.cos-s*i.sin,f=o*i.sin+s*i.cos,p=Math.max(Math.abs(d)-l,0),m=Math.max(Math.abs(f)-u,0);if(p*p+m*m<n*n)return!0}return!1}occluded(e,t){let n=t.x-e.x,r=t.z-e.z,i=n*n+r*r;if(i<dw)return!1;let a=(e.x+t.x)*.5,o=(e.z+t.z)*.5,s=Math.sqrt(i)*.5;for(let c=0;c<this.entries.length;c++){let l=this.entries[c],u=l.collider;if(u.top===void 0||u.top<=e.y&&u.top<=t.y)continue;let d=l.bound+s,f=u.x-a,p=u.z-o,m,h;if(f*f+p*p>d*d)continue;if(u.kind===`circle`){let t=u.radius??0,a=e.x-u.x,o=e.z-u.z,s=a*n+o*r,c=a*a+o*o-t*t,l=s*s-i*c;if(l<=0)continue;let d=Math.sqrt(l);m=(-s-d)/i,h=(-s+d)/i}else{let t=u.halfX??0,i=u.halfZ??0,a=e.x-u.x,o=e.z-u.z,s=a*l.cos-o*l.sin,c=a*l.sin+o*l.cos,d=n*l.cos-r*l.sin,f=n*l.sin+r*l.cos;if(m=-1/0,h=1/0,Math.abs(d)<dw){if(Math.abs(s)>=t)continue}else{let e=(-t-s)/d,n=(t-s)/d;m=Math.max(m,Math.min(e,n)),h=Math.min(h,Math.max(e,n))}if(Math.abs(f)<dw){if(Math.abs(c)>=i)continue}else{let e=(-i-c)/f,t=(i-c)/f;m=Math.max(m,Math.min(e,t)),h=Math.min(h,Math.max(e,t))}}if(m<0&&(m=0),h>1&&(h=1),h-m<=dw)continue;let g=(m+h)*.5,_=e.y+(t.y-e.y)*g;if(u.top>_)return!0}return!1}},pw=`
varying vec3 vDir;

void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,mw=`
precision highp float;

uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uFog;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uSunDisc;
uniform float uTime;

varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;

  // --- base wash ---------------------------------------------------------
  float up = pow(clamp(h, 0.0, 1.0), 0.58);
  vec3 col = mix(uHorizon, uTop, up);
  float down = 1.0 - smoothstep(-0.16, 0.0, h);
  col = mix(col, uBottom, down);

  // --- painterly banding: long, wind-combed streaks, softly posterised ----
  // (planar projection of the view direction: seamless, and the streaks converge toward the horizon)
  vec2 plane = dir.xz / (max(h, -0.05) + 0.42);
  vec2 sp = vec2(plane.x * 0.5 + plane.y * 0.12 + uTime * 0.004, plane.y * 1.9 - plane.x * 0.3);
  float streak = fbm(sp + fbm(sp * 0.6) * 1.3);
  float banded = mix(streak, floor(streak * 5.0 + 0.5) / 5.0, 0.45);
  float streakMask = smoothstep(-0.04, 0.3, h) * (1.0 - smoothstep(0.55, 1.0, h) * 0.6);
  col *= 1.0 + (banded - 0.5) * 0.085 * streakMask;
  // a breath of the horizon colour carried up into the streaks
  col = mix(col, uHorizon, clamp((banded - 0.55) * 0.35, 0.0, 0.12) * streakMask);

  // --- horizon haze: sky and fogged ground dissolve into one band ----------
  float haze = exp(-abs(h) * 9.0);
  col = mix(col, mix(uHorizon, uFog, 0.6), haze * 0.72);

  // --- sun: pale disc, tight glow, wide halo ------------------------------
  float mu = dot(dir, normalize(uSunDir));
  float ang = acos(clamp(mu, -1.0, 1.0));
  float disc = 1.0 - smoothstep(0.030, 0.043, ang);
  float glow = exp(-ang * 9.5);
  float halo = exp(-ang * 2.3);
  float aboveHorizon = smoothstep(-0.07, 0.03, h);
  vec3 sunCol = mix(uSunColor, vec3(1.0), 0.35);
  col += sunCol * uSunDisc * aboveHorizon * (disc * 2.6 + glow * 0.55);
  col += uSunColor * uSunDisc * halo * 0.2 * mix(0.45, 1.0, aboveHorizon);

  // --- dither (keeps the wash free of 8-bit banding when post is off) -----
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,hw=class{mesh;top=new z;horizon=new z;bottom=new z;fog=new z;sunColor=new z;sunDirection=new R(0,1,0);uSunDisc={value:.5};uTime={value:0};constructor(e=600){let t=new du(e,48,24),n=new xu({name:`SkyDome`,vertexShader:pw,fragmentShader:mw,uniforms:{uTop:{value:this.top},uHorizon:{value:this.horizon},uBottom:{value:this.bottom},uFog:{value:this.fog},uSunColor:{value:this.sunColor},uSunDir:{value:this.sunDirection},uSunDisc:this.uSunDisc,uTime:this.uTime},side:1,depthWrite:!1,depthTest:!1,fog:!1});this.mesh=new vs(t,n),this.mesh.name=`SkyDome`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.mesh.matrixAutoUpdate=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1}set sunDisc(e){this.uSunDisc.value=e}get sunDisc(){return this.uSunDisc.value}update(e,t){this.uTime.value=t,this.mesh.position.copy(e),this.mesh.updateMatrix()}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},gw=[`skyTop`,`skyHorizon`,`skyBottom`,`fogColor`,`sunColor`,`hemiSky`,`hemiGround`,`tint`,`dustColor`],_w=[`fogDensity`,`sunIntensity`,`hemiIntensity`,`exposure`,`sunDisc`,`saturation`,`contrast`,`vignette`,`bloom`,`dustAmount`],vw=class{from=new z;to=new z;elapsed=0;duration=0;active=!1},yw=class{from=0;to=0;elapsed=0;duration=0;active=!1},bw=class{from=new R(0,1,0);to=new R(0,1,0);elapsed=0;duration=0;active=!1},xw=110,Sw=220,Cw=440,ww=16,Tw=.085,Ew=.07,eT=600,tT=new R,nT=new R,rT=new R,iT=new R,aT=new R,oT=new R,sT=new R(0,1,0);function cT(e,t,n,r){let i=H(e.dot(t),-1,1);if(i>.9995)return r.lerpVectors(e,t,n).normalize();if(i<-.9995){tT.set(0,1,0),Math.abs(e.y)>.9&&tT.set(1,0,0),tT.addScaledVector(e,-tT.dot(e)).normalize();let t=Math.PI*n;return r.copy(e).multiplyScalar(Math.cos(t)).addScaledVector(tT,Math.sin(t))}let a=Math.acos(i),o=Math.sin(a),s=Math.sin((1-n)*a)/o,c=Math.sin(n*a)/o;return r.set(e.x*s+t.x*c,e.y*s+t.y*c,e.z*s+t.z*c).normalize()}var lT=class{sun;hemi;sky;fog;ctx;live;colorTracks;numberTracks;directionTrack=new bw;dirty=!0;shadowTexel=xw/2048;clock=0;constructor(e){this.ctx=e;let t=e.renderer;t.toneMapping=7,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,this.live={skyTop:new z,skyHorizon:new z,skyBottom:new z,fogColor:new z,sunColor:new z,hemiSky:new z,hemiGround:new z,tint:new z,dustColor:new z,fogDensity:0,sunIntensity:0,hemiIntensity:0,exposure:1,sunDisc:0,saturation:1,contrast:1,vignette:0,bloom:0,dustAmount:0,sunDirection:new R(0,1,0)},this.colorTracks={skyTop:new vw,skyHorizon:new vw,skyBottom:new vw,fogColor:new vw,sunColor:new vw,hemiSky:new vw,hemiGround:new vw,tint:new vw,dustColor:new vw},this.numberTracks={fogDensity:new yw,sunIntensity:new yw,hemiIntensity:new yw,exposure:new yw,sunDisc:new yw,saturation:new yw,contrast:new yw,vignette:new yw,bloom:new yw,dustAmount:new yw},this.fog=new Ti(0xffffff,.008),e.scene.fog=this.fog,this.sky=new hw(eT),e.scene.add(this.sky.mesh),this.hemi=new xd(0xffffff,8947848,1),this.hemi.name=`AtmosphereHemi`,e.scene.add(this.hemi),this.sun=new uf(0xffffff,3),this.sun.name=`AtmosphereSun`,this.sun.castShadow=!0;let n=this.sun.shadow.camera,r=xw/2;n.left=-55,n.right=r,n.top=r,n.bottom=-55,n.near=1,n.far=Cw,n.updateProjectionMatrix(),e.scene.add(this.sun),e.scene.add(this.sun.target),this.apply(n8[`crash-site`],0),this.commit(),this.applySettings(e.settings),this.placeSun(0,0,0)}get current(){return this.live}apply(e,t=0){for(let n=0;n<gw.length;n++)this.startColor(gw[n],e[gw[n]],t);for(let n=0;n<_w.length;n++)this.startNumber(_w[n],e[_w[n]],t);this.startDirection(e.sunDirection,t)}adjust(e,t=0){for(let n=0;n<gw.length;n++){let r=e[gw[n]];r!==void 0&&this.startColor(gw[n],r,t)}for(let n=0;n<_w.length;n++){let r=e[_w[n]];r!==void 0&&this.startNumber(_w[n],r,t)}e.sunDirection!==void 0&&this.startDirection(e.sunDirection,t)}startColor(e,t,n){let r=this.colorTracks[e];r.to.set(t),n>0?(r.from.copy(this.live[e]),r.elapsed=0,r.duration=n,r.active=!0):(r.active=!1,this.live[e].copy(r.to)),this.dirty=!0}startNumber(e,t,n){let r=this.numberTracks[e];Number.isFinite(t)&&(r.to=t,n>0?(r.from=this.live[e],r.elapsed=0,r.duration=n,r.active=!0):(r.active=!1,this.live[e]=t),this.dirty=!0)}startDirection(e,t){let n=this.directionTrack;e.lengthSq()<1e-8||(n.to.copy(e).normalize(),t>0?(n.from.copy(this.live.sunDirection),n.elapsed=0,n.duration=t,n.active=!0):(n.active=!1,this.live.sunDirection.copy(n.to)),this.dirty=!0)}advance(e){for(let t=0;t<gw.length;t++){let n=this.colorTracks[gw[t]];if(!n.active)continue;n.elapsed+=e;let r=U(n.elapsed/n.duration);this.live[gw[t]].lerpColors(n.from,n.to,v0(r)),r>=1&&(n.active=!1),this.dirty=!0}for(let t=0;t<_w.length;t++){let n=this.numberTracks[_w[t]];if(!n.active)continue;n.elapsed+=e;let r=U(n.elapsed/n.duration);this.live[_w[t]]=n.from+(n.to-n.from)*v0(r),r>=1&&(n.active=!1),this.dirty=!0}let t=this.directionTrack;if(t.active){t.elapsed+=e;let n=U(t.elapsed/t.duration);cT(t.from,t.to,v0(n),this.live.sunDirection),n>=1&&(t.active=!1),this.dirty=!0}}commit(){let e=this.live;this.fog.color.copy(e.fogColor),this.fog.density=Math.max(0,e.fogDensity),this.sky.top.copy(e.skyTop),this.sky.horizon.copy(e.skyHorizon),this.sky.bottom.copy(e.skyBottom),this.sky.fog.copy(e.fogColor),this.sky.sunColor.copy(e.sunColor),this.sky.sunDirection.copy(e.sunDirection),this.sky.sunDisc=U(e.sunDisc),this.sun.color.copy(e.sunColor),this.sun.intensity=Math.max(0,e.sunIntensity),this.hemi.color.copy(e.hemiSky),this.hemi.groundColor.copy(e.hemiGround),this.hemi.intensity=Math.max(0,e.hemiIntensity),this.ctx.renderer.toneMappingExposure=Math.max(.01,e.exposure),this.dirty=!1}update(e,t){this.clock+=e,this.advance(e),this.dirty&&this.commit();let n=this.ctx.camera,r=this.ctx.player,i=this.ctx.terrain;if(n){let e=n.camera;this.sky.update(e.position,this.clock),e.getWorldDirection(nT);let t=r?r.position.y:0,a=60;nT.y<-.08&&(a=(e.position.y-t)/-nT.y),a=H(a,8,95),rT.copy(e.position).addScaledVector(nT,a),rT.y=i?i.heightAt(rT.x,rT.z):t,this.placeSun(rT.x,rT.y,rT.z)}else r&&this.placeSun(r.position.x,r.position.y,r.position.z)}placeSun(e,t,n){iT.copy(this.live.sunDirection),iT.y<Ew&&(iT.y=Ew,iT.x*iT.x+iT.z*iT.z<1e-6&&(iT.x=1)),iT.normalize(),e+=iT.x*ww,n+=iT.z*ww,aT.crossVectors(sT,iT),aT.lengthSq()<1e-8&&aT.set(1,0,0),aT.normalize(),oT.crossVectors(iT,aT);let r=this.shadowTexel,i=Math.round((e*aT.x+t*aT.y+n*aT.z)/r)*r,a=Math.round((e*oT.x+t*oT.y+n*oT.z)/r)*r,o=e*iT.x+t*iT.y+n*iT.z,s=this.sun.target.position;s.set(aT.x*i+oT.x*a+iT.x*o,aT.y*i+oT.y*a+iT.y*o,aT.z*i+oT.z*a+iT.z*o),this.sun.position.copy(s).addScaledVector(iT,Sw)}applySettings(e){let t=this.ctx.renderer,n=this.sun.shadow,r=s0[e.quality].shadowMap,i=Math.min(r,t.capabilities.maxTextureSize);this.sun.castShadow=e.shadows,(n.mapSize.x!==i||n.mapSize.y!==i)&&(n.mapSize.set(i,i),n.map&&=(n.map.dispose(),null));let a=xw/i,o=H(Tw/a,1,3);this.shadowTexel=a,n.radius=o,n.normalBias=o*a*1.25,n.bias=-8e-5,n.needsUpdate=!0}dispose(){let e=this.ctx.scene;e.fog===this.fog&&(e.fog=null),this.sky.dispose(),e.remove(this.sun.target),e.remove(this.sun),e.remove(this.hemi),this.sun.shadow.map?.dispose(),this.sun.dispose(),this.hemi.dispose()}},uT={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},dT=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},fT=new cf(-1,1,1,-1,0,1),pT=new class extends xo{constructor(){super(),this.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new co([0,2,0,0,2,0],2))}},mT=class{constructor(e){this._mesh=new vs(pT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},hT=class extends dT{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vu.clone(e.uniforms),this.material=new xu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mT(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gT=class extends dT{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},_T=class extends dT{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},vT=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new L);this._width=n.width,this._height=n.height,t=new pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hT(uT),this.copyPass.material.blending=0,this.timer=new hf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}gT!==void 0&&(r instanceof gT?n=!0:r instanceof _T&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},yT={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},bT=class extends dT{constructor(){super(),this.isOutputPass=!0,this.uniforms=vu.clone(yT.uniforms),this.material=new Su({name:yT.name,uniforms:this.uniforms,vertexShader:yT.vertexShader,fragmentShader:yT.fragmentShader}),this._fsQuad=new mT(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},er.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xT=class extends dT{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ST={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},CT=class e extends dT{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new L(256,256):new L(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new pr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new pr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ST;this.highPassUniforms=vu.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vu.clone(uT.uniforms),this.blendMaterial=new xu({uniforms:this.copyUniforms,vertexShader:uT.vertexShader,fragmentShader:uT.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new os,this._fsQuad=new mT(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new xu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};CT.BlurDirectionX=new L(1,0),CT.BlurDirectionY=new L(0,1);var wT=.92,TT=.5,ET=.62,eE=.85,tE={low:0,medium:2,high:4},nE=class extends xT{target;constructor(e,t,n){super(e,t),this.target=n,this.needsSwap=!1}render(e,t,n,r,i){super.render(e,t,this.target,r,i)}},rE=class extends CT{source;quad=new mT;dirX=new L(1,0);dirY=new L(0,1);savedClear=new z;constructor(e,t){super(e,0,ET,wT),this.source=t,this.needsSwap=!1,this.materialHighPassFilter.uniforms.smoothWidth.value=TT;let n=this.materialHighPassFilter;n.fragmentShader=n.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv );
			if ( ! ( texel.r >= 0.0 && texel.g >= 0.0 && texel.b >= 0.0 ) || max( texel.r, max( texel.g, texel.b ) ) > 1.0e4 ) texel = vec4( 0.0 );`),n.needsUpdate=!0}get texture(){return this.renderTargetsHorizontal[0].texture}render(e){e.getClearColor(this.savedClear);let t=e.getClearAlpha(),n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0);let r=this.materialHighPassFilter.uniforms;r.tDiffuse.value=this.source.texture,r.luminosityThreshold.value=this.threshold,this.quad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.quad.render(e);let i=this.renderTargetBright;for(let t=0;t<this.nMips;t++){let n=this.separableBlurMaterials[t];this.quad.material=n,n.uniforms.colorTexture.value=i.texture,n.uniforms.direction.value=this.dirX,e.setRenderTarget(this.renderTargetsHorizontal[t]),e.clear(),this.quad.render(e),n.uniforms.colorTexture.value=this.renderTargetsHorizontal[t].texture,n.uniforms.direction.value=this.dirY,e.setRenderTarget(this.renderTargetsVertical[t]),e.clear(),this.quad.render(e),i=this.renderTargetsVertical[t]}let a=this.compositeMaterial.uniforms;a.bloomStrength.value=this.strength,a.bloomRadius.value=this.radius,a.bloomTintColors.value=this.bloomTintColors,this.quad.material=this.compositeMaterial,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.quad.render(e),e.setClearColor(this.savedClear,t),e.autoClear=n}dispose(){super.dispose(),this.quad.dispose()}},iE=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,aE=`
precision highp float;

uniform sampler2D tDiffuse;
uniform sampler2D tBloom;
uniform float uBloomMix;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uTint;
uniform float uVignette;
uniform float uGrain;
uniform float uDiffusion;
uniform float uTime;

varying vec2 vUv;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  // A NaN texel must not poison the frame: treat it as black.
  if (!(c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0)) c = vec3(0.0);

  // --- highlight diffusion: bright areas breathe softly into their darker neighbours ---
  // (lighten-only, so mid-tone detail and silhouettes stay crisp)
  vec2 r = uTexel * 2.6;
  vec3 soft = texture2D(tDiffuse, vUv + r * vec2( 1.00,  0.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.00,  0.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 0.00,  1.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 0.00, -1.00)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 1.55,  1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.55,  1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2( 1.55, -1.55)).rgb
            + texture2D(tDiffuse, vUv + r * vec2(-1.55, -1.55)).rgb;
  soft *= 0.125;
  float softLuma = dot(soft, LUMA);
  if (!(softLuma >= 0.0)) { soft = c; softLuma = dot(c, LUMA); }
  c += max(soft - c, 0.0) * uDiffusion * smoothstep(0.3, 1.1, softLuma);

  // --- bloom ---------------------------------------------------------------
  vec3 bloom = texture2D(tBloom, vUv).rgb;
  if (!(bloom.r >= 0.0 && bloom.g >= 0.0 && bloom.b >= 0.0)) bloom = vec3(0.0);
  c += bloom * uBloomMix;

  // --- saturation ----------------------------------------------------------
  float l = dot(c, LUMA);
  c = mix(vec3(l), c, uSaturation);

  // --- contrast: a power curve on luminance around mid grey (hue-preserving) ---
  l = max(dot(c, LUMA), 1e-5);
  c *= (0.18 * pow(l / 0.18, uContrast)) / l;

  // --- tint ----------------------------------------------------------------
  c *= uTint;

  // --- vignette: soft, slightly wider than tall -----------------------------
  vec2 q = vUv - 0.5;
  q.x *= mix(1.0, uAspect, 0.35);
  float d = length(q) * 1.6;
  float vig = smoothstep(0.42, 1.25, d);
  c *= 1.0 - vig * uVignette * 0.8;

  // --- grain: monochrome, shaped so it reads evenly after the sRGB curve -----
  float frame = mod(floor(uTime * 24.0), 61.0);
  float n = hash12(gl_FragCoord.xy + vec2(frame * 37.0, frame * 91.0)) - 0.5;
  float grainLuma = max(dot(c, LUMA), 0.0);
  c += n * uGrain * 2.2 * pow(grainLuma + 0.002, 0.55);

  gl_FragColor = vec4(max(c, 0.0), 1.0);
}
`,oE=new L,sE=class{ctx;renderer;composer;sceneTarget;scenePass;bloom;grade;gradeMaterial;output;placeholderCamera=new sf;uScene={value:null};uBloomTex={value:null};uBloomMix={value:0};uTexel={value:new L(1/1280,1/720)};uAspect={value:16/9};uSaturation={value:1};uContrast={value:1};uTint={value:new z(1,1,1)};uVignette={value:0};uGrain={value:.016};uDiffusion={value:.32};uTime={value:0};enabled=!0;quality=`high`;bufferWidth=1;bufferHeight=1;time=0;constructor(e){this.ctx=e,this.renderer=e.renderer;let t=this.renderer;t.getDrawingBufferSize(oE),this.bufferWidth=Math.max(1,Math.round(oE.x)),this.bufferHeight=Math.max(1,Math.round(oE.y));let n=new pr(this.bufferWidth,this.bufferHeight,{type:g,depthBuffer:!1});n.texture.name=`PostFX.graded`,this.composer=new vT(t,n),this.composer.setPixelRatio(1),this.sceneTarget=new pr(this.bufferWidth,this.bufferHeight,{type:g,depthBuffer:!0,samples:0}),this.sceneTarget.texture.name=`PostFX.scene`,this.scenePass=new nE(e.scene,this.placeholderCamera,this.sceneTarget),this.bloom=new rE(new L(this.bufferWidth,this.bufferHeight),this.sceneTarget),this.gradeMaterial=new xu({name:`PostFX.grade`,vertexShader:iE,fragmentShader:aE,uniforms:{tDiffuse:this.uScene,tBloom:this.uBloomTex,uBloomMix:this.uBloomMix,uTexel:this.uTexel,uAspect:this.uAspect,uSaturation:this.uSaturation,uContrast:this.uContrast,uTint:this.uTint,uVignette:this.uVignette,uGrain:this.uGrain,uDiffusion:this.uDiffusion,uTime:this.uTime},depthTest:!1,depthWrite:!1,blending:0}),this.grade=new hT(this.gradeMaterial,`__none`),this.uScene.value=this.sceneTarget.texture,this.uBloomTex.value=this.bloom.texture,this.output=new bT,this.composer.addPass(this.scenePass),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.composer.addPass(this.output),this.applySettings(e.settings),this.resizeBuffers()}render(e){let t=this.ctx.camera;if(!t)return;let n=t.camera,r=this.renderer;if(!this.enabled){r.setRenderTarget(null),r.render(this.ctx.scene,n);return}this.time+=e,this.time>3600&&(this.time-=3600),this.uTime.value=this.time;let i=this.ctx.atmosphere;if(i){let e=i.current,t=U(e.bloom)*eE;this.bloom.enabled=t>.004,this.bloom.strength=t,this.uBloomMix.value=+!!this.bloom.enabled,this.uSaturation.value=H(e.saturation,0,2),this.uContrast.value=H(e.contrast,.5,2),this.uVignette.value=U(e.vignette),this.uTint.value.set(e.tint)}this.scenePass.camera=n,this.composer.render(e),this.composer.writeBuffer!==this.composer.renderTarget1&&this.composer.swapBuffers()}setSize(e,t,n){this.bufferWidth=Math.max(1,Math.round(e*n)),this.bufferHeight=Math.max(1,Math.round(t*n)),this.resizeBuffers()}applySettings(e){this.enabled=e.postFx,this.quality=e.quality;let t=Math.min(tE[e.quality],this.renderer.capabilities.maxSamples);this.sceneTarget.samples!==t&&(this.sceneTarget.samples=t,this.sceneTarget.dispose()),this.sizeBloom()}dispose(){this.bloom.dispose(),this.output.dispose(),this.grade.dispose(),this.gradeMaterial.dispose(),this.scenePass.dispose(),this.sceneTarget.dispose(),this.composer.dispose()}resizeBuffers(){let e=this.bufferWidth,t=this.bufferHeight;this.composer.setSize(e,t),this.sceneTarget.setSize(e,t),this.uTexel.value.set(1/e,1/t),this.uAspect.value=e/t,this.sizeBloom()}sizeBloom(){let e=this.quality===`low`?.5:1;this.bloom.setSize(Math.max(2,Math.round(this.bufferWidth*e)),Math.max(2,Math.round(this.bufferHeight*e)))}},cE=class{value=0;velocity=0;constructor(e=0){this.value=e}step(e,t,n){if(n<=0)return this.value;let r=2/Math.max(1e-4,t),i=r*n,a=1/(1+i+.48*i*i+.235*i*i*i),o=this.value-e,s=(this.velocity+r*o)*n;return this.velocity=(this.velocity-r*s)*a,this.value=e+(o+s)*a,this.value}reset(e){this.value=e,this.velocity=0}},lE=1,uE=1500,dE=1,fE=.32,pE=1.05,mE=.85,hE=.22,gE=.5,_E=.9,vE=22,yE=35,bE=.25,xE=3.2,SE=1,CE=2.5,wE=1,TE=1.3,EE=58,eD=2,tD=2.5,nD=0,rD=1,iD=2,aD=class{focus=new R;yaw=o0.yaw;pitch=o0.pitch;distance=o0.distance;fov=o0.fov;copy(e){return this.focus.copy(e.focus),this.yaw=e.yaw,this.pitch=e.pitch,this.distance=e.distance,this.fov=e.fov,this}mix(e,t,n){return this.focus.lerpVectors(e.focus,t.focus,n),this.yaw=e.yaw+p0(e.yaw,t.yaw)*n,this.pitch=W(e.pitch,t.pitch,n),this.distance=W(e.distance,t.distance,n),this.fov=W(e.fov,t.fov,n),this}};function oD(e,t){t.distance=e.distance,t.pitch=e.pitch,t.yaw=e.yaw,t.lookAhead=e.lookAhead,t.fov=e.fov}function sD(e){e.distance=H(e.distance,4,400),e.pitch=H(e.pitch,.03,1.5),e.fov=H(e.fov,8,70),e.lookAhead=H(e.lookAhead,0,20)}var cD=new R,lD=new R,uD=new R,dD=new R,fD=new R,pD=new R,mD=class{camera;ctx;target=null;aspect=16/9;clock=0;paused=!1;initialised=!1;ready=!1;snapPending=!0;lastTarget=new R;unsubscribe;baseFrom={...o0};baseTo={...o0};base={...o0};baseElapsed=0;baseDuration=0;baseActive=!1;framing={...o0};interests=[];focusX=new cE;focusY=new cE;focusZ=new cE;lookX=new cE;lookZ=new cE;sprint=0;clothPull=0;lift=0;explore=new aD;shotPose=new aD;snapshot=new aD;live=new aD;exploreYaw=o0.yaw;shot=null;shotPhase=nD;shotTime=0;shotIn=0;shotHold=0;shotOut=0;shotFromSnapshot=!1;shotResolve=null;shotFocusX=new cE;shotFocusY=new cE;shotFocusZ=new cE;constructor(e){this.ctx=e,this.camera=new sf(o0.fov,this.aspect,lE,uE),this.camera.name=`CameraRig`,this.explore.focus.set(0,dE,0),this.live.copy(this.explore),this.place(this.live,0),this.unsubscribe=e.events.on(`game:pause`,e=>{this.paused=e.paused})}get yaw(){return this.exploreYaw}get inShot(){return this.shot!==null}follow(e){this.target!==e&&(this.target=e,this.initialised||(this.snapPending=!0))}setFraming(e,t=eD){oD(this.base,this.baseFrom),e.distance!==void 0&&(this.baseTo.distance=e.distance),e.pitch!==void 0&&(this.baseTo.pitch=e.pitch),e.yaw!==void 0&&(this.baseTo.yaw=e.yaw),e.lookAhead!==void 0&&(this.baseTo.lookAhead=e.lookAhead),e.fov!==void 0&&(this.baseTo.fov=e.fov),sD(this.baseTo),t>0?(this.baseElapsed=0,this.baseDuration=t,this.baseActive=!0):(this.baseActive=!1,oD(this.baseTo,this.base))}playShot(e){this.shot?(this.snapshot.copy(this.live),this.shotFromSnapshot=!0,this.resolveShot()):this.shotFromSnapshot=!1;let t=e.blendIn??tD,n=e.blendOut??tD;return this.shot=e,this.shotPhase=nD,this.shotTime=0,this.shotIn=Number.isFinite(t)?Math.max(0,t):tD,this.shotHold=Number.isFinite(e.hold)?Math.max(0,e.hold):0,this.shotOut=Number.isFinite(n)?Math.max(0,n):tD,this.readShotTarget(e,dD),this.shotFocusX.reset(dD.x),this.shotFocusY.reset(dD.y),this.shotFocusZ.reset(dD.z),new Promise(e=>{this.shotResolve=e})}addInterest(e){for(let t=0;t<this.interests.length;t++){let n=this.interests[t];if(n.interest.id===e.id){n.interest=e,n.removing=!1;return}}this.interests.push({interest:e,proximity:0,removing:!1})}clearInterests(){for(let e=0;e<this.interests.length;e++)this.interests[e].removing=!0}snap(){this.cancelShot(),this.baseActive&&(this.baseActive=!1,oD(this.baseTo,this.base)),this.snapPending=!0,this.step(0)}resize(e,t){this.aspect=Math.max(.1,e/Math.max(1,t)),this.camera.aspect=this.aspect,this.camera.fov=this.lensFov(this.live.fov),this.camera.updateProjectionMatrix()}update(e,t){this.step(e)}dispose(){this.unsubscribe(),this.cancelShot(),this.interests.length=0,this.target=null}step(e){this.ready=!0,this.clock=performance.now()*.001,this.advanceBase(e),this.updateExplore(e),this.updateShot(e),this.place(this.live,e),this.snapPending=!1}advanceBase(e){if(!this.baseActive)return;this.baseElapsed+=e;let t=U(this.baseElapsed/this.baseDuration),n=v0(t),r=this.baseFrom,i=this.baseTo;this.base.distance=W(r.distance,i.distance,n),this.base.pitch=W(r.pitch,i.pitch,n),this.base.yaw=r.yaw+p0(r.yaw,i.yaw)*n,this.base.lookAhead=W(r.lookAhead,i.lookAhead,n),this.base.fov=W(r.fov,i.fov,n),t>=1&&(this.baseActive=!1)}updateExplore(e){let t=this.ctx.player,n=this.ctx.cloth;!this.target&&t&&(this.target=t.object);let r=this.target,i=this.framing;if(oD(this.base,i),!r){this.explore.yaw=i.yaw,this.explore.pitch=i.pitch,this.explore.distance=i.distance,this.explore.fov=i.fov,this.exploreYaw=i.yaw;return}r.getWorldPosition(cD);let a=cD.x,o=cD.y,s=cD.z;if(!this.initialised)this.snapPending=!0;else{let e=a-this.lastTarget.x,t=o-this.lastTarget.y,n=s-this.lastTarget.z;e*e+t*t+n*n>900&&(this.snapPending=!0)}this.lastTarget.set(a,o,s),this.initialised=!0;let c=this.snapPending;uD.set(0,0,0);let l=0,u=0,d=0,f=0,p=0,m=0;for(let t=this.interests.length-1;t>=0;t--){let n=this.interests[t],r=n.interest,i=r.position.x-a,h=r.position.z-s,g=Math.hypot(i,h),_=n.removing?0:1-G(r.radius*.45,r.radius,g);if(n.proximity=c?_:f0(n.proximity,_,_E,e),n.removing&&n.proximity<.002){this.interests.splice(t,1);continue}let v=n.proximity,y=v*v*(3-2*v);if(y<=0)continue;let b=y*U(r.weight);uD.x+=i*b,uD.z+=h*b,uD.y+=(r.position.y-(o+dE))*b*.5;let x=r.framing;x&&(x.distance!==void 0&&(l+=(x.distance-this.base.distance)*y),x.pitch!==void 0&&(u+=(x.pitch-this.base.pitch)*y),x.yaw!==void 0&&(d+=p0(this.base.yaw,x.yaw)*y),x.lookAhead!==void 0&&(f+=(x.lookAhead-this.base.lookAhead)*y),x.fov!==void 0&&(p+=(x.fov-this.base.fov)*y)),m+=y}let h=m>1?1/m:1;i.distance+=l*h,i.pitch+=u*h,i.yaw+=d*h,i.lookAhead+=f*h,i.fov+=p*h,sD(i);let g=0,_=0,v=0,y=0;n&&n.beatIndex>=0&&(_=n.position.x-a,v=n.position.y-(o+dE),y=n.position.z-s,g=bE*(1-G(vE,yE,Math.hypot(_,y)))),this.clothPull=c?g:f0(this.clothPull,g,1.2,e),uD.x+=_*this.clothPull,uD.y+=v*this.clothPull*.4,uD.z+=y*this.clothPull;let b=i.distance*Math.tan(yn.degToRad(i.fov)*.5),x=b*gE,S=uD.length();S>1e-4&&uD.multiplyScalar(x*(1-Math.exp(-S/x))/S);let C=0,w=0;t&&r===t.object&&(C=t.velocity.x,w=t.velocity.z);let T=Math.hypot(C,w),E=0,D=0;if(T>.15){let e=i.lookAhead*H(T/c0.walk,0,1.6)/T;E=C*e,D=w*e}let O=G(c0.walk+.4,c0.sprint-.4,T);this.sprint=c?O:f0(this.sprint,O,1.1,e);let k=hE*b/Math.max(Math.sin(i.pitch),.35),A=-Math.sin(i.yaw),ee=-Math.cos(i.yaw);c?(this.lookX.reset(E),this.lookZ.reset(D)):(this.lookX.step(E,mE,e),this.lookZ.step(D,mE,e)),lD.set(a+this.lookX.value+A*k+uD.x,o+dE+uD.y,s+this.lookZ.value+ee*k+uD.z),c?(this.focusX.reset(lD.x),this.focusY.reset(lD.y),this.focusZ.reset(lD.z)):(this.focusX.step(lD.x,fE,e),this.focusY.step(lD.y,pE,e),this.focusZ.step(lD.z,fE,e)),this.explore.focus.set(this.focusX.value,this.focusY.value,this.focusZ.value),this.explore.yaw=i.yaw,this.explore.pitch=i.pitch,this.explore.distance=i.distance+this.sprint*xE,this.explore.fov=i.fov+this.sprint*SE,this.exploreYaw=i.yaw}readShotTarget(e,t){let n=typeof e.target==`function`?e.target():e.target;t.copy(n);let r=U(e.keepPlayer??0);return r>0&&this.initialised&&(t.x=W(t.x,this.lastTarget.x,r),t.y=W(t.y,this.lastTarget.y+dE,r),t.z=W(t.z,this.lastTarget.z,r)),t}updateShot(e){let t=this.shot;if(!t){this.live.copy(this.explore);return}this.paused||(this.shotTime+=e);let n=1,r=!1;for(;;)if(this.shotPhase===nD){if(this.shotTime<this.shotIn){n=v0(this.shotTime/this.shotIn);break}this.shotTime-=this.shotIn,this.shotPhase=rD}else if(this.shotPhase===rD){if(this.shotTime<this.shotHold){n=1;break}this.shotTime-=this.shotHold,this.shotPhase=iD,this.shotFromSnapshot=!1}else{if(this.shotTime<this.shotOut){n=1-v0(this.shotTime/this.shotOut);break}n=0,r=!0;break}this.readShotTarget(t,dD);let i=this.shotPose;i.focus.set(this.shotFocusX.step(dD.x,.4,e),this.shotFocusY.step(dD.y,.4,e),this.shotFocusZ.step(dD.z,.4,e));let a=t.framing;i.yaw=a?.yaw??this.framing.yaw,i.pitch=H(a?.pitch??this.framing.pitch,.03,1.5),i.distance=H(a?.distance??this.framing.distance,4,400),i.fov=H(a?.fov??this.framing.fov,8,70);let o=this.shotPhase===nD&&this.shotFromSnapshot?this.snapshot:this.explore;this.live.mix(o,i,n),r&&(this.live.copy(this.explore),this.shot=null,this.resolveShot())}resolveShot(){let e=this.shotResolve;this.shotResolve=null,e&&e()}cancelShot(){this.shot=null,this.shotFromSnapshot=!1,this.resolveShot()}lensFov(e){if(this.aspect>=TE)return e;let t=Math.atan(Math.tan(yn.degToRad(e)*.5)*TE/this.aspect);return Math.min(EE,yn.radToDeg(t)*2)}place(e,t){let n=this.clock,r=e.yaw+Math.sin(n*.37)*.0032+Math.sin(n*.23+1.3)*.0018,i=H(e.pitch+Math.sin(n*.29+.7)*.0022,.02,1.52),a=e.distance+Math.sin(n*.19+2.1)*.14,o=Math.cos(i);fD.set(Math.sin(r)*o,Math.sin(i),Math.cos(r)*o).multiplyScalar(a),pD.copy(e.focus).add(fD);let s=this.ready?this.ctx.terrain:void 0;if(s){let n=0;for(let t=3;t>=1;t--){let r=t/3,i=e.focus.x+fD.x*r,a=e.focus.z+fD.z*r,o=e.focus.y+fD.y*r,c=t===3?CE:wE,l=s.heightAt(i,a)+c-o;l>0&&(n=Math.max(n,l/r))}this.snapPending||t<=0?this.snapPending&&(this.lift=n):this.lift=f0(this.lift,n,n>this.lift?7:1.2,t),pD.y+=this.lift;let r=s.heightAt(pD.x,pD.z)+wE;pD.y<r&&(pD.y=r)}let c=this.camera;c.position.copy(pD),c.lookAt(e.focus);let l=this.lensFov(e.fov);Math.abs(c.fov-l)>.001&&(c.fov=l,c.updateProjectionMatrix()),c.updateMatrixWorld()}},hD=class{positions=[];colors=[];matrix=new gr;stack=[];color=new z;faceColor=new z;rng;va=new R;vb=new R;vc=new R;jitter=.09;constructor(e=1){this.rng=y0(e),this.color.setHex(0xffffff)}push(){return this.stack.push(this.matrix.clone()),this}pop(){let e=this.stack.pop();return e&&this.matrix.copy(e),this}identity(){return this.matrix.identity(),this}translate(e,t,n){return this.matrix.multiply(new gr().makeTranslation(e,t,n)),this}rotate(e,t,n,r=`XYZ`){return this.matrix.multiply(new gr().makeRotationFromEuler(new Er(e,t,n,r))),this}scale(e,t,n){return this.matrix.multiply(new gr().makeScale(e,t,n)),this}setColor(e){return this.color.setHex(e),this}tri(e,t,n,r){let i=1+(this.rng()-.5)*2*this.jitter,a=this.faceColor;r===void 0?a.copy(this.color):a.setHex(r),a.multiplyScalar(i);let o=this.va.copy(e).applyMatrix4(this.matrix),s=this.vb.copy(t).applyMatrix4(this.matrix),c=this.vc.copy(n).applyMatrix4(this.matrix);this.positions.push(o.x,o.y,o.z,s.x,s.y,s.z,c.x,c.y,c.z);for(let e=0;e<3;e++)this.colors.push(a.r,a.g,a.b);return this}quad(e,t,n,r,i){let a=this.jitter,o=1+(this.rng()-.5)*2*a,s=this.faceColor;i===void 0?s.copy(this.color):s.setHex(i);let c=s.clone().multiplyScalar(o).getHex();return this.jitter=a*.25,this.tri(e,t,n,c),this.tri(e,n,r,c),this.jitter=a,this}polyLoft(e,t={}){let n=t.closed!==!1;for(let r=0;r<e.length-1;r++){let i=e[r],a=e[r+1],o=i.length,s=t.colors?t.colors[r]:void 0,c=n?o:o-1;for(let e=0;e<c;e++){let t=(e+1)%o;this.quad(i[e],i[t],a[t],a[e],s)}}return t.capStart&&this.fan(e[0],t.colors?t.colors[0]:void 0),t.capEnd&&this.fan(e[e.length-1],t.colors?t.colors[Math.max(0,e.length-2)]:void 0),this}loft(e,t){let n=t.sides,r=t.phase??0,i=[],a=[];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<n;e++){let i=r+e/n*Math.PI*2,a=new R((s.cx??0)+Math.sin(i)*s.rx,s.y,(s.cz??0)+Math.cos(i)*s.rz);t.shape&&t.shape(o,e,a),c.push(a)}i.push(c),a.push(s.color)}return this.polyLoft(i,{capStart:t.capStart,capEnd:t.capEnd,colors:a})}boxLoft(e,t=!0){let n=e.map(e=>({y:e.y,rx:e.hx*Math.SQRT2,rz:e.hz*Math.SQRT2,cx:e.cx,cz:e.cz,color:e.color}));return this.loft(n,{sides:4,phase:Math.PI/4,capStart:t,capEnd:t})}fan(e,t){let n=new R;for(let t of e)n.add(t);n.multiplyScalar(1/e.length);for(let r=0;r<e.length;r++)this.tri(n,e[r],e[(r+1)%e.length],t);return this}build(){let e=new xo;return e.setAttribute(`position`,new co(this.positions,3)),e.setAttribute(`color`,new co(this.colors,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e.computeBoundingBox(),this.positions.length=0,this.colors.length=0,this.matrix.identity(),this.stack.length=0,e}},gD=[1,-1],_D={upLeg:.43,lowLeg:.43,ankle:.08,ball:.11,heel:.05,hipHalf:.092,standHip:.94,spineOffset:.07,chestOffset:.15,neckOffset:.27,shoulderX:.2,shoulderY:.2,upArm:.27,lowArm:.25,helmetY:.155},vD=1.15,yD=(e,t,n)=>new R(e,t,n);function bD(e,t,n){return new z(e).lerp(new z(t),n).getHex()}var xD=class{root=new _i;tilt=new _i;hips=new _i;spine=new _i;chest=new _i;head=new _i;antenna=new _i;upArm=[new _i,new _i];lowArm=[new _i,new _i];upLeg=[new _i,new _i];lowLeg=[new _i,new _i];foot=[new _i,new _i];panels=[];chains=[];bodyMaterial;visorMaterial;geometries=[];constructor(){this.bodyMaterial=new Cu({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0,side:2}),this.visorMaterial=new Cu({color:K.visor,emissive:K.visor,emissiveIntensity:.32,flatShading:!0,roughness:.22,metalness:.15,side:2}),this.root.name=`explorer`,this.root.add(this.tilt),this.tilt.add(this.hips),this.hips.position.set(0,_D.standHip,0),this.hips.rotation.order=`YXZ`,this.hips.add(this.spine),this.spine.position.set(0,_D.spineOffset,0),this.spine.rotation.order=`YXZ`,this.spine.add(this.chest),this.chest.position.set(0,_D.chestOffset,0),this.chest.rotation.order=`YXZ`,this.chest.add(this.head),this.head.position.set(0,_D.neckOffset,0),this.head.rotation.order=`YXZ`;for(let e=0;e<2;e++){let t=gD[e];this.chest.add(this.upArm[e]),this.upArm[e].position.set(t*_D.shoulderX,_D.shoulderY,0),this.upArm[e].add(this.lowArm[e]),this.lowArm[e].position.set(0,-_D.upArm,0),this.hips.add(this.upLeg[e]),this.upLeg[e].position.set(t*_D.hipHalf,0,0),this.upLeg[e].add(this.lowLeg[e]),this.lowLeg[e].position.set(0,-_D.upLeg,0),this.lowLeg[e].add(this.foot[e]),this.foot[e].position.set(0,-_D.lowLeg,0)}this.buildHips(),this.buildTorso(),this.buildHead(),this.buildArms(),this.buildLegs(),this.buildCoat()}dispose(){for(let e of this.geometries)e.dispose();this.geometries.length=0,this.bodyMaterial.dispose(),this.visorMaterial.dispose(),this.root.removeFromParent()}addMesh(e,t,n=this.bodyMaterial){let r=t.build();this.geometries.push(r);let i=new vs(r,n);return i.castShadow=!0,i.receiveShadow=!1,e.add(i),i}buildHips(){let e=new hD(11);e.setColor(K.suitDark),e.loft([{y:-.1,rx:.1,rz:.085},{y:-.03,rx:.137,rz:.105},{y:.07,rx:.132,rz:.102}],{sides:6,phase:Math.PI/6,capStart:!0,capEnd:!0}),e.loft([{y:.028,rx:.147,rz:.115,color:K.strap},{y:.078,rx:.145,rz:.113}],{sides:8,phase:Math.PI/8}),e.push().translate(.01,.052,.112).setColor(K.pack),e.boxLoft([{y:-.022,hx:.028,hz:.01},{y:.022,hx:.028,hz:.01}]),e.pop(),e.push().translate(-.158,-.02,.02).setColor(K.pack),e.boxLoft([{y:-.055,hx:.028,hz:.042},{y:.03,hx:.034,hz:.05},{y:.045,hx:.03,hz:.046,color:K.strap}]),e.pop(),e.push().translate(.125,-.035,-.095).setColor(K.helmet),e.loft([{y:-.065,rx:.03,rz:.03},{y:-.04,rx:.044,rz:.04},{y:.03,rx:.044,rz:.04},{y:.055,rx:.018,rz:.018,color:K.strap},{y:.075,rx:.018,rz:.018}],{sides:5,capStart:!0,capEnd:!0}),e.pop(),this.addMesh(this.hips,e)}buildTorso(){let e=new hD(21);e.setColor(K.suit),e.loft([{y:-.04,rx:.128,rz:.1},{y:.07,rx:.138,rz:.106},{y:.17,rx:.152,rz:.116}],{sides:8,phase:Math.PI/8,capStart:!0}),this.addMesh(this.spine,e);let t=new hD(31);t.setColor(K.suit),t.loft([{y:-.03,rx:.15,rz:.114},{y:.09,rx:.172,rz:.126},{y:.19,rx:.176,rz:.118},{y:.245,rx:.115,rz:.092,color:K.suitDark},{y:.285,rx:.068,rz:.068}],{sides:8,phase:Math.PI/8,capEnd:!0});for(let e of gD)t.push().translate(e*.088,.085,.127).rotate(-.06,0,e*.1).setColor(K.strap),t.boxLoft([{y:-.125,hx:.017,hz:.008,cz:-.006},{y:0,hx:.017,hz:.008,cz:.003},{y:.115,hx:.017,hz:.008,cz:-.012}]),t.pop();t.push().translate(-.055,.105,.134).setColor(K.pack),t.boxLoft([{y:-.03,hx:.04,hz:.012},{y:.03,hx:.036,hz:.01}]),t.pop(),t.setColor(K.suitDark),t.loft([{y:.264,rx:.092,rz:.086,color:bD(K.suitDark,K.suit,.25)},{y:.212,rx:.214,rz:.158,cz:-.006,color:K.suitDark},{y:.122,rx:.288,rz:.205,cz:-.014}],{sides:9,shape:(e,t,n)=>{if(e!==2)return;let r=t%2==1;n.y+=r?-.05-t%3*.012:.014;let i=r?.93:1.03;n.x*=i,n.z=(n.z+.014)*i-.014}}),t.push().translate(.218,.232,0).rotate(0,0,-.35).setColor(K.pack),t.loft([{y:-.035,rx:.078,rz:.074},{y:.018,rx:.062,rz:.06},{y:.046,rx:.02,rz:.02}],{sides:5,capEnd:!0}),t.pop(),t.push().translate(0,0,-.2),t.setColor(K.pack),t.boxLoft([{y:-.03,hx:.108,hz:.062},{y:.05,hx:.136,hz:.086},{y:.235,hx:.13,hz:.082,color:bD(K.pack,K.helmet,.45)},{y:.305,hx:.1,hz:.06}]);for(let e of gD)t.push().translate(e*.152,.075,0).setColor(bD(K.pack,K.suitDark,.35)),t.boxLoft([{y:-.055,hx:.024,hz:.048},{y:.06,hx:.03,hz:.055},{y:.075,hx:.022,hz:.045,color:K.strap}]),t.pop();t.push().translate(0,.368,.004).rotate(0,0,Math.PI/2);let n=bD(K.suit,0xb9ad98,.45);t.setColor(n),t.loft([{y:-.185,rx:.05,rz:.05,color:n},{y:-.17,rx:.06,rz:.06,color:n},{y:-.105,rx:.063,rz:.063,color:K.strap},{y:-.075,rx:.06,rz:.06,color:n},{y:.075,rx:.063,rz:.063,color:K.strap},{y:.105,rx:.06,rz:.06,color:n},{y:.17,rx:.06,rz:.06,color:n},{y:.185,rx:.05,rz:.05}],{sides:6,capStart:!0,capEnd:!0}),t.pop(),t.pop(),t.setColor(K.scarf),t.loft([{y:.23,rx:.108,rz:.1,cz:.012},{y:.262,rx:.12,rz:.11,cz:.014},{y:.3,rx:.098,rz:.092,cz:.01}],{sides:7,phase:.3}),t.quad(yD(-.078,.25,.112),yD(.07,.252,.114),yD(.05,.19,.134),yD(-.03,.15,.137)),t.push().translate(.072,.256,-.094),t.loft([{y:-.035,rx:.012,rz:.012},{y:-.005,rx:.04,rz:.034},{y:.03,rx:.014,rz:.014}],{sides:5,capStart:!0,capEnd:!0}),t.pop(),this.addMesh(this.chest,t),this.chest.add(this.antenna),this.antenna.position.set(-.1,.29,-.245);let r=new hD(41);r.setColor(K.helmet),r.boxLoft([{y:-.02,hx:.016,hz:.016},{y:.035,hx:.012,hz:.012}]),r.loft([{y:.03,rx:.009,rz:.009},{y:.5,rx:.005,rz:.005}],{sides:3}),r.setColor(K.strap),r.loft([{y:.49,rx:.003,rz:.003},{y:.515,rx:.017,rz:.017},{y:.545,rx:.003,rz:.003}],{sides:4}),this.addMesh(this.antenna,r);let i=new gi;i.position.set(.078,.25,-.118),i.rotation.y=.35,this.chest.add(i),this.chains.push({anchor:i,segments:7,segmentLength:.1,widthRoot:.1,widthTip:.05,colorRoot:K.scarf,colorTip:bD(K.scarf,5903890,.45),drag:3.2,gravity:4.6});let a=new gi;a.position.set(.05,.243,-.122),a.rotation.y=-.4,this.chest.add(a),this.chains.push({anchor:a,segments:4,segmentLength:.085,widthRoot:.075,widthTip:.04,colorRoot:bD(K.scarf,5903890,.2),colorTip:bD(K.scarf,5903890,.5),drag:2.8,gravity:5.4})}buildHead(){let e=new hD(51),t=_D.helmetY;e.setColor(K.suitDark),e.loft([{y:-.025,rx:.07,rz:.07},{y:.05,rx:.088,rz:.092}],{sides:6}),e.push().translate(0,t,.005).scale(vD,vD*.98,vD),e.setColor(K.helmet),e.loft([{y:-.125,rx:.085,rz:.095,cz:-.01},{y:-.07,rx:.14,rz:.15},{y:0,rx:.155,rz:.168,cz:-.004},{y:.075,rx:.14,rz:.152,cz:-.01},{y:.128,rx:.085,rz:.098,cz:-.018}],{sides:8,phase:Math.PI/8,capStart:!0,capEnd:!0});let n=[{y:.14,rx:.098,rz:.112},{y:.082,rx:.154,rz:.168},{y:0,rx:.171,rz:.186},{y:-.08,rx:.16,rz:.172},{y:-.155,rx:.128,rz:.142}],r=[];for(let e=0;e<n.length;e++){let t=n[e],i=[];for(let r=0;r<=7;r++){let a=yn.degToRad(92+176*r/7),o=e===n.length-1?r%2==0?-.03:.012:0;i.push(yD(Math.sin(a)*t.rx,t.y+o,Math.cos(a)*t.rz-.014))}r.push(i)}let i=bD(K.suit,K.suitDark,.3);e.setColor(i),e.polyLoft(r,{closed:!1}),e.fan(r[0],i),e.push().translate(0,-.088,.118).setColor(K.pack),e.boxLoft([{y:-.032,hx:.04,hz:.026},{y:0,hx:.05,hz:.034},{y:.03,hx:.04,hz:.02}]),e.pop(),e.push().translate(.158,-.005,-.02).setColor(K.strap),e.boxLoft([{y:-.04,hx:.018,hz:.034},{y:.04,hx:.018,hz:.028}]),e.setColor(K.helmet),e.loft([{y:.04,rx:.006,rz:.006,cz:-.01},{y:.15,rx:.004,rz:.004,cz:-.02}],{sides:3}),e.pop(),e.pop(),this.addMesh(this.head,e);let a=new hD(52);a.jitter=0;let o=[{y:-.058,rx:.156,rz:.172},{y:.002,rx:.167,rz:.187},{y:.062,rx:.155,rz:.17}],s=[];for(let e of o){let n=[];for(let r=0;r<=6;r++){let i=yn.degToRad(-74+148*r/6);n.push(yD(Math.sin(i)*e.rx*vD,t+e.y*vD*.98,Math.cos(i)*e.rz*vD+.005))}s.push(n)}a.polyLoft(s,{closed:!1}),this.addMesh(this.head,a,this.visorMaterial)}buildArms(){for(let e=0;e<2;e++){let t=gD[e],n=new hD(61+e);n.setColor(K.suit),n.loft([{y:.035,rx:.068,rz:.072},{y:-.12,rx:.062,rz:.066},{y:-.27,rx:.052,rz:.056}],{sides:5,capStart:!0,capEnd:!0}),e===1&&n.loft([{y:-.08,rx:.068,rz:.072,color:K.strap},{y:-.112,rx:.066,rz:.07}],{sides:5}),this.addMesh(this.upArm[e],n);let r=new hD(63+e);r.setColor(K.suit),r.loft([{y:0,rx:.052,rz:.056},{y:-.13,rx:.05,rz:.053,color:K.strap},{y:-.16,rx:.063,rz:.065,color:K.suitDark},{y:-.25,rx:.048,rz:.05}],{sides:5,capStart:!0}),r.setColor(K.suitDark),r.loft([{y:-.25,rx:.05,rz:.036},{y:-.3,rx:.056,rz:.038},{y:-.35,rx:.034,rz:.024}],{sides:4,phase:Math.PI/4,capEnd:!0}),e===0&&(r.push().translate(t*.053,-.085,0).setColor(K.pack),r.boxLoft([{y:-.04,hx:.012,hz:.03},{y:.04,hx:.012,hz:.028}]),r.pop()),this.addMesh(this.lowArm[e],r)}}buildLegs(){for(let e=0;e<2;e++){let t=gD[e],n=new hD(71+e);n.setColor(K.suitDark),n.loft([{y:.03,rx:.086,rz:.094},{y:-.2,rx:.075,rz:.082},{y:-.43,rx:.06,rz:.064}],{sides:6,phase:Math.PI/6,capStart:!0,capEnd:!0}),e===0&&(n.push().translate(t*.081,-.17,0).setColor(bD(K.suit,K.suitDark,.4)),n.boxLoft([{y:-.06,hx:.02,hz:.045},{y:.045,hx:.022,hz:.05},{y:.058,hx:.018,hz:.044,color:K.strap}]),n.pop()),this.addMesh(this.upLeg[e],n);let r=new hD(73+e);r.setColor(K.suitDark),r.loft([{y:0,rx:.06,rz:.064},{y:-.13,rx:.064,rz:.073,cz:-.008},{y:-.23,rx:.056,rz:.06}],{sides:6,phase:Math.PI/6,capStart:!0}),r.setColor(K.helmet),r.loft([{y:-.19,rx:.08,rz:.084,color:K.strap},{y:-.23,rx:.077,rz:.081,color:K.helmet},{y:-.31,rx:.07,rz:.076,color:K.strap},{y:-.335,rx:.07,rz:.075,color:K.helmet},{y:-.43,rx:.062,rz:.068}],{sides:6,phase:Math.PI/6,capStart:!0,capEnd:!0}),r.push().translate(0,-.005,.056).setColor(K.strap),r.loft([{y:-.06,rx:.042,rz:.018},{y:0,rx:.055,rz:.03},{y:.05,rx:.04,rz:.016}],{sides:5,capStart:!0,capEnd:!0}),r.pop(),this.addMesh(this.lowLeg[e],r);let i=new hD(75+e);i.setColor(K.helmet);let a=-_D.ankle;i.polyLoft([[yD(-.058,a,-.088),yD(.058,a,-.088),yD(.07,a,.04),yD(.05,a,.19),yD(-.05,a,.19),yD(-.07,a,.04)],[yD(-.06,a+.032,-.09),yD(.06,a+.032,-.09),yD(.072,a+.032,.04),yD(.052,a+.024,.195),yD(-.052,a+.024,.195),yD(-.072,a+.032,.04)],[yD(-.055,.008,-.074),yD(.055,.008,-.074),yD(.06,.004,.045),yD(.04,-.036,.17),yD(-.04,-.036,.17),yD(-.06,.004,.045)]],{capStart:!0,capEnd:!0,colors:[bD(K.helmet,0,.35),K.helmet]}),this.addMesh(this.foot[e],i)}}buildCoat(){let e=[{az:.56,len:.33,top:.17,bottom:.12,dark:!1},{az:-.56,len:.36,top:.17,bottom:.11,dark:!0},{az:1.42,len:.42,top:.19,bottom:.14,dark:!0},{az:-1.42,len:.4,top:.19,bottom:.13,dark:!1,chain:!0},{az:2.36,len:.47,top:.2,bottom:.14,dark:!1,chain:!0},{az:-2.36,len:.45,top:.2,bottom:.15,dark:!0,chain:!0},{az:Math.PI,len:.52,top:.2,bottom:.14,dark:!1}],t=K.suit,n=bD(K.suit,K.suitDark,.75),r=bD(K.suitDark,2762275,.35);e.forEach((e,i)=>{let a=new _i;a.rotation.order=`YXZ`,a.position.set(Math.sin(e.az)*.148,.062,Math.cos(e.az)*.116);let o=.2+i%3*.025;a.rotation.set(-o,e.az,0),this.hips.add(a);let s=e.dark?n:t,c=e.dark?t:n,l=new hD(81+i),u=e.len,d=e.top*.5,f=(e.top+e.bottom)*.27,p=e.bottom*.5,m=i%2==0?1:-1,h=yD(-d,0,0),g=yD(d,0,0),_=yD(-f,-u*.52,.016),v=yD(f,-u*.5,.016),y=yD(-p,-u*(m>0?.9:.8),.004),b=yD(p*.15*m,-u,0),x=yD(p,-u*(m>0?.8:.92),.004);l.setColor(s),l.quad(h,g,v,_),l.setColor(bD(s,r,.45)),l.tri(_,v,b),l.tri(_,b,y),l.tri(v,x,b);let S=u*(.42+i%2*.1);if(l.setColor(c),l.quad(yD(-d*.82,.004,.014),yD(d*.82,.004,.014),yD(f*.8,-S*.75,.03),yD(-f*.86,-S,.03)),this.addMesh(a,l),this.panels.push({group:a,azimuth:e.az,rest:o,flare:o}),e.chain){let t=new gi;t.position.set(p*.15*m,-u*.9,.002),a.add(t),this.chains.push({anchor:t,segments:5,segmentLength:.052+i%3*.007,widthRoot:e.bottom*.8,widthTip:.05,colorRoot:bD(s,r,.5),colorTip:r,drag:1.5,gravity:8.5})}})}},X={HIP_X:0,HIP_Y:1,HIP_Z:2,HIP_PITCH:3,HIP_YAW:4,HIP_ROLL:5,SPINE_PITCH:6,SPINE_YAW:7,SPINE_ROLL:8,CHEST_PITCH:9,CHEST_YAW:10,CHEST_ROLL:11,HEAD_PITCH:12,HEAD_YAW:13,HEAD_ROLL:14,ARM:15,FOOT:31,TILT:39,COUNT:40},Z={PITCH:0,ABDUCT:1,TWIST:2,ELBOW:3,IK:4,HX:5,HY:6,HZ:7},Q={X:0,Y:1,Z:2,PITCH:3},SD=()=>new Float32Array(X.COUNT);function CD(e,t,n,r){for(let i=0;i<X.COUNT;i++)e[i]=t[i]+(n[i]-t[i])*r;return e}var wD=X.ARM,TD=X.ARM+8,ED=X.FOOT,eO=X.FOOT+4,tO={x:.27,y:.76,z:.03};function nO(){let e=SD();return e[X.HIP_Y]=_D.standHip,e[wD+Z.ABDUCT]=.1,e[TD+Z.ABDUCT]=.1,e[wD+Z.ELBOW]=.25,e[TD+Z.ELBOW]=.25,e[wD+Z.HX]=tO.x,e[wD+Z.HY]=tO.y,e[wD+Z.HZ]=tO.z,e[TD+Z.HX]=-tO.x,e[TD+Z.HY]=tO.y,e[TD+Z.HZ]=tO.z,e[ED+Q.X]=.105,e[eO+Q.X]=-.105,e}var rO=(()=>{let e=nO();return e[X.HIP_X]=0,e[X.HIP_Y]=.145,e[X.HIP_Z]=.08,e[X.HIP_PITCH]=1.5,e[X.SPINE_PITCH]=-.05,e[X.CHEST_PITCH]=-.08,e[X.HEAD_PITCH]=.15,e[X.HEAD_YAW]=.95,e[wD+Z.IK]=1,e[wD+Z.HX]=.4,e[wD+Z.HY]=.07,e[wD+Z.HZ]=.62,e[TD+Z.IK]=1,e[TD+Z.HX]=-.27,e[TD+Z.HY]=.07,e[TD+Z.HZ]=.96,e[ED+Q.X]=.12,e[ED+Q.Y]=0,e[ED+Q.Z]=-.74,e[ED+Q.PITCH]=2.6,e[eO+Q.X]=-.2,e[eO+Q.Y]=0,e[eO+Q.Z]=-.64,e[eO+Q.PITCH]=2.4,e[X.TILT]=1,e})(),iO=(()=>{let e=nO();return e[X.HIP_Y]=.26,e[X.HIP_Z]=0,e[X.HIP_PITCH]=1,e[X.SPINE_PITCH]=-.12,e[X.CHEST_PITCH]=-.15,e[X.HEAD_PITCH]=-.4,e[X.HEAD_YAW]=.25,e[wD+Z.IK]=1,e[wD+Z.HX]=.27,e[wD+Z.HY]=.07,e[wD+Z.HZ]=.44,e[TD+Z.IK]=1,e[TD+Z.HX]=-.25,e[TD+Z.HY]=.07,e[TD+Z.HZ]=.4,e[ED+Q.X]=.12,e[ED+Q.Z]=-.77,e[ED+Q.PITCH]=1.45,e[eO+Q.X]=-.14,e[eO+Q.Z]=-.75,e[eO+Q.PITCH]=1.45,e[X.TILT]=.6,e})(),aO=(()=>{let e=nO();return e[X.HIP_Y]=.5,e[X.HIP_Z]=-.05,e[X.HIP_PITCH]=.22,e[X.SPINE_PITCH]=.12,e[X.CHEST_PITCH]=.1,e[X.HEAD_PITCH]=-.2,e[X.HEAD_YAW]=-.2,e[wD+Z.IK]=1,e[wD+Z.HX]=.12,e[wD+Z.HY]=.56,e[wD+Z.HZ]=.36,e[TD+Z.IK]=0,e[TD+Z.PITCH]=.12,e[TD+Z.ABDUCT]=.14,e[TD+Z.ELBOW]=.35,e[TD+Z.HX]=-.25,e[TD+Z.HY]=.07,e[TD+Z.HZ]=.4,e[ED+Q.X]=.11,e[ED+Q.Z]=.3,e[ED+Q.PITCH]=0,e[eO+Q.X]=-.11,e[eO+Q.Z]=-.55,e[eO+Q.PITCH]=1.35,e[X.TILT]=.2,e})(),oO=(()=>{let e=nO();return e[X.HIP_Y]=.5,e[X.HIP_Z]=-.05,e[X.HIP_PITCH]=.2,e[X.SPINE_PITCH]=.1,e[X.CHEST_PITCH]=.08,e[X.HEAD_PITCH]=.14,e[wD+Z.IK]=1,e[wD+Z.HX]=.12,e[wD+Z.HY]=.56,e[wD+Z.HZ]=.36,e[TD+Z.PITCH]=.1,e[TD+Z.ABDUCT]=.12,e[TD+Z.ELBOW]=.3,e[ED+Q.X]=.11,e[ED+Q.Z]=.3,e[eO+Q.X]=-.11,e[eO+Q.Z]=-.55,e[eO+Q.PITCH]=1.35,e})(),sO=(()=>{let e=nO();return e[X.HIP_Y]=.64,e[X.HIP_Z]=.03,e[X.HIP_PITCH]=.32,e[X.SPINE_PITCH]=.2,e[X.CHEST_PITCH]=.15,e[X.CHEST_YAW]=.2,e[X.HEAD_PITCH]=.08,e[X.HEAD_YAW]=-.12,e[wD+Z.PITCH]=-.3,e[wD+Z.ABDUCT]=.16,e[wD+Z.ELBOW]=.9,e[TD+Z.IK]=1,e[TD+Z.HX]=-.08,e[TD+Z.HY]=.66,e[TD+Z.HZ]=.6,e[ED+Q.X]=.11,e[ED+Q.Z]=.24,e[eO+Q.X]=-.11,e[eO+Q.Z]=-.26,e[eO+Q.PITCH]=.5,e})(),cO={x:-.2,y:.99,z:.25},lO={x:-.2,y:_D.standHip+_D.spineOffset+_D.chestOffset+_D.shoulderY+.03,z:.02},uO=.8,dO={strideBase:.4,strideLinear:.62,strideQuadratic:-.021,maxStanceTravel:.66,maxDuty:.62,frontShare:.42},fO=(_D.upLeg+_D.lowLeg)*.997,pO=new R,mO=new R,hO=new R,gO=new R,_O=new R,vO=new gr;function yO(e,t,n,r,i,a,o){let s=pO.subVectors(t,e),c=s.length();c<1e-5?(s.set(0,-1,0),c=1e-5):s.multiplyScalar(1/c),c=H(c,Math.abs(r-i)+.02,(r+i)*.999);let l=H((r*r+c*c-i*i)/(2*r*c),-1,1),u=H((r*r+i*i-c*c)/(2*r*i),-1,1),d=Math.acos(l),f=Math.PI-Math.acos(u),p=mO.copy(n).addScaledVector(s,-n.dot(s));p.lengthSq()<1e-6&&(p.set(1,0,0).addScaledVector(s,-s.x),p.lengthSq()<1e-6&&p.set(0,0,1).addScaledVector(s,-s.z)),p.normalize();let m=Math.cos(d),h=Math.sin(d);return gO.copy(s).multiplyScalar(-m).addScaledVector(p,-h),_O.copy(p).multiplyScalar(m*a).addScaledVector(s,-h*a),hO.crossVectors(gO,_O),vO.makeBasis(hO,gO,_O),o.setFromRotationMatrix(vO),f}var bO=class{params={time:0,speed:0,distance:0,turnRate:0,accel:0,heading:0,confidence:.3,windX:0,windZ:0,shield:0,shieldSide:1,lookYaw:0,lookPitch:0,lookSpeed:5,action:`none`,actionTime:0,stumble:0,stumbleSide:1,reachX:sO[X.ARM+8+Z.HX],reachY:sO[X.ARM+8+Z.HY],reachZ:sO[X.ARM+8+Z.HZ]};onStep=null;footWorld=[new R,new R];phase=.6;gaitWeight=0;runBlend=0;rig;idle=SD();gait=SD();loco=SD();final=SD();reach=SD();speedSm=0;leanSm=0;accelSm=0;windPitch=0;windRoll=0;lookYaw=0;lookPitch=0;slopePitch=0;slopeRoll=0;ground=[0,0];shieldW=[0,0];antennaX=0;antennaZ=0;antennaVX=0;antennaVZ=0;snapNext=!0;normal=new R(0,1,0);v1=new R;v2=new R;v3=new R;pole=new R;chestOrigin=new R;q1=new bn;q2=new bn;qChest=new bn;qInv=new bn;euler=new Er;constructor(e){this.rig=e,this.reach.set(sO)}snap(){this.snapNext=!0,this.phase=.6,this.gaitWeight=0,this.speedSm=0,this.leanSm=0,this.accelSm=0,this.antennaVX=0,this.antennaVZ=0}update(e,t,n){let r=this.params,i=this.snapNext;this.snapNext=!1;let a=U(r.confidence),o=1-a;this.speedSm=i?r.speed:f0(this.speedSm,r.speed,12,e);let s=Math.min(this.speedSm,7.5),c=(dO.strideBase+dO.strideLinear*s+dO.strideQuadratic*s*s)*W(.86,1,a),l=Math.min(dO.maxDuty*c,dO.maxStanceTravel*W(.9,1,a)),u=l/c,d=G(2.4,5.4,s);this.runBlend=d;let f=r.action===`none`?G(.06,.45,s):0;if(this.gaitWeight=i?f:f0(this.gaitWeight,f,f>this.gaitWeight?14:9,e),this.gaitWeight<.02&&r.speed<.04)this.phase=.6;else{let e=this.phase,t=e+r.distance/c,n=!1;t>=1&&(t-=Math.floor(t),n=!0);let i=e<.5&&t>=.5;this.phase=t,this.onStep&&this.gaitWeight>.35&&r.action===`none`&&(n&&(this.antennaVX+=.5+d,this.onStep(0)),i&&(this.antennaVX+=.5+d,this.onStep(1)))}this.leanSm=f0(this.leanSm,H(-r.turnRate*s*.016,-.2,.2),6,e),this.accelSm=f0(this.accelSm,H(r.accel*.016,-.12,.14),6,e),this.writeIdle(this.idle,r.time,o),this.gaitWeight>.001?(this.writeGait(this.gait,c,l,u,d,a),CD(this.loco,this.idle,this.gait,this.gaitWeight)):this.loco.set(this.idle);let p=this.final;this.writeAction(p,r.action,r.actionTime);let m=1-U(p[X.TILT]);if(r.stumble>.001){let e=r.stumble,t=r.stumbleSide;p[X.HIP_Y]-=.1*e,p[X.HIP_PITCH]+=.24*e,p[X.HIP_ROLL]+=.1*e*t,p[X.SPINE_PITCH]+=.3*e,p[X.CHEST_PITCH]+=.24*e,p[X.CHEST_ROLL]-=.08*e*t,p[X.HEAD_PITCH]-=.32*e;for(let n=0;n<2;n++){let r=X.ARM+n*8;p[r+Z.PITCH]=W(p[r+Z.PITCH],-.75,e*.8),p[r+Z.ABDUCT]+=(n===(t>0?0:1)?.9:.55)*e,p[r+Z.ELBOW]=W(p[r+Z.ELBOW],.5,e*.7)}}this.lookYaw=i?r.lookYaw:f0(this.lookYaw,r.lookYaw,r.lookSpeed,e),this.lookPitch=i?r.lookPitch:f0(this.lookPitch,r.lookPitch,r.lookSpeed,e),p[X.HEAD_YAW]+=this.lookYaw*.6*m,p[X.CHEST_YAW]+=this.lookYaw*.25*m,p[X.SPINE_YAW]+=this.lookYaw*.15*m,p[X.HEAD_PITCH]+=this.lookPitch*.75*m,p[X.CHEST_PITCH]+=this.lookPitch*.15*m;let h=G(3.5,10,Math.hypot(r.windX,r.windZ))*.02;this.windPitch=f0(this.windPitch,-r.windZ*h,3,e),this.windRoll=f0(this.windRoll,r.windX*h,3,e);let g=this.windPitch*m,_=this.windRoll*m;p[X.HIP_PITCH]+=g*.5,p[X.SPINE_PITCH]+=g*.5,p[X.HIP_ROLL]+=_*.5,p[X.SPINE_ROLL]+=_*.5,p[X.HIP_Z]+=g*.3,p[X.HIP_X]-=_*.3;let v=U(r.shield)*m;for(let t=0;t<2;t++){let n=t===r.shieldSide?v:0;this.shieldW[t]=i?n:f0(this.shieldW[t],n,n>this.shieldW[t]?6:3,e)}let y=Math.max(this.shieldW[0],this.shieldW[1]);y>.001&&(p[X.HEAD_PITCH]+=.16*y,p[X.CHEST_PITCH]+=.07*y,p[X.SPINE_PITCH]+=.05*y,p[X.HEAD_YAW]+=H(r.windX*.05,-.3,.3)*y);let b=r.heading,x=Math.cos(b),S=Math.sin(b),C=n.normalAt(t.x,t.z,this.normal),w=C.x*x-C.z*S,T=C.x*S+C.z*x,E=Math.max(C.y,.2),D=H(Math.atan2(T,E),-.7,.7),O=H(-Math.atan2(w,E),-.7,.7);this.slopePitch=i?D:f0(this.slopePitch,D,10,e),this.slopeRoll=i?O:f0(this.slopeRoll,O,10,e),p[X.HIP_PITCH]-=this.slopePitch*.28*m*this.gaitWeight;let k=1/0,A=-1/0;for(let e=0;e<2;e++){let r=X.FOOT+e*4,i=p[r+Q.X],a=p[r+Q.Z],o=t.x+i*x+a*S,s=t.z-i*S+a*x,c=n.heightAt(o,s),l=H(c-t.y,-.5,.5);this.ground[e]=l,this.footWorld[e].set(o,c,s),p[r+Q.Y]+=l*m,l<k&&(k=l),l>A&&(A=l)}p[X.HIP_Y]+=(k*.8+A*.2)*m,this.apply(p,m),this.animateCoat(e,p,s,i),this.animateAntenna(e,s,i)}writeIdle(e,t,n){let r=Math.sin(t*1.38),i=(Math.sin(t*.41+.6)+.35*Math.sin(t*.97))/1.35;e[X.HIP_X]=.02*i,e[X.HIP_Y]=_D.standHip-.014*n+.004*r,e[X.HIP_Z]=-.01-.012*n,e[X.HIP_PITCH]=.02+.05*n,e[X.HIP_YAW]=0,e[X.HIP_ROLL]=.028*i,e[X.SPINE_PITCH]=.03+.1*n+.012*r,e[X.SPINE_YAW]=0,e[X.SPINE_ROLL]=-.03*i,e[X.CHEST_PITCH]=.02+.11*n-.022*r,e[X.CHEST_YAW]=0,e[X.CHEST_ROLL]=-.01*i,e[X.HEAD_PITCH]=-.03+.07*n+.008*r,e[X.HEAD_YAW]=0,e[X.HEAD_ROLL]=.012*i;for(let t=0;t<2;t++){let i=gD[t],a=X.ARM+t*8;e[a+Z.PITCH]=.05-.02*r-.06*n,e[a+Z.ABDUCT]=.1+.012*r-.035*n,e[a+Z.TWIST]=.12*n,e[a+Z.ELBOW]=.22+.34*n,e[a+Z.IK]=0,e[a+Z.HX]=i*tO.x,e[a+Z.HY]=tO.y,e[a+Z.HZ]=tO.z;let o=X.FOOT+t*4;e[o+Q.X]=i*.105,e[o+Q.Y]=0,e[o+Q.Z]=t===0?.035:-.03,e[o+Q.PITCH]=0}e[X.TILT]=0}writeGait(e,t,n,r,i,a){let o=1-a,s=this.phase,c=U(n/.6),l=dO.frontShare*n,u=W(-.32,-.06,i),d=W(.55,.85,i),f=W(.07,.2,i)*(.35+.65*c),p=W(.095,.06,i);for(let t=0;t<2;t++){let a=s+t*.5;a>=1&&--a;let o=X.FOOT+t*4,m,h,g;if(a<r){let e=a/r;m=l-n*e,h=0,g=e<.18?u*(1-e/.18):e>.6?d*G(.6,1,e):0}else{let e=(a-r)/(1-r),t=e*e*(3-2*e);m=l-n+n*t,h=f*Math.sin(Math.PI*e**+W(1,.72,i)),g=W(d,u,t)+i*.55*Math.sin(Math.PI*e)}e[o+Q.X]=gD[t]*p,e[o+Q.Y]=h,e[o+Q.Z]=m,e[o+Q.PITCH]=g*c}let m=Math.cos(V*s-.25),h=Math.cos(V*(s-r*.5)),g=Math.cos(2*V*(s-r*.5)),_=this.leanSm;e[X.HIP_X]=.022*(1-.6*i)*h*c,e[X.HIP_Y]=_D.standHip-.012-.03*i-.012*o+W(.018,-.04,i)*g*c,e[X.HIP_Z]=.02*i,e[X.HIP_PITCH]=.05+.11*i+.05*o+this.accelSm,e[X.HIP_YAW]=-.1*m*c,e[X.HIP_ROLL]=.045*(1-.5*i)*h*c+_*.4,e[X.SPINE_PITCH]=.04+.07*i+.08*o,e[X.SPINE_YAW]=.1*m*c,e[X.SPINE_ROLL]=-.04*(1-.5*i)*h*c+_*.3,e[X.CHEST_PITCH]=.03+.07*i+.09*o;let v=.09*m*c*(.6+.6*i);e[X.CHEST_YAW]=v,e[X.CHEST_ROLL]=_*.3,e[X.HEAD_PITCH]=-.05-.1*i+.06*o,e[X.HEAD_YAW]=-v*.9,e[X.HEAD_ROLL]=-_*.35;let y=W(.4,.75,i)*(.7+.3*a)*c;for(let t=0;t<2;t++){let n=gD[t],r=X.ARM+t*8,a=m*n;e[r+Z.PITCH]=y*a+.15*i-.05*o,e[r+Z.ABDUCT]=.1+.07*i-.03*o,e[r+Z.TWIST]=.15*i+.1*o,e[r+Z.ELBOW]=W(.35,1.45,i)+.3*o*(1-i)+(.3+.3*i)*Math.max(0,-a)*c,e[r+Z.IK]=0,e[r+Z.HX]=n*tO.x,e[r+Z.HY]=tO.y,e[r+Z.HZ]=tO.z}e[X.TILT]=0}writeAction(e,t,n){let r=this.loco,i=X.FOOT,a=X.FOOT+4,o=X.ARM+8;switch(t){case`lying`:e.set(rO);return;case`wake`:if(n<1){e.set(rO);let t=G(.45,1,n);e[X.HEAD_YAW]-=.18*t,e[X.HEAD_PITCH]-=.12*t,e[o+Z.HY]+=.035*Math.sin(Math.PI*t),e[o+Z.HZ]-=.05*t}else if(n<2.3){let t=g0((n-1)/1.3);CD(e,rO,iO,t);let r=1-t;e[X.HEAD_YAW]-=.18*r,e[X.HEAD_PITCH]-=.12*r,e[o+Z.HZ]-=.05*r}else if(n<2.55)e.set(iO),e[X.HIP_Y]+=.008*Math.sin((n-2.3)/.25*Math.PI);else if(n<3.4){let t=(n-2.55)/.85;CD(e,iO,aO,g0(t)),e[i+Q.Y]+=.07*Math.sin(Math.PI*t)}else if(n<3.6)e.set(aO),e[X.HEAD_PITCH]-=.06*Math.sin((n-3.4)/.2*Math.PI);else if(n<4.4){let t=(n-3.6)/.8;CD(e,aO,r,g0(t));let i=Math.sin(Math.PI*t);e[a+Q.Y]+=.09*i,e[X.HIP_PITCH]+=.14*i,e[X.SPINE_PITCH]+=.08*i}else e.set(r);return;case`inspect`:{let t=this.reach,i=this.params;t[o+Z.HX]=i.reachX,t[o+Z.HY]=i.reachY,t[o+Z.HZ]=i.reachZ;let a=U((.75-i.reachY)/.5);if(t[X.HIP_Y]=W(.74,.58,a),t[X.HIP_PITCH]=W(.2,.36,a),t[X.SPINE_PITCH]=W(.1,.22,a),n<.5)CD(e,r,t,g0(n/.5));else if(n<1.1){e.set(t);let r=Math.sin((n-.5)/.6*Math.PI);e[o+Z.HZ]+=.03*r,e[X.HEAD_PITCH]+=.05*r}else CD(e,t,r,g0(U((n-1.1)/.5)));return}case`kneel`:{let t=oO;if(n<.8){let o=n/.8;CD(e,r,t,g0(o));let s=Math.sin(Math.PI*o);e[i+Q.Y]+=.055*s,e[a+Q.Y]+=.03*s}else if(n<3.25){e.set(t);let r=Math.sin((n-.8)*1.5);e[X.HIP_Y]+=.006*r,e[X.CHEST_PITCH]-=.015*r,e[X.HEAD_PITCH]+=.05*Math.sin((n-.8)*.9)}else{let i=U((n-3.25)/.75);CD(e,t,r,g0(i));let o=Math.sin(Math.PI*i);e[a+Q.Y]+=.09*o,e[X.HIP_PITCH]+=.14*o,e[X.SPINE_PITCH]+=.08*o}return}case`reach`:{let t=this.reach,s=this.params;if(t.set(r),t[X.HIP_Y]+=.05,t[X.HIP_PITCH]-=.03,t[X.SPINE_PITCH]-=.07,t[X.CHEST_PITCH]-=.12,t[X.CHEST_ROLL]-=.1,t[X.CHEST_YAW]+=.12,t[X.HEAD_PITCH]=-.5,t[X.HEAD_YAW]=-.12,t[i+Q.PITCH]=.32,t[a+Q.PITCH]=.4,t[X.ARM+Z.PITCH]=.12,t[X.ARM+Z.ABDUCT]=.3,t[X.ARM+Z.ELBOW]=.2,t[o+Z.IK]=1,t[o+Z.HX]=s.reachX,t[o+Z.HY]=s.reachY,t[o+Z.HZ]=s.reachZ,n<.7)CD(e,r,t,g0(n/.7));else if(n<2.2){e.set(t);let r=n-.7,i=Math.sin(Math.PI*U(r/1.5));e[o+Z.HX]+=.022*Math.sin(r*9)*i,e[o+Z.HY]+=.016*Math.sin(r*7+1)*i}else CD(e,t,r,g0(U((n-2.2)/.8)));return}case`raise-hand`:{let t=this.reach,i=this.params;if(t.set(r),t[X.CHEST_PITCH]-=.05,t[X.CHEST_YAW]+=.1,t[X.HEAD_PITCH]-=.06,t[X.HEAD_YAW]-=.14,t[o+Z.IK]=1,t[o+Z.HX]=i.reachX,t[o+Z.HY]=i.reachY,t[o+Z.HZ]=i.reachZ,n<.8)CD(e,r,t,g0(n/.8));else if(n<2.8){e.set(t);let r=n-.8,a=Math.sin(Math.PI*U(r/2)),s=H(Math.hypot(i.windX,i.windZ)/8,.25,1);e[o+Z.HY]+=.03*Math.sin(r*2.3)*a*s,e[o+Z.HX]+=.02*Math.sin(r*1.7+.8)*a*s,e[X.HEAD_PITCH]-=.1*a}else CD(e,t,r,g0(U((n-2.8)/.7)));return}default:e.set(r)}}apply(e,t){let n=this.rig,r=1-t,i=this.params.heading,a=Math.cos(i),o=Math.sin(i);if(r>.001){let e=this.normal;this.v1.set(e.x*a-e.z*o,e.y,e.x*o+e.z*a).normalize(),this.q1.setFromUnitVectors(this.v2.set(0,1,0),this.v1),n.tilt.quaternion.identity().slerp(this.q1,r)}else n.tilt.quaternion.identity();n.hips.position.set(e[X.HIP_X],e[X.HIP_Y],e[X.HIP_Z]),n.hips.rotation.set(e[X.HIP_PITCH],e[X.HIP_YAW],e[X.HIP_ROLL]);let s=n.hips.quaternion;for(let t=0;t<2;t++){let n=X.FOOT+t*4,r=this.v1.set(gD[t]*_D.hipHalf,0,0).applyQuaternion(s),i=e[n+Q.Y]+this.ankleHeight(e[n+Q.PITCH]),a=e[n+Q.X]-(e[X.HIP_X]+r.x),o=e[n+Q.Z]-(e[X.HIP_Z]+r.z),c=i-r.y+Math.sqrt(Math.max(fO*fO-a*a-o*o,4e-4));e[X.HIP_Y]>c&&(e[X.HIP_Y]=c)}n.hips.position.y=e[X.HIP_Y],n.spine.rotation.set(e[X.SPINE_PITCH],e[X.SPINE_YAW],e[X.SPINE_ROLL]),n.chest.rotation.set(e[X.CHEST_PITCH],e[X.CHEST_YAW],e[X.CHEST_ROLL]),n.head.rotation.set(e[X.HEAD_PITCH],e[X.HEAD_YAW],e[X.HEAD_ROLL]);let c=G(.75,1,r),l=this.qInv.copy(s).invert();for(let r=0;r<2;r++){let i=gD[r],a=X.FOOT+r*4,o=e[a+Q.PITCH],u=this.v1.set(e[a+Q.X]-e[X.HIP_X],e[a+Q.Y]+this.ankleHeight(o)-e[X.HIP_Y],e[a+Q.Z]-e[X.HIP_Z]).applyQuaternion(l),d=this.v2.set(i*_D.hipHalf,0,0),f=this.pole.set(i*(.12+1.6*c),0,1-.9*c).normalize(),p=n.upLeg[r],m=yO(d,u,f,_D.upLeg,_D.lowLeg,1,p.quaternion);n.lowLeg[r].rotation.set(m,0,0);let h=(1-U((e[a+Q.Y]-this.ground[r]*t)/.1))*t;this.euler.set(o+this.slopePitch*h,0,this.slopeRoll*h,`ZXY`);let g=this.q1.setFromEuler(this.euler),_=this.q2.copy(s).multiply(p.quaternion).multiply(n.lowLeg[r].quaternion);n.foot[r].quaternion.copy(_.invert()).multiply(g)}let u=this.qChest.copy(s).multiply(n.spine.quaternion).multiply(n.chest.quaternion);this.chestOrigin.set(0,_D.chestOffset,0).applyQuaternion(n.spine.quaternion).add(this.v1.set(0,_D.spineOffset,0)).applyQuaternion(s).add(n.hips.position),l.copy(u).invert();for(let t=0;t<2;t++){let r=gD[t],i=X.ARM+t*8,a=n.upArm[t];this.euler.set(e[i+Z.PITCH],-r*e[i+Z.TWIST],r*e[i+Z.ABDUCT],`XZY`);let o=a.quaternion.setFromEuler(this.euler),s=Math.max(0,e[i+Z.ELBOW]),u=this.v2.set(r*_D.shoulderX,_D.shoulderY,0),d=U(e[i+Z.IK]);if(d>.001){let t=yO(u,this.v1.set(e[i+Z.HX],e[i+Z.HY],e[i+Z.HZ]).sub(this.chestOrigin).applyQuaternion(l),this.pole.set(r*(.6+.5*c),-.35,-.75+.5*c).normalize(),_D.upArm,_D.lowArm,-1,this.q1);o.slerp(this.q1,d),s=W(s,t,d)}let f=this.shieldW[t];if(f>.001){let e=yO(u,this.v1.set(r*.06,_D.neckOffset+_D.helmetY+.035,.235),this.pole.set(r*.8,-.55,.15).normalize(),_D.upArm,_D.lowArm,-1,this.q1),t=f*f*(3-2*f);o.slerp(this.q1,t),s=W(s,e,t)}n.lowArm[t].rotation.set(-s,0,0)}}ankleHeight(e){return e>=0?_D.ankle+_D.ball*Math.sin(Math.min(e,Math.PI)):_D.ankle+_D.heel*Math.sin(Math.min(-e,1.2))}animateCoat(e,t,n,r){let i=this.params,a=i.windX,o=i.windZ-n,s=U(Math.hypot(a,o)/5),c=t[X.FOOT+Q.Z]-t[X.HIP_Z],l=t[X.FOOT+4+Q.Z]-t[X.HIP_Z],u=1-U(t[X.TILT]),d=this.rig.panels;for(let t=0;t<d.length;t++){let n=d[t],f=n.azimuth,p=a*Math.sin(f)+o*Math.cos(f),m=n.rest+H(p*.05,-.1,.75)*u,h=f>0?c:l,g=Math.abs(f);g<1?m=Math.max(m,h*1.5*u):g>2&&g<3&&(m=Math.max(m,-h*.9*u)),m+=.035*Math.sin(i.time*(7.5+t*.9)+t*2.1)*s*u,g<1.6&&(m*=u),m=H(m,0,1.15),n.flare=r?m:f0(n.flare,m,9,e),n.group.rotation.x=-n.flare}}animateAntenna(e,t,n){let r=this.params,i=-.14-H(t*.035,0,.25)+H(r.windZ*.02,-.25,.25)-this.accelSm*1.5,a=H(-r.windX*.02,-.25,.25)-this.leanSm*.8;n?(this.antennaX=i,this.antennaZ=a,this.antennaVX=0,this.antennaVZ=0):(this.antennaVX+=(-90*(this.antennaX-i)-5*this.antennaVX)*e,this.antennaVZ+=(-90*(this.antennaZ-a)-5*this.antennaVZ)*e,this.antennaX=H(this.antennaX+this.antennaVX*e,-.9,.6),this.antennaZ=H(this.antennaZ+this.antennaVZ*e,-.7,.7)),this.rig.antenna.rotation.set(this.antennaX,0,this.antennaZ)}},xO=.165,SO=class{mesh;chains=[];pos;prev;vertices;positionAttr;geometry;material;needsReset=!0;lastDt=1/60;anchor=new R;side=new R;dir=new R;tmp=new R;capA=new R;capB=new R;constructor(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n].segments+1;this.chains.push({def:e[n],start:t,count:r,phase:n*1.7+.4}),t+=r}this.pos=new Float32Array(t*3),this.prev=new Float32Array(t*3),this.vertices=new Float32Array(t*2*3);let n=new Float32Array(t*2*3),r=new Float32Array(t*2*3),i=[],a=new z,o=new z,s=new z;for(let e of this.chains){a.setHex(e.def.colorRoot),o.setHex(e.def.colorTip);for(let t=0;t<e.count;t++){let c=t/(e.count-1);s.copy(a).lerp(o,c);for(let i=0;i<2;i++){let a=((e.start+t)*2+i)*3,o=i===0?1:.86;n[a]=s.r*o,n[a+1]=s.g*o,n[a+2]=s.b*o,r[a+1]=1}if(t<e.count-1){let n=(e.start+t)*2;i.push(n,n+1,n+2,n+1,n+3,n+2)}}}this.geometry=new xo,this.positionAttr=new ao(this.vertices,3),this.positionAttr.setUsage(vt),this.geometry.setAttribute(`position`,this.positionAttr),this.geometry.setAttribute(`color`,new ao(n,3)),this.geometry.setAttribute(`normal`,new ao(r,3)),this.geometry.setIndex(i),this.material=new Cu({vertexColors:!0,flatShading:!0,roughness:.95,metalness:0,side:2}),this.mesh=new vs(this.geometry,this.material),this.mesh.name=`explorer-fabric`,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.matrixAutoUpdate=!1}reset(){this.needsReset=!0}dispose(){this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose()}update(e,t,n,r,i,a,o){if(e<=0)return;let s=this.pos,c=this.prev,l=1/this.lastDt,u=Math.hypot(n.x,n.z),d=u>.001?n.x/u:0,f=u>.001?n.z/u:1,p=this.capA.copy(r),m=this.capB.subVectors(i,r),h=Math.max(m.lengthSq(),1e-6);for(let r=0;r<this.chains.length;r++){let i=this.chains[r],g=i.def,_=i.start*3,v=i.count,y=g.anchor.matrixWorld,b=this.anchor.setFromMatrixPosition(y);if(this.needsReset)for(let e=0;e<v;e++){let t=_+e*3;s[t]=c[t]=b.x,s[t+1]=c[t+1]=b.y-g.segmentLength*e,s[t+2]=c[t+2]=b.z}s[_]=b.x,s[_+1]=b.y,s[_+2]=b.z,c[_]=b.x,c[_+1]=b.y,c[_+2]=b.z;let x=_+(v-1)*3,S=o.heightAt(s[x],s[x+2]),C=Math.min(g.drag*e,.9),w=Math.exp(-1.2*e);for(let a=1;a<v;a++){let o=_+a*3,u=a/(v-1),p=(s[o]-c[o])*l,m=(s[o+1]-c[o+1])*l,h=(s[o+2]-c[o+2])*l,y=n.x-p,b=n.y-m,x=n.z-h;p+=y*C,m+=b*C*.6,h+=x*C;let S=Math.hypot(y,x),T=S*g.drag*.22*u,E=t*(6.5+r*.8)+i.phase-a*1.25;p+=-f*Math.sin(E)*T*e,h+=d*Math.sin(E)*T*e,m+=(Math.cos(E*1.31)*T*.7+S*g.drag*.05*u-g.gravity)*e,p*=w,m*=w,h*=w,c[o]=s[o],c[o+1]=s[o+1],c[o+2]=s[o+2],s[o]+=p*e,s[o+1]+=m*e,s[o+2]+=h*e}for(let e=0;e<2;e++)for(let e=1;e<v;e++){let t=_+e*3,n=t-3,r=s[t]-s[n],i=s[t+1]-s[n+1],o=s[t+2]-s[n+2],c=Math.sqrt(r*r+i*i+o*o);c<1e-6&&(r=0,i=-1,o=0,c=1);let l=g.segmentLength/c;s[t]=s[n]+r*l,s[t+1]=s[n+1]+i*l,s[t+2]=s[n+2]+o*l;let u=s[t]-p.x,d=s[t+1]-p.y,f=s[t+2]-p.z,y=U((u*m.x+d*m.y+f*m.z)/h),b=u-m.x*y,x=d-m.y*y,C=f-m.z*y,w=b*b+x*x+C*C;if(w<xO*xO&&w>1e-8){let e=xO/Math.sqrt(w)-1;s[t]+=b*e,s[t+1]+=x*e,s[t+2]+=C*e}let T=a+(S-a)*(e/(v-1))+.025;s[t+1]<T&&(s[t+1]=T)}this.writeRibbon(i,y,t,u)}this.needsReset=!1,this.lastDt=e,this.positionAttr.needsUpdate=!0}writeRibbon(e,t,n,r){let i=e.def,a=this.pos,o=this.vertices,s=e.count,c=this.side.setFromMatrixColumn(t,0).normalize(),l=this.dir,u=.25+.5*U(r/8);for(let t=0;t<s;t++){let r=(e.start+t)*3,d=t<s-1?r+3:r,f=t<s-1?r:r-3;if(l.set(a[d]-a[f],a[d+1]-a[f+1],a[d+2]-a[f+2]),l.lengthSq()>1e-10){l.normalize();let e=this.tmp.copy(c).addScaledVector(l,-c.dot(l));e.lengthSq()>1e-6&&c.copy(e).normalize()}let p=t/(s-1),m=Math.sin(n*5.2+e.phase*2-t*.9)*u*p,h=Math.cos(m),g=Math.sin(m),_=l.y*c.z-l.z*c.y,v=l.z*c.x-l.x*c.z,y=l.x*c.y-l.y*c.x,b=c.x*h+_*g,x=c.y*h+v*g,S=c.z*h+y*g,C=(i.widthRoot+(i.widthTip-i.widthRoot)*p)*.5,w=t===s-1?.45:1,T=(e.start+t)*6;o[T]=a[r]-b*C,o[T+1]=a[r+1]-x*C,o[T+2]=a[r+2]-S*C,o[T+3]=a[r]+b*C*w,o[T+4]=a[r+1]+x*C*w,o[T+5]=a[r+2]+S*C*w}}},CO=64,wO=16,TO=28,EO=class{group=new _i;prints;printAge=new Float32Array(CO).fill(-1);printStrength=new Float32Array(CO);printCursor=0;printsAlive=0;printTick=0;puffs;puffAge=new Float32Array(TO).fill(-1);puffLife=new Float32Array(TO);puffSize=new Float32Array(TO);puffPos=new Float32Array(84);puffVel=new Float32Array(84);puffSpin=new Float32Array(TO);puffCursor=0;puffsAlive=0;rng=y0(7741);printGeometry;printMaterial;puffGeometry;puffMaterial;m=new gr;q=new bn;qYaw=new bn;p=new R;s=new R;n=new R;up=new R(0,1,0);color=new z;printDark=new z(.7,.67,.64);white=new z(1,1,1);zero=new gr().makeScale(0,0,0);constructor(){this.group.name=`explorer-foot-fx`;let e=[[-.045,-.125],[.045,-.125],[.056,-.02],[.05,.06],[.036,.135],[-.036,.135],[-.05,.06],[-.056,-.02]],t=[];for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t.push(0,0,0,i[0],0,i[1],r[0],0,r[1])}this.printGeometry=new xo,this.printGeometry.setAttribute(`position`,new co(t,3)),this.printMaterial=new os({color:0xffffff,transparent:!0,blending:5,blendEquation:100,blendSrc:208,blendDst:200,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!1,fog:!1,side:2}),this.prints=new rc(this.printGeometry,this.printMaterial,CO),this.prints.name=`footprints`,this.prints.frustumCulled=!1,this.prints.renderOrder=-10,this.prints.instanceMatrix.setUsage(vt);for(let e=0;e<CO;e++)this.prints.setMatrixAt(e,this.zero),this.prints.setColorAt(e,this.white);this.prints.count=CO,this.group.add(this.prints),this.puffGeometry=new su(1,0),this.puffMaterial=new Cu({color:0xe9dfcc,flatShading:!0,roughness:1,metalness:0,transparent:!0,opacity:.55,depthWrite:!1}),this.puffs=new rc(this.puffGeometry,this.puffMaterial,TO),this.puffs.name=`foot-dust`,this.puffs.frustumCulled=!1,this.puffs.instanceMatrix.setUsage(vt);for(let e=0;e<TO;e++)this.puffs.setMatrixAt(e,this.zero);this.group.add(this.puffs)}setDustColor(e){this.puffMaterial.color.set(e)}clear(){for(let e=0;e<CO;e++)this.printAge[e]=-1,this.prints.setMatrixAt(e,this.zero);for(let e=0;e<TO;e++)this.puffAge[e]=-1,this.puffs.setMatrixAt(e,this.zero);this.printsAlive=0,this.puffsAlive=0,this.prints.instanceMatrix.needsUpdate=!0,this.puffs.instanceMatrix.needsUpdate=!0}dispose(){this.group.removeFromParent(),this.prints.dispose(),this.puffs.dispose(),this.printGeometry.dispose(),this.printMaterial.dispose(),this.puffGeometry.dispose(),this.puffMaterial.dispose()}step(e,t,n,r,i,a,o,s){if(r===`sand`){let r=this.printCursor;this.printCursor=(r+1)%CO,this.printAge[r]<0&&this.printsAlive++,this.printAge[r]=0,this.printStrength[r]=.55+.45*i;let o=a.normalAt(e.x,e.z,this.n);this.q.setFromUnitVectors(this.up,o),this.qYaw.setFromAxisAngle(this.up,t+(n===0?.1:-.1)),this.q.multiply(this.qYaw),this.p.copy(e).addScaledVector(o,.014);let s=1+.12*i;this.s.set(n===0?s:-s,1,s+.15*i),this.m.compose(this.p,this.q,this.s),this.prints.setMatrixAt(r,this.m),this.prints.instanceMatrix.needsUpdate=!0,this.writePrintColor(r)}if(r===`sand`||r===`grass`){let t=i>.72?3:+(i>.45);for(let n=0;n<t;n++)this.spawnPuff(e,i,o,s)}}update(e,t){if(this.printsAlive>0){let t=0,n=!1;this.printTick=(this.printTick+1)%4;for(let r=0;r<CO;r++){let i=this.printAge[r];i<0||((i+=e)>=wO?(this.printAge[r]=-1,this.prints.setMatrixAt(r,this.zero),this.prints.instanceMatrix.needsUpdate=!0):(this.printAge[r]=i,t++,this.printTick===r%4&&(this.writePrintColor(r),n=!0)))}this.printsAlive=t,n&&this.prints.instanceColor&&(this.prints.instanceColor.needsUpdate=!0)}if(this.puffsAlive>0){let n=0,r=Math.exp(-2.4*e);for(let i=0;i<TO;i++){let a=this.puffAge[i];if(a<0)continue;a+=e;let o=this.puffLife[i];if(a>=o){this.puffAge[i]=-1,this.puffs.setMatrixAt(i,this.zero);continue}this.puffAge[i]=a,n++;let s=i*3,c=this.puffVel;c[s]=c[s]*r+t.x*.5*e,c[s+1]=c[s+1]*r+.25*e,c[s+2]=c[s+2]*r+t.z*.5*e;let l=this.puffPos;l[s]+=c[s]*e,l[s+1]+=c[s+1]*e,l[s+2]+=c[s+2]*e;let u=a/o,d=Math.sin(Math.PI*u**.55),f=this.puffSize[i]*d;this.p.set(l[s],l[s+1],l[s+2]),this.q.setFromAxisAngle(this.up,this.puffSpin[i]+a*1.3),this.s.set(f,f*.72,f),this.m.compose(this.p,this.q,this.s),this.puffs.setMatrixAt(i,this.m)}this.puffsAlive=n,this.puffs.instanceMatrix.needsUpdate=!0}}writePrintColor(e){let t=U(this.printAge[e]/wO),n=t<.35?0:(t-.35)/.65,r=this.printStrength[e]*(1-n*n*(3-2*n));this.color.copy(this.white).lerp(this.printDark,r),this.prints.setColorAt(e,this.color),this.prints.instanceColor&&(this.prints.instanceColor.needsUpdate=!0)}spawnPuff(e,t,n,r){let i=this.rng,a=this.puffCursor;this.puffCursor=(a+1)%TO,this.puffAge[a]<0&&this.puffsAlive++,this.puffAge[a]=0,this.puffLife[a]=.55+i()*.45,this.puffSize[a]=(.07+i()*.07)*(.6+.6*t),this.puffSpin[a]=i()*Math.PI*2;let o=a*3;this.puffPos[o]=e.x+(i()-.5)*.16,this.puffPos[o+1]=e.y+.04+i()*.05,this.puffPos[o+2]=e.z+(i()-.5)*.16,this.puffVel[o]=-n*(.12+i()*.1)+(i()-.5)*.7,this.puffVel[o+1]=.35+i()*.5,this.puffVel[o+2]=-r*(.12+i()*.1)+(i()-.5)*.7}},ek={radius:.45,accel:5,decel:7,turnSlow:10,turnFast:5.5,groundFollow:16,boundsMargin:7,uphillSlow:.5,downhillSlow:.18,clothGlanceRange:40,stumbleSpeed:4.6,stumbleChance:.3,stumbleCooldown:12,runSpeed:4.5,walkStopDistance:.4,walkEaseDistance:1.6},tk={none:0,lying:0,wake:4.5,inspect:1.6,kneel:4,reach:3,"raise-hand":3.5};function nk(e){return typeof e==`object`&&!!e&&typeof e.face==`function`}var rk=class{object;position;velocity=new R;controlEnabled=!0;confidence=.25;ctx;rig;animator;fabric;fx;rng=y0(90210);unsubscribe;headingValue=0;speedValue=0;stateValue=`idle`;moveSpeed=0;confidenceSm=.25;snapY=!0;dustColorSet=!1;visible=!0;walkActive=!1;walkTarget=new R;walkSprint=!1;walkStop=.4;walkTime=0;walkTimeout=0;walkResolve=null;bodyAction=`none`;actionTime=0;actionResolve=null;stumbleTime=-1;stumbleSide=1;stumbleResolve=null;stumbleCooldown=4;lookAroundTime=-1;lookAroundSign=1;lookAroundResolve=null;idleTime=0;nextIdleLook=9;lookTarget=null;faceTarget=new R;hasFaceTarget=!1;glanceOn=!0;glanceTimer=2;scanYaw=0;shieldAmount=0;shieldHold=0;shieldSide=1;wind=new R;normal=new R(0,1,0);probe=new R;bodyLow=new R;bodyHigh=new R;constructor(e){this.ctx=e,this.rig=new xD,this.object=this.rig.root,this.position=this.object.position,this.animator=new bO(this.rig),this.animator.onStep=e=>this.onFootfall(e),this.fabric=new SO(this.rig.chains),this.fx=new EO,e.scene.add(this.object),e.scene.add(this.fabric.mesh),e.scene.add(this.fx.group),this.unsubscribe=e.events.on(`chapter:loaded`,()=>{this.dustColorSet=!1})}get heading(){return this.headingValue}get speed(){return this.speedValue}get state(){return this.stateValue}teleport(e,t){let n=this.position.distanceToSquared(e)>225;this.position.copy(e),this.headingValue=t,this.object.rotation.y=t,this.velocity.set(0,0,0),this.moveSpeed=0,this.speedValue=0,this.snapY=!0,this.idleTime=0,this.hasFaceTarget=!1,this.endWalk(),this.bodyAction!==`lying`&&this.bodyAction!==`wake`&&this.finishBodyAction(),this.endStumble(),this.endLookAround(),this.bodyAction===`none`&&(this.stateValue=`idle`),this.animator.snap(),this.fabric.reset(),n&&this.fx.clear()}lookAt(e){this.lookTarget=e}face(e){e?(this.faceTarget.copy(e),this.hasFaceTarget=!0):this.hasFaceTarget=!1}setLying(){this.endWalk(),this.finishBodyAction(),this.endStumble(),this.endLookAround(),this.bodyAction=`lying`,this.actionTime=0,this.stateValue=`lying`,this.moveSpeed=0,this.speedValue=0,this.velocity.set(0,0,0),this.hasFaceTarget=!1,this.animator.snap(),this.fabric.reset()}play(e){switch(e){case`wake`:{let e=this.bodyAction===`lying`;return this.endWalk(),this.finishBodyAction(),this.endStumble(),this.endLookAround(),this.bodyAction=`wake`,this.actionTime=0,this.stateValue=`waking`,this.moveSpeed=0,e||(this.animator.snap(),this.fabric.reset()),new Promise(e=>{this.actionResolve=e})}case`inspect`:case`kneel`:case`reach`:case`raise-hand`:return this.bodyAction===`lying`||this.bodyAction===`wake`?Promise.resolve():(this.endWalk(),this.finishBodyAction(),this.endStumble(),this.endLookAround(),this.bodyAction=e,this.actionTime=0,this.stateValue=`inspect`,this.moveSpeed*=.3,new Promise(e=>{this.actionResolve=e}));case`stumble`:return this.bodyAction===`none`?(this.endStumble(),this.stumbleTime=0,this.stumbleSide=this.rng()<.5?-1:1,this.stumbleCooldown=ek.stumbleCooldown,new Promise(e=>{this.stumbleResolve=e})):Promise.resolve();case`look-around`:return this.bodyAction===`lying`||this.bodyAction===`wake`?Promise.resolve():(this.endLookAround(),this.lookAroundTime=0,this.lookAroundSign=this.rng()<.5?-1:1,new Promise(e=>{this.lookAroundResolve=e}));default:return Promise.resolve()}}walkTo(e,t){if(this.endWalk(),this.bodyAction===`lying`)return Promise.resolve();let n=Math.max(.05,t?.stopDistance??ek.walkStopDistance),r=Math.hypot(e.x-this.position.x,e.z-this.position.z);if(r<=n)return Promise.resolve();let i=t?.sprint===!0;return this.walkTarget.copy(e),this.walkSprint=i,this.walkStop=n,this.walkTime=0,this.walkTimeout=r/(i?c0.sprint:c0.walk)*2+3,this.walkActive=!0,new Promise(e=>{this.walkResolve=e})}setVisible(e){e!==this.visible&&(this.visible=e,this.object.visible=e,this.fabric.mesh.visible=e,this.fx.group.visible=e,e&&(this.fx.clear(),this.fabric.reset()))}dispose(){this.unsubscribe(),this.endWalk(),this.finishBodyAction(),this.endStumble(),this.endLookAround(),this.fabric.dispose(),this.fx.dispose(),this.rig.dispose()}update(e,t){if(e<=0)return;let n=this.ctx,r=n.terrain,i=this.position,a=ek;this.confidenceSm=f0(this.confidenceSm,U(this.confidence),1.2,e);let o=this.confidenceSm;!this.dustColorSet&&n.atmosphere&&(this.fx.setDustColor(n.atmosphere.current.dustColor),this.dustColorSet=!0),this.advanceActions(e);let s=this.stumbleEnvelope(),c=this.controlEnabled&&this.bodyAction===`none`,l=0,u=0,d=!1,f=this.walkActive;if(f){if(this.bodyAction===`none`){let t=this.walkTarget.x-i.x,n=this.walkTarget.z-i.z,r=Math.hypot(t,n);if(this.walkTime+=e,r<=this.walkStop||this.walkTime>=this.walkTimeout)this.endWalk();else{let e=H((r-this.walkStop*.5)/a.walkEaseDistance,.28,1);l=t/r*e,u=n/r*e,d=this.walkSprint}}}else if(c){let e=n.input,t=e.move.x,r=e.move.y;if(t!==0||r!==0){let i=n.camera.yaw,a=Math.sin(i),o=Math.cos(i);l=o*t-a*r,u=-a*t-o*r,d=e.sprint}}let p=n.chapter&&!f?n.chapter.bounds:null;if(p&&(l!==0||u!==0)){let e=a.boundsMargin,t=Math.min(1,Math.hypot(l,u));l>0?l=ik(l,p.maxX-i.x,e,t):l<0&&(l=-ik(-l,i.x-p.minX,e,t)),u>0?u=ik(u,p.maxZ-i.z,e,t):u<0&&(u=-ik(-u,i.z-p.minZ,e,t))}let m=Math.min(1,Math.hypot(l,u)),h=r.normalAt(i.x,i.z,this.normal),g=Math.max(h.y,.2),_=Math.sin(this.headingValue),v=Math.cos(this.headingValue),y=-(h.x*_+h.z*v)/g,b=1-a.uphillSlow*G(.08,.7,y)-a.downhillSlow*G(.45,.9,-y),x=this.headingValue,S=this.moveSpeed,C=0,w=!1,T=x;if(m>.02){T=h0(l,u),w=!0;let e=p0(x,T),t=G(-.3,.7,Math.cos(e));C=(d?c0.sprint:c0.walk)*m*b*W(.25,1,t)*(1-.6*s)}else if(this.bodyAction===`inspect`||this.bodyAction===`reach`){let e=this.aimPoint();if(e){let t=e.x-i.x,n=e.z-i.z;t*t+n*n>.04&&(T=h0(t,n),w=!0)}}if(w){let t=p0(x,T),n=W(a.turnSlow,a.turnFast,U(this.moveSpeed/c0.sprint))*(.85+.15*o)*e,r=H(t*(1-Math.exp(-14*e)),-n,n);this.headingValue=x+r,this.headingValue>Math.PI?this.headingValue-=Math.PI*2:this.headingValue<-Math.PI&&(this.headingValue+=Math.PI*2)}if(this.bodyAction===`lying`||this.bodyAction===`wake`)this.moveSpeed=0;else{let t=C>this.moveSpeed?a.accel:a.decel,n=f0(this.moveSpeed,C,t,e);n+=H(C-n,-1.4*e,1.4*e),this.moveSpeed=n<.01&&C===0?0:n}let E=i.x,D=i.y,O=i.z;if(_=Math.sin(this.headingValue),v=Math.cos(this.headingValue),this.moveSpeed>0&&(i.x+=_*this.moveSpeed*e,i.z+=v*this.moveSpeed*e,p&&(i.x=H(i.x,Math.min(p.minX,E),Math.max(p.maxX,E)),i.z=H(i.z,Math.min(p.minZ,O),Math.max(p.maxZ,O)))),this.bodyAction!==`lying`&&this.bodyAction!==`wake`){let e=i.y;n.collision.resolve(i,a.radius),i.y=e}let k=i.x-E,A=i.z-O,ee=Math.hypot(k,A),j=ee/e;j<this.moveSpeed*.6&&(this.moveSpeed=f0(this.moveSpeed,j,10,e));let te=r.heightAt(i.x,i.z);if(this.snapY?(i.y=te,this.snapY=!1,this.velocity.set(0,0,0)):(i.y=f0(i.y,te,a.groundFollow,e),this.velocity.set(k/e,(i.y-D)/e,A/e)),this.speedValue=j,this.object.rotation.y=this.headingValue,this.stateValue=this.bodyAction===`lying`?`lying`:this.bodyAction===`wake`?`waking`:this.bodyAction===`none`?this.stumbleTime>=0?`stumble`:j>a.runSpeed||this.stateValue===`run`&&j>a.runSpeed-.6?`run`:j>.2||this.stateValue===`walk`&&j>.08?`walk`:`idle`:`inspect`,this.stumbleCooldown-=e,this.bodyAction===`none`&&!this.walkActive&&this.stumbleTime<0&&this.stumbleCooldown<=0&&j>a.stumbleSpeed){let t=r.heightAt(i.x+_*.9,i.z+v*.9),n=Math.abs(t-(te+y*.9)),o=Math.abs(h.x*v-h.z*_)/g,s=G(.3,.65,Math.abs(y)+o*.6)+G(.07,.25,n);s>.05&&this.rng()<s*a.stumbleChance*e&&this.play(`stumble`)}this.probe.set(i.x,i.y+1.2,i.z);let M=n.wind.sample(this.probe,this.wind),ne=v,N=_,re=M.x*ne-M.z*N,ie=M.x*N+M.z*ne,ae=Math.hypot(M.x,M.z),oe=n.wind.gust,se=this.bodyAction===`none`&&this.stumbleTime<0?G(.4,.75,oe)*G(4,6.5,ae):0;se>.5?this.shieldHold=1.1:this.shieldHold-=e;let ce=this.bodyAction===`none`?Math.max(se,+(this.shieldHold>0)):0;this.shieldAmount<.05&&ce>0&&(this.shieldSide=re<0?0:1),this.shieldAmount=f0(this.shieldAmount,ce,8,e),this.updateLook(e,o);let le=this.animator.params;le.time=t,le.speed=j,le.distance=ee,le.turnRate=p0(x,this.headingValue)/e,le.accel=(this.moveSpeed-S)/e,le.heading=this.headingValue,le.confidence=o,le.windX=re,le.windZ=ie,le.shield=this.shieldAmount,le.shieldSide=this.shieldSide,le.action=this.bodyAction,le.actionTime=this.actionTime,le.stumble=s,le.stumbleSide=this.stumbleSide,this.updateReach(),this.animator.update(e,i,r),this.object.updateMatrixWorld(!0),this.bodyLow.setFromMatrixPosition(this.rig.hips.matrixWorld),this.bodyHigh.setFromMatrixPosition(this.rig.head.matrixWorld),this.fabric.update(e,t,M,this.bodyLow,this.bodyHigh,te,r),this.fx.update(e,M)}advanceActions(e){if(this.bodyAction===`wake`){if(this.actionTime+=e,this.actionTime>=4.5){this.bodyAction=`none`,this.stateValue=`idle`,this.idleTime=0;let e=this.actionResolve;this.actionResolve=null,this.ctx.events.emit(`player:woke`,{}),e&&e()}}else this.bodyAction!==`none`&&this.bodyAction!==`lying`&&(this.actionTime+=e,this.actionTime>=tk[this.bodyAction]&&(this.hasFaceTarget=!1,this.finishBodyAction()));this.stumbleTime>=0&&(this.stumbleTime+=e,this.stumbleTime>=.8&&this.endStumble()),this.lookAroundTime>=0&&(this.lookAroundTime+=e,this.lookAroundTime>=3.6&&this.endLookAround()),this.stateValue===`idle`&&this.bodyAction===`none`&&!this.lookTarget&&this.lookAroundTime<0?(this.idleTime+=e,this.idleTime>this.nextIdleLook&&(this.idleTime=0,this.nextIdleLook=W(6.5,15,this.confidenceSm)+this.rng()*6,this.lookAroundTime=0,this.lookAroundSign=this.rng()<.5?-1:1)):this.stateValue!==`idle`&&(this.idleTime=0)}finishBodyAction(){let e=this.actionResolve;this.actionResolve=null,this.bodyAction!==`none`&&(this.bodyAction=`none`,this.stateValue=`idle`),this.actionTime=0,e&&e()}endWalk(){this.walkActive=!1;let e=this.walkResolve;this.walkResolve=null,e&&e()}aimPoint(){if(this.hasFaceTarget)return this.faceTarget;let e=this.lookTarget;if(this.bodyAction===`reach`&&e){let t=e.x-this.position.x,n=e.z-this.position.z;if(t*t+n*n<16)return e}return null}endStumble(){this.stumbleTime=-1;let e=this.stumbleResolve;this.stumbleResolve=null,e&&e()}endLookAround(){this.lookAroundTime=-1;let e=this.lookAroundResolve;this.lookAroundResolve=null,e&&e()}stumbleEnvelope(){if(this.stumbleTime<0)return 0;let e=U(this.stumbleTime/uO);return e<.22?g0(e/.22):1-g0((e-.22)/.78)}updateLook(e,t){let n=this.animator.params,r=this.position,i=null,a=1,o=W(6.5,4.2,t);if(this.glanceTimer-=e,this.glanceTimer<=0&&(this.glanceOn=!this.glanceOn,this.glanceOn?(this.glanceTimer=2.2+this.rng()*2.4+t*1.5,this.scanYaw=0):(this.glanceTimer=(1.1+this.rng()*1.8)*(.7+.6*t),this.scanYaw=(this.rng()-.5)*1.5*(1-t))),this.lookAroundTime>=0){n.lookYaw=this.lookAroundYaw(),n.lookPitch=-.06,n.lookSpeed=9;return}if(this.bodyAction===`reach`){n.lookYaw=0,n.lookPitch=0,n.lookSpeed=6;return}if(this.bodyAction===`inspect`&&this.hasFaceTarget)i=this.faceTarget,o=8;else if(this.lookTarget)i=this.lookTarget;else if(this.bodyAction===`none`){let e=this.ctx.cloth;if(e&&this.glanceOn){let t=e.position.x-r.x,n=e.position.z-r.z,o=t*t+n*n,s=ek.clothGlanceRange;o<s*s&&o>1.5&&(i=e.position,a=.85)}}let s=this.bodyAction===`none`?this.scanYaw:0,c=0;if(i){let e=i.x-r.x,t=i.z-r.z,n=i.y-(r.y+1.5),o=p0(this.headingValue,h0(e,t)),l=G(1.9,2.5,Math.abs(o)),u=a*(1-l);s=W(s,H(o,-1.25,1.25),u),c=H(-Math.atan2(n,Math.max(.5,Math.hypot(e,t))),-.6,.6)*u}n.lookYaw=s,n.lookPitch=c,n.lookSpeed=o}lookAroundYaw(){let e=this.lookAroundTime,t=.95*this.lookAroundSign,n=-.8*this.lookAroundSign;return e<.7?t*g0(e/.7):e<1.4?t:e<2.4?W(t,n,g0(e-1.4)):e<2.9?n:n*(1-g0(U((e-2.9)/.7)))}updateReach(){let e=this.bodyAction;if(e!==`inspect`&&e!==`reach`&&e!==`raise-hand`)return;let t=this.animator.params;if(e===`raise-hand`){t.reachX=lO.x-.03,t.reachY=lO.y+.02,t.reachZ=lO.z+.43;return}let n=e===`reach`,r=n?lO:cO,i=n?.5:.48,a=n?-.16:-.08,o=n?r.y+.47:.66,s=n?.2:.6,c=this.aimPoint();if(c){let e=c.x-this.position.x,t=c.z-this.position.z,l=Math.cos(this.headingValue),u=Math.sin(this.headingValue),d=H(e*l-t*u,-.35,.25),f=Math.max(n?.08:.35,e*u+t*l),p=c.y-this.position.y,m=n?H(p,r.y+.2,2.6):H(p,.25,1.25),h=d-r.x,g=m-r.y,_=f-r.z,v=Math.hypot(h,g,_),y=v>i?i/v:1;a=r.x+h*y,o=r.y+g*y,s=r.z+_*y}t.reachX=a,t.reachY=o,t.reachZ=s}onFootfall(e){if(!this.visible)return;let t=this.ctx,n=t.terrain,r=this.animator.footWorld[e],i=n.surfaceAt?n.surfaceAt(r.x,r.z):`sand`,a=U(.25+.75*(this.speedValue/c0.sprint));t.events.emit(`player:step`,{foot:e===0?`L`:`R`,surface:i,intensity:a}),this.fx.step(r,this.headingValue,e,i,a,n,this.velocity.x,this.velocity.z)}};function ik(e,t,n,r){if(t>=n)return e;let i=U(t/n);return e*(i*i*(3-2*i))-(1-i)*(1-i)*.45*r}var ak={highlightRange:2.5,highlightFollow:6,touchAt:.8,maxBusy:12},ok=class{ctx;glow=new WeakMap;availableId=null;active=null;timer=0;fired=!1;animationDone=!1;handlerDone=!1;generation=0;unsubscribe;constructor(e){this.ctx=e,this.unsubscribe=e.events.on(`chapter:loaded`,()=>this.cancel())}get busy(){return this.active!==null}dispose(){this.unsubscribe(),this.cancel()}update(e){let t=this.ctx,n=t.chapter,r=t.player;if(!n||!r){this.announce(null);return}let i=n.interactables,a=r.position.x,o=r.position.z,s=r.state,c=r.controlEnabled&&s!==`lying`&&s!==`waking`&&s!==`inspect`&&this.active===null,l=null,u=1/0;for(let t=0;t<i.length;t++){let n=i[t],r=Math.hypot(n.position.x-a,n.position.z-o),s=Math.max(n.radius,.01),c=0;if(n===this.active?c=1:n.enabled&&(c=1-G(s,s*ak.highlightRange,r)),n.setHighlight){let t=this.glow.get(n)??0,r=f0(t,c,ak.highlightFollow,e);Math.abs(r-c)<.002&&(r=c),r!==t&&this.glow.set(n,r),n.setHighlight(r)}n.enabled&&r<=s&&r<u&&(l=n,u=r)}this.announce(c&&l?l.id:null),this.active?this.advance(e):c&&l&&t.input.interactPressed&&this.begin(l)}announce(e){e!==this.availableId&&(this.availableId=e,this.ctx.events.emit(`interact:available`,{id:e}))}begin(e){let t=this.ctx.player,n=++this.generation;this.active=e,this.timer=0,this.fired=!1,this.animationDone=!1,this.handlerDone=!1,this.announce(null),nk(t)&&t.face(e.position),t.play(`inspect`).then(()=>{n===this.generation&&(this.animationDone=!0)},()=>{n===this.generation&&(this.animationDone=!0)})}advance(e){let t=this.active;t&&(this.timer+=e,!this.fired&&(this.timer>=ak.touchAt||this.animationDone)&&this.fire(t),this.fired&&(this.animationDone&&this.handlerDone||this.timer>ak.maxBusy)&&this.finish())}fire(e){let t=this.ctx,n=this.generation;this.fired=!0,e.once!==!1&&(e.enabled=!1);let r=()=>{n===this.generation&&(this.handlerDone=!0)};try{let n=e.onInteract(t);n&&typeof n.then==`function`?n.then(r,t=>{console.error(`[interaction] "${e.id}" failed`,t),r()}):this.handlerDone=!0}catch(t){console.error(`[interaction] "${e.id}" failed`,t),this.handlerDone=!0}t.events.emit(`interact:used`,{id:e.id})}finish(){let e=this.ctx.player;nk(e)&&e.face(null),this.active=null,this.generation++}cancel(){this.active&&this.finish(),this.announce(null)}},sk=.05,ck=(e,t)=>e+(t-e)*Math.random(),lk=e=>2**(e/12);function uk(e,t,n,r=.12){Number.isFinite(t)&&e.setTargetAtTime(t,n,Math.max(.001,r))}function dk(e,t,n,r,i){let a=Math.max(12e-5,n);return e.setValueAtTime(1e-4,t),e.exponentialRampToValueAtTime(a,t+Math.max(.001,r)),e.exponentialRampToValueAtTime(1e-4,t+r+i),t+r+i}function fk(e,t,n,r,i,a){return e.setValueAtTime(0,t),e.linearRampToValueAtTime(n,t+r),e.setValueAtTime(n,t+r+i),e.linearRampToValueAtTime(0,t+r+i+a),t+r+i+a}function pk(e,t,n){let r=Math.max(1,Math.floor(e.sampleRate*t)),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);if(n===`white`)for(let e=0;e<r;e++)a[e]=Math.random()*2-1;else if(n===`pink`){let e=0,t=0,n=0,i=0,o=0,s=0,c=0;for(let l=0;l<r;l++){let r=Math.random()*2-1;e=.99886*e+r*.0555179,t=.99332*t+r*.0750759,n=.969*n+r*.153852,i=.8665*i+r*.3104856,o=.55*o+r*.5329522,s=-.7616*s-r*.016898,a[l]=e+t+n+i+o+s+c+r*.5362,c=r*.115926}}else{let e=0;for(let t=0;t<r;t++){let n=Math.random()*2-1;e=(e+.02*n)/1.02,a[t]=e}}let o=0;for(let e=0;e<r;e++)o+=a[e];o/=r;let s=0;for(let e=0;e<r;e++){a[e]-=o;let t=Math.abs(a[e]);t>s&&(s=t)}let c=s>0?.9/s:1;for(let e=0;e<r;e++)a[e]*=c;let l=Math.min(Math.floor(e.sampleRate*sk),Math.floor(r/4));for(let e=0;e<l;e++){let t=e/l;a[e]=a[e]*t+a[r-l+e]*(1-t)}return i}function mk(e,t,n){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r),o=Math.floor(r*.018);for(let e=0;e<2;e++){let t=a.getChannelData(e),s=0;for(let e=0;e<i;e++){if(e<o){t[e]=0;continue}let a=(e-o)/(i-o),c=(1-a)**n,l=.08+.72*(1-a)**2.2;s+=(Math.random()*2-1-s)*l;let u=e<r*.09&&Math.random()<.004?(Math.random()*2-1)*.6:0;t[e]=(s+u)*c}}return a}function hk(e,t,n=1){let r=e.ac.createBufferSource();return r.buffer=t===`white`?e.white:t===`pink`?e.pink:e.brown,r.loop=!0,r.loopEnd=r.buffer.duration-sk,r.playbackRate.value=n,r.start(0,Math.random()*(r.buffer.duration-.2)),r}function gk(e,t,n,r,i=1){let a=e.ac.createBufferSource();return a.buffer=t===`white`?e.white:t===`pink`?e.pink:e.brown,a.loop=!0,a.loopEnd=a.buffer.duration-sk,a.playbackRate.value=i,a.start(n,Math.random()*(a.buffer.duration-.2)),a.stop(r),a}function _k(e,t){let n=e.ac.createGain();return n.gain.value=t,n}function $(e,t,n,r=.707){let i=e.ac.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i}function vk(e,t){let n=e.ac.createStereoPanner();return n.pan.value=t<-1?-1:t>1?1:t,n}function yk(e,t,n,r=0){let i=e.ac.createOscillator();return i.type=t,i.frequency.value=n,i.detune.value=r,i}function bk(e,t){let n=e.length;if(n===0)return;let r=()=>{if(!(--n>0)){for(let t of e){t.onended=null;try{t.disconnect()}catch{}}for(let e of t)try{e.disconnect()}catch{}}};for(let t of e)t.onended=r}function xk(e){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createDynamicsCompressor();n.threshold.value=-15,n.knee.value=10,n.ratio.value=9,n.attack.value=.004,n.release.value=.28,n.connect(t);let r=e.createGain();r.connect(n);let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=2e4,i.Q.value=.5,i.connect(r);let a=e.createGain();a.connect(i);let o=e.createGain();o.connect(a);let s=e.createGain();s.connect(a);let c=e.createGain();c.connect(n);let l=e.createConvolver();l.normalize=!0,l.buffer=mk(e,4.2,2.6);let u=e.createBiquadFilter();u.type=`lowpass`,u.frequency.value=5200,u.Q.value=.4;let d=e.createGain();d.gain.value=.8,l.connect(u),u.connect(d),d.connect(a);let f=e.createGain();f.connect(l);let p=e.createGain();return p.connect(l),{ac:e,sfx:o,sfxVerb:f,music:s,musicVerb:p,ui:c,duckFilter:i,duckGain:r,reverbTone:u,reverbReturn:d,compressor:n,master:t,white:pk(e,3.7,`white`),pink:pk(e,5.3,`pink`),brown:pk(e,6.1,`brown`)}}function Sk(e,t,n,r,i){let a=_k(e,n),o=vk(e,r);a.connect(o),o.connect(t);let s=[a,o];if(i>0){let t=_k(e,i);o.connect(t),t.connect(e.sfxVerb),s.push(t)}return{g:e,out:a,pan:o,nodes:s,sources:[]}}function Ck(e){bk(e.sources,e.nodes)}function wk(e,t,n,r,i,a=e.out,o=0){let s=yk(e.g,t,n,o),c=_k(e.g,0);return s.connect(c),c.connect(a),s.start(r),s.stop(i),e.sources.push(s),e.nodes.push(c),{osc:s,amp:c}}function Tk(e,t,n,r,i,a=e.out,o=1){let s=gk(e.g,t,n,r,o),c=s;for(let t of i)c.connect(t),c=t,e.nodes.push(t);let l=_k(e.g,0);return c.connect(l),l.connect(a),e.sources.push(s),e.nodes.push(l),l}function Ek(e,t,n,r,i,a=.004){let{amp:o}=wk(e,`sine`,t,n,n+a+i+.03);dk(o.gain,n,r,a,i)}function eA(e,t,n,r,i){e.setValueAtTime(e.value,t),n===`exp`?e.exponentialRampToValueAtTime(r,i):e.linearRampToValueAtTime(r,i)}function tA(e,t,n){let r=e.ac.currentTime+.012,i=n.pitch!==void 0&&Number.isFinite(n.pitch)?n.pitch:0,a=lk(i<-36?-36:i>36?36:i),o={volume:n.volume,pan:n.pan,root:n.root*a,k:a};switch(t){case`interact`:nA(e,r,o);break;case`resonate`:rA(e,r,o);break;case`gust`:iA(e,r,o);break;case`cloth-snap`:aA(e,r,o);break;case`cloth-release`:oA(e,r,o);break;case`reveal`:sA(e,r,o);break;case`chime`:cA(e,r,o);break;case`metal-creak`:lA(e,r,o.volume,o.pan,o.k);break;case`ui-move`:uA(e,r,o);break;case`ui-select`:dA(e,r,o);break;case`stone-grind`:fA(e,r,o);break;case`lamp`:pA(e,r,o);break;case`door`:mA(e,r,o);break;case`pipe`:hA(e,r,o);break;case`vessel-wake`:gA(e,r,o);break;case`launch`:_A(e,r,o)}}function nA(e,t,n){let r=Sk(e,e.sfx,n.volume*1.5,n.pan,.3),i=wk(r,`sine`,587.3*n.k,t,t+.3);eA(i.osc.frequency,t,`exp`,784*n.k,t+.07),dk(i.amp.gain,t,.15,.006,.18),Ek(r,1174.7*n.k,t+.02,.045,.24),dk(Tk(r,`white`,t,t+.08,[$(e,`bandpass`,2600,1.2)]).gain,t,.05,.002,.03),Ck(r)}function rA(e,t,n){let r=Sk(e,e.sfx,n.volume*.8,n.pan,.65),i=n.root/2,a=7.2,o=$(e,`lowpass`,320,.7);o.frequency.setValueAtTime(320,t),o.frequency.exponentialRampToValueAtTime(900,t+1.6),o.frequency.exponentialRampToValueAtTime(4200,t+4.6),o.frequency.exponentialRampToValueAtTime(1400,t+a),o.connect(r.out),r.nodes.push(o);let s=wk(r,`sine`,i*1.02,t,t+2.2);eA(s.osc.frequency,t,`exp`,i,t+.25),dk(s.amp.gain,t,.34,.018,1.9),dk(Tk(r,`brown`,t,t+.4,[$(e,`lowpass`,190,.7)]).gain,t,.5,.008,.3);let c=[1,2,3,4,5.02,6,8.03,10.05];for(let e=0;e<c.length;e++){let n=t+.2+e*.5,s=.2/(1+e*.62),l=1.5-e*.06,u=4.3+e*.12,d=i*c[e],f=e<4?2:1;for(let i=0;i<f;i++){let c=wk(r,e===0?`triangle`:`sine`,d,n,t+a+.1,o,i===0?ck(-3,3):0);i===1&&(c.osc.frequency.value=d+ck(.35,.9));let p=s/f;c.amp.gain.setValueAtTime(0,n),c.amp.gain.linearRampToValueAtTime(p,n+l),c.amp.gain.setValueAtTime(p,t+u),c.amp.gain.linearRampToValueAtTime(0,t+a)}}fk(Tk(r,`pink`,t,t+a,[$(e,`bandpass`,i*4,16)],o).gain,t+.3,.5,2.2,1.6,2.8),fk(Tk(r,`pink`,t+1.2,t+a,[$(e,`bandpass`,i*6,22)],o).gain,t+1.2,.36,2.2,1.2,2.4),fk(Tk(r,`pink`,t+2,t+a,[$(e,`bandpass`,i*12,9)],o).gain,t+2,.12,2,.8,2.2);let l=[12,19,24,26,31,36,38];for(let n=0;n<l.length;n++){let a=t+1.3+n*.6+ck(-.05,.05),o=i*lk(l[n]),s=vk(e,Math.sin(n/l.length*Math.PI*2+.6)*.75);s.connect(r.out),r.nodes.push(s),dk(wk(r,`sine`,o,a,a+3.4,s).amp.gain,a,.06,.12,3.1),dk(wk(r,`sine`,o*2.005,a,a+2.2,s).amp.gain,a,.014,.1,1.9)}Ck(r)}function iA(e,t,n){let r=Sk(e,e.sfx,n.volume,n.pan,.14),i=Math.random()<.5?-1:1;r.pan.pan.setValueAtTime(vA(n.pan-.55*i),t),r.pan.pan.linearRampToValueAtTime(vA(n.pan+.55*i),t+2.6);let a=$(e,`bandpass`,280,.9);a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(ck(820,1050),t+.95),a.frequency.exponentialRampToValueAtTime(360,t+2.7),fk(Tk(r,`pink`,t,t+2.9,[a]).gain,t,.55,.9,.15,1.7),fk(Tk(r,`brown`,t,t+2.9,[$(e,`lowpass`,220,.7)]).gain,t,.5,1.1,.1,1.6),fk(Tk(r,`white`,t+.3,t+2.4,[$(e,`highpass`,3200,.7)]).gain,t+.3,.05,.6,.1,1.2),Ck(r)}function aA(e,t,n){let r=Sk(e,e.sfx,n.volume,n.pan,.12);dk(Tk(r,`white`,t,t+.14,[$(e,`highpass`,1400,.7)]).gain,t,.5,.002,.075),dk(Tk(r,`pink`,t,t+.25,[$(e,`bandpass`,320,1)]).gain,t,.6,.004,.15);for(let n=0;n<2;n++){let i=t+.09+n*ck(.06,.09);dk(Tk(r,`white`,i,i+.1,[$(e,`bandpass`,ck(1700,2600),.8)]).gain,i,.18-n*.07,.004,.05)}Ck(r)}function oA(e,t,n){let r=Sk(e,e.sfx,n.volume,n.pan,.32),i=$(e,`bandpass`,700,1.2);i.frequency.setValueAtTime(700,t),i.frequency.exponentialRampToValueAtTime(2600,t+.3),fk(Tk(r,`pink`,t,t+.5,[i]).gain,t,.42,.08,0,.34);let a=wk(r,`sine`,660,t,t+.7);eA(a.osc.frequency,t,`exp`,990,t+.35),dk(a.amp.gain,t,.035,.06,.55),Ck(r)}function sA(e,t,n){let r=Sk(e,e.sfx,n.volume,n.pan,.6),i=$(e,`lowpass`,340,.6);i.frequency.setValueAtTime(340,t),i.frequency.exponentialRampToValueAtTime(2200,t+3.8),i.frequency.exponentialRampToValueAtTime(520,t+8),i.connect(r.out),r.nodes.push(i);let a=[[0,1],[7,.8],[12,.7],[14,.5],[16,.3],[19,.4]];for(let e=0;e<a.length;e++){let[o,s]=a[e],c=n.root*lk(o),l=t+e*.22;fk(wk(r,`triangle`,c,l,t+8+.1,i,ck(-5,5)).amp.gain,l,.075*s,3,1,4-e*.22),fk(wk(r,`sine`,c*2,l,t+8+.1,i,ck(-6,6)).amp.gain,l,.03*s,3.4,.6,4-e*.22)}fk(Tk(r,`pink`,t,t+8,[$(e,`bandpass`,1300,.6)]).gain,t,.045,3.2,.8,3.6),Ck(r)}function cA(e,t,n){let r=Sk(e,e.sfx,n.volume,n.pan,.5),i=n.root*8,a=[[i,0,1],[i*1.5,.13,.7]];for(let[e,n,i]of a){let a=t+n;Ek(r,e,a,.15*i,1.8,.003),Ek(r,e*2.76,a,.045*i,.9,.002),Ek(r,e*5.4,a,.016*i,.4,.002)}Ck(r)}function lA(e,t,n,r,i=1){let a=Sk(e,e.sfx,n,r,.4),o=ck(.7,1.25),s=ck(62,96)*i,c=_k(e,0);fk(c.gain,t,.5,.09,o-.4,.31),c.connect(a.out);let l=_k(e,.5);l.connect(c);let u=yk(e,`square`,ck(24,34));eA(u.frequency,t,`exp`,ck(8,12),t+o);let d=_k(e,.45);u.connect(d),d.connect(l.gain),u.start(t),u.stop(t+o+.05);let f=yk(e,`sawtooth`,s);f.frequency.setValueAtTime(s,t),f.frequency.linearRampToValueAtTime(s*ck(.82,.9),t+o*.6),f.frequency.linearRampToValueAtTime(s*ck(1.02,1.12),t+o);let p=$(e,`bandpass`,ck(520,780)*i,9),m=$(e,`bandpass`,ck(1500,2300)*i,12),h=_k(e,.6);f.connect(p),f.connect(m),p.connect(l),m.connect(h),h.connect(l),f.start(t),f.stop(t+o+.05),a.sources.push(u,f),a.nodes.push(c,l,d,p,m,h),Ek(a,ck(2200,3400),t+o*ck(.75,.95),.03,.09,.002),Ck(a)}function uA(e,t,n){let r=Sk(e,e.ui,n.volume,n.pan,0);Ek(r,1046.5*n.k,t,.07,.055,.003),Ek(r,1568*n.k,t,.018,.04,.003),Ck(r)}function dA(e,t,n){let r=Sk(e,e.ui,n.volume,n.pan,.2);Ek(r,784*n.k,t,.06,.16,.004),Ek(r,1174.7*n.k,t+.075,.055,.34,.004),Ek(r,2349.3*n.k,t+.075,.008,.2,.004),Ck(r)}function fA(e,t,n){let r=Sk(e,e.sfx,n.volume*.5,n.pan,.35),i=2.6,a=n.k,o=_k(e,0);fk(o.gain,t,1,.28,1.55,.7),o.connect(r.out);let s=_k(e,.62);s.connect(o);let c=yk(e,`sawtooth`,ck(15,21));eA(c.frequency,t,`exp`,ck(6,9),t+i);let l=_k(e,.34);c.connect(l),l.connect(s.gain);let u=yk(e,`sine`,ck(2.3,3.4)),d=_k(e,.16);u.connect(d),d.connect(s.gain),c.start(t),u.start(t),c.stop(t+i+.05),u.stop(t+i+.05),r.sources.push(c,u),r.nodes.push(o,s,l,d);let f=$(e,`bandpass`,118*a,2.6);eA(f.frequency,t,`exp`,82*a,t+i),Tk(r,`brown`,t,t+i,[f],s).gain.setValueAtTime(2.6,t);let p=$(e,`bandpass`,430*a,3.4);eA(p.frequency,t,`exp`,300*a,t+i),Tk(r,`pink`,t,t+i,[p],s).gain.setValueAtTime(.75,t),Tk(r,`white`,t,t+i,[$(e,`bandpass`,2400*a,.9)],s).gain.setValueAtTime(.07,t);let m=wk(r,`sine`,52*a,t,t+i+.05,o);eA(m.osc.frequency,t,`exp`,40*a,t+i),m.amp.gain.setValueAtTime(.3,t);let h=t+i-.42,g=wk(r,`sine`,74*a,h,h+.6);eA(g.osc.frequency,h,`exp`,46*a,h+.18),dk(g.amp.gain,h,.5,.006,.45),dk(Tk(r,`pink`,h,h+.12,[$(e,`bandpass`,620*a,1.4)]).gain,h,.4,.003,.07),Ck(r)}function pA(e,t,n){let r=Sk(e,e.sfx,n.volume*.85,n.pan,.5),i=n.root*4;for(let[e,n,a,o]of[[1,.17,.035,1.45],[2,.05,.03,.95],[3.01,.022,.02,.6],[4.2,.008,.012,.32]])i*e>12e3||Ek(r,i*e,t,n,o,a);Ek(r,i/2,t+.02,.05,1,.09),dk(Tk(r,`pink`,t,t+.2,[$(e,`bandpass`,Math.min(9e3,i*4),1.2)]).gain,t,.035,.01,.1),Ck(r)}function mA(e,t,n){let r=Sk(e,e.sfx,n.volume*.5,n.pan,.6),i=4.2,a=n.k,o=_k(e,0);fk(o.gain,t,1,.45,2.1,1.2),o.connect(r.out);let s=_k(e,.7);s.connect(o);let c=yk(e,`triangle`,ck(10,13));eA(c.frequency,t,`exp`,ck(4,5.5),t+3.6);let l=_k(e,.26);c.connect(l),l.connect(s.gain),c.start(t),c.stop(t+i);let u=ck(41,49)*a,d=yk(e,`sawtooth`,u);d.frequency.setValueAtTime(u,t),d.frequency.linearRampToValueAtTime(u*.86,t+2.2),d.frequency.linearRampToValueAtTime(u*.95,t+3.7);let f=$(e,`bandpass`,132*a,5),p=$(e,`bandpass`,318*a,7),m=_k(e,.5),h=_k(e,.9);d.connect(h),h.connect(f),h.connect(p),f.connect(s),p.connect(m),m.connect(s),d.start(t),d.stop(t+i),r.sources.push(c,d),r.nodes.push(o,s,l,h,f,p,m),Tk(r,`brown`,t,t+3.8,[$(e,`bandpass`,150*a,1.8)],o).gain.setValueAtTime(1.5,t),wk(r,`sine`,43*a,t,t+i,o).amp.gain.setValueAtTime(.26,t);let g=$(e,`bandpass`,2600,.5);g.frequency.setValueAtTime(2600,t+.9),g.frequency.exponentialRampToValueAtTime(700,t+i),fk(Tk(r,`pink`,t+.9,t+i,[g]).gain,t+.9,.34,.55,.5,2.2),fk(Tk(r,`white`,t+.9,t+3.2,[$(e,`highpass`,4200,.7)]).gain,t+.9,.03,.4,.2,1.6);let _=t+3.25,v=wk(r,`sine`,58*a,_,_+1);eA(v.osc.frequency,_,`exp`,36*a,_+.3),dk(v.amp.gain,_,.5,.01,.85),dk(Tk(r,`brown`,_,_+.3,[$(e,`lowpass`,260,.7)]).gain,_,.7,.006,.22),Ck(r)}function hA(e,t,n){let r=Sk(e,e.sfx,n.volume*.55,n.pan,.5),i=n.root*2,a=.14,o=_k(e,0);o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(1,t+a),o.gain.setValueAtTime(1,t+1.7),o.gain.linearRampToValueAtTime(0,t+3),o.connect(r.out),r.nodes.push(o);for(let[e,n]of[[1,.15],[2,.022],[3,.036],[5,.009]]){if(i*e>11e3)continue;let s=wk(r,`sine`,i*e,t,t+3+.05,o);s.osc.detune.setValueAtTime(-28,t),s.osc.detune.linearRampToValueAtTime(0,t+a*1.2),s.amp.gain.setValueAtTime(n,t)}let s=yk(e,`sine`,ck(4.2,5)),c=_k(e,0);c.gain.setValueAtTime(0,t+.5),c.gain.linearRampToValueAtTime(.07,t+1.4),s.connect(c),c.connect(o.gain),s.start(t),s.stop(t+3+.05),r.sources.push(s),r.nodes.push(c),dk(Tk(r,`white`,t,t+.25,[$(e,`bandpass`,Math.min(9e3,i*5),1.5)]).gain,t,.09,.012,.13),fk(Tk(r,`pink`,t,t+3,[$(e,`bandpass`,Math.min(8e3,i*2),2.4)]).gain,t,.3,.07,1.6,1.25),fk(Tk(r,`white`,t,t+3,[$(e,`highpass`,3e3,.7)]).gain,t,.012,.08,1.5,1.3),Ck(r)}function gA(e,t,n){let r=Sk(e,e.sfx,n.volume*.62,n.pan,.65),i=8.5,a=n.root/2,o=t+5.2,s=$(e,`lowpass`,220,.6);s.frequency.setValueAtTime(220,t),s.frequency.exponentialRampToValueAtTime(900,t+3),s.frequency.exponentialRampToValueAtTime(6200,t+6),s.frequency.exponentialRampToValueAtTime(2400,t+i),s.connect(r.out),r.nodes.push(s);let c=_k(e,.5);c.connect(r.out);let l=yk(e,`sine`,.9);eA(l.frequency,t,`exp`,2.4,t+5.5);let u=_k(e,.5);l.connect(u),u.connect(c.gain),l.start(t),l.stop(t+i),r.sources.push(l),r.nodes.push(c,u),fk(wk(r,`sine`,a,t,t+i,c).amp.gain,t,.36,1.2,3.6,2.6),fk(wk(r,`sine`,a*2,t,t+i,c).amp.gain,t,.12,1.6,3.4,2.6);let d=[1,2,3,4,5,6,8,9,10,12];for(let e=0;e<d.length;e++){let n=t+.5+e*.46,c=a*d[e],l=.15/(1+e*.5);for(let a=0;a<2;a++){let u=wk(r,e<2?`triangle`:`sine`,c,n,t+i+.1,s,a===0?-4:5);u.osc.frequency.setValueAtTime(c*.944,n),u.osc.frequency.exponentialRampToValueAtTime(c,Math.max(n+.5,o));let d=l/2;u.amp.gain.setValueAtTime(0,n),u.amp.gain.linearRampToValueAtTime(d,Math.min(n+2.6,t+6)),u.amp.gain.setValueAtTime(d,t+6.3),u.amp.gain.linearRampToValueAtTime(0,t+i)}}let f=$(e,`bandpass`,380,.8);f.frequency.setValueAtTime(380,t),f.frequency.exponentialRampToValueAtTime(3400,t+6),fk(Tk(r,`pink`,t,t+i,[f]).gain,t,.16,5.2,.8,2.4);let p=[24,28,31,36,40];for(let n=0;n<p.length;n++){let i=t+4.6+n*.36,o=a*lk(p[n])*2;if(o>9e3)continue;let s=vk(e,(n%2==0?-1:1)*(.25+n*.12));s.connect(r.out),r.nodes.push(s),dk(wk(r,`sine`,o,i,i+2.9,s).amp.gain,i,.05,.06,2.7)}Ck(r)}function _A(e,t,n){let r=Sk(e,e.sfx,n.volume*.62,n.pan,.5),i=10.5,a=n.k,o=$(e,`highpass`,30,.5);o.frequency.setValueAtTime(30,t),o.frequency.setValueAtTime(30,t+4.2),o.frequency.exponentialRampToValueAtTime(380,t+7),o.frequency.exponentialRampToValueAtTime(3600,t+i),o.connect(r.out),r.nodes.push(o);let s=$(e,`lowpass`,140,.7);s.frequency.setValueAtTime(140,t),s.frequency.exponentialRampToValueAtTime(520,t+4),fk(Tk(r,`brown`,t,t+7.5,[s],o).gain,t,1.3,2.8,.9,3.4);let c=$(e,`bandpass`,210,.8);c.frequency.setValueAtTime(210,t),c.frequency.exponentialRampToValueAtTime(1500,t+4.5),c.frequency.exponentialRampToValueAtTime(5200,t+i),fk(Tk(r,`pink`,t,t+i,[c],o).gain,t,.85,3.6,.7,6.1),fk(Tk(r,`white`,t+2,t+i,[$(e,`highpass`,4500,.7)],o).gain,t+2,.05,2.5,.5,5.4);let l=$(e,`lowpass`,500,.6);l.frequency.setValueAtTime(500,t),l.frequency.exponentialRampToValueAtTime(3800,t+5.5),l.connect(o),r.nodes.push(l);for(let[e,a]of[[0,1],[7,.7],[12,.6],[16,.28]]){let o=n.root/2*lk(e);for(let e=0;e<2;e++){let n=wk(r,e===0?`triangle`:`sine`,o,t,t+i+.1,l,e===0?-6:6);n.osc.frequency.setValueAtTime(o,t),n.osc.frequency.setValueAtTime(o,t+1.2),n.osc.frequency.exponentialRampToValueAtTime(o*2,t+8.5),fk(n.amp.gain,t,.07*a,3.2,1.2,5.2)}}let u=wk(r,`sine`,n.root*4,t+3,t+i+.1,o);u.osc.frequency.setValueAtTime(n.root*4,t+3),u.osc.frequency.exponentialRampToValueAtTime(n.root*12,t+i),fk(u.amp.gain,t+3,.035,3,1,3.45),a!==1&&(s.detune.setValueAtTime(1200*Math.log2(a),t),c.detune.setValueAtTime(1200*Math.log2(a),t)),Ck(r)}var vA=e=>e<-1?-1:e>1?1:e,yA={sand:1.9,stone:2.6,metal:1.7,grass:1.4};function bA(e,t,n,r){let i=e.ac.currentTime+.005,a=(.4+.6*(n<0?0:n>1?1:n))*ck(.78,1.08)*yA[t],o=ck(.88,1.14),s=Sk(e,e.sfx,a,r,.05);switch(t){case`sand`:{let t=Tk(s,`pink`,i,i+.26,[$(e,`lowpass`,1900*o,.6),$(e,`bandpass`,640*o,.8)]).gain;t.setValueAtTime(1e-4,i),t.exponentialRampToValueAtTime(.5,i+.012),t.exponentialRampToValueAtTime(.16,i+.05),t.exponentialRampToValueAtTime(.3,i+.072+ck(0,.02)),t.exponentialRampToValueAtTime(1e-4,i+.22),dk(Tk(s,`white`,i+.02,i+.2,[$(e,`highpass`,3600,.7)]).gain,i+.02,.035,.02,.12);let n=wk(s,`sine`,70*o,i,i+.14);eA(n.osc.frequency,i,`exp`,44,i+.09),dk(n.amp.gain,i,.14,.006,.1);break}case`stone`:{dk(Tk(s,`white`,i,i+.09,[$(e,`bandpass`,1900*o,1.6)]).gain,i,.42,.002,.045);let t=wk(s,`sine`,190*o,i,i+.08);eA(t.osc.frequency,i,`exp`,115,i+.05),dk(t.amp.gain,i,.13,.002,.05),dk(Tk(s,`white`,i+.015,i+.14,[$(e,`highpass`,4200,.7)]).gain,i+.015,.04,.006,.09);break}case`metal`:{let t=$(e,`lowpass`,2300,.6);t.connect(s.out),s.nodes.push(t);let n=ck(255,325);for(let[e,r,a]of[[1,.1,.28],[1.83,.06,.21],[2.71,.04,.15],[4.1,.02,.08]])dk(wk(s,`sine`,n*e,i,i+a+.05,t).amp.gain,i,r,.003,a);dk(Tk(s,`pink`,i,i+.08,[$(e,`bandpass`,850*o,1)]).gain,i,.3,.002,.035);break}case`grass`:{let t=$(e,`bandpass`,3400*o,.6),n=Tk(s,`white`,i,i+.32,[t]).gain;n.setValueAtTime(0,i),n.linearRampToValueAtTime(.16,i+.03),n.linearRampToValueAtTime(.05,i+.09),n.linearRampToValueAtTime(.1,i+.13),n.linearRampToValueAtTime(0,i+.29),dk(Tk(s,`pink`,i,i+.14,[$(e,`lowpass`,520,.7)]).gain,i,.22,.008,.09)}}Ck(s)}function xA(e,t,n,r,i){let a=e.ac.currentTime+.02;switch(t){case`metal`:{if(Math.random()<.14){lA(e,a,n*.6,r);return}let t=Sk(e,e.sfx,n*2.2,r,.45),i=Math.random()<.3?2:1,o=a;for(let n=0;n<i;n++){let r=ck(2100,4800),i=.05/(1+n);Ek(t,r,o,i,ck(.04,.13),.001),Ek(t,r*1.47,o,i*.4,.05,.001),dk(Tk(t,`white`,o,o+.03,[$(e,`bandpass`,r,6)]).gain,o,i*1.2,.001,.012),o+=ck(.09,.32)}Ck(t);return}case`pebble`:{let t=Sk(e,e.sfx,n*3,r,.6),i=2+Math.floor(Math.random()*3),o=a;for(let n=0;n<i;n++)dk(Tk(t,`white`,o,o+.06,[$(e,`bandpass`,ck(1100,2600),3.5)]).gain,o,.16/(1+n*.6),.002,.03),o+=ck(.07,.26);Ck(t);return}case`drip`:{let t=Sk(e,e.sfx,n*2,r,.9),i=ck(850,1500),o=wk(t,`sine`,i,a,a+.25);eA(o.osc.frequency,a,`exp`,i*1.28,a+.045),dk(o.amp.gain,a,.06,.003,.14),Ck(t);return}case`groan`:{let t=Sk(e,e.sfx,n,r,.7),i=ck(46,68),o=$(e,`bandpass`,ck(150,210),6);o.connect(t.out),t.nodes.push(o);let s=wk(t,`sawtooth`,i,a,a+2.8,o);eA(s.osc.frequency,a,`lin`,i*.93,a+2.6),fk(s.amp.gain,a,.3,.9,.2,1.6),Ck(t);return}case`rustle`:{let t=Sk(e,e.sfx,n,r,.1);t.pan.pan.setValueAtTime(r,a),t.pan.pan.linearRampToValueAtTime(vA(r+ck(-.6,.6)),a+1),fk(Tk(t,`white`,a,a+1.1,[$(e,`bandpass`,ck(3400,5200),.5)]).gain,a,.06,.3,.1,.6),Ck(t);return}case`pulse`:{let t=Sk(e,e.sfx,n,r*.3,.6),o=i/2*(Math.random()<.5?1:1.5);fk(wk(t,`sine`,o,a,a+3).amp.gain,a,.16,.7,.2,1.9),fk(wk(t,`sine`,o*3,a,a+3).amp.gain,a,.016,.9,.1,1.6),Ck(t);return}case`glint`:{let t=Sk(e,e.sfx,n,r,.8),o=[0,7,12,14,19],s=i*4*lk(o[Math.floor(Math.random()*o.length)]);Ek(t,s,a,.045,1.5,.02),Ek(t,s*2,a,.01,.8,.02),Ck(t)}}}var SA=3,CA=.25,wA=.35,TA=class{g;sources=[];nodes=[];airBP1;airBP2;airGain;airPan;rumbleLP;rumbleGain;droneA;droneB;droneC;droneLP;droneGain;send;preset=null;presence=0;blendSeconds=3;tickTimer=ck(4,9);air=0;rumble=0;drone=0;tickRoot=146.83;constructor(e){this.g=e;let t=_k(e,1);t.connect(e.sfx),this.send=_k(e,.1),t.connect(this.send),this.send.connect(e.sfxVerb);let n=hk(e,`pink`,.97);this.airBP1=$(e,`bandpass`,210,1.6),this.airBP2=$(e,`bandpass`,640,2.4);let r=_k(e,.55);this.airGain=_k(e,0),this.airPan=vk(e,0),n.connect(this.airBP1),n.connect(this.airBP2),this.airBP1.connect(this.airGain),this.airBP2.connect(r),r.connect(this.airGain),this.airGain.connect(this.airPan),this.airPan.connect(t);let i=hk(e,`brown`,.71);this.rumbleLP=$(e,`lowpass`,55,.8),this.rumbleGain=_k(e,0),i.connect(this.rumbleLP),this.rumbleLP.connect(this.rumbleGain),this.rumbleGain.connect(t),this.droneA=yk(e,`sine`,55),this.droneB=yk(e,`sine`,82.5),this.droneC=yk(e,`triangle`,165);let a=_k(e,.6),o=_k(e,.12);this.droneLP=$(e,`lowpass`,240,.6),this.droneGain=_k(e,0),this.droneA.connect(this.droneLP),this.droneB.connect(a),a.connect(this.droneLP),this.droneC.connect(o),o.connect(this.droneLP),this.droneLP.connect(this.droneGain),this.droneGain.connect(t),this.droneA.start(),this.droneB.start(),this.droneC.start(),this.sources.push(n,i,this.droneA,this.droneB,this.droneC),this.nodes.push(t,this.send,this.airBP1,this.airBP2,r,this.airGain,this.airPan,this.rumbleLP,this.rumbleGain,a,o,this.droneLP,this.droneGain)}setPreset(e,t,n){let r=this.preset===null;this.preset=e,this.blendSeconds=Math.max(.05,n);let i=this.blendSeconds/3;uk(this.airBP1.frequency,e.airF1,t,i),uk(this.airBP1.Q,e.airQ1,t,i),uk(this.airBP2.frequency,e.airF2,t,i),uk(this.airBP2.Q,e.airQ2,t,i),uk(this.rumbleLP.frequency,e.rumbleCut,t,i);let a=r?.01:Math.max(i,1.5);uk(this.droneA.frequency,e.droneHz,t,a),uk(this.droneB.frequency,e.droneHz*e.droneRatio+.31,t,a),uk(this.droneC.frequency,e.droneHz*3.003,t,a),uk(this.send.gain,e.verbSend,t,i),uk(this.g.reverbReturn.gain,e.reverb,t,i),uk(this.g.reverbTone.frequency,e.reverbTone,t,i),this.tickTimer=e.ticks?ck(e.ticks.min,e.ticks.max)*.6:1/0}update(e,t,n,r,i,a,o,s){let c=this.preset;if(!c)return;this.presence=Math.min(1,this.presence+t/this.blendSeconds);let l=this.presence*this.presence,u=c.rise*r,d=Math.min(1,t*3/this.blendSeconds);this.air+=(c.air-this.air)*d,this.rumble+=(c.rumble-this.rumble)*d,this.drone+=(c.drone-this.drone)*d;let f=.8+.2*Math.sin(n*.09+.7)*Math.sin(n*.041);uk(this.airGain.gain,SA*l*this.air*f*(1+.6*Math.min(1,i)+u),e,.4),uk(this.airPan.pan,.3*Math.sin(n*.05+2),e,.5),u>0&&uk(this.airBP2.frequency,c.airF2*(1+u*.5),e,.8);let p=.5+.5*Math.sin(n*.068)*Math.sin(n*.023+1.9);uk(this.rumbleGain.gain,CA*l*this.rumble*(.45+.55*p),e,.6);let m=.85+.15*Math.sin(n*.13);uk(this.droneGain.gain,wA*l*this.drone*m*(1+u*.8),e,.6),uk(this.droneLP.frequency,c.droneCut*(1+u*2.2),e,.8);let h=c.ticks;if(!h||!s||(this.tickTimer-=t,this.tickTimer>0))return;this.tickTimer=ck(h.min,h.max);let g=h.gain*l*ck(.5,1),_=ck(-.7,.7);if(h.origin&&Number.isFinite(a)&&Number.isFinite(o)){let e=h.origin.x-a,t=h.origin.z-o,n=1-Math.hypot(e,t)/h.origin.range;if(n<=0)return;g*=n*n,_*=.35+.65*n}g<.004||xA(this.g,h.kind,g,_,this.tickRoot)}dispose(){for(let e of this.sources){try{e.stop()}catch{}e.disconnect()}for(let e of this.nodes)e.disconnect()}},EA=class{sources=[];nodes=[];burstBP;burstGain;rustleGain;flutterLevel;flutterPan;whistleA;whistleB;toneA;toneB;shimmerGain;shimmerPan;nextBurst=0;excite=0;calling=0;root=146.83;constructor(e){let t=_k(e,1);t.connect(e.sfx);let n=_k(e,.1);t.connect(n),n.connect(e.sfxVerb),this.flutterLevel=_k(e,0),this.flutterPan=vk(e,0),this.flutterLevel.connect(this.flutterPan),this.flutterPan.connect(t);let r=hk(e,`white`,.9);this.burstBP=$(e,`bandpass`,1800,.9);let i=$(e,`highpass`,500,.7);this.burstGain=_k(e,0),r.connect(this.burstBP),this.burstBP.connect(i),i.connect(this.burstGain),this.burstGain.connect(this.flutterLevel);let a=hk(e,`pink`,1.21),o=$(e,`bandpass`,900,.6);this.rustleGain=_k(e,0),a.connect(o),o.connect(this.rustleGain),this.rustleGain.connect(this.flutterLevel),this.shimmerGain=_k(e,0),this.shimmerPan=vk(e,0),this.shimmerGain.connect(this.shimmerPan),this.shimmerPan.connect(e.sfx);let s=_k(e,.5);this.shimmerPan.connect(s),s.connect(e.sfxVerb);let c=hk(e,`pink`,1.33);this.whistleA=$(e,`bandpass`,this.root*8,38),this.whistleB=$(e,`bandpass`,this.root*12,46);let l=_k(e,1.1),u=_k(e,.7);c.connect(this.whistleA),c.connect(this.whistleB),this.whistleA.connect(l),this.whistleB.connect(u),l.connect(this.shimmerGain),u.connect(this.shimmerGain),this.toneA=yk(e,`sine`,this.root*8),this.toneB=yk(e,`sine`,this.root*12,4);let d=_k(e,.0026),f=_k(e,.0015);this.toneA.connect(d),this.toneB.connect(f),d.connect(this.shimmerGain),f.connect(this.shimmerGain),this.toneA.start(),this.toneB.start(),this.sources.push(r,a,c,this.toneA,this.toneB),this.nodes.push(t,n,this.flutterLevel,this.flutterPan,this.burstBP,i,this.burstGain,o,this.rustleGain,this.shimmerGain,this.shimmerPan,s,this.whistleA,this.whistleB,l,u,d,f)}setRoot(e,t,n){this.root=e;let r=Math.max(.05,n/3);uk(this.whistleA.frequency,e*8,t,r),uk(this.whistleB.frequency,e*12,t,r),uk(this.toneA.frequency,e*8,t,r),uk(this.toneB.frequency,e*12,t,r)}snap(){this.excite=1}update(e,t,n,r){this.excite=Math.max(0,this.excite-t*1.1);let i=+!!r.active,a=Math.min(1,Math.max(0,r.energy)+this.excite*.6)*i;for(uk(this.flutterPan.pan,r.pan,e,.12),uk(this.flutterLevel.gain,r.near*i,e,.15),uk(this.rustleGain.gain,.05*a+.26*a*a,e,.12),this.nextBurst<e&&(this.nextBurst=e+.01);this.nextBurst<e+.16;){let e=this.nextBurst,t=(.1-.05*a)*ck(.8,1.3);if(a>.02){let n=(.06+.3*a)*ck(.4,1),r=this.burstGain.gain;r.setValueAtTime(1e-4,e),r.exponentialRampToValueAtTime(n,e+.006),r.exponentialRampToValueAtTime(1e-4,e+.006+t),this.burstBP.frequency.setValueAtTime(ck(1300,2500)*(.8+.5*a),e)}let n=(.44-.37*a)*ck(.55,1.5);this.nextBurst=e+Math.max(n,t+.02)}this.calling+=(+!!r.calling-this.calling)*Math.min(1,t*1.5);let o=(.72+.28*Math.sin(n*1.9))*(.82+.18*Math.sin(n*.43+1)),s=(.4+.3*r.far+.4*this.calling)*(.75+.25*a)*o*i;uk(this.shimmerGain.gain,s,e,.25),uk(this.shimmerPan.pan,r.pan,e,.2);let c=1+.003*Math.sin(n*.8)+.004*a;uk(this.whistleA.frequency,this.root*8*c,e,.3)}dispose(){for(let e of this.sources){try{e.stop()}catch{}e.disconnect()}for(let e of this.nodes)e.disconnect()}},ej=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},tj=[[0,.14],[.06,.3],[.3,.52],[.4,.66]],nj=[-.15,.2,-.5,.5],rj=[1,.8,.55,.5],ij=class{g;voices=[];nodes=[];sources=[];padOut;pluckOut;echoIn;preset=null;intensity=0;target=0;rate=1;chord=0;chordTimer=20;phraseTimer=4;step=4;constructor(e){this.g=e,this.padOut=_k(e,1),this.padOut.connect(e.music);let t=_k(e,.55);this.padOut.connect(t),t.connect(e.musicVerb);for(let t=0;t<4;t++){let n=yk(e,`sine`,110),r=yk(e,`triangle`,110,t%2==0?7:-6),i=_k(e,.32),a=$(e,`lowpass`,600,.5),o=_k(e,0),s=vk(e,nj[t]);n.connect(a),r.connect(i),i.connect(a),a.connect(o),o.connect(s),s.connect(this.padOut),n.start(),r.start(),this.sources.push(n,r),this.nodes.push(i,a,o,s),this.voices.push({a:n,b:r,lp:a,amp:o,frequency:110,wanted:110,fade:0,delay:0,period:13+t*4.3,phase:t*1.7})}this.pluckOut=_k(e,1),this.pluckOut.connect(e.music);let n=_k(e,.7);this.pluckOut.connect(n),n.connect(e.musicVerb),this.echoIn=_k(e,.5),this.pluckOut.connect(this.echoIn);let r=e.ac.createDelay(1.5);r.delayTime.value=.47;let i=e.ac.createDelay(1.5);i.delayTime.value=.69;let a=$(e,`lowpass`,1900,.5),o=_k(e,.46),s=vk(e,-.65),c=vk(e,.65),l=_k(e,.6);this.echoIn.connect(r),r.connect(s),r.connect(i),i.connect(c),i.connect(a),a.connect(o),o.connect(r),s.connect(l),c.connect(l),l.connect(e.music);let u=_k(e,.5);l.connect(u),u.connect(e.musicVerb),this.nodes.push(this.padOut,t,this.pluckOut,n,this.echoIn,r,i,a,o,s,c,l,u)}get root(){return this.preset?this.preset.root:146.83}setPreset(e){if(this.preset===e)return;let t=this.preset===null;this.preset=e,this.chord=0,this.chordTimer=ck(e.chordSeconds[0],e.chordSeconds[1]),this.phraseTimer=Math.min(this.phraseTimer,ck(3,6)),this.step=e.scale.length,this.voiceChord(t)}setIntensity(e,t){this.target=Math.min(1,Math.max(0,e));let n=Math.max(.02,t);this.rate=Math.abs(this.target-this.intensity)/n,this.rate<1e-4&&(this.rate=1)}update(e,t,n){let r=this.preset;if(!r)return;let i=this.target-this.intensity,a=this.rate*t;this.intensity=Math.abs(i)<=a?this.target:this.intensity+Math.sign(i)*a;let o=this.intensity;o>.3?(this.chordTimer-=t,this.chordTimer<=0&&(this.chordTimer=ck(r.chordSeconds[0],r.chordSeconds[1]),this.chord=Math.random()<.3?0:(this.chord+1+Math.floor(Math.random()*2))%r.chords.length,this.voiceChord(!1))):this.chord!==0&&(this.chord=0,this.voiceChord(!1));for(let i=0;i<this.voices.length;i++){let a=this.voices[i],s=tj[i],c=ej(s[0],s[1],o);a.wanted===a.frequency?a.fade<1&&(a.fade=Math.min(1,a.fade+t/3.4)):c<.001||a.fade<.02?(a.frequency=a.wanted,a.a.frequency.setValueAtTime(a.frequency,e),a.b.frequency.setValueAtTime(a.frequency*1.0007,e),a.fade=Math.min(a.fade,.02)):a.delay>0?a.delay-=t:a.fade=Math.max(0,a.fade-t/2.6);let l=.62+.38*Math.sin(n*Math.PI*2/a.period+a.phase),u=a.fade*a.fade*(3-2*a.fade),d=(.012+.03*o)*r.padLevel;uk(a.amp.gain,d*rj[i]*c*l*u,e,.35);let f=(260+(r.padCut-260)*o)*(.9+.16*Math.sin(n*.21+i));uk(a.lp.frequency,f,e,.5)}let s=ej(.58,.85,o);if(s>.01){if(this.phraseTimer-=t,this.phraseTimer<=0){let t=1+(1-s)*1.4;this.phraseTimer=ck(r.phraseSeconds[0],r.phraseSeconds[1])*t,this.phrase(e+.06,r,s)}}else this.phraseTimer=Math.min(this.phraseTimer,3)}voiceChord(e){let t=this.preset;if(!t)return;let n=t.chords[this.chord],r=0;for(let i=0;i<this.voices.length;i++){let a=this.voices[i],o=t.root*lk(n[i]);Math.abs(o-a.wanted)<.01||(a.wanted=o,a.delay=e?0:r,r+=ck(1.2,2.6),e&&(a.fade=0))}}phrase(e,t,n){let r=t.scale.length*2+1,i=Math.random()<.45?1:Math.random()<.7?2:3,a=e;for(let e=0;e<i;e++){let i=t.scale.length,o=this.step>i+2?-1:+(this.step<i-2),s=[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]+(Math.random()<.5?o:0);this.step=Math.min(r-1,Math.max(0,this.step+s));let c=Math.floor(this.step/t.scale.length)*12+t.scale[this.step%t.scale.length];t.colour.length>0&&Math.random()<.12&&(c=Math.floor(this.step/t.scale.length)*12+t.colour[Math.floor(Math.random()*t.colour.length)]);let l=t.root*t.pluckOctave*lk(c),u=(.5+.5*n)*ck(.55,1)*(e===0?1:.75);this.pluck(l,a,u,ck(-.45,.45),t),a+=ck(.38,1.05)}}pluck(e,t,n,r,i){let a=this.g,o=_k(a,.085*i.pluckLevel*n),s=vk(a,r),c=$(a,`lowpass`,1800+4200*n,.5);c.connect(o),o.connect(s),s.connect(this.pluckOut);let l=[],u=[o,s,c],d=i.pluckDecay*Math.min(1.3,Math.max(.45,520/e+.35));for(let[n,r]of i.partials){let i=e*n;if(i>9e3)continue;let o=yk(a,`sine`,i,ck(-3,3)),s=_k(a,0);o.connect(s),s.connect(c);let f=d/(.6+.4*n);dk(s.gain,t,r,.005+.004*Math.random(),f),o.start(t),o.stop(t+f+.08),l.push(o),u.push(s)}bk(l,u)}dispose(){for(let e of this.sources){try{e.stop()}catch{}e.disconnect()}for(let e of this.nodes)e.disconnect()}},aj=[[1,1],[2,.28],[3.01,.1],[4.2,.04]],oj=[[1,1],[2.76,.22],[5.4,.07]],sj=[[1,1],[2,.14],[3,.04]],cj=[[1,1],[1.5,.2],[2,.3],[3.98,.07]],lj={"crash-site":{air:.03,airF1:210,airQ1:1.6,airF2:640,airQ2:2.4,rumble:.2,rumbleCut:52,drone:0,droneHz:55,droneRatio:1.5,droneCut:200,wind:{body:1,mid:1,hiss:.9,resonance:.12,resHz:420,resQ:5},reverb:.55,reverbTone:4200,verbSend:.08,rise:0,ticks:{kind:`metal`,min:5,max:17,gain:.5,origin:{x:0,z:0,range:70}}},"red-canyons":{air:.035,airF1:165,airQ1:3,airF2:495,airQ2:4,rumble:.16,rumbleCut:70,drone:.012,droneHz:82.4,droneRatio:1.498,droneCut:260,wind:{body:1.1,mid:.9,hiss:.55,resonance:.75,resHz:329.6,resQ:16},reverb:.85,reverbTone:3600,verbSend:.22,rise:0,ticks:{kind:`pebble`,min:9,max:26,gain:.4}},"silent-architecture":{air:.035,airF1:138,airQ1:4,airF2:415,airQ2:5,rumble:.24,rumbleCut:60,drone:.02,droneHz:69.3,droneRatio:2.004,droneCut:220,wind:{body:.8,mid:.6,hiss:.3,resonance:.5,resHz:277.2,resQ:22},reverb:1.25,reverbTone:3e3,verbSend:.4,rise:0,ticks:{kind:`drip`,min:7,max:20,gain:.45}},"forgotten-city":{air:.04,airF1:120,airQ1:2,airF2:350,airQ2:2.2,rumble:.22,rumbleCut:64,drone:.026,droneHz:58.3,droneRatio:2,droneCut:320,wind:{body:.9,mid:.7,hiss:.2,resonance:.35,resHz:233.1,resQ:9},reverb:.9,reverbTone:2400,verbSend:.3,rise:0,ticks:{kind:`groan`,min:12,max:32,gain:.4}},"white-fields":{air:.03,airF1:520,airQ1:.9,airF2:2400,airQ2:.8,rumble:.05,rumbleCut:60,drone:0,droneHz:98,droneRatio:1.5,droneCut:400,wind:{body:.6,mid:1,hiss:1.4,resonance:.1,resHz:784,resQ:4},reverb:.5,reverbTone:6500,verbSend:.1,rise:0,ticks:{kind:`rustle`,min:3,max:9,gain:.4}},"great-structure":{air:.03,airF1:116.5,airQ1:6,airF2:349.2,airQ2:7,rumble:.3,rumbleCut:56,drone:.05,droneHz:58.27,droneRatio:1.5,droneCut:280,wind:{body:1,mid:.6,hiss:.25,resonance:.65,resHz:233.1,resQ:26},reverb:1.3,reverbTone:3200,verbSend:.45,rise:.3,ticks:{kind:`pulse`,min:8,max:18,gain:.5}},"final-escape":{air:.03,airF1:293.7,airQ1:3,airF2:880,airQ2:3,rumble:.26,rumbleCut:66,drone:.032,droneHz:73.42,droneRatio:1.5,droneCut:300,wind:{body:1.1,mid:1.1,hiss:.8,resonance:.45,resHz:587.3,resQ:12},reverb:1,reverbTone:5600,verbSend:.3,rise:1,ticks:{kind:`glint`,min:4,max:11,gain:.4}}},uj={"crash-site":{root:146.83,chords:[[0,7,14,19],[0,7,12,17],[0,7,10,14],[0,9,14,17],[0,7,15,19]],chordSeconds:[22,34],scale:[0,2,5,7,10],colour:[3,9],pluckOctave:2,phraseSeconds:[6.5,13],pluckDecay:3.4,partials:aj,padCut:900,padLevel:.9,pluckLevel:.85},"red-canyons":{root:164.81,chords:[[0,7,14,16],[0,7,10,14],[0,5,14,17],[0,9,14,16]],chordSeconds:[18,28],scale:[0,2,4,7,9],colour:[10,5],pluckOctave:2,phraseSeconds:[5,10],pluckDecay:2.8,partials:sj,padCut:1100,padLevel:1,pluckLevel:.9},"silent-architecture":{root:138.59,chords:[[0,7,12,15],[0,7,14,15],[0,8,12,15],[0,5,12,14],[0,7,10,15]],chordSeconds:[24,38],scale:[0,3,5,7,10],colour:[2,8],pluckOctave:2,phraseSeconds:[7,14],pluckDecay:4.2,partials:oj,padCut:800,padLevel:1,pluckLevel:.8},"forgotten-city":{root:174.61,chords:[[0,7,10,15],[0,5,10,13],[0,8,13,15],[0,7,14,15]],chordSeconds:[20,32],scale:[0,3,5,7,8],colour:[1,10],pluckOctave:1,phraseSeconds:[6,12],pluckDecay:3,partials:cj,padCut:700,padLevel:.95,pluckLevel:.9},"white-fields":{root:196,chords:[[0,7,14,16],[0,7,11,16],[0,7,14,18],[0,9,14,16]],chordSeconds:[16,26],scale:[0,2,4,7,9],colour:[6,11],pluckOctave:2,phraseSeconds:[4,8.5],pluckDecay:3,partials:oj,padCut:1400,padLevel:.95,pluckLevel:.9},"great-structure":{root:116.54,chords:[[0,7,12,19],[0,7,14,19],[0,7,15,19],[0,5,12,17],[0,8,15,19]],chordSeconds:[22,36],scale:[0,3,7,10,12],colour:[2,5],pluckOctave:2,phraseSeconds:[6,12],pluckDecay:4.5,partials:cj,padCut:850,padLevel:1.1,pluckLevel:.85},"final-escape":{root:146.83,chords:[[0,7,16,21],[0,7,14,16],[0,9,16,19],[0,7,11,16],[0,5,14,19]],chordSeconds:[14,22],scale:[0,2,4,7,9],colour:[6,11],pluckOctave:2,phraseSeconds:[3,6.5],pluckDecay:3.6,partials:aj,padCut:1600,padLevel:1.15,pluckLevel:1}},dj=class{g;sources=[];nodes=[];bodyLP;bodyGain;bodyPan;midBP;midGain;midPan;hissHP;hissGain;hissPan;resBP;resGain;resPan;send;voice={body:1,mid:1,hiss:1,resonance:0,resHz:400,resQ:6};target={...this.voice};blendRate=1;gustPower=0;gustDuration=1;gustAge=1/0;level=0;constructor(e){this.g=e;let t=_k(e,1);t.connect(e.sfx),this.send=_k(e,.08),t.connect(this.send),this.send.connect(e.sfxVerb);let n=(n,r,i)=>{let a=hk(e,n,r),o=a;for(let e of i)o.connect(e),o=e;let s=_k(e,0),c=vk(e,0);return o.connect(s),s.connect(c),c.connect(t),this.sources.push(a),this.nodes.push(...i,s,c),{level:s,pan:c}};this.bodyLP=$(e,`lowpass`,90,.6);let r=n(`brown`,1,[this.bodyLP]);this.bodyGain=r.level,this.bodyPan=r.pan,this.midBP=$(e,`bandpass`,300,.8);let i=n(`pink`,.93,[this.midBP]);this.midGain=i.level,this.midPan=i.pan,this.hissHP=$(e,`highpass`,5200,.6);let a=n(`white`,1.07,[this.hissHP,$(e,`lowpass`,9500,.5)]);this.hissGain=a.level,this.hissPan=a.pan,this.resBP=$(e,`bandpass`,400,6);let o=n(`pink`,1.11,[this.resBP]);this.resGain=o.level,this.resPan=o.pan,this.nodes.push(t,this.send)}setVoicing(e,t){this.target={...e},this.blendRate=1/Math.max(.05,t)}setSend(e,t,n){uk(this.send.gain,e,t,Math.max(.05,n/3))}triggerGust(e,t){this.gustPower=Math.max(0,Math.min(1,e)),this.gustDuration=Math.max(.8,t),this.gustAge=0}update(e,t,n,r,i){let a=Math.min(1,t*this.blendRate*3),o=this.voice,s=this.target;o.body+=(s.body-o.body)*a,o.mid+=(s.mid-o.mid)*a,o.hiss+=(s.hiss-o.hiss)*a,o.resonance+=(s.resonance-o.resonance)*a,o.resHz+=(s.resHz-o.resHz)*a,o.resQ+=(s.resQ-o.resQ)*a;let c=0;if(this.gustAge<this.gustDuration*2.6){this.gustAge+=t;let e=this.gustAge/this.gustDuration,n=e<.28?e/.28:1;c=this.gustPower*(e<.28?n*n*(3-2*n):Math.exp(-(e-.28)*2.4))}let l=Math.max(0,r)+Math.max(i,c)*.75,u=1+.16*Math.sin(n*.37)+.11*Math.sin(n*.93+1.3)+.06*Math.sin(n*2.31+.4),d=Math.min(1.7,l*u);this.level+=(d-this.level)*Math.min(1,t*4);let f=Math.min(1,d),p=.14;uk(this.bodyGain.gain,o.body*.5*d**1.25,e,p),uk(this.midGain.gain,o.mid*.36*d**1.6,e,p),uk(this.hissGain.gain,o.hiss*.085*d**2.1,e,p),uk(this.resGain.gain,o.resonance*.55*d**1.4,e,p),uk(this.bodyLP.frequency,70+260*d,e,p),uk(this.midBP.frequency,240+760*d+60*Math.sin(n*.53),e,p),uk(this.midBP.Q,.65+.5*f,e,p),uk(this.hissHP.frequency,5600-2200*f,e,p),uk(this.resBP.frequency,o.resHz*(1+.012*d+.004*Math.sin(n*.71)),e,p),uk(this.resBP.Q,o.resQ,e,.5),uk(this.bodyPan.pan,.22*Math.sin(n*.11),e,.3),uk(this.midPan.pan,.5*Math.sin(n*.17+1.1),e,.3),uk(this.hissPan.pan,.62*Math.sin(n*.23+2.4),e,.3),uk(this.resPan.pan,.4*Math.sin(n*.07+4),e,.3)}dispose(){for(let e of this.sources){try{e.stop()}catch{}e.disconnect()}for(let e of this.nodes)e.disconnect()}},fj=.03,pj=.2,mj=850,hj=14,gj=e=>(e<0?0:e>1?1:e)**1.6,_j=class e{ctx;graph=null;wind=null;ambience=null;cloth=null;music=null;settings;chapter=`crash-site`;musicIntensity=0;musicBlend=4;paused=!1;muted;disposed=!1;failed=!1;time=Math.random()*100;lastTickAt=-1;lastUpdateWall=-1/0;unlockWall=-1/0;watchdog=null;lastStepAt=-1;lastUiMoveAt=-1;nextFoot=`L`;scratch=new R;spatialPan=0;spatialNear=1;spatialFar=0;clothState={active:!1,energy:0,pan:0,near:0,far:0,calling:!1};unsubscribe=[];constructor(t){this.ctx=t,this.settings={...t.settings},this.muted=e.readMuteFlag();let n=t.events;this.unsubscribe.push(n.on(`player:step`,({foot:e,surface:t,intensity:n})=>{this.nextFoot=e,this.footstep(t,n)}),n.on(`wind:gust`,({power:e,duration:t})=>this.onGust(e,t)),n.on(`cloth:state`,({from:e,to:t})=>this.onClothState(e,t)),n.on(`interact:used`,()=>this.play(`interact`)),n.on(`game:pause`,({paused:e})=>this.setPaused(e)),n.on(`settings:changed`,e=>this.applySettings(e)),n.on(`chapter:loaded`,({id:e})=>{e!==this.chapter&&this.setAmbience(e)}))}async unlock(){if(!(this.disposed||this.failed)){this.unlockWall=performance.now();try{this.graph||this.create();let e=this.graph?.ac;if(e&&e.state!==`running`&&e.state!==`closed`&&!document.hidden){let t=e.resume().catch(()=>void 0);await Promise.race([t,new Promise(e=>setTimeout(e,250))])}}catch{}}}applySettings(e){this.settings={...e};let t=this.graph;if(!t)return;let n=t.ac.currentTime,r=gj(e.sfxVolume),i=gj(e.musicVolume);uk(t.master.gain,this.muted?0:gj(e.masterVolume),n,.08),uk(t.sfx.gain,r,n,.08),uk(t.sfxVerb.gain,r,n,.08),uk(t.ui.gain,r,n,.08),uk(t.music.gain,i,n,.08),uk(t.musicVerb.gain,i,n,.08)}setAmbience(e,t=4){if(!(e in lj))return;this.chapter=e;let n=this.graph;if(!n||!this.wind||!this.ambience||!this.music||!this.cloth)return;let r=n.ac.currentTime,i=lj[e],a=uj[e];this.ambience.setPreset(i,r,t),this.ambience.tickRoot=a.root,this.wind.setVoicing(i.wind,t),this.wind.setSend(i.verbSend*.7,r,t),this.music.setPreset(a),this.cloth.setRoot(a.root,r,t)}setMusicIntensity(e,t=4){this.musicIntensity=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,this.musicBlend=t,this.music?.setIntensity(this.musicIntensity,t)}play(e,t){let n=this.graph;if(!n||!this.awake(n))return;let r=t?.volume??1;if(!Number.isFinite(r)||r<=0)return;let i=0;if(e===`ui-move`){let e=n.ac.currentTime;if(e-this.lastUiMoveAt<.04)return;this.lastUiMoveAt=e}else t?.position&&(this.locate(t.position),i=this.spatialPan,r*=.14+.86*this.spatialNear);tA(n,e,{volume:r,pan:i,root:this.music?this.music.root:146.83,pitch:t?.pitch})}footstep(e,t){let n=this.graph;if(!n||n.ac.state!==`running`)return;let r=n.ac.currentTime;if(r-this.lastStepAt<.05)return;this.lastStepAt=r;let i=this.nextFoot===`L`?-1:1;this.nextFoot=this.nextFoot===`L`?`R`:`L`,bA(n,e,t,i*.09+(Math.random()-.5)*.05)}setPaused(e){this.paused=e;let t=this.graph;if(!t)return;let n=t.ac.currentTime;uk(t.duckGain.gain,e?pj:1,n,e?.22:.3),uk(t.duckFilter.frequency,e?mj:2e4,n,e?.2:.35)}update(e,t){this.lastUpdateWall=performance.now(),this.tick()}dispose(){if(this.disposed)return;this.disposed=!0;for(let e of this.unsubscribe)e();this.unsubscribe.length=0,this.watchdog!==null&&clearInterval(this.watchdog),this.watchdog=null,document.removeEventListener(`visibilitychange`,this.onVisibility),window.removeEventListener(`pointerdown`,this.onGesture),window.removeEventListener(`keydown`,this.onGesture),this.wind?.dispose(),this.ambience?.dispose(),this.cloth?.dispose(),this.music?.dispose();let e=this.graph;this.graph=null,e&&e.ac.state!==`closed`&&e.ac.close().catch(()=>void 0)}awake(e){let t=e.ac.state;return t===`running`||t===`suspended`&&!document.hidden&&performance.now()-this.unlockWall<400}static readMuteFlag(){try{return new URLSearchParams(window.location.search).has(`mute`)}catch{return!1}}create(){let e=window.AudioContext??window.webkitAudioContext,t;if(!e){this.failed=!0;return}try{t=new e({latencyHint:`interactive`})}catch{this.failed=!0;return}let n=xk(t);this.graph=n,this.wind=new dj(n),this.ambience=new TA(n),this.cloth=new EA(n),this.music=new ij(n);let r=gj(this.settings.sfxVolume),i=gj(this.settings.musicVolume);n.sfx.gain.value=r,n.sfxVerb.gain.value=r,n.ui.gain.value=r,n.music.gain.value=i,n.musicVerb.gain.value=i,uk(n.master.gain,this.muted?0:gj(this.settings.masterVolume),t.currentTime,.4),this.setAmbience(this.chapter,5),this.music.setIntensity(this.musicIntensity,this.musicBlend),this.paused&&this.setPaused(!0),this.watchdog=setInterval(this.onWatchdog,120),document.addEventListener(`visibilitychange`,this.onVisibility),window.addEventListener(`pointerdown`,this.onGesture,{passive:!0}),window.addEventListener(`keydown`,this.onGesture,{passive:!0})}onWatchdog=()=>{performance.now()-this.lastUpdateWall>200&&this.tick()};onVisibility=()=>{let e=this.graph?.ac;e&&e.state!==`closed`&&(document.hidden?e.suspend().catch(()=>void 0):e.resume().catch(()=>void 0))};onGesture=()=>{let e=this.graph?.ac;e&&e.state===`suspended`&&!document.hidden&&e.resume().catch(()=>void 0)};onGust(e,t){this.wind?.triggerGust(e,t),e>=.3&&this.play(`gust`,{volume:.25+.55*Math.min(1,e)})}onClothState(e,t){if(e===t)return;let n=this.ctx.cloth?.position;t===`RUSHING`?(this.cloth?.snap(),this.play(`cloth-snap`,{position:n,volume:.9})):e===`CAUGHT`&&this.play(`cloth-release`,{position:n,volume:.9})}locate(e){let t=this.ctx.camera?.camera,n=0,r=0;if(t){let i=this.scratch.copy(e).applyMatrix4(t.matrixWorldInverse),a=Math.max(1,-i.z),o=a*Math.tan(t.fov*Math.PI/360)*t.aspect;n=i.x/Math.max(.001,o)*.85,n=n<-1?-1:n>1?1:n,r=a}let i=this.ctx.player;i&&(r=i.position.distanceTo(e)),Number.isFinite(n)||(n=0),Number.isFinite(r)||(r=0);let a=r/hj;this.spatialPan=n,this.spatialNear=1/(1+a*a);let o=(r-hj)/46;this.spatialFar=o<0?0:o>1?1:o}tick(){let e=this.graph;if(!e||e.ac.state!==`running`)return;let t=e.ac.currentTime;this.lastTickAt<0&&(this.lastTickAt=t-fj);let n=t-this.lastTickAt;if(n<fj)return;this.lastTickAt=t,n>.25&&(n=.25),this.time+=n;let r=this.time,i=!this.paused&&performance.now()-this.lastUpdateWall<250,a=this.ctx.wind,o=a?a.strength:0,s=a?a.gust:0;this.wind?.update(t,n,r,Number.isFinite(o)?o:0,Number.isFinite(s)?s:0);let c=this.wind?this.wind.level:0,l=this.ctx.player;this.ambience?.update(t,n,r,this.music?this.music.intensity:0,c,l?l.position.x:NaN,l?l.position.z:NaN,i);let u=this.ctx.cloth,d=this.clothState;u&&i&&u.beatIndex>=0?(this.locate(u.position),d.active=!0,d.energy=Number.isFinite(u.energy)?u.energy:0,d.pan=this.spatialPan,d.near=this.spatialNear,d.far=this.spatialFar,d.calling=u.state===`HIDING`||u.state===`RETURNING`):(d.active=!1,d.energy=0,d.calling=!1),this.cloth?.update(t,n,r,d),this.music?.update(t,n,r)}},vj={"crash-site":`ch1-`,"red-canyons":`ch2-`,"silent-architecture":`ch3-`,"forgotten-city":`ch4-`,"white-fields":`ch5-`,"great-structure":`ch6-`,"final-escape":`ch7-`},yj={"crash-site":[`awake`,`stones-awake`,`found-recorder`,`found-mark`]},bj=`beat:`;function xj(e,t){return`${bj}${e}/${t}`}var Sj=.75,Cj=4,wj=3,Tj=20,Ej=30,eM=2,tM=120,nM=.4,rM=.05,iM=3,aM=.25,oM=e=>e<0?0:e>1?1:e,sM=[],cM=[],lM=class{ctx;flagStore=Object.create(null);milestoneList=[];milestoneSet=new Set;chapter=null;beats=sM;zones=cM;inside=new Set;fired=new Set;queue=[];sequences=[];unsubscribers=[];generation=0;beginMode=`none`;controlHeld=!1;controlIdle=0;chapterCompleted=!1;playerHidden=!1;clothHeld=!1;lookSet=!1;fadedOut=!1;constructor(e){this.ctx=e}get flags(){return this.flagStore}get milestones(){return this.milestoneList}get activeBeatIds(){return this.sequences.map(e=>e.beat.id)}loadChapter(e,t){this.cancelRunning(),this.chapter=e,this.beats=e.storyBeats,this.zones=e.zones;let n=!1;if(t){this.clearFlags();for(let e of Object.keys(t.flags))t.flags[e]===!0&&(this.flagStore[e]=!0);this.clearMilestones();for(let e of t.milestones)this.milestoneSet.has(e)||(this.milestoneSet.add(e),this.milestoneList.push(e));n=this.chapterBegun(e)}else this.forgetChapterState(e);this.beginMode=n?`resume`:`fresh`,this.subscribe()}setFlag(e,t=!0){if(this.flagStore[e]===!0===t||(this.flagStore[e]=t,this.ctx.events.emit(`story:flag`,{flag:e,value:t}),!t))return;let n=this.beats;for(let t=0;t<n.length;t++){let r=n[t].when;r.type===`flag`&&r.flag===e&&this.trigger(n[t])}for(let t=0;t<n.length;t++){let r=n[t];if(r.requiresFlag!==e)continue;let i=r.when;(i.type===`flag`&&this.getFlag(i.flag)||i.type===`milestone`&&this.milestoneSet.has(i.id)||i.type===`zone`&&this.inside.has(i.id))&&this.trigger(r)}}getFlag(e){return this.flagStore[e]===!0}addMilestone(e){if(this.milestoneSet.has(e))return;this.milestoneSet.add(e),this.milestoneList.push(e),this.ctx.events.emit(`story:milestone`,{id:e});let t=this.beats;for(let n=0;n<t.length;n++){let r=t[n].when;r.type===`milestone`&&r.id===e&&this.trigger(t[n])}}hasMilestone(e){return this.milestoneSet.has(e)}reset(){this.cancelRunning(),this.chapter=null,this.beats=sM,this.zones=cM,this.beginMode=`none`,this.clearFlags(),this.clearMilestones()}dispose(){this.reset()}update(e){if(!this.chapter)return;let t=this.generation;if(this.beginMode!==`none`){let e=this.beginMode;if(this.beginMode=`none`,this.begin(e),t!==this.generation)return}this.updateZones(),t===this.generation&&(this.startQueued(),this.stepSequences(e,t),t===this.generation&&this.watchControl(e))}cancelRunning(){this.generation++;for(let e of this.unsubscribers)e();this.unsubscribers=[];let e=this.controlHeld;for(let t of this.sequences)t.holdsControl&&(e=!0),t.pending=null;this.sequences.length=0,this.queue.length=0,this.fired.clear(),this.inside.clear(),this.controlHeld=!1,this.controlIdle=0,this.chapterCompleted=!1,e&&this.giveControlBack(),this.releaseStoryHolds()}releaseStoryHolds(){let e=this.playerHidden,t=this.clothHeld,n=this.lookSet;this.playerHidden=!1,this.clothHeld=!1,this.lookSet=!1,this.fadedOut=!1;try{e&&this.ctx.player.setVisible(!0),n&&this.ctx.player.lookAt(null),t&&this.ctx.cloth.holdAt(null)}catch(e){console.error(`[story] could not release story-held state`,e)}}subscribe(){let e=this.ctx.events;this.unsubscribers.push(e.on(`cloth:beat-arrived`,({beat:e})=>this.onClothBeat(e.id,`arrived`)),e.on(`cloth:beat-released`,({beat:e})=>this.onClothBeat(e.id,`released`)),e.on(`interact:used`,({id:e})=>this.onInteract(e)),e.on(`player:woke`,()=>this.onPlayerWoke()))}begin(e){let t=this.beats;if(e===`resume`){this.restoreAmbience(),this.giveControlBack();try{this.ctx.player.state===`lying`&&this.track(this.ctx.player.play(`wake`),null,`resume`,`wake`)}catch(e){console.error(`[story] could not stand the explorer up on resume`,e)}}else for(let e=0;e<t.length;e++)t[e].when.type===`start`&&this.trigger(t[e]);for(let e=0;e<t.length;e++){let n=t[e].when;t[e].once!==!1&&(n.type===`flag`&&this.getFlag(n.flag)||n.type===`milestone`&&this.milestoneSet.has(n.id))&&this.trigger(t[e])}}restoreAmbience(){let e=this.chapter;if(!e)return;let t=this.beats;for(let n=0;n<2;n++)for(let r=0;r<t.length;r++){let i=t[r],a=i.when.type===`start`;if(n===0!==a)continue;let o=this.getFlag(xj(e.id,i.id));if(o||a||this.reachedOwnMilestone(i)){for(let e of i.do)try{switch(a&&!o&&(e.type===`flag`?this.setFlag(e.flag,e.value??!0):e.type===`milestone`&&this.addMilestone(e.id)),e.type){case`wind-profile`:this.ctx.wind.setProfile(e.profile,aM);break;case`atmosphere`:this.ctx.atmosphere.adjust(e.partial,aM);break;case`music`:this.ctx.audio.setMusicIntensity(e.intensity,2);break;case`player-confidence`:this.ctx.player.confidence=oM(e.value);break;case`cloth-temperament`:this.ctx.cloth.temperament=oM(e.value);break;case`camera-framing`:this.ctx.camera.setFraming(e.framing,aM);break;case`player-visible`:this.ctx.player.setVisible(e.visible),this.playerHidden=!e.visible;break;case`cloth-hold`:this.ctx.cloth.holdAt(e.anchor),this.clothHeld=e.anchor!==null}}catch(t){console.error(`[story] restoring "${i.id}" (${e.type}) failed`,t)}a&&(i.once!==!1&&this.fired.add(i.id),o||(this.flagStore[xj(e.id,i.id)]=!0))}}}reachedOwnMilestone(e){for(let t of e.do)if(t.type===`milestone`&&this.milestoneSet.has(t.id))return!0;return!1}chapterBegun(e){if(this.milestoneList.length===0)return!1;let t=vj[e.id],n=this.collectOwnedMilestones(e);for(let e of this.milestoneList)if(e.startsWith(t)||n.has(e))return!0;return!1}collectOwnedMilestones(e){let t=new Set;for(let n of e.storyBeats)for(let e of n.do)e.type===`milestone`&&t.add(e.id);return t}forgetChapterState(e){let t=vj[e.id],n=`${bj}${e.id}/`,r=new Set(yj[e.id]??[]);for(let t of e.storyBeats)for(let e of t.do)e.type===`flag`&&r.add(e.flag);for(let t of e.route.beats)t.requiresFlag&&r.add(t.requiresFlag);for(let e of Object.keys(this.flagStore))(r.has(e)||e.startsWith(t)||e.startsWith(n))&&delete this.flagStore[e];let i=this.collectOwnedMilestones(e),a=0;for(let e=0;e<this.milestoneList.length;e++){let n=this.milestoneList[e];n.startsWith(t)||i.has(n)?this.milestoneSet.delete(n):this.milestoneList[a++]=n}this.milestoneList.length=a}clearFlags(){for(let e of Object.keys(this.flagStore))delete this.flagStore[e]}clearMilestones(){this.milestoneList.length=0,this.milestoneSet.clear()}trigger(e){let t=this.chapter;if(!t||e.requiresFlag!==void 0&&!this.getFlag(e.requiresFlag))return;let n=e.once!==!1;n&&(this.fired.has(e.id)||this.getFlag(xj(t.id,e.id)))||this.isActive(e)||(n&&this.fired.add(e.id),this.queue.push(e))}isActive(e){for(let t=0;t<this.queue.length;t++)if(this.queue[t]===e)return!0;for(let t=0;t<this.sequences.length;t++)if(this.sequences[t].beat===e)return!0;return!1}onClothBeat(e,t){let n=this.beats;for(let r=0;r<n.length;r++){let i=n[r].when;i.type===`cloth-beat`&&i.beatId===e&&i.phase===t&&this.trigger(n[r])}}onInteract(e){let t=this.beats;for(let n=0;n<t.length;n++){let r=t[n].when;r.type===`interact`&&r.id===e&&this.trigger(t[n])}}onZoneEnter(e){let t=this.beats;for(let n=0;n<t.length;n++){let r=t[n].when;r.type===`zone`&&r.id===e&&this.trigger(t[n])}}onPlayerWoke(){for(let e=0;e<this.sequences.length;e++){let t=this.sequences[e].pending;t&&t.kind===`player-action`&&t.action===`wake`&&(t.settled=!0)}}updateZones(){let e=this.zones;if(e.length===0)return;let t=this.generation,n=this.ctx.player.position,r=n.x,i=n.z;for(let n=0;n<e.length;n++){let a=e[n],o=r-a.center.x,s=i-a.center.z,c=o*o+s*s;if(this.inside.has(a.id)){let e=a.radius+Sj;c>e*e&&(this.inside.delete(a.id),this.ctx.events.emit(`zone:exit`,{id:a.id}))}else if(c<=a.radius*a.radius){if(this.inside.add(a.id),this.ctx.events.emit(`zone:enter`,{id:a.id}),t!==this.generation)return;this.onZoneEnter(a.id)}if(t!==this.generation)return}}startQueued(){if(this.queue.length!==0){for(let e=0;e<this.queue.length;e++)this.sequences.push({beat:this.queue[e],index:0,wait:0,pending:null,fresh:!0,holdsControl:!1});this.queue.length=0}}stepSequences(e,t){let n=this.sequences,r=!1;for(let i=0;i<n.length;i++){let a=n[i],o;try{o=this.step(a,e,t)}catch(e){if(console.error(`[story] beat "${a.beat.id}" aborted`,e),t!==this.generation)return;this.abort(a),o=!0}if(t!==this.generation)return;o&&(a.index=-1,r=!0)}if(!r)return;let i=0;for(let e=0;e<n.length;e++)n[e].index>=0&&(n[i++]=n[e]);n.length=i}step(e,t,n){let r=e.fresh?0:t;e.fresh=!1;let i=e.beat.do;for(;;){if(e.wait>0){if(e.wait>r)return e.wait-=r,!1;r-=e.wait,e.wait=0}let a=e.pending;if(a){if(!this.pendingDone(a,t,e.beat.id))return!1;e.pending=null}if(e.index>=i.length)return this.finish(e),!0;let o=i[e.index++];try{this.run(e,o)}catch(t){console.error(`[story] beat "${e.beat.id}" action "${o.type}" failed`,t)}if(n!==this.generation)return!1}}pendingDone(e,t,n){if(e.settled)return!0;if(e.kind===`shot`){if(this.ctx.camera.inShot)e.sawInShot=!0;else if(e.sawInShot)return!0}else if(e.kind===`player-walk`&&e.walkTarget){let t=this.ctx.player.position,n=t.x-e.walkTarget.x,r=t.z-e.walkTarget.z;if(n*n+r*r<=e.walkStop*e.walkStop)return!0}return e.timeout-=t,e.timeout<=0&&(e.kind!==`fade`&&console.warn(`[story] beat "${n}": awaited ${e.kind} never finished — continuing`),!0)}finish(e){let t=this.chapter;t&&e.beat.once!==!1&&this.setFlag(xj(t.id,e.beat.id),!0)}abort(e){if(e.pending=null,e.holdsControl){e.holdsControl=!1;for(let t=0;t<this.sequences.length;t++)if(this.sequences[t]!==e&&this.sequences[t].holdsControl)return;this.giveControlBack()}}giveControlBack(){this.controlHeld=!1,this.controlIdle=0;try{this.ctx.player.controlEnabled=!0}catch(e){console.error(`[story] could not restore player control`,e)}}watchControl(e){if(!this.controlHeld&&!this.fadedOut||this.chapterCompleted)this.controlIdle=0;else if(this.sequences.length>0||this.queue.length>0)this.controlIdle=0;else if(this.controlIdle+=e,this.controlIdle>=iM&&(this.controlHeld&&(console.warn(`[story] player control was left disabled with no story sequence running — restoring it`),this.giveControlBack()),this.fadedOut)){console.warn(`[story] the screen was left faded out with no story sequence running — fading back in`),this.fadedOut=!1,this.controlIdle=0;try{this.track(this.ctx.ui.fadeTo(0,1.5),null,`watchdog`,`fade`)}catch(e){console.error(`[story] could not fade back in`,e)}}}run(e,t){let n=this.ctx;switch(t.type){case`wait`:e.wait=t.seconds>0?t.seconds:0;break;case`card`:n.events.emit(`story:card`,{title:t.title,subtitle:t.subtitle,duration:t.duration,style:t.style});break;case`shot`:{let r=t.shot,i=n.camera.playShot(r);if(t.wait===!1)this.track(i,null,e.beat.id,`shot`);else{let t=(r.blendIn??Cj)+Math.max(0,r.hold)+(r.blendOut??Cj);this.awaitPromise(e,`shot`,t+wj,i)}break}case`gust`:n.wind.triggerGust(t.power,t.duration,t.heading);break;case`flag`:this.setFlag(t.flag,t.value??!0);break;case`milestone`:this.addMilestone(t.id);break;case`cloth-react`:n.cloth.react(t.kind,t.target);break;case`cloth-temperament`:n.cloth.temperament=oM(t.value);break;case`cloth-hold`:n.cloth.holdAt(t.anchor),this.clothHeld=t.anchor!==null;break;case`fade`:{let r=t.seconds>0?t.seconds:0;this.fadedOut=t.opacity>.5,this.controlIdle=0;let i=n.ui.fadeTo(t.opacity,r);t.wait===!1?this.track(i,null,e.beat.id,`fade`):this.awaitPromise(e,`fade`,r+eM,i);break}case`camera-framing`:n.camera.setFraming(t.framing,t.blend);break;case`wind-profile`:n.wind.setProfile(t.profile,t.blend);break;case`atmosphere`:n.atmosphere.adjust(t.partial,t.blend);break;case`sound`:n.audio.play(t.id);break;case`music`:n.audio.setMusicIntensity(t.intensity,t.blend);break;case`player-control`:n.player.controlEnabled=t.enabled,e.holdsControl=!t.enabled,this.controlHeld=!t.enabled,this.controlIdle=0;break;case`player-action`:{let r=n.player.play(t.action);if(t.wait===!1)this.track(r,null,e.beat.id,`player-action`);else{let n=this.awaitPromise(e,`player-action`,Tj,r);n.action=t.action}break}case`player-confidence`:n.player.confidence=oM(t.value);break;case`player-look`:n.player.lookAt(t.target),this.lookSet=t.target!==null;break;case`player-walk`:{let r=n.player.walkTo(t.target,{sprint:t.sprint,stopDistance:t.stopDistance});if(t.wait===!1)this.track(r,null,e.beat.id,`player-walk`);else{let n=this.awaitPromise(e,`player-walk`,Ej,r);n.walkTarget=t.target,n.walkStop=(t.stopDistance??nM)+rM}break}case`player-visible`:n.player.setVisible(t.visible),this.playerHidden=!t.visible;break;case`call`:{let r=t.fn(n);r&&typeof r.then==`function`&&this.awaitPromise(e,`call`,tM,r);break}case`complete-chapter`:{let e=this.chapter;if(!e)break;this.chapterCompleted=!0,n.events.emit(`chapter:complete`,{id:e.id,next:t.next});break}default:console.warn(`[story] unknown action`,t)}}awaitPromise(e,t,n,r){let i={kind:t,settled:!1,timeout:n,sawInShot:!1,action:null,walkTarget:null,walkStop:0};return e.pending=i,this.track(r,i,e.beat.id,t),i}track(e,t,n,r){let i=this.generation;Promise.resolve(e).then(()=>{t&&(t.settled=!0)},e=>{t&&(t.settled=!0),i===this.generation&&console.error(`[story] beat "${n}": ${r} failed`,e)})}};function uM(e,t={},n=[]){let r=document.createElement(e);if(t.class&&(r.className=t.class),t.text!==void 0&&(r.textContent=t.text),t.attrs)for(let[e,n]of Object.entries(t.attrs))r.setAttribute(e,n);for(let e of n)r.appendChild(e);return r}function dM(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}var fM=e=>e<0?0:e>1?1:e,pM=`The Last Wind`,mM=`The wind knows the way.`,hM=`last-wind:hint-move`,gM=6,_M=4.5,vM=class e{ctx;callbacks;root;fadeEl;cardEl;cardTitle;cardSubtitle;interactEl;moveEl;mainList;screens;stack=[];settings;refreshers=[];disposers=[];mainDisposers=[];bucket=this.disposers;disposed=!1;audioUnlocked=!1;fadeTimer=null;fadeResolve=null;cardTimers=[];lastCardKey=``;lastCardAt=-1/0;moveHintDone;moveHintTimer=null;moveHintIdle=0;constructor(t,n){this.ctx=t,this.callbacks=n,this.settings={...t.settings},this.moveHintDone=e.readFlag(hM),this.interactEl=uM(`div`,{class:`lw-interact`,attrs:{"aria-hidden":`true`}},[uM(`span`,{class:`lw-interact__ring`,text:`E`})]),this.moveEl=uM(`div`,{class:`lw-move`,attrs:{"aria-hidden":`true`}},[`W`,`A`,`S`,`D`].map(e=>uM(`span`,{text:e})));let r=uM(`div`,{class:`lw-hints`},[this.interactEl,this.moveEl]);this.fadeEl=uM(`div`,{class:`lw-fade`,attrs:{"aria-hidden":`true`}}),this.cardTitle=uM(`div`,{class:`lw-card__title`}),this.cardSubtitle=uM(`div`,{class:`lw-card__subtitle`}),this.cardEl=uM(`div`,{class:`lw-card`,attrs:{role:`status`,"aria-live":`polite`}},[this.cardTitle,uM(`div`,{class:`lw-card__rule`}),this.cardSubtitle]);let i=uM(`div`,{class:`lw-scrim`,attrs:{"aria-hidden":`true`}});this.mainList=uM(`nav`,{class:`lw-list`,attrs:{role:`menu`,"aria-label":`Main menu`}}),this.screens={main:this.buildMain(),pause:this.buildPause(),settings:this.buildSettings(),credits:this.buildCredits()},this.root=uM(`div`,{class:`lw-ui`},[r,this.fadeEl,this.cardEl,i,this.screens.main.el,this.screens.pause.el,this.screens.settings.el,this.screens.credits.el]),(t.renderer.domElement.parentElement??document.body).appendChild(this.root),this.render(),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`pointerdown`,this.onFirstGesture,!0),this.disposers.push(()=>window.removeEventListener(`keydown`,this.onKeyDown),()=>window.removeEventListener(`keyup`,this.onKeyUp),()=>window.removeEventListener(`pointerdown`,this.onFirstGesture,!0));let a=t.events;this.disposers.push(a.on(`story:card`,({title:e,subtitle:t,duration:n,style:r})=>this.showCard(e,t,n,r)),a.on(`game:pause`,({paused:e})=>this.setPaused(e)),a.on(`interact:available`,({id:e})=>this.interactEl.classList.toggle(`is-visible`,e!==null)),a.on(`player:woke`,()=>this.armMoveHint()),a.on(`player:step`,()=>{this.moveHintTimer!==null&&this.finishMoveHint()}),a.on(`settings:changed`,e=>{this.settings={...e},this.refreshSettings()}))}showMainMenu(e){this.disposed||(this.buildMainList(e.canContinue),this.root.classList.add(`is-fresh`),this.stack=[`main`],this.interactEl.classList.remove(`is-visible`),this.render())}hideMainMenu(){this.stack[0]===`main`&&(this.stack=[],this.render())}setPaused(e){if(!this.disposed){if(e){if(this.stack[0]===`main`||this.stack[0]===`pause`)return;this.resetScreen(this.screens.pause),this.stack=[`pause`],this.render()}else this.stack[0]===`pause`&&(this.stack=[],this.render())}}fadeTo(e,t){let n=fM(Number.isFinite(e)?e:0),r=this.fadeEl;this.fadeTimer!==null&&clearTimeout(this.fadeTimer),this.fadeTimer=null;let i=this.fadeResolve;if(this.fadeResolve=null,i?.(),this.disposed||!(t>0))return r.style.transition=`none`,r.style.opacity=String(n),Promise.resolve();let a=getComputedStyle(r).opacity;return r.style.transition=`none`,r.style.opacity=a,r.offsetWidth,r.style.transition=`opacity ${t}s cubic-bezier(0.45, 0, 0.55, 1)`,r.style.opacity=String(n),new Promise(e=>{this.fadeResolve=e,this.fadeTimer=setTimeout(()=>{this.fadeTimer=null,this.fadeResolve=null,e()},t*1e3+30)})}showCard(e,t,n,r=`chapter`){if(this.disposed)return;let i=(e??``).trim(),a=(t??``).trim();if(!i&&!a)return;let o=n!==void 0&&Number.isFinite(n)&&n>0?n:_M,s=r===`chapter`&&!i?`line`:r,c=i,l=a;s===`line`?(c=``,l=i&&a?`${i}
${a}`:i||a):s===`title`&&!i&&(c=a,l=``);let u=`${s}
${c}
${l}`,d=performance.now();if(u===this.lastCardKey&&d-this.lastCardAt<800)return;this.lastCardKey=u,this.lastCardAt=d;for(let e of this.cardTimers)clearTimeout(e);this.cardTimers=[];let f=this.cardEl,p=()=>{f.classList.remove(`is-swapping`),this.cardTitle.textContent=c,this.cardSubtitle.textContent=l,f.classList.toggle(`lw-card--single`,!c||!l),f.classList.toggle(`lw-card--line`,s===`line`),f.classList.toggle(`lw-card--title`,s===`title`),f.offsetWidth,f.classList.add(`is-visible`),this.root.classList.toggle(`has-card`,s!==`title`),this.cardTimers.push(setTimeout(()=>{f.classList.remove(`is-visible`),this.root.classList.remove(`has-card`)},(1.8+o)*1e3))};f.classList.contains(`is-visible`)?(f.classList.add(`is-swapping`),f.classList.remove(`is-visible`),this.cardTimers.push(setTimeout(p,560))):p()}showCredits(){this.disposed||this.stack.includes(`credits`)||this.open(`credits`)}dispose(){if(this.disposed)return;this.disposed=!0;for(let e of this.disposers)e();this.disposers.length=0;for(let e of this.mainDisposers)e();this.mainDisposers.length=0,this.fadeTimer!==null&&clearTimeout(this.fadeTimer),this.fadeTimer=null;let e=this.fadeResolve;this.fadeResolve=null,e?.();for(let e of this.cardTimers)clearTimeout(e);this.cardTimers=[],this.moveHintTimer!==null&&clearInterval(this.moveHintTimer),this.moveHintTimer=null,this.stack=[],this.root.remove()}buildMain(){let t=uM(`header`,{class:`lw-title`},[uM(`h1`,{class:`lw-title__name`,text:pM}),uM(`div`,{class:`lw-thread`,attrs:{"aria-hidden":`true`}}),uM(`p`,{class:`lw-title__tagline`,text:mM})]);return{id:`main`,el:uM(`section`,{class:`lw-screen lw-screen--main`,attrs:{"aria-label":pM}},[t,this.mainList,e.footer([[`↑ ↓`,`Choose`],[`Enter`,`Select`]])]),items:[],index:0}}buildMainList(e){let t=this.screens.main;for(let e of this.mainDisposers)e();this.mainDisposers.length=0,this.mainList.replaceChildren();let n=[];t.items=n,this.bucket=this.mainDisposers,e&&n.push(this.textItem(t,`Continue`,()=>{this.closeAll(),this.defer(()=>this.callbacks.onContinue())}));let r=()=>{this.closeAll(),this.defer(()=>this.callbacks.onStart())};n.push(e?this.confirmItem(t,`New Journey`,`Begin again?`,r):this.textItem(t,`New Journey`,r)),n.push(this.textItem(t,`Settings`,()=>this.open(`settings`))),n.push(this.textItem(t,`Credits`,()=>this.open(`credits`))),this.bucket=this.disposers;for(let e of n)this.mainList.appendChild(e.el);t.index=0}buildPause(){let t=uM(`nav`,{class:`lw-list`,attrs:{role:`menu`,"aria-label":`Pause menu`}}),n={id:`pause`,el:uM(`section`,{class:`lw-screen lw-screen--pause`,attrs:{"aria-label":`Paused`}},[uM(`h2`,{class:`lw-heading`,text:`Paused`}),uM(`div`,{class:`lw-thread`,attrs:{"aria-hidden":`true`}}),t,e.footer([[`↑ ↓`,`Choose`],[`Enter`,`Select`],[`Esc`,`Resume`]])]),items:[],index:0};n.items=[this.textItem(n,`Resume`,()=>this.resume()),this.confirmItem(n,`Restart Chapter`,`Restart the chapter?`,()=>{this.closeAll(),this.defer(()=>this.callbacks.onRestartChapter())}),this.textItem(n,`Settings`,()=>this.open(`settings`)),this.textItem(n,`Quit to Menu`,()=>{this.closeAll(),this.defer(()=>this.callbacks.onQuitToMenu())})];for(let e of n.items)t.appendChild(e.el);return n}buildSettings(){let t=uM(`div`,{class:`lw-rows`}),n={id:`settings`,el:uM(`section`,{class:`lw-screen lw-screen--settings`,attrs:{"aria-label":`Settings`}},[uM(`h2`,{class:`lw-heading`,text:`Settings`}),uM(`div`,{class:`lw-thread`,attrs:{"aria-hidden":`true`}}),t,e.footer([[`↑ ↓`,`Choose`],[`← →`,`Adjust`],[`Esc`,`Back`]])]),items:[],index:0},r=[[`Low`,`low`],[`Medium`,`medium`],[`High`,`high`]],i=[[`On`,!0],[`Off`,!1]];n.items=[this.choiceRow(n,`Graphics`,r,()=>this.settings.quality,e=>this.commit({...this.settings,quality:e})),this.choiceRow(n,`Shadows`,i,()=>this.settings.shadows,e=>this.commit({...this.settings,shadows:e})),this.choiceRow(n,`Post-processing`,i,()=>this.settings.postFx,e=>this.commit({...this.settings,postFx:e})),this.sliderRow(n,`Master volume`,`masterVolume`),this.sliderRow(n,`Music`,`musicVolume`),this.sliderRow(n,`Effects`,`sfxVolume`),this.textItem(n,`Back`,()=>this.back(),`lw-item--back`)];for(let e of n.items)t.appendChild(e.el);return this.refreshSettings(),n}buildCredits(){let e=uM(`nav`,{class:`lw-list`,attrs:{role:`menu`,"aria-label":`Credits`}}),t={id:`credits`,el:uM(`section`,{class:`lw-screen lw-screen--credits`,attrs:{"aria-label":`Credits`}},[uM(`header`,{class:`lw-title`},[uM(`h2`,{class:`lw-title__name`,text:pM}),uM(`div`,{class:`lw-thread`,attrs:{"aria-hidden":`true`}})]),uM(`div`,{class:`lw-credits`},[uM(`p`,{text:`A journey in seven chapters`}),uM(`p`,{text:`Built with Three.js`}),uM(`p`,{text:`Design, code, art and sound generated procedurally`}),uM(`p`,{class:`lw-credits__line`,text:mM})]),e]),items:[],index:0};return t.items=[this.textItem(t,`Back`,()=>this.back(),`lw-item--back`)],e.appendChild(t.items[0].el),t}static footer(e){let t=uM(`p`,{class:`lw-foot`,attrs:{"aria-hidden":`true`}});return e.forEach(([e,n],r)=>{r>0&&t.appendChild(document.createTextNode(` · `)),t.appendChild(uM(`b`,{text:e})),t.appendChild(document.createTextNode(` ${n}`))}),t}textItem(e,t,n,r=``){let i={el:uM(`button`,{class:r?`lw-item ${r}`:`lw-item`,text:t,attrs:{type:`button`,role:`menuitem`,tabindex:`-1`}}),activate:n};return this.bindPointer(e,i),i}confirmItem(e,t,n,r){let i=!1,a=this.textItem(e,t,()=>{i?(o(),r()):(i=!0,a.el.textContent=n,a.el.classList.add(`is-confirm`))}),o=()=>{i=!1,a.el.textContent=t,a.el.classList.remove(`is-confirm`)};return a.leave=o,a}choiceRow(e,t,n,r,i){let a=uM(`span`,{class:`lw-seg`}),o=uM(`div`,{class:`lw-row`,attrs:{role:`group`,"aria-label":t,tabindex:`-1`}},[uM(`span`,{class:`lw-row__label`,text:t}),a]),s=()=>n.findIndex(([,e])=>e===r()),c=e=>{e===s()||e<0||e>=n.length||i(n[e][1])},l={el:o,adjust:e=>c(s()+e),activate:()=>c((s()+1)%n.length)},u=n.map(([t],n)=>{let r=uM(`button`,{class:`lw-seg__opt`,text:t,attrs:{type:`button`,tabindex:`-1`}});return this.disposers.push(dM(r,`click`,t=>{t.stopPropagation(),this.select(e,e.items.indexOf(l),!0),n!==s()&&this.sound(`ui-select`),c(n)})),a.appendChild(r),r});return this.refreshers.push(()=>{let e=s();u.forEach((t,n)=>{t.classList.toggle(`is-on`,n===e),t.setAttribute(`aria-pressed`,String(n===e))})}),this.bindPointer(e,l,!1),l}sliderRow(e,t,n){let r=uM(`span`,{class:`lw-slider__track`},[uM(`span`,{class:`lw-slider__fill`}),uM(`span`,{class:`lw-slider__thumb`})]),i=uM(`span`,{class:`lw-slider__value`}),a=uM(`span`,{class:`lw-slider`,attrs:{role:`slider`,"aria-label":t,"aria-valuemin":`0`,"aria-valuemax":`100`}},[r,i]),o=uM(`div`,{class:`lw-row`,attrs:{tabindex:`-1`}},[uM(`span`,{class:`lw-row__label`,text:t}),a]),s=e=>{let t=Math.round(fM(e)*100)/100;if(t===this.settings[n])return;let r={...this.settings};r[n]=t,this.commit(r),this.sound(`ui-move`)},c={el:o,adjust:e=>s(Math.round((this.settings[n]+e*.05)*20)/20)},l=!1,u=e=>{let t=r.getBoundingClientRect();t.width<=0||s((e.clientX-t.left)/t.width)};return this.disposers.push(dM(r,`pointerdown`,t=>{if(t.button===0||t.pointerType!==`mouse`){t.preventDefault(),l=!0;try{r.setPointerCapture(t.pointerId)}catch{}this.select(e,e.items.indexOf(c),!0),u(t)}}),dM(r,`pointermove`,e=>{l&&u(e)}),dM(r,`pointerup`,()=>{l=!1}),dM(r,`pointercancel`,()=>{l=!1})),this.refreshers.push(()=>{let e=fM(this.settings[n]),t=String(Math.round(e*100));r.style.setProperty(`--lw-value`,String(e)),i.textContent=t,a.setAttribute(`aria-valuenow`,t)}),this.bindPointer(e,c,!1),c}bindPointer(e,t,n=!0){this.bucket.push(dM(t.el,`pointermove`,n=>{n.pointerType===`mouse`&&this.select(e,e.items.indexOf(t))})),n&&this.bucket.push(dM(t.el,`click`,()=>{this.current()===e&&(this.select(e,e.items.indexOf(t),!0),this.activate(t))}))}current(){let e=this.stack[this.stack.length-1];return e?this.screens[e]:null}open(e){let t=this.screens[e];this.resetScreen(t),e===`settings`&&this.refreshSettings(),this.root.classList.remove(`is-fresh`),this.stack.push(e),this.render()}resetScreen(e){for(let t of e.items)t.leave?.();e.index=0}closeAll(){this.stack=[],this.render()}resume(){this.closeAll(),this.defer(()=>this.callbacks.onResume())}back(){let e=this.stack[0];this.stack.length>1?(this.stack.pop(),this.render()):e===`pause`?this.resume():e===`credits`&&(this.closeAll(),this.defer(()=>this.callbacks.onQuitToMenu()))}select(e,t,n=!1){if(t<0||t>=e.items.length)return;let r=t!==e.index;r&&e.items[e.index]?.leave?.(),e.index=t,this.paintSelection(e),r&&!n&&this.sound(`ui-move`)}paintSelection(e){if(e.items.forEach((t,n)=>t.el.classList.toggle(`is-selected`,n===e.index)),this.current()!==e)return;let t=e.items[e.index]?.el;t&&document.activeElement!==t&&t.focus({preventScroll:!0})}activate(e){e.activate&&(this.sound(`ui-select`),e.activate())}render(){let e=this.current(),t=this.stack[0];this.root.classList.toggle(`is-menu`,e!==null),e&&t?(this.root.dataset.screen=e.id,this.root.dataset.root=t):(delete this.root.dataset.screen,delete this.root.dataset.root);for(let t of Object.values(this.screens)){let n=t===e;t.el.classList.toggle(`is-active`,n),t.el.toggleAttribute(`inert`,!n),t.el.setAttribute(`aria-hidden`,String(!n))}if(e)this.paintSelection(e);else{let e=document.activeElement;e instanceof HTMLElement&&this.root.contains(e)&&e.blur()}}onKeyDown=e=>{this.onFirstGesture(e);let t=this.current();if(t&&!(e.metaKey||e.ctrlKey||e.altKey)){switch(e.code){case`ArrowUp`:case`KeyW`:this.move(t,-1);break;case`ArrowDown`:case`KeyS`:this.move(t,1);break;case`Tab`:this.move(t,e.shiftKey?-1:1);break;case`ArrowLeft`:case`KeyA`:this.adjust(t,-1);break;case`ArrowRight`:case`KeyD`:this.adjust(t,1);break;case`Enter`:case`NumpadEnter`:case`Space`:case`KeyE`:{let n=t.items[t.index];!e.repeat&&n&&this.activate(n);break}case`Escape`:case`Backspace`:e.repeat||(this.stack.length>1&&this.sound(`ui-select`),this.back());break;default:return}e.preventDefault()}};onKeyUp=e=>{this.current()&&(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&e.preventDefault()};onFirstGesture=e=>{if(this.audioUnlocked||!e.isTrusted)return;this.audioUnlocked=!0,window.removeEventListener(`pointerdown`,this.onFirstGesture,!0);let t=this.ctx.audio;t&&t.unlock().catch(()=>void 0)};move(e,t){let n=e.items.length;n!==0&&this.select(e,(e.index+t+n)%n)}adjust(e,t){let n=e.items[e.index];if(!n?.adjust)return;let r=this.settings;n.adjust(t),this.settings!==r&&!n.el.querySelector(`.lw-slider`)&&this.sound(`ui-move`)}commit(e){this.settings=e,this.refreshSettings(),this.callbacks.onSettingsChanged({...e})}refreshSettings(){for(let e of this.refreshers)e()}sound(e){let t=this.ctx.audio;if(t)try{t.play(e)}catch{}}defer(e){let t=!1,n=()=>{t||this.disposed||(t=!0,e())};requestAnimationFrame(n),setTimeout(n,160)}armMoveHint(){if(this.moveHintDone||this.moveHintTimer!==null||this.disposed)return;this.moveHintIdle=0;let e=.25;this.moveHintTimer=setInterval(()=>{if(this.stack.length>0||document.hidden)return;let t=this.ctx.input,n=this.ctx.player;t&&t.move.lengthSq()>.04||n&&n.speed>.5?this.finishMoveHint():(this.moveHintIdle+=e,this.moveHintIdle>=gM&&this.moveEl.classList.add(`is-visible`))},e*1e3)}finishMoveHint(){this.moveHintDone=!0,this.moveHintTimer!==null&&clearInterval(this.moveHintTimer),this.moveHintTimer=null,this.moveEl.classList.remove(`is-visible`),e.writeFlag(hM)}static readFlag(e){try{return window.localStorage.getItem(e)===`1`}catch{return!1}}static writeFlag(e){try{window.localStorage.setItem(e,`1`)}catch{}}},yM=.05,bM=class{ctx;debug;container;renderer;terrainProxy=new u0;mutableCtx;particles;interaction;postfx;mode=`boot`;elapsed=0;lastTime=0;rafId=0;chapter=null;chapterPristine=!1;frameErrorLogged=!1;inCredits=!1;options;constructor(e,t={}){this.container=e,this.options=t;let n=new r0({antialias:!0,powerPreference:`high-performance`});n.outputColorSpace=I,n.shadowMap.enabled=!0,n.setClearColor(789258,1),n.info.autoReset=!1,e.appendChild(n.domElement),this.renderer=n;let r=new _S,i={...r.loadSettings()},a={scene:new Ei,renderer:n,events:new i0,settings:i,terrain:this.terrainProxy,save:r,chapter:null};this.mutableCtx=a,this.ctx=a,a.input=new aS(n.domElement),a.collision=new fw,a.wind=new CS(a),a.atmosphere=new lT(a),a.camera=new mD(a),a.player=new rk(a),a.cloth=new aw(a),this.particles=new lw(a),a.audio=new _j(a),a.story=new lM(a),this.interaction=new ok(a),a.ui=new vM(a,{onStart:()=>void this.startNewGame(),onContinue:()=>void this.continueGame(),onResume:()=>this.setPaused(!1),onRestartChapter:()=>void this.restartChapter(),onQuitToMenu:()=>void this.quitToMenu(),onSettingsChanged:e=>this.applySettings(e,!0)}),this.postfx=new sE(a),this.debug=new xM(this),a.events.on(`story:milestone`,()=>this.saveProgress()),a.events.on(`cloth:beat-arrived`,()=>this.saveProgress()),a.events.on(`chapter:complete`,e=>void this.onChapterComplete(e.id,e.next)),window.addEventListener(`resize`,this.onResize),document.addEventListener(`visibilitychange`,this.onVisibility)}async init(){let e=this.ctx,t=[e.input,e.collision,e.wind,e.atmosphere,e.camera,e.player,e.cloth,this.particles,e.audio,e.story,this.interaction,e.ui,this.postfx];for(let e of t){let t=e.init;typeof t==`function`&&await t.call(e)}this.applySettings(e.settings,!1),this.onResize(),await e.ui.fadeTo(1,0),await this.buildChapter(g9),this.chapterPristine=!0,e.player.setLying(),e.player.controlEnabled=!1,e.input.enabled=!1,this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.frame),this.options.skipMenu?await this.startNewGame():(this.mode=`menu`,e.ui.showMainMenu({canContinue:e.save.hasSave()}),e.ui.fadeTo(0,2.5))}async buildChapter(e){let t=this.mutableCtx,n=_9[e];if(!n)throw Error(`Chapter "${e}" is not built yet`);this.disposeChapter(),t.collision.clear(),t.wind.clearZones(),t.camera.clearInterests();let r=await n(t);this.chapter=r,t.chapter=r,this.terrainProxy.target=r.terrain,t.scene.add(r.group);for(let e of r.windZones)t.wind.removeZone(e.id),t.wind.addZone(e);for(let e of r.cameraInterests)t.camera.addInterest(e);return t.atmosphere.apply(r.atmosphere,0),t.wind.setProfile(r.windProfile,0),t.camera.setFraming({...o0,...r.cameraFraming},0),t.audio.setAmbience(r.id,2),t.audio.setMusicIntensity(0,1),t.player.teleport(r.spawn.position,r.spawn.heading),t.player.lookAt(null),t.cloth.setRoute(r.route,0),t.camera.follow(t.player.object),t.camera.snap(),r}beginChapter(e){let t=this.ctx,n=this.chapter;if(n){if(this.chapterPristine=!1,e){if(e.player){let r=e.player,i=new R(r.x,n.terrain.heightAt(r.x,r.z),r.z);t.player.teleport(i,r.heading)}let r=yn.clamp(e.beatIndex,0,n.route.beats.length-1);t.cloth.setRoute(n.route,r),t.camera.snap(),t.story.loadChapter(n,{flags:{...e.flags},milestones:[...e.milestones]})}else t.story.loadChapter(n);n.id!==`crash-site`&&t.player.state===`lying`&&t.player.play(`wake`),n.id!==`crash-site`&&(t.player.controlEnabled=!0),t.input.enabled=!0,t.events.emit(`chapter:loaded`,{id:n.id})}}disposeChapter(){let e=this.chapter;if(e){this.ctx.scene.remove(e.group);try{e.dispose()}catch(e){console.error(`[game] chapter dispose failed`,e)}this.chapter=null,this.mutableCtx.chapter=null,this.terrainProxy.target=null}}async enterChapter(e,t,n=1.2,r=3){let i=this.ctx;this.mode=`transition`,i.input.enabled=!1,await i.ui.fadeTo(1,n),i.ui.hideMainMenu(),i.ui.setPaused(!1),i.audio.setPaused(!1),this.chapterPristine&&this.chapter?.id===e||await this.buildChapter(e),this.beginChapter(t),this.mode=`playing`,i.ui.fadeTo(0,r)}async startNewGame(){if(this.mode===`transition`)return;await this.ctx.audio.unlock(),this.ctx.save.clear(),this.ctx.story.reset();let e=this.options.startChapter&&_9[this.options.startChapter]?this.options.startChapter:g9;await this.enterChapter(e,null)}async continueGame(){if(this.mode===`transition`)return;await this.ctx.audio.unlock();let e=this.ctx.save.load();!e||!_9[e.chapter]?await this.startNewGame():(this.ctx.story.reset(),await this.enterChapter(e.chapter,e))}async restartChapter(){if(this.mode===`transition`||!this.chapter)return;let e=this.chapter.id;this.chapterPristine=!1,this.ctx.events.emit(`game:pause`,{paused:!1}),await this.enterChapter(e,null,.8,2.5),this.saveProgress()}async quitToMenu(e=!1){if(this.mode===`transition`&&!e&&!this.inCredits)return;this.inCredits=!1;let t=this.ctx;this.mode=`transition`,t.input.enabled=!1,await t.ui.fadeTo(1,1),t.ui.setPaused(!1),t.audio.setPaused(!1),t.events.emit(`game:pause`,{paused:!1}),t.story.reset(),t.player.setVisible(!0),t.cloth.holdAt(null),await this.buildChapter(g9),this.chapterPristine=!0,t.player.setLying(),t.player.controlEnabled=!1,this.mode=`menu`,t.ui.showMainMenu({canContinue:t.save.hasSave()}),t.ui.fadeTo(0,2)}async onChapterComplete(e,t){if(this.mode===`transition`)return;let n=this.ctx;if(t&&_9[t]){let e={version:1,chapter:t,beatIndex:0,flags:{...n.story.flags},milestones:[...n.story.milestones],player:null,savedAt:Date.now()};n.save.save(e),await this.enterChapter(t,e,2.5,3.5)}else e===`final-escape`?(this.mode=`transition`,n.input.enabled=!1,n.save.clear(),this.inCredits=!0,n.ui.showCredits()):(this.mode=`transition`,n.input.enabled=!1,n.player.controlEnabled=!1,n.audio.setMusicIntensity(0,6),await n.ui.fadeTo(1,3.5),n.save.clear(),n.ui.showCard(ov.title,ov.subtitle,ov.duration,ov.style),await this.waitRealtime(6e3),await this.quitToMenu(!0))}waitRealtime(e){return new Promise(t=>window.setTimeout(t,e))}saveProgress(){let e=this.ctx,t=this.chapter;if(!t||this.mode===`menu`||this.mode===`boot`||this.chapterPristine||e.story.milestones.length===0)return;let n=e.player.position;e.save.save({version:1,chapter:t.id,beatIndex:Math.max(0,e.cloth.beatIndex),flags:{...e.story.flags},milestones:[...e.story.milestones],player:{x:n.x,z:n.z,heading:e.player.heading},savedAt:Date.now()})}applySettings(e,t){let n=this.ctx;Object.assign(n.settings,e),this.renderer.shadowMap.enabled=n.settings.shadows,n.atmosphere.applySettings(n.settings),this.postfx.applySettings(n.settings),n.audio.applySettings(n.settings),this.onResize(),t&&n.save.saveSettings(n.settings),n.events.emit(`settings:changed`,n.settings)}onResize=()=>{let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=Math.min(window.devicePixelRatio||1,s0[this.ctx.settings.quality].pixelRatio);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.ctx.camera.resize(e,t),this.postfx.setSize(e,t,n)};onVisibility=()=>{document.hidden&&this.mode===`playing`&&this.setPaused(!0),this.lastTime=performance.now()};setPaused(e){let t=this.ctx;e&&this.mode!==`playing`||(e||this.mode===`paused`)&&(this.mode=e?`paused`:`playing`,t.input.enabled=!e,t.ui.setPaused(e),t.audio.setPaused(e),t.events.emit(`game:pause`,{paused:e}),e&&this.saveProgress())}frame=e=>{this.rafId=requestAnimationFrame(this.frame);let t=Math.min(yM,Math.max(0,(e-this.lastTime)/1e3));this.lastTime=e;try{this.step(t),this.renderer.info.reset(),this.postfx.render(t)}catch(e){this.frameErrorLogged||(this.frameErrorLogged=!0,console.error(`[game] frame failed`,e))}};step(e){let t=this.ctx;if(t.input.update(),this.debug.beforeStep(),this.mode===`playing`&&t.input.pausePressed&&this.setPaused(!0),(this.mode===`playing`||this.mode===`menu`||this.mode===`transition`)&&this.chapter){this.elapsed+=e;let n=this.elapsed;this.mode===`playing`&&t.story.update(e,n),t.wind.update(e,n),t.player.update(e,n),t.cloth.update(e,n),this.mode===`playing`&&this.interaction.update(e,n),this.chapter.update(e,n),this.particles.update(e,n),t.camera.update(e,n),t.atmosphere.update(e,n),t.audio.update(e,n)}else t.camera.update(0,this.elapsed),t.atmosphere.update(0,this.elapsed),t.audio.update(e,this.elapsed);t.input.endFrame()}renderOnce(){this.renderer.info.reset(),this.postfx.render(0)}get currentMode(){return this.mode}get time(){return this.elapsed}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener(`resize`,this.onResize),document.removeEventListener(`visibilitychange`,this.onVisibility),this.disposeChapter(),this.particles.dispose(),this.postfx.dispose(),this.ctx.audio.dispose?.(),this.ctx.ui.dispose(),this.ctx.input.dispose(),this.ctx.events.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}},xM=class{game;autopilot=!1;sprintBeyond=18;interactCooldown=0;availableId=null;log=[];constructor(e){this.game=e;let t=e.ctx.events;t.on(`interact:available`,({id:e})=>this.availableId=e),t.on(`cloth:state`,({from:e,to:t,beat:n})=>this.record(`cloth ${e}→${t}${n?` @${n.id}`:``}`)),t.on(`cloth:beat-arrived`,({beat:e})=>this.record(`arrived ${e.id}`)),t.on(`cloth:beat-released`,({beat:e})=>this.record(`released ${e.id}`)),t.on(`story:milestone`,({id:e})=>this.record(`milestone ${e}`)),t.on(`story:flag`,({flag:e,value:t})=>this.record(`flag ${e}=${t}`)),t.on(`zone:enter`,({id:e})=>this.record(`zone ${e}`)),t.on(`interact:used`,({id:e})=>this.record(`used ${e}`)),t.on(`chapter:complete`,({id:e})=>this.record(`complete ${e}`))}record(e){this.log.push(`${this.game.time.toFixed(1)}s ${e}`),this.log.length>400&&this.log.shift()}beforeStep(){let e=this.game.ctx;if(!this.autopilot||this.game.currentMode!==`playing`||!e.chapter)return;let t=e.player.position,n=e.cloth.position.x,r=e.cloth.position.z,i=2.2,a=e.cloth.currentBeat,o=!!a?.requiresFlag&&!e.story.getFlag(a.requiresFlag)&&e.story.getFlag(`awake`);if(o){let a=1/0;for(let o of e.chapter.interactables){if(!o.enabled)continue;let e=Math.hypot(o.position.x-t.x,o.position.z-t.z);e<a&&e<60&&(a=e,n=o.position.x,r=o.position.z,i=Math.max(.6,o.radius*.5))}}let s=n-t.x,c=r-t.z,l=Math.hypot(s,c);if(--this.interactCooldown,this.availableId&&o&&this.interactCooldown<=0&&(this.interactCooldown=90,window.dispatchEvent(new KeyboardEvent(`keydown`,{code:`KeyE`,key:`e`,bubbles:!0})),window.dispatchEvent(new KeyboardEvent(`keyup`,{code:`KeyE`,key:`e`,bubbles:!0}))),l<i){e.input.setOverride({x:0,y:0});return}let u=e.camera.yaw,d=s/l,f=c/l,p=d*-Math.sin(u)+f*-Math.cos(u),m=d*Math.cos(u)+f*-Math.sin(u);e.input.setOverride({x:m,y:p,sprint:l>this.sprintBeyond})}simulate(e,t=1/60){let n=Math.ceil(e/t);for(let e=0;e<n;e++)this.game.step(t);return this.game.renderOnce(),this.state()}stopAutopilot(){this.autopilot=!1,this.game.ctx.input.setOverride(null)}teleport(e,t,n=Math.PI){let r=this.game.ctx;r.player.teleport(new R(e,r.terrain.heightAt(e,t),t),n),r.camera.snap()}events(e=40){return this.log.slice(-e)}state(){let e=this.game.ctx,t=e.renderer.info,n=e.player.position,r=e.cloth.position,i=e=>Math.round(e*10)/10;return{mode:this.game.currentMode,time:i(this.game.time),chapter:e.chapter?.id??null,player:{x:i(n.x),y:i(n.y),z:i(n.z),state:e.player.state,speed:i(e.player.speed),control:e.player.controlEnabled},cloth:{x:i(r.x),y:i(r.y),z:i(r.z),state:e.cloth.state,beat:e.cloth.currentBeat?.id??null,beatIndex:e.cloth.beatIndex,energy:i(e.cloth.energy),distance:i(Math.hypot(r.x-n.x,r.z-n.z))},wind:{strength:i(e.wind.strength),gust:i(e.wind.gust)},flags:{...e.story.flags},milestones:[...e.story.milestones],render:{calls:t.render.calls,triangles:t.render.triangles,geometries:t.memory.geometries,textures:t.memory.textures}}}},SM=document.getElementById(`app`);if(!SM)throw Error(`#app container missing`);var CM=new URLSearchParams(window.location.search),wM=new bM(SM,{skipMenu:CM.has(`skipmenu`),mute:CM.has(`mute`),startChapter:CM.get(`chapter`)??void 0});CM.has(`debug`)&&(window.__lastWind={game:wM,ctx:wM.ctx,debug:wM.debug}),wM.init().catch(e=>{console.error(`[the last wind] failed to start`,e);let t=document.createElement(`pre`);t.style.cssText=`position:fixed;inset:0;margin:0;padding:24px;color:#e9dfcc;background:#0c0b0a;font:14px/1.5 monospace;white-space:pre-wrap`,t.textContent=`The Last Wind could not start.

${e instanceof Error?e.stack??e.message:String(e)}`,document.body.appendChild(t)});