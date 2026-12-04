import{d as uc,g as dc,W as pc,c as mc,a as gc}from"./visit.js";const Jr="187",_c=0,po=1,Mc=2,ha=1,xc=2,bs=3,Bi=0,Mn=1,An=2,rs=0,Ts=1,mo=2,go=3,_o=4,vc=5,as=100,Sc=101,yc=102,bc=103,Ec=104,Tc=200,Ac=201,wc=202,Rc=203,gl=204,_l=205,Pc=206,Cc=207,Ic=208,Lc=209,Dc=210,Nc=211,Uc=212,Fc=213,Oc=214,lr=0,cr=1,hr=2,As=3,fr=4,ur=5,dr=6,pr=7,Ml=0,zc=1,Bc=2,Wn=0,xl=1,vl=2,Sl=3,yl=4,bl=5,El=6,Tl=7,Al=300,cs=301,ws=302,wa=303,Ra=304,mr=1e3,oi=1001,gr=1002,hn=1003,kc=1004,Bs=1005,_n=1006,Pa=1007,yi=1008,yn=1009,wl=1010,Rl=1011,Rs=1012,Qr=1013,Yn=1014,Hn=1015,Kn=1016,jr=1017,to=1018,hs=1020,Pl=35902,Cl=35899,Il=1021,Ll=1022,Vn=1023,Ei=1026,bi=1027,Dl=1028,eo=1029,ki=1030,no=1031,io=1033,fa=33776,ua=33777,da=33778,pa=33779,_r=35840,Mr=35841,xr=35842,vr=35843,Sr=36196,yr=37492,br=37496,Er=37488,Tr=37489,ga=37490,Ar=37491,wr=37808,Rr=37809,Pr=37810,Cr=37811,Ir=37812,Lr=37813,Dr=37814,Nr=37815,Ur=37816,Fr=37817,Or=37818,zr=37819,Br=37820,kr=37821,Gr=36492,Hr=36494,Vr=36495,Wr=36283,Xr=36284,_a=36285,qr=36286,Gc=3200,Yr=0,Hc=1,Si="",Sn="srgb",Ma="srgb-linear",xa="linear",He="srgb",Ca=7680,Vc=519,Wc=512,Xc=513,qc=514,Nl=515,Yc=516,Kc=517,Ul=518,Fl=519,$c=35044,Mo="300 es",Fn=2e3,Ps=2001;function Zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jc(){const i=va("canvas");return i.style.display="block",i}const xo={};function vo(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ol(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=Ol(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ke(...i){i=Ol(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function os(...i){const t=i.join(" ");t in xo||(xo[t]=!0,ye(...i))}function Qc(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const jc={[lr]:lr,[hr]:dr,[fr]:fr,[As]:ur,[cr]:cr,[dr]:hr,[pr]:pr,[ur]:As};class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,Kr=180/Math.PI;function Is(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function th(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function so(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nh(i,t){if(t.constructor===Float32Array)return i;const e=so(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ih(i,t){if(t.constructor===Float32Array)return i;const e=so(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}class Fe{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ps{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],u=a[r+0],g=a[r+1],x=a[r+2],T=a[r+3];if(p!==T||l!==u||c!==g||f!==x){let m=l*u+c*g+f*x+p*T;m<0&&(u=-u,g=-g,x=-x,T=-T,m=-m);let h=1-o;if(m<.9995){const y=Math.acos(m),U=Math.sin(y);h=Math.sin(h*y)/U,o=Math.sin(o*y)/U,l=l*h+u*o,c=c*h+g*o,f=f*h+x*o,p=p*h+T*o}else{l=l*h+u*o,c=c*h+g*o,f=f*h+x*o,p=p*h+T*o;const y=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=y,c*=y,f*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=a[r],u=a[r+1],g=a[r+2],x=a[r+3];return t[e]=o*x+f*p+l*g-c*u,t[e+1]=l*x+f*u+c*p-o*g,t[e+2]=c*x+f*g+o*u-l*p,t[e+3]=f*x-o*p-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),p=o(a/2),u=l(n/2),g=l(s/2),x=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*g*x,this._y=c*g*p-u*f*x,this._z=c*f*x+u*g*p,this._w=c*f*p-u*g*x;break;case"YXZ":this._x=u*f*p+c*g*x,this._y=c*g*p-u*f*x,this._z=c*f*x-u*g*p,this._w=c*f*p+u*g*x;break;case"ZXY":this._x=u*f*p-c*g*x,this._y=c*g*p+u*f*x,this._z=c*f*x+u*g*p,this._w=c*f*p-u*g*x;break;case"ZYX":this._x=u*f*p-c*g*x,this._y=c*g*p+u*f*x,this._z=c*f*x-u*g*p,this._w=c*f*p+u*g*x;break;case"YZX":this._x=u*f*p+c*g*x,this._y=c*g*p+u*f*x,this._z=c*f*x-u*g*p,this._w=c*f*p-u*g*x;break;case"XZY":this._x=u*f*p-c*g*x,this._y=c*g*p-u*f*x,this._z=c*f*x+u*g*p,this._w=c*f*p+u*g*x;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],f=e[6],p=e[10],u=n+o+p;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(f-l)*g,this._y=(a-c)*g,this._z=(r-s)*g}else if(n>o&&n>p){const g=2*Math.sqrt(1+n-o-p);this._w=(f-l)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(a+c)/g}else if(o>p){const g=2*Math.sqrt(1+o-n-p);this._w=(a-c)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+p-n-o);this._w=(r-s)/g,this._x=(a+c)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-n*c,this._z=a*f+r*c+n*l-s*o,this._w=r*f-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class xt{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(So.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(So.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),f=2*(o*e-a*s),p=2*(a*n-r*e);return this.x=e+l*c+r*p-o*f,this.y=n+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Da=new xt,So=new ps;class we{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],f=n[4],p=n[7],u=n[2],g=n[5],x=n[8],T=s[0],m=s[3],h=s[6],y=s[1],U=s[4],w=s[7],C=s[2],P=s[5],M=s[8];return a[0]=r*T+o*y+l*C,a[3]=r*m+o*U+l*P,a[6]=r*h+o*w+l*M,a[1]=c*T+f*y+p*C,a[4]=c*m+f*U+p*P,a[7]=c*h+f*w+p*M,a[2]=u*T+g*y+x*C,a[5]=u*m+g*U+x*P,a[8]=u*h+g*w+x*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*r*f-e*o*c-n*a*f+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,g=c*a-r*l,x=e*p+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/x;return t[0]=p*T,t[1]=(s*c-f*n)*T,t[2]=(o*n-s*r)*T,t[3]=u*T,t[4]=(f*e-s*l)*T,t[5]=(s*a-o*e)*T,t[6]=g*T,t[7]=(n*l-c*e)*T,t[8]=(r*e-n*a)*T,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(t,e)),this}rotate(t){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new we,yo=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sh(){const i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===He&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===He&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:t,whitePoint:n,transfer:xa,toXYZ:yo,fromXYZ:bo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:yo,fromXYZ:bo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}const Ue=sh();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class ah{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=va("canvas")),Xi.width=t.width,Xi.height=t.height;const s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=va("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=li(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rh=0;class ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ua(s[r].image)):a.push(Ua(s[r]))}else a=Ua(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}let oh=0;const Fa=new xt;class mn extends Hi{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,n=oi,s=oi,a=_n,r=yi,o=Vn,l=yn,c=mn.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Is(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Al;mn.DEFAULT_ANISOTROPY=1;class je{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],g=l[5],x=l[9],T=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-T)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+T)<.1&&Math.abs(x+m)<.1&&Math.abs(c+g+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const U=(c+1)/2,w=(g+1)/2,C=(h+1)/2,P=(f+u)/4,M=(p+T)/4,b=(x+m)/4;return U>w&&U>C?U<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(U),s=P/n,a=M/n):w>C?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=P/s,a=b/s):C<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),n=M/a,s=b/a),this.set(n,s,a,e),this}let y=Math.sqrt((m-x)*(m-x)+(p-T)*(p-T)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(p-T)/y,this.z=(u-f)/y,this.w=Math.acos((c+g+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lh extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new mn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ao(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zl extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ch extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Je{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,a,r,o,l,c,f,p,u,g,x,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,f,p,u,g,x,T,m)}set(t,e,n,s,a,r,o,l,c,f,p,u,g,x,T,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=g,h[7]=x,h[11]=T,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),a=1/qi.setFromMatrixColumn(t,1).length(),r=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){const u=r*f,g=r*p,x=o*f,T=o*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=g+x*c,e[5]=u-T*c,e[9]=-o*l,e[2]=T-u*c,e[6]=x+g*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*f,g=l*p,x=c*f,T=c*p;e[0]=u+T*o,e[4]=x*o-g,e[8]=r*c,e[1]=r*p,e[5]=r*f,e[9]=-o,e[2]=g*o-x,e[6]=T+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*f,g=l*p,x=c*f,T=c*p;e[0]=u-T*o,e[4]=-r*p,e[8]=x+g*o,e[1]=g+x*o,e[5]=r*f,e[9]=T-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*f,g=r*p,x=o*f,T=o*p;e[0]=l*f,e[4]=x*c-g,e[8]=u*c+T,e[1]=l*p,e[5]=T*c+u,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,g=r*c,x=o*l,T=o*c;e[0]=l*f,e[4]=T-u*p,e[8]=x*p+g,e[1]=p,e[5]=r*f,e[9]=-o*f,e[2]=-c*f,e[6]=g*p+x,e[10]=u-T*p}else if(t.order==="XZY"){const u=r*l,g=r*c,x=o*l,T=o*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=u*p+T,e[5]=r*f,e[9]=g*p-x,e[2]=x*p-g,e[6]=o*f,e[10]=T*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hh,t,fh)}lookAt(t,e,n){const s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),fi.crossVectors(n,xn),fi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),fi.crossVectors(n,xn)),fi.normalize(),ks.crossVectors(xn,fi),s[0]=fi.x,s[4]=ks.x,s[8]=xn.x,s[1]=fi.y,s[5]=ks.y,s[9]=xn.y,s[2]=fi.z,s[6]=ks.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],f=n[1],p=n[5],u=n[9],g=n[13],x=n[2],T=n[6],m=n[10],h=n[14],y=n[3],U=n[7],w=n[11],C=n[15],P=s[0],M=s[4],b=s[8],V=s[12],N=s[1],G=s[5],q=s[9],j=s[13],I=s[2],O=s[6],$=s[10],Z=s[14],ut=s[3],et=s[7],_t=s[11],vt=s[15];return a[0]=r*P+o*N+l*I+c*ut,a[4]=r*M+o*G+l*O+c*et,a[8]=r*b+o*q+l*$+c*_t,a[12]=r*V+o*j+l*Z+c*vt,a[1]=f*P+p*N+u*I+g*ut,a[5]=f*M+p*G+u*O+g*et,a[9]=f*b+p*q+u*$+g*_t,a[13]=f*V+p*j+u*Z+g*vt,a[2]=x*P+T*N+m*I+h*ut,a[6]=x*M+T*G+m*O+h*et,a[10]=x*b+T*q+m*$+h*_t,a[14]=x*V+T*j+m*Z+h*vt,a[3]=y*P+U*N+w*I+C*ut,a[7]=y*M+U*G+w*O+C*et,a[11]=y*b+U*q+w*$+C*_t,a[15]=y*V+U*j+w*Z+C*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],g=t[14],x=t[3],T=t[7],m=t[11],h=t[15],y=l*g-c*u,U=o*g-c*p,w=o*u-l*p,C=r*g-c*f,P=r*u-l*f,M=r*p-o*f;return e*(T*y-m*U+h*w)-n*(x*y-m*C+h*P)+s*(x*U-T*C+h*M)-a*(x*w-T*P+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(r*f-o*c)-n*(a*f-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],g=t[11],x=t[12],T=t[13],m=t[14],h=t[15],y=e*o-n*r,U=e*l-s*r,w=e*c-a*r,C=n*l-s*o,P=n*c-a*o,M=s*c-a*l,b=f*T-p*x,V=f*m-u*x,N=f*h-g*x,G=p*m-u*T,q=p*h-g*T,j=u*h-g*m,I=y*j-U*q+w*G+C*N-P*V+M*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=(o*j-l*q+c*G)*O,t[1]=(s*q-n*j-a*G)*O,t[2]=(T*M-m*P+h*C)*O,t[3]=(u*P-p*M-g*C)*O,t[4]=(l*N-r*j-c*V)*O,t[5]=(e*j-s*N+a*V)*O,t[6]=(m*w-x*M-h*U)*O,t[7]=(f*M-u*w+g*U)*O,t[8]=(r*q-o*N+c*b)*O,t[9]=(n*N-e*q-a*b)*O,t[10]=(x*P-T*w+h*y)*O,t[11]=(p*w-f*P-g*y)*O,t[12]=(o*V-r*G-l*b)*O,t[13]=(e*G-n*V+s*b)*O,t[14]=(T*U-x*C-m*y)*O,t[15]=(f*C-p*U+u*y)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,f=r+r,p=o+o,u=a*c,g=a*f,x=a*p,T=r*f,m=r*p,h=o*p,y=l*c,U=l*f,w=l*p,C=n.x,P=n.y,M=n.z;return s[0]=(1-(T+h))*C,s[1]=(g+w)*C,s[2]=(x-U)*C,s[3]=0,s[4]=(g-w)*P,s[5]=(1-(u+h))*P,s[6]=(m+y)*P,s[7]=0,s[8]=(x+U)*M,s[9]=(m-y)*M,s[10]=(1-(u+T))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=qi.set(s[0],s[1],s[2]).length();const o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Cn.copy(this);const c=1/r,f=1/o,p=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=Fn,l=!1){const c=this.elements,f=2*a/(e-t),p=2*a/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s);let x,T;if(l)x=a/(r-a),T=r*a/(r-a);else if(o===Fn)x=-(r+a)/(r-a),T=-2*r*a/(r-a);else if(o===Ps)x=-r/(r-a),T=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=Fn,l=!1){const c=this.elements,f=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s);let x,T;if(l)x=1/(r-a),T=r/(r-a);else if(o===Fn)x=-2/(r-a),T=-(r+a)/(r-a);else if(o===Ps)x=-1/(r-a),T=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new xt,Cn=new Je,hh=new xt(0,0,0),fh=new xt(1,1,1),fi=new xt,ks=new xt,xn=new xt,Eo=new Je,To=new ps;class Ti{constructor(t=0,e=0,n=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return To.setFromEuler(this),this.setFromQuaternion(To,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uh=0;const Ao=new xt,Yi=new ps,ti=new Je,Gs=new xt,_s=new xt,dh=new xt,ph=new ps,wo=new xt(1,0,0),Ro=new xt(0,1,0),Po=new xt(0,0,1),Co={type:"added"},mh={type:"removed"},Ki={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Ve extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new xt,e=new Ti,n=new ps,s=new xt(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new we}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(wo,t)}rotateY(t){return this.rotateOnAxis(Ro,t)}rotateZ(t){return this.rotateOnAxis(Po,t)}translateOnAxis(t,e){return Ao.copy(t).applyQuaternion(this.quaternion),this.position.add(Ao.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wo,t)}translateY(t){return this.translateOnAxis(Ro,t)}translateZ(t){return this.translateOnAxis(Po,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(_s,Gs,this.up):ti.lookAt(Gs,_s,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(ti),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Co),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mh),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Co),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,dh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,ph,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),g=r(t.animations),x=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ve.DEFAULT_UP=new xt(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gh={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new xt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new xt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new xt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new xt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const T of t.hand.values()){const m=e.getJointPose(T,n),h=this._getHandJoint(c,T);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=th(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ba(r,a,t+1/3),this.g=Ba(r,a,t),this.b=Ba(r,a,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(a){a!==void 0&&parseFloat(a)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const n=kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Ue.workingToColorSpace(dn.copy(this),t),Math.round(Ne(dn.r*255,0,255))*65536+Math.round(Ne(dn.g*255,0,255))*256+Math.round(Ne(dn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(dn.copy(this),e);const n=dn.r,s=dn.g,a=dn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const f=(o+r)/2;if(o===r)l=0,c=0;else{const p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case n:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-n)/p+2;break;case a:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Sn){Ue.workingToColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,s=dn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Hs);const n=La(ui.h,Hs.h,e),s=La(ui.s,Hs.s,e),a=La(ui.l,Hs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Le;Le.NAMES=kl;class _h extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new xt,ei=new xt,ka=new xt,ni=new xt,$i=new xt,Zi=new xt,Io=new xt,Ga=new xt,Ha=new xt,Va=new xt,Wa=new je,Xa=new je,qa=new je;class Un{constructor(t=new xt,e=new xt,n=new xt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){In.subVectors(s,e),ei.subVectors(n,e),ka.subVectors(t,e);const r=In.dot(In),o=In.dot(ei),l=In.dot(ka),c=ei.dot(ei),f=ei.dot(ka),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;const u=1/p,g=(c*l-o*f)*u,x=(r*f-o*l)*u;return a.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ni.x),l.addScaledVector(r,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Wa,a.x),r.addScaledVector(Xa,a.y),r.addScaledVector(qa,a.z),r}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;$i.subVectors(s,n),Zi.subVectors(a,n),Ga.subVectors(t,n);const l=$i.dot(Ga),c=Zi.dot(Ga);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);const f=$i.dot(Ha),p=Zi.dot(Ha);if(f>=0&&p<=f)return e.copy(s);const u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),e.copy(n).addScaledVector($i,r);Va.subVectors(t,a);const g=$i.dot(Va),x=Zi.dot(Va);if(x>=0&&g<=x)return e.copy(a);const T=g*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Zi,o);const m=f*x-g*p;if(m<=0&&p-f>=0&&g-x>=0)return Io.subVectors(a,s),o=(p-f)/(p-f+(g-x)),e.copy(s).addScaledVector(Io,o);const h=1/(m+T+u);return r=T*h,o=u*h,e.copy(n).addScaledVector($i,r).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ls{constructor(t=new xt(1/0,1/0,1/0),e=new xt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ln):Ln.fromBufferAttribute(a,r),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),Ws.subVectors(this.max,Ms),Ji.subVectors(t.a,Ms),Qi.subVectors(t.b,Ms),ji.subVectors(t.c,Ms),di.subVectors(Qi,Ji),pi.subVectors(ji,Qi),Ri.subVectors(Ji,ji);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ri.z,Ri.y,di.z,0,-di.x,pi.z,0,-pi.x,Ri.z,0,-Ri.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ri.y,Ri.x,0];return!Ya(e,Ji,Qi,ji,Ws)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,Ji,Qi,ji,Ws))?!1:(Xs.crossVectors(di,pi),e=[Xs.x,Xs.y,Xs.z],Ya(e,Ji,Qi,ji,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new xt,new xt,new xt,new xt,new xt,new xt,new xt,new xt],Ln=new xt,Vs=new Ls,Ji=new xt,Qi=new xt,ji=new xt,di=new xt,pi=new xt,Ri=new xt,Ms=new xt,Ws=new xt,Xs=new xt,Pi=new xt;function Ya(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Pi.fromArray(i,a);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),f=n.dot(Pi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const en=new xt,qs=new Fe;let Mh=0;class zi extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?so(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ih(t,this.array)}}class Gl extends zi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hl extends zi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ke extends zi{constructor(t,e,n){super(new Float32Array(t),e,n)}}const xh=new Ls,xs=new xt,Ka=new xt;class ro{constructor(t=new xt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xh.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Ka)),this.expandByPoint(xs.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vh=0;const En=new Je,$a=new Ve,ts=new xt,vn=new Ls,vs=new Ls,ln=new xt;class Rn extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?Hl:Gl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new we().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new xt(-1/0,-1/0,-1/0),new xt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];vn.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new xt,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(vn.min,vs.min),vn.expandByPoint(ln),ln.addVectors(vn.max,vs.max),vn.expandByPoint(ln)):(vn.expandByPoint(vs.min),vn.expandByPoint(vs.max))}vn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ln.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ln.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),ln.add(ts)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new xt,l[V]=new xt;const f=new xt,p=new xt,u=new xt,g=new Fe,x=new Fe,T=new Fe,m=new xt,h=new xt;function y(V,N,G){c[V]=c[N]=c[G]=1,f.fromBufferAttribute(n,V),p.fromBufferAttribute(n,N),u.fromBufferAttribute(n,G),g.fromBufferAttribute(a,V),x.fromBufferAttribute(a,N),T.fromBufferAttribute(a,G),p.sub(f),u.sub(f),x.sub(g),T.sub(g);const q=1/(x.x*T.y-T.x*x.y);isFinite(q)&&(m.copy(p).multiplyScalar(T.y).addScaledVector(u,-x.y).multiplyScalar(q),h.copy(u).multiplyScalar(x.x).addScaledVector(p,-T.x).multiplyScalar(q),o[V].add(m),o[N].add(m),o[G].add(m),l[V].add(h),l[N].add(h),l[G].add(h))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let V=0,N=U.length;V<N;++V){const G=U[V],q=G.start,j=G.count;for(let I=q,O=q+j;I<O;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const w=new xt,C=new xt,P=new xt,M=new xt;function b(V){P.fromBufferAttribute(s,V),M.copy(P);const N=o[V];w.copy(N),w.sub(P.multiplyScalar(P.dot(N))).normalize(),C.crossVectors(M,N);const q=C.dot(l[V])<0?-1:1;r.setXYZW(V,w.x,w.y,w.z,q)}for(let V=0,N=n.count;V<N;++V)c[V]&&b(V);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const s=new xt,a=new xt,r=new xt,o=new xt,l=new xt,c=new xt,f=new xt,p=new xt;if(t)for(let u=0,g=t.count;u<g;u+=3){const x=t.getX(u+0),T=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,T),r.fromBufferAttribute(e,m),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){const c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f);let g=0,x=0;for(let T=0,m=l.length;T<m;T++){o.isInterleavedBufferAttribute?g=l[T]*o.data.stride+o.offset:g=l[T]*f;for(let h=0;h<f;h++)u[x++]=c[g++]}return new zi(u,f,p)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Rn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){const u=c[f],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){const g=c[p];f.push(g.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],p=a[c];for(let u=0,g=p.length;u<g;u++)f.push(p[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Za=new xt,Sh=new xt,yh=new we;class vi{constructor(t=new xt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Za.subVectors(n,e).cross(Sh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Za),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yh.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bh=0;class Ds extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Ts,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const si=new xt,Ja=new xt,Ys=new xt,Ks=new xt;class Eh{constructor(t=new xt,e=new xt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Ks.copy(this.origin).sub(Ja);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ys),o=Ks.dot(this.direction),l=-Ks.dot(Ys),c=Ks.lengthSq(),f=Math.abs(1-r*r);let p,u,g,x;if(f>0)if(p=r*l-o,u=r*o-l,x=a*f,p>=0)if(u>=-x)if(u<=x){const T=1/f;p*=T,u*=T,g=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),g=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),g=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),g=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-a,-l),a),g=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),g=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),g=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ja).addScaledVector(Ys,u),g}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,g=t.z-r.z,x=e.x-r.x,T=e.y-r.y,m=e.z-r.z,h=n.x-r.x,y=n.y-r.y,U=n.z-r.z,w=Math.abs(l),C=Math.abs(c),P=Math.abs(f);let M,b,V,N,G,q,j,I,O,$,Z,ut;if(w>=C&&w>=P?(V=l,q=p,O=x,ut=h,l>=0?(M=c,b=f,N=u,G=g,j=T,I=m,$=y,Z=U):(M=f,b=c,N=g,G=u,j=m,I=T,$=U,Z=y)):C>=P?(V=c,q=u,O=T,ut=y,c>=0?(M=f,b=l,N=g,G=p,j=m,I=x,$=U,Z=h):(M=l,b=f,N=p,G=g,j=x,I=m,$=h,Z=U)):(V=f,q=g,O=m,ut=U,f>=0?(M=l,b=c,N=p,G=u,j=x,I=T,$=h,Z=y):(M=c,b=l,N=u,G=p,j=T,I=x,$=y,Z=h)),V===0)return null;const et=M/V,_t=b/V,vt=1/V,Lt=N-et*q,gt=G-_t*q,W=j-et*O,tt=I-_t*O,mt=$-et*ut,Y=Z-_t*ut,It=mt*tt-Y*W,D=Lt*Y-gt*mt,nt=W*gt-tt*Lt;if(s){if(It<0||D<0||nt<0)return null}else if((It<0||D<0||nt<0)&&(It>0||D>0||nt>0))return null;const J=It+D+nt;if(J===0)return null;const S=vt*(It*q+D*O+nt*ut);return(J>0?S<0:S>0)?null:this.at(S/J,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vl extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Lo=new Je,Ci=new Eh,$s=new ro,Do=new xt,Zs=new xt,Js=new xt,Qs=new xt,Qa=new xt,js=new xt,No=new xt,ta=new xt;class tn extends Ve{constructor(t=new Rn,e=new Vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){js.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=o[l],p=a[l];f!==0&&(Qa.fromBufferAttribute(p,t),r?js.addScaledVector(Qa,f):js.addScaledVector(Qa.sub(e),f))}e.add(js)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(a),Ci.copy(t.ray).recast(t.near),!($s.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere($s,Do)===null||Ci.origin.distanceToSquared(Do)>(t.far-t.near)**2))&&(Lo.copy(a).invert(),Ci.copy(t.ray).applyMatrix4(Lo),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,T=u.length;x<T;x++){const m=u[x],h=r[m.materialIndex],y=Math.max(m.start,g.start),U=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let w=y,C=U;w<C;w+=3){const P=o.getX(w),M=o.getX(w+1),b=o.getX(w+2);s=ea(this,h,t,n,c,f,p,P,M,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let m=x,h=T;m<h;m+=3){const y=o.getX(m),U=o.getX(m+1),w=o.getX(m+2);s=ea(this,r,t,n,c,f,p,y,U,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,T=u.length;x<T;x++){const m=u[x],h=r[m.materialIndex],y=Math.max(m.start,g.start),U=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=y,C=U;w<C;w+=3){const P=w,M=w+1,b=w+2;s=ea(this,h,t,n,c,f,p,P,M,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let m=x,h=T;m<h;m+=3){const y=m,U=m+1,w=m+2;s=ea(this,r,t,n,c,f,p,y,U,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Th(i,t,e,n,s,a,r,o){let l;if(t.side===Mn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Bi,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,a,r,o,l,c){i.getVertexPosition(o,Zs),i.getVertexPosition(l,Js),i.getVertexPosition(c,Qs);const f=Th(i,t,e,n,Zs,Js,Qs,No);if(f){const p=new xt;Un.getBarycoord(No,Zs,Js,Qs,p),s&&(f.uv=Un.getInterpolatedAttribute(s,o,l,c,p,new Fe)),a&&(f.uv1=Un.getInterpolatedAttribute(a,o,l,c,p,new Fe)),r&&(f.normal=Un.getInterpolatedAttribute(r,o,l,c,p,new xt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new xt,materialIndex:0};Un.getNormal(Zs,Js,Qs,u.normal),f.face=u,f.barycoord=p}return f}class Ah extends mn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=hn,f=hn,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ii=new ro,wh=new Fe(.5,.5),na=new xt;class Cs{constructor(t=new vi,e=new vi,n=new vi,s=new vi,a=new vi,r=new vi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],g=a[7],x=a[8],T=a[9],m=a[10],h=a[11],y=a[12],U=a[13],w=a[14],C=a[15];if(s[0].setComponents(c-r,g-f,h-x,C-y).normalize(),s[1].setComponents(c+r,g+f,h+x,C+y).normalize(),s[2].setComponents(c+o,g+p,h+T,C+U).normalize(),s[3].setComponents(c-o,g-p,h-T,C-U).normalize(),n)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,g-u,h-m,C-w).normalize();else if(s[4].setComponents(c-l,g-u,h-m,C-w).normalize(),e===Fn)s[5].setComponents(c+l,g+u,h+m,C+w).normalize();else if(e===Ps)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=wh.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uo=new Je;class oo{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Uo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Uo,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new oo().copy(this)}}class Wl extends mn{constructor(t=[],e=cs,n,s,a,r,o,l,c,f){super(t,e,n,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fs extends mn{constructor(t,e,n=Yn,s,a,r,o=hn,l=hn,c,f=Ei,p=1){if(f!==Ei&&f!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:p};super(u,s,a,r,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Xl extends fs{constructor(t,e=Yn,n=cs,s,a,r=hn,o=hn,l,c=Ei){const f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ql extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ms extends Rn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],f=[],p=[];let u=0,g=0;x("z","y","x",-1,-1,n,e,t,r,a,0),x("z","y","x",1,-1,n,e,-t,r,a,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,a,4),x("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2));function x(T,m,h,y,U,w,C,P,M,b,V){const N=w/M,G=C/b,q=w/2,j=C/2,I=P/2,O=M+1,$=b+1;let Z=0,ut=0;const et=new xt;for(let _t=0;_t<$;_t++){const vt=_t*G-j;for(let Lt=0;Lt<O;Lt++){const gt=Lt*N-q;et[T]=gt*y,et[m]=vt*U,et[h]=I,c.push(et.x,et.y,et.z),et[T]=0,et[m]=0,et[h]=P>0?1:-1,f.push(et.x,et.y,et.z),p.push(Lt/M),p.push(1-_t/b),Z+=1}}for(let _t=0;_t<b;_t++)for(let vt=0;vt<M;vt++){const Lt=u+vt+O*_t,gt=u+vt+O*(_t+1),W=u+(vt+1)+O*(_t+1),tt=u+(vt+1)+O*_t;l.push(Lt,gt,tt),l.push(gt,W,tt),ut+=6}o.addGroup(g,ut,V),g+=ut,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class lo extends Rn{constructor(t=1,e=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:a},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],f=e/2,p=Math.PI/2*t,u=e,g=2*p+u,x=n*2+a,T=s+1,m=new xt,h=new xt;for(let y=0;y<=x;y++){let U=0,w=0,C=0,P=0;if(y<=n){const V=y/n,N=V*Math.PI/2;w=-f-t*Math.cos(N),C=t*Math.sin(N),P=-t*Math.cos(N),U=V*p}else if(y<=n+a){const V=(y-n)/a;w=-f+V*e,C=t,P=0,U=p+V*u}else{const V=(y-n-a)/n,N=V*Math.PI/2;w=f+t*Math.sin(N),C=t*Math.cos(N),P=t*Math.sin(N),U=p+u+V*p}const M=Math.max(0,Math.min(1,U/g));let b=0;y===0?b=.5/s:y===x&&(b=-.5/s);for(let V=0;V<=s;V++){const N=V/s,G=N*Math.PI*2,q=Math.sin(G),j=Math.cos(G);h.x=-C*j,h.y=w,h.z=C*q,o.push(h.x,h.y,h.z),m.set(-C*j,P,C*q),m.normalize(),l.push(m.x,m.y,m.z),c.push(N+b,M)}if(y>0){const V=(y-1)*T;for(let N=0;N<s;N++){const G=V+N,q=V+N+1,j=y*T+N,I=y*T+N+1;r.push(G,q,j),r.push(q,I,j)}}}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class us extends Rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new xt,f=new Fe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){const g=n+p/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[u]/t+1)/2,f.y=(r[u+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=e;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ns extends Rn{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const f=[],p=[],u=[],g=[];let x=0;const T=[],m=n/2;let h=0;y(),r===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(g,2));function y(){const w=new xt,C=new xt;let P=0;const M=(e-t)/n;for(let b=0;b<=a;b++){const V=[],N=b/a,G=N*(e-t)+t;for(let q=0;q<=s;q++){const j=q/s,I=j*l+o,O=Math.sin(I),$=Math.cos(I);C.x=G*O,C.y=-N*n+m,C.z=G*$,p.push(C.x,C.y,C.z),w.set(O,M,$).normalize(),u.push(w.x,w.y,w.z),g.push(j,1-N),V.push(x++)}T.push(V)}for(let b=0;b<s;b++)for(let V=0;V<a;V++){const N=T[V][b],G=T[V+1][b],q=T[V+1][b+1],j=T[V][b+1];(t>0||V!==0)&&(f.push(N,G,j),P+=3),(e>0||V!==a-1)&&(f.push(G,q,j),P+=3)}c.addGroup(h,P,0),h+=P}function U(w){const C=x,P=new Fe,M=new xt;let b=0;const V=w===!0?t:e,N=w===!0?1:-1;for(let q=1;q<=s;q++)p.push(0,m*N,0),u.push(0,N,0),g.push(.5,.5),x++;const G=x;for(let q=0;q<=s;q++){const I=q/s*l+o,O=Math.cos(I),$=Math.sin(I);M.x=V*$,M.y=m*N,M.z=V*O,p.push(M.x,M.y,M.z),u.push(0,N,0),P.x=O*.5+.5,P.y=$*.5*N+.5,g.push(P.x,P.y),x++}for(let q=0;q<s;q++){const j=C+q,I=G+q;w===!0?f.push(I,I+1,j):f.push(I+1,I,j),b+=3}c.addGroup(h,b,w===!0?1:2),h+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class co extends Ns{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new co(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=e/l,g=[],x=[],T=[],m=[];for(let h=0;h<f;h++){const y=h*u-r;for(let U=0;U<c;U++){const w=U*p-a;x.push(w,-y,0),T.push(0,0,1),m.push(U/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const U=y+c*h,w=y+c*(h+1),C=y+1+c*(h+1),P=y+1+c*h;g.push(U,w,P),g.push(w,C,P)}this.setIndex(g),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.width,t.height,t.widthSegments,t.heightSegments)}}class Us extends Rn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const f=[],p=new xt,u=new xt,g=[],x=[],T=[],m=[];for(let h=0;h<=n;h++){const y=[],U=h/n,w=r+U*o,C=t*Math.cos(w),P=Math.sqrt(t*t-C*C);let M=0;h===0&&r===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const V=b/e,N=s+V*a;p.x=-P*Math.cos(N),p.y=C,p.z=P*Math.sin(N),x.push(p.x,p.y,p.z),u.copy(p).normalize(),T.push(u.x,u.y,u.z),m.push(V+M,1-U),y.push(c++)}f.push(y)}for(let h=0;h<n;h++)for(let y=0;y<e;y++){const U=f[h][y+1],w=f[h][y],C=f[h+1][y],P=f[h+1][y+1];(h!==0||r>0)&&g.push(U,w,P),(h!==n-1||l<Math.PI)&&g.push(w,C,P)}this.setIndex(g),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(T,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ba extends Rn{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],f=[],p=[],u=new xt,g=new xt,x=new xt;for(let T=0;T<=n;T++){const m=r+T/n*o;for(let h=0;h<=s;h++){const y=h/s*a;g.x=(t+e*Math.cos(m))*Math.cos(y),g.y=(t+e*Math.cos(m))*Math.sin(y),g.z=e*Math.sin(m),c.push(g.x,g.y,g.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),x.subVectors(g,u).normalize(),f.push(x.x,x.y,x.z),p.push(h/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let m=1;m<=s;m++){const h=(s+1)*T+m-1,y=(s+1)*(T-1)+m-1,U=(s+1)*(T-1)+m,w=(s+1)*T+m;l.push(h,y,w),l.push(y,U,w)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Fo(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fo(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Fo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}const Ph={clone:ds,merge:pn};var Ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ch,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Lh extends Gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kl extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dh extends Kl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Nh extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uh extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $l extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Fh extends $l{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ja=new Je,Oo=new xt,zo=new xt;class Oh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Oo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oo),zo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zo),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ja,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ia=new xt,sa=new ps,zn=new xt;class Zl extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ia,sa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new xt,Bo=new Fe,ko=new Fe;class Nn extends Zl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Bo,ko),e.subVectors(ko,Bo)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Jl extends Zl{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zh extends Oh{constructor(){super(new Jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Go extends $l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const es=-90,ns=1;class $r extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(es,ns,t,e);s.layers=this.layers,this.add(s);const a=new Nn(es,ns,t,e);a.layers=this.layers,this.add(a);const r=new Nn(es,ns,t,e);r.layers=this.layers,this.add(r);const o=new Nn(es,ns,t,e);o.layers=this.layers,this.add(o);const l=new Nn(es,ns,t,e);l.layers=this.layers,this.add(l);const c=new Nn(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,u,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Bh extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ho(i,t,e,n){const s=kh(n);switch(e){case Il:return i*t;case Dl:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case Ll:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case fa:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mr:case vr:return Math.max(i,16)*Math.max(t,8)/4;case _r:case xr:return Math.max(i,8)*Math.max(t,8)/2;case Sr:case yr:case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case ga:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ur:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Or:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Br:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gr:case Hr:case Vr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wr:case Xr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case qr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kh(i){switch(i){case yn:case wl:return{byteLength:1,components:1};case Rs:case Rl:case Kn:return{byteLength:2,components:1};case jr:case to:return{byteLength:2,components:4};case Yn:case Qr:case Hn:return{byteLength:4,components:1};case Pl:case Cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jr}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jr);function Ql(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Gh(i){const t=new WeakMap;function e(o,l){const c=o.array,f=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){const f=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,f);else{p.sort((g,x)=>g.start-x.start);let u=0;for(let g=1;g<p.length;g++){const x=p[u],T=p[g];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++u,p[u]=T)}p.length=u+1;for(let g=0,x=p.length;g<x;g++){const T=p[g];i.bufferSubData(c,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vh=`#ifdef USE_ALPHAHASH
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
#endif`,Wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kh=`#ifdef USE_AOMAP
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
#endif`,$h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
#endif`,Jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,kf=`uniform sampler2D dfgLUT;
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
}`,Gf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nu=`#if defined( USE_MORPHCOLORS )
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
#endif`,iu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`#ifdef USE_MORPHTARGETS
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
#endif`,au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ru=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fu=`#ifdef USE_NORMALMAP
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
#endif`,uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,du=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wu=`float getShadowMask() {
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
}`,Ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pu=`#ifdef USE_SKINNING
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
#endif`,Cu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iu=`#ifdef USE_SKINNING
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
#endif`,Lu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fu=`#ifdef USE_TRANSMISSION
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
#endif`,Ou=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vu=`uniform sampler2D t2D;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xu=`uniform float backgroundBlurriness;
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
}`,qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`#include <common>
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
}`,$u=`#if DEPTH_PACKING == 3200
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
}`,Zu=`#define DISTANCE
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
}`,Ju=`#define DISTANCE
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
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ju=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`uniform float scale;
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#include <common>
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
}`,id=`uniform vec3 diffuse;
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
}`,sd=`#define LAMBERT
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
}`,ad=`#define LAMBERT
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
}`,rd=`#define MATCAP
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
}`,od=`#define MATCAP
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
}`,ld=`#define NORMAL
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
}`,cd=`#define NORMAL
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
}`,hd=`#define PHONG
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
}`,fd=`#define PHONG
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
}`,ud=`#define STANDARD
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
}`,dd=`#define STANDARD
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
}`,pd=`#define TOON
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
}`,md=`#define TOON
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
}`,gd=`uniform float size;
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
}`,_d=`uniform vec3 diffuse;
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
}`,Md=`#include <common>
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
}`,xd=`uniform vec3 color;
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
}`,vd=`uniform float rotation;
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
}`,Sd=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Hh,alphahash_pars_fragment:Vh,alphamap_fragment:Wh,alphamap_pars_fragment:Xh,alphatest_fragment:qh,alphatest_pars_fragment:Yh,aomap_fragment:Kh,aomap_pars_fragment:$h,batching_pars_vertex:Zh,batching_vertex:Jh,begin_vertex:Qh,beginnormal_vertex:jh,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:rf,clipping_planes_vertex:of,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:hf,color_vertex:ff,common:uf,defaultnormal_vertex:df,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:_f,colorspace_fragment:Mf,colorspace_pars_fragment:xf,envmap_fragment:vf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:yf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Nf,envmap_vertex:Ef,fog_vertex:Tf,fog_pars_vertex:Af,fog_fragment:wf,fog_pars_fragment:Rf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Cf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Lf,lights_pars_begin:Df,lights_toon_fragment:Uf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:zf,lights_physical_fragment:Bf,lights_physical_pars_fragment:kf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Vf,lightprobes_pars_fragment:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Kf,map_fragment:$f,map_pars_fragment:Zf,map_particle_fragment:Jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:tu,morphinstance_vertex:eu,morphcolor_vertex:nu,morphnormal_vertex:iu,morphtarget_pars_vertex:su,morphtarget_vertex:au,normal_fragment_begin:ru,normal_fragment_maps:ou,normal_pars_fragment:lu,normal_pars_vertex:cu,normal_vertex:hu,normalmap_pars_fragment:fu,clearcoat_normal_fragment_begin:uu,clearcoat_normal_fragment_maps:du,clearcoat_pars_fragment:pu,iridescence_pars_fragment:mu,opaque_fragment:gu,packing:_u,premultiplied_alpha_fragment:Mu,project_vertex:xu,dithering_fragment:vu,dithering_pars_fragment:Su,roughnessmap_fragment:yu,roughnessmap_pars_fragment:bu,shadowmap_pars_fragment:Eu,shadowmap_pars_vertex:Tu,shadowmap_vertex:Au,shadowmask_pars_fragment:wu,skinbase_vertex:Ru,skinning_pars_vertex:Pu,skinning_vertex:Cu,skinnormal_vertex:Iu,specularmap_fragment:Lu,specularmap_pars_fragment:Du,tonemapping_fragment:Nu,tonemapping_pars_fragment:Uu,transmission_fragment:Fu,transmission_pars_fragment:Ou,uv_pars_fragment:zu,uv_pars_vertex:Bu,uv_vertex:ku,worldpos_vertex:Gu,background_vert:Hu,background_frag:Vu,backgroundCube_vert:Wu,backgroundCube_frag:Xu,cube_vert:qu,cube_frag:Yu,depth_vert:Ku,depth_frag:$u,distance_vert:Zu,distance_frag:Ju,equirect_vert:Qu,equirect_frag:ju,linedashed_vert:td,linedashed_frag:ed,meshbasic_vert:nd,meshbasic_frag:id,meshlambert_vert:sd,meshlambert_frag:ad,meshmatcap_vert:rd,meshmatcap_frag:od,meshnormal_vert:ld,meshnormal_frag:cd,meshphong_vert:hd,meshphong_frag:fd,meshphysical_vert:ud,meshphysical_frag:dd,meshtoon_vert:pd,meshtoon_frag:md,points_vert:gd,points_frag:_d,shadow_vert:Md,shadow_frag:xd,sprite_vert:vd,sprite_frag:Sd},re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Gn={basic:{uniforms:pn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:pn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:pn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:pn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:pn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:pn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:pn([re.points,re.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:pn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:pn([re.common,re.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:pn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:pn([re.sprite,re.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:pn([re.common,re.displacementmap,{referencePosition:{value:new xt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:pn([re.lights,re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Gn.physical={uniforms:pn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const aa={r:0,b:0,g:0},yd=new Je,jl=new we;jl.set(-1,0,0,0,1,0,0,0,1);function bd(i,t,e,n,s,a){const r=new Le(0);let o=s===!0?0:1,l,c,f=null,p=0,u=null;function g(y){let U=y.isScene===!0?y.background:null;if(U&&U.isTexture){const w=y.backgroundBlurriness>0;U=t.get(U,w)}return U}function x(y){let U=!1;const w=g(y);w===null?m(r,o):w&&w.isColor&&(m(w,1),U=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||U)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(y,U){const w=g(U);w&&w.isCubeTexture?(c===void 0&&(c=new tn(new ms(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:ds(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(U.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jl),c.material.toneMapped=Ue.getTransfer(w.colorSpace)!==He,(f!==w||p!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,p=w.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new tn(new ya(2,2),new Gi({name:"BackgroundMaterial",uniforms:ds(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(w.colorSpace)!==He,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,p=w.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,U){y.getRGB(aa,Yl(i)),e.buffers.color.setClear(aa.r,aa.g,aa.b,U,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,U=1){r.set(y),o=U,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(r,o)},render:x,addToRenderList:T,dispose:h}}function Ed(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(G,q,j,I,O){let $=!1;const Z=p(G,I,j,q);a!==Z&&(a=Z,c(a.object)),$=g(G,I,j,O),$&&x(G,I,j,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,w(G,q,j,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function f(G){return i.deleteVertexArray(G)}function p(G,q,j,I){const O=I.wireframe===!0;let $=n[q.id];$===void 0&&($={},n[q.id]=$);const Z=G.isInstancedMesh===!0?G.id:0;let ut=$[Z];ut===void 0&&(ut={},$[Z]=ut);let et=ut[j.id];et===void 0&&(et={},ut[j.id]=et);let _t=et[O];return _t===void 0&&(_t=u(l()),et[O]=_t),_t}function u(G){const q=[],j=[],I=[];for(let O=0;O<e;O++)q[O]=0,j[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:j,attributeDivisors:I,object:G,attributes:{},index:null}}function g(G,q,j,I){const O=a.attributes,$=q.attributes;let Z=0;const ut=j.getAttributes();for(const et in ut)if(ut[et].location>=0){const vt=O[et];let Lt=$[et];if(Lt===void 0&&(et==="instanceMatrix"&&G.instanceMatrix&&(Lt=G.instanceMatrix),et==="instanceColor"&&G.instanceColor&&(Lt=G.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;Z++}return a.attributesNum!==Z||a.index!==I}function x(G,q,j,I){const O={},$=q.attributes;let Z=0;const ut=j.getAttributes();for(const et in ut)if(ut[et].location>=0){let vt=$[et];vt===void 0&&(et==="instanceMatrix"&&G.instanceMatrix&&(vt=G.instanceMatrix),et==="instanceColor"&&G.instanceColor&&(vt=G.instanceColor));const Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),O[et]=Lt,Z++}a.attributes=O,a.attributesNum=Z,a.index=I}function T(){const G=a.newAttributes;for(let q=0,j=G.length;q<j;q++)G[q]=0}function m(G){h(G,0)}function h(G,q){const j=a.newAttributes,I=a.enabledAttributes,O=a.attributeDivisors;j[G]=1,I[G]===0&&(i.enableVertexAttribArray(G),I[G]=1),O[G]!==q&&(i.vertexAttribDivisor(G,q),O[G]=q)}function y(){const G=a.newAttributes,q=a.enabledAttributes;for(let j=0,I=q.length;j<I;j++)q[j]!==G[j]&&(i.disableVertexAttribArray(j),q[j]=0)}function U(G,q,j,I,O,$,Z){Z===!0?i.vertexAttribIPointer(G,q,j,O,$):i.vertexAttribPointer(G,q,j,I,O,$)}function w(G,q,j,I){T();const O=I.attributes,$=j.getAttributes(),Z=q.defaultAttributeValues;for(const ut in $){const et=$[ut];if(et.location>=0){let _t=O[ut];if(_t===void 0&&(ut==="instanceMatrix"&&G.instanceMatrix&&(_t=G.instanceMatrix),ut==="instanceColor"&&G.instanceColor&&(_t=G.instanceColor)),_t!==void 0){const vt=_t.normalized,Lt=_t.itemSize,gt=t.get(_t);if(gt===void 0)continue;const W=gt.buffer,tt=gt.type,mt=gt.bytesPerElement,Y=tt===i.INT||tt===i.UNSIGNED_INT||_t.gpuType===Qr;if(_t.isInterleavedBufferAttribute){const It=_t.data,D=It.isInterleavedBuffer===!0?It.stride:It.itemSize,nt=_t.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let J=0;J<et.locationSize;J++)h(et.location+J,It.meshPerAttribute);G.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let J=0;J<et.locationSize;J++)m(et.location+J);i.bindBuffer(i.ARRAY_BUFFER,W);for(let J=0;J<et.locationSize;J++)U(et.location+J,Lt/et.locationSize,tt,vt,D*mt,(nt+Lt/et.locationSize*J)*mt,Y)}else{if(_t.isInstancedBufferAttribute){for(let It=0;It<et.locationSize;It++)h(et.location+It,_t.meshPerAttribute);G.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let It=0;It<et.locationSize;It++)m(et.location+It);i.bindBuffer(i.ARRAY_BUFFER,W);for(let It=0;It<et.locationSize;It++)U(et.location+It,Lt/et.locationSize,tt,vt,Lt*mt,Lt/et.locationSize*It*mt,Y)}}else if(Z!==void 0){const vt=Z[ut];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(et.location,vt);break;case 3:i.vertexAttrib3fv(et.location,vt);break;case 4:i.vertexAttrib4fv(et.location,vt);break;default:i.vertexAttrib1fv(et.location,vt)}}}}y()}function C(){V();for(const G in n){const q=n[G];for(const j in q){const I=q[j];for(const O in I){const $=I[O];for(const Z in $)f($[Z].object),delete $[Z];delete I[O]}}delete n[G]}}function P(G){if(n[G.id]===void 0)return;const q=n[G.id];for(const j in q){const I=q[j];for(const O in I){const $=I[O];for(const Z in $)f($[Z].object),delete $[Z];delete I[O]}}delete n[G.id]}function M(G){for(const q in n){const j=n[q];for(const I in j){const O=j[I];if(O[G.id]===void 0)continue;const $=O[G.id];for(const Z in $)f($[Z].object),delete $[Z];delete O[G.id]}}}function b(G){for(const q in n){const j=n[q],I=G.isInstancedMesh===!0?G.id:0,O=j[I];if(O!==void 0){for(const $ in O){const Z=O[$];for(const ut in Z)f(Z[ut].object),delete Z[ut];delete O[$]}delete j[I],Object.keys(j).length===0&&delete n[q]}}}function V(){N(),r=!0,a!==s&&(a=s,c(a.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:T,enableAttribute:m,disableUnusedAttributes:y}}function Td(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let g=0;g<f;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Ad(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==Vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const b=M===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==yn&&M!==Hn&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(ye("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:U,maxFragmentUniforms:w,maxSamples:C,samples:P}}function wd(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new vi,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const g=p.length!==0||u||n!==0||s;return s=u,n=p.length,g},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){e=f(p,u,0)},this.setState=function(p,u,g){const x=p.clippingPlanes,T=p.clipIntersection,m=p.clipShadows,h=i.get(p);if(!s||x===null||x.length===0||a&&!m)a?f(null):c();else{const y=a?0:n,U=y*4;let w=h.clippingState||null;l.value=w,w=f(x,u,U,g);for(let C=0;C!==U;++C)w[C]=e[C];h.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,u,g,x){const T=p!==null?p.length:0;let m=null;if(T!==0){if(m=l.value,x!==!0||m===null){const h=g+T*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let U=0,w=g;U!==T;++U,w+=4)r.copy(p[U]).applyMatrix4(y,o),r.normal.toArray(m,w),m[w+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}class ho extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),a=new Gi({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:rs});a.uniforms.tEquirect.value=e;const r=new tn(s,a),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=_n),new $r(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}const Vo=256,Rd=3,Pd=20,tc=256,ec=16,Cd=3,Id=new xt,Ld=new Le;class Sa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new tn(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=Id}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(Ld));const m=new $r(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=x,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vo,eh(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===ws?this._setSize(t.image.length===0?Vo:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Wo(t,!1,!1),n=Math.log2(t)-Rd;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wo(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cs||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=qo()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xo()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dd(),this._integrationMaterial=Nd());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ec);for(let r=0;r<=n;r++){const o=Sa.lodToRoughness(r,n);if(r>n-Cd)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(tc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ud());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(a,0,n)}}function Wo(i,t,e){return new ho(i,{minFilter:yi,generateMipmaps:t,type:Kn,colorSpace:Ma,depthBuffer:e})}function Fs(i,t,e){return new Gi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Mn,blending:rs,depthTest:!1,depthWrite:!1})}function Dd(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tc}u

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
	`)}function Nd(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ec}},`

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
	`)}function Ud(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pd}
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
	`)}function Xo(){return Fs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qo(){return Fs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fd(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?r(u):a(u)}function a(u){if(u&&u.isTexture){const g=u.mapping;if(g===wa||g===Ra)if(t.has(u)){const x=t.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const T=new ho(x.height);return T.fromEquirectangularTexture(i,u),t.set(u,T),u.addEventListener("dispose",c),o(T.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const g=u.mapping,x=g===wa||g===Ra,T=g===cs||g===ws;if(x||T){let m=e.get(u);const h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Sa(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return x&&y&&y.height>0||T&&y&&l(y)?(n===null&&(n=new Sa(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,g){return g===wa?u.mapping=cs:g===Ra&&(u.mapping=ws),u}function l(u){let g=0;const x=6;for(let T=0;T<x;T++)u[T]!==void 0&&g++;return g===x}function c(u){const g=u.target;g.removeEventListener("dispose",c);const x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function f(u){const g=u.target;g.removeEventListener("dispose",f);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Od(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function zd(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(const m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],r.unregister(x);const T=a.get(x);T&&(t.remove(T),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),r.register(T,T.id,T),e.memory.geometries++),T}function f(x){const T=x.attributes;for(const m in T)t.update(T[m],i.ARRAY_BUFFER)}function p(x){const T=x.index,m=x.attributes.position;let h=0;if(m===void 0)return;const y=T!==null?T.array.length:m.array.length/3-1,U=m.count>=65535?Hl:Gl,w=new U(Math.ceil(y/3)*6,1),C=w.array;if(T!==null){const M=T.array;h=T.version;for(let b=0,V=0;b<y;b+=3){const N=M[b+0],G=M[b+1],q=M[b+2];C[V++]=N,C[V++]=G,C[V++]=G,C[V++]=q,C[V++]=q,C[V++]=N}}else{h=m.version;for(let M=0,b=0;M<y;M+=3){const V=M+0,N=M+1,G=M+2;C[b++]=V,C[b++]=N,C[b++]=N,C[b++]=G,C[b++]=G,C[b++]=V}}w.version=h;const P=a.get(x);P&&t.remove(P),a.set(x,w)}function u(x){const T=a.get(x);if(T){const m=x.index;m!==null&&T.version<m.version&&p(x)}else p(x);return a.get(x)}function g(){for(const x in s){const T=s[x].deref();T!==void 0&&l(T)}}return{get:c,update:f,getWireframeAttribute:u,dispose:g}}function Bd(i,t,e){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){i.drawElements(n,u,a,p*r),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,a,p*r,g),e.update(u,n,g))}function f(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,p,0,g);let T=0;for(let m=0;m<g;m++)T+=u[m];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function kd(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ke("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gd(i,t,e){const n=new WeakMap,s=new je;function a(r,o,l){const c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let V=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let U=0;g===!0&&(U=1),x===!0&&(U=2),T===!0&&(U=3);let w=o.attributes.position.count*U,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const P=new Float32Array(w*C*4*p),M=new zl(P,w,C,p);M.type=Hn,M.needsUpdate=!0;const b=U*4;for(let N=0;N<p;N++){const G=m[N],q=h[N],j=y[N],I=w*C*4*N;for(let O=0;O<G.count;O++){const $=O*b;g===!0&&(s.fromBufferAttribute(G,O),P[I+$+0]=s.x,P[I+$+1]=s.y,P[I+$+2]=s.z,P[I+$+3]=0),x===!0&&(s.fromBufferAttribute(q,O),P[I+$+4]=s.x,P[I+$+5]=s.y,P[I+$+6]=s.z,P[I+$+7]=0),T===!0&&(s.fromBufferAttribute(j,O),P[I+$+8]=s.x,P[I+$+9]=s.y,P[I+$+10]=s.z,P[I+$+11]=j.itemSize===4?s.w:1)}}u={count:p,texture:M,size:new Fe(w,C)},n.set(o,u),o.addEventListener("dispose",V)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let T=0;T<c.length;T++)g+=c[T];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Hd(i,t,e,n,s){let a=new WeakMap;function r(c){const f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){const g=c.skeleton;a.get(g)!==f&&(g.update(),a.set(g,f))}return u}function o(){a=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:r,dispose:o}}const Vd={[xl]:"LINEAR_TONE_MAPPING",[vl]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[El]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[bl]:"CUSTOM_TONE_MAPPING"};function Wd(i,t,e,n,s,a){const r=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new Rn;f.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ke([0,2,0,0,2,0],2));const p=new Lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tn(f,p),g=new Jl(-1,1,1,-1,0,1);let x=null,T=null,m=!1,h,y=null,U=[],w=!1;this.setSize=function(C,P){r.setSize(C,P),o!==null&&o.setSize(C,P),l!==null&&l.setSize(C,P);for(let M=0;M<U.length;M++){const b=U[M];b.setSize&&b.setSize(C,P)}},this.setEffects=function(C){U=C,w=U.length>0&&U[0].isRenderPass===!0;const P=r.width,M=r.height;U.length>0&&o===null&&(o=new Xn(P,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(P,M,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&U.some(V=>V.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new fs(P,M),a===!0&&(c.format=bi,c.type=hs)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let V=0;V<U.length;V++){const N=U[V];N.setSize&&N.setSize(P,M),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(C,P){if(m||C.toneMapping===Wn&&U.length===0)return!1;if(y=P,P!==null){const M=P.width,b=P.height;(r.width!==M||r.height!==b)&&this.setSize(M,b)}return w===!1&&C.setRenderTarget(r),h=C.toneMapping,C.toneMapping=Wn,!0},this.hasRenderPass=function(){return w},this.end=function(C,P){C.toneMapping=h,m=!0;let M=r,b=o;for(let V=0;V<U.length;V++){const N=U[V];N.enabled!==!1&&(N.render(C,b,M,P),N.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(x!==C.outputColorSpace||T!==C.toneMapping){x=C.outputColorSpace,T=C.toneMapping,p.defines={},Ue.getTransfer(x)===He&&(p.defines.SRGB_TRANSFER="");const V=Vd[T];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=M.texture,C.setRenderTarget(y),C.render(u,g),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}const nc=new mn,ic=new fs(1,1),sc=new Xl(1),ac=new zl,rc=new ch,oc=new Wl,Yo=[],Ko=[],$o=new Float32Array(16),Zo=new Float32Array(9),Jo=new Float32Array(4);function gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Yo[s];if(a===void 0&&(a=new Float32Array(s),Yo[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=Ko[t];e===void 0&&(e=new Int32Array(t),Ko[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Yd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Kd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function $d(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;Jo.set(n),i.uniformMatrix2fv(this.addr,!1,Jo),an(e,n)}}function Zd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;Zo.set(n),i.uniformMatrix3fv(this.addr,!1,Zo),an(e,n)}}function Jd(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(sn(e,n))return;$o.set(n),i.uniformMatrix4fv(this.addr,!1,$o),an(e,n)}}function Qd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Ta(i){return i.version===0&&(i.compareFunction=Fl,i.needsUpdate=!0),i}function r0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ta(ic):a=nc,e.setTexture2D(t||a,s)}function o0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rc,s)}function l0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ta(sc):a=oc,e.setTextureCube(t||a,s)}function c0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ac,s)}function h0(i){switch(i){case 5126:return Xd;case 35664:return qd;case 35665:return Yd;case 35666:return Kd;case 35674:return $d;case 35675:return Zd;case 35676:return Jd;case 5124:case 35670:return Qd;case 35667:case 35671:return jd;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function f0(i,t){i.uniform1fv(this.addr,t)}function u0(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function d0(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function p0(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function m0(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g0(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _0(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M0(i,t){i.uniform1iv(this.addr,t)}function x0(i,t){i.uniform2iv(this.addr,t)}function v0(i,t){i.uniform3iv(this.addr,t)}function S0(i,t){i.uniform4iv(this.addr,t)}function y0(i,t){i.uniform1uiv(this.addr,t)}function b0(i,t){i.uniform2uiv(this.addr,t)}function E0(i,t){i.uniform3uiv(this.addr,t)}function T0(i,t){i.uniform4uiv(this.addr,t)}function A0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ta(ic):r=nc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function w0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||rc,a[r])}function R0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ta(sc):r=oc;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function P0(i,t,e){const n=this.cache,s=t.length,a=Ea(e,s);sn(n,a)||(i.uniform1iv(this.addr,a),an(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ac,a[r])}function C0(i){switch(i){case 5126:return f0;case 35664:return u0;case 35665:return d0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return M0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return S0;case 5125:return y0;case 36294:return b0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return P0}}class I0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}}class L0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C0(e.type)}}class D0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const tr=/(\w+)(\])?(\[|\.)?/g;function Qo(i,t){i.seq.push(t),i.map[t.id]=t}function N0(i,t,e){const n=i.name,s=n.length;for(tr.lastIndex=0;;){const a=tr.exec(n),r=tr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Qo(e,c===void 0?new I0(o,i,t):new L0(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new D0(o),Qo(e,p)),e=p}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);N0(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function jo(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const U0=37297;let F0=0;function O0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const tl=new we;function z0(i){Ue._getMatrix(tl,Ue.workingColorSpace,i);const t=`mat3( ${tl.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case xa:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function el(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+O0(i.getShaderSource(t),o)}else return a}function B0(i,t){const e=z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const k0={[xl]:"Linear",[vl]:"Reinhard",[Sl]:"Cineon",[yl]:"ACESFilmic",[El]:"AgX",[Tl]:"Neutral",[bl]:"Custom"};function G0(i,t){const e=k0[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new xt;function H0(){Ue.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function W0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Es(i){return i!==""}function nl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function il(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zr(i){return i.replace(q0,Y0)}function Y0(i,t){const e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zr(e)}const K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(i){return i.replace(K0,$0)}function $0(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function al(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Z0={[ha]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function J0(i){return Z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Q0={[ws]:"ENVMAP_MODE_REFRACTION"};function j0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tp={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[zc]:"ENVMAP_BLENDING_MIX",[Bc]:"ENVMAP_BLENDING_ADD"};function ep(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tp[i.combine]||"ENVMAP_BLENDING_NONE"}function np(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=J0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=j0(e),p=ep(e),u=V0(e),g=W0(a),x=s.createProgram();let T,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`)):(T=[al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),m=[al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Wn?G0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),r=Zr(r),r=nl(r,e),r=il(r,e),o=Zr(o),o=nl(o,e),o=il(o,e),r=sl(r),o=sl(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===Mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=h+T+r,U=h+m+o,w=jo(s,s.VERTEX_SHADER,y),C=jo(s,s.FRAGMENT_SHADER,U);s.attachShader(x,w),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(N){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(w)||"",j=s.getShaderInfoLog(C)||"",I=G.trim(),O=q.trim(),$=j.trim();let Z=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,C);else{const et=el(s,w,"vertex"),_t=el(s,C,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+I+`
`+et+`
`+_t)}else I!==""?ye("WebGLProgram: Program Info Log:",I):(O===""||$==="")&&(ut=!1);ut&&(N.diagnostics={runnable:Z,programLog:I,vertexShader:{log:O,prefix:T},fragmentShader:{log:$,prefix:m}})}s.deleteShader(w),s.deleteShader(C),M=new ma(s,x),b=X0(s,x)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(x,U0)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=C,this}let ip=0;class sp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ap(t),e.set(t,n)),n}}class ap{constructor(t){this.id=ip++,this.code=t,this.usedTimes=0}}function rp(i){return i===ki||i===ga||i===_a}function op(i,t,e,n,s,a){const r=new Bl,o=new sp,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,b,V,N,G,q){const j=N.fog,I=G.geometry,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Z=t.get(M.envMap||O,$),ut=u[M.type];let et=n.precision;M.precision!==null&&(et=n.getMaxPrecision(M.precision),et!==M.precision&&ye("WebGLProgram.getParameters:",M.precision,"not supported, using",et,"instead."));const _t=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,vt=_t!==void 0?_t.length:0;let Lt=0;I.morphAttributes.position!==void 0&&(Lt=1),I.morphAttributes.normal!==void 0&&(Lt=2),I.morphAttributes.color!==void 0&&(Lt=3);let gt,W,tt,mt;if(ut){const ft=Gn[ut];gt=ft.vertexShader,W=ft.fragmentShader}else{gt=M.vertexShader,W=M.fragmentShader;const ft=o.getVertexShaderStage(M),oe=o.getFragmentShaderStage(M);o.update(M,ft,oe),tt=ft.id,mt=oe.id}const Y=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),D=G.isInstancedMesh===!0,nt=G.isBatchedMesh===!0,J=!!M.map,S=!!M.matcap,d=!!Z,Q=d&&Z.isPMREMTexture===!0,ht=!!M.aoMap,A=!!M.lightMap,le=!!M.bumpMap&&M.wireframe===!1,te=!!M.normalMap,ae=!!M.displacementMap,Qt=!!M.emissiveMap,de=!!M.metalnessMap,ne=!!M.roughnessMap,$t=M.anisotropy>0,B=M.clearcoat>0,pe=M.diffuseRoughness>0,jt=M.dispersion>0,Ot=M.retroreflectivity>0,Et=M.iridescence>0,me=M.sheen>0,pt=M.transmission>0,lt=$t&&!!M.anisotropyMap,E=B&&!!M.clearcoatMap,_=B&&!!M.clearcoatNormalMap,L=B&&!!M.clearcoatRoughnessMap,Tt=pe&&!!M.diffuseRoughnessMap,dt=Et&&!!M.iridescenceMap,H=Et&&!!M.iridescenceThicknessMap,it=me&&!!M.sheenColorMap,X=me&&!!M.sheenRoughnessMap,k=!!M.specularMap,K=!!M.specularColorMap,R=!!M.specularIntensityMap,at=pt&&!!M.transmissionMap,st=pt&&!!M.thicknessMap,bt=!!M.gradientMap,At=!!M.alphaMap,Rt=M.alphaTest>0,Ht=!!M.alphaHash,Zt=!!M.extensions;let wt=Wn;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=i.toneMapping);const Vt=Q?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ce={shaderID:ut,shaderType:M.type,shaderName:M.name,vertexShader:gt,fragmentShader:W,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:et,batching:nt,batchingColor:nt&&G._colorsTexture!==null,instancing:D,instancingColor:D&&G.instanceColor!==null,instancingMorph:D&&G.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:J,matcap:S,envMap:d,envMapMode:d&&Z.mapping,envMapPMREM:Q,envMapMaxLod:Q?Vt.length-1:null,envMapSize:Q?Vt[0].width:null,aoMap:ht,lightMap:A,bumpMap:le,normalMap:te,displacementMap:ae,emissiveMap:Qt,normalMapObjectSpace:te&&M.normalMapType===Hc,normalMapTangentSpace:te&&M.normalMapType===Yr,packedNormalMap:te&&M.normalMapType===Yr&&rp(M.normalMap.format),metalnessMap:de,roughnessMap:ne,anisotropy:$t,anisotropyMap:lt,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:L,diffuseRoughness:pe,diffuseRoughnessMap:Tt,dispersion:jt,retroreflection:Ot,iridescence:Et,iridescenceMap:dt,iridescenceThicknessMap:H,sheen:me,sheenColorMap:it,sheenRoughnessMap:X,specularMap:k,specularColorMap:K,specularIntensityMap:R,transmission:pt,transmissionMap:at,thicknessMap:st,gradientMap:bt,opaque:M.transparent===!1&&M.blending===Ts&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:Rt,alphaHash:Ht,combine:M.combine,mapUv:J&&g(M.map.channel),aoMapUv:ht&&g(M.aoMap.channel),lightMapUv:A&&g(M.lightMap.channel),bumpMapUv:le&&g(M.bumpMap.channel),normalMapUv:te&&g(M.normalMap.channel),displacementMapUv:ae&&g(M.displacementMap.channel),emissiveMapUv:Qt&&g(M.emissiveMap.channel),metalnessMapUv:de&&g(M.metalnessMap.channel),roughnessMapUv:ne&&g(M.roughnessMap.channel),anisotropyMapUv:lt&&g(M.anisotropyMap.channel),clearcoatMapUv:E&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&g(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&g(M.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:H&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:it&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(M.sheenRoughnessMap.channel),specularMapUv:k&&g(M.specularMap.channel),specularColorMapUv:K&&g(M.specularColorMap.channel),specularIntensityMapUv:R&&g(M.specularIntensityMap.channel),transmissionMapUv:at&&g(M.transmissionMap.channel),thicknessMapUv:st&&g(M.thicknessMap.channel),alphaMapUv:At&&g(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||$t),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!I.attributes.uv&&(J||At),fog:!!j,useFog:M.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&te===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:It,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:q.filter(ft=>ft.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:J&&M.map.isVideoTexture===!0&&Ue.getTransfer(M.map.colorSpace)===He,decodeVideoTextureEmissive:Qt&&M.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(M.emissiveMap.colorSpace)===He,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Zt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&M.extensions.multiDraw===!0||nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function T(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const V in M.defines)b.push(V),b.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(m(b,M),h(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function h(M,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){const b=u[M.type];let V;if(b){const N=Gn[b];V=Ph.clone(N.uniforms)}else V=M.uniforms;return V}function U(M,b){let V=f.get(b);return V!==void 0?++V.usedTimes:(V=new np(i,b,M,s),c.push(V),f.set(b,V)),V}function w(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function C(M){o.remove(M)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:y,acquireProgram:U,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:P}}function lp(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,x,T,m,h){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:g,material:x,materialVariant:r(u),groupOrder:T,renderOrder:u.renderOrder,z:m,group:h},i[t]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=x,y.materialVariant=r(u),y.groupOrder=T,y.renderOrder=u.renderOrder,y.z=m,y.group=h),t++,y}function l(u,g,x,T,m,h,y){y.reversedDepth===!0&&(m=-m);const U=o(u,g,x,T,m,h);x.transmission>0?n.push(U):x.transparent===!0?s.push(U):e.push(U)}function c(u,g,x,T,m,h){const y=o(u,g,x,T,m,h);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function f(u,g){e.length>1&&e.sort(u||cp),n.length>1&&n.sort(g||rl),s.length>1&&s.sort(g||rl)}function p(){for(let u=t,g=i.length;u<g;u++){const x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function hp(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new ol,i.set(n,[r])):s>=a.length?(r=new ol,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function fp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new xt,color:new Le};break;case"SpotLight":e={position:new xt,direction:new xt,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new xt,color:new Le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new xt,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":e={color:new Le,position:new xt,halfWidth:new xt,halfHeight:new xt};break}return i[t.id]=e,e}}}function up(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dp=0;function pp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mp(i){const t=new fp,e=up(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new xt);const s=new xt,a=new Je,r=new Je;function o(c){let f=0,p=0,u=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let g=0,x=0,T=0,m=0,h=0,y=0,U=0,w=0,C=0,P=0,M=0,b=0,V=0,N=0;c.sort(pp);for(let q=0,j=c.length;q<j;q++){const I=c[q],O=I.color,$=I.intensity,Z=I.distance;let ut=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ki?ut=I.shadow.map.texture:ut=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=O.r*$,p+=O.g*$,u+=O.b*$;else if(I.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(I.sh.coefficients[et],$);N++}else if(I.isSunLight){const et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const _t=I.shadow,vt=e.get(I);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize.copy(_t.mapSize).multiply(_t.getFrameExtents()),n.sunShadow[x]=vt,n.sunShadowMap[x]=ut;const Lt=_t.getViewportCount();for(let gt=0;gt<Lt;gt++)n.sunShadowMatrix[T+gt]=_t.getMatrix(gt),n.sunShadowCascade[T+gt]=_t._cascadeData[gt];T+=Lt,x++}n.sun[g]=et,g++}else if(I.isDirectionalLight){const et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const _t=I.shadow,vt=e.get(I);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,n.directionalShadow[m]=vt,n.directionalShadowMap[m]=ut,n.directionalShadowMatrix[m]=I.shadow.matrix,C++}n.directional[m]=et,m++}else if(I.isSpotLight){const et=t.get(I);et.position.setFromMatrixPosition(I.matrixWorld),et.color.copy(O).multiplyScalar($),et.distance=Z,et.coneCos=Math.cos(I.angle),et.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),et.decay=I.decay,n.spot[y]=et;const _t=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,_t.updateMatrices(I),I.castShadow&&V++),n.spotLightMatrix[y]=_t.matrix,I.castShadow){const vt=e.get(I);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,n.spotShadow[y]=vt,n.spotShadowMap[y]=ut,M++}y++}else if(I.isRectAreaLight){const et=t.get(I);et.color.copy(O).multiplyScalar($),et.halfWidth.set(I.width*.5,0,0),et.halfHeight.set(0,I.height*.5,0),n.rectArea[U]=et,U++}else if(I.isPointLight){const et=t.get(I);if(et.color.copy(I.color).multiplyScalar(I.intensity),et.distance=I.distance,et.decay=I.decay,I.castShadow){const _t=I.shadow,vt=e.get(I);vt.shadowIntensity=_t.intensity,vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,vt.shadowCameraNear=_t.camera.near,vt.shadowCameraFar=_t.camera.far,n.pointShadow[h]=vt,n.pointShadowMap[h]=ut,n.pointShadowMatrix[h]=I.shadow.matrix,P++}n.point[h]=et,h++}else if(I.isHemisphereLight){const et=t.get(I);et.skyColor.copy(I.color).multiplyScalar($),et.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[w]=et,w++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=u;const G=n.hash;(G.sunLength!==g||G.directionalLength!==m||G.pointLength!==h||G.spotLength!==y||G.rectAreaLength!==U||G.hemiLength!==w||G.numSunShadows!==x||G.numDirectionalShadows!==C||G.numPointShadows!==P||G.numSpotShadows!==M||G.numSpotMaps!==b||G.numLightProbes!==N)&&(n.sun.length=g,n.directional.length=m,n.spot.length=y,n.rectArea.length=U,n.point.length=h,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-V,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=N,G.sunLength=g,G.directionalLength=m,G.pointLength=h,G.spotLength=y,G.rectAreaLength=U,G.hemiLength=w,G.numSunShadows=x,G.numDirectionalShadows=C,G.numPointShadows=P,G.numSpotShadows=M,G.numSpotMaps=b,G.numLightProbes=N,n.version=dp++)}function l(c,f){let p=0,u=0,g=0,x=0,T=0,m=0;const h=f.matrixWorldInverse;for(let y=0,U=c.length;y<U;y++){const w=c[y];if(w.isSunLight){const C=n.sun[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(h),p++}else if(w.isDirectionalLight){const C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(h),u++}else if(w.isSpotLight){const C=n.spot[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(h),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(h),x++}else if(w.isRectAreaLight){const C=n.rectArea[T];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(h),r.identity(),a.copy(w.matrixWorld),a.premultiply(h),r.extractRotation(a),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),T++}else if(w.isPointLight){const C=n.point[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(h),g++}else if(w.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(h),m++}}}return{setup:o,setupView:l,state:n}}function ll(i){const t=new mp(i),e=[],n=[],s=[];function a(p){f.camera=p,e.length=0,n.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function gp(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new ll(i),t.set(s,[o])):a>=r.length?(o=new ll(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const _p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mp=`uniform sampler2D shadow_pass;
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
}`,xp=[new xt(1,0,0),new xt(-1,0,0),new xt(0,1,0),new xt(0,-1,0),new xt(0,0,1),new xt(0,0,-1)],vp=[new xt(0,-1,0),new xt(0,-1,0),new xt(0,0,1),new xt(0,0,-1),new xt(0,-1,0),new xt(0,-1,0)],cl=new Je,Ss=new xt,er=new xt;function Sp(i,t,e){let n=new Cs;const s=new Fe,a=new Fe,r=new je,o=new Nh,l=new Uh,c={},f=e.maxTextureSize,p={[Bi]:Mn,[Mn]:Bi,[An]:An},u=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:_p,fragmentShader:Mp}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const x=new Rn;x.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new tn(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let h=this.type;this.render=function(P,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===xc&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);const V=i.getRenderTarget(),N=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),q=i.state;q.setBlending(rs),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const j=h!==this.type;j&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=P.length;I<O;I++){const $=P[I],Z=$.shadow;if(Z===void 0){ye("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const ut=Z.getFrameExtents();s.multiply(ut),a.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/ut.x),s.x=a.x*ut.x,Z.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/ut.y),s.y=a.y*ut.y,Z.mapSize.y=a.y));const et=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=et,Z.map===null||j===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===bs){if($.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Xn(s.x,s.y,{format:ki,type:Kn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new fs(s.x,s.y,Hn),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=Ei,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=hn,Z.map.depthTexture.magFilter=hn}else $.isPointLight?(Z.map=new ho(s.x),Z.map.depthTexture=new Xl(s.x,Yn)):(Z.map=new Xn(s.x,s.y),Z.map.depthTexture=new fs(s.x,s.y,Yn)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=Ei,this.type===ha?(Z.map.depthTexture.compareFunction=et?Ul:Nl,Z.map.depthTexture.minFilter=_n,Z.map.depthTexture.magFilter=_n):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=hn,Z.map.depthTexture.magFilter=hn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);const _t=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();$.isPointLight!==!0&&Z.updateMatrices($,b);const vt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let Lt=0;Lt<_t;Lt++){const gt=Z.getCamera(Lt);if($.isPointLight){const W=Z.camera,tt=Z.matrix,mt=$.distance||W.far;mt!==W.far&&(W.far=mt,W.updateProjectionMatrix()),Ss.setFromMatrixPosition($.matrixWorld),W.position.copy(Ss),er.copy(W.position),er.add(xp[Lt]),W.up.copy(vp[Lt]),W.lookAt(er),W.updateMatrixWorld(),tt.makeTranslation(-Ss.x,-Ss.y,-Ss.z),cl.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(cl,W.coordinateSystem,W.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(Z.map),i.clear());const W=Z.getViewport(Lt);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),q.viewport(r)}n=Z.getFrustum(Lt),w(M,b,gt,$,vt,this.type)}Z.isPointLightShadow!==!0&&this.type===bs&&y(Z,b),Z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(V,N,G)};function y(P,M){const b=t.update(T);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null?P.mapPass=new Xn(s.x,s.y,{format:ki,type:Kn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(M,null,b,u,T,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value.set(P.map.width,P.map.height),g.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(M,null,b,g,T,null)}function U(P,M,b,V){let N=null;const G=b.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)N=G;else if(N=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const q=N.uuid,j=M.uuid;let I=c[q];I===void 0&&(I={},c[q]=I);let O=I[j];O===void 0&&(O=N.clone(),I[j]=O,M.addEventListener("dispose",C)),N=O}if(N.visible=M.visible,N.wireframe=M.wireframe,V===bs?N.side=M.shadowSide!==null?M.shadowSide:M.side:N.side=M.shadowSide!==null?M.shadowSide:p[M.side],N.alphaMap=M.alphaMap,N.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,N.map=M.map,N.clipShadows=M.clipShadows,N.clippingPlanes=M.clippingPlanes,N.clipIntersection=M.clipIntersection,N.displacementMap=M.displacementMap,N.displacementScale=M.displacementScale,N.displacementBias=M.displacementBias,N.wireframeLinewidth=M.wireframeLinewidth,N.linewidth=M.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const q=i.properties.get(N);q.light=b}return N}function w(P,M,b,V,N,G){if(P.visible===!1)return;if(P.layers.test(N)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&G===bs)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,P.matrixWorld);const I=t.update(P),O=P.material;if(Array.isArray(O)){const $=I.groups;for(let Z=0,ut=$.length;Z<ut;Z++){const et=$[Z],_t=O[et.materialIndex];if(_t&&_t.visible){const vt=U(P,_t,V,G);P.onBeforeShadow(i,P,M,b,I,vt,et),i.renderBufferDirect(b,null,I,vt,P,et),P.onAfterShadow(i,P,M,b,I,vt,et)}}}else if(O.visible){const $=U(P,O,V,G);P.onBeforeShadow(i,P,M,b,I,$,null),i.renderBufferDirect(b,null,I,$,P,null),P.onAfterShadow(i,P,M,b,I,$,null)}}const j=P.children;for(let I=0,O=j.length;I<O;I++)w(j[I],M,b,V,N,G)}function C(P){P.target.removeEventListener("dispose",C);for(const b in c){const V=c[b],N=P.target.uuid;N in V&&(V[N].dispose(),delete V[N])}}}function yp(i,t){function e(){let R=!1;const at=new je;let st=null;const bt=new je(0,0,0,0);return{setMask:function(At){st!==At&&!R&&(i.colorMask(At,At,At,At),st=At)},setLocked:function(At){R=At},setClear:function(At,Rt,Ht,Zt,wt){wt===!0&&(At*=Zt,Rt*=Zt,Ht*=Zt),at.set(At,Rt,Ht,Zt),bt.equals(at)===!1&&(i.clearColor(At,Rt,Ht,Zt),bt.copy(at))},reset:function(){R=!1,st=null,bt.set(-1,0,0,0)}}}function n(){let R=!1,at=!1,st=null,bt=null,At=null;return{setReversed:function(Rt){if(at!==Rt){const Ht=t.get("EXT_clip_control");Rt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),at=Rt;const Zt=At;At=null,this.setClear(Zt)}},getReversed:function(){return at},setTest:function(Rt){Rt?It(i.DEPTH_TEST):D(i.DEPTH_TEST)},setMask:function(Rt){st!==Rt&&!R&&(i.depthMask(Rt),st=Rt)},setFunc:function(Rt){if(at&&(Rt=jc[Rt]),bt!==Rt){switch(Rt){case lr:i.depthFunc(i.NEVER);break;case cr:i.depthFunc(i.ALWAYS);break;case hr:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case fr:i.depthFunc(i.EQUAL);break;case ur:i.depthFunc(i.GEQUAL);break;case dr:i.depthFunc(i.GREATER);break;case pr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Rt}},setLocked:function(Rt){R=Rt},setClear:function(Rt){At!==Rt&&(At=Rt,at&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){R=!1,st=null,bt=null,At=null,at=!1}}}function s(){let R=!1,at=null,st=null,bt=null,At=null,Rt=null,Ht=null,Zt=null,wt=null;return{setTest:function(Vt){R||(Vt?It(i.STENCIL_TEST):D(i.STENCIL_TEST))},setMask:function(Vt){at!==Vt&&!R&&(i.stencilMask(Vt),at=Vt)},setFunc:function(Vt,ce,ft){(st!==Vt||bt!==ce||At!==ft)&&(i.stencilFunc(Vt,ce,ft),st=Vt,bt=ce,At=ft)},setOp:function(Vt,ce,ft){(Rt!==Vt||Ht!==ce||Zt!==ft)&&(i.stencilOp(Vt,ce,ft),Rt=Vt,Ht=ce,Zt=ft)},setLocked:function(Vt){R=Vt},setClear:function(Vt){wt!==Vt&&(i.clearStencil(Vt),wt=Vt)},reset:function(){R=!1,at=null,st=null,bt=null,At=null,Rt=null,Ht=null,Zt=null,wt=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let f={},p={},u={},g=new WeakMap,x=[],T=null,m=!1,h=null,y=null,U=null,w=null,C=null,P=null,M=null,b=new Le(0,0,0),V=0,N=!1,G=null,q=null,j=null,I=null,O=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ut=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(et)[1]),Z=ut>=1):et.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Z=ut>=2);let _t=null,vt={};const Lt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),W=new je().fromArray(Lt),tt=new je().fromArray(gt);function mt(R,at,st,bt){const At=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(R,Rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<st;Ht++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(at+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Rt}const Y={};Y[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),It(i.DEPTH_TEST),r.setFunc(As),le(!1),te(po),It(i.CULL_FACE),ht(rs);function It(R){f[R]!==!0&&(i.enable(R),f[R]=!0)}function D(R){f[R]!==!1&&(i.disable(R),f[R]=!1)}function nt(R,at){return u[R]!==at?(i.bindFramebuffer(R,at),u[R]=at,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function J(R,at){let st=x,bt=!1;if(R){st=g.get(at),st===void 0&&(st=[],g.set(at,st));const At=R.textures;if(st.length!==At.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Ht=At.length;Rt<Ht;Rt++)st[Rt]=i.COLOR_ATTACHMENT0+Rt;st.length=At.length,bt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,bt=!0);bt&&i.drawBuffers(st)}function S(R){return T!==R?(i.useProgram(R),T=R,!0):!1}const d={[as]:i.FUNC_ADD,[Sc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};d[bc]=i.MIN,d[Ec]=i.MAX;const Q={[Tc]:i.ZERO,[Ac]:i.ONE,[wc]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[Dc]:i.SRC_ALPHA_SATURATE,[Ic]:i.DST_COLOR,[Pc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[Lc]:i.ONE_MINUS_DST_COLOR,[Cc]:i.ONE_MINUS_DST_ALPHA,[Nc]:i.CONSTANT_COLOR,[Uc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(R,at,st,bt,At,Rt,Ht,Zt,wt,Vt){if(R===rs){m===!0&&(D(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),R!==vc){if(R!==h||Vt!==N){if((y!==as||C!==as)&&(i.blendEquation(i.FUNC_ADD),y=as,C=as),Vt)switch(R){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFunc(i.ONE,i.ONE);break;case go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",R);break}else switch(R){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case go:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _o:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",R);break}U=null,w=null,P=null,M=null,b.set(0,0,0),V=0,h=R,N=Vt}return}At=At||at,Rt=Rt||st,Ht=Ht||bt,(at!==y||At!==C)&&(i.blendEquationSeparate(d[at],d[At]),y=at,C=At),(st!==U||bt!==w||Rt!==P||Ht!==M)&&(i.blendFuncSeparate(Q[st],Q[bt],Q[Rt],Q[Ht]),U=st,w=bt,P=Rt,M=Ht),(Zt.equals(b)===!1||wt!==V)&&(i.blendColor(Zt.r,Zt.g,Zt.b,wt),b.copy(Zt),V=wt),h=R,N=!1}function A(R,at){R.side===An?D(i.CULL_FACE):It(i.CULL_FACE);let st=R.side===Mn;at&&(st=!st),le(st),R.blending===Ts&&R.transparent===!1?ht(rs):ht(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),r.setFunc(R.depthFunc),r.setTest(R.depthTest),r.setMask(R.depthWrite),a.setMask(R.colorWrite);const bt=R.stencilWrite;o.setTest(bt),bt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Qt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):D(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(R){G!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),G=R)}function te(R){R!==_c?(It(i.CULL_FACE),R!==q&&(R===po?i.cullFace(i.BACK):R===Mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):D(i.CULL_FACE),q=R}function ae(R){R!==j&&(Z&&i.lineWidth(R),j=R)}function Qt(R,at,st){R?(It(i.POLYGON_OFFSET_FILL),(I!==at||O!==st)&&(I=at,O=st,r.getReversed()&&(at=-at,st=-st),i.polygonOffset(at,st))):D(i.POLYGON_OFFSET_FILL)}function de(R){R?It(i.SCISSOR_TEST):D(i.SCISSOR_TEST)}function ne(R){R===void 0&&(R=i.TEXTURE0+$-1),_t!==R&&(i.activeTexture(R),_t=R)}function $t(R,at,st){st===void 0&&(_t===null?st=i.TEXTURE0+$-1:st=_t);let bt=vt[st];bt===void 0&&(bt={type:void 0,texture:void 0},vt[st]=bt),(bt.type!==R||bt.texture!==at)&&(_t!==st&&(i.activeTexture(st),_t=st),i.bindTexture(R,at||Y[R]),bt.type=R,bt.texture=at)}function B(){const R=vt[_t];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function Ot(){try{i.texSubImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function Et(){try{i.texSubImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function lt(){try{i.texStorage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function E(){try{i.texStorage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function _(){try{i.texImage2D(...arguments)}catch(R){ke("WebGLState:",R)}}function L(){try{i.texImage3D(...arguments)}catch(R){ke("WebGLState:",R)}}function Tt(R){return p[R]!==void 0?p[R]:i.getParameter(R)}function dt(R,at){p[R]!==at&&(i.pixelStorei(R,at),p[R]=at)}function H(R){W.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),W.copy(R))}function it(R){tt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),tt.copy(R))}function X(R,at){let st=c.get(at);st===void 0&&(st=new WeakMap,c.set(at,st));let bt=st.get(R);bt===void 0&&(bt=i.getUniformBlockIndex(at,R.name),i.uniformBlockBinding(at,bt,bt),st.set(R,bt))}function k(R,at,st){const At=c.get(at).get(R);l[At]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,st),l[At]=st)}function K(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},_t=null,vt={},u={},l={},g=new WeakMap,x=[],T=null,m=!1,h=null,y=null,U=null,w=null,C=null,P=null,M=null,b=new Le(0,0,0),V=0,N=!1,G=null,q=null,j=null,I=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:It,disable:D,bindFramebuffer:nt,drawBuffers:J,useProgram:S,setBlending:ht,setMaterial:A,setFlipSided:le,setCullFace:te,setLineWidth:ae,setPolygonOffset:Qt,setScissorTest:de,activeTexture:ne,bindTexture:$t,unbindTexture:B,compressedTexImage2D:pe,compressedTexImage3D:jt,texImage2D:_,texImage3D:L,pixelStorei:dt,getParameter:Tt,updateUBOMapping:X,uniformBlockBinding:k,texStorage2D:lt,texStorage3D:E,texSubImage2D:Ot,texSubImage3D:Et,compressedTexSubImage2D:me,compressedTexSubImage3D:pt,scissor:H,viewport:it,reset:K}}function bp(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,f=new WeakMap,p=new Set;let u;const g=new WeakMap,x=new Set,T=new FinalizationRegistry(E=>x.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(E,_){return m?new OffscreenCanvas(E,_):va("canvas")}function y(E,_,L){let Tt=1;const dt=lt(E);if((dt.width>L||dt.height>L)&&(Tt=L/Math.max(dt.width,dt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const H=Math.floor(Tt*dt.width),it=Math.floor(Tt*dt.height);u===void 0&&(u=h(H,it));const X=_?h(H,it):u;return X.width=H,X.height=it,X.getContext("2d").drawImage(E,0,0,H,it),ye("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+H+"x"+it+")."),X}else return"data"in E&&ye("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),E;return E}function U(E){return E.generateMipmaps}function w(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(E,_,L,Tt,dt,H=!1){if(E!==null){if(i[E]!==void 0)return i[E];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let it;Tt&&(it=t.get("EXT_texture_norm16"),it||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=_;if(_===i.RED&&(L===i.FLOAT&&(X=i.R32F),L===i.HALF_FLOAT&&(X=i.R16F),L===i.UNSIGNED_BYTE&&(X=i.R8),L===i.UNSIGNED_SHORT&&it&&(X=it.R16_EXT),L===i.SHORT&&it&&(X=it.R16_SNORM_EXT)),_===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.R8UI),L===i.UNSIGNED_SHORT&&(X=i.R16UI),L===i.UNSIGNED_INT&&(X=i.R32UI),L===i.BYTE&&(X=i.R8I),L===i.SHORT&&(X=i.R16I),L===i.INT&&(X=i.R32I)),_===i.RG&&(L===i.FLOAT&&(X=i.RG32F),L===i.HALF_FLOAT&&(X=i.RG16F),L===i.UNSIGNED_BYTE&&(X=i.RG8),L===i.UNSIGNED_SHORT&&it&&(X=it.RG16_EXT),L===i.SHORT&&it&&(X=it.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RG8UI),L===i.UNSIGNED_SHORT&&(X=i.RG16UI),L===i.UNSIGNED_INT&&(X=i.RG32UI),L===i.BYTE&&(X=i.RG8I),L===i.SHORT&&(X=i.RG16I),L===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGB8UI),L===i.UNSIGNED_SHORT&&(X=i.RGB16UI),L===i.UNSIGNED_INT&&(X=i.RGB32UI),L===i.BYTE&&(X=i.RGB8I),L===i.SHORT&&(X=i.RGB16I),L===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),L===i.UNSIGNED_INT&&(X=i.RGBA32UI),L===i.BYTE&&(X=i.RGBA8I),L===i.SHORT&&(X=i.RGBA16I),L===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(L===i.UNSIGNED_SHORT&&it&&(X=it.RGB16_EXT),L===i.SHORT&&it&&(X=it.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){const k=H?xa:Ue.getTransfer(dt);L===i.FLOAT&&(X=i.RGBA32F),L===i.HALF_FLOAT&&(X=i.RGBA16F),L===i.UNSIGNED_BYTE&&(X=k===He?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&it&&(X=it.RGBA16_EXT),L===i.SHORT&&it&&(X=it.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(E,_){let L;return E?_===null||_===Yn||_===hs?L=i.DEPTH24_STENCIL8:_===Hn?L=i.DEPTH32F_STENCIL8:_===Rs&&(L=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===hs?L=i.DEPTH_COMPONENT24:_===Hn?L=i.DEPTH_COMPONENT32F:_===Rs&&(L=i.DEPTH_COMPONENT16),L}function b(E,_){return U(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==_n?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function V(E){const _=new WeakRef(E);n.get(E).__ref=_,x.add(_),T.register(E,_,_)}function N(E){const _=n.get(E).__ref;_!==void 0&&(x.delete(_),T.unregister(_))}function G(E){j(E.target)}function q(E){I(E.target)}function j(E){E.removeEventListener("dispose",G),N(E),$(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&p.delete(E)}function I(E){E.removeEventListener("dispose",q),N(E),ut(E)}function O(){for(const E of x){const _=E.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):j(_))}x.clear(),p.clear()}function $(E){const _=n.get(E);if(_.__webglInit===void 0)return;const L=E.source,Tt=g.get(L);if(Tt){const dt=Tt[_.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&Z(E),Object.keys(Tt).length===0&&g.delete(L)}n.remove(E)}function Z(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const L=E.source,Tt=g.get(L);delete Tt[_.__cacheKey],r.memory.textures--}function ut(E){const _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();const L=E.depthTexture;if(L&&L.renderTarget===E&&j(L),E.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(_.__webglFramebuffer[dt]))for(let H=0;H<_.__webglFramebuffer[dt].length;H++)i.deleteFramebuffer(_.__webglFramebuffer[dt][H]);else i.deleteFramebuffer(_.__webglFramebuffer[dt]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[dt])}else{if(Array.isArray(_.__webglFramebuffer))for(let dt=0;dt<_.__webglFramebuffer.length;dt++)i.deleteFramebuffer(_.__webglFramebuffer[dt]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let dt=0;dt<_.__webglColorRenderbuffer.length;dt++)_.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[dt]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const Tt=E.textures;for(let dt=0,H=Tt.length;dt<H;dt++){const it=n.get(Tt[dt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(Tt[dt])}n.remove(E)}let et=0;function _t(){et=0}function vt(){return et}function Lt(E){et=E}function gt(){const E=et;return E>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,E}function W(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function tt(E,_){const L=n.get(E);if(E.isVideoTexture&&me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){const Tt=E.image;if(Tt===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{A(L,E,_);return}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+_)}function mt(E,_){const L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){A(L,E,_);return}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+_)}function Y(E,_){const L=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){A(L,E,_);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+_)}function It(E,_){const L=n.get(E);if(E.version>0&&L.__version!==E.version){le(L,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+_)}const D={[mr]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},nt={[hn]:i.NEAREST,[kc]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},J={[Wc]:i.NEVER,[Fl]:i.ALWAYS,[Xc]:i.LESS,[Nl]:i.LEQUAL,[qc]:i.EQUAL,[Ul]:i.GEQUAL,[Yc]:i.GREATER,[Kc]:i.NOTEQUAL};function S(E,_){if(_.type===Hn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===_n||_.magFilter===Pa||_.magFilter===Bs||_.magFilter===yi||_.minFilter===_n||_.minFilter===Pa||_.minFilter===Bs||_.minFilter===yi)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,D[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,D[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,D[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,nt[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,nt[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,J[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===hn||_.minFilter!==Bs&&_.minFilter!==yi||_.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function d(E,_){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",G),V(_));const Tt=_.source;let dt=g.get(Tt);dt===void 0&&(dt={},g.set(Tt,dt));const H=W(_);if(H!==E.__cacheKey){dt[H]===void 0&&(dt[H]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,L=!0),dt[H].usedTimes++;const it=dt[E.__cacheKey];it!==void 0&&(dt[E.__cacheKey].usedTimes--,it.usedTimes===0&&Z(_)),E.__cacheKey=H,E.__webglTexture=dt[H].texture}return L}function Q(E,_,L){return Math.floor(Math.floor(E/L)/_)}function ht(E,_,L,Tt){const H=E.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,L,Tt,_.data);else{H.sort((R,at)=>R.start-at.start);let it=0;for(let R=1;R<H.length;R++){const at=H[it],st=H[R],bt=at.start+at.count,At=Q(st.start,_.width,4),Rt=Q(at.start,_.width,4);st.start<=bt+1&&At===Rt&&Q(st.start+st.count-1,_.width,4)===At?at.count=Math.max(at.count,st.start+st.count-at.start):(++it,H[it]=st)}H.length=it+1;const X=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),K=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let R=0,at=H.length;R<at;R++){const st=H[R],bt=Math.floor(st.start/4),At=Math.ceil(st.count/4),Rt=bt%_.width,Ht=Math.floor(bt/_.width),Zt=At,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Ht,Zt,wt,L,Tt,_.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function A(E,_,L){let Tt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Tt=i.TEXTURE_3D);const dt=d(E,_),H=_.source;e.bindTexture(Tt,E.__webglTexture,i.TEXTURE0+L);const it=n.get(H);if(H.version!==it.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const wt=Ue.getPrimaries(Ue.workingColorSpace),Vt=_.colorSpace===Si?null:Ue.getPrimaries(_.colorSpace),ce=_.colorSpace===Si||wt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let k=y(_.image,!1,s.maxTextureSize);k=pt(_,k);const K=a.convert(_.format,_.colorSpace),R=a.convert(_.type);let at=P(_.internalFormat,K,R,_.normalized,_.colorSpace,_.isVideoTexture);S(Tt,_);let st;const bt=_.mipmaps,At=_.isVideoTexture!==!0,Rt=it.__version===void 0||dt===!0,Ht=H.dataReady,Zt=b(_,k);if(_.isDepthTexture)at=M(_.format===bi,_.type),Rt&&(At?e.texStorage2D(i.TEXTURE_2D,1,at,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,at,k.width,k.height,0,K,R,null));else if(_.isDataTexture)if(bt.length>0){At&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,at,bt[0].width,bt[0].height);for(let wt=0,Vt=bt.length;wt<Vt;wt++)st=bt[wt],At?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,st.width,st.height,K,R,st.data):e.texImage2D(i.TEXTURE_2D,wt,at,st.width,st.height,0,K,R,st.data);_.generateMipmaps=!1}else At?(Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,at,k.width,k.height),Ht&&ht(_,k,K,R)):e.texImage2D(i.TEXTURE_2D,0,at,k.width,k.height,0,K,R,k.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){At&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,at,bt[0].width,bt[0].height,k.depth);for(let wt=0,Vt=bt.length;wt<Vt;wt++)if(st=bt[wt],_.format!==Vn)if(K!==null)if(At){if(Ht)if(_.layerUpdates.size>0){const ce=Ho(st.width,st.height,_.format,_.type);for(const ft of _.layerUpdates){const oe=st.data.subarray(ft*ce/st.data.BYTES_PER_ELEMENT,(ft+1)*ce/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,ft,st.width,st.height,1,K,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,st.width,st.height,k.depth,K,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,at,st.width,st.height,k.depth,0,st.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,st.width,st.height,k.depth,K,R,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,at,st.width,st.height,k.depth,0,K,R,st.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{At&&Rt&&e.texStorage2D(i.TEXTURE_2D,Zt,at,bt[0].width,bt[0].height);for(let wt=0,Vt=bt.length;wt<Vt;wt++)st=bt[wt],_.format!==Vn?K!==null?At?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,st.width,st.height,K,st.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,at,st.width,st.height,0,st.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,st.width,st.height,K,R,st.data):e.texImage2D(i.TEXTURE_2D,wt,at,st.width,st.height,0,K,R,st.data)}else if(_.isDataArrayTexture)if(At){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,at,k.width,k.height,k.depth),Ht)if(_.layerUpdates.size>0){const wt=Ho(k.width,k.height,_.format,_.type);for(const Vt of _.layerUpdates){const ce=k.data.subarray(Vt*wt/k.data.BYTES_PER_ELEMENT,(Vt+1)*wt/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,k.width,k.height,1,K,R,ce)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,K,R,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,k.width,k.height,k.depth,0,K,R,k.data);else if(_.isData3DTexture)At?(Rt&&e.texStorage3D(i.TEXTURE_3D,Zt,at,k.width,k.height,k.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,K,R,k.data)):e.texImage3D(i.TEXTURE_3D,0,at,k.width,k.height,k.depth,0,K,R,k.data);else if(_.isFramebufferTexture){if(Rt)if(At)e.texStorage2D(i.TEXTURE_2D,Zt,at,k.width,k.height);else{let wt=k.width,Vt=k.height;for(let ce=0;ce<Zt;ce++)e.texImage2D(i.TEXTURE_2D,ce,at,wt,Vt,0,K,R,null),wt>>=1,Vt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),k.parentNode!==wt){wt.appendChild(k),p.add(_),wt.onpaint=Vt=>{const ce=Vt.changedElements;for(const ft of p)ce.includes(ft.image)&&(ft.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{const ce=i.RGBA,ft=i.RGBA,oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,ft,oe,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(At&&Rt){const wt=lt(bt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,at,wt.width,wt.height)}for(let wt=0,Vt=bt.length;wt<Vt;wt++)st=bt[wt],At?Ht&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,K,R,st):e.texImage2D(i.TEXTURE_2D,wt,at,K,R,st);_.generateMipmaps=!1}else if(At){if(Rt){const wt=lt(k);e.texStorage2D(i.TEXTURE_2D,Zt,at,wt.width,wt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,R,k)}else e.texImage2D(i.TEXTURE_2D,0,at,K,R,k);U(_)&&_.mipmapsAutoUpdate===!0&&w(Tt),it.__version=H.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function le(E,_,L){if(_.image.length!==6)return;const Tt=d(E,_),dt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+L);const H=n.get(dt);if(dt.version!==H.__version||Tt===!0){e.activeTexture(i.TEXTURE0+L);const it=Ue.getPrimaries(Ue.workingColorSpace),X=_.colorSpace===Si?null:Ue.getPrimaries(_.colorSpace),k=_.colorSpace===Si||it===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const K=_.isCompressedTexture||_.image[0].isCompressedTexture,R=_.image[0]&&_.image[0].isDataTexture,at=[];for(let ft=0;ft<6;ft++)!K&&!R?at[ft]=y(_.image[ft],!0,s.maxCubemapSize):at[ft]=R?_.image[ft].image:_.image[ft],at[ft]=pt(_,at[ft]);const st=at[0],bt=a.convert(_.format,_.colorSpace),At=a.convert(_.type);let Rt=P(_.internalFormat,bt,At,_.normalized,_.colorSpace);const Ht=_.isVideoTexture!==!0,Zt=H.__version===void 0||Tt===!0,wt=dt.dataReady;let Vt=b(_,st);S(i.TEXTURE_CUBE_MAP,_);let ce;if(_.isDepthTexture){if(Rt=M(_.format===bi,_.type),Zt)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,st.width,st.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Rt,st.width,st.height,0,bt,At,null)}else if(K){Ht&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Rt,st.width,st.height);for(let ft=0;ft<6;ft++){ce=at[ft].mipmaps;for(let oe=0;oe<ce.length;oe++){const Ut=ce[oe];_.format!==Vn?bt!==null?Ht?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe,0,0,Ut.width,Ut.height,bt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe,Rt,Ut.width,Ut.height,0,Ut.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe,0,0,Ut.width,Ut.height,bt,At,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe,Rt,Ut.width,Ut.height,0,bt,At,Ut.data)}}}else{if(ce=_.mipmaps,Ht&&Zt){ce.length>0&&Vt++;const ft=lt(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Rt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(R){Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,at[ft].width,at[ft].height,bt,At,at[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Rt,at[ft].width,at[ft].height,0,bt,At,at[ft].data);for(let oe=0;oe<ce.length;oe++){const kt=ce[oe].image[ft].image;Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe+1,0,0,kt.width,kt.height,bt,At,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe+1,Rt,kt.width,kt.height,0,bt,At,kt.data)}}else{Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,bt,At,at[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Rt,bt,At,at[ft]);for(let oe=0;oe<ce.length;oe++){const Ut=ce[oe];Ht?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe+1,0,0,bt,At,Ut.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,oe+1,Rt,bt,At,Ut.image[ft])}}}U(_)&&_.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),H.__version=dt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function te(E,_,L,Tt,dt,H){const it=a.convert(L.format,L.colorSpace),X=a.convert(L.type),k=P(L.internalFormat,it,X,L.normalized,L.colorSpace),K=n.get(_),R=n.get(L);if(R.__renderTarget=_,!K.__hasExternalTextures){const at=Math.max(1,_.width>>H),st=Math.max(1,_.height>>H);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,H,k,at,st,_.depth,0,it,X,null):e.texImage2D(dt,H,k,at,st,0,it,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,dt,R.__webglTexture,0,Ot(_)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,dt,R.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(E,_,L){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const Tt=_.depthTexture,dt=Tt&&Tt.isDepthTexture?Tt.type:null,H=M(_.stencilBuffer,dt),it=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(_),H,_.width,_.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(_),H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,E)}else{const Tt=_.textures;for(let dt=0;dt<Tt.length;dt++){const H=Tt[dt],it=a.convert(H.format,H.colorSpace),X=a.convert(H.type),k=P(H.internalFormat,it,X,H.normalized,H.colorSpace);Et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(_),k,_.width,_.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(_),k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(E,_,L){const Tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const dt=n.get(_.depthTexture);dt.__renderTarget=_;const H=Tt?_.depthTexture.image[0]:_.depthTexture.image;(!dt.__webglTexture||H.width!==_.width||H.height!==_.height)&&(H.width=_.width,H.height=_.height,_.depthTexture.needsUpdate=!0),Tt?It(_.depthTexture,0):tt(_.depthTexture,0);const it=dt.__webglTexture,X=Ot(_),k=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,K=_.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ei)Et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,k,it,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,K,k,it,0);else if(_.depthTexture.format===bi)Et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,k,it,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,K,k,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(E){const _=n.get(E),L=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const Tt=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Tt){const dt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Tt.removeEventListener("dispose",dt)};Tt.addEventListener("dispose",dt),_.__depthDisposeCallback=dt}_.__boundDepthTexture=Tt}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(L)for(let Tt=0;Tt<6;Tt++)Qt(_.__webglFramebuffer[Tt],E,Tt);else E.texture.mipmaps.length>0?Qt(_.__webglFramebuffer[0],E,0):Qt(_.__webglFramebuffer,E,0);else if(L){_.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Tt]),_.__webglDepthbuffer[Tt]===void 0)_.__webglDepthbuffer[Tt]=i.createRenderbuffer(),ae(_.__webglDepthbuffer[Tt],E,!1);else{const dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,H)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ae(_.__webglDepthbuffer,E,!1);else{const dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,H)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(E,_,L){const Tt=n.get(E);_!==void 0&&te(Tt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&de(E)}function $t(E){const _=E.texture,L=n.get(E),Tt=n.get(_);E.addEventListener("dispose",q),V(E);const dt=E.textures,H=E.isWebGLCubeRenderTarget===!0,it=dt.length>1;if(it||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=_.version,r.memory.textures++),H){L.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps.length>0){L.__webglFramebuffer[X]=[];for(let k=0;k<_.mipmaps.length;k++)L.__webglFramebuffer[X][k]=i.createFramebuffer()}else L.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps.length>0){L.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)L.__webglFramebuffer[X]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(it)for(let X=0,k=dt.length;X<k;X++){const K=n.get(dt[X]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&Et(E)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let X=0;X<dt.length;X++){const k=dt[X];L.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[X]);const K=a.convert(k.format,k.colorSpace),R=a.convert(k.type),at=P(k.internalFormat,K,R,k.normalized,k.colorSpace,E.isXRRenderTarget===!0),st=Ot(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,L.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(L.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),S(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps.length>0)for(let k=0;k<_.mipmaps.length;k++)te(L.__webglFramebuffer[X][k],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,k);else te(L.__webglFramebuffer[X],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);U(_)?w(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(it){for(let X=0,k=dt.length;X<k;X++){const K=dt[X],R=n.get(K);let at=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,R.__webglTexture),S(at,K),te(L.__webglFramebuffer,E,K,i.COLOR_ATTACHMENT0+X,at,0),U(K)&&w(at)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,Tt.__webglTexture),S(X,_),_.mipmaps.length>0)for(let k=0;k<_.mipmaps.length;k++)te(L.__webglFramebuffer[k],E,_,i.COLOR_ATTACHMENT0,X,k);else te(L.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,X,0);U(_)?w(X):_.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&de(E)}function B(E){const _=E.textures;for(let L=0,Tt=_.length;L<Tt;L++){const dt=_[L];if(U(dt)&&dt.mipmapsAutoUpdate===!0){const H=C(E),it=n.get(dt).__webglTexture;e.bindTexture(H,it),w(H),e.unbindTexture()}}}const pe=[];function jt(E){if(E.samples>0){if(Et(E)===!1){const _=E.textures,L=E.width,Tt=E.height;let dt=i.COLOR_BUFFER_BIT;const H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(E),X=_.length>1;if(X)for(let K=0;K<_.length;K++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let K=0;K<_.length;K++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[K]);const R=n.get(_[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,L,Tt,0,0,L,Tt,dt,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+K),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&pe.push(H),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let K=0;K<_.length;K++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,it.__webglColorRenderbuffer[K]);const R=n.get(_[K]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ot(E){return Math.min(s.maxSamples,E.samples)}function Et(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function me(E){const _=r.render.frame;f.get(E)!==_&&(f.set(E,_),E.update())}function pt(E,_){const L=E.colorSpace,Tt=E.format,dt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==Ma&&L!==Si&&(Ue.getTransfer(L)===He?(Tt!==Vn||dt!==yn)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",L)),_}function lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=_t,this.getTextureUnits=vt,this.setTextureUnits=Lt,this.setTexture2D=tt,this.setTexture2DArray=mt,this.setTexture3D=Y,this.setTextureCube=It,this.rebindTextures=ne,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Et,this.dispose=O}function Ep(i,t){function e(n,s=Si){let a;const r=Ue.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===jr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Ll)return i.RGB;if(n===Vn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===fa||n===ua||n===da||n===pa)if(r===He)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_r||n===Mr||n===xr||n===vr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===_r)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sr||n===yr||n===br||n===Er||n===Tr||n===ga||n===Ar)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Sr||n===yr)return r===He?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===br)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Er)return a.COMPRESSED_R11_EAC;if(n===Tr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return a.COMPRESSED_RG11_EAC;if(n===Ar)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wr||n===Rr||n===Pr||n===Cr||n===Ir||n===Lr||n===Dr||n===Nr||n===Ur||n===Fr||n===Or||n===zr||n===Br||n===kr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===wr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ir)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ur)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Or)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Br)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kr)return r===He?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gr||n===Hr||n===Vr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Gr)return r===He?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wr||n===Xr||n===_a||n===qr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Wr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Xr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Tp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ap=`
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

}`;class wp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ql(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gi({vertexShader:Tp,fragmentShader:Ap,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rp extends Hi{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,g=null,x=null;const T=typeof XRWebGLBinding<"u",m=new wp,h={},y=e.getContextAttributes();let U=null,w=null;const C=[],P=[],M=new Fe;let b=null,V=null;const N=new Nn;N.viewport=new je;const G=new Nn;G.viewport=new je;const q=[N,G],j=new Bh;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=C[W];return tt===void 0&&(tt=new za,C[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=C[W];return tt===void 0&&(tt=new za,C[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=C[W];return tt===void 0&&(tt=new za,C[W]=tt),tt.getHandSpace()};function $(W){const tt=P.indexOf(W.inputSource);if(tt===-1)return;const mt=C[tt];mt!==void 0&&(mt.update(W.inputSource,W.frame,c||r),mt.dispatchEvent({type:W.type,data:W.inputSource}))}function Z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ut);for(let W=0;W<C.length;W++){const tt=P[W];tt!==null&&(P[W]=null,C[W].disconnect(tt))}I=null,O=null,m.reset();for(const W in h)delete h[W];if(t.setRenderTarget(U),g=null,u=null,p=null,s=null,w=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),V!==null){const W=V.camera;W.fov=V.fov,W.zoom=V.zoom,W.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ut),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Y=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=y.stencil?bi:Ei,Y=y.stencil?hs:Yn);const D={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(D),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Xn(u.textureWidth,u.textureHeight,{format:Vn,type:yn,depthTexture:new fs(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Xn(g.framebufferWidth,g.framebufferHeight,{format:Vn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ut(W){for(let tt=0;tt<W.removed.length;tt++){const mt=W.removed[tt],Y=P.indexOf(mt);Y>=0&&(P[Y]=null,C[Y].disconnect(mt))}for(let tt=0;tt<W.added.length;tt++){const mt=W.added[tt];let Y=P.indexOf(mt);if(Y===-1){for(let D=0;D<C.length;D++)if(D>=P.length){P.push(mt),Y=D;break}else if(P[D]===null){P[D]=mt,Y=D;break}if(Y===-1)break}const It=C[Y];It&&It.connect(mt)}}function et(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,mt=W.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),j.near=G.near=N.near=tt,j.far=G.far=N.far=mt,(I!==j.near||O!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),I=j.near,O=j.far),j.layers.mask=W.layers.mask|6,N.layers.mask=j.layers.mask&-5,G.layers.mask=j.layers.mask&-3;const Y=W.parent,It=j.cameras;et(j,Y);for(let D=0;D<It.length;D++)et(It[D],Y);j.projectionMatrix.copy(N.projectionMatrix),j.projectionMatrixInverse.copy(N.projectionMatrixInverse),V===null&&W.isPerspectiveCamera&&(V={camera:W,fov:W.fov,zoom:W.zoom}),_t(W,j,Y)};function _t(W,tt,mt){mt===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Kr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(W){return h[W]};let vt=null;function Lt(W,tt){if(f=tt.getViewerPose(c||r),x=tt,f!==null){const mt=f.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let Y=!1;mt.length!==j.cameras.length&&(j.cameras.length=0,Y=!0);for(let J=0;J<mt.length;J++){const S=mt[J];let d=null;if(g!==null)d=g.getViewport(S);else{const ht=p.getViewSubImage(u,S);d=ht.viewport,J===0&&(t.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(w))}let Q=q[J];Q===void 0&&(Q=new Nn,Q.layers.enable(J),Q.viewport=new je,q[J]=Q),Q.matrix.fromArray(S.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(S.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(d.x,d.y,d.width,d.height),J===0&&(j.matrix.copy(Q.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Y===!0&&j.cameras.push(Q)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();const J=p.getDepthInformation(mt[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(It&&It.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let J=0;J<mt.length;J++){const S=mt[J].camera;if(S){let d=h[S];d||(d=new ql,h[S]=d);const Q=p.getCameraImage(S);d.sourceTexture=Q}}}}for(let mt=0;mt<C.length;mt++){const Y=P[mt],It=C[mt];Y!==null&&It!==void 0&&It.update(Y,tt,c||r)}vt&&vt(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}const gt=new Ql;gt.setAnimationLoop(Lt),this.setAnimationLoop=function(W){vt=W},this.dispose=function(){}}}const Pp=new Je,lc=new we;lc.set(-1,0,0,0,1,0,0,0,1);function Cp(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Yl(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,U,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(m,h):h.isMeshLambertMaterial?(a(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(m,h),p(m,h)):h.isMeshPhongMaterial?(a(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(m,h),u(m,h),h.isMeshPhysicalMaterial&&g(m,h,w)):h.isMeshMatcapMaterial?(a(m,h),x(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),T(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,U):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Mn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Mn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const y=t.get(h),U=y.envMap,w=y.envMapRotation;U&&(m.envMap.value=U,m.envMapRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(w)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lc),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,U){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=U*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function p(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function g(m,h,y){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function T(m,h){const y=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ip(i,t,e,n){let s={},a={};function r(y,U){const w=U.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,U){let w=s[y.id];w===void 0&&(x(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",m));const C=U.program;n.updateUBOMapping(y,C);const P=t.render.frame;a[y.id]!==P&&(c(y),a[y.id]=P)}function l(y){const U=i.createBuffer(),w=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function c(y){const U=s[y.id],w=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let P=0,M=w.length;P<M;P++){const b=w[P];if(Array.isArray(b))for(let V=0,N=b.length;V<N;V++)f(b[V],P,V,C);else f(b,P,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,U,w,C){if(u(y,U,w,C)===!0){const P=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let V=0;V<M.length;V++){const N=M[V],G=T(N,!0);p(N,y.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,y.__data)}}function p(y,U,w){typeof y=="number"||typeof y=="boolean"?U[w]=y:y.isMatrix3?(U[w]=y.elements[0],U[w+1]=y.elements[1],U[w+2]=y.elements[2],U[w+3]=0,U[w+4]=y.elements[3],U[w+5]=y.elements[4],U[w+6]=y.elements[5],U[w+7]=0,U[w+8]=y.elements[6],U[w+9]=y.elements[7],U[w+10]=y.elements[8],U[w+11]=0):ArrayBuffer.isView(y)?U.set(y.subarray(0,U.length-w),w):y.toArray(U,w)}function u(y,U,w,C){const P=y.value,M=U+"_"+w;if(Array.isArray(P)){C[M]===void 0&&(C[M]=[]);const b=C[M];let V=!1;for(let N=0;N<P.length;N++)g(P[N],b,N)===!0&&(V=!0);return V}return g(P,C,M)}function g(y,U,w){if(U[w]===void 0)return typeof y=="number"||typeof y=="boolean"?U[w]=y:ArrayBuffer.isView(y)?U[w]=y.slice():U[w]=y.clone(),!0;{const C=U[w];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return U[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function x(y){const U=y.uniforms;let w=0;const C=16;for(let M=0,b=U.length;M<b;M++){const V=Array.isArray(U[M])?U[M]:[U[M]];for(let N=0,G=V.length;N<G;N++){const q=V[N],j=Array.isArray(q.value)?q.value:[q.value],I=Array.isArray(U[M])||Array.isArray(q.value);let O=w;for(let Z=0,ut=j.length;Z<ut;Z++){const et=j[Z],_t=T(et,I),vt=w%C,Lt=vt%_t.boundary,gt=vt+Lt;w+=Lt,gt!==0&&C-gt<_t.storage&&(w+=C-gt),Z===0&&(O=w),w+=_t.storage}const $=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new $((w-O)/Float32Array.BYTES_PER_ELEMENT),q.__offset=O}}const P=w%C;return P>0&&(w+=C-P),y.__size=w,y.__cache={},this}function T(y,U){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",y),U===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){const U=y.target;U.removeEventListener("dispose",m),i.deleteBuffer(s[U.id]),delete s[U.id],delete a[U.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:h}}const Lp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function Dp(){return Bn===null&&(Bn=new Ah(Lp,16,16,ki,Kn),Bn.name="DFG_LUT",Bn.minFilter=_n,Bn.magFilter=_n,Bn.wrapS=oi,Bn.wrapT=oi,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class Np{constructor(t={}){const{canvas:e=Jc(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=yn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=r;const T=g,m=new Set([io,no,eo]),h=new Set([yn,Yn,Rs,hs,jr,to]),y=new Uint32Array(4),U=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let C=null,P=null;const M=[],b=[];let V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let G=!1,q=null,j=null,I=null,O=null;this._outputColorSpace=Sn;let $=0,Z=0,ut=null,et=-1,_t=null;const vt=new je,Lt=new je;let gt=null;const W=new Le(0);let tt=0,mt=e.width,Y=e.height,It=1,D=null,nt=null;const J=new je(0,0,mt,Y),S=new je(0,0,mt,Y);let d=!1;const Q=new Cs,ht=new oo;let A=!1,le=!1;const te=new Je,ae=new xt,Qt=new je,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function $t(){return ut===null?It:1}let B=n;function pe(v,z){return e.getContext(v,z)}let jt,Ot,Et,me,pt,lt,E,_,L,Tt,dt,H,it,X,k,K,R,at,st,bt,At,Rt,Ht;try{const v={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jr}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){const z="webgl2";if(B=pe(z,v),B===null)throw pe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(v){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),ke("WebGLRenderer: "+v.message),v}function Zt(){jt=new Od(B),jt.init(),At=new Ep(B,jt),Ot=new Ad(B,jt,t,At),Et=new yp(B,jt),Ot.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),j=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),me=new kd(B),pt=new lp,lt=new bp(B,jt,Et,pt,Ot,At,me),E=new Fd(N),_=new Gh(B),Rt=new Ed(B,_),L=new zd(B,_,me,Rt),Tt=new Hd(B,L,_,Rt,me),at=new Gd(B,Ot,lt),k=new wd(pt),dt=new op(N,E,jt,Ot,Rt,k),H=new Cp(N,pt),it=new hp,X=new gp(jt),R=new bd(N,E,Et,Tt,x,l),K=new Sp(N,Tt,Ot),Ht=new Ip(B,me,Ot,Et),st=new Td(B,jt,me),bt=new Bd(B,jt,me),me.programs=dt.programs,N.capabilities=Ot,N.extensions=jt,N.properties=pt,N.renderLists=it,N.shadowMap=K,N.state=Et,N.info=me}T!==yn&&(V=new Wd(T,e.width,e.height,o,s,a));const wt=new Rp(N,B);this.xr=wt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const v=jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(v){v!==void 0&&(It=v,this.setSize(mt,Y,!1))},this.getSize=function(v){return v.set(mt,Y)},this.setSize=function(v,z,ct=!0){if(wt.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=v,Y=z,e.width=Math.floor(v*It),e.height=Math.floor(z*It),ct===!0&&(e.style.width=v+"px",e.style.height=z+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,v,z)},this.getDrawingBufferSize=function(v){return v.set(mt*It,Y*It).floor()},this.setDrawingBufferSize=function(v,z,ct){mt=v,Y=z,It=ct,e.width=Math.floor(v*ct),e.height=Math.floor(z*ct),this.setViewport(0,0,v,z)},this.setEffects=function(v){if(T===yn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let z=0;z<v.length;z++)if(v[z].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(vt)},this.getViewport=function(v){return v.copy(J)},this.setViewport=function(v,z,ct,rt){v.isVector4?J.set(v.x,v.y,v.z,v.w):J.set(v,z,ct,rt),Et.viewport(vt.copy(J).multiplyScalar($t()).round())},this.getScissor=function(v){return v.copy(S)},this.setScissor=function(v,z,ct,rt){v.isVector4?S.set(v.x,v.y,v.z,v.w):S.set(v,z,ct,rt),Et.scissor(Lt.copy(S).multiplyScalar($t()).round())},this.getScissorTest=function(){return d},this.setScissorTest=function(v){Et.setScissorTest(d=v)},this.setOpaqueSort=function(v){D=v},this.setTransparentSort=function(v){nt=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,z=!0,ct=!0){let rt=0;if(v){let F=!1;if(ut!==null){const Ft=ut.texture.format;F=m.has(Ft)}if(F){const Ft=ut.texture.type,Pt=h.has(Ft),St=R.getClearColor(),Dt=R.getClearAlpha(),zt=St.r,ue=St.g,qt=St.b;Pt?(y[0]=zt,y[1]=ue,y[2]=qt,y[3]=Dt,B.clearBufferuiv(B.COLOR,0,y)):(U[0]=zt,U[1]=ue,U[2]=qt,U[3]=Dt,B.clearBufferiv(B.COLOR,0,U))}else rt|=B.COLOR_BUFFER_BIT}z&&(rt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&B.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),q=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),R.dispose(),it.dispose(),X.dispose(),lt.dispose(),pt.dispose(),E.dispose(),Tt.dispose(),L.dispose(),Rt.dispose(),Ht.dispose(),dt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Ee),wt.removeEventListener("sessionend",se),he.stop()};function Vt(v){v.preventDefault(),vo("WebGLRenderer: Context Lost."),G=!0}function ce(){vo("WebGLRenderer: Context Restored."),G=!1;const v=me.autoReset,z=K.enabled,ct=K.autoUpdate,rt=K.needsUpdate,F=K.type;Zt(),me.autoReset=v,K.enabled=z,K.autoUpdate=ct,K.needsUpdate=rt,K.type=F}function ft(v){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function oe(v){const z=v.target;z.removeEventListener("dispose",oe),Ut(z)}function Ut(v){kt(v),pt.remove(v)}function kt(v){const z=pt.get(v).programs;z!==void 0&&(z.forEach(function(ct){dt.releaseProgram(ct)}),v.isShaderMaterial&&dt.releaseShaderCache(v))}this.renderBufferDirect=function(v,z,ct,rt,F,Ft){z===null&&(z=de);const Pt=F.isMesh&&F.matrixWorld.determinantAffine()<0,St=Pe(v,z,ct,rt,F);Et.setMaterial(rt,Pt);let Dt=ct.index,zt=1;if(rt.wireframe===!0){if(Dt=L.getWireframeAttribute(ct),Dt===void 0)return;zt=2}const ue=ct.drawRange,qt=ct.attributes.position;let Xt=ue.start*zt,_e=(ue.start+ue.count)*zt;Ft!==null&&(Xt=Math.max(Xt,Ft.start*zt),_e=Math.min(_e,(Ft.start+Ft.count)*zt)),Dt!==null?(Xt=Math.max(Xt,0),_e=Math.min(_e,Dt.count)):qt!=null&&(Xt=Math.max(Xt,0),_e=Math.min(_e,qt.count));const Oe=_e-Xt;if(Oe<0||Oe===1/0)return;Rt.setup(F,rt,St,ct,Dt);let Ge,Ce=st;if(Dt!==null&&(Ge=_.get(Dt),Ce=bt,Ce.setIndex(Ge)),F.isMesh)rt.wireframe===!0?(Et.setLineWidth(rt.wireframeLinewidth*$t()),Ce.setMode(B.LINES)):Ce.setMode(B.TRIANGLES);else if(F.isLine){let Qe=rt.linewidth;Qe===void 0&&(Qe=1),Et.setLineWidth(Qe*$t()),F.isLineSegments?Ce.setMode(B.LINES):F.isLineLoop?Ce.setMode(B.LINE_LOOP):Ce.setMode(B.LINE_STRIP)}else F.isPoints?Ce.setMode(B.POINTS):F.isSprite&&Ce.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Qe=F._multiDrawStarts,fe=F._multiDrawCounts,rn=F._multiDrawCount,ze=Dt?_.get(Dt).bytesPerElement:1,Ai=pt.get(rt).currentProgram.getUniforms();for(let fn=0;fn<rn;fn++)Ai.setValue(B,"_gl_DrawID",fn),Ce.render(Qe[fn]/ze,fe[fn])}else if(F.isInstancedMesh)Ce.renderInstances(Xt,Oe,F.count);else if(ct.isInstancedBufferGeometry){const Qe=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,fe=Math.min(ct.instanceCount,Qe);Ce.renderInstances(Xt,Oe,fe)}else Ce.render(Xt,Oe)};function Bt(v,z,ct,rt){q!==null&&v.isNodeMaterial&&q.setObject(rt,v),A===!0&&k.setState(v,ct,!1),v.transparent===!0&&v.side===An&&v.forceSinglePass===!1?(v.side=Mn,v.needsUpdate=!0,Wt(v,z,rt),v.side=Bi,v.needsUpdate=!0,Wt(v,z,rt),v.side=An):Wt(v,z,rt)}this.compile=function(v,z,ct=null){ct===null&&(ct=v),q!==null&&q.renderStart(v,z,ct),P=X.get(ct),P.init(z),b.push(P),ct.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(P.pushLight(F),F.castShadow&&P.pushShadow(F))}),v!==ct&&v.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(P.pushLight(F),F.castShadow&&P.pushShadow(F))}),P.setupLights(),q!==null&&q.updateLights(P.state.lightsArray),le=this.localClippingEnabled,A=k.init(this.clippingPlanes,le),A===!0&&k.setGlobalState(this.clippingPlanes,z),q!==null&&K.render(P.state.shadowsArray,ct,z);const rt=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const Ft=F.material;if(Ft)if(Array.isArray(Ft))for(let Pt=0;Pt<Ft.length;Pt++){const St=Ft[Pt];Bt(St,ct,z,F),rt.add(St)}else Bt(Ft,ct,z,F),rt.add(Ft)}),P=b.pop(),q!==null&&q.renderEnd(),rt},this.compileAsync=function(v,z,ct=null){const rt=this.compile(v,z,ct);return new Promise(F=>{function Ft(){if(rt.forEach(function(Pt){const Dt=pt.get(Pt).currentProgram;(Dt===void 0||Dt.isReady())&&rt.delete(Pt)}),rt.size===0){F(v);return}setTimeout(Ft,10)}jt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ee=null;function Yt(v){ee&&ee(v)}function Ee(){he.stop()}function se(){he.start()}const he=new Ql;he.setAnimationLoop(Yt),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(v){ee=v,wt.setAnimationLoop(v),v===null?he.stop():he.start()},wt.addEventListener("sessionstart",Ee),wt.addEventListener("sessionend",se),this.render=function(v,z){if(z!==void 0&&z.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;q!==null&&q.renderStart(v,z);const ct=wt.enabled===!0&&wt.isPresenting===!0,rt=V!==null&&(ut===null||ct)&&V.begin(N,ut);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(z),z=wt.getCamera()),v.isScene===!0&&v.onBeforeRender(N,v,z,ut),P=X.get(v,b.length),P.init(z),P.state.textureUnits=lt.getTextureUnits(),b.push(P),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ht.setFromArrayCamera(z):Q.setFromProjectionMatrix(te,Fn,z.reversedDepth),le=this.localClippingEnabled,A=k.init(this.clippingPlanes,le),C=it.get(v,M.length),C.init(),M.push(C),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){const Pt=N.xr.getDepthSensingMesh();Pt!==null&&Me(Pt,z,-1/0,N.sortObjects)}Me(v,z,0,N.sortObjects),C.finish(),q!==null&&q.updateLights(P.state.lightsArray),N.sortObjects===!0&&C.sort(D,nt),ne=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ne&&R.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),A===!0&&k.beginShadows();const F=P.state.shadowsArray;if(K.render(F,v,z),A===!0&&k.endShadows(),(rt&&V.hasRenderPass())===!1){const Pt=C.opaque,St=C.transmissive;if(P.setupLights(),z.isArrayCamera){const Dt=z.cameras;if(St.length>0)for(let zt=0,ue=Dt.length;zt<ue;zt++){const qt=Dt[zt];Jt(Pt,St,v,qt)}ne&&R.render(v);for(let zt=0,ue=Dt.length;zt<ue;zt++){const qt=Dt[zt];Gt(C,v,qt,qt.viewport)}}else St.length>0&&Jt(Pt,St,v,z),ne&&R.render(v),Gt(C,v,z)}ut!==null&&Z===0&&(lt.updateMultisampleRenderTarget(ut),lt.updateRenderTargetMipmap(ut)),rt&&V.end(N),v.isScene===!0&&v.onAfterRender(N,v,z),Rt.resetDefaultState(),et=-1,_t=null,b.pop(),b.length>0?(P=b[b.length-1],lt.setTextureUnits(P.state.textureUnits),A===!0&&k.setGlobalState(N.clippingPlanes,P.state.camera)):P=null,M.pop(),M.length>0?C=M[M.length-1]:C=null,q!==null&&q.renderEnd()};function Me(v,z,ct,rt){if(v.visible===!1)return;if(v.layers.test(z.layers)){if(v.isGroup)ct=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(z);else if(v.isLight)P.pushLight(v),v.castShadow&&P.pushShadow(v);else if(v.isSprite){const Pt=z.isArrayCamera?ht:Q;if(!v.frustumCulled||v.intersectsFrustum(Pt)){rt&&Qt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(te);const St=Tt.update(v),Dt=v.material;Dt.visible&&C.push(v,St,Dt,ct,Qt.z,null,z)}}else if(v.isMesh||v.isLine||v.isPoints){const Pt=z.isArrayCamera?ht:Q;if(!v.frustumCulled||v.intersectsFrustum(Pt)){const St=Tt.update(v),Dt=v.material;if(rt&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Qt.copy(v.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Qt.copy(St.boundingSphere.center)),Qt.applyMatrix4(v.matrixWorld).applyMatrix4(te)),Array.isArray(Dt)){const zt=St.groups;for(let ue=0,qt=zt.length;ue<qt;ue++){const Xt=zt[ue],_e=Dt[Xt.materialIndex];_e&&_e.visible&&C.push(v,St,_e,ct,Qt.z,Xt,z)}}else Dt.visible&&C.push(v,St,Dt,ct,Qt.z,null,z)}}}const Ft=v.children;for(let Pt=0,St=Ft.length;Pt<St;Pt++)Me(Ft[Pt],z,ct,rt)}function Gt(v,z,ct,rt){const{opaque:F,transmissive:Ft,transparent:Pt}=v;P.setupLightsView(ct),A===!0&&k.setGlobalState(N.clippingPlanes,ct),rt&&Et.viewport(vt.copy(rt)),F.length>0&&Kt(F,z,ct),Ft.length>0&&Kt(Ft,z,ct),Pt.length>0&&Kt(Pt,z,ct),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Jt(v,z,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[rt.id]===void 0){const Xt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[rt.id]=new Xn(1,1,{generateMipmaps:!0,type:Xt?Kn:yn,minFilter:yi,samples:Math.max(4,Ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}const Ft=P.state.transmissionRenderTarget[rt.id],Pt=rt.viewport||vt;Ft.setSize(Pt.z*N.transmissionResolutionScale,Pt.w*N.transmissionResolutionScale);const St=N.getRenderTarget(),Dt=N.getActiveCubeFace(),zt=N.getActiveMipmapLevel();N.setRenderTarget(Ft),N.getClearColor(W),tt=N.getClearAlpha(),tt<1&&N.setClearColor(16777215,.5),N.clear(),ne&&R.render(ct);const ue=N.toneMapping;N.toneMapping=Wn;const qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),P.setupLightsView(rt),A===!0&&k.setGlobalState(N.clippingPlanes,rt),Kt(v,ct,rt),lt.updateMultisampleRenderTarget(Ft),lt.updateRenderTargetMipmap(Ft),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let _e=0,Oe=z.length;_e<Oe;_e++){const Ge=z[_e],{object:Ce,geometry:Qe,material:fe,group:rn}=Ge;if(fe.side===An&&Ce.layers.test(rt.layers)){const ze=fe.side;fe.side=Mn,fe.needsUpdate=!0,ie(Ce,ct,rt,Qe,fe,rn),fe.side=ze,fe.needsUpdate=!0,Xt=!0}}Xt===!0&&(lt.updateMultisampleRenderTarget(Ft),lt.updateRenderTargetMipmap(Ft))}N.setRenderTarget(St,Dt,zt),N.setClearColor(W,tt),qt!==void 0&&(rt.viewport=qt),N.toneMapping=ue}function Kt(v,z,ct){const rt=z.isScene===!0?z.overrideMaterial:null;for(let F=0,Ft=v.length;F<Ft;F++){const Pt=v[F],{object:St,geometry:Dt,group:zt}=Pt;let ue=Pt.material;ue.allowOverride===!0&&rt!==null&&(ue=rt),St.layers.test(ct.layers)&&ie(St,z,ct,Dt,ue,zt)}}function ie(v,z,ct,rt,F,Ft){q!==null&&F.isNodeMaterial&&q.setObject(v,F),v.onBeforeRender(N,z,ct,rt,F,Ft),v.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(N,z,ct,rt,v,Ft),F.transparent===!0&&F.side===An&&F.forceSinglePass===!1?(F.side=Mn,F.needsUpdate=!0,N.renderBufferDirect(ct,z,rt,F,v,Ft),F.side=Bi,F.needsUpdate=!0,N.renderBufferDirect(ct,z,rt,F,v,Ft),F.side=An):N.renderBufferDirect(ct,z,rt,F,v,Ft),v.onAfterRender(N,z,ct,rt,F,Ft)}function Te(v){let z=0;for(const ct of v)ct.texture!==null&&z++;return z}function Wt(v,z,ct){z.isScene!==!0&&(z=de);const rt=pt.get(v),F=P.state.lights,Ft=P.state.shadowsArray,Pt=F.state.version,St=dt.getParameters(v,F.state,Ft,z,ct,P.state.lightProbeGridArray),Dt=dt.getProgramCacheKey(St);let zt=rt.programs;rt.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?z.environment:null,rt.fog=z.fog;const ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;rt.envMap=E.get(v.envMap||rt.environment,ue),rt.envMapRotation=rt.environment!==null&&v.envMap===null?z.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",oe),zt=new Map,rt.programs=zt,rt.programVariants=new Map);let qt=zt.get(Dt);if(qt!==void 0){if(rt.currentProgram===qt&&rt.lightsStateVersion===Pt)return Se(v,St),qt}else St.uniforms=dt.getUniforms(v),q!==null&&v.isNodeMaterial&&q.build(v,ct,St),v.onBeforeCompile(St,N),qt=dt.acquireProgram(St,Dt),zt.set(Dt,qt),rt.uniforms=St.uniforms;const Xt=rt.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Xt.clippingPlanes=k.uniform),Se(v,St),rt.needsLights=We(v),rt.lightsStateVersion=Pt,rt.needsLights&&(Xt.ambientLightColor.value=F.state.ambient,Xt.lightProbe.value=F.state.probe,Xt.sunLights.value=F.state.sun,Xt.sunLightShadows.value=F.state.sunShadow,Xt.directionalLights.value=F.state.directional,Xt.directionalLightShadows.value=F.state.directionalShadow,Xt.spotLights.value=F.state.spot,Xt.spotLightShadows.value=F.state.spotShadow,Xt.rectAreaLights.value=F.state.rectArea,Xt.ltc_1.value=F.state.rectAreaLTC1,Xt.ltc_2.value=F.state.rectAreaLTC2,Xt.pointLights.value=F.state.point,Xt.pointLightShadows.value=F.state.pointShadow,Xt.hemisphereLights.value=F.state.hemi,Xt.sunShadowMatrix.value=F.state.sunShadowMatrix,Xt.sunShadowCascade.value=F.state.sunShadowCascade,Xt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Xt.spotLightMatrix.value=F.state.spotLightMatrix,Xt.spotLightMap.value=F.state.spotLightMap,Xt.pointShadowMatrix.value=F.state.pointShadowMatrix),rt.numLightProbeGrids=Te(P.state.lightProbeGridArray),rt.currentProgram=qt,rt.uniformsList=null,qt}function ve(v,z,ct,rt,F){const Ft=pt.get(v),Pt=Ft.currentProgram.id+","+rt+","+F;let St=Ft.programVariants.get(Pt);return St===void 0?(St=Wt(v,z,ct),Ft.programVariants.set(Pt,St)):(Ft.currentProgram=St,Ft.uniformsList=null,Ft.outputColorSpace=rt,Ft.toneMapping=F),St}function Re(v){if(v.uniformsList===null){const z=v.currentProgram.getUniforms();v.uniformsList=ma.seqWithValue(z.seq,v.uniforms)}return v.uniformsList}function Se(v,z){const ct=pt.get(v);ct.outputColorSpace=z.outputColorSpace,ct.batching=z.batching,ct.batchingColor=z.batchingColor,ct.instancing=z.instancing,ct.instancingColor=z.instancingColor,ct.instancingMorph=z.instancingMorph,ct.skinning=z.skinning,ct.morphTargets=z.morphTargets,ct.morphNormals=z.morphNormals,ct.morphColors=z.morphColors,ct.morphTargetsCount=z.morphTargetsCount,ct.numClippingPlanes=z.numClippingPlanes,ct.numIntersection=z.numClipIntersection,ct.vertexAlphas=z.vertexAlphas,ct.vertexTangents=z.vertexTangents,ct.toneMapping=z.toneMapping}function Pe(v,z,ct,rt,F){z.isScene!==!0&&(z=de),lt.resetTextureUnits();const Ft=z.fog,Pt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?z.environment:null,St=ut===null?N.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ue.workingColorSpace,Dt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,zt=E.get(rt.envMap||Pt,Dt),ue=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,qt=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Xt=!!ct.morphAttributes.position,_e=!!ct.morphAttributes.normal,Oe=!!ct.morphAttributes.color;let Ge=Wn;rt.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ge=N.toneMapping);const Ce=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Qe=Ce!==void 0?Ce.length:0,fe=pt.get(rt),rn=P.state.lights;if(A===!0&&(le===!0||v!==_t)){const $e=v===_t&&rt.id===et;k.setState(rt,v,$e)}let ze=!1,Ai=!1;rt.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==rn.state.version||F.isBatchedMesh&&fe.batching===!1||!F.isBatchedMesh&&fe.batching===!0||F.isBatchedMesh&&fe.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&fe.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&fe.instancing===!1||!F.isInstancedMesh&&fe.instancing===!0||F.isSkinnedMesh&&fe.skinning===!1||!F.isSkinnedMesh&&fe.skinning===!0||F.isInstancedMesh&&fe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&fe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&fe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&fe.instancingMorph===!1&&F.morphTexture!==null||fe.envMap!==zt||rt.fog===!0&&fe.fog!==Ft||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==k.numPlanes||fe.numIntersection!==k.numIntersection)||fe.vertexAlphas!==ue||fe.vertexTangents!==qt||fe.morphTargets!==Xt||fe.morphNormals!==_e||fe.morphColors!==Oe||fe.morphTargetsCount!==Qe||fe.numLightProbeGrids!==Te(P.state.lightProbeGridArray)?ze=!0:(fe.outputColorSpace!==St||fe.toneMapping!==Ge)&&(Ai=!0):(ze=!0,fe.__version=rt.version);let fn=fe.currentProgram;(ze===!0||Ai===!0)&&(fn=Ai===!0?ve(rt,z,F,St,Ge):Wt(rt,z,F),q&&rt.isNodeMaterial&&q.onUpdateProgram(rt,fn,fe));let zs=!1,hi=!1,wi=!1;const Be=fn.getUniforms(),cn=fe.uniforms;if(Et.useProgram(fn.program)&&(zs=!0,hi=!0,wi=!0),rt.id!==et&&(et=rt.id,hi=!0),zs||_t!==v){Et.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Be.setValue(B,"projectionMatrix",v.projectionMatrix),Be.setValue(B,"viewMatrix",v.matrixWorldInverse);const on=Be.map.cameraPosition;on!==void 0&&on.setValue(B,ae.setFromMatrixPosition(v.matrixWorld)),Ot.logarithmicDepthBuffer&&Be.setValue(B,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Be.setValue(B,"isOrthographic",v.isOrthographicCamera===!0),_t!==v&&(_t=v,hi=!0,wi=!0)}if(fe.needsLights&&(rn.state.sunShadowMap.length>0&&Be.setValue(B,"sunShadowMap",rn.state.sunShadowMap,lt),rn.state.directionalShadowMap.length>0&&Be.setValue(B,"directionalShadowMap",rn.state.directionalShadowMap,lt),rn.state.spotShadowMap.length>0&&Be.setValue(B,"spotShadowMap",rn.state.spotShadowMap,lt),rn.state.pointShadowMap.length>0&&Be.setValue(B,"pointShadowMap",rn.state.pointShadowMap,lt)),F.isSkinnedMesh){Be.setOptional(B,F,"bindMatrix"),Be.setOptional(B,F,"bindMatrixInverse");const $e=F.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Be.setValue(B,"boneTexture",$e.boneTexture,lt))}F.isBatchedMesh&&(Be.setOptional(B,F,"batchingTexture"),Be.setValue(B,"batchingTexture",F._matricesTexture,lt),Be.setOptional(B,F,"batchingIdTexture"),Be.setValue(B,"batchingIdTexture",F._indirectTexture,lt),Be.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Be.setValue(B,"batchingColorTexture",F._colorsTexture,lt));const Pn=ct.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&at.update(F,ct,fn),(hi||fe.receiveShadow!==F.receiveShadow)&&(fe.receiveShadow=F.receiveShadow,Be.setValue(B,"receiveShadow",F.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Dp()),hi){if(Be.setValue(B,"toneMappingExposure",N.toneMappingExposure),fe.needsLights&&De(cn,wi),Ft&&rt.fog===!0&&H.refreshFogUniforms(cn,Ft),H.refreshMaterialUniforms(cn,rt,It,Y,P.state.transmissionRenderTarget[v.id]),fe.needsLights&&fe.numLightProbeGrids>0){const $e=w;let on=0;for(const jn of P.state.lightProbeGridArray)jn.texture!==null&&($e.textures[on]=jn.texture,$e.min[on]=jn.boundingBox.min,$e.max[on]=jn.boundingBox.max,$e.resolution[on]=jn.resolution,on++);for(const jn in $e)$e[jn].length=on;cn.probesSH.value=$e.textures,cn.probesMin.value=$e.min,cn.probesMax.value=$e.max,cn.probesResolution.value=$e.resolution}ma.upload(B,Re(fe),cn,lt)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ma.upload(B,Re(fe),cn,lt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Be.setValue(B,"center",F.center),Be.setValue(B,"modelViewMatrix",F.modelViewMatrix),Be.setValue(B,"normalMatrix",F.normalMatrix),Be.setValue(B,"modelMatrix",F.matrixWorld),rt.uniformsGroups!==void 0){const $e=rt.uniformsGroups;for(let on=0,jn=$e.length;on<jn;on++){const uo=$e[on];Ht.update(uo,fn),Ht.bind(uo,fn)}}return fn}function De(v,z){v.ambientLightColor.needsUpdate=z,v.lightProbe.needsUpdate=z,v.sunLights.needsUpdate=z,v.sunLightShadows.needsUpdate=z,v.directionalLights.needsUpdate=z,v.directionalLightShadows.needsUpdate=z,v.pointLights.needsUpdate=z,v.pointLightShadows.needsUpdate=z,v.spotLights.needsUpdate=z,v.spotLightShadows.needsUpdate=z,v.rectAreaLights.needsUpdate=z,v.hemisphereLights.needsUpdate=z}function We(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(v,z,ct){const rt=pt.get(v);rt.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),pt.get(v.texture).__webglTexture=z,pt.get(v.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,z){const ct=pt.get(v);ct.__webglFramebuffer=z,ct.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(v,z=0,ct=0){ut=v,$=z,Z=ct;let rt=null,F=!1,Ft=!1;if(v){const St=pt.get(v);if(St.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(B.FRAMEBUFFER,St.__webglFramebuffer),vt.copy(v.viewport),Lt.copy(v.scissor),gt=v.scissorTest,Et.viewport(vt),Et.scissor(Lt),Et.setScissorTest(gt),et=-1;return}else if(St.__webglFramebuffer===void 0)lt.setupRenderTarget(v);else if(St.__hasExternalTextures)lt.rebindTextures(v,pt.get(v.texture).__webglTexture,pt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const ue=v.depthTexture;if(St.__boundDepthTexture!==ue){if(ue!==null&&pt.has(ue)&&(v.width!==ue.image.width||v.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(v)}}const Dt=v.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ft=!0);const zt=pt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?rt=zt[z][ct]:rt=zt[z],F=!0):v.samples>0&&lt.useMultisampledRTT(v)===!1?rt=pt.get(v).__webglMultisampledFramebuffer:Array.isArray(zt)?rt=zt[ct]:rt=zt,vt.copy(v.viewport),Lt.copy(v.scissor),gt=v.scissorTest}else vt.copy(J).multiplyScalar(It).floor(),Lt.copy(S).multiplyScalar(It).floor(),gt=d;if(ct!==0&&(rt=j),Et.bindFramebuffer(B.FRAMEBUFFER,rt)&&Et.drawBuffers(v,rt),Et.viewport(vt),Et.scissor(Lt),Et.setScissorTest(gt),F){const St=pt.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,ct)}else if(Ft){const St=z;for(let Dt=0;Dt<v.textures.length;Dt++){const zt=pt.get(v.textures[Dt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Dt,zt.__webglTexture,ct,St)}}else if(v!==null&&ct!==0){const St=pt.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,ct)}et=-1};function ge(v){const z=pt.get(v);return(z.__readFormat!==v.format||z.__readType!==v.type)&&(z.__readFormat=v.format,z.__readType=v.type,z.__formatReadable=Ot.textureFormatReadable(v.format),z.__typeReadable=Ot.textureTypeReadable(v.type)),z}this.readRenderTargetPixels=function(v,z,ct,rt,F,Ft,Pt,St=0){if(!(v&&v.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){Et.bindFramebuffer(B.FRAMEBUFFER,Dt);try{const zt=v.textures[St],ue=zt.format,qt=zt.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);const Xt=ge(zt);if(Xt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=v.width-rt&&ct>=0&&ct<=v.height-F&&B.readPixels(z,ct,rt,F,At.convert(ue),At.convert(qt),Ft)}finally{const zt=ut!==null?pt.get(ut).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(v,z,ct,rt,F,Ft,Pt,St=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(z>=0&&z<=v.width-rt&&ct>=0&&ct<=v.height-F){Et.bindFramebuffer(B.FRAMEBUFFER,Dt);const zt=v.textures[St],ue=zt.format,qt=zt.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);const Xt=ge(zt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(z,ct,rt,F,At.convert(ue),At.convert(qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Oe=ut!==null?pt.get(ut).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Oe);const Ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qc(B,Ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_e),B.deleteSync(Ge),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,z=null,ct=0){const rt=Math.pow(2,-ct),F=Math.floor(v.image.width*rt),Ft=Math.floor(v.image.height*rt),Pt=z!==null?z.x:0,St=z!==null?z.y:0;lt.setTexture2D(v,0),B.copyTexSubImage2D(B.TEXTURE_2D,ct,0,0,Pt,St,F,Ft),Et.unbindTexture()},this.copyTextureToTexture=function(v,z,ct=null,rt=null,F=0,Ft=0){let Pt,St,Dt,zt,ue,qt,Xt,_e,Oe;const Ge=v.isCompressedTexture?v.mipmaps[Ft]:v.image;if(ct!==null)Pt=ct.max.x-ct.min.x,St=ct.max.y-ct.min.y,Dt=ct.isBox3?ct.max.z-ct.min.z:1,zt=ct.min.x,ue=ct.min.y,qt=ct.isBox3?ct.min.z:0;else{const Be=Math.pow(2,-F);Pt=Math.floor(Ge.width*Be),St=Math.floor(Ge.height*Be),v.isDataArrayTexture?Dt=Ge.depth:v.isData3DTexture?Dt=Math.floor(Ge.depth*Be):Dt=1,zt=0,ue=0,qt=0}rt!==null?(Xt=rt.x,_e=rt.y,Oe=rt.z):(Xt=0,_e=0,Oe=0);const Ce=At.convert(z.format),Qe=At.convert(z.type);let fe;z.isData3DTexture?(lt.setTexture3D(z,0),fe=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(lt.setTexture2DArray(z,0),fe=B.TEXTURE_2D_ARRAY):(lt.setTexture2D(z,0),fe=B.TEXTURE_2D),Et.activeTexture(B.TEXTURE0),Et.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),Et.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Et.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);const rn=Et.getParameter(B.UNPACK_ROW_LENGTH),ze=Et.getParameter(B.UNPACK_IMAGE_HEIGHT),Ai=Et.getParameter(B.UNPACK_SKIP_PIXELS),fn=Et.getParameter(B.UNPACK_SKIP_ROWS),zs=Et.getParameter(B.UNPACK_SKIP_IMAGES);Et.pixelStorei(B.UNPACK_ROW_LENGTH,Ge.width),Et.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge.height),Et.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),Et.pixelStorei(B.UNPACK_SKIP_ROWS,ue),Et.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);const hi=v.isDataArrayTexture||v.isData3DTexture,wi=z.isDataArrayTexture||z.isData3DTexture;if(v.isDepthTexture){const Be=pt.get(v),cn=pt.get(z),Pn=pt.get(Be.__renderTarget),$e=pt.get(cn.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let on=0;on<Dt;on++)hi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.get(v).__webglTexture,F,qt+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,Ft,Oe+on)),B.blitFramebuffer(zt,ue,zt+Pt,ue+St,Xt,_e,Xt+Pt,_e+St,B.DEPTH_BUFFER_BIT,B.NEAREST);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||pt.has(v)){const Be=pt.get(v),cn=pt.get(z);Et.bindFramebuffer(B.READ_FRAMEBUFFER,I),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Pn=0;Pn<Dt;Pn++)hi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,F,qt+Pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,F),wi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,Ft,Oe+Pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,Ft),F!==0?B.blitFramebuffer(zt,ue,zt+Pt,ue+St,Xt,_e,Xt+Pt,_e+St,B.COLOR_BUFFER_BIT,B.NEAREST):wi?B.copyTexSubImage3D(fe,Ft,Xt,_e,Oe+Pn,zt,ue,Pt,St):B.copyTexSubImage2D(fe,Ft,Xt,_e,zt,ue,Pt,St);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wi?v.isDataTexture||v.isData3DTexture?B.texSubImage3D(fe,Ft,Xt,_e,Oe,Pt,St,Dt,Ce,Qe,Ge.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(fe,Ft,Xt,_e,Oe,Pt,St,Dt,Ce,Ge.data):B.texSubImage3D(fe,Ft,Xt,_e,Oe,Pt,St,Dt,Ce,Qe,Ge):v.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,Xt,_e,Pt,St,Ce,Qe,Ge.data):v.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,Xt,_e,Ge.width,Ge.height,Ce,Ge.data):B.texSubImage2D(B.TEXTURE_2D,Ft,Xt,_e,Pt,St,Ce,Qe,Ge);Et.pixelStorei(B.UNPACK_ROW_LENGTH,rn),Et.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ze),Et.pixelStorei(B.UNPACK_SKIP_PIXELS,Ai),Et.pixelStorei(B.UNPACK_SKIP_ROWS,fn),Et.pixelStorei(B.UNPACK_SKIP_IMAGES,zs),Ft===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(fe),Et.unbindTexture()},this.initRenderTarget=function(v){pt.get(v).__webglFramebuffer===void 0&&lt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?lt.setTextureCube(v,0):v.isData3DTexture?lt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?lt.setTexture2DArray(v,0):lt.setTexture2D(v,0),Et.unbindTexture()},this.resetState=function(){$=0,Z=0,ut=null,Et.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}}const Up=Math.PI*2;function Aa(i){const t=i/Up%1;return t<0?t+1:t}function fo(i,t=0){const e=i+t;return{swing:Math.sin(e),lift:Math.max(0,-Math.cos(e))}}function yt(i,t={}){return new Kl({color:i,roughness:.75,metalness:0,...t})}function kn(i,t={}){return new Dh({color:i,roughness:.25,metalness:0,clearcoat:.9,clearcoatRoughness:.2,transmission:0,...t})}function Ct(i,t,e=1,n=1,s=1,a=20){const r=new tn(new Us(i,a,Math.max(8,Math.round(a*.75))),t);return r.scale.set(e,n,s),r}function wn(i,t,e){return new tn(new lo(i,t,6,14),e)}function Ze(i,t,e,n=12){return new tn(new co(i,t,n),e)}function qe(i,t,e,n){return new tn(new ms(i,t,e),n)}function Ye(i,t,e,n,s=12){return new tn(new Ns(i,t,e,s),n)}function Xe(i,t,e,n=Math.PI*2){return new tn(new ba(i,t,8,18,n),e)}const Mt=(i,t,e)=>i+(t-i)*Math.min(1,Math.max(0,e)),qn=i=>Math.min(1,Math.max(0,i)),Fp=1e-4,ot=(i,t,e,n)=>{const s=i+(t-i)*(1-Math.exp(-e*n));return Math.abs(t-s)<Fp?t:s};class $n{constructor(t={spacing:.2,radius:.07}){this.group=new Nt,this.whites=[],this.pupils=[],this.lids=[],this.highlights=[],this.nextBlink=2+Math.random()*3,this.blinkT=-1,this.blinkDur=.16,this.blinkFresh=!1,this.external=!1,this.pupilBase=[],this.lidOverride=-1,this.blinkEnabled=!0;const e=t.pupil??t.radius*.55,n=yt(t.whiteColor??16777215,{roughness:.3}),s=yt(t.color??1972760,{roughness:.35}),a=yt(t.lidColor??2761504,{roughness:.8});for(const r of[-1,1]){const o=new Nt;o.position.set(r*t.spacing,t.y??0,t.z??0);const l=Ct(t.radius,n,1,1,.7,14),c=Ct(e,s,1,1,.6,12);c.position.z=t.radius*.6;const f=Ct(e*.35,yt(16777215,{emissive:16777215,emissiveIntensity:.6}),1,1,1,8);f.position.set(-e*.35*r,e*.4,t.radius*.95);const p=Xe(t.radius*.8,t.radius*.18,a,Math.PI);p.position.z=t.radius*.75,p.rotation.z=0,p.visible=!1,o.add(l,c,f,p),this.group.add(o),this.whites.push(l),this.pupils.push(c),this.lids.push(p),this.highlights.push(f),this.pupilBase.push(c.position.clone())}}setColors(t,e){for(const n of this.pupils)n.material.color.set(t);if(e)for(const n of this.whites)n.material.color.set(e)}blink(t=.12){this.external=!0,!(this.blinkT>=0||!this.blinkEnabled)&&(this.blinkT=0,this.blinkDur=t,this.blinkFresh=!0)}update(t,e,n,s){this.external||(this.nextBlink-=t,this.nextBlink<=0&&this.blinkT<0&&n==="open"&&this.blinkEnabled&&(this.blinkT=0,this.blinkDur=.16,this.nextBlink=2.5+Math.random()*4));let a=1;if(this.blinkT>=0){this.blinkFresh?this.blinkFresh=!1:this.blinkT+=t;const r=this.blinkT/this.blinkDur;a=r<1?Math.abs(Math.cos(r*Math.PI)):1,r>=1&&(this.blinkT=-1)}this.lidOverride>=0&&(a=Math.min(a,this.lidOverride));for(let r=0;r<2;r++){const o=this.whites[r],l=this.pupils[r],c=this.lids[r];let f=a,p=1,u=1,g=!1,x=!0;switch(n){case"happy":g=!0,x=!1;break;case"closed":f=.08;break;case"wide":f=1.25,p=1.15,u=.7;break;case"squint":f=.45;break;case"half":f=Math.min(f,.6);break;case"dizzy":u=.8;break}o.visible=x,l.visible=x,c.visible=g,this.highlights[r].visible=x&&f>.3,o.scale.set(p,Math.max(.05,f),.7),l.scale.set(u,Math.max(.05,f*u),.6);const T=this.pupilBase[r];if(n==="dizzy"){const m=s*9+r*Math.PI;l.position.set(T.x+Math.cos(m)*.03,T.y+Math.sin(m)*.03,T.z)}else e?l.position.set(T.x+e.x*.03,T.y+e.y*.025,T.z):l.position.copy(T)}}}const Op=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","displacementMap","envMap","lightMap","specularMap"];function On(i){i.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(const s of n){const a=s;for(const r of Op)a[r]?.dispose?.();s.dispose()}})}const Ae=(i,t,e)=>i<t||i>=t+e?-1:(i-t)/e,be=i=>i<0||i>1?0:Math.sin(i*Math.PI),xe=i=>{const t=qn(i);return t*t*(3-2*t)};class Vi{constructor(t=.35,e=14){this.zeta=t,this.omega=e,this.x=0,this.v=0}impulse(t){this.v-=t*this.omega/.69}hold(t){this.x=t,this.v=0}step(t){const e=this.omega*this.omega,n=2*this.zeta*this.omega;this.v+=(-e*this.x-n*this.v)*t,this.x+=this.v*t,this.x<-.9&&(this.x=-.9)}get sy(){return 1+this.x}get sxz(){return 1/Math.sqrt(Math.max(.1,1+this.x))}get active(){return Math.abs(this.x)>.002||Math.abs(this.v)>.02}apply(t,e=1,n=1){t.scale.set(this.sxz*e,this.sy*n,this.sxz*e)}}class Zn{constructor(){this.start=new Map,this.time=0}fire(t,e){this.time=e;for(const n of t)this.start.set(n,e)}raw(t,e){const n=this.start.get(t);if(n===void 0)return-1;const s=(this.time-n)/e;return s>=1?(this.start.delete(t),-1):Math.max(0,s)}k(t,e){return be(this.raw(t,e))}playing(t,e){return this.raw(t,e)>=0}}function Os(i,t,e,n){const s=Ae(i,t,e);if(s>=0)return-xe(s)*.35;const a=Ae(i,t+e,n);return a>=0?nn(a,.1):0}function nn(i,t=.1){const e=qn(i);if(e>=1)return 1;const n=Math.exp(-5.2*e);return 1-n*Math.cos(e*Math.PI*2.6)+t*2.2*n*Math.sin(e*Math.PI*2.6)}function zp(i,t,e=.06){return i>=t&&i<t+e}function bn(i,t,e=.4){const n=Ae(i,t,e);if(n<0)return 0;const s=Math.min(1,n*e/.08),a=Math.min(1,(1-n)*e/.12);return Math.min(s,a)}function Jn(i,t=.85){const e=1-.5*t*qn(i);return{sxz:1/Math.sqrt(e),sy:e}}function Qn(i,t){return t.includes(i)?i:i==="refusePush"||i==="bury"?"offended":i==="absorb"?"chomp":i}function ci(i){return i<1.2?Math.abs(Math.sin(i*Math.PI*2.5)):0}function Wi(i,t,e){t<=5e-4||(i.rotation.z+=Math.PI*t,i.rotation.y*=1-.7*t,i.position.y=Mt(i.position.y,e*.92,t))}const Bp=["chomp","coma","refusePush"],Li=[{id:"orange",name:"Orange tabby",body:15766844,belly:16507581,stripe:12937759,ear:16234147},{id:"grey",name:"Grey",body:10133933,belly:15264751,stripe:7239040,ear:15905972},{id:"black",name:"Black",body:3815232,belly:7104632,stripe:2762544,ear:14129824},{id:"cream",name:"Cream",body:16114371,belly:16775402,stripe:14269325,ear:16234147},{id:"calico",name:"Calico",body:16052198,belly:16777215,stripe:14912060,ear:16234147}],is=9,oa=.068,kp=[0,-.5,-.42,-.2,.08,.3,.36,.3,.2],hl=.22;function Gp(){const i=new Nt,t=yt(Li[0].body),e=yt(Li[0].belly),n=yt(Li[0].stripe),s=yt(Li[0].ear),a=yt(15892378,{roughness:.4}),r=yt(2761504),o=new Nt,l=Ct(.34,t,1,.82,1.12);l.position.y=.36;const c=Ct(.26,e,1,.6,.9);c.position.set(0,.28,.1),o.add(l,c);for(let gt=-1;gt<=1;gt++){const W=Xe(.29,.03,n,Math.PI*2/3);W.rotation.z=Math.PI/6,W.position.set(0,.36,gt*.17),W.scale.set(1,.92,1),o.add(W)}const f=new Nt;f.position.set(0,.7,.24);const p=Ct(.27,t,1.08,.95,.95),u=Ct(.14,e,1.3,.75,.8);u.position.set(0,-.07,.2);const g=Ct(.035,a,1.2,.8,.8,8);g.position.set(0,-.02,.33);const x=Xe(.045,.012,r,Math.PI);x.rotation.z=Math.PI,x.position.set(0,-.08,.31),x.scale.y=.6;const T=new $n({spacing:.11,radius:.062,pupil:.038,color:2772266,y:.05,z:.22}),m=yt(16230048,{transparent:!0,opacity:.55});for(const gt of[-1,1]){const W=Ct(.045,m,1.4,.9,.5,8);W.position.set(gt*.17,-.04,.2),f.add(W)}const h=[];for(const gt of[-1,1]){const W=new Nt;W.position.set(gt*.17,.2,-.02);const tt=Ze(.09,.19,t,4);tt.rotation.y=Math.PI/4;const mt=Ze(.05,.12,s,4);mt.rotation.y=Math.PI/4,mt.position.set(0,-.015,.03),W.add(tt,mt),W.rotation.z=-gt*.25,f.add(W),h.push(W)}const y=yt(16774630,{roughness:.9});for(const gt of[-1,1])for(let W=0;W<2;W++){const tt=qe(.2,.008,.008,y);tt.position.set(gt*.2,-.05-W*.03,.26),tt.rotation.z=gt*(.15-W*.3),f.add(tt)}f.add(p,u,g,x,T.group);const U=[],w=[[-.18,.2],[.18,.2],[-.18,-.2],[.18,-.2]];for(const[gt,W]of w){const tt=new Nt;tt.position.set(gt,hl,W);const mt=wn(.075,.12,t);mt.position.y=-.08;const Y=Ct(.085,e,1,.7,1.1,10);Y.position.set(0,-.2,.02),tt.add(mt,Y),U.push(tt),o.add(tt)}const C=new Nt;C.position.set(0,.4,-.34);const P=[];let M=C;const b=gt=>.058-gt/is*.026;for(let gt=0;gt<is;gt++){const W=new Nt,tt=gt>=is-2?n:t,mt=Ye(b(gt+1),b(gt),oa,tt,14);mt.position.y=oa/2;const Y=Ct(b(gt),tt,1,1,1,14);if(W.add(mt,Y),gt===is-1){const It=Ct(b(gt+1),tt,1,1,1,14);It.position.y=oa,W.add(It)}W.position.y=gt===0?0:oa,M.add(W),M=W,P.push(W)}o.add(C),i.add(o,f);const V=new Ve;V.position.set(0,-.08,.36),f.add(V);let N=0,G=0,q=0,j=0,I=0,O=0,$=0,Z=0,ut=0;const et=new Zn;function _t(gt){const W=Li.find(tt=>tt.id===gt)??Li[0];t.color.setHex(W.body),e.color.setHex(W.belly),n.color.setHex(W.stripe),s.color.setHex(W.ear)}function vt(gt){t.color.set(gt.base),e.color.set(gt.belly),n.color.set(gt.markings),s.color.set(gt.nose),a.color.set(gt.nose),T.setColors(gt.eye)}function Lt(gt,W){const tt=gt.t*gt.tempo,mt=gt.time*gt.tempo,Y=Qn(gt.anim,Bp),It=Y==="walk"||Y==="run",D=Y==="run"?.95:.7;et.fire(gt.micro,mt),gt.micro.includes("blink")&&T.blink(.12);const nt=et.k("glance",.4),J=et.k("earFlick",.18),S=et.k("tailTwitch",.25),d=Y==="loaf"||Y==="knead"&&tt>.1,Q=Y==="groom",ht=Q?tt%3.2:-1,A=Y==="stare",le=Y==="stretch",te=Y==="hop",ae=te?tt%1.4:-1,Qt=Y==="offended",de=Y==="shrug",ne=Y==="knead",$t=Y==="chomp",B=$t?ci(tt):0,pe=Y==="refusePush",jt=pe?ci(tt):0;ut=ot(ut,Y==="coma"?1:0,5,W);let Ot=Y==="sit"||Y==="breathe"||Y==="listen"||Y==="think"||A||Qt?1:0;de&&tt>.9&&(Ot=1),Q&&(Ot=1),pe&&tt>1.2&&(Ot=1),ut>.01&&(Ot=0);const Et=Y==="sleep"?1:0;Y==="faint"&&(Ot=0),j=ot(j,Ot,8,W),I=ot(I,Et,4,W),O=ot(O,d?1:0,5,W),$=ot($,Qt&&tt>.5?1:0,4,W),o.rotation.x=-.55*j*(1-O)-.05*O,o.position.y=.1*j*(1-O)-.12*I-.08*O,o.scale.set(1+.1*I+.06*O,1-.3*I-.12*O,1+.08*I+.04*O),f.position.set(0,Mt(Mt(.7,.82,j),.62,O)-.3*I,Mt(Mt(.24,.16,j),.22,O)+.12*I),f.rotation.x=.5*I;const me=le?xe(Math.min(1,tt/.4))*(tt<1.2?1:Math.max(0,1-(tt-1.2)/.4)):0,pt=le?be(Ae(tt,1.2,.9)):0;me>0&&(o.rotation.x+=-.35*me,o.position.y+=-.06*me,f.position.y+=-.12*me,f.position.z+=.14*me);const lt=Y==="breathe"?gt.breath:Math.sin(mt*(Y==="sleep"?1.6:2.4)),E=A?0:Y==="breathe"?.16:Y==="sleep"?.04:.025;l.scale.set(1+E*lt,.82+E*.8*lt,1.12+E*lt),ut>0&&l.scale.multiplyScalar(1+.15*ut);const _=ne?tt%.7/.7:-1;ne&&(l.scale.y+=.02*Math.abs(Math.sin(_*Math.PI)));for(let ft=0;ft<4;ft++){const oe=U[ft],Ut=ft===0||ft===3?0:Math.PI;let kt=0,Bt=0,ee=0;if(It){const Ee=fo(gt.gait,Ut);kt=Ee.swing*D,ee=Ee.lift*(Y==="run"?.075:.055)}Y==="drag"&&(kt=Math.sin(mt*3+ft)*.25+.3),Y==="fall"&&(kt=ft<2?-.9:.9,Bt=(ft%2?1:-1)*.5),j>0&&(kt=Mt(kt,ft>=2?-1.2:.35,j)),I>0&&(kt=Mt(kt,ft<2?-1.3:1.2,I)),Y==="wave"&&ft===1&&(kt=-2.2,Bt=Math.sin(mt*14)*.35-.3),Y==="dance"&&(kt=Math.sin(mt*8+Ut)*.6),O>0&&(kt=Mt(kt,ft<2?1.4:-1.4,O)),ne&&ft<2&&(kt=Mt(kt,-.9+.5*Math.sin(_*Math.PI*2+(ft===0?0:Math.PI)),.9)),Q&&ft===1&&(ht<1.6?kt=-2+.25*Math.sin(mt*12):ht<2.2?kt=-2.6:kt=-2.4),me>0&&(kt=Mt(kt,ft<2?-1.3:.2,me)),te&&(ae<.15?kt=Mt(kt,.5,ae/.15):ae<.6?kt=ft<2?-.8:.9:kt=.3*Math.max(0,1-(ae-.6)/.4)),de&&tt>1&&ft===1&&(kt=-2+.2*Math.sin(mt*10)),pe&&tt<=1.2&&ft===1&&(kt=-1.5,Bt=-(.2+.9*jt)),ut>0&&(kt=Mt(kt,(ft<2?-.5:.5)+.25*Math.sin(mt*1.5+ft),ut),Bt=Mt(Bt,(ft%2?1:-1)*.35,ut)),oe.rotation.x=ot(oe.rotation.x,kt,18,W),oe.rotation.z=ot(oe.rotation.z,Bt,18,W),oe.position.y=ot(oe.position.y,hl+ee,24,W);const Yt=1-.8*O;oe.scale.y=ot(oe.scale.y,Yt,10,W)}let L=Y==="sleep"?1.6:Y==="sit"?.9:.5,Tt=Y==="happy"||gt.pet>.2||Y==="dance"?10:It?4:1.5,dt=Y==="happy"||gt.pet>.2?.45:.18;(Y==="fall"||Y==="drag")&&(L=-.6,dt=.1),Y==="tailchase"&&(L=.3,Tt=6,dt=.35),O>.01&&(L=Mt(L,2,O)),Qt&&(L=.6,dt=.12),gt.pet>.2&&(L=.2),C.rotation.x=ot(C.rotation.x,L,6,W);const H=Qt?be(Ae(tt,.15,.35)):0;for(let ft=0;ft<P.length;ft++){const oe=P[ft];oe.rotation.z=Math.sin(mt*Tt-ft*.45)*dt*(ft===0?.4:1)*.36+H*.35*(ft/P.length)+(ft>=is-3?S*.4:0),oe.rotation.x=ft===0?0:(kp[ft]??0)*(1-.6*O)-.12*O+.06*I+Math.sin(mt*Tt*.5+ft*.7)*.05,Y==="think"&&ft>=is-3&&(oe.rotation.z+=Math.sin(mt*5)*.25)}const it=Y==="listen"||Y==="happy"&&tt<.4?1:0;for(let ft=0;ft<2;ft++){const oe=ft===0?-1:1,Ut=Y==="dizzy"||Y==="faint"||gt.squish>.3||Qt||pe?1:0,kt=(A&&tt>1.2&&ft===1?.7:0)+(ft===1?J*.45:0);h[ft].rotation.z=ot(h[ft].rotation.z,-oe*(.25-.2*it+.9*Ut),10,W),h[ft].rotation.x=ot(h[ft].rotation.x,it*-.3+Ut*.5+kt,14,W)}let X=0,k=0,K=0;if(gt.glance&&(X=gt.glance.x*.45,k=-gt.glance.y*.3),Y==="think"&&(K=.25,k=-.25),Y==="listen"&&(K=-.3),Y==="dizzy"&&(K=Math.sin(mt*6)*.35,X=Math.cos(mt*4)*.3),Y==="dance"&&(K=Math.sin(mt*8)*.3,k=Math.abs(Math.sin(mt*8))*-.2),Y==="tailchase"&&(X=-1.1),gt.pet>.05&&(k+=-.2*gt.pet,K+=(gt.glance?.x??0)*.1*gt.pet),nt>0&&gt.glance&&(X+=gt.glance.x*.35*nt),Q&&(ht>=.4&&ht<1.6?k+=.35+.15*Math.sin(mt*12):ht<2.2&&(K+=.3),ht>=2.2)){const ft=bn(ht,2.2,1);X=Mt(X,-N,ft),k=Mt(k,-.05,ft)}A&&(X=Mt(X,-N*.9,.8),k=0),pt>0&&(k+=-.3*pt),O>0&&(k+=.1*O),Qt&&(k+=.15,tt>1&&(X+=-.9*bn(tt,1,.5)*(N>=0?1:-1))),de&&tt>.5&&tt<.9&&(K+=Math.sin((tt-.5)*40)*.25*(1-(tt-.5)/.4)),$t&&(k+=.35+.3*B),pe&&(X+=-.5,k+=tt<=1.2?.15:-.1),f.rotation.y=ot(f.rotation.y,X,10,W),f.rotation.x=ot(f.rotation.x,k+.5*I,10,W),f.rotation.z=ot(f.rotation.z,K,10,W);let R="open";if(Y==="sleep"||Y==="faint"||ut>.5?R="closed":Y==="happy"||gt.pet>.3||Y==="dance"||Y==="breathe"||$t&&tt>1.2?R="happy":pe?R="squint":Y==="drag"||Y==="fall"||Y==="listen"?R="wide":Y==="dizzy"?R="dizzy":gt.squish>.25||pt>.3||Qt?R="squint":(O>.5||ne)&&(R="half"),T.blinkEnabled=!A,A&&tt<1.5){const ft=tt<.6?1-xe(tt/.6):tt<.9?0:xe((tt-.9)/.6);T.lidOverride=Math.max(.08,ft)}else T.lidOverride=-1;T.update(W,A?{x:0,y:0}:gt.glance,R,mt),x.scale.y=Y==="happy"||gt.pet>.3?1.6:Y==="fall"?1.8:pt>0?.6+1.6*pt:B>0?.6+1.8*B:.6,x.scale.x=Y==="fall"?.6:1;let at=0,st=0;if(It&&(at=Math.abs(Math.sin(gt.gait))*(Y==="run"?.06:.03)),Y==="happy"&&(at=Math.abs(Math.sin(tt*9))*.18),Y==="dance"&&(at=Math.abs(Math.sin(mt*8))*.1),te)if(ae<.15)st=-.12*(ae/.15);else if(ae<.6){const ft=(ae-.15)/.45;at=Math.sin(ft*Math.PI)*.16,st=.14*(1-ft)}else ae<.8&&(st=-.18*be((ae-.6)/.2));de&&tt<.25&&(st=-.2*be(tt/.25)),G=ot(G,at,te?30:20,W),Z=ot(Z,st,25,W),i.position.y=G;let bt=gt.facing===1?1.05:-1.05;!It&&Y!=="tailchase"&&Y!=="spin"&&(bt*=.3),A&&(bt=0),$>0&&(bt=Mt(bt,Math.PI*(gt.facing===1?1:-1),$)),Y==="spin"&&(bt=N+W*11),Y==="tailchase"&&(bt=N+W*7),N=Y==="spin"||Y==="tailchase"?bt:ot(N,bt,7,W),i.rotation.y=N;let At=0,Rt=0;Y==="dance"&&(At=Math.sin(mt*8)*.18),Y==="dizzy"&&(At=Math.sin(mt*5)*.12),Y==="drag"&&(At=Math.sin(mt*2.5)*.08,Rt=-.25),Y==="fall"&&(Rt=Math.sin(mt*4)*.2),me>0&&(Rt=Mt(Rt,.2,me));const Ht=Y==="faint"?tt<.5?0:Math.PI/2:0;q=ot(q,Ht,6,W),i.rotation.z=At+q,i.rotation.x=Rt,Y==="faint"&&tt<.5&&(i.position.y=Math.sin(tt*Math.PI*2)*.12+.02),q>.3&&(i.position.y=.12*(q/(Math.PI/2))),Wi(i,ut,1.05);const Zt=gt.squish,wt=Jn(Zt,.85),Vt=wt.sy*(1+Z),ce=wt.sxz/Math.sqrt(1+Z);i.scale.set(ce,Vt,ce),gt.squishPoint&&Zt>.01&&(i.rotation.z+=-gt.squishPoint.x*.25*Zt,i.rotation.x+=gt.squishPoint.y*.15*Zt)}return{root:i,height:1.05,colors:Li.map(gt=>({id:gt.id,name:gt.name})),setColor:_t,applyPalette:vt,update:Lt,mouth:V,head:f,legs:U,dispose:()=>On(i)}}const Hp={id:"cat",name:"Mochi the cat",species:"cat",personality:"aloof but secretly affectionate, judges your tabs, loves boxes",defaultColor:"orange",create:Gp},Di=[{id:"green",name:"Mint green",body:6280096,core:3119724},{id:"blue",name:"Blueberry",body:6269168,core:3105464},{id:"pink",name:"Strawberry",body:16091842,core:12603279},{id:"purple",name:"Grape",body:11111664,core:7098304},{id:"lava",name:"Lava",body:15759420,core:12073503}],Vp=["chomp","coma","absorb"],Wp=10;function Xp(){const i=new Nt,t=kn(Di[0].body,{transparent:!0,opacity:.92,roughness:.18}),e=yt(Di[0].core,{roughness:.6}),n=yt(1976870),s=new Nt,a=new Nt,r=Ct(.5,t,1,.84,1,28);r.position.y=.42;const o=Ct(.2,e,1,.8,1,14);o.position.set(0,.36,-.05);const l=Ct(.11,yt(16777215,{emissive:16777215,emissiveIntensity:.5,transparent:!0,opacity:.8}),1.6,.8,.6,10);l.position.set(-.18,.68,.33),l.rotation.z=.5;const c=new $n({spacing:.16,radius:.075,pupil:.05,color:1976870,y:.46,z:.42}),f=Xe(.07,.016,n,Math.PI);f.rotation.z=Math.PI,f.position.set(0,.32,.47),f.scale.y=.5;const p=yt(16751288,{transparent:!0,opacity:.6});for(const tt of[-1,1]){const mt=Ct(.05,p,1.4,.8,.4,8);mt.position.set(tt*.27,.36,.42),a.add(mt)}const u=Ct(.09,t,1,1.2,1,10);u.position.set(.12,.86,.02),a.add(r,o,l,c.group,f,u),s.add(a);const g=kn(16777215,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),x=Ct(.1,g,1,1,1,14);x.visible=!1,s.add(x);const T=[];for(const tt of[-1,1]){const mt=new Nt,Y=Ct(.3,t,1,.84,1,20);Y.position.y=.25;for(const It of[-1,1]){const D=Ct(.035,n,1,1,.6,8);D.position.set(It*.09,.3,.27),mt.add(D)}mt.add(Y),mt.visible=!1,mt.userData.side=tt,s.add(mt),T.push(mt)}i.add(s);const m=new Ve;m.position.set(0,.32,.52),s.add(m);let h=0,y=0,U=0,w=0,C=0,P=0,M=0,b="",V=!1,N=!1,G=-1,q=-1,j=!1,I=!1,O=0;const $=new Le(Di[0].body),Z=new Le(Di[0].core);let ut=null,et=0;const _t=new Zn;function vt(tt){const mt=Di.find(Y=>Y.id===tt)??Di[0];$.setHex(mt.body),Z.setHex(mt.core),t.color.setHex(mt.body),e.color.setHex(mt.core)}function Lt(tt){$.set(tt.base),Z.set(tt.dark),ut||(t.color.copy($),e.color.copy(Z)),c.setColors(tt.eye)}function gt(tt){if(!tt){ut=null,t.color.copy($),e.color.copy(Z);return}ut=new Le(tt),et=0}function W(tt,mt){const Y=Qn(tt.anim,Vp),It=tt.time*tt.tempo,D=tt.t*tt.tempo;_t.fire(tt.micro,It),tt.micro.includes("blink")&&c.blink(),_t.playing("jiggle",.3)?j||(j=!0,h+=.6):j=!1;const nt=_t.k("glance",.4);Y!==b&&(b=Y,V=!1,N=!1,I=!1,G=-1,q=-1);const J=Y==="absorb",S=Y==="chomp"?ci(D):0;if(O=ot(O,Y==="coma"?1:0,5,mt),ut){et+=mt;const R=Math.max(0,1-et/Wp);t.color.copy($).lerp(ut,.7*R),e.color.copy(Z).lerp(ut,.5*R),R<=0&&(ut=null)}const d=Y==="walk"||Y==="run",Q=Y==="run"?7:4.2;let ht=1,A=1,le=0,te=1,ae=0,Qt=0,de=0,ne=!0,$t=null,B=null,pe=0,jt=!0;x.visible=!1;let Ot=1,Et=1,me=0;if(d||Y==="happy"||Y==="dance"){const at=d?tt.gait%(Math.PI*2):It*(Y==="happy"?6:Y==="dance"?5:Q)%(Math.PI*2),st=Math.sin(at),bt=Math.max(0,st);me=bt*(Y==="run"?.3:Y==="happy"?.35:.2),Ot=1+.22*Math.cos(at)*(bt>0?1:.5)-.18*Math.max(0,-st),Et=1/Math.sqrt(Ot)}else if(Y==="sleep")Ot=.6,Et=1.25;else if(Y==="sit")Ot=.85,Et=1.08;else if(Y==="drag")Ot=1.35,Et=.82;else if(Y==="fall")Ot=1.2+Math.sin(It*9)*.1,Et=.9;else if(Y==="breathe")Ot=1+.2*tt.breath,Et=1+.12*tt.breath;else if(Y==="faint")Ot=.5,Et=1.3;else if(Y==="hop"){const R=It*4.5/(Math.PI*2)%1;if(R<.7){const at=Math.sin(R/.7*Math.PI);me=at*.17,Ot=1+.22*at}else Ot=1-.45*Math.sin((R-.7)/.3*Math.PI);Et=1/Math.sqrt(Ot)}else if(Y==="melt"){const R=xe(D/.4);Ot=Mt(1,.25,R),Et=Mt(1,1.5,R)}else if(Y==="stretch"){const R=xe(D/.5);Ot=Mt(1,1.3,R),Et=Mt(1,.88,R),ae=Math.sin(It*1.5)*.08*R,$t="happy"}else if(Y==="shrug"){if(D<.5)Ot=.5,Et=1/Math.sqrt(.5);else{const R=nn((D-.5)/.5,.12);Ot=Mt(.5,1,R),Et=1/Math.sqrt(Math.max(.3,Ot)),N||(N=!0,h+=2.5)}ne=D>=.9,de=bn(D,1,.5)}else if(Y==="offended")Ot=.9+Math.sin(It*3)*.03,Et=1/Math.sqrt(Ot),ae=Math.sin(It*3)*.06,$t="squint",B={x:.8,y:-.5},Qt=Math.PI*xe((D-1)/.5);else if(Y==="reach"){const R=tt.glance??{x:tt.facing,y:0},at=Math.max(0,R.y),st=Math.hypot(R.x,at)||1,bt=R.x/st,At=at/st,Rt=Os(D,0,.2,.6);ht=1+.35*Rt*Math.abs(bt),Ot=1+.35*Rt*At,A=1/Math.sqrt(Math.max(.3,ht*Ot)),le=.08*Math.max(0,Rt)*bt,ae=-.25*Math.max(0,Rt)*bt,D>=.8&&!V&&(V=!0,h+=2),D>=.7&&D<1.2&&($t="happy")}else if(Y==="puff"){const R=D%2.5,at=Math.floor(D/2.5);if(R<1.5){const bt=R/1.5;x.visible=!0,x.position.set(Math.sin(bt*6)*.05,Mt(.12,.78,bt),.05);const At=Mt(.5,1.1,bt);x.scale.set(At,At,At)}const st=be(Ae(R,1.1,.5));Ot+=.14*st,Et-=.05*st,pe=st,st>.2&&(B={x:.8,y:1.2+st}),R>=1.5&&G!==at&&(G=at,h+=1.6)}else if(J){const R=be(Ae(D,.05,.6));Ot=1+.2*R,Et=1+.08*R,pe=R,D>=.5&&!I&&(I=!0,h+=1.8),$t=D<.5?"wide":"happy",B=D<.5?{x:.9,y:1.4}:{x:1.6,y:1.2}}else if(S>0||Y==="chomp")Ot=1-.12*S,Et=1/Math.sqrt(Ot),B={x:1,y:.5+1.2*S},D>1.2&&($t="happy");else if(O>.01&&Y==="coma")Ot=1.1+.05*O,Et=1.05,$t="closed";else if(Y==="split"){const R=D%4,at=Math.floor(D/4);if(R<1){const st=xe(R);te=Mt(1,.6,st),Ot+=.08*st}else if(R<3){jt=!1;const st=R<2.2?.25*nn((R-1)/.8,.12):.25*(1-xe((R-2.2)/.8)),bt=Math.min(1,(R-1)/.3),At=Math.exp(-(R-1)*2.5);for(const Rt of T){const Ht=Rt.userData.side;Rt.position.x=Ht*st,Rt.rotation.y=-Ht*.7*bt;const Zt=1+.1*Math.sin(It*14+Ht)*At;Rt.scale.set(1/Math.sqrt(Zt),Zt,1/Math.sqrt(Zt)),Rt.rotation.z=-Ht*.15*(st/.25)}}else q!==at&&(q=at,h+=1.8)}const pt=Math.sin(It*(Y==="sleep"?1.4:2.2))*(Y==="sleep"?.03:.035);Ot+=pt,Et-=pt*.5;const lt=tt.squish;U>.15&&lt<.05&&(h+=U*3),U=lt,h+=(-60*y-5*h)*mt,y+=h*mt;const _=Jn(lt,1);if(Ot=Ot*_.sy+y*.5,Et=Et*_.sxz-y*.3,tt.squishPoint&&lt>.01){const R=1+.06*lt;ht*=R,A*=R}const L=Math.max(.2,Ot);s.scale.set(Et*ht,L,Et*A),s.position.x=le,r.scale.x=ot(r.scale.x,te,14,mt),o.scale.x=r.scale.x,u.scale.y=1.2+.6*pe,a.visible=jt;for(const R of T)R.visible=!jt;P=ot(P,me,25,mt),i.position.y=P,M=ot(M,Y==="melt"?1:0,10,mt);const Tt=.84*L-.07;c.group.scale.set(Mt(1,1.4/(Et*ht),M),Mt(1,1/L,M),1),c.group.position.y=Mt(0,(Tt-.46)/L,M),c.group.visible=ne;let dt=ae,H=0;d&&(dt=(Y==="run"?.3:.15)*tt.facing),Y==="dance"&&(dt=Math.sin(It*5)*.25),Y==="dizzy"&&(dt=Math.sin(It*5)*.2),Y==="chomp"&&(H+=.35*S),Y==="think"&&(dt=.2),Y==="listen"&&(dt=-.2),tt.glance&&(H=-tt.glance.y*.15*(1+nt)),tt.squishPoint&&lt>.01&&(dt+=-tt.squishPoint.x*.3*lt,H+=tt.squishPoint.y*.2*lt);const it=Y==="faint"?D<.5?0:Math.PI/2:0;C=ot(C,it,6,mt),s.rotation.z=ot(s.rotation.z,dt,8,mt)+C,s.rotation.x=ot(s.rotation.x,H,8,mt),s.rotation.y=ot(s.rotation.y,Qt,6,mt);let X=tt.facing===1?.55:-.55;d||(X*=.4),tt.glance&&(X+=tt.glance.x*.35*(1+1.5*nt)),de>0&&(X=Mt(X,0,de)),Y==="spin"&&(X=w+mt*11),Y==="tailchase"&&(X=w+mt*6),w=Y==="spin"||Y==="tailchase"?X:ot(w,X,6,mt),i.rotation.y=w,i.rotation.z=0,i.position.y=P,Wi(i,O,.95);let k="open";Y==="sleep"||Y==="faint"?k="closed":Y==="happy"||tt.pet>.3||Y==="dance"||Y==="breathe"?k="happy":Y==="drag"||Y==="fall"||Y==="listen"?k="wide":Y==="dizzy"?k="dizzy":lt>.25&&(k="squint"),$t&&(k=$t),c.update(mt,de>0?{x:0,y:.1}:tt.glance,k,It);const K=Y==="happy"||tt.pet>.3||Y==="dance";B?f.scale.set(B.x,B.y,1):f.scale.set(K?1.6:Y==="fall"?.7:1,K?1.2:Y==="fall"?1.4:.5,1),l.material.opacity=Y==="sleep"?.4:.8}return{root:i,height:.95,colors:Di.map(tt=>({id:tt.id,name:tt.name})),setColor:vt,applyPalette:Lt,setTint:gt,update:W,mouth:m,head:a,dispose:()=>On(i)}}const qp={id:"slime",name:"Blub the slime",species:"slime",personality:"cheerful, slightly sticky, 90% water, easily impressed",defaultColor:"green",create:Xp},Ni=[{id:"corgi",name:"Corgi",body:15241786,white:16774890,marking:13858858,ear:16037028},{id:"tricolor",name:"Tricolour",body:4861734,white:16512492,marking:13865034,ear:13865034},{id:"cream",name:"Cream",body:15982521,white:16775920,marking:14467217,ear:16037028},{id:"black",name:"Black",body:2828072,white:16052200,marking:4866885,ear:12881811}],gi=Math.PI*2,Yp=["chomp","coma","bury"];function Kp(){const i=new Nt,t=yt(Ni[0].body),e=yt(Ni[0].white),n=yt(Ni[0].marking),s=yt(Ni[0].ear),a=yt(2761504,{roughness:.4}),r=yt(15891090,{roughness:.45}),o=yt(16230048,{transparent:!0,opacity:.55}),l=new Nt,c=Ct(.3,t,1,.85,1.3);c.position.set(0,.36,.06);const f=Ct(.26,e,.92,.62,1.25);f.position.set(0,.26,.12),l.add(c,f);const p=new Nt;p.position.set(0,.36,-.26);const u=Ct(.3,t,1.04,.92,1),g=Ct(.24,e,.9,.65,.9);g.position.set(0,-.1,.02),p.add(u,g),l.add(p);const x=new Nt;x.position.set(0,.74,.34);const T=Ct(.28,t,1.08,.96,.96),m=Ct(.15,e,1.25,.8,.95);m.position.set(0,-.09,.2);const h=Ct(.07,e,.75,2.1,.5);h.position.set(0,.07,.235);const y=Ct(.045,a,1.25,.85,.8,10);y.position.set(0,-.04,.345);const U=Xe(.05,.011,a,Math.PI);U.rotation.z=Math.PI,U.position.set(0,-.105,.33),U.scale.y=.5;const w=new $n({spacing:.12,radius:.064,pupil:.042,y:.04,z:.225});for(const S of[-1,1]){const d=Ct(.035,n,1.3,.7,.5,8);d.position.set(S*.12,.14,.225),x.add(d);const Q=Ct(.045,o,1.4,.9,.5,8);Q.position.set(S*.2,-.06,.18),x.add(Q)}const C=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.2,.2,-.04);const Q=Ze(.11,.3,t,4);Q.rotation.y=Math.PI/4,Q.scale.z=.55,Q.position.y=.12;const ht=Ze(.065,.2,s,4);ht.rotation.y=Math.PI/4,ht.scale.z=.5,ht.position.set(0,.1,.035),d.add(Q,ht),d.rotation.z=-S*.4,x.add(d),C.push(d)}const P=new Nt;P.position.set(0,-.14,.28);const M=Ct(.045,r,.85,.35,1.5,10);M.position.set(0,-.015,.05),P.add(M),x.add(T,m,h,y,U,w.group,P),l.add(x);const b=new Ve;b.position.set(0,-.1,.38),x.add(b);const V=[];[[-.17,.26],[.17,.26],[-.17,-.3],[.17,-.3]].forEach(([S,d],Q)=>{const ht=new Nt;ht.position.set(S,.2,d);const A=wn(.07,.08,Q<2?e:t);A.position.y=-.07;const le=Ct(.08,e,1,.65,1.15,10);le.position.set(0,-.15,.02),ht.add(A,le),V.push(ht),Q<2?l.add(ht):(ht.position.set(S,-.16,-.04),p.add(ht))});const G=new Nt;G.position.set(0,.2,-.28);const q=new Nt,j=Ct(.075,e,1,1,1.2,10);j.position.set(0,.06,-.06);const I=Ct(.06,t,1,1,1,10);I.position.set(0,.02,-.01),q.add(j,I),G.add(q),p.add(G),i.add(l);let O=0,$=0,Z=0,ut=0,et=0,_t=0,vt=0,Lt=1,gt=0,W=0,tt=!1,mt=0;const Y=new Zn;function It(S){const d=Ni.find(Q=>Q.id===S)??Ni[0];t.color.setHex(d.body),e.color.setHex(d.white),n.color.setHex(d.marking),s.color.setHex(d.ear)}function D(S){t.color.set(S.base),e.color.set(S.belly),n.color.set(S.markings),s.color.set(S.nose),w.setColors(S.eye)}function nt(S,d,Q,ht=10){return S<0||S>d?0:Math.sin(S*gi*ht)*Q*Math.exp(-(S/d)*2.2)}function J(S,d){const Q=S.t*S.tempo,ht=S.time*S.tempo,A=Qn(S.anim,Yp);Y.fire(S.micro,ht),S.micro.includes("blink")&&w.blink();const le=Y.k("glance",.4),te=Y.k("earFlick",.25),ae=A==="chomp",Qt=ae?ci(Q):0,de=A==="bury";mt=ot(mt,A==="coma"?1:0,5,d),Y.playing("earFlick",.25)?tt||(tt=!0,W=Math.random()<.5?0:1):tt=!1;const ne=Y.raw("tailTwitch",.5),$t=A==="walk"||A==="run",B=A==="run"?12:7,pe=A==="run"?.95:.7,jt=A==="happy"||S.pet>.3;let Ot=0,Et=0;if(A==="bow"){const Wt=Q%2.2;Ot=Wt<1.5?xe(Wt/.25):1-nn((Wt-1.5)/.5,.12),Et=be((Wt-1.5)/.3)*.08}de&&(Ot=xe(Q/.3));let me=-1,pt=1,lt=.25;A==="shrug"&&(Et=be(Q/.3)*.12,me=Q-.3,pt=.6,lt=.22,Q>=.9&&(Ot=Q<1.4?xe((Q-.9)/.2):1-xe((Q-1.4)/.3)));const E=A==="groom"?Q%2.4:-1,_=E>=0&&E<1.4;E>=1.4&&(me=E-1.4,pt=1,lt=.25);const L=nt(me,pt,lt),Tt=Wt=>nt(me-Wt,pt,lt);let dt=0,H=0;A==="stretch"&&(dt=Q<1.2?xe(Q/.25):1-xe((Q-1.2)/.3),H=be(Ae(Q,1.2,.8)),H=Math.min(1,H*1.6));const it=A==="sniff"?Q%2:-1,X=it>=0?Ae(it,1.2,.5):-1,k=A==="offended"?Math.max(bn(Q,.6,.4),bn(Q,1.2,.4)):0;let K=A==="sit"||A==="breathe"||A==="listen"||A==="think"||A==="offended"||_?1:0;(A==="faint"||mt>.01)&&(K=0);const R=A==="sleep"?1:0;ut=ot(ut,K,8,d),et=ot(et,R,4,d),_t=ot(_t,A==="loaf"?1:0,6,d),l.rotation.x=-.45*ut,l.position.y=.08*ut-.14*et-.14*_t-.08*Ot-.06*dt,l.position.z=.1*ut,l.scale.set(1+.08*et+.06*_t,(1-.28*et)*(1-.25*_t),1+.06*et+.04*_t),p.position.y=.36-.02*ut,p.scale.set(1+.12*ut,1-.1*ut,1);const at=A==="breathe"?S.breath:Math.sin(ht*(A==="sleep"?1.5:2.6)),st=A==="breathe"?.14:A==="sleep"?.04:.025;c.scale.set(1+st*at,.85+st*.8*at,1.3+st*at),mt>0&&c.scale.multiplyScalar(1+.15*mt);let bt=0;if(A==="loaf"){const Wt=Q/1;bt=Wt<.45?xe(Wt/.45):1-xe((Wt-.45)/.3)}f.scale.set(.92*(1+.2*bt),.62*(1+.35*bt),1.25*(1+.1*bt)),gt=ot(gt,$t?1:jt||A==="dance"?.7:A==="bow"?.5:0,8,d);const Rt=$t?B:9;p.rotation.y=Math.sin(ht*Rt)*.22*gt,p.rotation.z=Math.cos(ht*Rt)*.14*gt+Tt(.09)*.7,p.rotation.x=.35*ut;for(let Wt=0;Wt<4;Wt++){const ve=V[Wt],Re=Wt===0||Wt===3?0:Math.PI;let Se=0,Pe=0,De=0;if($t){const We=fo(S.gait,Re);Se=We.swing*pe,De=We.lift*(A==="run"?.07:.05)}if(A==="sniff"&&(Se=Math.sin(ht*B*.7+Re)*pe*.7),A==="drag"&&(Se=Math.sin(ht*3+Wt)*.25+(Wt<2?.5:-.3)),A==="fall"&&(Se=Wt<2?-1:1,Pe=(Wt%2?1:-1)*.6),ut>0&&(Se=Mt(Se,Wt>=2?-1.4:.45,ut)),et>0&&(Se=Mt(Se,Wt<2?-1.2:1.3,et),Pe=Mt(Pe,(Wt%2?1:-1)*.5,et)),_t>0&&(Se=Mt(Se,Wt<2?-1.2:1.5,_t),Pe=Mt(Pe,(Wt%2?1:-1)*.35,_t)),A==="wave"&&Wt===1&&(Se=-2.1,Pe=.75+Math.sin(ht*14)*.35),A==="dance"&&(Se=Math.sin(ht*8+Re)*.7),A==="happy"&&(Se=Math.sin(Q*9+Re)*.5),Ot>0||dt>0){const We=Math.max(Ot,dt);Se=Mt(Se,Wt<2?-1.1:.15,We)}_&&Wt===3&&(Se=-2+Math.sin(E*gi*9)*.35,Pe=.55),de&&Wt<2&&Q>.3&&(Se=-1+Math.sin(ht*gi*5+(Wt===0?0:Math.PI))*.75),mt>0&&(Se=Mt(Se,(Wt<2?-.5:.5)+.25*Math.sin(ht*1.5+Wt),mt),Pe=Mt(Pe,(Wt%2?1:-1)*.4,mt)),ve.rotation.x=ot(ve.rotation.x,Se,18,d),ve.rotation.z=ot(ve.rotation.z,Pe,18,d),ve.position.y=ot(ve.position.y,(Wt<2?.2:-.16)+De,24,d)}if(jt||A==="dance"?1:0)vt+=d*22,q.rotation.z=vt,q.rotation.y=0;else{q.rotation.z=ot(q.rotation.z,0,10,d);let Wt=$t?9:A==="tailchase"?12:2.5,ve=A==="sleep"||A==="faint"?.05:$t?.45:.25;A==="bow"?(Wt=40,ve=.5):A==="sniff"?(Wt=X>=0?24:5,ve=.35):A==="offended"?(Wt=3,ve=.15):A==="loaf"?(Wt=1.8,ve=.3):de&&(Wt=14,ve=.4),Wt+=12*le,ve+=.2*le;let Re=Math.sin(ht*Wt)*ve;ne>=0&&(Re+=Math.sin(ne*gi*2)*.5),q.rotation.y=Re}let Zt=A==="sleep"||A==="faint"?-.6:A==="drag"||A==="fall"?-.9:.2;A==="tailchase"&&(Zt=.9),A==="bow"&&(Zt=.7),A==="offended"&&(Zt=-.3),G.rotation.x=ot(G.rotation.x,Zt,8,d);const wt=A==="sleep"||A==="think"||A==="faint"||A==="offended"||A==="sniff"||S.squish>.3?0:A==="listen"||A==="sit"?.4:1;Lt=ot(Lt,wt,8,d);const Vt=$t||jt||A==="tailchase"||A==="bow"?Math.sin(ht*16)*.08:Math.sin(ht*4)*.03;P.scale.set(1,Math.max(.01,Lt),Math.max(.01,Lt)),P.rotation.x=.25+Vt;const ce=A==="listen"||A==="think"||A==="bow"?1:0,ft=A==="run"||A==="fall"||A==="drag"?1:0,oe=A==="sleep"||A==="faint"||A==="dizzy"||S.squish>.3?1:0,Ut=A==="offended"?1:Math.max(H,_t*.5);for(let Wt=0;Wt<2;Wt++){const ve=Wt===0?-1:1;let Re=-ve*(.4-.2*ce+.5*oe-.25*Ut),Se=-.1*ce+.9*ft*-1+.3*oe+.55*Ut;$t&&!ft&&(Se+=Math.sin(S.gait+Wt)*.12),(A==="happy"||A==="dance")&&(Re+=Math.sin(ht*9+Wt*Math.PI)*.12),_&&Wt===1&&(Re+=Math.sin(E*gi*9)*.15),C[Wt].rotation.z=ot(C[Wt].rotation.z,Re,10,d),C[Wt].rotation.x=ot(C[Wt].rotation.x,Se,10,d),C[Wt].rotation.z+=Tt(.17)*1.2,Wt===W&&(C[Wt].rotation.z+=-ve*.6*te,C[Wt].rotation.x+=-.35*te)}let kt=0,Bt=.45*ut,ee=0;S.glance&&A!=="offended"&&(kt+=S.glance.x*.5*(1+le),Bt+=-S.glance.y*.3*(1+le)),A==="think"&&(ee=.3,Bt-=.3),A==="listen"&&(ee=-.35,Bt-=.1),A==="dizzy"&&(ee=Math.sin(ht*6)*.35,kt=Math.cos(ht*4)*.3),A==="dance"&&(ee=Math.sin(ht*8)*.3,Bt+=Math.abs(Math.sin(ht*8))*-.2),A==="tailchase"&&(kt=-1.2),A==="happy"&&(Bt+=Math.sin(Q*9)*.1),S.pet>.05&&(Bt+=-.25*S.pet),A==="sleep"&&(Bt+=.55),A==="drag"&&(Bt-=.2),A==="sniff"&&(Bt+=.5,kt+=Math.sin(ht*gi*8)*.05,X>=0&&(Bt+=Math.abs(Math.sin(X*Math.PI*3))*.14)),_&&(ee=-.4,kt=.3,Bt+=.1),A==="offended"&&(kt=S.facing*1.1*k),A==="loaf"&&(Bt+=.12*_t),Bt-=.4*Ot+.5*dt+.35*H,ae&&(Bt+=.4+.3*Qt),de&&(Bt+=1+Math.sin(ht*gi*5)*.06),x.rotation.y=ot(x.rotation.y,kt,10,d),x.rotation.x=ot(x.rotation.x,Bt,10,d),x.rotation.z=ot(x.rotation.z,ee,10,d)+Tt(.06)*-.8,x.position.y=Mt(.74,.7,ut)-.1*et-.1*_t,x.position.z=Mt(.34,.3,ut)+.08*et+.06*_t,y.position.x=A==="sniff"?Math.sin(ht*gi*8+1)*.01:0;let Yt="open";A==="sleep"||A==="faint"||mt>.5?Yt="closed":jt||A==="dance"||A==="breathe"||ae&&Q>1.2?Yt="happy":A==="drag"||A==="fall"||A==="listen"?Yt="wide":A==="dizzy"?Yt="dizzy":S.squish>.25&&(Yt="squint"),_||H>.3||de?Yt="squint":A==="loaf"?Yt="half":A==="bow"&&(Yt="happy");const Ee=A==="offended"?k>0?{x:S.facing*.8,y:0}:{x:-S.facing*.4,y:-.2}:S.glance;w.update(d,Ee,Yt,ht);let se=jt?1.4:A==="fall"?1.6:.5;A==="bow"&&(se=1.3),A==="offended"&&(se=-.4),se=Mt(se,2.2,H),Qt>0&&(se=.5+1.8*Qt),U.scale.y=se;let he=0;$t&&(he=Math.abs(Math.sin(S.gait))*(A==="run"?.07:.03)),A==="sniff"&&(he=Math.abs(Math.sin(ht*B*.7))*.02),A==="happy"&&(he=Math.abs(Math.sin(Q*9))*.16),A==="dance"&&(he=Math.abs(Math.sin(ht*8))*.1),S.pet>.3&&(he=Math.abs(Math.sin(ht*9))*.04*S.pet),he+=Et,$=ot($,he,20,d),i.position.y=$;let Me=S.facing===1?1.05:-1.05;!$t&&A!=="tailchase"&&A!=="spin"&&(Me*=.3),A==="offended"&&(Me+=Math.PI),A==="shrug"&&S.glance&&(Me+=S.glance.x*.5*Ot),A==="spin"&&(Me=O+d*11),A==="tailchase"&&(Me=O+d*7.5),O=A==="spin"||A==="tailchase"?Me:ot(O,Me,7,d),i.rotation.y=O;let Gt=L,Jt=.4*Ot+.4*dt;A==="dance"&&(Gt=Math.sin(ht*8)*.18),A==="dizzy"&&(Gt=Math.sin(ht*5)*.12),A==="run"&&(Jt=-.08),A==="drag"&&(Gt=Math.sin(ht*2.5)*.08,Jt=-.3),A==="fall"&&(Jt=Math.sin(ht*4)*.2),A==="tailchase"&&(Jt=.1);const Kt=A==="faint"?Q<.5?0:Math.PI/2:0;Z=ot(Z,Kt,6,d),i.rotation.z=Gt+Z,i.rotation.x=Jt,A==="faint"&&Q<.5&&(i.position.y=Math.sin(Q*Math.PI*2)*.12+.02),Z>.3&&(i.position.y=.17*(Z/(Math.PI/2))),Wi(i,mt,1.05);const ie=S.squish,Te=Jn(ie,.85);i.scale.set(Te.sxz,Te.sy,Te.sxz),S.squishPoint&&ie>.01&&(i.rotation.z+=-S.squishPoint.x*.25*ie,i.rotation.x+=S.squishPoint.y*.15*ie)}return{root:i,height:1.05,colors:Ni.map(S=>({id:S.id,name:S.name})),setColor:It,applyPalette:D,update:J,mouth:b,head:x,legs:V,dispose:()=>On(i)}}const $p={id:"dog",name:"Biscuit the dog",species:"dog",personality:"enthusiastic, loyal, thinks every noise is a visitor, would do anything for a sock",defaultColor:"corgi",create:Kp},_i=[{id:"ember",name:"Ember",body:14701114,belly:16766346,wing:11876908,horn:16773590,spike:16757575},{id:"jade",name:"Jade",body:5223290,belly:15398850,wing:3115611,horn:16774880,spike:12574827},{id:"frost",name:"Frost",body:8177388,belly:15793151,wing:5087185,horn:16777215,spike:13627391},{id:"violet",name:"Violet",body:10186710,belly:16047359,wing:7293101,horn:16774118,spike:14268671}],la=Math.PI*2,Zp=["chomp","coma"];function Jp(){const i=new Nt,t=yt(_i[0].body),e=yt(_i[0].belly),n=yt(_i[0].wing,{side:An}),s=yt(_i[0].horn,{roughness:.5}),a=yt(_i[0].spike),r=yt(2761504,{roughness:.4}),o=yt(16751258,{transparent:!0,opacity:.5}),l=new Nt,c=Ct(.32,t,1,1.02,.95);c.position.y=.4;const f=Ct(.25,e,.8,1,.55);f.position.set(0,.36,.18),l.add(c,f);for(let S=0;S<3;S++){const d=Ze(.045-S*.008,.11-S*.02,a,4);d.position.set(0,.68-S*.1,-.16-S*.1),d.rotation.x=-.6,d.rotation.y=Math.PI/4,l.add(d)}const p=new Nt;p.position.set(0,.82,.1);const u=Ct(.28,t,1.05,.95,.95),g=Ct(.14,t,1.25,.7,.95);g.position.set(0,-.08,.22);const x=Ct(.1,e,1.15,.5,.8);x.position.set(0,-.13,.24);for(const S of[-1,1]){const d=Ct(.018,r,1,.8,.6,8);d.position.set(S*.05,-.04,.345),p.add(d);const Q=Ct(.05,o,1.4,.9,.5,8);Q.position.set(S*.19,-.05,.19),p.add(Q);const ht=Ze(.045,.17,s,8);ht.position.set(S*.15,.27,-.04),ht.rotation.z=-S*.5,ht.rotation.x=-.25,p.add(ht)}const T=Xe(.055,.011,r,Math.PI);T.rotation.z=Math.PI,T.position.set(0,-.165,.33),T.rotation.x=-.5,T.scale.y=.5;const m=new $n({spacing:.12,radius:.08,pupil:.052,y:.05,z:.21});p.add(u,g,x,T,m.group),l.add(p);const h=new Ve;h.position.set(0,-.1,.37),p.add(h);const y=yt(10132122,{transparent:!0,opacity:0,roughness:1}),U=Ct(.045,y,1,1,1,10);U.position.set(.05,-.04,.37),U.visible=!1,p.add(U);const w=[],C=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.17,.6,-.2);const Q=wn(.025,.2,t);Q.rotation.z=Math.PI/2,Q.position.x=S*.11;const ht=new tn(new us(.22,3),n);ht.position.set(S*.1,-.06,-.01),ht.rotation.z=S>0?-Math.PI/2:Math.PI/2,ht.scale.set(.75,1,1),d.add(Q,ht);const A=new Nt;A.position.x=S*.22;const le=wn(.02,.2,t);le.rotation.z=Math.PI/2,le.position.x=S*.1;const te=new tn(new us(.2,3),n);te.position.set(S*.08,-.07,-.01),te.rotation.z=S>0?-Math.PI/2:Math.PI/2,te.scale.set(.8,1,1),A.add(le,te),d.add(A),d.rotation.y=S*-.6,l.add(d),w.push(d),C.push(A)}const P=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.27,.42,.16);const Q=wn(.05,.1,t);Q.position.y=-.07;const ht=Ct(.055,t,1,.8,1,10);ht.position.set(0,-.15,.02),d.add(Q,ht),d.rotation.z=-S*.35,d.rotation.x=-.4,l.add(d),P.push(d)}const M=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.17,.09,.06);const Q=Ct(.1,t,1.05,.7,1.25,12);for(let ht=-1;ht<=1;ht++){const A=Ct(.035,s,1,.7,1.2,8);A.position.set(ht*.06,-.015,.11),d.add(A)}d.add(Q),l.add(d),M.push(d)}const b=new Nt;b.position.set(0,.3,-.28);const V=[];let N=b;for(let S=0;S<4;S++){const d=new Nt,Q=Ct(.09-S*.015,t,1,1,1.2,10);Q.position.z=-.06,d.add(Q),d.position.z=S===0?0:-.11,N.add(d),N=d,V.push(d)}const G=Ze(.08,.14,t,4);G.rotation.x=-Math.PI/2,G.rotation.y=Math.PI/4,G.scale.set(1,1,.45),G.position.z=-.14,N.add(G),l.add(b),i.add(l);let q=0,j=0,I=0,O=0,$=0,Z=0,ut=0,et=0,_t=0,vt=-1,Lt="",gt="",W=0;const tt=new Vi,mt=new Zn,Y=(S,d)=>{Lt!==S&&(Lt=S,tt.impulse(d))},It=S=>{gt!==S&&(gt=S,vt=0)};function D(S){const d=_i.find(Q=>Q.id===S)??_i[0];t.color.setHex(d.body),e.color.setHex(d.belly),n.color.setHex(d.wing),s.color.setHex(d.horn),a.color.setHex(d.spike)}function nt(S){t.color.set(S.base),e.color.set(S.belly),n.color.set(S.dark),s.color.set(S.light),a.color.set(S.markings),m.setColors(S.eye)}function J(S,d){const Q=S.time*S.tempo,ht=S.t*S.tempo,A=Qn(S.anim,Zp);mt.fire(S.micro,Q),S.micro.includes("blink")&&m.blink(),tt.step(d);const le=A==="chomp",te=le?ci(ht):0;W=ot(W,A==="coma"?1:0,5,d),vt>=0&&(vt+=d,vt>.6&&(vt=-1));const ae=A==="walk"||A==="run",Qt=A==="happy"||S.pet>.3,de=A==="fly",ne=S.facing===1?1:-1,$t=Math.round((Q-ht)*10),B=A==="flap"?ht%3:-1,pe=Math.floor(ht/3),jt=A==="puff"?ht%2.6:-1,Ot=Math.floor(ht/2.6),Et=A==="offended",me=A==="shrug",pt=A==="stretch";let lt=0;B>=0&&(lt=xe(B/.35)*(B<1.5?1:1-xe((B-1.5)/.3)),B>=1.8&&Y(`flap-${$t}-${pe}`,.3));const E=B>=0?bn(B,1.9,.4):0,_=B>=0?be(Ae(B,2.2,.7)):0;let L=0,Tt=0;if(jt>=0)if(jt<.3)L=.5*xe(jt/.3);else if(jt<.6)L=.5+.5*xe((jt-.3)/.3);else if(jt<1.2)L=1;else{const Pt=(jt-1.2)/.5;Tt=Pt<.12?xe(Pt/.12):1-xe((Pt-.12)/.88),Y(`puff-${$t}-${Ot}`,.35),It(`puff-${$t}-${Ot}`)}const dt=jt>=0?be(Ae(jt,1.1,.35)):0,H=Et?be(Ae(ht,.1,.4)):0;Et&&ht>=.2&&It(`off-${$t}`);const it=Et&&ht>=.5?1:0,X=Et?bn(ht,1,.4):0;me&&Y(`shrug-${$t}`,.3);const k=me&&ht>=1?nn((ht-1)/.45,.12):0,K=me&&ht>=.5&&ht<.9,R=pt?be(Ae(ht,0,.8)):0,at=pt?be(Ae(ht,.4,1)):0,st=mt.raw("glance",.4),bt=st<0?0:be(st),At=st<0?0:be((st-.15)/.85),Rt=mt.k("tailTwitch",.25);let Ht=A==="sit"||A==="breathe"||A==="listen"||A==="think"?1:0;(A==="faint"||W>.01)&&(Ht=0);const Zt=A==="sleep"?1:0;O=ot(O,Ht,8,d),$=ot($,Zt,4,d),Z=ot(Z,A==="sit"?1:0,8,d),l.position.y=-.06*O-.12*$,l.position.z=-.06*(jt>=0?be(Ae(jt,1.2,.5)):0),l.rotation.x=.1*O+.25*$-.08*k,l.scale.set(1+.06*O+.1*$,1-.08*O-.22*$+.05*at,1+.05*$);const wt=A==="breathe"?S.breath:Math.sin(Q*(A==="sleep"?1.4:2.2)),Vt=A==="breathe"?.16:A==="sleep"?.05:.03,ce=(1+.05*Z)*(1+.1*k)*(1+.06*H);c.scale.set(1+Vt*wt,1.02+Vt*.7*wt,(.95+Vt*wt)*ce),W>0&&c.scale.multiplyScalar(1+.15*W),f.scale.set(.8+Vt*wt,1,.55*ce);let ft=0,oe=0;if(ae){const Pt=Aa(S.gait);ft=Math.sin(Pt*Math.PI)*(A==="run"?.22:.14),oe=Math.sin(Pt*Math.PI*2)*.12+(Pt<.12||Pt>.88?-.12:0)}A==="happy"&&(ft=.18+Math.sin(ht*7)*.06),A==="dance"&&(ft=Math.abs(Math.sin(Q*7))*.12),A==="tailchase"&&(ft=Math.abs(Math.sin(Q*9))*.05),S.pet>.3&&(ft=.05*S.pet+Math.sin(Q*6)*.03*S.pet),B>=0&&(ft=lt*(.115+.04*Math.sin(Q*13)+.015*Math.sin(Q*31))),jt>=0&&(ft=.08*be(Ae(jt,1.2,.3))),de&&(ft=.04+Math.sin(et)*.03),j=B>=0||jt>=0?ft:ot(j,ft,18,d),ut=ot(ut,oe,22,d),i.position.y=j,_t=ot(_t,A==="happy"||S.pet>.3?1:0,6,d);const Ut=A==="happy"||A==="fall"||A==="dance"||A==="drag"||S.pet>.3?1:0;let kt=Ut?16:ae?7:A==="sleep"?0:2.2,Bt=Ut?.7:ae?.35:.18,ee=Ut?.35:.1;const Yt=B>=0&&B<1.8;Yt?(kt=9*la,Bt=1,ee=.3):de?(kt=3.2*la,Bt=1.1,ee=.65):K&&(kt=5*la,Bt=.8,ee=.3),et+=d*S.tempo*kt;const Ee=A==="sleep"?1:A==="faint"?.8:0,se=qn((S.squish-.15)*2);for(let Pt=0;Pt<2;Pt++){const St=Pt===0?-1:1,Dt=Math.sin(et)*Bt;let zt=St*(-(ee+Dt)+.9*Ee),ue=St*(-.6-.5*Ee+.3*Ut),qt=St*(-.25-Dt*.8+1.4*Ee),Xt=Yt||K||de?40:20;de&&(zt=St*(.95+Math.sin(et)*.65),ue=St*-1.2,qt=St*(.25+Math.sin(et-.7)*.45)),se>0&&(zt=Mt(zt,St*.15,se),ue=Mt(ue,St*.1,se),qt=Mt(qt,0,se),Xt=30),at>0&&(zt=Mt(zt,St*.15,at),ue=Mt(ue,0,at),qt=Mt(qt,0,at)),k>0&&(zt=Mt(zt,St*.3,k),ue=Mt(ue,St*-.25,k),qt=Mt(qt,St*-.1,k)),Et&&(zt=St*.25,ue=St*1.25,qt=St*.9,it&&Pt===1&&(zt=1.5,ue=.3,qt=.4),Xt=14),w[Pt].rotation.z=ot(w[Pt].rotation.z,zt,Xt,d),w[Pt].rotation.y=ot(w[Pt].rotation.y,ue,10,d),C[Pt].rotation.z=ot(C[Pt].rotation.z,qt,Xt,d)}for(let Pt=0;Pt<2;Pt++){const St=Pt===0?-1:1;let Dt=St*.1,zt=-.4;A==="fall"&&(Dt=St*1.6,zt=Math.sin(Q*12+Pt)*.5),A==="drag"&&(Dt=St*.9,zt=Math.sin(Q*3+Pt)*.2-.2),(A==="happy"||_t>.5)&&(Dt=St*(.5+Math.sin(Q*10+Pt*Math.PI)*.25)),A==="dance"&&(Dt=St*(.8+Math.sin(Q*7+Pt*Math.PI)*.6),zt=-.6),A==="wave"&&Pt===1&&(Dt=2.4+Math.sin(Q*14)*.35,zt=-.3),A==="sleep"&&(Dt=-St*.15,zt=-.9),A==="think"&&Pt===1&&(Dt=-1.1,zt=-1.6),de&&(Dt=St*.25,zt=-.9),B>=0&&(lt>0&&(Dt=St*(.1+.4*lt)),_>0&&Pt===1&&(Dt=-.6*_+Math.sin(Q*la*4.5)*.35*_,zt=-1.3*_)),Et&&(Dt=St*.9,zt=-1.4),k>0&&(Dt=Mt(Dt,St*.85,k),zt=Mt(zt,-.1,k)),at>0&&(Dt=Mt(Dt,St*1.3,at),zt=Mt(zt,-.2,at)),P[Pt].rotation.z=ot(P[Pt].rotation.z,Dt,16,d),P[Pt].rotation.x=ot(P[Pt].rotation.x,zt,16,d)}for(let Pt=0;Pt<2;Pt++){const St=Pt===0?-1:1;let Dt=0,zt=0,ue=.09;ae&&(Dt=-.6*(j/.2)),(A==="drag"||A==="happy"||_t>.5)&&(Dt=-.7+Math.sin(Q*4+Pt)*.1),A==="fall"&&(Dt=-1.1,zt=St*.6),O>0&&(Dt=Mt(Dt,-1.2,O),zt=Mt(zt,St*.5,O),ue=Mt(ue,.15,O)),$>0&&(Dt=Mt(Dt,-1.3,$),zt=Mt(zt,St*.3,$)),A==="dance"&&(Dt=Math.sin(Q*7+Pt*Math.PI)*.6),lt>0&&(Dt=-.8*lt),de&&(Dt=-1.2+Math.sin(Q*2+Pt)*.08),k>0&&(zt=Mt(zt,St*.3,k)),W>0&&(Dt=Mt(Dt,-.9+.2*Math.sin(Q*1.5+Pt),W),zt=Mt(zt,St*.4,W)),M[Pt].rotation.x=ot(M[Pt].rotation.x,Dt,16,d),M[Pt].rotation.z=ot(M[Pt].rotation.z,zt,16,d),M[Pt].position.y=ue}const he=Qt||A==="dance"?9:ae?6:A==="tailchase"?10:1.8,Me=Qt||A==="tailchase"?.5:ae?.3:.18,Gt=A==="sleep"?1:.6*Z,Jt=A==="drag"||A==="fall"||de?1:0;for(let Pt=0;Pt<V.length;Pt++){const St=V[Pt],Dt=Math.sin(Q*he-Pt*.7)*Me*(Pt===0?.5:1)*.6+Gt*.55,zt=Pt===0?-.15+.5*Jt:.18-.08*Gt+.12*Jt;St.rotation.y=ot(St.rotation.y,Dt,12,d),St.rotation.x=ot(St.rotation.x,zt,8,d)}V[3].rotation.z=Rt*.6,G.rotation.z=Rt*.9;let Kt=0,ie=-.25*$-.17*Z,Te=0,Wt=10;S.glance&&(Kt+=S.glance.x*(.5+.5*At),ie+=-S.glance.y*(.3+.3*At),Wt+=20*At),A==="think"&&(Te=.3,ie-=.3),A==="listen"&&(Te=-.3,ie-=.1),A==="dizzy"&&(Te=Math.sin(Q*6)*.35,Kt=Math.cos(Q*4)*.3),A==="dance"&&(Te=Math.sin(Q*7)*.3,ie+=Math.abs(Math.sin(Q*7))*-.15),A==="tailchase"&&(Kt=-1.2),de&&(ie+=-.2),A==="sleep"&&(ie+=.55),A==="happy"&&(ie+=-.1+Math.sin(ht*7)*.08),S.pet>.05&&(ie+=-.25*S.pet),A==="drag"&&(ie-=.15),ae&&(ie+=-ut*.6),B>=0&&(Yt&&(ie+=-.15*lt+Math.sin(Q*13)*.05*lt,Te=Math.sin(Q*9)*.06*lt),E>0&&(Kt=Mt(Kt,-q,E),ie=Mt(ie,-.1,E),Wt=30),_>0&&(ie+=.25*_)),jt>=0&&(ie+=-.5*L+.6*Tt,Te=.08*L,Wt=Tt>0?45:14),Et&&(ie+=-.3*H+.1*it,Kt=it?-ne*.2:0,X>0&&(Kt=Mt(Kt,ne*1.3,X),ie=Mt(ie,-.05,X),Wt=30)),k>0&&(ie=Mt(ie,-.3,k),Kt=Mt(Kt,ne*.25,k)),pt&&(ie+=-.4*R+.1*at,Te=ne*.1*at),le&&(ie+=.35+.3*te,ht>1&&It(`chomp-${$t}`)),p.rotation.y=ot(p.rotation.y,Kt,Wt,d),p.rotation.x=ot(p.rotation.x,ie,Wt,d),p.rotation.z=ot(p.rotation.z,Te,Wt,d),p.position.y=Mt(.82,.78,O)-.12*$,p.position.z=.1+.12*$,x.scale.y=.5*(1-.35*L),x.position.y=-.13+.02*L,g.scale.set(1.25,.7*(1-.15*L),.95),u.scale.set(1.05*(1+.1*dt+.04*H),.95,.95);let ve="open";A==="sleep"||A==="faint"||W>.5?ve="closed":Qt||A==="dance"||A==="breathe"||le&&ht>1.2?ve="happy":A==="drag"||A==="fall"||A==="listen"?ve="wide":A==="dizzy"?ve="dizzy":S.squish>.25&&(ve="squint"),Yt&&(ve="squint"),jt>=0&&(ve=Ae(jt,1.15,.35)>=0?"closed":jt>.3&&jt<1.2?"squint":"open"),Et&&(ve="squint"),pt&&(ve=R>.4?"closed":ht<1.4?"half":"open");const Re=Math.max(E,X);let Se=S.glance?{x:S.glance.x*(1+.6*bt),y:S.glance.y*(1+.6*bt)}:null;Re>0&&(Se={x:Mt(Se?.x??0,0,Re),y:Mt(Se?.y??0,0,Re)}),m.update(d,Se,ve,Q);let Pe=Qt||A==="dance"?1.4:A==="fall"?1.7:.5;R>0&&(Pe=.5+1.7*R),Tt>0&&(Pe=.5+1.2*Tt),k>0&&(Pe=Mt(Pe,1.1,k)),te>0&&(Pe=.5+1.8*te),T.scale.y=Pe,T.scale.x=A==="fall"?.6:1;const De=Math.max(mt.raw("smokePuff",.6),vt>=0?vt/.6:-1);De>=0?(U.visible=!0,U.scale.setScalar(.5+1.5*De),U.position.set(.05+.02*De,-.04+.1*De,.37+.04*De),y.opacity=.45*(1-De)):U.visible=!1;let We=S.facing===1?1.05:-1.05;!ae&&!de&&A!=="tailchase"&&A!=="spin"&&(We*=.3),A==="spin"&&(We=q+d*11),A==="tailchase"&&(We=q+d*7),it&&(We+=Math.PI*ne),We=Mt(We,0,Re),q=A==="spin"||A==="tailchase"?We:ot(q,We,7,d),i.rotation.y=q;let ge=0,v=0;A==="dance"&&(ge=Math.sin(Q*7)*.2),A==="dizzy"&&(ge=Math.sin(Q*5)*.12),A==="happy"&&(ge=Math.sin(Q*3)*.06),A==="drag"&&(ge=Math.sin(Q*2.5)*.08,v=-.2),A==="fall"&&(v=Math.sin(Q*4)*.25),ae&&(v=-ut*.5),de&&(v=.3+Math.sin(et)*.05,ge=Math.sin(Q*1.7)*.08),Yt&&(ge=Math.sin(Q*11)*.05*lt,v=-.08*lt),jt>=0&&(v=-.12*L+.15*Tt),k>0&&(v=Mt(v,-.1,k));const z=A==="faint"?ht<.5?0:Math.PI/2:0;I=ot(I,z,6,d),i.rotation.z=ge+I,i.rotation.x=v,A==="faint"&&ht<.5&&(i.position.y=Math.sin(ht*Math.PI*2)*.12+.02),I>.3&&(i.position.y=.3*(I/(Math.PI/2))),Wi(i,W,1.1);const ct=Jn(S.squish,.85),rt=1+.1*lt,F=ct.sxz*tt.sxz*(1-ut*.6)/Math.sqrt(rt),Ft=ct.sy*tt.sy*(1+ut)*rt;i.scale.set(F,Ft,F),S.squishPoint&&S.squish>.01&&(i.rotation.z+=-S.squishPoint.x*.25*S.squish,i.rotation.x+=S.squishPoint.y*.15*S.squish)}return{root:i,height:1.1,colors:_i.map(S=>({id:S.id,name:S.name})),setColor:D,applyPalette:nt,update:J,mouth:h,head:p,dispose:()=>On(i)}}const Qp={id:"dragon",name:"Pip the dragon",species:"dragon",personality:"tiny, proud, sneezes sparks, believes it is enormous",defaultColor:"ember",create:Jp},Mi=[{id:"yellow",name:"Rubber yellow",body:16765503,head:16765503,wing:16105505,bill:16747050,feet:16747050,ring:!1},{id:"white",name:"Farm white",body:16513006,head:16513006,wing:15327954,bill:16752704,feet:16752704,ring:!1},{id:"mallard",name:"Mallard",body:9202250,head:3116891,wing:7163960,bill:15909949,feet:16747050,ring:!0},{id:"pink",name:"Bubblegum",body:16754888,head:16754888,wing:16093110,bill:16747050,feet:16747050,ring:!1}],gn=Math.PI*2,jp=["chomp","coma"];function tm(){const i=new Nt,t=yt(Mi[0].body,{roughness:.45}),e=yt(Mi[0].head,{roughness:.45}),n=yt(Mi[0].wing,{roughness:.5}),s=yt(Mi[0].bill,{roughness:.35}),a=yt(Mi[0].feet,{roughness:.6}),r=yt(3811874),o=yt(16777215),l=new Nt,c=Ct(.32,t,1,.86,1.08);c.position.y=.42,l.add(c);const f=new Nt;f.position.set(0,.46,-.24);const p=Ze(.12,.34,t,8);p.scale.set(1,1,.45),p.rotation.x=-1.05,p.position.set(0,.1,-.1),f.add(p),l.add(f);const u=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.24,.5,0);const J=Ct(.17,n,.32,.75,1,14);J.position.set(D*.04,-.1,-.03),J.rotation.x=.35,nt.add(J),nt.rotation.z=D*.05,l.add(nt),u.push(nt)}const g=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.12,.18,.03);const J=Ye(.028,.03,.18,a,8);J.position.y=-.09;const S=Ze(.11,.2,a,3);S.rotation.x=Math.PI/2,S.rotation.y=Math.PI,S.scale.set(1,1,.22),S.position.set(0,-.165,.07),nt.add(J,S),l.add(nt),g.push(nt)}const x=new Nt;x.position.set(0,.78,.1);const T=Ct(.27,e,1,.98,.98),m=Xe(.17,.035,o);m.rotation.x=Math.PI/2,m.position.set(0,-.2,.02),m.visible=!1;const h=new Nt;h.position.set(0,-.04,.2);const y=Ct(.12,s,1.25,.34,1.05,16);y.position.set(0,.01,.08);const U=yt(13198618);for(const D of[-1,1]){const nt=Ct(.014,U,1,.7,1,6);nt.position.set(D*.045,.045,.14),h.add(nt)}const w=Xe(.085,.009,r,Math.PI);w.rotation.z=Math.PI,w.rotation.x=.3,w.position.set(0,-.015,.165),w.scale.set(1,.4,1);const C=new Nt,P=Ct(.1,s,1.2,.26,1,16);P.position.set(0,-.015,.07);const M=Ct(.045,yt(15229818),1,.4,1.2,8);M.position.set(0,-.005,.07),C.add(P,M),C.position.y=-.02,h.add(y,w,C);const b=new $n({spacing:.11,radius:.062,pupil:.042,color:1972760,y:.06,z:.215}),V=yt(16751270,{transparent:!0,opacity:.6});for(const D of[-1,1]){const nt=Ct(.045,V,1.4,.9,.5,8);nt.position.set(D*.185,-.03,.17),x.add(nt)}const N=Ze(.045,.12,e,8);N.position.set(.02,.28,-.03),N.rotation.z=-.5,N.rotation.x=-.3,x.add(T,m,h,b.group,N),i.add(l,x);const G=new Ve;G.position.set(0,-.04,.4),x.add(G);let q=0,j=0,I=0,O=0,$=0,Z=0,ut=0,et=0,_t=0,vt="",Lt=0;const gt=new Vi,W=new Zn,tt=(D,nt)=>{vt!==D&&(vt=D,gt.impulse(nt))};function mt(D){const nt=Mi.find(J=>J.id===D)??Mi[0];t.color.setHex(nt.body),e.color.setHex(nt.head),n.color.setHex(nt.wing),s.color.setHex(nt.bill),a.color.setHex(nt.feet),m.visible=nt.ring}function Y(D){t.color.set(D.base),e.color.set(D.base),n.color.set(D.markings),s.color.set(D.beak??D.nose),a.color.set(D.feet??D.nose),m.visible=!1,b.setColors(D.eye)}function It(D,nt){const J=D.time*D.tempo,S=D.t*D.tempo,d=Qn(D.anim,jp),Q=d==="stare",ht=d==="chomp",A=ht?ci(S):0;Lt=ot(Lt,d==="coma"?1:0,5,nt),W.fire(D.micro,J),D.micro.includes("blink")&&!Q&&b.blink(),b.blinkEnabled=!Q,gt.step(nt);const le=d==="walk"||d==="run",te=d==="run"?12:7,ae=Math.sin(D.gait),Qt=d==="happy"||D.pet>.3,de=d==="fall"||d==="drag",ne=d==="fly",$t=D.facing===1?1:-1,B=Math.round((J-S)*10),pe=d==="groom"?S%3:-1,jt=d==="peck"?S%3.4:-1,Ot=d==="flap"?S%2:-1,Et=d==="offended",me=d==="shrug",pt=d==="stretch",lt=pe<0?0:pe<2.1?xe(pe/.3):1-xe((pe-2.1)/.4),E=Ae(pe,2,.5),_=jt<0?0:jt<1.8?xe(jt/.35):1-nn((jt-1.8)/.45,.12),L=Ae(jt,2.2,.7),Tt=Ot<0?0:be(Ae(Ot,.2,.4)),dt=Ot<0?0:Math.min(0,Os(Ot,.03,.17,.4)),H=Ot<0?0:bn(Ot,.9,.5),it=Ot>=0&&Ot<.9;Ot>=.6&&tt(`flap-${B}-${Math.floor(S/2)}`,.3);const X=Et&&S<.7,k=Et&&S>=.7;me&&tt(`shrug-${B}`,.3);const K=me&&S>=1?nn((S-1)/.35,.12):0,R=pt?1-xe(S/.4):0,at=pt?be(Ae(S,.4,.5)):0,st=pt?be(Ae(S,.9,.5)):0,bt=W.raw("glance",.3),At=bt<0?0:bt<.15?xe(bt/.15):1-xe((bt-.55)/.45),Rt=W.raw("tailTwitch",.5),Ht=W.k("feather",.4);let Zt=d==="sit"||d==="breathe"||d==="listen"||d==="think"?1:0;(d==="faint"||Lt>.01)&&(Zt=0),O=ot(O,Zt,8,nt),$=ot($,d==="sleep"?1:0,4,nt),Z=ot(Z,d==="loaf"?1:0,6,nt);let wt=-.12*O-.16*$-.2*Z+.15*dt,Vt=1+.06*O+.1*$,ce=1-.05*O-.14*$,ft=1+.04*O+.06*$;Vt=Mt(Vt,1.08,Z),ce=Mt(ce,1.08,Z),ft=Mt(ft,1.08,Z),ft*=1+.06*H;const oe=1+.05*Ht;if(Q&&(wt=-.08,ce=.9),l.position.y=wt,l.scale.set(Vt*oe,ce*oe,ft*oe),l.rotation.x=.1*O,x.position.set(0,Mt(.78,.64,O)-.3*$-.14*Z+.15*dt-(Q?.08:0),.1-.04*$),Q)c.scale.set(1,.86,1.08);else{const ge=d==="breathe"?D.breath:Math.sin(J*(d==="sleep"?1.5:2.6)),v=d==="breathe"?.14:d==="sleep"?.04:.02;c.scale.set(1+v*ge,.86+v*.7*ge,1.08+v*ge)}Lt>0&&c.scale.multiplyScalar(1+.15*Lt);for(let ge=0;ge<2;ge++){const v=g[ge],z=ge===0?0:Math.PI;let ct=0,rt=0,F=.18,Ft=18;le&&(ct=Math.sin(D.gait+z)*(d==="run"?.9:.6),F=.18+Math.max(0,Math.cos(D.gait+z))*.05),d==="drag"&&(ct=.35+Math.sin(J*3+ge*2)*.2),d==="fall"&&(ct=-.5+Math.sin(J*18+z)*.5,rt=(ge===0?-1:1)*.5),d==="dance"&&(ct=Math.sin(J*8+z)*.5),_>0&&(ct=Mt(ct,Math.sin(J*gn*5+z)*.8,_),Ft=30),Ot>=0&&(ct=Mt(ct,-.6,Tt)-dt*.8),ne&&(ct=-1.1+Math.sin(J*3+z)*.08,F=.2,Ft=12),Q&&(ct=.35),K>0&&ge===0&&(ct=Mt(ct,-.5,K)),O>.01&&(ct=Mt(ct,1.3,O),F=Mt(F,.14,O)),$>.01&&(ct=Mt(ct,1.5,$),F=Mt(F,.14,$)),Z>.01&&(ct=Mt(ct,1.5,Z),F=Mt(F,.12,Z)),Lt>0&&(ct=Mt(ct,-.6+.25*Math.sin(J*1.5+ge),Lt),rt=Mt(rt,(ge===0?-1:1)*.4,Lt)),v.rotation.x=ot(v.rotation.x,ct,Ft,nt),v.rotation.z=ot(v.rotation.z,rt,Ft,nt),v.position.y=F}for(let ge=0;ge<2;ge++){const v=ge===0?-1:1;let z=v*.05,ct=0,rt=16;Qt&&(z=v*(.5+Math.abs(Math.sin(J*12))*.9)),d==="dance"&&(z=v*(.6+Math.sin(J*8+ge*Math.PI)*.5)),de&&(z=v*(1+Math.sin(J*26+ge)*.8)),(d==="spin"||d==="tailchase")&&(z=v*.8),d==="wave"&&ge===1&&(z=2.4+Math.sin(J*12)*.35,ct=.2),(d==="listen"||d==="think")&&(z=v*0),pe>=0&&ge===($t===1?1:0)&&(z=v*.5*lt),_>0&&(z=v*.35*_),it&&(z=v*(.9+Math.sin(J*gn*10)*.8),rt=40),ne&&(z=v*(1.85+Math.sin(J*gn*5)*.95),ct=-.25,rt=45),X&&(z=v*.5,ct=.35),me&&(S>=.6&&S<1&&(z=v*.6),K>0&&(z=ge===1?2.2*K:-1*K,ct=ge===1?.2:0,rt=30)),pt&&(ge===0?z=Mt(z,-2.4,at):z=Mt(z,2.4,st)),Q&&(z=v*0),$>.01&&(z=Mt(z,0,$)),Z>.01&&(z=Mt(z,0,Z)),u[ge].rotation.z=ot(u[ge].rotation.z,z,rt,nt),u[ge].rotation.x=ot(u[ge].rotation.x,ct,rt,nt)}const Ut=Qt||d==="dance"?12:le?te:2,kt=Qt?.35:d==="dance"?.3:le?.18:.06;let Bt=Math.sin(J*Ut)*kt;E>=0&&(Bt=Math.sin(E*gn*3)*.5),_>0&&(Bt=Mt(Bt,Math.sin(J*gn*5)*.35,_)),k&&(Bt=Math.sin(J*gn*6)*.45),Q&&(Bt=0),Rt>=0&&(Bt+=Math.sin(Rt*gn*3)*.4*(1-.5*Rt)),f.rotation.z=Bt,f.rotation.x=-.15*$+.2*O-.2*Z+(d==="tailchase"?Math.sin(J*10)*.3:0);let ee=0,Yt=0,Ee=0,se=0,he=10;D.glance&&!Q&&(ee=D.glance.x*(.45+.4*At),Yt=-D.glance.y*(.3+.25*At),he+=50*At),le&&(se=Math.sin(D.gait*2)*(d==="run"?.05:.035),Yt+=Math.sin(D.gait*2+1)*.08,Ee-=et),d==="think"&&(Ee=.3,Yt=-.35,ee=.2),d==="listen"&&(Ee=-.35,Yt=-.2),d==="dizzy"&&(Ee=Math.sin(J*6)*.4,ee=Math.cos(J*4)*.35),d==="dance"&&(Ee=Math.sin(J*8)*.3,Yt=Math.abs(Math.sin(J*8))*-.15),d==="happy"&&(Yt=Math.sin(S*9)*.15-.1),d==="tailchase"&&(ee=-1),d==="drag"&&(Yt=.2),d==="fall"&&(Yt=-.3+Math.sin(J*10)*.1),D.pet>.05&&(Yt+=-.25*D.pet,Ee+=Math.sin(J*6)*.15*D.pet),pe>=0&&(ee=Mt(ee,$t*2.1,lt),Yt=Mt(Yt,.55,lt),Ee=Mt(Ee,$t*.15,lt),se=-.08*lt),jt>=0&&(Yt=Mt(Yt,.3,_),L>=0&&(Yt=Math.max(0,Math.sin(L*Math.PI*3))*.9,he=40)),Q&&(ee=0,Yt=0,Ee=0,he=40),Ot>=0&&(Yt+=-.1*Tt,H>0&&(ee=Mt(ee,-q,H),Yt=Mt(Yt,-.15,H),he=30)),Z>.01&&(Yt=Mt(Yt,.4,Z),ee=Mt(ee,$t*.6,Z)),Et&&(X?Yt+=.15+Math.sin(J*gn*4)*.03:(ee=-$t*.4,Yt-=.1)),K>0&&(ee=Mt(ee,.3,K),Yt=Mt(Yt,-.1,K)),pt&&(ee=Mt(ee,$t*1.2,R),Yt=Mt(Yt,.3,R),Ee+=-.2*at+.2*st),ht&&(Yt+=.45+.35*A),x.rotation.y=ot(x.rotation.y,ee,he,nt),x.rotation.x=ot(x.rotation.x,Yt+.55*$,he,nt),x.rotation.z=ot(x.rotation.z,Ee,he,nt),x.position.z+=se;let Me="open";d==="sleep"||d==="faint"||Lt>.5?Me="closed":Qt||d==="dance"||d==="breathe"||ht&&S>1.2?Me="happy":de||d==="listen"?Me="wide":d==="dizzy"?Me="dizzy":D.squish>.25&&(Me="squint"),pe>=0&&(Me="half"),it&&(Me="wide"),Z>.5&&(Me="half"),Et&&(Me="squint"),K>0&&(Me="squint"),pt&&S<.5&&(Me="half"),Q&&(Me="open");let Gt=D.glance?{x:D.glance.x*(1+.5*At),y:D.glance.y*(1+.5*At)}:null;H>0&&(Gt={x:Mt(Gt?.x??0,0,H),y:Mt(Gt?.y??0,0,H)}),b.update(nt,Gt,Me,J);let Jt=0,Kt=14;de?Jt=.6+Math.sin(J*20)*.15:d==="happy"?Jt=.35:d==="dance"?Jt=.2+Math.abs(Math.sin(J*8))*.15:d==="dizzy"&&(Jt=.15),pe>=0&&pe<2&&(Jt=(.15+Math.sin(J*gn*6)*.15)*lt,Kt=40),L>=0&&(Jt=Math.max(0,Math.sin(L*Math.PI*3))*.25),X&&(Jt=.5+Math.sin(J*gn*4)*.2,Kt=40),pt&&S<.5&&(Jt=.3*R),A>0&&(Jt=.55*A,Kt=30),ut=ot(ut,Jt,Kt,nt),C.rotation.x=ut,w.visible=ut<.1;let ie=0;le&&(ie=Math.abs(Math.sin(D.gait))*(d==="run"?.06:.025)),d==="happy"&&(ie=Math.abs(Math.sin(S*9))*.16),d==="dance"&&(ie=Math.abs(Math.sin(J*8))*.1),D.pet>.3&&(ie=Math.abs(Math.sin(J*7))*.03),Ot>=0&&(ie=.15*Tt),ne&&(ie=.05+Math.sin(J*gn*5)*.025),j=Ot>=0||Q?ie:ot(j,ie,20,nt),i.position.y=j;let Te=D.facing===1?1.05:-1.05;!le&&!ne&&d!=="tailchase"&&d!=="spin"&&(Te*=.3),d==="spin"&&(Te=q+nt*11),d==="tailchase"&&(Te=q+nt*7),k&&(Te+=Math.PI*$t),Te=Mt(Te,0,H),q=d==="spin"||d==="tailchase"?Te:ot(q,Te,7,nt),i.rotation.y=q;let Wt=0,ve=0;le&&(Wt=ae*(d==="run"?.1:.15)),d==="dance"&&(Wt=Math.sin(J*8)*.2),d==="dizzy"&&(Wt=Math.sin(J*5)*.14),d==="drag"&&(Wt=Math.sin(J*2.5)*.1,ve=-.3),d==="fall"&&(ve=Math.sin(J*4)*.25,Wt=Math.cos(J*3)*.15),d==="run"&&(ve=.12),ne&&(ve=.28+Math.sin(J*gn*5)*.04,Wt=Math.sin(J*2.2)*.06),D.pet>.3&&(Wt=Math.sin(J*7)*.08*D.pet),Et&&(ve=X?.25:.05),Q&&(ve=.1),Ot>=0&&(ve=-.1*H),et=ot(et,Wt,14,nt),_t=ot(_t,ve,10,nt),jt>=0&&(_t=1.22*_),me&&(S<.6?et=Math.sin(S*gn*2.5)*.35*(1-S/.6):S<1&&(et=Math.sin(J*gn*14)*.08));const Re=d==="faint"?S<.5?0:Math.PI/2:0;I=ot(I,Re,6,nt),i.rotation.z=et+I,i.rotation.x=_t,d==="faint"&&S<.5&&(i.position.y=Math.sin(S*Math.PI*2)*.12+.02),I>.3&&(i.position.y=.1*(I/(Math.PI/2))),Wi(i,Lt,1.08);const Se=Jn(D.squish,.85),Pe=1+.1*Tt,De=Se.sxz*gt.sxz/Math.sqrt(Pe),We=Se.sy*gt.sy*Pe;i.scale.set(De,We,De),D.squishPoint&&D.squish>.01&&(i.rotation.z+=-D.squishPoint.x*.25*D.squish,i.rotation.x+=D.squishPoint.y*.15*D.squish)}return{root:i,height:1.08,colors:Mi.map(D=>({id:D.id,name:D.name})),setColor:mt,applyPalette:Y,update:It,mouth:G,head:x,dispose:()=>On(i)}}const em={id:"duck",name:"Gerald the duck",species:"duck",personality:"easily startled, very loud about it, convinced it is a ninja",defaultColor:"yellow",create:tm},ai=[{id:"classic",name:"Classic",body:2303278,head:2303278,belly:16514039,face:16514039,beak:16751150,feet:16751150,patch:0},{id:"emperor",name:"Emperor",body:2040368,head:1382175,belly:16513002,face:16513002,beak:15769664,feet:2895674,patch:16762426},{id:"blue",name:"Little blue",body:5139087,head:5139087,belly:16054267,face:16054267,beak:4869978,feet:14268064,patch:0},{id:"chick",name:"Fluffy chick",body:12041414,head:3816775,belly:14080738,face:16185074,beak:3816775,feet:3816775,patch:0}],Tn=Math.PI*2,nm=["chomp","coma"];function im(){const i=new Nt,t=yt(ai[0].body,{roughness:.55}),e=yt(ai[0].head,{roughness:.55}),n=yt(ai[0].belly,{roughness:.6}),s=yt(ai[0].face,{roughness:.6}),a=yt(ai[0].beak,{roughness:.4}),r=yt(ai[0].feet,{roughness:.6}),o=yt(16762426,{roughness:.6}),l=new Nt,c=Ct(.33,t,1,1.25,.95,32);c.position.y=.45;const f=Ct(.26,n,.86,1.18,.5,32);f.position.set(0,.42,.2);const p=Ze(.07,.18,t,6);p.rotation.x=-1.9,p.position.set(0,.16,-.3),l.add(c,f,p);const u=new Nt;u.position.set(0,.8,.02);const g=Ct(.245,e,1,1,1,28),x=Ct(.17,s,1.2,.95,.42,28);x.position.set(0,-.03,.19);const T=new Nt;T.position.set(0,-.07,.25);const m=Ze(.05,.15,a,10);m.rotation.x=Math.PI/2,m.scale.set(1.1,1,.7),m.position.z=.07;const h=Ze(.04,.12,a,10);h.rotation.x=Math.PI/2,h.scale.set(1,1,.5),h.position.set(0,-.025,.055),T.add(m,h);const y=new $n({spacing:.08,radius:.047,pupil:.032,color:1710623,y:.02,z:.235}),U=yt(16751270,{transparent:!0,opacity:.6});for(const D of[-1,1]){const nt=Ct(.04,U,1.3,.9,.5,8);nt.position.set(D*.13,-.07,.21),u.add(nt)}const w=[];for(const D of[-1,1]){const nt=Ct(.09,o,.55,1,.7,10);nt.position.set(D*.2,-.1,.06),nt.rotation.z=D*.4,nt.visible=!1,u.add(nt),w.push(nt)}u.add(g,x,T,y.group),l.add(u);const C=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.29,.62,0);const J=Ct(.17,t,.26,1,.55,14);J.position.set(D*.03,-.17,0),nt.add(J),nt.rotation.z=D*.2,l.add(nt),C.push(nt)}const P=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.11,.07,.06);const J=Ze(.1,.2,r,3);J.rotation.x=Math.PI/2,J.rotation.y=Math.PI,J.scale.set(1.1,1,.3),J.position.set(0,-.04,.08),nt.add(J),l.add(nt),P.push(nt)}const M=.47,b=new Nt;b.position.y=M,b.add(l),i.add(b);const V=new Ve;V.position.set(0,-.07,.41),u.add(V);let N=0,G=0,q=0,j=0,I=0,O=0,$=0,Z=0,ut=0;const et=new Zn,_t=new Vi;let vt=0,Lt=0,gt=0,W=0,tt=0;function mt(D){const nt=ai.find(J=>J.id===D)??ai[0];t.color.setHex(nt.body),e.color.setHex(nt.head),n.color.setHex(nt.belly),s.color.setHex(nt.face),a.color.setHex(nt.beak),r.color.setHex(nt.feet),nt.patch&&o.color.setHex(nt.patch);for(const J of w)J.visible=nt.patch!==0}function Y(D){t.color.set(D.base),e.color.set(D.base),n.color.set(D.belly),s.color.set(D.belly),a.color.set(D.beak??D.nose),r.color.set(D.feet??D.nose);for(const nt of w)nt.visible=!1;y.setColors(D.eye)}function It(D,nt){const J=D.time*D.tempo,S=D.t*D.tempo,d=Qn(D.anim,nm);et.fire(D.micro,J),D.micro.includes("blink")&&y.blink(.16);const Q=d==="chomp",ht=Q?ci(S):0;W=ot(W,d==="coma"?1:0,5,nt);const A=(Ut,kt=0)=>kt>0?Math.floor((S-Ut)/kt)>Math.floor((tt-Ut)/kt):tt<Ut&&S>=Ut,le=d==="walk",te=d==="run",ae=d==="slide"&&S>=1,Qt=d==="happy"||D.pet>.3,de=d==="fall"||d==="drag",ne=S%2.8,$t=S%2,B=et.k("glance",.4),pe=et.k("shiver",.3),jt=et.k("feather",.6),Ot=Math.max(0,et.raw("feather",.6)),Et=D.squish;_t.step(nt),j=ot(j,te||ae?1:0,ae?14:6,nt);let me=d==="sit"||d==="breathe"||d==="think"?1:0;if((d==="faint"||W>.01)&&(me=0),I=ot(I,me,6,nt),O=ot(O,d==="sleep"?1:0,4,nt),vt=ot(vt,d==="shiver"?1:0,8,nt),gt=ot(gt,d==="offended"&&S>.7?Math.PI:0,3,nt),d==="tumble")Lt+=nt*9;else{const Ut=Math.round(Lt/Tn)*Tn;Lt=ot(Lt,Ut,8,nt),Math.abs(Lt-Ut)<.001&&(Lt=0)}const pt=d==="idle"&&J%10<.4?be(J%10/.4):0;let lt=-.05*pt;d==="flap"&&(lt+=.35*be(Ae($t,.6,.4))),d==="shrug"&&(lt+=.3*be(Ae(S,1,.4))),d==="slide"&&(lt+=-.15*xe(S/.4)*(1-j)),d==="offended"&&S>.7&&(lt+=-.08*xe((S-.7)/.5)),d==="shiver"&&(lt+=.1*vt);const E=1.3*j+.4*I+.12*O+lt;l.rotation.x=E,l.position.y=-M+.2*j+.03*I-.04*O,l.position.z=-.1*j-.06*I,l.scale.set(1+.05*O+.1*vt+.03*pt,1-.08*O+.1*vt,1+.04*O+.1*vt+.03*pt);const _=d==="breathe"?D.breath:Math.sin(J*(d==="sleep"?1.4:2.2)),L=d==="breathe"?.12:d==="sleep"?.035:.018;c.scale.set(1+L*_,1.25+L*.6*_,.95+L*_),W>0&&c.scale.multiplyScalar(1+.15*W);for(let Ut=0;Ut<2;Ut++){const kt=P[Ut],Bt=Ut===0?0:Math.PI;let ee=0,Yt=0,Ee=.07;le&&(ee=Math.sin(D.gait+Bt)*.35,Ee=.07+Math.max(0,Math.cos(D.gait+Bt))*.035),d==="drag"&&(ee=.45+Math.sin(J*3+Ut*2)*.2),d==="fall"&&(ee=-.4+Math.sin(J*16+Bt)*.4,Yt=(Ut===0?-1:1)*.45),d==="dance"&&(ee=Math.sin(J*8+Bt)*.4),d==="slide"&&S>=.4&&S<.9&&(ee=Math.sin((S-.4)*Tn*6+Bt)*.35,Ee=.07+Math.max(0,Math.cos((S-.4)*Tn*6+Bt))*.03),d==="flap"&&$t>.2&&$t<.6&&(ee=.5),d==="tumble"&&(Yt=(Ut===0?-1:1)*.5,ee=-.4),ee=Mt(ee,1.2,j),ee=Mt(ee,.9,I),W>0&&(ee=Mt(ee,-.7+.25*Math.sin(J*1.5+Ut),W),Yt=Mt(Yt,(Ut===0?-1:1)*.4,W)),kt.rotation.x=ot(kt.rotation.x,ee,16,nt),kt.rotation.z=ot(kt.rotation.z,Yt,16,nt),kt.position.y=Ee}const Tt=d==="flap"||d==="groom"?50:16;for(let Ut=0;Ut<2;Ut++){const kt=Ut===0?-1:1;let Bt=kt*.2,ee=0;if(le&&(Bt=kt*.35,ee=Math.sin(D.gait+(Ut===0?0:Math.PI))*.2),Qt&&(Bt=kt*(.6+Math.abs(Math.sin(J*12))*.9)),d==="dance"&&(Bt=kt*(.7+Math.sin(J*8+Ut*Math.PI)*.6)),de&&(Bt=kt*(1.1+Math.sin(J*24+Ut)*.7)),(d==="spin"||d==="tailchase")&&(Bt=kt*1),d==="wave"&&Ut===1&&(Bt=2.5+Math.sin(J*12)*.35),d==="listen"&&(Bt=kt*.1),d==="think"&&Ut===1&&(Bt=1.4,ee=-1.1),d==="dizzy"&&(Bt=kt*(.5+Math.sin(J*5+Ut)*.3)),d==="groom"&&ne>=1.6&&ne<2.2){const Yt=(ne-1.6)/.6;Bt=kt*(.5+Math.sin(Yt*.6*Tn*16+Ut*Math.PI)*.25*(1-Yt))}if(d==="flap"&&(Bt=kt*(.9+Math.sin(S*Tn*8)*.6),$t>.2&&$t<.6&&(Bt=kt*(2+Math.sin(S*Tn*8)*.3))),d==="shiver"&&(Bt=kt*.02,ee=.9),d==="tumble"&&(Bt=kt*1.4),d==="offended"&&Ut===1)if(S<.7){const Yt=nn(S/.3);Bt=2.4*Yt,ee=-.3*Yt}else{const Yt=xe((S-.7)/.4);Bt=Mt(2.4,.2,Yt),ee=Mt(-.3,0,Yt)}if(d==="shrug"){const Yt=Ae(S,.3,.7);Yt>=0&&(ee=.5+Math.sin(Yt*Tn*2+Ut*Math.PI)*.45,Bt=kt*.05)}if(d==="stretch"){if(S<.5&&Ut===0){const Ee=1-xe(S/.5);Bt=kt*(.2+1.7*Ee),ee=-.4*Ee}const Yt=Ae(S,.5,.8);Yt>=0?Bt=kt*(.2+1.8*nn(Yt)):S>=1.3&&(Bt=kt*Mt(2,.2,xe((S-1.3)/.5)))}Ut===1&&jt>0&&(ee=Mt(ee,.3+.8*Ot,jt),Bt=Mt(Bt,kt*.05,jt)),Bt=Mt(Bt,kt*1.3,Et),Bt=Mt(Bt,kt*.25,j),ee=Mt(ee,1.3,j),Bt=Mt(Bt,kt*.1,O),C[Ut].rotation.z=ot(C[Ut].rotation.z,Bt,Tt,nt),C[Ut].rotation.x=ot(C[Ut].rotation.x,ee,Tt,nt)}let dt=0,H=0,it=0;D.glance&&(dt=D.glance.x*.4,H=-D.glance.y*.25,dt+=D.glance.x*.5*B,H+=-D.glance.y*.3*B),le&&(it=Math.sin(D.gait*.5)*.06),d==="think"&&(it=.28,H=-.35,dt=.15),d==="listen"&&(it=-.32,H=-.3),d==="dizzy"&&(it=Math.sin(J*6)*.4,dt=Math.cos(J*4)*.35),d==="dance"&&(it=Math.sin(J*8)*.25,H=Math.abs(Math.sin(J*8))*-.12),d==="happy"&&(H=Math.sin(S*9)*.12-.1),d==="tailchase"&&(dt=-1),d==="drag"&&(H=.15),d==="fall"&&(H=-.3+Math.sin(J*10)*.1);let X=0;if(d==="groom"){if(ne<1.6)X=be(ne/1.6*4%1),H=.9-.25*X,dt=.15,it=.08;else if(ne<2.2){const Ut=(ne-1.6)/.6;it=Math.sin(Ut*.6*Tn*16)*.3*(1-Ut),H=.1}}if(d==="stare"){let Ut=0;S<1.5?Ut=xe(S/1.5):S<2.8?Ut=1:S<3.6&&(Ut=1-xe((S-2.8)/.8)),dt=Mt(0,-N,Ut),H=0,it=0,A(2.5)&&y.blink(.5)}if(d==="shiver"&&(H=.15),d==="tumble"&&(H=.1),d==="offended"&&(H=S<.7?-.1:-.2,dt=S<.7?.2:0),d==="shrug"&&(H=.25*be(Ae(S,1,.4))),d==="flap"&&(H=-.08+.15*be(Ae($t,.6,.4))),d==="stretch"){const Ut=xe(S/.5);dt=Mt(-1.2,0,Ut),H=Mt(.35,-.1,Ut),S>=1.3&&(H=Mt(-.1,0,xe((S-1.3)/.5)))}D.pet>.05&&(H+=-.25*D.pet,it+=Math.sin(J*6)*.15*D.pet),Q&&(H+=.5+.35*ht),H=Mt(H,-1.15+Math.sin(J*6)*.05,j),H=Mt(H,-.3,I),H=Mt(H,.22,O);const k=d==="groom"?60:10;u.rotation.y=ot(u.rotation.y,dt,k,nt),u.rotation.x=ot(u.rotation.x,H,k,nt),u.rotation.z=ot(u.rotation.z,it,k,nt),u.position.y=.8-.03*O-.03*j;let K="open";d==="sleep"||d==="faint"||W>.5?K="closed":Qt||d==="dance"||d==="breathe"||Q&&S>1.2?K="happy":de||d==="listen"||d==="tumble"?K="wide":d==="dizzy"?K="dizzy":d==="shiver"||Et>.25?K="squint":(d==="offended"&&S>.7||d==="stretch"&&S<.5)&&(K="half");const R=d==="stare"?{x:0,y:0}:D.glance;y.update(nt,R,K,J);let at=0;de?at=.5+Math.sin(J*18)*.15:d==="happy"?at=.3:d==="dance"?at=.15+Math.abs(Math.sin(J*8))*.15:te||ae?at=.25:d==="groom"?at=.25*X:d==="tumble"?at=.3:d==="stretch"&&S>.5&&S<1.3&&(at=.35),ht>0&&(at=.5*ht),ut=ot(ut,at,d==="groom"||Q?30:14,nt),h.rotation.x=Math.PI/2+ut;let st=0,bt=0;if(le&&(st=Math.abs(Math.sin(D.gait))*.02),(te||ae)&&(st=Math.abs(Math.sin(J*5))*.03),d==="happy"&&(st=Math.abs(Math.sin(S*9))*.17),d==="dance"&&(st=Math.abs(Math.sin(J*8))*.1),D.pet>.3&&(st=Math.abs(Math.sin(J*7))*.03),d==="flap"){st=.04+.12*be(Ae($t,.2,.4));const Ut=Os($t,.05,.15,.4);bt=Ut<0?Ut*.3:.1*be(Ae($t,.2,.4)),A(.6,2)&&_t.impulse(.18)}G=ot(G,st,d==="flap"?40:20,nt),i.position.y=G;const At=le||te||ae;let Rt=D.facing===1?1.05:-1.05;!At&&d!=="tailchase"&&d!=="spin"&&(Rt*=.3),d==="spin"&&(Rt=N+nt*11),d==="tailchase"&&(Rt=N+nt*7),d==="shrug"&&(Rt=Mt(Rt,0,bn(S,1,.6))),Rt+=gt,N=d==="spin"||d==="tailchase"?Rt:ot(N,Rt,7,nt),i.rotation.y=N;let Ht=0,Zt=0,wt=0;if(le&&(Ht=Math.sin(D.gait)*.13),(te||ae)&&(Ht=Math.sin(J*5)*.04),d==="dance"&&(Ht=Math.sin(J*8)*.2),d==="dizzy"&&(Ht=Math.sin(J*5)*.14),d==="drag"&&(Ht=Math.sin(J*2.5)*.1,Zt=-.25),d==="fall"&&(Zt=Math.sin(J*4)*.25,Ht=Math.cos(J*3)*.15),D.pet>.3&&(Ht=Math.sin(J*7)*.08*D.pet),d==="shiver"&&(wt+=Math.sin(J*Tn*12)*.01),d==="groom"&&ne>=1.6&&ne<2.2){const Ut=(ne-1.6)/.6;wt+=Math.sin(Ut*.6*Tn*16-.8)*.08*(1-Ut)}wt+=Math.sin(J*Tn*20)*.02*pe,$=ot($,Ht,14,nt),Z=ot(Z,Zt,10,nt);const Vt=d==="faint"?S<.5?0:Math.PI/2:0;q=ot(q,Vt,6,nt),i.rotation.z=$+wt+q,i.rotation.x=Z,b.rotation.x=Lt,d==="faint"&&S<.5&&(i.position.y=Math.sin(S*Math.PI*2)*.12+.02),q>.3&&(i.position.y=.3*(q/(Math.PI/2))),Wi(i,W,1.05);const ce=Jn(Et,.85),ft=ce.sy*_t.sy*(1+bt),oe=ce.sxz*_t.sxz/Math.sqrt(Math.max(.2,1+bt));i.scale.set(oe,ft,oe),D.squishPoint&&Et>.01&&(i.rotation.z+=-D.squishPoint.x*.25*Et,i.rotation.x+=D.squishPoint.y*.15*Et),tt=S}return{root:i,height:1.05,colors:ai.map(D=>({id:D.id,name:D.name})),setColor:mt,applyPalette:Y,update:It,mouth:V,head:u,dispose:()=>On(i)}}const sm={id:"penguin",name:"Pascal the penguin",species:"penguin",personality:"dignified, formal, secretly loves sliding, hates the heat",defaultColor:"classic",create:im},Ui=[{id:"leaf",name:"Leaf",body:7127626,belly:15857608,spot:4889140,throat:16773304},{id:"tree",name:"Tree frog",body:15771194,belly:16773580,spot:13597983,throat:16770728},{id:"poison",name:"Poison dart",body:4034022,belly:14216447,spot:2047882,throat:15135743},{id:"moss",name:"Moss",body:8362570,belly:15330505,spot:5926702,throat:15986633}],am=["chomp","coma"];function rm(){const i=new Nt,t=yt(Ui[0].body),e=yt(Ui[0].belly),n=yt(Ui[0].spot),s=yt(Ui[0].throat),a=yt(2761504,{roughness:.4}),r=yt(16752543,{transparent:!0,opacity:.5}),o=yt(16740234,{roughness:.35}),l=new Nt,c=Ct(.34,t,1.25,.72,1);c.position.set(0,.28,-.02);const f=Ct(.28,e,1.15,.6,.85);f.position.set(0,.2,.12),l.add(c,f);const p=[[-.2,.5,-.12],[.22,.47,-.16],[.02,.5,-.3],[-.3,.4,.05],[.3,.42,0]];for(const[D,nt,J]of p){const S=Ct(.045,n,1.4,.5,1.2,8);S.position.set(D,nt,J),l.add(S)}const u=new Nt;u.position.set(0,.46,.14);const g=Ct(.3,t,1.2,.68,.92),x=Ct(.22,e,1.2,.5,.9);x.position.set(0,-.08,.1);const T=Xe(.2,.014,a,Math.PI);T.rotation.z=Math.PI,T.rotation.x=-.9,T.position.set(0,-.02,.24),T.scale.set(1,.5,1);const m=new $n({spacing:.19,radius:.1,pupil:.065,y:.17,z:.1});for(const D of[-1,1]){const nt=Ct(.125,t,1,1,1,14);nt.position.set(D*.19,.16,.06),u.add(nt);const J=Ct(.05,r,1.4,.9,.5,8);J.position.set(D*.26,0,.17),u.add(J)}const h=m.group.children[0],y=m.group.children[1],U=Ct(.11,s,1.2,.9,.9,12);U.position.set(0,-.14,.17),u.add(g,x,T,m.group,U),l.add(u);const w=new Ve;w.position.set(0,-.05,.45),u.add(w);const C=new Nt;C.position.set(0,-.04,.3);const P=Ye(.022,.028,1,o,8);P.rotation.x=Math.PI/2,P.position.z=.5;const M=Ct(.04,o,1,1,1,8);M.position.z=1,C.add(P,M),C.scale.set(1,1,.001),C.visible=!1,u.add(C);const b=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.26,.26,.2);const J=wn(.045,.16,t);J.position.y=-.1;const S=Ct(.06,t,1.3,.5,1.2,8);S.position.set(0,-.2,.03),nt.add(J,S),nt.rotation.z=-D*.2,nt.rotation.x=-.15,l.add(nt),b.push(nt)}const V=[],N=[];for(const D of[-1,1]){const nt=new Nt;nt.position.set(D*.33,.22,-.12);const J=Ct(.11,t,1,.85,1.35,12);J.position.z=.08,nt.add(J);const S=new Nt;S.position.set(D*.03,-.06,.2);const d=wn(.045,.2,t);d.rotation.x=Math.PI/2,d.position.z=-.12;const Q=Ct(.07,t,1.3,.45,1.6,10);Q.position.set(D*.02,-.03,-.17),S.add(d,Q),nt.add(S),l.add(nt),V.push(nt),N.push(S)}i.add(l);let G=0,q=0,j=0,I=0,O=0,$=0,Z=0;const ut=new Zn,et=new Vi,_t=[0,0];let vt=0,Lt=0,gt=0,W=0,tt="";function mt(D){const nt=Ui.find(J=>J.id===D)??Ui[0];t.color.setHex(nt.body),e.color.setHex(nt.belly),n.color.setHex(nt.spot),s.color.setHex(nt.throat)}function Y(D){t.color.set(D.base),e.color.set(D.belly),n.color.set(D.markings),s.color.set(D.light),m.setColors(D.eye)}function It(D,nt){const J=D.time*D.tempo,S=D.t*D.tempo,d=Qn(D.anim,am);ut.fire(D.micro,J),D.micro.includes("blink")&&m.blink(.25);const Q=d==="chomp",ht=Q?ci(S):0;gt=ot(gt,d==="coma"?1:0,5,nt);const A=(se,he=0)=>he>0?Math.floor((S-se)/he)>Math.floor((W-se)/he):W<se&&S>=se,le=d!==tt,te=d==="walk"||d==="run",ae=d==="hop",Qt=d==="stare",de=d==="happy"||D.pet>.3,ne=S%2,$t=S%2.2,B=S%3.6,pe=D.squish,jt=ut.k("glance",.4),Ot=ut.k("throatPulse",.4);et.step(nt),d==="shrug"&&le&&et.impulse(.3);let Et=d==="sit"||d==="breathe"||d==="listen"||d==="think"||d==="shrug"?1:0;(d==="faint"||gt>.01)&&(Et=0);const me=d==="sleep"?1:0;I=ot(I,Et,8,nt),O=ot(O,me,4,nt),Lt=ot(Lt,d==="offended"&&S>.3?Math.PI:0,4,nt);let pt=0;d==="puff"&&(pt=.15*qn(be(Ae(B,1.8,1.2))*1.5)),d==="offended"&&(pt=.15*(S<1?1:1-xe((S-1)/.5))),vt=ot(vt,pt,14,nt),l.rotation.x=-.18*I,l.position.y=.04*I-.1*O,l.scale.set(1+.08*O,1-.25*O,1+.06*O);const lt=d==="breathe"?D.breath:Math.sin(J*(d==="sleep"?1.3:2.1));let E=d==="breathe"?.14:d==="sleep"?.04:d==="sit"?.01:.025;Qt&&(E=0);const _=(1+vt)*(1+.15*gt);c.scale.set((1.25+E*lt)*_,(.72+E*.8*lt)*_,(1+E*lt)*_);const L=d==="breathe"?.5+.5*D.breath:d==="sleep"?.3+.15*lt:.5+.5*Math.sin(J*3.2);let Tt=d==="sleep"?.6+L*.3:.75+L*.55;if(Qt&&(Tt=1),d==="puff"){const se=Math.max(be(Ae(B,0,.6)),be(Ae(B,.8,.6)),qn(be(Ae(B,1.8,1.2))*1.5));Tt=Mt(Tt,2.2,se)}d==="tongue"&&(Tt=Mt(Tt,1.5,be(Ae($t,.6,.4)))),d==="offended"&&(Tt=Mt(Tt,1.6,S<1?1:1-xe((S-1)/.5))),d==="shrug"&&(Tt=Mt(Tt,1.8,be(Ae(S,1,.5)))),Tt=Mt(Tt,1.8,pe),Tt*=1+.08*Ot,U.scale.set(1.2*Tt,.9*Tt,.9*Tt);let dt=0,H=0,it=0;if(te){const se=Aa(D.gait);if(se<.3){const he=se/.3;H=-.18*Math.sin(he*Math.PI),it=0}else{const he=(se-.3)/.7;dt=Math.sin(he*Math.PI)*(d==="run"?.38:.26),H=(he<.5?.16:.16*(1-(he-.5)*2))*(d==="run"?1.2:1),it=he<.7?1:1-(he-.7)/.3}}if(ae){const se=Os(ne,0,.3,.5);if(ne<.3)H=se*.43,it=0;else if(ne<.8){const he=(ne-.3)/.5;dt=Math.sin(he*Math.PI)*.17,H=.2*(he<.5?1:1-(he-.5)*2),it=he<.8?1:1-(he-.8)/.2}A(.8,2)&&et.impulse(.25)}d==="happy"&&(dt=Math.abs(Math.sin(S*7))*.2,it=Math.abs(Math.sin(S*7))*.6,H=Math.sin(S*7)*.08),d==="dance"&&(dt=Math.abs(Math.sin(J*6))*.12,H=Math.sin(J*12)*.05),(d==="fall"||d==="drag")&&(it=d==="fall"?1:.5),D.pet>.3&&(H=Math.sin(J*5)*.04*D.pet),q=ot(q,dt,ae?40:20,nt),$=ot($,H,22,nt),Z=ot(Z,it,18,nt),i.position.y=q;let X=0;if(d==="stretch"){const se=Ae(S,.6,1);se>=0?X=Math.min(1,nn(Math.min(1,se*2))):S>=1.6&&(X=1-xe((S-1.6)/.4))}for(let se=0;se<2;se++){const he=se===0?-1:1;_t[se]=ot(_t[se],Math.max(it,se===1?X:0),18,nt);const Me=_t[se];let Gt=-.2+2.6*Me,Jt=0,Kt=-.8+3.4*Me;d==="fall"&&(Jt=he*.7),d==="drag"&&(Gt=1.5+Math.sin(J*3+se)*.15,Kt=2.8),O>0&&(Jt=Mt(Jt,he*.5,O),Gt=Mt(Gt,-.3,O)),I>0&&(Gt=Mt(Gt,-.35,I*(1-Me))),d==="dance"&&(Jt=he*(.3+Math.sin(J*6+se*Math.PI)*.3)),ae&&ne>=.3&&ne<.8&&(Jt=he*.3),se===1&&(Jt+=he*.35*X),gt>0&&(Gt=Mt(Gt,1.2+.2*Math.sin(J*1.5+se),gt),Jt=Mt(Jt,he*.5,gt),Kt=Mt(Kt,1.4,gt)),V[se].rotation.x=ot(V[se].rotation.x,Gt,18,nt),V[se].rotation.z=ot(V[se].rotation.z,Jt,14,nt),N[se].rotation.x=ot(N[se].rotation.x,Kt,18,nt)}for(let se=0;se<2;se++){const he=se===0?-1:1;let Me=-he*.15,Gt=-.15;(te||ae)&&(Gt=-.15-Z*1.1),d==="fall"&&(Me=he*1.5,Gt=Math.sin(J*12+se)*.4),d==="drag"&&(Me=he*.5,Gt=.2+Math.sin(J*3+se)*.15),d==="happy"&&(Gt=-.15-Z*1.2),d==="dance"&&(Me=he*(.9+Math.sin(J*6+se*Math.PI)*.6),Gt=-.8),d==="wave"&&se===1&&(Me=2.3+Math.sin(J*13)*.35,Gt=-.3),d==="think"&&se===1&&(Me=-.9,Gt=-1.9),d==="stretch"&&S>=.6&&S<2&&(Gt=-.15-.5*X),O>0&&(Me=Mt(Me,he*.5,O),Gt=Mt(Gt,.4,O)),I>0&&d!=="think"&&d!=="wave"&&(Gt=Mt(Gt,.1,I)),b[se].rotation.z=ot(b[se].rotation.z,Me,16,nt),b[se].rotation.x=ot(b[se].rotation.x,Gt,16,nt)}let k=0,K=.18*I,R=0;D.glance&&!Qt&&(k+=D.glance.x*.4,K+=-D.glance.y*.25),d==="think"&&(R=.28,K-=.35),d==="listen"&&(R=-.25,K-=.15),d==="dizzy"&&(R=Math.sin(J*6)*.3,k=Math.cos(J*4)*.3),d==="dance"&&(R=Math.sin(J*6)*.25,K+=Math.abs(Math.sin(J*6))*-.15),d==="tailchase"&&(k=-1),d==="sleep"&&(K+=.3),d==="happy"&&(K+=-.15),D.pet>.05&&(K+=-.2*D.pet),(te||ae)&&(K+=-Z*.35),d==="tongue"&&(R=.2*xe($t/.4)*($t<.6?1:1-xe(($t-.6)/.3)),D.glance&&(k+=D.glance.x*.3*xe($t/.4))),d==="puff"&&(R=Math.sin(J*1.5)*.06),d==="offended"&&(K=S<.3?-.1:.1),d==="stretch"&&(K+=.15*(1-xe(S/.8))-.15*X),d==="stare"&&(K=0),Q&&(K+=.3+.3*ht),D.glance&&!Qt&&(k+=D.glance.x*.15*jt),u.rotation.y=ot(u.rotation.y,k,10,nt),u.rotation.x=ot(u.rotation.x,K,10,nt),u.rotation.z=ot(u.rotation.z,R,10,nt),u.position.y=Mt(.46,.5,I)-.08*O,u.position.z=.14+.04*O;const at=d==="tongue"?be(Ae($t,.4,.15)):0;C.visible=at>.01,C.scale.z=Math.max(.001,.9*at),m.blinkEnabled=!Qt;let st="open";d==="sleep"||d==="faint"||gt>.5?st="closed":de||d==="dance"||d==="breathe"||Q&&S>1.2?st="happy":d==="drag"||d==="fall"||d==="listen"?st="wide":d==="dizzy"?st="dizzy":(d==="offended"||pe>.25)&&(st="squint");let bt=-1,At=1;d==="stretch"&&(S<.4?(bt=.5,At=.16):S<.8&&(bt=.5)),m.lidOverride=bt,y.scale.y=ot(y.scale.y,At,20,nt);let Rt=D.glance;d==="tongue"&&D.glance&&$t<.6&&(Rt={x:D.glance.x*1.6,y:D.glance.y*1.6}),d==="shrug"&&A(.6)&&m.blink(.6),m.update(nt,Rt,st,J);const Ht=Qt?be(Ae(J%3,2.5,.5)):0;let Zt=.5*Ht,wt=-.5*Ht;D.glance&&(wt+=D.glance.x*.6*jt),h.rotation.y=ot(h.rotation.y,Zt,24,nt),y.rotation.y=ot(y.rotation.y,wt,24,nt);const Vt=d==="tongue"?be(Ae($t,.6,.4)):0;m.group.position.y=-.08*Vt+.05*pe;const ce=1-.3*Vt;m.group.scale.set(ce,ce,ce),T.scale.y=de||d==="dance"?.9:d==="fall"||d==="drag"?1.1:d==="sleep"?.2:.5,T.scale.x=d==="fall"?.6:1,d==="tongue"&&$t>=.35&&$t<.6&&(T.scale.y=1),ht>0&&(T.scale.y=.5+.9*ht);let ft=D.facing===1?1.05:-1.05;!te&&d!=="tailchase"&&d!=="spin"&&(ft*=.3),d==="spin"&&(ft=G+nt*11),d==="tailchase"&&(ft=G+nt*6),ae&&(ft=Mt(ft,0,bn(ne,.9,.4))),ft+=Lt,G=d==="spin"||d==="tailchase"?ft:ot(G,ft,7,nt),i.rotation.y=G;let oe=0,Ut=0;d==="dance"&&(oe=Math.sin(J*6)*.2),d==="dizzy"&&(oe=Math.sin(J*5)*.12),d==="drag"&&(oe=Math.sin(J*2.5)*.08,Ut=-.3),d==="fall"&&(Ut=Math.sin(J*4)*.25),(te||ae)&&(Ut=-Z*.15-$*.2),d==="puff"&&(oe=Math.sin(J*1.5)*.05),d==="stretch"&&(Ut=-.12*X);const kt=d==="faint"?S<.5?0:Math.PI/2:0;j=ot(j,kt,6,nt),i.rotation.z=oe+j,i.rotation.x=Ut,d==="faint"&&S<.5&&(i.position.y=Math.sin(S*Math.PI*2)*.12+.02),j>.3&&(i.position.y=.4*(j/(Math.PI/2))),Wi(i,gt,.8);const Bt=Jn(pe,.85),ee=Math.max(.2,1+$),Yt=Bt.sy*et.sy*ee,Ee=Bt.sxz*et.sxz/Math.sqrt(ee);i.scale.set(Ee,Yt,Ee),D.squishPoint&&pe>.01&&(i.rotation.z+=-D.squishPoint.x*.25*pe,i.rotation.x+=D.squishPoint.y*.15*pe),W=S,tt=d}return{root:i,height:.8,colors:Ui.map(D=>({id:D.id,name:D.name})),setColor:mt,applyPalette:Y,update:It,mouth:w,head:u,dispose:()=>On(i)}}const om={id:"frog",name:"Pond the frog",species:"frog",personality:"calm, zen, occasionally existential, snaps at flies",defaultColor:"leaf",create:rm},xi=[{id:"white",name:"Cloud white",body:16184044,accent:15261654,belly:16775924,extra:15972032,lop:!1,dutch:!1},{id:"lop-grey",name:"Grey lop",body:10132131,accent:8224135,belly:15329002,extra:15312564,lop:!0,dutch:!1},{id:"brown",name:"Wild brown",body:10122066,accent:8017981,belly:15259330,extra:14260896,lop:!1,dutch:!1},{id:"dutch",name:"Dutch",body:2827554,accent:16249838,belly:16249838,extra:14916260,lop:!1,dutch:!0}],lm=["chomp","coma","refusePush"];function cm(){const i=new Nt,t=yt(xi[0].body,{roughness:.9}),e=yt(xi[0].accent,{roughness:.9}),n=yt(xi[0].belly,{roughness:.95}),s=yt(xi[0].extra,{roughness:.6}),a=yt(xi[0].extra,{transparent:!0,opacity:.5,roughness:.7}),r=yt(16777215,{roughness:.3}),o=yt(14274496,{transparent:!0,opacity:.6,roughness:1}),l=yt(16773800,{emissive:16773800,emissiveIntensity:.8,transparent:!0,opacity:.9}),c=new Nt,f=Ct(.32,t,1.05,.9,1.15);f.position.y=.32;const p=Ct(.26,n,.9,.7,1);p.position.set(0,.26,.14);const u=Ct(.33,e,1.02,.6,1);u.position.set(0,.3,.12),u.visible=!1,c.add(f,p,u);const g=new Nt;g.position.set(0,.26,-.18);const x=[];for(const S of[-1,1]){const d=Ct(.09,t,.8,.45,1.8);d.position.set(S*.2,-.21,.22),g.add(d),x.push(d)}const T=new Nt;T.position.set(0,.02,-.2);const m=Ct(.08,n);T.add(m),g.add(T),c.add(g);const h=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.13,.22,.22);const Q=wn(.045,.12,t);Q.position.y=-.07;const ht=Ct(.05,e,1,.7,1.1,10);ht.position.set(0,-.15,.02),d.add(Q,ht),c.add(d),h.push(d)}const y=new Nt;y.position.set(0,.72,.12);const U=Ct(.26,t,1.08,.95,.95),w=qe(.09,.34,.12,e);w.position.set(0,.02,.2),w.visible=!1,y.add(U,w);for(const S of[-1,1]){const d=Ct(.09,n,1.1,.85,.9,12);d.position.set(S*.08,-.08,.2),y.add(d);const Q=Ct(.045,a,1.3,.8,.5,8);Q.position.set(S*.2,-.05,.14),y.add(Q)}const C=Ct(.03,s,1.1,.8,.9,10);C.position.set(0,-.02,.28),y.add(C);const P=new Nt;for(const S of[-1,1]){const d=qe(.02,.035,.012,r);d.position.set(S*.013,-.125,.255),P.add(d)}P.visible=!1,y.add(P);const M=new $n({spacing:.13,radius:.055,pupil:.046,y:.03,z:.2,whiteColor:16051946});y.add(M.group);const b=new Ve;b.position.set(0,-.08,.3),y.add(b);const V=[];for(const S of[-1,1]){const d=new Nt;d.position.set(S*.1,.2,-.02);const Q=[];let ht=d;for(let A=0;A<3;A++){const le=new Nt;le.position.y=A===0?0:.1;const te=wn(.06,.1,A===0?t:e);te.scale.z=.45,te.position.y=.05;const ae=Ct(.035,s,.8,1.4,.3,8);ae.position.set(0,.05,.03),le.add(te,ae),ht.add(le),ht=le,Q.push(le)}d.rotation.x=-.17,d.rotation.z=-S*.12,y.add(d),V.push({base:d,links:Q,vel:[0,0,0],ang:[0,0,0]})}c.add(y),i.add(c);const N=Xe(.12,.012,o);N.rotation.x=Math.PI/2,N.position.set(.2,.01,.1),N.visible=!1,i.add(N);const G=[];for(let S=0;S<6;S++){const d=qe(.025,.025,.025,o);d.visible=!1,i.add(d),G.push(d)}const q=Ct(.02,l,1,1,1,6);q.visible=!1,i.add(q);let j=0,I=0,O=0,$=0,Z=0,ut=0,et=0,_t=0,vt=!1,Lt=!1,gt=0,W=-1,tt=0,mt=0;const Y=new Zn,It=new Vi;function D(S){const d=xi.find(Q=>Q.id===S)??xi[0];t.color.setHex(d.body),e.color.setHex(d.accent),n.color.setHex(d.belly),s.color.setHex(d.extra),a.color.setHex(d.extra),vt=d.lop,Lt=d.dutch,w.visible=Lt,u.visible=Lt}function nt(S){t.color.set(S.base),e.color.set(S.markings),n.color.set(S.belly),s.color.set(S.nose),a.color.set(S.nose),Lt=!1,w.visible=!1,u.visible=!1,M.setColors(S.eye)}function J(S,d){const Q=S.time*S.tempo,ht=S.t*S.tempo,A=Qn(S.anim,lm);Y.fire(S.micro,Q),S.micro.includes("blink")&&M.blink(.21);const le=(Gt,Jt=0)=>Jt>0?Math.floor((ht-Gt)/Jt)>Math.floor((gt-Gt)/Jt):gt<Gt&&ht>=Gt,te=A==="walk"||A==="run",ae=A==="run",Qt=A==="hop",de=A==="melt"||A==="coma",ne=A==="sleep",$t=A==="offended",B=A==="knead",pe=A==="groom",jt=A==="sniff",Ot=A==="chomp"||A==="gulp",Et=A==="refusePush",me=A==="happy"||S.pet>.3,pt=S.squish,lt=ht%1.6,E=ht%2.4,_=ht%1.5,L=ht%1.4;It.step(d),O=ot(O,A==="sit"||A==="loaf"||A==="breathe"||A==="listen"||A==="think"||ne||pe?1:0,8,d),$=ot($,ne||A==="loaf"?1:0,4,d),et=ot(et,A==="reach"?ht<.35?nn(ht/.35,.12):1:0,10,d);const dt=de?Math.PI/2*nn(ht/.35,.12):0;Z=ot(Z,dt,de?30:6,d);const H=A==="faint"?ht<.4?0:Math.PI:0;ut=ot(ut,H,6,d);const it=A==="breathe"?S.breath:Math.sin(Q*(ne?1.2:2.3)),X=A==="breathe"?.1:ne?.03:.02;f.scale.set(1.05+X*it,.9+X*.6*it+.06*$,1.15+X*it+.05*$),f.position.y=.32-.04*$;let k=0,K=0,R=0;if(te){const Gt=Aa(S.gait);if(Gt<.25)K=-.12*Math.sin(Gt/.25*Math.PI);else{const Jt=(Gt-.25)/.75;k=Math.sin(Jt*Math.PI)*(ae?.16:.22),K=(Jt<.5?.15:.15*(1-(Jt-.5)*2))*(ae?.8:1),R=Jt<.7?1:1-(Jt-.7)/.3}}let at=0,st=0,bt=0;if(Qt){const Gt=Os(lt,0,.25,.55);if(lt<.25)K=Gt*.4;else if(lt<.8){const Jt=(lt-.25)/.55,Kt=Jt>.42&&Jt<.58?.5:Jt;k=Math.sin(Kt*Math.PI)*.34;const ie=Math.sin(Math.min(1,Jt*1.3)*Math.PI);at=-.61*ie,st=.61*ie,bt=ie,K=.18*(Jt<.5?1:1-(Jt-.5)*2)}le(.8,1.6)&&It.impulse(.22)}A==="happy"&&(k=Math.abs(Math.sin(ht*7))*.12,K=Math.sin(ht*7)*.06),A==="dance"&&(k=Math.abs(Math.sin(Q*6))*.1,K=Math.sin(Q*12)*.04);let At=0,Rt=0;$t&&(At=L<.45?xe(L/.3)*.08:L<.5?.08:.08*(1-xe((L-.5)/.3)),Rt=L<.45?xe(L/.3):0,le(.45,1.4)&&(It.impulse(.18),W=0)),(A==="fall"||A==="drag")&&(R=A==="fall"?1:.4),S.pet>.3&&(K=Math.sin(Q*5)*.03*S.pet),I=ot(I,k,Qt||te?40:20,d),_t=ot(_t,K,22,d),i.position.y=I;const Ht=$t&&zp(L,.45,.06);g.rotation.y=ot(g.rotation.y,at,18,d),g.rotation.x=ot(g.rotation.x,-At*2.5-.2*R,14,d),g.position.y=.26+At;for(let Gt=0;Gt<2;Gt++){const Jt=Gt===0?-1:1,Kt=x[Gt];let ie=-.3*R,Te=Jt*.5*bt,Wt=-.21;$t&&Gt===1&&(Wt+=.08*Rt),A==="reach"&&(ie=.3*et),Z>.3&&(Te=Jt*.6),B&&(ie=.2),Kt.rotation.x=ot(Kt.rotation.x,ie,16,d),Kt.rotation.z=ot(Kt.rotation.z,Te,16,d),Kt.position.y=ot(Kt.position.y,Wt,30,d)}T.rotation.x=ot(T.rotation.x,-I*2+(me?Math.sin(Q*10)*.3:0),12,d);for(let Gt=0;Gt<2;Gt++){const Jt=Gt===0?-1:1;let Kt=0,ie=-Jt*.1;(te||Qt)&&(Kt=-.3-R*.9),pe&&(Kt=-2.2*(E<1.4?1:.7)+Math.sin(Q*14)*.25,ie=-Jt*.35),A==="reach"&&(Kt=-1.4*et,ie=-Jt*.5*et),B&&(Kt=-.9+Math.sin(Q*Math.PI*2*8+Gt*Math.PI)*.5),(Ot||A==="think")&&(Kt=Gt===1||Ot?-1.9:0,ie=-Jt*.5),A==="wave"&&Gt===1&&(ie=2.2+Math.sin(Q*12)*.3,Kt=-.4),A==="dance"&&(ie=Jt*(.8+Math.sin(Q*6+Gt*Math.PI)*.5),Kt=-.8),A==="fall"&&(ie=Jt*1.4,Kt=Math.sin(Q*12+Gt)*.4),(Z>.3||ut>.3)&&(Kt=-.6,ie=Jt*.4),$>.5&&(Kt=Mt(Kt,.3,$)),h[Gt].rotation.x=ot(h[Gt].rotation.x,Kt,16,d),h[Gt].rotation.z=ot(h[Gt].rotation.z,ie,16,d)}for(let Gt=0;Gt<G.length;Gt++){const Jt=G[Gt];if(!B){Jt.visible=!1;continue}const Kt=(Q*2.2+Gt/G.length)%1;Jt.visible=!0,Jt.position.set((Gt%2===0?-1:1)*.05*(1+Kt),.03+Math.sin(Kt*Math.PI)*.12,.2-Kt*.7),Jt.rotation.set(Kt*4,Kt*3,0),Jt.material.opacity=.6*(1-Kt)}let Zt=st,wt=.1*O,Vt=0;if(S.glance&&!ne&&(Zt+=S.glance.x*.4,wt+=-S.glance.y*.25),A==="think"&&(Vt=.25,wt-=.3),A==="listen"&&(Vt=-.2,wt-=.1),A==="dizzy"&&(Vt=Math.sin(Q*6)*.3,Zt=Math.cos(Q*4)*.3),A==="reach"&&(wt-=.25*et),jt){const Gt=_<1.2?Math.abs(Math.sin(_/.4*Math.PI)):0;wt+=.55*Gt+.2,q.visible=Gt>.85,q.position.set(.12*S.facing,.46+.05*Math.sin(Q*20),.42),q.scale.setScalar(.8+.6*Math.sin(Q*25))}else q.visible=!1;pe&&(wt+=.3+(E>=1.4?.2:0)),B&&(wt+=.5),Ot&&(wt+=.2+Math.abs(Math.sin(Q*(A==="gulp"?24:12)))*.08),Et&&(ht<.6?wt+=.35:ht<1.2?Zt+=S.facing*.9*xe((ht-.6)/.6):Zt+=Math.sin((ht-1.2)*18)*.35*Math.max(0,1-(ht-1.2)/.6)),A==="shake"&&(Zt+=Math.sin(ht*18)*.4*Math.max(0,1-ht/.8)),ne&&(wt+=.25),S.pet>.05&&(wt+=-.15*S.pet),(te||Qt)&&(wt+=-R*.25),y.rotation.y=ot(y.rotation.y,Zt,10,d),y.rotation.x=ot(y.rotation.x,wt,10,d),y.rotation.z=ot(y.rotation.z,Vt,10,d),y.position.y=.72-.1*$+.22*et,y.position.z=.12+.04*$-.06*et,c.rotation.x=-.9*et,c.position.y=.18*et;const ce=Y.k("sniff",.3);Q>tt&&!ne&&(tt=Q+1.4+Math.random()*.8,mt=.3),mt=Math.max(0,mt-d);const oe=(ne?0:Math.max(mt>0?1:0,ce))>0?.95+.15*Math.sin(Q*Math.PI*2*10):1;C.scale.set(1.1,.8*oe,.9),P.visible=A==="yawn"&&ht>.3&&ht<1.2;for(let Gt=0;Gt<2;Gt++){const Jt=Gt===0?-1:1,Kt=V[Gt];let ie=vt?.35:-.17-.12*R,Te=vt?-Jt*1.5:-Jt*.12;A==="idle"&&!vt&&Gt===0&&(Te+=-Jt*.5*(.5+.5*Math.sin(Q*.3)));const Wt=Y.k("earFlick",.22);Gt===1&&(Te+=Jt*.5*Wt),ae&&(ie=vt?.6:1.4),A==="reach"&&(Te+=-Jt*.2*Math.sin(Q*2+Gt*2)*et,ie=vt?.2:-.3),Qt&&(Te+=-Jt*.6*bt),A==="dizzy"&&(Te+=Math.sin(Q*9+Gt*Math.PI)*.8),(pt>.1||A==="squish")&&(ie=Mt(ie,1.3,Math.max(pt,A==="squish"?1:0))),A==="offended"&&(ie=Mt(ie,1,.6)),(Z>.3||ut>.3)&&(Te+=-Jt*.9),pe&&E>=1.4&&Gt===0&&(ie=1.6),ne&&(ie=vt?.5:.4),S.glance&&!vt&&(Te+=-S.glance.x*.1),Kt.base.rotation.x=ot(Kt.base.rotation.x,ie,12,d),Kt.base.rotation.z=ot(Kt.base.rotation.z,Te,12,d);const ve=(k-I)*6;for(let Re=0;Re<3;Re++){const Se=60-Re*12,Pe=8,De=-ve*(.5+Re*.5)*(vt?.4:1);Kt.vel[Re]+=(-(Kt.ang[Re]-De)*Se-Kt.vel[Re]*Pe)*d,Kt.ang[Re]+=Kt.vel[Re]*d,Kt.ang[Re]=Math.max(-.9,Math.min(.9,Kt.ang[Re])),Kt.links[Re].rotation.x=Kt.ang[Re]*(Re===0?.3:1)}}M.blinkEnabled=!0;let Ut="open";A==="faint"?Ut="closed":me||A==="dance"||A==="breathe"||Qt?Ut="happy":A==="drag"||A==="fall"||A==="listen"||A==="stare"?Ut="wide":A==="dizzy"?Ut="dizzy":$t||pt>.25?Ut="squint":(de||A==="loaf")&&(Ut="half"),M.lidOverride=ne?.3:-1;const kt=Et&&ht>=.6&&ht<1.2?{x:S.facing,y:-.3}:S.glance;M.update(d,kt,Ut,Q);let Bt=S.facing===1?1.05:-1.05;!te&&A!=="spin"&&A!=="tailchase"&&(Bt*=.3),A==="spin"&&(Bt=j+d*11),A==="tailchase"&&(Bt=j+d*6),Qt&&(Bt=Mt(Bt,0,bn(lt,.95,.4))),$t&&(Bt+=Math.PI*.75*(L>.6?xe((L-.6)/.4):0)),B&&(Bt=S.facing*1.4),j=A==="spin"||A==="tailchase"?Bt:ot(j,Bt,7,d),i.rotation.y=j;let ee=0,Yt=0;if(A==="dance"&&(ee=Math.sin(Q*6)*.18),A==="dizzy"&&(ee=Math.sin(Q*5)*.12),A==="drag"&&(ee=Math.sin(Q*2.5)*.08,Yt=-.3),A==="fall"&&(Yt=Math.sin(Q*4)*.25),(te||Qt)&&(Yt=-R*.12-_t*.2),B&&(Yt=.25),i.rotation.z=ee+Z*(S.facing===1?1:-1)+ut,i.rotation.x=Yt,Z>.3&&(i.position.y=.26*(Z/(Math.PI/2))),A==="faint"&&ht<.4&&(i.position.y=Math.sin(ht*Math.PI*2.5)*.1+.02),ut>.3&&(i.position.y=.55*(ut/Math.PI)),W>=0){W+=d;const Gt=W/.3;if(Gt>=1)W=-1,N.visible=!1;else{N.visible=!0;const Jt=.25*Gt;N.scale.set(Jt/.12,Jt/.12,1),N.position.set(.2,.01,.3),o.opacity=.6*(1-Gt)}}const Ee=Jn(pt,.85),se=Math.max(.2,1+_t),he=Ee.sy*It.sy*se,Me=Ee.sxz*It.sxz/Math.sqrt(se);i.scale.set(Me,he,Me),S.squishPoint&&pt>.01&&(i.rotation.z+=-S.squishPoint.x*.25*pt,i.rotation.x+=S.squishPoint.y*.15*pt),Ht||(gt=ht)}return{root:i,height:1,colors:xi.map(S=>({id:S.id,name:S.name})),setColor:D,applyPalette:nt,update:J,mouth:b,head:y,dispose:()=>On(i)}}const hm={id:"bunny",name:"Clover the bunny",species:"bunny",personality:"dramatic but sweet, binkies when happy, thumps when wronged, forgives by lunch",defaultColor:"brown",create:cm},Fi=[{id:"golden",name:"Golden",body:14723162,accent:13208895,belly:16774108,extra:15181478,stripe:!1,panda:!1},{id:"winter-white",name:"Winter white",body:15921386,accent:10396589,belly:16777215,extra:15315896,stripe:!0,panda:!1},{id:"panda",name:"Panda",body:16513267,accent:2828068,belly:16513267,extra:14919853,stripe:!1,panda:!0},{id:"grey",name:"Grey",body:11448502,accent:8093061,belly:15263980,extra:14787754,stripe:!0,panda:!1}],nr=[1,1.35,1.7,2],fm=["chomp","coma","refusePush","absorb"];function um(){const i=new Nt,t=yt(Fi[0].body,{roughness:.95}),e=yt(Fi[0].accent,{roughness:.95}),n=yt(Fi[0].belly,{roughness:.95}),s=yt(Fi[0].extra,{roughness:.6}),a=yt(5918792,{roughness:.6}),r=yt(3878694,{roughness:.5}),o=yt(15260870,{roughness:.5}),l=kn(14673646),c=yt(15985368,{roughness:1}),f=new Nt,p=Ct(.36,t,1.1,.95,1.05);p.position.y=.34;const u=Ct(.27,n,1,.8,.8);u.position.set(0,.26,.17);const g=Ct(.25,t);g.position.set(0,.6,.12);const x=qe(.05,.02,.55,e);x.position.set(0,.69,-.08),x.rotation.x=.35;const T=Xe(.37,.07,e);T.rotation.x=Math.PI/2,T.position.y=.34,T.scale.set(1.08,1.02,1),T.visible=!1,f.add(p,u,g,x,T);const m=Ct(.035,n,1,1,1,8);m.position.set(0,.22,-.37),f.add(m);const h=new Nt;h.position.set(0,.6,.12);const y=Ct(.12,n,1.1,.8,.9,12);y.position.set(0,-.05,.2);const U=Ct(.028,s,1,.8,.8,8);U.position.set(0,-.01,.31);const w=qe(.04,.012,.01,yt(3812904));w.position.set(0,-.09,.3),h.add(y,U,w);const C=new $n({spacing:.1,radius:.045,pupil:.042,y:.06,z:.2,whiteColor:1709330,color:789001});h.add(C.group);const P=[];for(const pt of[-1,1]){const lt=Ct(.075,e,1.1,1.3,.5,10);lt.position.set(pt*.1,.06,.19),lt.visible=!1,h.add(lt),P.push(lt)}const M=[];for(const pt of[-1,1])for(let lt=0;lt<3;lt++){const E=qe(.16,.005,.005,a);E.position.set(pt*.14,-.03+(lt-1)*.02,.26),E.rotation.z=pt*(lt-1)*.18,E.rotation.y=-pt*.5,h.add(E),M.push(E)}const b=[];for(const pt of[-1,1]){const lt=Ct(.11,t,1,.9,1,14);lt.position.set(pt*.17,-.06,.12),h.add(lt),b.push(lt)}const V=[];for(const pt of[-1,1]){const lt=new Nt;lt.position.set(pt*.15,.2,-.02);const E=Ct(.07,e,1,1,.35),_=Ct(.045,s,1,1,.3,10);_.position.z=.015,lt.add(E,_),lt.rotation.z=-pt*.25,h.add(lt),V.push(lt)}f.add(h);const N=new Ve;N.position.set(0,-.09,.33),h.add(N);const G=[],q=[];for(const pt of[-1,1]){const lt=new Nt;lt.position.set(pt*.12,.2,.22);const E=wn(.035,.07,s);E.position.y=-.05,lt.add(E),f.add(lt),G.push(lt);const _=new Nt;_.position.set(pt*.16,.08,.05);const L=wn(.04,.06,s);L.position.y=-.04,_.add(L),f.add(_),q.push(_)}i.add(f);const j=new Nt,I=Ct(.035,r,.7,1.3,.5,8),O=qe(.012,.07,.02,o);O.position.z=.012,j.add(I,O),j.visible=!1,i.add(j);const $=new Nt,Z=new Nt,ut=.42;for(const pt of[-.11,.11]){const lt=Xe(ut,.025,l);lt.position.z=pt,Z.add(lt)}for(let pt=0;pt<10;pt++){const lt=pt/10*Math.PI*2,E=Ye(.012,.012,.22,l,6);E.rotation.x=Math.PI/2,E.position.set(Math.cos(lt)*ut,Math.sin(lt)*ut,0),Z.add(E)}$.add(Z);const et=qe(.5,.03,.3,l);et.position.set(0,-ut-.02,-.2);const _t=Ye(.02,.025,ut+.02,l,8);_t.position.set(0,-ut/2,-.2);const vt=Ye(.02,.02,.1,l,8);vt.rotation.x=Math.PI/2,vt.position.z=-.16,$.add(et,_t,vt),$.position.set(0,ut+.02,-.12),$.scale.setScalar(.001),$.visible=!1,i.add($);const Lt=new Nt;for(let pt=0;pt<36;pt++){const lt=qe(.1+Math.random()*.08,.012,.04+Math.random()*.03,c),E=Math.random()*Math.PI*2,_=Math.random()*.42;lt.position.set(Math.cos(E)*_,.01+Math.random()*.28*(1-_/.5),Math.sin(E)*_*.8),lt.rotation.set(Math.random()*.6-.3,Math.random()*Math.PI,Math.random()*.6-.3),Lt.add(lt)}const gt=qe(.12,.012,.05,c);gt.visible=!1,Lt.add(gt),Lt.scale.setScalar(.001),Lt.visible=!1,i.add(Lt);let W=0,tt=0,mt=0,Y=0,It=0,D=0,nt=0,J=0,S=0,d=0,Q=0,ht=0,A=0,le=0,te=0,ae="",Qt=0,de=!1,ne=0,$t=!1,B=!1;const pe=new Zn,jt=new Vi;function Ot(pt){const lt=Fi.find(E=>E.id===pt)??Fi[0];t.color.setHex(lt.body),e.color.setHex(lt.accent),n.color.setHex(lt.belly),s.color.setHex(lt.extra),$t=lt.stripe,B=lt.panda,x.visible=lt.stripe,T.visible=lt.panda;for(const E of P)E.visible=lt.panda}function Et(pt){t.color.set(pt.base),e.color.set(pt.markings),n.color.set(pt.belly),s.color.set(pt.nose),$t=!1,B=!1,x.visible=!1,T.visible=!1;for(const lt of P)lt.visible=!1;C.setColors(pt.eye,pt.eye)}function me(pt,lt){const E=pt.time*pt.tempo,_=pt.t*pt.tempo,L=Qn(pt.anim,fm),Tt=L!==ae;pe.fire(pt.micro,E),pt.micro.includes("blink")&&C.blink(.12);const dt=(F,Ft=0)=>Ft>0?Math.floor((_-F)/Ft)>Math.floor((Qt-F)/Ft):Qt<F&&_>=F,H=L==="walk"||L==="run",it=L==="run"&&pt.speed<6,X=H&&!it,k=L==="hop",K=L==="stare",R=L==="sniff"||L==="refusePush"&&_<.7,at=L==="gulp",st=L==="chomp",bt=L==="tumble",At=L==="sleep"||L==="coma",Rt=L==="groom"||L==="refusePush"&&_>=1.4,Ht=L==="happy"||pt.pet>.3,Zt=pt.squish,wt=Math.max(0,Math.min(3,Math.round(pt.cheeks??0))),Vt=_%1.8,ce=_%2.2,ft=_%.7,oe=L==="absorb";jt.step(lt),mt=ot(mt,L==="sit"||L==="breathe"||L==="listen"||L==="think"||Rt||at||st?1:0,8,lt),Y=ot(Y,L==="loaf"||At?1:0,5,lt),It=ot(It,R?_<.3?nn(_/.3,.12):1:0,12,lt),D=ot(D,bt||L==="fall"?1:0,14,lt);const kt=L==="faint"?_<.4?0:Math.PI:0;J=ot(J,kt,6,lt),d=ot(d,it?1:0,it?12:16,lt),ht=ot(ht,At?1:0,At?6:10,lt),de&&!At&&(A=2),de=At,A=Math.max(0,A-lt);const Bt=L==="breathe"?pt.breath:Math.sin(E*(At?1.2:2.6)),ee=K?0:L==="breathe"?.1:At?.03:.025,Yt=pe.k("jiggle",wt>1?.5:.3)*.04;p.scale.set(1.1+ee*Bt+Yt,.95+ee*.6*Bt-Yt+.08*Y,1.05+ee*Bt+.06*Y),p.position.y=.34-.06*Y;let Ee=0,se=0,he=0;if(X){const F=Aa(pt.gait);he=Math.sin(F*Math.PI*4),Ee=Math.abs(Math.sin(F*Math.PI*4))*.015}if(it&&(he=Math.sin(E*Math.PI*2*5),Q-=5*.22/ut*lt,Ee=Math.abs(he)*.012),k){const F=ft/.7;Ee=F<.5?Math.sin(F*Math.PI)*.22:0,se=F<.5?.1:0,dt(.35,.7)&&jt.impulse(.2)}if(L==="happy"&&(Ee=Math.abs(Math.sin(_*8))*.08,se=Math.sin(_*8)*.05),L==="dance"&&(Ee=Math.abs(Math.sin(E*6))*.07,se=Math.sin(E*12)*.04),pt.pet>.3&&(se=Math.sin(E*5)*.03*pt.pet),tt=ot(tt,Ee,40,lt),S=ot(S,se,22,lt),i.position.y=tt,bt){Tt&&(nt=0);const F=qn((_-.3)/.6);nt=(_<.3?0:xe(F))*Math.PI*2*(pt.facing===1?-1:1),_>.9&&_<1.3&&(nt+=Math.sin((_-.9)*8)*.3*(1-(_-.9)/.4))}else nt=ot(nt,0,10,lt);f.rotation.x=bt?nt*Math.cos(W):0,f.rotation.z=bt?-nt*Math.sin(W):0,f.position.y=.05*D,f.rotation.x+=-1.1*It,f.position.y+=.22*It;for(let F=0;F<2;F++){const Ft=F===0?-1:1,Pt=F===0?1:-1;let St=0,Dt=-Ft*.1,zt=0;(X||it)&&(St=he*Pt*.9,zt=-he*Pt*.9),It>.1&&(St=Mt(St,.6,It)),Rt&&(St=-2.3+Math.sin(E*14+F*Math.PI)*.3,Dt=-Ft*.35),(at||st||L==="think")&&(St=-1.9,Dt=-Ft*.45),L==="wave"&&F===1&&(Dt=2.2+Math.sin(E*12)*.3,St=-.4),L==="dance"&&(Dt=Ft*(.8+Math.sin(E*6+F*Math.PI)*.5),St=-.8),(L==="fall"||L==="drag")&&(Dt=Ft*1.2,St=Math.sin(E*10+F)*.4),L==="refusePush"&&_>=.7&&_<1.4&&(St=-.9-.6*be((_-.7)/.7)),G[F].rotation.x=ot(G[F].rotation.x,St,18,lt),G[F].rotation.z=ot(G[F].rotation.z,Dt,18,lt),q[F].rotation.x=ot(q[F].rotation.x,zt,18,lt);const ue=Math.max(Y,D,mt*.6);G[F].position.y=.2-.05*ue,q[F].position.y=.08-.06*ue,G[F].visible=D<.8,q[F].visible=D<.8}let Me=nr[wt];if(at){const F=Ae(Vt,1.2,.5);wt>=3?te=F>=0?be(F):0:F>=0&&(Me=Mt(nr[wt],nr[Math.min(3,wt+1)],nn(F,.12)))}else te=0;Zt>.01&&wt>0&&(Me*=1+.15*Zt),oe&&(Me=2),le=ot(le,Me,14,lt);const Gt=(X||it)&&wt>0?Math.sin(E*18)*.03*wt:0;for(let F=0;F<2;F++){const Ft=F===0?-1:1,Pt=le+(F===0?te*.5:0)+Gt;b[F].scale.set(Pt,Pt*.9,Pt),b[F].position.x=Ft*(.17+.03*(Pt-1))}if(at&&Vt<1.4){j.visible=!0;const F=Vt/1.4;j.position.set(0,.46+.06*Math.sin(F*Math.PI),.42-.1*qn((Vt-1.1)/.3)),j.rotation.z=F*Math.PI*4;const Ft=1-.8*qn((Vt-1.1)/.3);j.scale.setScalar(Ft)}else j.visible=!1;let Jt=0,Kt=.05*mt,ie=0;const Te=pe.k("glance",.25);pt.glance&&!K&&(Jt+=pt.glance.x*(.3+.25*Te),Kt+=-pt.glance.y*.2),L==="think"&&(ie=.22,Kt-=.25),L==="listen"&&(ie=-.2,Kt-=.1),L==="dizzy"&&(ie=Math.sin(E*6)*.3,Jt=Math.cos(E*4)*.3),R&&(Kt+=.9*It-.15),Rt&&(Kt+=.3),at&&(Kt+=Vt<1.4?.35:.1),st&&(Kt+=.25+Math.abs(Math.sin(E*16))*.06),L==="refusePush"&&_>=.7&&_<1.4&&(Jt+=pt.facing*.5),L==="shake"&&(Jt+=Math.sin(_*18)*.35*Math.max(0,1-_/.8)),Rt&&ce>1.8&&(ne=1),ne=Math.max(0,ne-lt*3),Jt+=Math.sin(E*40)*.15*ne,At&&(Kt+=.3),pt.pet>.05&&(Kt+=-.12*pt.pet),h.rotation.y=ot(h.rotation.y,Jt,12,lt),h.rotation.x=ot(h.rotation.x,Kt,12,lt),h.rotation.z=ot(h.rotation.z,ie,12,lt),h.position.y=.6-.08*Y;const Wt=L==="yawn"?be(Ae(_%2.4,.2,1.2)):0;w.scale.set(1+.5*Wt,1+2*Wt+(Ht?.6:0),1),w.position.y=-.09-.02*Wt;const ve=Math.max(pe.k("sniff",.3),R?1:0),Re=K?0:Math.sin(E*Math.PI*2*12)*.12*ve;for(let F=0;F<M.length;F++){const Pt=(F<3?-1:1)*(F%3-1)*.18;M[F].rotation.z=Pt+Re*(F%2===0?1:-1)}U.scale.y=.8+.15*Math.sin(E*Math.PI*2*12)*ve;for(let F=0;F<2;F++){let Pt=-(F===0?-1:1)*.25,St=-(Ee-tt)*6;(K||L==="listen")&&(St-=.3),Zt>.1&&(St=Mt(St,1,Zt)),At&&(St=.6),D>.5&&(St=1.4),V[F].rotation.x=ot(V[F].rotation.x,St,14,lt),V[F].rotation.z=ot(V[F].rotation.z,Pt,14,lt),V[F].visible=D<.8}C.blinkEnabled=!K;let Se="open";L==="faint"||At?Se="closed":Ht||L==="dance"||L==="breathe"||k?Se="happy":K||L==="drag"||L==="fall"||L==="listen"?Se="wide":L==="dizzy"?Se="dizzy":Zt>.25||L==="offended"?Se="squint":L==="loaf"&&(Se="half"),C.lidOverride=-1,C.update(lt,pt.glance,Se,E);let Pe=pt.facing===1?1.05:-1.05;!X&&L!=="spin"&&L!=="tailchase"&&(Pe*=.3),it&&(Pe=pt.facing*1.45),L==="spin"&&(Pe=W+lt*11),L==="tailchase"&&(Pe=W+lt*7),bt&&(Pe=pt.facing*1.4),k&&(Pe=Mt(Pe,0,bn(ft,.4,.3))),L==="offended"&&(Pe+=Math.PI),W=L==="spin"||L==="tailchase"?Pe:ot(W,Pe,7,lt),i.rotation.y=W;let De=0,We=0;if(L==="dance"&&(De=Math.sin(E*6)*.18),L==="dizzy"&&(De=Math.sin(E*5)*.12),L==="drag"&&(De=Math.sin(E*2.5)*.08,We=-.3),X&&(We=.08),i.rotation.z=De+J,i.rotation.x=We,L==="faint"&&_<.4&&(i.position.y=Math.sin(_*Math.PI*2.5)*.1+.02),J>.3&&(i.position.y=.5*(J/Math.PI)),$.visible=d>.01,$.visible){const F=it?nn(d,.1):d;$.scale.setScalar(Math.max(.001,F)),Z.rotation.z=Q}if(Lt.visible=ht>.01||A>0,Lt.visible){const F=At?nn(ht,.08):ht;Lt.scale.set(Math.max(.001,F),Math.max(.001,F*(1+.04*Bt)),Math.max(.001,F)),Lt.position.y=0,gt.visible=A>0,A>0&&(Lt.scale.setScalar(Math.max(Lt.scale.x,.001)),gt.scale.setScalar(1/Math.max(.001,Lt.scale.x)),gt.position.set(.02,.86,.1),gt.rotation.set(.2,.6,.1))}const ge=ht>.6;p.visible=!ge,u.visible=!ge,g.visible=!ge,x.visible=!ge&&$t,T.visible=!ge&&B,m.visible=!ge;for(const F of h.children)F.visible=!ge||V.includes(F);for(const F of P)F.visible=!ge&&B;f.position.y-=.2*ht;const v=Jn(Zt,.85),z=Math.max(.2,1+S),ct=v.sy*jt.sy*z,rt=v.sxz*jt.sxz/Math.sqrt(z);i.scale.set(rt,ct,rt),pt.squishPoint&&Zt>.01&&(i.rotation.z+=-pt.squishPoint.x*.25*Zt,i.rotation.x+=pt.squishPoint.y*.15*Zt),Qt=_,ae=L}return{root:i,height:.78,colors:Fi.map(pt=>({id:pt.id,name:pt.name})),setColor:Ot,applyPalette:Et,update:me,mouth:N,head:h,dispose:()=>On(i)}}const dm={id:"hamster",name:"Barnaby the hamster",species:"hamster",personality:"a tiny anxious entrepreneur, stuffs his cheeks, runs the wheel, guards the stash",defaultColor:"golden",create:um},Dn=[{id:"tricolour",name:"Tricolour",body:16249318,accent:14255930,patch2:3024934,belly:16513007,extra:15311782,nose:14259608,pattern:"tri"},{id:"cream",name:"Cream",body:15785138,accent:14860428,patch2:14860428,belly:16379608,extra:15246245,nose:14194586,pattern:"none"},{id:"ginger-white",name:"Ginger and white",body:16315370,accent:13795126,patch2:13795126,belly:16579059,extra:15311524,nose:14259608,pattern:"bicolour"},{id:"black-white",name:"Black and white",body:16315888,accent:2828071,patch2:2828071,belly:16645112,extra:15114403,nose:3813424,pattern:"bicolour"},{id:"abyssinian",name:"Abyssinian rosette",body:11562810,accent:8014116,patch2:8014116,belly:14198900,extra:14719130,nose:5913130,pattern:"rosette"},{id:"peruvian",name:"Peruvian long-hair",body:15324070,accent:10842429,patch2:10842429,belly:16115916,extra:15115429,nose:13209487,pattern:"long"}],pm=["chomp","coma","refusePush"],ri=.3,ss={x:1.1,y:.86,z:1.6},fl=.27,ul=-.06,ir=.3,sr=.37,dl=.1,ar=.225,mm=-.09;function ys(i,t,e,n,s,a){const r=new Us(i*1.012,24,16,e,n,s,a);return new tn(r,t)}function gm(){const i=new Nt,t=yt(Dn[0].body,{roughness:.95}),e=yt(Dn[0].accent,{roughness:.95}),n=yt(Dn[0].patch2,{roughness:.95}),s=yt(Dn[0].belly,{roughness:.95}),a=yt(Dn[0].extra,{roughness:.6}),r=yt(Dn[0].nose,{roughness:.5}),o=yt(2760732,{roughness:.7}),l=yt(16776176,{roughness:.4}),c=yt(14275272,{roughness:.6}),f=yt(13218394,{roughness:.9}),p=yt(13146722,{roughness:.85,side:An}),u=yt(11041349,{roughness:.85}),g=new Nt,x=Ct(ri,t,ss.x,ss.y,ss.z,24);x.position.set(0,fl,ul);const T=Ct(.27,s,1,.62,1.45,18);T.position.set(0,.2,-.02),g.add(T,x);const m=ys(ri,e,Math.PI*.95,Math.PI*1.05,0,1.5),h=ys(ri,n,.35,.8,.45,.75),y=ys(ri,e,Math.PI*.62,.5,.45,.8);x.add(m,h,y);const U=new Nt,w=[[.55,.7],[Math.PI-.55,.7],[1.2,1.1],[Math.PI-1.2,1.1],[Math.PI*1.25,.85],[Math.PI*1.75,.85],[Math.PI*1.5,.45],[Math.PI/2,.4]];for(const[H,it]of w){const X=new xt(-Math.cos(H)*Math.sin(it),Math.cos(it),Math.sin(H)*Math.sin(it)),k=Xe(.055,.02,e);k.position.copy(X).multiplyScalar(ri*.99),k.lookAt(X.clone().multiplyScalar(2));const K=Ct(.03,t,1,1,.8,8);K.position.copy(X).multiplyScalar(ri*1.03),U.add(k,K)}x.add(U);const C=yt(Dn[5].body,{roughness:1,side:An}),P=new Nt,M=Ct(ri,C,1.24,.82,1.7,24);M.position.y=.05,P.add(M);for(let H=0;H<28;H++){const it=H/28*Math.PI*2,X=Ct(.055,C,.8,1.5+H%3*.2,.8,8);X.position.set(Math.cos(it)*ri*1.16,-.05+H%2*.03,Math.sin(it)*ri*1.6),X.rotation.set(Math.sin(it)*.25,0,-Math.cos(it)*.25),P.add(X)}P.position.set(0,.17,ul-.02),g.add(P);const b=new Nt;b.position.set(0,ir,sr);const V=Ct(ar,t,1,.92,1.08,22);b.add(V);const N=Ct(.21,t,1.05,.88,1,18);N.position.set(0,ir-.03,sr-.13),g.add(N);const G=ys(ar,n,-Math.PI/2,Math.PI-.32,0,Math.PI*.62),q=ys(ar,e,Math.PI/2+.32,Math.PI-.32,0,Math.PI*.62);V.add(G,q);const j=Ct(.16,C,1.25,.5,1.2,14);j.position.set(0,.15,.02),j.rotation.x=.25,b.add(j);const I=Ct(.13,s,1.12,.8,.85,16);I.position.set(0,-.06,.165);const O=Ct(.03,r,1.3,.75,.7,10);O.position.set(0,-.015,.27);const $=qe(.006,.03,.006,o);$.position.set(0,-.045,.27);const Z=qe(.05,.012,.012,o);Z.position.set(0,-.1,.237);const ut=[];for(const H of[-1,1]){const it=qe(.016,.03,.008,l);it.position.set(H*.009,-.085,.25),it.visible=!1,b.add(it),ut.push(it)}b.add(I,O,$,Z);const et=new $n({spacing:.165,radius:.046,pupil:.043,y:.045,z:.135,whiteColor:1709330,color:789001});et.group.children.forEach((H,it)=>H.rotation.y=(it===0?-1:1)*.55),b.add(et.group);const _t=[];for(const H of[-1,1])for(let it=0;it<2;it++){const X=qe(.15,.004,.004,c);X.position.set(H*.15,-.05+it*.025,.2),X.rotation.y=-H*.45,X.rotation.z=H*(it===0?-.12:.1),b.add(X),_t.push(X)}const vt=[];for(const H of[-1,1]){const it=new Nt;it.position.set(H*.14,.15,-.06);const X=Ct(.092,e,1,.8,.28,14);X.position.set(H*.06,.03,0);const k=Ct(.062,a,1,.74,.25,12);k.position.set(H*.06,.025,.014),it.add(X,k),it.rotation.set(-.2,H*.5,-H*.8),b.add(it),vt.push(it)}const Lt=new Nt;Lt.position.set(.03,-.1,.245),Lt.rotation.set(.35,.55,0);const gt=qe(.014,.008,.26,f);gt.position.z=.13;const W=qe(.012,.007,.2,f);W.position.set(.01,.006,.1),W.rotation.y=-.35,Lt.add(gt,W),Lt.visible=!1,b.add(Lt);const tt=new Ve;tt.position.set(0,-.1,.285),b.add(tt),g.add(b);const mt=[],Y=[[-.16,.24],[.16,.24],[-.17,-.34],[.17,-.34]];for(const[H,it]of Y){const X=new Nt;X.position.set(H,dl,it);const k=wn(.05,.02,t);k.position.y=-.035;const K=Ct(.048,a,1,.45,1.5,10);K.position.set(0,-.08,.025),X.add(k,K),g.add(X),mt.push(X)}i.add(g);const It=new Nt,D=.42,nt=new tn(new Ns(D,D,.78,24,1,!0,Math.PI/2,Math.PI),p);nt.rotation.x=Math.PI/2;const J=new tn(new us(D,24,0,Math.PI),p);J.position.z=-.39;const S=Xe(D,.03,u,Math.PI);S.position.z=.39;const d=Xe(D,.03,u,Math.PI);d.position.z=-.39;const Q=[];for(const H of[.55,1.15,1.99,2.59]){const it=qe(.012,.012,.78,u);it.position.set(Math.cos(H)*(D+.005),Math.sin(H)*(D+.005),0),Q.push(it)}It.add(nt,J,S,d,...Q),It.position.set(0,0,-.16),It.scale.setScalar(.001),It.visible=!1,i.add(It);let ht=0,A=0,le=0,te=0,ae=0,Qt=0,de=0,ne=0,$t=0,B=0,pe=0,jt=0,Ot=0,Et="",me=0;const pt=new Zn,lt=new Vi;function E(H){const it=H==="tri"||H==="bicolour";m.visible=it,h.visible=it,y.visible=H==="tri",G.visible=it,q.visible=it,U.visible=H==="rosette",P.visible=H==="long",j.visible=H==="long"}function _(H){const it=Dn.find(X=>X.id===H)??Dn[0];t.color.setHex(it.body),e.color.setHex(it.accent),n.color.setHex(it.patch2),s.color.setHex(it.belly),a.color.setHex(it.extra),r.color.setHex(it.nose),C.color.setHex(it.body),et.setColors("#0c0a09","#1a1512"),E(it.pattern)}function L(H){t.color.set(H.base),e.color.set(H.markings),n.color.set(H.markings),s.color.set(H.belly),a.color.set(H.nose),r.color.set(H.nose),C.color.set(H.base),E("none"),m.visible=!0,et.setColors(H.eye,H.eye)}function Tt(H,it){const X=H.time*H.tempo,k=H.t*H.tempo,K=Qn(H.anim,pm);K!==Et&&(me=0),pt.fire(H.micro,X),H.micro.includes("blink")&&et.blink(.15),H.micro.includes("earFlick")&&(Ot=1-Ot);const R=(qt,Xt=0)=>Xt>0?Math.floor((k-qt)/Xt)>Math.floor((me-qt)/Xt):me<qt&&k>=qt,at=K==="walk"||K==="run",st=K==="run"&&H.speed>6,bt=K==="hop",At=K==="stare",Rt=K==="reach"||K==="wave",Ht=K==="gulp",Zt=K==="chomp",wt=K==="melt"||K==="coma",Vt=K==="shiver",ce=K==="offended",ft=K==="dance",oe=K==="tumble",Ut=K==="sleep",kt=K==="groom",Bt=K==="refusePush",ee=K==="happy"||H.pet>.3,Yt=H.squish;lt.step(it),le=ot(le,K==="sit"||K==="breathe"||K==="listen"||K==="think"||kt||Ht||Zt?1:0,8,it),te=ot(te,K==="loaf"||Ut||Vt||oe?1:0,6,it),ae=ot(ae,Rt?k<.3?nn(k/.3,.1):1:0,10,it),Qt=ot(Qt,wt?k<.35?nn(k/.35,.12):1:0,9,it),de=ot(de,Vt?1:0,Vt?7:10,it),ne=ot(ne,oe||K==="fall"?1:0,14,it),pe=ot(pe,st?1:0,8,it);const se=K==="faint"?k<.4?0:Math.PI:0;$t=ot($t,se,6,it);const he=K==="breathe"?H.breath:Math.sin(X*(Ut?1.5:2.4)),Me=At?0:K==="breathe"?.08:Ut?.03:.02,Gt=pt.k("jiggle",.3)*.03,Jt=H.pet>.2?Math.sin(X*Math.PI*2*18)*.006*H.pet:0;x.scale.set(ss.x*(1+Me*he+Gt+.06*te+.14*Qt),ss.y*(1+Me*.6*he-Gt+.04*te-.2*Qt),ss.z*(1+.08*B+.04*Qt-.2*ne)),x.position.y=fl-.05*te-.07*Qt,T.position.y=.2-.05*te-.07*Qt,P.position.y=.17-.05*te-.07*Qt;let Kt=0,ie=0,Te=0,Wt=0,ve=0;if(at&&(Kt=Math.abs(Math.sin(H.gait))*(st?.03:.012),ie=st?.08:0),bt){const qt=k%.8,_e=Math.floor(k/.8)%2===0?1:-1,Oe=qt<.42?Math.sin(qt/.42*Math.PI):0;Kt=Oe*.26,Te=.45*Oe*_e,Wt=-.6*Oe*_e,ve=Oe,ie=Oe*.06,R(.42,.8)&&lt.impulse(.22)}K==="happy"&&(Kt=Math.abs(Math.sin(k*8))*.06,ie=Math.sin(k*8)*.04),ft&&(Te=Math.sin(X*Math.PI*2*2)*.2),A=ot(A,Kt,40,it),B=ot(B,ie,22,it),i.position.y=A,g.rotation.y=Te,g.rotation.z=ft?Math.sin(X*Math.PI*2*2+.6)*.05:0,g.position.x=Jt;let Re=-.32*ae-.1*le;kt&&(Re-=.16),oe&&(Re+=k*Math.PI*2.4%(Math.PI*2)),g.rotation.x=Re,g.position.y=.06*ae+.05*ne;const Se=Vt?Math.max(0,Math.sin(k*.9))*.08:0;g.position.z=mm-.14*de+Se;for(let qt=0;qt<4;qt++){const Xt=mt[qt],_e=qt<2,Oe=qt%2===0?-1:1,Ge=qt===0||qt===3?0:Math.PI;let Ce=0,Qe=0,fe=0;if(at){const ze=fo(H.gait,Ge);Ce=ze.swing*(st?.95:.7),fe=ze.lift*(st?.035:.025)}ft&&(Ce=Math.sin(X*Math.PI*2*2+Ge)*.35),bt&&(Qe=Oe*.55*ve,Ce=(_e?-.4:.5)*ve),(K==="fall"||K==="drag")&&(Qe=Oe*.7,Ce=Math.sin(X*10+qt)*.4),ae>0&&(Ce=Mt(Ce,_e?-.5:.25,ae)),K==="wave"&&qt===1&&(Ce=-1.5+Math.sin(X*12)*.35,Qe=.3),kt&&_e&&(Ce=-2.1+Math.sin(X*Math.PI*2*5+qt*Math.PI)*.3,Qe=-Oe*.25),Qt>0&&(Ce=Mt(Ce,_e?-1:1.4,Qt)),Bt&&_e&&k>=.6&&k<1.3&&(Ce=-.5*be((k-.6)/.7)),Xt.rotation.x=ot(Xt.rotation.x,Ce,18,it),Xt.rotation.z=ot(Xt.rotation.z,Qe,18,it);const rn=Math.max(te,ne)*(1-Qt);Xt.scale.y=Math.max(.15,1-.85*rn),Xt.position.y=dl+fe+.02*rn-.05*Qt,Xt.visible=ne<.8}let Pe=Wt,De=.04*le,We=0;H.glance&&!At&&(Pe+=H.glance.x*.35,De+=-H.glance.y*.2),Rt&&(De+=-.42*ae),K==="sniff"&&(De+=-.25+Math.sin(X*3)*.05),K==="think"&&(We=.22,De-=.15),K==="listen"&&(We=-.15,De-=.1),K==="dizzy"&&(We=Math.sin(X*6)*.3,Pe=Math.cos(X*4)*.3),ce&&k<.95&&(De+=-.25),ft&&(De+=-.2),kt&&(De+=.35),Ht&&(De+=.08+Math.abs(Math.sin(X*Math.PI*6))*.035),Zt&&(De+=.25+ci(k)*.12),Bt&&(k<.6?De+=.35:k<1.3?De+=.2:Pe+=Math.sin(k*18)*.35*Math.max(0,1-(k-1.3)/.8)),K==="shake"&&(Pe+=Math.sin(k*18)*.35*Math.max(0,1-k/.8)),Qt>0&&(De+=.18*Qt),Ut&&(De+=.12),H.pet>.05&&(De+=.12*H.pet),(kt&&k%2.4>2||K==="shrug"&&k<.5)&&(jt=1),jt=Math.max(0,jt-it*3),Pe+=Math.sin(X*40)*.14*jt,g.rotation.z+=Math.sin(X*40+1)*.05*jt,b.rotation.y=ot(b.rotation.y,Pe,12,it),b.rotation.x=ot(b.rotation.x,De,12,it),b.rotation.z=ot(b.rotation.z,We,12,it),b.position.y=ir-.04*te-.08*Qt,b.position.z=sr+(Bt&&k>=.6&&k<1.3?.06*be((k-.6)/.7):0);let ge=0;Rt&&(ge=be(Ae(k%.7,.05,.4))*1),ce&&k<.95&&(ge=Math.sin(X*Math.PI*2*15)>0?.45:0),K==="yawn"&&(ge=be(Ae(k%2.4,.2,1.2))*1.3),(Ht||Zt)&&(ge=Math.abs(Math.sin(X*Math.PI*6))*.35),Z.scale.set(1+.4*ge,1+2.5*ge+(ee?.4:0),1),Z.position.y=-.1-.018*ge;for(const qt of ut)qt.visible=ge>.3;if(Lt.visible=Ht,Ht){const qt=k%3/3,Xt=1-.85*Math.floor(qt*6)/6;gt.scale.z=Xt,gt.position.z=.13*Xt,W.visible=Math.floor(k/3)%2===1}const v=Math.max(pt.k("sniff",.3),K==="sniff"?1:0),z=At?0:Math.sin(X*Math.PI*2*10)*v;O.scale.set(1.3*(1+.08*z),.75*(1+.15*z),.7),O.position.y=-.015+.006*z;for(let qt=0;qt<_t.length;qt++){const Xt=qt<2?-1:1;_t[qt].rotation.z=Xt*(qt%2===0?-.12:.1)+z*.08*(qt%2===0?1:-1)}const ct=pt.k("earFlick",.25);for(let qt=0;qt<2;qt++){const Xt=qt===0?-1:1;let _e=-Xt*.8,Oe=-.2;(At||K==="listen")&&(_e=-Xt*.45),pe>0&&(Oe=Mt(Oe,.7,pe)),bt&&(_e=-Xt*(.8+.5*ve)),Yt>.1&&(_e=Mt(_e,-Xt*1.4,Yt)),Qt>0&&(_e=Mt(_e,-Xt*1.3,Qt)),vt[qt].rotation.z=ot(vt[qt].rotation.z,_e,14,it),vt[qt].rotation.x=ot(vt[qt].rotation.x,Oe,14,it),vt[qt].rotation.x+=qt===Ot?ct*.6:0,vt[qt].visible=ne<.8}et.blinkEnabled=!At;let rt="open";K==="faint"||Ut?rt="closed":ee||bt||ft||K==="breathe"?rt="happy":At||K==="drag"||K==="fall"||Vt?rt="wide":K==="dizzy"?rt="dizzy":Yt>.25||ce?rt="squint":(K==="loaf"||Qt>.5)&&(rt="half"),et.lidOverride=-1,et.update(it,H.glance,rt,X);let F=H.facing===1?1.35:-1.35;!at&&K!=="spin"&&K!=="tailchase"&&(F=H.facing*.72),K==="spin"&&(F=ht+it*11),K==="tailchase"&&(F=ht+it*7),oe&&(F=H.facing*1.4),bt&&(F=Mt(F,H.facing*.4,bn(k%.8,.5,.3))),ce&&k>=.95&&(F+=Math.PI*.85),Vt&&(F=H.facing*.45),ht=K==="spin"||K==="tailchase"?F:ot(ht,F,7,it),i.rotation.y=ht;let Ft=0,Pt=0;if(K==="dizzy"&&(Ft=Math.sin(X*5)*.12),K==="drag"&&(Ft=Math.sin(X*2.5)*.08,Pt=-.3),i.rotation.z=Ft+$t,i.rotation.x=Pt,K==="faint"&&k<.4&&(i.position.y=Math.sin(k*Math.PI*2.5)*.08+.02),$t>.3&&(i.position.y=.6*($t/Math.PI)),It.visible=de>.01,It.visible){const qt=Vt?nn(qn(de),.1):de;It.scale.setScalar(Math.max(.001,qt))}const St=Jn(Yt,.85),Dt=Math.max(.2,1+B*.5),zt=St.sy*lt.sy/Math.sqrt(Dt),ue=St.sxz*lt.sxz;i.scale.set(ue,zt,ue*Dt),H.squishPoint&&Yt>.01&&(i.rotation.z+=-H.squishPoint.x*.25*Yt,i.rotation.x+=H.squishPoint.y*.15*Yt),me=k,Et=K}return _(Dn[0].id),{root:i,height:.75,colors:Dn.map(H=>({id:H.id,name:H.name})),setColor:_,applyPalette:L,update:Tt,mouth:tt,head:b,legs:mt,dispose:()=>On(i)}}const _m={id:"guineapig",name:"Nugget the guinea pig",species:"guineapig",personality:"an excitable foodie with big wheek energy, popcorns when happy, easily spooked but brave once fed",defaultColor:"tricolour",create:gm};function Mm(){return{anim:"idle",facing:1,t:0,time:0,speed:0,gait:0,glance:null,squish:0,squishPoint:null,pet:0,breath:0,dizzy:0,tempo:1,micro:[]}}const cc=[Hp,qp,$p,Qp,em,sm,om,hm,dm,_m];function xm(i){return cc.find(t=>t.id===i)}function vm(i,t,e){typeof e=="string"?i.setColor(e):i.applyPalette?.(uc(t,e.custom))}const Sm={cat:{head:{x:0,y:.225,z:-.02,s:1},face:{x:0,y:.05,z:.255,s:1},neck:{x:0,y:-.2,z:-.04,s:1,rx:.25}},dog:{head:{x:0,y:.235,z:-.02,s:1.02},face:{x:0,y:.045,z:.26,s:1.08},neck:{x:0,y:-.22,z:-.06,s:1.05,rx:.25}},dragon:{head:{x:0,y:.235,z:.02,s:.9},face:{x:0,y:.055,z:.255,s:1.12,sx:1.05},neck:{x:0,y:-.22,z:-.04,s:1.05,rx:.2}},duck:{head:{x:0,y:.225,z:-.01,s:.98},face:{x:0,y:.065,z:.245,s:1},neck:{x:0,y:-.19,z:.03,s:.95,rx:.2}},penguin:{head:{x:0,y:.2,z:0,s:.92},face:{x:0,y:.025,z:.262,s:.85},neck:{x:0,y:-.2,z:0,s:1.05,rx:.1}},frog:{head:{x:0,y:.19,z:-.1,s:.85},face:{x:0,y:.17,z:.2,s:1.3,sx:1.25},neck:{x:0,y:-.15,z:-.02,s:1.2,rx:.1}},slime:{head:{x:0,y:.815,z:0,s:1.15},face:{x:0,y:.465,z:.475,s:1.25,sx:1.15},neck:{x:0,y:.22,z:0,s:2.05}},bunny:{head:{x:0,y:.22,z:.04,s:.92},face:{x:0,y:.035,z:.235,s:.98,sx:1.1},neck:{x:0,y:-.2,z:-.04,s:.98,rx:.25}},hamster:{head:{x:0,y:.235,z:-.01,s:.9},face:{x:0,y:.065,z:.225,s:.9},neck:{x:0,y:-.16,z:.06,s:1.08,rx:.3}},guineapig:{head:{x:0,y:.185,z:-.01,s:.8},face:{x:0,y:.05,z:.2,s:.95,sx:1.4},neck:{x:0,y:-.08,z:-.1,s:.95,rx:1.1}}},ym={bunny:{"party-hat":{z:.09,s:.8,rx:.25},"wizard-hat":{z:.09,s:.8,rx:.25},"chef-hat":{z:.08,s:.78,rx:.2},"kofi-cup-hat":{z:.09,s:.8,rx:.2},beanie:{z:.03}},dragon:{"flower-crown":{s:.85},"tiny-crown":{s:.85},headphones:{s:1.02,y:.2}},frog:{beanie:{y:.15,z:-.12},headphones:{y:.1,z:-.06,s:1.05}},slime:{headphones:{y:.72,s:1.6},beanie:{y:.93,s:1}}};function bm(i,t){const e=Sm[i],n=dc(t);return!e||!n?null:{...e[n.slot],...ym[i]?.[n.id]??{}}}const hc="perch-wear";function pl(i,t){return new tn(new Us(i,22,10,0,Math.PI*2,0,Math.PI/2),t)}function Oi(i,t,e){const n=new tn(new ba(i,t,10,28),e);return n.rotation.x=Math.PI/2,n}function ca(i,t){const e=new Nt;for(const s of[-1,1]){const a=Ct(i*.5,t,1,1,.6,12);a.position.set(s*i*.36,i*.15,0),e.add(a)}const n=Ze(i*.62,i*.9,t,12);return n.rotation.z=Math.PI,n.scale.z=.6,n.position.y=-i*.38,e.add(n),e}function rr(i,t,e){const n=new Nt;for(const a of[-1,1]){const r=Ze(i*.42,i*.62,t,10);r.rotation.z=a*(Math.PI/2),r.scale.set(1,1,.55),r.position.x=a*i*.3,n.add(r)}const s=Ct(i*.16,e,1,1,.8,12);return n.add(s),n}const Em={"party-hat":()=>{const i=new Nt,t=Ze(.1,.26,yt(7324663),18);t.position.y=.11;const e=Xe(.088,.016,yt(16766287));e.rotation.x=Math.PI/2,e.position.y=0;const n=Xe(.055,.012,yt(16748465));n.rotation.x=Math.PI/2,n.position.y=.1;const s=Ct(.035,yt(16748465),1,1,1,12);return s.position.y=.245,i.add(t,e,n,s),i.rotation.z=-.18,i},bandana:()=>{const i=new Nt,t=yt(14238783);i.add(Oi(.19,.022,t));const e=Ze(.12,.17,t,3);e.rotation.set(-.2,0,Math.PI),e.scale.set(1.2,1,.25),e.position.set(0,-.07,.17);const n=yt(16777215);for(const[s,a]of[[-.04,-.035],[.04,-.035],[0,-.085]]){const r=Ct(.012,n,1,1,.4,8);r.position.set(s,a,.2),i.add(r)}return i.add(e),i},sunglasses:()=>{const i=new Nt,t=kn(1842466,{roughness:.1}),e=yt(1118481);for(const s of[-1,1]){const a=Ye(.078,.078,.02,t,20);a.rotation.x=Math.PI/2,a.scale.set(1.15,1,.9),a.position.set(s*.11,0,.035),i.add(a);const r=qe(.012,.012,.2,e);r.position.set(s*.19,.01,-.09),i.add(r)}const n=qe(.07,.016,.016,e);return n.position.set(0,.02,.035),i.add(n),i},bow:()=>{const i=rr(.17,yt(16743080),yt(14702463));return i.position.set(.1,-.01,.02),i.rotation.z=-.35,i},beanie:()=>{const i=new Nt,t=yt(6000111,{roughness:.95}),e=pl(.275,t);e.scale.set(1.04,.82,1),e.position.y=-.125;const n=Xe(.272,.038,yt(4157392,{roughness:.95}));n.rotation.x=Math.PI/2,n.position.y=-.11;const s=Ct(.055,yt(16774368,{roughness:1}),1,1,1,12);return s.position.y=.11,i.add(e,n,s),i},scarf:()=>{const i=new Nt,t=yt(15226698,{roughness:.95}),e=Oi(.19,.045,t);e.scale.set(1,1,1.2),i.add(e);const n=qe(.075,.17,.035,t);n.position.set(.08,-.1,.18),n.rotation.z=.15;const s=qe(.078,.02,.038,yt(16773600));return s.position.set(.087,-.15,.18),s.rotation.z=.15,i.add(n,s),i},"flower-crown":()=>{const i=new Nt,t=Xe(.19,.013,yt(5940811));t.rotation.x=Math.PI/2,t.position.y=-.03,i.add(t);const e=[16748465,16777215,16766287,12033279,16748465,16777215,16766287],n=yt(16757504);return e.forEach((s,a)=>{const r=a/e.length*Math.PI*2+.2,o=new Nt;o.position.set(Math.sin(r)*.19,-.02,Math.cos(r)*.19);const l=yt(s);for(let f=0;f<5;f++){const p=f/5*Math.PI*2,u=Ct(.02,l,1,1,.6,8);u.position.set(Math.cos(p)*.022,Math.sin(p)*.022+.01,0),o.add(u)}const c=Ct(.014,n,1,1,1,8);c.position.set(0,.01,.006),o.add(c),o.lookAt(Math.sin(r)*2,.3,Math.cos(r)*2),i.add(o)}),i},"round-specs":()=>{const i=new Nt,t=yt(9067051,{roughness:.5}),e=kn(14676991,{transparent:!0,opacity:.25,roughness:.05,depthWrite:!1});for(const s of[-1,1]){const a=Xe(.062,.009,t);a.position.set(s*.11,0,.01);const r=Ye(.058,.058,.004,e,18);r.rotation.x=Math.PI/2,r.position.set(s*.11,0,.01);const o=qe(.01,.01,.2,t);o.position.set(s*.175,.01,-.09),i.add(a,r,o)}const n=Xe(.024,.008,t,Math.PI);return n.position.set(0,.006,.012),i.add(n),i},"bell-collar":()=>{const i=new Nt;i.add(Oi(.19,.022,yt(13775947)));const t=yt(15909198,{metalness:.2,roughness:.35,emissive:3811840}),e=Ct(.04,t,1,1,1,14);e.position.set(0,-.045,.2);const n=qe(.045,.006,.01,yt(5914640));n.position.set(0,-.06,.238);const s=Xe(.014,.005,t);return s.position.set(0,-.005,.2),i.add(e,n,s),i},"chef-hat":()=>{const i=new Nt,t=yt(16448250,{roughness:.9}),e=Ye(.12,.125,.09,t,22);e.position.y=.02,i.add(e);for(const[n,s,a]of[[0,0,.1],[-.07,.02,.075],[.07,.02,.075],[0,-.06,.075],[0,.07,.07]]){const r=Ct(a,t,1,.85,1,14);r.position.set(n,.12,s),i.add(r)}return i.rotation.z=.12,i},headphones:()=>{const i=new Nt,t=yt(3093568,{roughness:.5}),e=Xe(.3,.02,t,Math.PI);e.position.set(0,-.2,-.04),i.add(e);const n=yt(16743001,{roughness:.5}),s=yt(3093568,{roughness:.9});for(const a of[-1,1]){const r=Ye(.085,.085,.06,n,18);r.rotation.z=Math.PI/2,r.position.set(a*.3,-.21,-.04);const o=Ye(.07,.07,.03,s,18);o.rotation.z=Math.PI/2,o.position.set(a*.27,-.21,-.04),i.add(r,o)}return i},"tiny-crown":()=>{const i=new Nt,t=yt(16106818,{metalness:.2,roughness:.35,emissive:3811840}),e=Ye(.09,.085,.05,t,20);e.position.y=0,i.add(e);const n=[15022416,4171765,5424235];for(let s=0;s<5;s++){const a=s/5*Math.PI*2,r=Ze(.025,.06,t,6);r.position.set(Math.sin(a)*.08,.05,Math.cos(a)*.08);const o=Ct(.012,t,1,1,1,8);o.position.set(Math.sin(a)*.08,.085,Math.cos(a)*.08),i.add(r,o)}for(let s=0;s<3;s++){const a=(s-1)*.6,r=Ct(.014,yt(n[s],{roughness:.2}),1,1,.6,8);r.position.set(Math.sin(a)*.09,0,Math.cos(a)*.09),i.add(r)}return i.rotation.z=.18,i},"wizard-hat":()=>{const i=new Nt,t=yt(3882895,{roughness:.8}),e=Ye(.2,.2,.014,t,24);e.position.y=-.01;const n=Ye(.075,.12,.17,t,20);n.position.y=.08;const s=Ze(.075,.16,t,20);s.position.set(0,.075,0);const a=new Nt;a.position.y=.165,a.rotation.z=-.5,a.add(s);const r=yt(16766287,{emissive:7033344});for(const[o,l,c,f]of[[.03,.06,.11,.02],[-.05,.11,.085,.014]]){const p=Ct(f,r,1,1,.4,6);p.position.set(o,l,c),i.add(p)}return i.add(e,n,a),i.rotation.z=.1,i},"heart-pin":()=>{const i=new Nt;i.add(Oi(.19,.012,yt(16751288)));const t=ca(.085,kn(15089250));return t.position.set(0,-.05,.21),t.rotation.x=-.25,i.add(t),i},"golden-bow":()=>{const i=yt(15909198,{metalness:.2,roughness:.35,emissive:3811840}),t=rr(.27,i,yt(16769162,{metalness:.2,roughness:.35,emissive:3811840}));return t.position.set(0,.03,.02),t.rotation.z=.08,t},"kofi-cup-hat":()=>{const i=new Nt,t=yt(16644851,{roughness:.4}),e=Ye(.1,.075,.12,t,22);e.position.y=.055;const n=Ye(.092,.092,.01,yt(7028514,{roughness:.3}),22);n.position.y=.11;const s=Ye(.094,.085,.045,yt(2730976),22);s.position.y=.05;const a=Xe(.035,.011,t);a.position.set(.1,.06,0);const r=ca(.035,yt(16735852));return r.position.set(0,.052,.094),i.add(e,n,s,a,r),i.scale.setScalar(1.3),i.rotation.z=-.12,i},"bucket-hat":()=>{const i=new Nt,t=yt(15320170,{roughness:.95}),e=pl(.16,t);e.scale.set(1,.75,1),e.position.y=0;const n=Ye(.17,.25,.04,t,26);n.position.y=-.005;const s=Ye(.162,.165,.03,yt(2792847,{roughness:.9}),26);return s.position.y=.025,i.add(e,n,s),i.rotation.z=.08,i},"gum-leaf":()=>{const i=new Nt,t=Ct(.075,yt(8364938,{roughness:.8}),.45,1,.12,12);t.position.set(-.035,.06,0),t.rotation.z=.55;const e=Ct(.07,yt(10207140,{roughness:.8}),.45,1,.12,12);e.position.set(.04,.055,.005),e.rotation.z=-.6;const n=Ct(.03,yt(11565903,{roughness:.7}),1,1.1,1,12);n.position.set(0,0,.02);const s=Ye(.018,.026,.012,yt(7227951),10);return s.position.set(0,.03,.02),i.add(t,e,n,s),i.position.set(.11,-.02,.03),i.rotation.z=-.35,i},"heart-specs":()=>{const i=new Nt,t=kn(16740252,{roughness:.25}),e=kn(16765408,{transparent:!0,opacity:.55,roughness:.05,depthWrite:!1});for(const s of[-1,1]){const a=ca(.12,t);a.scale.z=.25,a.position.set(s*.11,.005,.03);const r=ca(.095,e);r.scale.z=.2,r.position.set(s*.11,.01,.045);const o=qe(.01,.01,.2,t);o.position.set(s*.18,.01,-.09),i.add(a,r,o)}const n=qe(.06,.014,.014,t);return n.position.set(0,.02,.035),i.add(n),i},"bow-tie":()=>{const i=new Nt;i.add(Oi(.19,.012,yt(2829634)));const t=rr(.16,yt(12653087,{roughness:.6}),yt(9244184,{roughness:.6}));return t.position.set(0,-.03,.2),i.add(t),i},"pilot-goggles":()=>{const i=new Nt,t=yt(12092939,{metalness:.4,roughness:.35,emissive:2759680}),e=kn(10146280,{transparent:!0,opacity:.6,roughness:.05,depthWrite:!1});for(const s of[-1,1]){const a=Ye(.075,.08,.05,t,20);a.rotation.x=Math.PI/2,a.position.set(s*.11,0,.03);const r=Ye(.06,.06,.012,e,20);r.rotation.x=Math.PI/2,r.position.set(s*.11,0,.058),i.add(a,r)}const n=Oi(.27,.014,yt(7029286,{roughness:.8}));return n.position.set(0,0,-.23),i.add(n),i},"opal-tiara":()=>{const i=new Nt,t=yt(14673390,{metalness:.5,roughness:.25,emissive:1711394}),e=Xe(.16,.012,t,Math.PI);e.rotation.x=Math.PI/2,e.position.set(0,-.02,0),i.add(e);for(const r of[-.9,-.45,.45,.9]){const o=Ze(.016,.06,t,6);o.position.set(Math.sin(r)*.16,.015,Math.cos(r)*.16),i.add(o)}const n=Ct(.04,kn(9429230,{roughness:.05,iridescence:1,iridescenceIOR:1.8,emissive:1388602}),.8,1.1,.5,18);n.position.set(0,.04,.16);const s=Ct(.018,yt(15180784,{emissive:4857170}),1,1,.4,10);s.position.set(-.008,.05,.178);const a=Ze(.03,.07,t,8);return a.position.set(0,.03,.155),i.add(a,n,s),i},"santa-hat":()=>{const i=new Nt,t=yt(14034984,{roughness:.85}),e=yt(16448250,{roughness:1}),n=Ye(.08,.15,.13,t,22);n.position.y=.06;const s=new Nt;s.position.set(0,.12,0),s.rotation.z=-.95;const a=Ze(.08,.17,t,18);a.position.y=.075;const r=Ct(.04,e,1,1,1,12);r.position.y=.165,s.add(a,r);const o=Xe(.15,.035,e);return o.rotation.x=Math.PI/2,o.position.y=0,i.add(n,s,o),i.rotation.z=.12,i},"pumpkin-hat":()=>{const i=new Nt,t=yt(15895592,{roughness:.7}),e=yt(15039770,{roughness:.7}),n=Ct(.13,t,1,.72,1,20);n.position.y=.075,i.add(n);for(let r=0;r<6;r++){const o=r/6*Math.PI*2,l=Ct(.075,e,.7,1.15,.7,12);l.position.set(Math.sin(o)*.08,.075,Math.cos(o)*.08),i.add(l)}const s=Ye(.016,.022,.06,yt(5995054,{roughness:.9}),8);s.position.y=.18,s.rotation.z=.25;const a=Ct(.04,yt(8368202,{roughness:.8}),1,.15,.55,10);return a.position.set(.045,.175,.01),a.rotation.z=-.4,i.add(s,a),i.rotation.z=-.08,i},halo:()=>{const i=new Nt,t=yt(16110955,{metalness:.1,roughness:.4,emissive:5915392}),e=Oi(.13,.016,t);e.position.y=.13;const n=yt(16771491,{emissive:7033344}),s=Ct(.022,n,1,1,.45,8);s.position.set(.1,.17,.09);const a=Ct(.012,n,1,1,.45,6);return a.position.set(.14,.2,.05),i.add(e,s,a),i.rotation.z=.12,i}};function Tm(i){const t=Em[i];if(!t)return null;const e=t(),n=new Nt;return n.add(e),n.name=`wear:${i}`,n}function fc(i){return i.head??i.mouth?.parent??null}function Am(i){const t=fc(i),e=t?.getObjectByName(hc);!e||!t||(t.remove(e),On(e))}function wm(i,t,e){Am(i);const n=fc(i);if(!n)return;const s=new Nt;s.name=hc;for(const a of pc){const r=e[a];if(!r)continue;const o=bm(t,r),l=o?Tm(r):null;!o||!l||(l.position.set(o.x,o.y,o.z),l.scale.set(o.s*(o.sx??1),o.s,o.s),l.rotation.x=o.rx??0,s.add(l))}s.children.length&&n.add(s)}const Rm=400,Pm=[{id:"blink",meanMs:4500,sleepOk:!1,recipe:"Quick blink."},{id:"glance",meanMs:9e3,sleepOk:!1,recipe:"A 0.4 s look at the cursor, eyes before head."}];function Cm(){return{next:{},lastFireAt:-1/0}}function or(i,t){const e=Math.min(.999999,Math.max(0,t())),n=-i*Math.log(1-e);return Math.min(3*i,Math.max(.4*i,n))}function Im(i,t){return!0}function Lm(i,t,e,n,s){const a={...i.next};let r=i.lastFireAt;const o=[];let l=null;for(const c of t){if(a[c.id]===void 0){a[c.id]=e+or(c.meanMs,s);continue}if(!(a[c.id]>e)){if(!Im()){a[c.id]=e+or(c.meanMs,s);continue}(!l||a[c.id]<a[l.id])&&(l=c)}}return l&&e-r>=Rm&&(o.push(l.id),a[l.id]=e+or(l.meanMs,s),r=e),{state:{next:a,lastFireAt:r},fire:o}}const ml=["wave","happy","hop","stretch","sniff"];function Nm(i,t,e){const n=xm(t.species)??cc[0],s=n.create();vm(s,n.id,t.color??n.defaultColor),wm(s,n.id,mc(t.accessories));const a=new Np({antialias:!0,alpha:!0,powerPreference:"low-power"});a.setPixelRatio(Math.min(2,devicePixelRatio)),a.outputColorSpace=Sn,a.toneMapping=Wn,a.setClearColor(0,0),a.domElement.setAttribute("aria-hidden","true"),i.appendChild(a.domElement);const r=new _h;r.add(new Fh(16777215,8358553,.85));const o=new Go(16773596,1.5);o.position.set(1.6,3.2,2.6);const l=new Go(10405375,.9);l.position.set(-2.2,2,-2.4),r.add(o,l);const c=new tn(new us(.42,32),new Vl({color:0,transparent:!0,opacity:.18,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.002,c.scale.set(1.25,.8,1),r.add(c,s.root);const f=Math.max(.6,s.height||1),p=new Nn(28,1,.05,60);p.position.set(0,f*.75,f*3.6),p.lookAt(0,f*.42,0);const u=()=>{const O=Math.max(1,i.clientWidth),$=Math.max(1,i.clientHeight);a.setSize(O,$,!1),a.domElement.style.width="100%",a.domElement.style.height="100%",p.aspect=O/$,p.updateProjectionMatrix()};u();const g=new ResizeObserver(()=>{u(),P||V(0)});g.observe(i);let x=Cm();const T=gc(n.id)?.micro??Pm;let m=0,h="wave",y=0,U=2.4,w=0,C=0,P=!1,M=!0;const b=O=>{m+=O,y+=O,y>U&&(h=h==="idle"?ml[Math.floor(Math.random()*ml.length)]:"idle",U=h==="idle"?5+Math.random()*4:2.4,y=0);let $=[];if(!e.matches){const Z=Lm(x,T,performance.now(),{},Math.random);x=Z.state,$=Z.fire}return{...Mm(),anim:e.matches?"idle":h,facing:1,t:e.matches?0:y,time:e.matches?0:m,glance:e.matches?{x:0,y:0}:{x:Math.sin(m*.6)*.5,y:Math.cos(m*.45)*.25},breath:e.matches?0:Math.sin(m*.8),micro:$}},V=O=>{s.update(b(O),O),s.root.position.x=0,a.render(r,p)},N=O=>{const $=Math.min(.05,C?(O-C)/1e3:.016);C=O,V($),w=requestAnimationFrame(N)},G=()=>{P||e.matches||!M||(P=!0,C=0,w=requestAnimationFrame(N))},q=()=>{P=!1,cancelAnimationFrame(w)},j=()=>{if(e.matches){q();for(let O=0;O<30;O++)V(1/30)}else G()};e.addEventListener("change",j);const I=new IntersectionObserver(O=>{M=O.some($=>$.isIntersecting),M?G():q()});I.observe(i);for(let O=0;O<30;O++)V(1/30);return G(),{cheer(){e.matches||(h="happy",y=0,U=2)},dispose(){q(),e.removeEventListener("change",j),g.disconnect(),I.disconnect(),s.dispose(),a.dispose(),a.domElement.remove()}}}export{Nm as mountPet};
