(()=>{var Zu=0,th=1,Ju=2;var Ts=1,Ku=2,Ar=3,is=0,mn=1,bn=2,As=0,Rr=1,Cr=2,eh=3,nh=4,ju=5;var Rs=100,Qu=101,tf=102,ef=103,nf=104,sf=200,rf=201,af=202,of=203,ih=204,sh=205,lf=206,cf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,Ao=0,Ro=1,Co=2,sr=3,Io=4,Po=5,Lo=6,Do=7,cl=0,xf=1,_f=2,mi=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,uh=7;var fh=300,Ui=301,ss=302,Ra=303,Ca=304,Ms=1e3,ci=1001,No=1002,Ze=1003,hl=1004;var dh=1005;var yn=1006,vf=1007;var Cs=1008;var Cn=1009,ph=1010,mh=1011,Ir=1012,ul=1013,ti=1014,Sn=1015,ei=1016,fl=1017,dl=1018,Is=1020,gh=35902,xh=35899,_h=1021,vh=1022,ni=1023,fi=1026,gi=1027,pl=1028,ml=1029,rs=1030,gl=1031;var xl=1033,Ia=33776,Pa=33777,La=33778,Da=33779,_l=35840,vl=35841,yl=35842,Ml=35843,bl=36196,Sl=37492,El=37496,wl=37488,Tl=37489,Na=37490,Al=37491,Rl=37808,Cl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,ql=36284,Ua=36285,Yl=36286;var Qr=2300,Uo=2301,Eo=2302,Vc=2303,Wc=2400,Xc=2401,qc=2402;var yf=3200;var $l=0,Mf=1,Fi="",ln="srgb",ta="srgb-linear",ea="linear",Oe="srgb";var wo=7680;var bf=519,Sf=512,Ef=513,wf=514,yh=515,Tf=516,Af=517,Mh=518,bh=519,Sh=35044;var Eh="300 es",qn=2e3,rr=2001;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=ar("canvas");return i.style.display="block",i}var cu={},or=null;function na(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Cf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=Cf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in cu||(cu[t]=!0,de(...i))}function If(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pf={[Ao]:Ao,[Co]:Lo,[Io]:Io,[sr]:Po,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Po]:sr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Fo=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function qd(i,t){return(i%t+t)%t}function gc(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Df(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ih=class Ih{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var yt=Ih,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var O=Ph,xc=new O,hu=new dn,Lh=class Lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],T=s[4],w=s[7],P=s[2],E=s[5],x=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*m+o*T+l*E,r[6]=a*g+o*w+l*x,r[1]=c*v+h*_+u*P,r[4]=c*m+h*T+u*E,r[7]=c*g+h*w+u*x,r[2]=f*v+d*_+p*P,r[5]=f*m+d*T+p*E,r[8]=f*g+d*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lh.prototype.isMatrix3=!0;var ge=Lh,_c=new ge,uu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let i={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ta]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Te=Yd();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=ar("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$d=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Zd=0,yc=new O,pn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=yn,a=Cs,o=ni,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=as(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=fh;pn.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(d+1)/2,P=(g+1)/2,E=(h+f)/4,x=(u+v)/4,A=(p+m)/4;return T>w&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=E/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=A/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var He=Dh,Bo=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ll=class ll{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,Kd)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),qa.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=qa.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=qa.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=qa.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],T=n[7],w=n[11],P=n[15],E=s[0],x=s[4],A=s[8],F=s[12],D=s[1],G=s[5],W=s[9],H=s[13],V=s[2],z=s[6],at=s[10],q=s[14],ft=s[3],Q=s[7],dt=s[11],At=s[15];return r[0]=a*E+o*D+l*V+c*ft,r[4]=a*x+o*G+l*z+c*Q,r[8]=a*A+o*W+l*at+c*dt,r[12]=a*F+o*H+l*q+c*At,r[1]=h*E+u*D+f*V+d*ft,r[5]=h*x+u*G+f*z+d*Q,r[9]=h*A+u*W+f*at+d*dt,r[13]=h*F+u*H+f*q+d*At,r[2]=p*E+v*D+m*V+g*ft,r[6]=p*x+v*G+m*z+g*Q,r[10]=p*A+v*W+m*at+g*dt,r[14]=p*F+v*H+m*q+g*At,r[3]=_*E+T*D+w*V+P*ft,r[7]=_*x+T*G+w*z+P*Q,r[11]=_*A+T*W+w*at+P*dt,r[15]=_*F+T*H+w*q+P*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,T=o*d-c*u,w=o*f-l*u,P=a*d-c*h,E=a*f-l*h,x=a*u-o*h;return e*(v*_-m*T+g*w)-n*(p*_-m*P+g*E)+s*(p*T-v*P+g*x)-r*(p*w-v*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,T=e*l-s*a,w=e*c-r*a,P=n*l-s*o,E=n*c-r*o,x=s*c-r*l,A=h*v-u*p,F=h*m-f*p,D=h*g-d*p,G=u*m-f*v,W=u*g-d*v,H=f*g-d*m,V=_*H-T*W+w*G+P*D-E*F+x*A;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/V;return t[0]=(o*H-l*W+c*G)*z,t[1]=(s*W-n*H-r*G)*z,t[2]=(v*x-m*E+g*P)*z,t[3]=(f*E-u*x-d*P)*z,t[4]=(l*D-a*H-c*F)*z,t[5]=(e*H-s*D+r*F)*z,t[6]=(m*w-p*x-g*T)*z,t[7]=(h*x-f*w+d*T)*z,t[8]=(a*W-o*D+c*A)*z,t[9]=(n*D-e*W-r*A)*z,t[10]=(p*E-v*w+g*_)*z,t[11]=(u*w-h*E-d*_)*z,t[12]=(o*F-a*G-l*A)*z,t[13]=(e*G-n*F+s*A)*z,t[14]=(v*T-p*P-m*_)*z,t[15]=(h*P-u*T+f*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,T=l*h,w=l*u,P=n.x,E=n.y,x=n.z;return s[0]=(1-(v+g))*P,s[1]=(d+w)*P,s[2]=(p-T)*P,s[3]=0,s[4]=(d-w)*E,s[5]=(1-(f+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(p+T)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===rr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===rr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ll.prototype.isMatrix4=!0;var Ce=ll,ks=new O,Zn=new Ce,Jd=new O(0,0,0),Kd=new O(1,1,1),Xi=new O,qa=new O,Nn=new O,du=new Ce,pu=new dn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,mu=new O,zs=new dn,wi=new Ce,Ya=new O,Hr=new O,Qd=new O,t0=new dn,gu=new O(1,0,0),xu=new O(0,1,0),_u=new O(0,0,1),vu={type:"added"},e0={type:"removed"},Hs={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,tn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Bn,n=new dn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ge}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Hr,Ya,this.up):wi.lookAt(Ya,Hr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e0),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};tn.DEFAULT_UP=new O(0,1,0);var ze=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=qd(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ec(a,r,t+1/3),this.g=Ec(a,r,t),this.b=Ec(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Te.workingToColorSpace(hn.copy(this),t),Math.round(we(hn.r*255,0,255))*65536+Math.round(we(hn.g*255,0,255))*256+Math.round(we(hn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=ln){Te.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(gs),Jn.s===0&&(Jn.h=gs.h),gs.s===0&&(gs.h=Jn.h);let n=gc(Jn.h,gs.h,e),s=gc(Jn.s,gs.s,e),r=gc(Jn.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new xe;xe.NAMES=Nf;var ur=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new O,Ti=new O,wc=new O,Ai=new O,Gs=new O,Vs=new O,yu=new O,Tc=new O,Ac=new O,Rc=new O,Cc=new He,Ic=new He,Pc=new He,fr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ti.subVectors(n,e),wc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ti),l=Kn.dot(wc),c=Ti.dot(Ti),h=Ti.dot(wc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ti.subVectors(t,e),Kn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),Tc.subVectors(t,n);let l=Gs.dot(Tc),c=Vs.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=Gs.dot(Ac),u=Vs.dot(Ac);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gs,a);Rc.subVectors(t,r);let d=Gs.dot(Rc),p=Vs.dot(Rc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Vs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return yu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(yu,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),Za.subVectors(this.max,Gr),Ws.subVectors(t.a,Gr),Xs.subVectors(t.b,Gr),qs.subVectors(t.c,Gr),!Lc(i0,Ws,Xs,qs,Za)))return!1;qi.subVectors(Xs,Ws),Yi.subVectors(qs,Xs),xs.subVectors(Ws,qs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return Lc(e,Ws,Xs,qs,Za)?(Ja.crossVectors(qi,Yi),e=[Ja.x,Ja.y,Ja.z],Lc(e,Ws,Xs,qs,Za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new O,new O,new O,new O,new O,new O,new O,new O],jn=new O,$a=new pi,Ws=new O,Xs=new O,qs=new O,qi=new O,Yi=new O,xs=new O,Gr=new O,Za=new O,Ja=new O,_s=new O,i0=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new O,Ka=new yt,s0=0,fn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.array)}};var dr=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},r0=new pi,Vr=new O,Dc=new O,Zi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):r0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Dc)),this.expandByPoint(Vr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},a0=0,Xn=new Ce,Nc=new tn,Ys=new O,Un=new pi,Wr=new pi,oi=new O,ja=new O,Qa=new O,qe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Un.min),Qa.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Un.min,Wr.min),Qa.addVectors(Un.max,Wr.max),Un.expandByPoint(ja),Un.expandByPoint(Qa)):(Un.expandByPoint(Wr.min),Un.expandByPoint(Wr.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),oi.add(Ys)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new O,l[F]=new O;let h=new O,u=new O,f=new O,d=new yt,p=new yt,v=new yt,m=new O,g=new O;function _(F,D,G){c[F]=c[D]=c[G]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,G),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,D),v.fromBufferAttribute(r,G),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let W=1/(p.x*v.y-v.x*p.y);isFinite(W)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(W),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(W),o[F].add(m),o[D].add(m),o[G].add(m),l[F].add(g),l[D].add(g),l[G].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,D=T.length;F<D;++F){let G=T[F],W=G.start,H=G.count;for(let V=W,z=Math.min(t.count,W+H);V<z;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new O,P=new O,E=new O,x=new O;function A(F){E.fromBufferAttribute(s,F),x.copy(E);let D=o[F];w.copy(D),w.sub(E.multiplyScalar(E.dot(D))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),P.crossVectors(x,D);let W=P.dot(l[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,W)}for(let F=0,D=n.count;F<D;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new fn(f,h,u)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=as()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new O,mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.data.array)}},Uc=new O,o0=new O,l0=new ge,Fn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l0.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},c0=0,Pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Rr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bs=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Xr=new O,Zs=new O,Js=new O,Ks=new yt,qr=new yt,Uf=new Ce,to=new O,Yr=new O,eo=new O,bu=new yt,Fc=new yt,Su=new yt,gr=class extends tn{constructor(t=new bs){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new mr(n,3,0,!1)),$s.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&le('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;no(to.set(-.5,-.5,0),Js,a,Zs,s,r),no(Yr.set(.5,-.5,0),Js,a,Zs,s,r),no(eo.set(.5,.5,0),Js,a,Zs,s,r),bu.set(0,0),Fc.set(1,0),Su.set(1,1);let o=t.ray.intersectTriangle(to,Yr,eo,!1,Xr);if(o===null&&(no(Yr.set(-.5,.5,0),Js,a,Zs,s,r),Fc.set(0,1),o=t.ray.intersectTriangle(to,eo,Yr,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:fr.getInterpolation(Xr,to,Yr,eo,bu,Fc,Su,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function no(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*Ks.x-s*Ks.y,qr.y=s*Ks.x+r*Ks.y):qr.copy(Ks),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(Uf)}var Ci=new O,Oc=new O,io=new O,so=new O,ra=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),so.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(io,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,T=n.z-a.z,w=Math.abs(l),P=Math.abs(c),E=Math.abs(h),x,A,F,D,G,W,H,V,z,at,q,ft;if(w>=P&&w>=E?(F=l,W=u,z=p,ft=g,l>=0?(x=c,A=h,D=f,G=d,H=v,V=m,at=_,q=T):(x=h,A=c,D=d,G=f,H=m,V=v,at=T,q=_)):P>=E?(F=c,W=f,z=v,ft=_,c>=0?(x=h,A=l,D=d,G=u,H=m,V=p,at=T,q=g):(x=l,A=h,D=u,G=d,H=p,V=m,at=g,q=T)):(F=h,W=d,z=m,ft=T,h>=0?(x=l,A=c,D=u,G=f,H=p,V=v,at=g,q=_):(x=c,A=l,D=f,G=u,H=v,V=p,at=_,q=g)),F===0)return null;let Q=x/F,dt=A/F,At=1/F,kt=D-Q*W,ae=G-dt*W,rt=H-Q*z,Ut=V-dt*z,Gt=at-Q*ft,ee=q-dt*ft,Ft=Gt*Ut-ee*rt,Qt=kt*ee-ae*Gt,Le=rt*ae-Ut*kt;if(s){if(Ft<0||Qt<0||Le<0)return null}else if((Ft<0||Qt<0||Le<0)&&(Ft>0||Qt>0||Le>0))return null;let re=Ft+Qt+Le;if(re===0)return null;let me=At*(Ft*W+Qt*z+Le*ft);return(re>0?me<0:me>0)?null:this.at(me/re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new Ce,vs=new ra,ro=new Zi,wu=new O,ao=new O,oo=new O,lo=new O,Tu=new O,Au=new O,Ru=new O,co=new yt,ho=new yt,uo=new yt,Bc=new He,fo=new He,Cu=new O,po=new O,Ie=class extends tn{constructor(t=new qe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Bc.fromBufferAttribute(a[c],e),o?fo.addScaledVector(Bc,u):fo.addScaledVector(Bc.sub(n),u))}n.add(fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(ro.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ro,wu)===null||vs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,P=T;w<P;w+=3){let E=o.getX(w),x=o.getX(w+1),A=o.getX(w+2);s=mo(this,g,t,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=mo(this,a,t,n,c,h,u,_,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=_,P=T;w<P;w+=3){let E=w,x=w+1,A=w+2;s=mo(this,g,t,n,c,h,u,E,x,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,T=m+1,w=m+2;s=mo(this,a,t,n,c,h,u,_,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function h0(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ao),i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",c,lo);let h=h0(i,t,e,n,ao,oo,lo,Cu);if(h){let u=new O;fr.getBarycoord(Cu,ao,oo,lo,u),s&&(i.getVertexAttribute("uv",o,co),i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",c,uo),h.uv=new yt().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),r&&(i.getVertexAttribute("uv1",o,co),i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",c,uo),h.uv1=new yt().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),a&&(i.getVertexAttribute("normal",o,Tu),i.getVertexAttribute("normal",l,Au),i.getVertexAttribute("normal",c,Ru),h.normal=new O().addScaledVector(Tu,u.x).addScaledVector(Au,u.y).addScaledVector(Ru,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};fr.getNormal(ao,oo,lo,f.normal),h.face=f,h.barycoord=u}return h}var aa=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,h=Ze,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Ce,Iu=new Ce,go=[],Pu=new pi,u0=new Ce,$r=new Ie,Zr=new Zi,sn=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Pu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Iu.multiplyMatrices(n,js),$r.matrixWorld=Iu,$r.raycast(t,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,pl,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new Zi,f0=new yt(.5,.5),xo=new O,Ji=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],T=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-a,d-h,g-p,P-_).normalize(),s[1].setComponents(c+a,d+h,g+p,P+_).normalize(),s[2].setComponents(c+o,d+u,g+v,P+T).normalize(),s[3].setComponents(c-o,d-u,g-v,P-T).normalize(),n)s[4].setComponents(l,f,m,w).normalize(),s[5].setComponents(c-l,d-f,g-m,P-w).normalize();else if(s[4].setComponents(c-l,d-f,g-m,P-w).normalize(),e===qn)s[5].setComponents(c+l,d+f,g+m,P+w).normalize();else if(e===rr)s[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=f0.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new Ce,zo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends pn{constructor(t=[],e=Ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_r=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends pn{constructor(t,e,n=ti,s,r,a,o=Ze,l=Ze,c,h=fi,u=1){if(h!==fi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Li{constructor(t,e=ti,n=Ui,s,r,a=Ze,o=Ze,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function p(v,m,g,_,T,w,P,E,x,A,F){let D=w/x,G=P/A,W=w/2,H=P/2,V=E/2,z=x+1,at=A+1,q=0,ft=0,Q=new O;for(let dt=0;dt<at;dt++){let At=dt*G-H;for(let kt=0;kt<z;kt++){let ae=kt*D-W;Q[v]=ae*_,Q[m]=At*T,Q[g]=V,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[g]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(kt/x),u.push(1-dt/A),q+=1}}for(let dt=0;dt<A;dt++)for(let At=0;At<x;At++){let kt=f+At+z*dt,ae=f+At+z*(dt+1),rt=f+(At+1)+z*(dt+1),Ut=f+(At+1)+z*dt;l.push(kt,ae,Ut),l.push(ae,rt,Ut),ft+=6}o.addGroup(d,ft,F),d+=ft,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Di=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ss=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function _(){let w=new O,P=new O,E=0,x=(e-t)/n;for(let A=0;A<=r;A++){let F=[],D=A/r,G=D*(e-t)+t;for(let W=0;W<=s;W++){let H=W/s,V=H*l+o,z=Math.sin(V),at=Math.cos(V);P.x=G*z,P.y=-D*n+m,P.z=G*at,u.push(P.x,P.y,P.z),w.set(z,x,at).normalize(),f.push(w.x,w.y,w.z),d.push(H,1-D),F.push(p++)}v.push(F)}for(let A=0;A<s;A++)for(let F=0;F<r;F++){let D=v[F][A],G=v[F+1][A],W=v[F+1][A+1],H=v[F][A+1];(t>0||F!==0)&&(h.push(D,G,H),E+=3),(e>0||F!==r-1)&&(h.push(G,W,H),E+=3)}c.addGroup(g,E,0),g+=E}function T(w){let P=p,E=new yt,x=new O,A=0,F=w===!0?t:e,D=w===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*D,0),f.push(0,D,0),d.push(.5,.5),p++;let G=p;for(let W=0;W<=s;W++){let V=W/s*l+o,z=Math.cos(V),at=Math.sin(V);x.x=F*at,x.y=m*D,x.z=F*z,u.push(x.x,x.y,x.z),f.push(0,D,0),E.x=z*.5+.5,E.y=at*.5*D+.5,d.push(E.x,E.y),p++}for(let W=0;W<s;W++){let H=P+W,V=G+W;w===!0?h.push(V,V+1,H):h.push(V+1,V,H),A+=3}c.addGroup(g,A,w===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class i extends Ss{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new O,w=new O,P=new O;for(let E=0;E<e.length;E+=3)d(e[E+0],T),d(e[E+1],w),d(e[E+2],P),l(T,w,P,_)}function l(_,T,w,P){let E=P+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let F=_.clone().lerp(w,A/E),D=T.clone().lerp(w,A/E),G=E-A;for(let W=0;W<=G;W++)W===0&&A===E?x[A][W]=F:x[A][W]=F.clone().lerp(D,W/G)}for(let A=0;A<E;A++)for(let F=0;F<2*(E-A)-1;F++){let D=Math.floor(F/2);F%2===0?(f(x[A][D+1]),f(x[A+1][D]),f(x[A][D])):(f(x[A][D+1]),f(x[A+1][D+1]),f(x[A+1][D]))}}function c(_){let T=new O;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(_),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let _=new O;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let w=m(_)/2/Math.PI+.5,P=g(_)/Math.PI+.5;a.push(w,1-P)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],w=a[_+2],P=a[_+4],E=Math.max(T,w,P),x=Math.min(T,w,P);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let w=_*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function p(){let _=new O,T=new O,w=new O,P=new O,E=new yt,x=new yt,A=new yt;for(let F=0,D=0;F<r.length;F+=9,D+=6){_.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),w.set(r[F+6],r[F+7],r[F+8]),E.set(a[D+0],a[D+1]),x.set(a[D+2],a[D+3]),A.set(a[D+4],a[D+5]),P.copy(_).add(T).add(w).divideScalar(3);let G=m(P);v(E,D+0,_,G),v(x,D+2,T,G),v(A,D+4,w,G)}}function v(_,T,w,P){P<0&&_.x===1&&(a[T]=_.x-1),w.x===0&&w.z===0&&(a[T]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Go=class extends yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Du=new O,Nu=new O,kc=new wh,zc=new wh,Hc=new wh,Ki=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),kc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),zc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Hc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(kc.calc(l),zc.calc(l),Hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function d0(i,t){let e=1-i;return e*e*t}function p0(i,t){return 2*(1-i)*i*t}function m0(i,t){return i*i*t}function Kr(i,t,e,n){return d0(i,t)+p0(i,e)+m0(i,n)}function g0(i,t){let e=1-i;return e*e*e*t}function x0(i,t){let e=1-i;return 3*e*e*i*t}function _0(i,t){return 3*(1-i)*i*i*t}function v0(i,t){return i*i*i*t}function jr(i,t,e,n,s){return g0(i,t)+x0(i,e)+_0(i,n)+v0(i,s)}var ha=class extends zn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends zn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(t,s.x,r.x,a.x,o.x),jr(t,s.y,r.y,a.y,o.y),jr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends zn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends zn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends zn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends zn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(t,s.x,r.x,a.x),Kr(t,s.y,r.y,a.y),Kr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,l.x,c.x,h.x,u.x),Uu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Ki,CubicBezierCurve:ha,CubicBezierCurve3:Vo,EllipseCurve:yr,LineCurve:ua,LineCurve3:Wo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:da,SplineCurve:pa}),qo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ma=class extends qo{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ha(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class extends ma{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}};function y0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=w0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ga(r,a,e,o,l,c,0),a}function Ff(i,t,e,n,s){let r;if(s===F0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fu(a/n|0,i[a],i[a+1],r);return r&&Mr(r,r.next)&&(_a(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||$e(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&I0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?b0(i,n,s,r):M0(i)){t.push(l.i,i.i,c.i),_a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=S0(Es(i),t),ga(i,t,e,n,s,r,2)):a===2&&E0(i,t,e,n,s,r):ga(Es(i),t,e,n,s,r,1);break}}}function M0(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Jr(s,o,r,l,a,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function b0(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=Yc(d,p,t,e,n),_=Yc(v,m,t,e,n),T=i.prevZ,w=i.nextZ;for(;T&&T.z>=g&&w&&w.z<=_;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Jr(o,h,l,u,c,f,T.x,T.y)&&$e(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Jr(o,h,l,u,c,f,w.x,w.y)&&$e(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Jr(o,h,l,u,c,f,T.x,T.y)&&$e(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=_;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Jr(o,h,l,u,c,f,w.x,w.y)&&$e(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function S0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&Bf(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function E0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let l=kf(a,o);a=Es(a,a.next),l=Es(l,l.next),ga(a,t,e,n,s,r,0),ga(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L0(c))}s.sort(T0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function T0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function A0(i,t){let e=R0(i,t);if(!e)return t;let n=kf(e,i);return Es(n,n.next),Es(e,e.next)}function R0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&C0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function C0(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function I0(i,t,e,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Yc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Of(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Of(i,t,e,n,s,r,a,o)}function D0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(xa(i,t)&&xa(t,i)&&U0(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Mr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function Bf(i,t,e,n){let s=vo($e(i,t,e)),r=vo($e(i,t,n)),a=vo($e(e,n,i)),o=vo($e(e,n,t));return!!(s!==r&&a!==o||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||a===0&&_o(e,i,n)||o===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function U0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kf(i,t){let e=$c(i.i,i.x,i.y),n=$c(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fu(i,t,e,n){let s=$c(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(t,e,n=2){return y0(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ou(t),Bu(n,t);let a=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bu(n,e[l]);let o=Zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var va=class i extends qe{constructor(t=new ji([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:O0,T,w=!1,P,E,x,A;if(g){T=g.getSpacedPoints(h),w=!0,f=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,ct),E=new O,x=new O,A=new O}f||(m=0,d=0,p=0,v=0);let F=o.extractPoints(c),D=F.shape,G=F.holes;!ui.isClockWise(D)&&(D=D.reverse());for(let ct=0,Rt=G.length;ct<Rt;ct++){let Mt=G[ct];ui.isClockWise(Mt)&&(G[ct]=Mt.reverse())}function H(ct){let Mt=10000000000000001e-36,Xt=ct[0];for(let Dt=1;Dt<=ct.length;Dt++){let J=Dt%ct.length,lt=ct[J],pt=lt.x-Xt.x,St=lt.y-Xt.y,bt=pt*pt+St*St,L=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(Xt.x),Math.abs(Xt.y)),pe=Mt*L*L;if(bt<=pe){ct.splice(J,1),Dt--;continue}Xt=lt}}H(D),G.forEach(H);let V=G.length,z=D;for(let ct=0;ct<V;ct++){let Rt=G[ct];D=D.concat(Rt)}function at(ct,Rt,Mt){return Rt||le("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(Rt,Mt)}let q=D.length;function ft(ct,Rt,Mt){let Xt,Dt,J,lt=ct.x-Rt.x,pt=ct.y-Rt.y,St=Mt.x-ct.x,bt=Mt.y-ct.y,L=lt*lt+pt*pt,pe=lt*bt-pt*St;if(Math.abs(pe)>Number.EPSILON){let Wt=Math.sqrt(L),te=Math.sqrt(St*St+bt*bt),mt=Rt.x-pt/Wt,Ot=Rt.y+lt/Wt,qt=Mt.x-bt/te,$t=Mt.y+St/te,I=((qt-mt)*bt-($t-Ot)*St)/(lt*bt-pt*St);Xt=mt+lt*I-ct.x,Dt=Ot+pt*I-ct.y;let M=Xt*Xt+Dt*Dt;if(M<=2)return new yt(Xt,Dt);J=Math.sqrt(M/2)}else{let Wt=!1;lt>Number.EPSILON?St>Number.EPSILON&&(Wt=!0):lt<-Number.EPSILON?St<-Number.EPSILON&&(Wt=!0):Math.sign(pt)===Math.sign(bt)&&(Wt=!0),Wt?(Xt=-pt,Dt=lt,J=Math.sqrt(L)):(Xt=lt,Dt=pt,J=Math.sqrt(L/2))}return new yt(Xt/J,Dt/J)}let Q=[];for(let ct=0,Rt=z.length,Mt=Rt-1,Xt=ct+1;ct<Rt;ct++,Mt++,Xt++)Mt===Rt&&(Mt=0),Xt===Rt&&(Xt=0),Q[ct]=ft(z[ct],z[Mt],z[Xt]);let dt=[],At,kt=Q.concat();for(let ct=0,Rt=V;ct<Rt;ct++){let Mt=G[ct];At=[];for(let Xt=0,Dt=Mt.length,J=Dt-1,lt=Xt+1;Xt<Dt;Xt++,J++,lt++)J===Dt&&(J=0),lt===Dt&&(lt=0),At[Xt]=ft(Mt[Xt],Mt[J],Mt[lt]);dt.push(At),kt=kt.concat(At)}let ae;if(m===0)ae=ui.triangulateShape(z,G);else{let ct=[],Rt=[];for(let Mt=0;Mt<m;Mt++){let Xt=Mt/m,Dt=d*Math.cos(Xt*Math.PI/2),J=p*Math.sin(Xt*Math.PI/2)+v;for(let lt=0,pt=z.length;lt<pt;lt++){let St=at(z[lt],Q[lt],J);Qt(St.x,St.y,-Dt),Xt===0&&ct.push(St)}for(let lt=0,pt=V;lt<pt;lt++){let St=G[lt];At=dt[lt];let bt=[];for(let L=0,pe=St.length;L<pe;L++){let Wt=at(St[L],At[L],J);Qt(Wt.x,Wt.y,-Dt),Xt===0&&bt.push(Wt)}Xt===0&&Rt.push(bt)}}ae=ui.triangulateShape(ct,Rt)}let rt=ae.length,Ut=p+v;for(let ct=0;ct<q;ct++){let Rt=f?at(D[ct],kt[ct],Ut):D[ct];w?(x.copy(P.normals[0]).multiplyScalar(Rt.x),E.copy(P.binormals[0]).multiplyScalar(Rt.y),A.copy(T[0]).add(x).add(E),Qt(A.x,A.y,A.z)):Qt(Rt.x,Rt.y,0)}for(let ct=1;ct<=h;ct++)for(let Rt=0;Rt<q;Rt++){let Mt=f?at(D[Rt],kt[Rt],Ut):D[Rt];w?(x.copy(P.normals[ct]).multiplyScalar(Mt.x),E.copy(P.binormals[ct]).multiplyScalar(Mt.y),A.copy(T[ct]).add(x).add(E),Qt(A.x,A.y,A.z)):Qt(Mt.x,Mt.y,u/h*ct)}for(let ct=m-1;ct>=0;ct--){let Rt=ct/m,Mt=d*Math.cos(Rt*Math.PI/2),Xt=p*Math.sin(Rt*Math.PI/2)+v;for(let Dt=0,J=z.length;Dt<J;Dt++){let lt=at(z[Dt],Q[Dt],Xt);Qt(lt.x,lt.y,u+Mt)}for(let Dt=0,J=G.length;Dt<J;Dt++){let lt=G[Dt];At=dt[Dt];for(let pt=0,St=lt.length;pt<St;pt++){let bt=at(lt[pt],At[pt],Xt);w?Qt(bt.x,bt.y+T[h-1].y,T[h-1].x+Mt):Qt(bt.x,bt.y,u+Mt)}}}Gt(),ee();function Gt(){let ct=s.length/3;if(f){let Rt=0,Mt=q*Rt;for(let Xt=0;Xt<rt;Xt++){let Dt=ae[Xt];Le(Dt[2]+Mt,Dt[1]+Mt,Dt[0]+Mt)}Rt=h+m*2,Mt=q*Rt;for(let Xt=0;Xt<rt;Xt++){let Dt=ae[Xt];Le(Dt[0]+Mt,Dt[1]+Mt,Dt[2]+Mt)}}else{for(let Rt=0;Rt<rt;Rt++){let Mt=ae[Rt];Le(Mt[2],Mt[1],Mt[0])}for(let Rt=0;Rt<rt;Rt++){let Mt=ae[Rt];Le(Mt[0]+q*h,Mt[1]+q*h,Mt[2]+q*h)}}n.addGroup(ct,s.length/3-ct,0)}function ee(){let ct=s.length/3,Rt=0;Ft(z,Rt),Rt+=z.length;for(let Mt=0,Xt=G.length;Mt<Xt;Mt++){let Dt=G[Mt];Ft(Dt,Rt),Rt+=Dt.length}n.addGroup(ct,s.length/3-ct,1)}function Ft(ct,Rt){let Mt=ct.length;for(;--Mt>=0;){let Xt=Mt,Dt=Mt-1;Dt<0&&(Dt=ct.length-1);for(let J=0,lt=h+m*2;J<lt;J++){let pt=q*J,St=q*(J+1),bt=Rt+Xt+pt,L=Rt+Dt+pt,pe=Rt+Dt+St,Wt=Rt+Xt+St;re(bt,L,pe,Wt)}}}function Qt(ct,Rt,Mt){l.push(ct),l.push(Rt),l.push(Mt)}function Le(ct,Rt,Mt){me(ct),me(Rt),me(Mt);let Xt=s.length/3,Dt=_.generateTopUV(n,s,Xt-3,Xt-2,Xt-1);ye(Dt[0]),ye(Dt[1]),ye(Dt[2])}function re(ct,Rt,Mt,Xt){me(ct),me(Rt),me(Xt),me(Rt),me(Mt),me(Xt);let Dt=s.length/3,J=_.generateSideWallUV(n,s,Dt-6,Dt-3,Dt-2,Dt-1);ye(J[0]),ye(J[1]),ye(J[3]),ye(J[1]),ye(J[2]),ye(J[3])}function me(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ye(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return B0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xo[s.type]().fromJSON(s)),new i(n,t.options)}},O0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-u),new yt(f,1-p),new yt(v,1-g)]:[new yt(o,1-l),new yt(h,1-u),new yt(d,1-p),new yt(m,1-g)]}};function B0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var br=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hn=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let T=0;T<c;T++){let w=T*u-r;p.push(w,-_,0),v.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,w=_+c*(g+1),P=_+1+c*(g+1),E=_+1+c*g;d.push(T,w,E),d.push(w,P,E)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ya=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new O,p=new yt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,T=_,w=_+n+1,P=_+n+2,E=_+1;o.push(T,w,E),o.push(w,P,E)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ma=class i extends qe{constructor(t=new ji([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];ui.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=ui.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],T=_[0]+u,w=_[1]+u,P=_[2]+u;n.push(T,w,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return k0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function k0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ni=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],T=g/n,w=a+T*o,P=t*Math.cos(w),E=Math.sqrt(t*t-P*P),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let F=A/e,D=s+F*r;u.x=-E*Math.cos(D),u.y=P,u.z=E*Math.sin(D),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(F+x,1-T),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let T=h[g][_+1],w=h[g][_],P=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&d.push(T,w,E),(g!==n-1||l<Math.PI)&&d.push(w,P,E)}this.setIndex(d),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qi=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,p=new O;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,w=(s+1)*v+m;l.push(g,_,w),l.push(_,T,w)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ws=class i extends qe{constructor(t=new da(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new yt,h=new O,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(d,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),_(),g()}function m(T){h=t.getPointAt(T/e,h);let w=a.normals[T],P=a.binormals[T];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,A=Math.sin(x),F=-Math.cos(x);l.x=F*w.x+A*P.x,l.y=F*w.y+A*P.y,l.z=F*w.z+A*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){let P=(s+1)*(T-1)+(w-1),E=(s+1)*T+(w-1),x=(s+1)*T+w,A=(s+1)*(T-1)+w;p.push(P,E,A),p.push(E,x,A)}}function _(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)c.x=T/e,c.y=w/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Ps(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function z0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var zf={clone:Ps,merge:gn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Mn=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-n;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,l=2*n-e;break;case qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,w=d*m-d*v;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+_*a[c+P]+T*a[l+P]+w*a[u+P];return r}},Ko=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},jo=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,_=u[g],T=u[g+1],w=t*f+p*2,P=h[w],E=h[w+1],x=W0(n,e,_,P,s);r[p]=Hf(x,v,T,E,m)}return r}};function Hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function V0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function W0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=V0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case Vc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Uo;var es=class extends Gn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Qr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Gn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Qr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var To={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new sl,Sr=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=new WeakMap,rl=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=To.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=tr.get(a);u===void 0&&(u=[],tr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ar("img");function l(){h(),e&&e(this);let u=tr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}tr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),To.remove(`image:${t}`);let f=tr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),To.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Sa=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new pn,a=new rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ea=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Er=class extends Ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Ce,Vu=new O,Wu=new O,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new O,bo=new dn,li=new O,wa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,bo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mo,bo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,bo,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new O,Xu=new yt,qu=new yt,un=class extends wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ta=class extends wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jc=class extends al{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,Tr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new un(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new un(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new un(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new un(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new un(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",X0=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",q0="[^"+Ah.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Rh),$0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),K0=new RegExp("^"+Y0+$0+Z0+J0+"$"),j0=["material","materials","bones","map"],So=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let e=K0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(So.includes(n)||So.includes(e.objectIndex)||So.includes(s)||So.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Kc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h3=new Float32Array(1);var Yu=new Ce,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(t,e=!0,n=[]){return jc(t,this,n,e),n.sort($u),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jc(t[s],this,n,e);return n.sort($u),n}};function $u(i,t){return i.distance-t.distance}function jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)jc(r[a],t,e,!0)}}var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var Qc=Nh;function Ch(i,t,e,n){let s=Q0(n);switch(e){case _h:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Sl:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Na:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(i){switch(i){case Cn:case ph:return{byteLength:1,components:1};case Ir:case mh:case ei:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case ti:case ul:case Sn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function op(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,am=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,om=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:xp,begin_vertex:_p,beginnormal_vertex:vp,bsdfs:yp,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Ip,common:Pp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Up,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:kp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Zp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:lm,lightprobes_pars_fragment:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:ym,morphcolor_vertex:Mm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Em,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Nm,opaque_fragment:Um,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:km,dithering_pars_fragment:zm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:$m,skinning_vertex:Zm,skinnormal_vertex:Jm,specularmap_fragment:Km,specularmap_pars_fragment:jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:v1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:E1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:k1,sprite_frag:z1},Ba=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:As});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Cs&&(e.minFilter=yn),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ie(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Ba(i,{minFilter:Cs,generateMipmaps:t,type:ei,colorSpace:ta,depthBuffer:e})}function Lr(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:mn,blending:As,depthTest:!1,depthWrite:!1})}function Vf(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H1=256,Xf=256,G1=512,Oh=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zl(6/r),16),H1),o=Math.min(2*a,Xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),Xf),G1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V1(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Vt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},_i={basic:{uniforms:gn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:gn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:gn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:gn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:gn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:gn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:gn([Vt.points,Vt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:gn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:gn([Vt.common,Vt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:gn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:gn([Vt.sprite,Vt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:gn([Vt.common,Vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:gn([Vt.lights,Vt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};_i.physical={uniforms:gn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Kl={r:0,b:0,g:0},W1=new Ce,ud=new ge;ud.set(-1,0,0,0,1,0,0,0,1);function X1(i,t,e,n,s,r){let a=new xe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(P){let E=P.isScene===!0?P.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Ui||x===ss||x===Ra||x===Ca)&&P.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(P):E=t.get(E)}return E}function m(P){let E=P.background,x=d.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(P,x));let A=P.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let F=E.image;if(!(F&&(E.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Oh(i)),x.renderTarget=p.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(P){let E=!1,x=v(P);x===null?T(a,o):x&&x.isColor&&(T(x,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,E){let x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new kn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ps(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=Te.getTransfer(x.colorSpace)!==Oe,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new Hn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ps(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Te.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function T(P,E){P.getRGB(Kl,Th(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,E=1){a.set(P),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,T(a,o)},render:g,addToRenderList:_,dispose:w}}function q1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(G,W,H,V,z){let at=!1,q=u(G,V,H,W);r!==q&&(r=q,c(r.object)),at=d(G,V,H,z),at&&p(G,V,H,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,w(G,W,H,V),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function u(G,W,H,V){let z=V.wireframe===!0,at=n[W.id];at===void 0&&(at={},n[W.id]=at);let q=G.isInstancedMesh===!0?G.id:0,ft=at[q];ft===void 0&&(ft={},at[q]=ft);let Q=ft[H.id];Q===void 0&&(Q={},ft[H.id]=Q);let dt=Q[z];return dt===void 0&&(dt=f(l()),Q[z]=dt),dt}function f(G){let W=[],H=[],V=[];for(let z=0;z<e;z++)W[z]=0,H[z]=0,V[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:H,attributeDivisors:V,object:G,attributes:{},index:null}}function d(G,W,H,V){let z=r.attributes,at=W.attributes,q=0,ft=H.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let At=z[Q],kt=at[Q];if(kt===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(kt=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(kt=G.instanceColor)),At===void 0||At.attribute!==kt||kt&&At.data!==kt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function p(G,W,H,V){let z={},at=W.attributes,q=0,ft=H.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let At=at[Q];At===void 0&&(Q==="instanceMatrix"&&G.instanceMatrix&&(At=G.instanceMatrix),Q==="instanceColor"&&G.instanceColor&&(At=G.instanceColor));let kt={};kt.attribute=At,At&&At.data&&(kt.data=At.data),z[Q]=kt,q++}r.attributes=z,r.attributesNum=q,r.index=V}function v(){let G=r.newAttributes;for(let W=0,H=G.length;W<H;W++)G[W]=0}function m(G){g(G,0)}function g(G,W){let H=r.newAttributes,V=r.enabledAttributes,z=r.attributeDivisors;H[G]=1,V[G]===0&&(i.enableVertexAttribArray(G),V[G]=1),z[G]!==W&&(i.vertexAttribDivisor(G,W),z[G]=W)}function _(){let G=r.newAttributes,W=r.enabledAttributes;for(let H=0,V=W.length;H<V;H++)W[H]!==G[H]&&(i.disableVertexAttribArray(H),W[H]=0)}function T(G,W,H,V,z,at,q){q===!0?i.vertexAttribIPointer(G,W,H,z,at):i.vertexAttribPointer(G,W,H,V,z,at)}function w(G,W,H,V){v();let z=V.attributes,at=H.getAttributes(),q=W.defaultAttributeValues;for(let ft in at){let Q=at[ft];if(Q.location>=0){let dt=z[ft];if(dt===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(dt=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(dt=G.instanceColor)),dt!==void 0){let At=dt.normalized,kt=dt.itemSize,ae=t.get(dt);if(ae===void 0)continue;let rt=ae.buffer,Ut=ae.type,Gt=ae.bytesPerElement,ee=Ut===i.INT||Ut===i.UNSIGNED_INT||dt.gpuType===ul;if(dt.isInterleavedBufferAttribute){let Ft=dt.data,Qt=Ft.isInterleavedBuffer===!0?Ft.stride:Ft.itemSize,Le=dt.offset;if(Ft.isInstancedInterleavedBuffer||Ft.isInstancedBufferAttribute){for(let re=0;re<Q.locationSize;re++)g(Q.location+re,Ft.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let re=0;re<Q.locationSize;re++)m(Q.location+re);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let re=0;re<Q.locationSize;re++)T(Q.location+re,kt/Q.locationSize,Ut,At,Qt*Gt,(Le+kt/Q.locationSize*re)*Gt,ee)}else{if(dt.isInstancedBufferAttribute){for(let Ft=0;Ft<Q.locationSize;Ft++)g(Q.location+Ft,dt.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<Q.locationSize;Ft++)m(Q.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ft=0;Ft<Q.locationSize;Ft++)T(Q.location+Ft,kt/Q.locationSize,Ut,At,kt*Gt,kt/Q.locationSize*Ft*Gt,ee)}}else if(q!==void 0){let At=q[ft];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(Q.location,At);break;case 3:i.vertexAttrib3fv(Q.location,At);break;case 4:i.vertexAttrib4fv(Q.location,At);break;default:i.vertexAttrib1fv(Q.location,At)}}}}_()}function P(){F();for(let G in n){let W=n[G];for(let H in W){let V=W[H];for(let z in V){let at=V[z];for(let q in at)h(at[q].object),delete at[q];delete V[z]}}delete n[G]}}function E(G){if(n[G.id]===void 0)return;let W=n[G.id];for(let H in W){let V=W[H];for(let z in V){let at=V[z];for(let q in at)h(at[q].object),delete at[q];delete V[z]}}delete n[G.id]}function x(G){for(let W in n){let H=n[W];for(let V in H){let z=H[V];if(z[G.id]===void 0)continue;let at=z[G.id];for(let q in at)h(at[q].object),delete at[q];delete z[G.id]}}}function A(G){for(let W in n){let H=n[W],V=G.isInstancedMesh===!0?G.id:0,z=H[V];if(z!==void 0){for(let at in z){let q=z[at];for(let ft in q)h(q[ft].object),delete q[ft];delete z[at]}delete H[V],Object.keys(H).length===0&&delete n[W]}}}function F(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Y1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ni&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Sn&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:w,maxSamples:P,samples:E}}function Z1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,T=_*4,w=g.clippingState||null;l.value=w,w=h(p,f,T,d);for(let P=0;P!==T;++P)w[P]=e[P];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=d;T!==v;++T,w+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var qf=256,J1=3,K1=20,fd=256,dd=16,j1=3,Q1=new O,tg=new xe,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Q1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(tg));let m=new Tr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,Zl(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ss?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-J1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=ng());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-j1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function eg(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function ng(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function ig(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K1}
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
	`)}function sg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ra||d===Ca)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ba(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ra||d===Ca,v=d===Ui||d===ss;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ec(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ra?f.mapping=Ui:d===Ca&&(f.mapping=ss),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,T=m.count>=65535?pr:dr,w=new T(Math.ceil(_/3)*6,1),P=w.array;if(v!==null){let x=v.array;g=v.version;for(let A=0,F=0;A<_;A+=3){let D=x[A+0],G=x[A+1],W=x[A+2];P[F++]=D,P[F++]=G,P[F++]=G,P[F++]=W,P[F++]=W,P[F++]=D}}else{g=m.version;for(let x=0,A=0;x<_;x+=3){let F=x+0,D=x+1,G=x+2;P[A++]=F,P[A++]=D,P[A++]=D,P[A++]=G,P[A++]=G,P[A++]=F}}w.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,w)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function og(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*P*4*u),x=new ia(E,w,P,u);x.type=Sn,x.needsUpdate=!0;let A=T*4;for(let D=0;D<u;D++){let G=m[D],W=g[D],H=_[D],V=w*P*4*D;for(let z=0;z<G.count;z++){let at=z*A;d===!0&&(s.fromBufferAttribute(G,z),E[V+at+0]=s.x,E[V+at+1]=s.y,E[V+at+2]=s.z,E[V+at+3]=0),p===!0&&(s.fromBufferAttribute(W,z),E[V+at+4]=s.x,E[V+at+5]=s.y,E[V+at+6]=s.z,E[V+at+7]=0),v===!0&&(s.fromBufferAttribute(H,z),E[V+at+8]=s.x,E[V+at+9]=s.y,E[V+at+10]=s.z,E[V+at+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new yt(w,P)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ug={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function fg(i,t,e,n,s,r){let a=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new qe;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),d=new Ta(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,T=[],w=!1,P=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let A=0;A<T.length;A++){let F=T[A];F.setSize&&F.setSize(E,x)}},this.setEffects=function(E){T=E,w=T.length>0&&T[0].isRenderPass===!0;let x=a.width,A=a.height;T.length>0&&o===null&&(o=new On(x,A,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new On(x,A,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(D=>D.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Li(x,A),r===!0&&(c.format=gi,c.type=Is)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let D=0;D<T.length;D++){let G=T[D];G.setSize&&G.setSize(x,A),F&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===mi&&T.length===0)return!1;if(_=x,x!==null){let A=x.width,F=x.height;(a.width!==A||a.height!==F)&&this.setSize(A,F)}return w===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),A=(x-P)/1e3;P=x;let F=a,D=o;for(let G=0;G<T.length;G++){let W=T[G];W.enabled!==!1&&(W.render(E,D,F,A),W.needsSwap!==!1&&(F=D,D=D===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,u.defines={},Te.getTransfer(p)===Oe&&(u.defines.SRGB_TRANSFER="");let G=ug[v];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,E.setRenderTarget(_),E.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var pd=new pn,md=new Li(1,1),gd=new la(1),xd=new ia,_d=new ko,vd=new oa,Yf=[],$f=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),an(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),an(e,n)}}function vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Zf.set(n),i.uniformMatrix4fv(this.addr,!1,Zf),an(e,n)}}function yg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(md):r=pd,e.setTexture2D(t||r,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_d,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(gd):r=vd,e.setTextureCube(t||r,s)}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ug(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bg(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function qg(i,t){i.uniform3uiv(this.addr,t)}function Yg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ic(md):a=pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_d,r[a])}function Jg(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ic(gd):a=vd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Kg(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function Qg(i,t,e){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(e,c===void 0?new Bh(o,i,t):new kh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new zh(o),jf(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t2=37297,e2=0;function n2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var td=new ge;function i2(i){Te._getMatrix(td,Te.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+n2(i.getShaderSource(t),o)}else return r}function s2(i,t){let e=i2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r2={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function a2(i,t){let e=r2[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new O;function o2(){Te.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function c2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(u2,f2)}function f2(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(d2,p2)}function p2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m2={[Ts]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function g2(i){return m2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x2={[ss]:"ENVMAP_MODE_REFRACTION"};function _2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v2={[cl]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function y2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v2[i.combine]||"ENVMAP_BLENDING_NONE"}function M2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_2(e),u=y2(e),f=l2(e),d=c2(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(v=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?a2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,s2("linearToOutputTexel",e.outputColorSpace),o2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Hh(a),a=nd(a,e),a=id(a,e),o=Hh(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,T=g+m+o,w=Qf(s,s.VERTEX_SHADER,_),P=Qf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(P)||"",V=G.trim(),z=W.trim(),at=H.trim(),q=!0,ft=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,P);else{let Q=ed(s,w,"vertex"),dt=ed(s,P,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+Q+`
`+dt)}else V!==""?de("WebGLProgram: Program Info Log:",V):(z===""||at==="")&&(ft=!1);ft&&(D.diagnostics={runnable:q,programLog:V,vertexShader:{log:z,prefix:v},fragmentShader:{log:at,prefix:m}})}s.deleteShader(w),s.deleteShader(P),x=new Pr(s,p),A=h2(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,t2)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=P,this}var b2=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=b2++,this.code=t,this.usedTimes=0}};function S2(i){return i===rs||i===Na||i===Ua}function E2(i,t,e,n,s,r){let a=new cr,o=new Gh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,A,F,D,G,W){let H=D.fog,V=G.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,at=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||z,at),ft=f[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,At=dt!==void 0?dt.length:0,kt=0;V.morphAttributes.position!==void 0&&(kt=1),V.morphAttributes.normal!==void 0&&(kt=2),V.morphAttributes.color!==void 0&&(kt=3);let ae,rt,Ut,Gt;if(ft){let Bt=_i[ft];ae=Bt.vertexShader,rt=Bt.fragmentShader}else{ae=x.vertexShader,rt=x.fragmentShader;let Bt=o.getVertexShaderStage(x),oe=o.getFragmentShaderStage(x);o.update(x,Bt,oe),Ut=Bt.id,Gt=oe.id}let ee=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Qt=G.isInstancedMesh===!0,Le=G.isBatchedMesh===!0,re=!!x.map,me=!!x.matcap,ye=!!q,ct=ye&&q.isPMREMTexture===!0,Rt=!!x.aoMap,Mt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,J=!!x.displacementMap,lt=!!x.emissiveMap,pt=!!x.metalnessMap,St=!!x.roughnessMap,bt=x.anisotropy>0,L=x.clearcoat>0,pe=x.diffuseRoughness>0,Wt=x.dispersion>0,te=x.retroreflectivity>0,mt=x.iridescence>0,Ot=x.sheen>0,qt=x.transmission>0,$t=bt&&!!x.anisotropyMap,I=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,B=L&&!!x.clearcoatRoughnessMap,nt=pe&&!!x.diffuseRoughnessMap,K=mt&&!!x.iridescenceMap,vt=mt&&!!x.iridescenceThicknessMap,xt=Ot&&!!x.sheenColorMap,j=Ot&&!!x.sheenRoughnessMap,it=!!x.specularMap,Et=!!x.specularColorMap,Ht=!!x.specularIntensityMap,N=qt&&!!x.transmissionMap,et=qt&&!!x.thicknessMap,ht=!!x.gradientMap,_t=!!x.alphaMap,wt=x.alphaTest>0,Pt=!!x.alphaHash,ie=!!x.extensions,gt=mi;x.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(gt=i.toneMapping);let ve=ct?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Kt={shaderID:ft,shaderType:x.type,shaderName:x.name,vertexShader:ae,fragmentShader:rt,defines:x.defines,customVertexShaderID:Ut,customFragmentShaderID:Gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Le,batchingColor:Le&&G._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&G.instanceColor!==null,instancingMorph:Qt&&G.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:re,matcap:me,envMap:ye,envMapMode:ye&&q.mapping,envMapPMREM:ct,envMapMaxLod:ct?ve.length-1:null,envMapSize:ct?ve[0].width:null,aoMap:Rt,lightMap:Mt,bumpMap:Xt,normalMap:Dt,displacementMap:J,emissiveMap:lt,normalMapObjectSpace:Dt&&x.normalMapType===Mf,normalMapTangentSpace:Dt&&x.normalMapType===$l,packedNormalMap:Dt&&x.normalMapType===$l&&S2(x.normalMap.format),metalnessMap:pt,roughnessMap:St,anisotropy:bt,anisotropyMap:$t,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:pe,diffuseRoughnessMap:nt,dispersion:Wt,retroreflection:te,iridescence:mt,iridescenceMap:K,iridescenceThicknessMap:vt,sheen:Ot,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:it,specularColorMap:Et,specularIntensityMap:Ht,transmission:qt,transmissionMap:N,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:Pt,combine:x.combine,mapUv:re&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:Mt&&d(x.lightMap.channel),bumpMapUv:Xt&&d(x.bumpMap.channel),normalMapUv:Dt&&d(x.normalMap.channel),displacementMapUv:J&&d(x.displacementMap.channel),emissiveMapUv:lt&&d(x.emissiveMap.channel),metalnessMapUv:pt&&d(x.metalnessMap.channel),roughnessMapUv:St&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:it&&d(x.specularMap.channel),specularColorMapUv:Et&&d(x.specularColorMap.channel),specularIntensityMapUv:Ht&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:_t&&d(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Dt||bt),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(re||_t),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ft,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:kt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:re&&x.map.isVideoTexture===!0&&Te.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&Te.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bn,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function v(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let A=f[x.type],F;if(A){let D=_i[A];F=zf.clone(D.uniforms)}else F=x.uniforms;return F}function T(x,A){let F=h.get(A);return F!==void 0?++F.usedTimes:(F=new M2(i,A,x,s),c.push(F),h.set(A,F)),F}function w(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:E}}function w2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let T=o(f,d,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,g){let _=o(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||T2),n.length>1&&n.sort(d||ad),s.length>1&&s.sort(d||ad)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function A2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function R2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new xe};break;case"SpotLight":e={position:new O,direction:new O,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function C2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I2=0;function P2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L2(i){let t=new R2,e=C2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ce,a=new Ce;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,T=0,w=0,P=0,E=0,x=0,A=0,F=0;c.sort(P2);for(let G=0,W=c.length;G<W;G++){let H=c[G],V=H.color,z=H.intensity,at=H.distance,q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===rs?q=H.shadow.map.texture:q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=V.r*z,u+=V.g*z,f+=V.b*z;else if(H.isSunLight){let ft=t.get(H);if(ft.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Q=H.shadow,dt=e.get(H);dt.shadowIntensity=Q.intensity,dt.shadowBias=Q.bias,dt.shadowNormalBias=Q.normalBias,dt.shadowRadius=Q.radius,dt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=dt,n.sunShadowMap[p]=q;let At=Q.getViewportCount();for(let kt=0;kt<At;kt++)n.sunShadowMatrix[v+kt]=Q.getMatrix(kt),n.sunShadowCascade[v+kt]=Q._cascadeData[kt];v+=At,p++}n.sun[d]=ft,d++}else if(H.isDirectionalLight){let ft=t.get(H);if(ft.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Q=H.shadow,dt=e.get(H);dt.shadowIntensity=Q.intensity,dt.shadowBias=Q.bias,dt.shadowNormalBias=Q.normalBias,dt.shadowRadius=Q.radius,dt.shadowMapSize=Q.mapSize,n.directionalShadow[m]=dt,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=H.shadow.matrix,P++}n.directional[m]=ft,m++}else if(H.isSpotLight){let ft=t.get(H);ft.position.setFromMatrixPosition(H.matrixWorld),ft.color.copy(V).multiplyScalar(z),ft.distance=at,ft.coneCos=Math.cos(H.angle),ft.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ft.decay=H.decay,n.spot[_]=ft;let Q=H.shadow;if(H.map&&(n.spotLightMap[A]=H.map,A++,Q.updateMatrices(H),H.castShadow&&F++),n.spotLightMatrix[_]=Q.matrix,H.castShadow){let dt=e.get(H);dt.shadowIntensity=Q.intensity,dt.shadowBias=Q.bias,dt.shadowNormalBias=Q.normalBias,dt.shadowRadius=Q.radius,dt.shadowMapSize=Q.mapSize,n.spotShadow[_]=dt,n.spotShadowMap[_]=q,x++}_++}else if(H.isRectAreaLight){let ft=t.get(H);ft.color.copy(V).multiplyScalar(z),ft.halfWidth.set(H.width*.5,0,0),ft.halfHeight.set(0,H.height*.5,0),n.rectArea[T]=ft,T++}else if(H.isPointLight){let ft=t.get(H);if(ft.color.copy(H.color).multiplyScalar(H.intensity),ft.distance=H.distance,ft.decay=H.decay,H.castShadow){let Q=H.shadow,dt=e.get(H);dt.shadowIntensity=Q.intensity,dt.shadowBias=Q.bias,dt.shadowNormalBias=Q.normalBias,dt.shadowRadius=Q.radius,dt.shadowMapSize=Q.mapSize,dt.shadowCameraNear=Q.camera.near,dt.shadowCameraFar=Q.camera.far,n.pointShadow[g]=dt,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=H.shadow.matrix,E++}n.point[g]=ft,g++}else if(H.isHemisphereLight){let ft=t.get(H);ft.skyColor.copy(H.color).multiplyScalar(z),ft.groundColor.copy(H.groundColor).multiplyScalar(z),n.hemi[w]=ft,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==T||D.hemiLength!==w||D.numSunShadows!==p||D.numDirectionalShadows!==P||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-F,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=F,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=T,D.hemiLength=w,D.numSunShadows=p,D.numDirectionalShadows=P,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=A,n.version=I2++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let w=c[_];if(w.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(w.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ld(i){let t=new L2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ld(i),t.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var N2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],O2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],cd=new Ce,Fa=new O,Fh=new O;function B2(i,t,e){let n=new Ji,s=new yt,r=new yt,a=new He,o=new $o,l=new Zo,c={},h=e.maxTextureSize,u={[is]:mn,[mn]:is,[bn]:bn},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:N2,fragmentShader:U2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(E,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ku&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let F=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),W=i.state;W.setBlending(As),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(z=>z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,z=E.length;V<z;V++){let at=E[V],q=at.shadow;if(q===void 0){de("WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ft=q.getFrameExtents();s.multiply(ft),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,q.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ar){if(at.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new On(s.x,s.y,{format:rs,type:ei,minFilter:yn,magFilter:yn,generateMipmaps:!1}),q.map.texture.name=at.name+".shadowMap",q.map.depthTexture=new Li(s.x,s.y,Sn),q.map.depthTexture.name=at.name+".shadowMapDepth",q.map.depthTexture.format=fi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ze,q.map.depthTexture.magFilter=Ze}else at.isPointLight?(q.map=new Ba(s.x),q.map.depthTexture=new la(s.x,ti)):(q.map=new On(s.x,s.y),q.map.depthTexture=new Li(s.x,s.y,ti)),q.map.depthTexture.name=at.name+".shadowMap",q.map.depthTexture.format=fi,this.type===Ts?(q.map.depthTexture.compareFunction=Q?Mh:yh,q.map.depthTexture.minFilter=yn,q.map.depthTexture.magFilter=yn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ze,q.map.depthTexture.magFilter=Ze);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let dt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();at.isPointLight!==!0&&q.updateMatrices(at,A);let At=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:A.layers;for(let kt=0;kt<dt;kt++){let ae=q.getCamera(kt);if(at.isPointLight){let rt=q.camera,Ut=q.matrix,Gt=at.distance||rt.far;Gt!==rt.far&&(rt.far=Gt,rt.updateProjectionMatrix()),Fa.setFromMatrixPosition(at.matrixWorld),rt.position.copy(Fa),Fh.copy(rt.position),Fh.add(F2[kt]),rt.up.copy(O2[kt]),rt.lookAt(Fh),rt.updateMatrixWorld(),Ut.makeTranslation(-Fa.x,-Fa.y,-Fa.z),cd.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(cd,rt.coordinateSystem,rt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,kt),i.clear();else{kt===0&&(i.setRenderTarget(q.map),i.clear());let rt=q.getViewport(kt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),W.viewport(a)}n=q.getFrustum(kt),w(x,A,ae,at,At,this.type)}q.isPointLightShadow!==!0&&this.type===Ar&&_(q,A),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,D,G)};function _(E,x){let A=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:rs,type:ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,A,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,A,d,v,null)}function T(E,x,A,F){let D=null,G=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(G!==void 0)D=G;else if(D=A.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=D.uuid,H=x.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let z=V[H];z===void 0&&(z=D.clone(),V[H]=z,x.addEventListener("dispose",P)),D=z}if(D.visible=x.visible,D.wireframe=x.wireframe,F===Ar?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:u[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=i.properties.get(D);W.light=A}return D}function w(E,x,A,F,D,G){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let V=t.update(E),z=E.material;if(Array.isArray(z)){let at=V.groups;for(let q=0,ft=at.length;q<ft;q++){let Q=at[q],dt=z[Q.materialIndex];if(dt&&dt.visible){let At=T(E,dt,F,G);E.onBeforeShadow(i,E,x,A,V,At,Q),i.renderBufferDirect(A,null,V,At,E,Q),E.onAfterShadow(i,E,x,A,V,At,Q)}}}else if(z.visible){let at=T(E,z,F,G);E.onBeforeShadow(i,E,x,A,V,at,null),i.renderBufferDirect(A,null,V,at,E,null),E.onAfterShadow(i,E,x,A,V,at,null)}}let H=E.children;for(let V=0,z=H.length;V<z;V++)w(H[V],x,A,F,D,G)}function P(E){E.target.removeEventListener("dispose",P);for(let A in c){let F=c[A],D=E.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function k2(i,t){function e(){let N=!1,et=new He,ht=null,_t=new He(0,0,0,0);return{setMask:function(wt){ht!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){N=wt},setClear:function(wt,Pt,ie,gt,ve){ve===!0&&(wt*=gt,Pt*=gt,ie*=gt),et.set(wt,Pt,ie,gt),_t.equals(et)===!1&&(i.clearColor(wt,Pt,ie,gt),_t.copy(et))},reset:function(){N=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,ht=null,_t=null,wt=null;return{setReversed:function(Pt){if(et!==Pt){let ie=t.get("EXT_clip_control");Pt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),et=Pt;let gt=wt;wt=null,this.setClear(gt)}},getReversed:function(){return et},setTest:function(Pt){Pt?Ft(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(Pt){ht!==Pt&&!N&&(i.depthMask(Pt),ht=Pt)},setFunc:function(Pt){if(et&&(Pt=Pf[Pt]),_t!==Pt){switch(Pt){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Pt}},setLocked:function(Pt){N=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,et&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){N=!1,ht=null,_t=null,wt=null,et=!1}}}function s(){let N=!1,et=null,ht=null,_t=null,wt=null,Pt=null,ie=null,gt=null,ve=null;return{setTest:function(Kt){N||(Kt?Ft(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function(Kt){et!==Kt&&!N&&(i.stencilMask(Kt),et=Kt)},setFunc:function(Kt,Bt,oe){(ht!==Kt||_t!==Bt||wt!==oe)&&(i.stencilFunc(Kt,Bt,oe),ht=Kt,_t=Bt,wt=oe)},setOp:function(Kt,Bt,oe){(Pt!==Kt||ie!==Bt||gt!==oe)&&(i.stencilOp(Kt,Bt,oe),Pt=Kt,ie=Bt,gt=oe)},setLocked:function(Kt){N=Kt},setClear:function(Kt){ve!==Kt&&(i.clearStencil(Kt),ve=Kt)},reset:function(){N=!1,et=null,ht=null,_t=null,wt=null,Pt=null,ie=null,gt=null,ve=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,T=null,w=null,P=null,E=null,x=null,A=new xe(0,0,0),F=0,D=!1,G=null,W=null,H=null,V=null,z=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ft=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=ft>=1):Q.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=ft>=2);let dt=null,At={},kt=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),rt=new He().fromArray(kt),Ut=new He().fromArray(ae);function Gt(N,et,ht,_t){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(N,Pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ht;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(et+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let ee={};ee[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ft(i.DEPTH_TEST),a.setFunc(sr),Dt(!1),J(th),Ft(i.CULL_FACE),Mt(As);function Ft(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Qt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Le(N,et){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[N]===et?!1:(i.bindFramebuffer(N,et),f[N]=et,!0)}function re(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function me(N,et){let ht=p,_t=!1;if(N){ht=d.get(et),ht===void 0&&(ht=[],d.set(et,ht));let wt=N.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ie=wt.length;Pt<ie;Pt++)ht[Pt]=i.COLOR_ATTACHMENT0+Pt;ht.length=wt.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function ye(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ct={[Rs]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};ct[ef]=i.MIN,ct[nf]=i.MAX;let Rt={[sf]:i.ZERO,[rf]:i.ONE,[af]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(N,et,ht,_t,wt,Pt,ie,gt,ve,Kt){if(N===As){m===!0&&(Qt(i.BLEND),m=!1);return}if(m===!1&&(Ft(i.BLEND),m=!0),N!==ju){if(N!==g||Kt!==D){if((_!==Rs||P!==Rs)&&(i.blendEquation(i.FUNC_ADD),_=Rs,P=Rs),Kt)switch(N){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",N);break}T=null,w=null,E=null,x=null,A.set(0,0,0),F=0,g=N,D=Kt}return}wt=wt||et,Pt=Pt||ht,ie=ie||_t,(et!==_||wt!==P)&&(i.blendEquationSeparate(ct[et],ct[wt]),_=et,P=wt),(ht!==T||_t!==w||Pt!==E||ie!==x)&&(i.blendFuncSeparate(Rt[ht],Rt[_t],Rt[Pt],Rt[ie]),T=ht,w=_t,E=Pt,x=ie),(gt.equals(A)===!1||ve!==F)&&(i.blendColor(gt.r,gt.g,gt.b,ve),A.copy(gt),F=ve),g=N,D=!1}function Xt(N,et){N.side===bn?Qt(i.CULL_FACE):Ft(i.CULL_FACE);let ht=N.side===mn;et&&(ht=!ht),Dt(ht),N.blending===Rr&&N.transparent===!1?Mt(As):Mt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _t=N.stencilWrite;o.setTest(_t),_t&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function J(N){N!==Zu?(Ft(i.CULL_FACE),N!==W&&(N===th?i.cullFace(i.BACK):N===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),W=N}function lt(N){N!==H&&(q&&i.lineWidth(N),H=N)}function pt(N,et,ht){N?(Ft(i.POLYGON_OFFSET_FILL),(V!==et||z!==ht)&&(V=et,z=ht,a.getReversed()&&(et=-et,ht=-ht),i.polygonOffset(et,ht))):Qt(i.POLYGON_OFFSET_FILL)}function St(N){N?Ft(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function bt(N){N===void 0&&(N=i.TEXTURE0+at-1),dt!==N&&(i.activeTexture(N),dt=N)}function L(N,et,ht){ht===void 0&&(dt===null?ht=i.TEXTURE0+at-1:ht=dt);let _t=At[ht];_t===void 0&&(_t={type:void 0,texture:void 0},At[ht]=_t),(_t.type!==N||_t.texture!==et)&&(dt!==ht&&(i.activeTexture(ht),dt=ht),i.bindTexture(N,et||ee[N]),_t.type=N,_t.texture=et)}function pe(){let N=At[dt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function mt(){try{i.texSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){le("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){le("WebGLState:",N)}}function B(){try{i.texImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function nt(){try{i.texImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function K(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function vt(N,et){u[N]!==et&&(i.pixelStorei(N,et),u[N]=et)}function xt(N){rt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),rt.copy(N))}function j(N){Ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ut.copy(N))}function it(N,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let _t=ht.get(N);_t===void 0&&(_t=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,_t,_t),ht.set(N,_t))}function Et(N,et,ht){let wt=c.get(et).get(N);l[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},dt=null,At={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,T=null,w=null,P=null,E=null,x=null,A=new xe(0,0,0),F=0,D=!1,G=null,W=null,H=null,V=null,z=null,rt.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ft,disable:Qt,bindFramebuffer:Le,getBoundFramebuffer:re,drawBuffers:me,useProgram:ye,setBlending:Mt,setMaterial:Xt,setFlipSided:Dt,setCullFace:J,setLineWidth:lt,setPolygonOffset:pt,setScissorTest:St,activeTexture:bt,bindTexture:L,unbindTexture:pe,compressedTexImage2D:Wt,compressedTexImage3D:te,texImage2D:B,texImage3D:nt,pixelStorei:vt,getParameter:K,updateUBOMapping:it,uniformBlockBinding:Et,texStorage2D:I,texStorage3D:M,texSubImage2D:mt,texSubImage3D:Ot,compressedTexSubImage2D:qt,compressedTexSubImage3D:$t,scissor:xt,viewport:j,reset:Ht}}function z2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):ar("canvas")}function _(I,M,B){let nt=1,K=$t(I);if((K.width>B||K.height>B)&&(nt=B/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(nt*K.width),xt=Math.floor(nt*K.height);f===void 0&&(f=g(vt,xt));let j=M?g(vt,xt):f;return j.width=vt,j.height=xt,j.getContext("2d").drawImage(I,0,0,vt,xt),de("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+vt+"x"+xt+")."),j}else return"data"in I&&de("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function T(I){return I.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,M,B,nt,K,vt=!1){if(I!==null){if(i[I]!==void 0)return i[I];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt;nt&&(xt=t.get("EXT_texture_norm16"),xt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(B===i.FLOAT&&(j=i.R32F),B===i.HALF_FLOAT&&(j=i.R16F),B===i.UNSIGNED_BYTE&&(j=i.R8),B===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),B===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.R8UI),B===i.UNSIGNED_SHORT&&(j=i.R16UI),B===i.UNSIGNED_INT&&(j=i.R32UI),B===i.BYTE&&(j=i.R8I),B===i.SHORT&&(j=i.R16I),B===i.INT&&(j=i.R32I)),M===i.RG&&(B===i.FLOAT&&(j=i.RG32F),B===i.HALF_FLOAT&&(j=i.RG16F),B===i.UNSIGNED_BYTE&&(j=i.RG8),B===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),B===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RG8UI),B===i.UNSIGNED_SHORT&&(j=i.RG16UI),B===i.UNSIGNED_INT&&(j=i.RG32UI),B===i.BYTE&&(j=i.RG8I),B===i.SHORT&&(j=i.RG16I),B===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGB8UI),B===i.UNSIGNED_SHORT&&(j=i.RGB16UI),B===i.UNSIGNED_INT&&(j=i.RGB32UI),B===i.BYTE&&(j=i.RGB8I),B===i.SHORT&&(j=i.RGB16I),B===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),B===i.UNSIGNED_INT&&(j=i.RGBA32UI),B===i.BYTE&&(j=i.RGBA8I),B===i.SHORT&&(j=i.RGBA16I),B===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(B===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),B===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let it=vt?ea:Te.getTransfer(K);B===i.FLOAT&&(j=i.RGBA32F),B===i.HALF_FLOAT&&(j=i.RGBA16F),B===i.UNSIGNED_BYTE&&(j=it===Oe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),B===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,M){let B;return I?M===null||M===ti||M===Is?B=i.DEPTH24_STENCIL8:M===Sn?B=i.DEPTH32F_STENCIL8:M===Ir&&(B=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ti||M===Is?B=i.DEPTH_COMPONENT24:M===Sn?B=i.DEPTH_COMPONENT32F:M===Ir&&(B=i.DEPTH_COMPONENT16),B}function A(I,M){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function F(I){let M=new WeakRef(I);n.get(I).__ref=M,p.add(M),v.register(I,M,M)}function D(I){let M=n.get(I).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function G(I){H(I.target)}function W(I){V(I.target)}function H(I){I.removeEventListener("dispose",G),D(I),at(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function V(I){I.removeEventListener("dispose",W),D(I),ft(I)}function z(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):H(M))}p.clear(),u.clear()}function at(I){let M=n.get(I);if(M.__webglInit===void 0)return;let B=I.source,nt=d.get(B);if(nt){let K=nt[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&q(I),Object.keys(nt).length===0&&d.delete(B)}n.remove(I)}function q(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let B=I.source,nt=d.get(B);delete nt[M.__cacheKey],a.memory.textures--}function ft(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=I.depthTexture;if(B&&B.renderTarget===I&&H(B),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let vt=0;vt<M.__webglFramebuffer[K].length;vt++)i.deleteFramebuffer(M.__webglFramebuffer[K][vt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=I.textures;for(let K=0,vt=nt.length;K<vt;K++){let xt=n.get(nt[K]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(I)}let Q=0;function dt(){Q=0}function At(){return Q}function kt(I){Q=I}function ae(){let I=Q;return I>=s.maxTextures&&de("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,I}function rt(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Ut(I,M){let B=n.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let nt=I.image;if(nt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(B,I,M);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function Gt(I,M){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Mt(B,I,M);return}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function ee(I,M){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){Mt(B,I,M);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function Ft(I,M){let B=n.get(I);if(I.version>0&&B.__version!==I.version){Xt(B,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let Qt={[Ms]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Le={[Ze]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[dh]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},re={[Sf]:i.NEVER,[bh]:i.ALWAYS,[Ef]:i.LESS,[yh]:i.LEQUAL,[wf]:i.EQUAL,[Mh]:i.GEQUAL,[Tf]:i.GREATER,[Af]:i.NOTEQUAL};function me(I,M){let B=M.magFilter,nt=M.minFilter;if(M.type===Sn&&M.format!==fi&&M.format!==gi&&t.has("OES_texture_float_linear")===!1&&((B!==Ze||nt!==Ze&&nt!==hl)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ze,nt=nt!==Ze&&nt!==yn&&M.mipmaps.length>0?hl:Ze),i.texParameteri(I,i.TEXTURE_WRAP_S,Qt[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Qt[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Qt[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Le[B]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Le[nt]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,re[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ze||M.minFilter!==dh&&M.minFilter!==Cs||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ye(I,M){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",G),F(M));let nt=M.source,K=d.get(nt);K===void 0&&(K={},d.set(nt,K));let vt=rt(M);if(vt!==I.__cacheKey){K[vt]===void 0&&(K[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[vt].usedTimes++;let xt=K[I.__cacheKey];xt!==void 0&&(K[I.__cacheKey].usedTimes--,xt.usedTimes===0&&q(M)),I.__cacheKey=vt,I.__webglTexture=K[vt].texture}return B}function ct(I,M,B){return Math.floor(Math.floor(I/B)/M)}function Rt(I,M,B,nt){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,B,nt,M.data);else{vt.sort((Ht,N)=>Ht.start-N.start);let xt=0;for(let Ht=1;Ht<vt.length;Ht++){let N=vt[xt],et=vt[Ht],ht=N.start+N.count,_t=ct(et.start,M.width,4),wt=ct(N.start,M.width,4);et.start<=ht+1&&_t===wt&&ct(et.start+et.count-1,M.width,4)===_t?N.count=Math.max(N.count,et.start+et.count-N.start):(++xt,vt[xt]=et)}vt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ht=0,N=vt.length;Ht<N;Ht++){let et=vt[Ht],ht=Math.floor(et.start/4),_t=Math.ceil(et.count/4),wt=ht%M.width,Pt=Math.floor(ht/M.width),ie=_t,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Pt,ie,gt,B,nt,M.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Mt(I,M,B){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let K=ye(I,M),vt=M.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+B);let xt=n.get(vt);if(vt.version!==xt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let gt=Te.getPrimaries(Te.workingColorSpace),ve=M.colorSpace===Fi?null:Te.getPrimaries(M.colorSpace),Kt=M.colorSpace===Fi||gt===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let it=_(M.image,!1,s.maxTextureSize);it=qt(M,it);let Et=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),N=E(M.internalFormat,Et,Ht,M.normalized,M.colorSpace,M.isVideoTexture);me(nt,M);let et,ht=M.mipmaps,_t=M.isVideoTexture!==!0,wt=xt.__version===void 0||K===!0,Pt=vt.dataReady,ie=A(M,it);if(M.isDepthTexture)N=x(M.format===gi,M.type),wt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,N,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,N,it.width,it.height,0,Et,Ht,null));else if(M.isDataTexture)if(ht.length>0){_t&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,N,ht[0].width,ht[0].height);for(let gt=0,ve=ht.length;gt<ve;gt++)et=ht[gt],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,et.width,et.height,Et,Ht,et.data):e.texImage2D(i.TEXTURE_2D,gt,N,et.width,et.height,0,Et,Ht,et.data);M.generateMipmaps=!1}else _t?(wt&&e.texStorage2D(i.TEXTURE_2D,ie,N,it.width,it.height),Pt&&Rt(M,it,Et,Ht)):e.texImage2D(i.TEXTURE_2D,0,N,it.width,it.height,0,Et,Ht,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_t&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,ht[0].width,ht[0].height,it.depth);for(let gt=0,ve=ht.length;gt<ve;gt++)if(et=ht[gt],M.format!==ni)if(Et!==null)if(_t){if(Pt)if(M.layerUpdates.size>0){let Kt=Ch(et.width,et.height,M.format,M.type);for(let Bt of M.layerUpdates){let oe=et.data.subarray(Bt*Kt/et.data.BYTES_PER_ELEMENT,(Bt+1)*Kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Bt,et.width,et.height,1,Et,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,it.depth,Et,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,N,et.width,et.height,it.depth,0,et.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,it.depth,Et,Ht,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,N,et.width,et.height,it.depth,0,Et,Ht,et.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_t&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,N,ht[0].width,ht[0].height);for(let gt=0,ve=ht.length;gt<ve;gt++)et=ht[gt],M.format!==ni?Et!==null?_t?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,et.width,et.height,Et,et.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,N,et.width,et.height,0,et.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,et.width,et.height,Et,Ht,et.data):e.texImage2D(i.TEXTURE_2D,gt,N,et.width,et.height,0,Et,Ht,et.data)}else if(M.isDataArrayTexture)if(_t){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,N,it.width,it.height,it.depth),Pt)if(M.layerUpdates.size>0){let gt=Ch(it.width,it.height,M.format,M.type);for(let ve of M.layerUpdates){let Kt=it.data.subarray(ve*gt/it.data.BYTES_PER_ELEMENT,(ve+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,it.width,it.height,1,Et,Ht,Kt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,Ht,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,it.width,it.height,it.depth,0,Et,Ht,it.data);else if(M.isData3DTexture)_t?(wt&&e.texStorage3D(i.TEXTURE_3D,ie,N,it.width,it.height,it.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,Ht,it.data)):e.texImage3D(i.TEXTURE_3D,0,N,it.width,it.height,it.depth,0,Et,Ht,it.data);else if(M.isFramebufferTexture){if(wt)if(_t)e.texStorage2D(i.TEXTURE_2D,ie,N,it.width,it.height);else{let gt=it.width,ve=it.height;for(let Kt=0;Kt<ie;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,N,gt,ve,0,Et,Ht,null),gt>>=1,ve>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==gt){gt.appendChild(it),u.add(M),gt.onpaint=oe=>{let Ye=oe.changedElements;for(let Tn of u)Ye.includes(Tn.image)&&(Tn.needsUpdate=!0)},gt.requestPaint();return}let ve;try{ve=gt.getElementImageDefaultSize(it)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;gt.requestPaint();return}let Kt=Math.ceil(ve.width),Bt=Math.ceil(ve.height);if(Kt===0||Bt===0)return;(wt||I.__width!==Kt||I.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Kt,I.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Kt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(_t&&wt){let gt=$t(ht[0]);e.texStorage2D(i.TEXTURE_2D,ie,N,gt.width,gt.height)}for(let gt=0,ve=ht.length;gt<ve;gt++)et=ht[gt],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et,Ht,et):e.texImage2D(i.TEXTURE_2D,gt,N,Et,Ht,et);M.generateMipmaps=!1}else if(_t){if(wt){let gt=$t(it);e.texStorage2D(i.TEXTURE_2D,ie,N,gt.width,gt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ht,it)}else e.texImage2D(i.TEXTURE_2D,0,N,Et,Ht,it);T(M)&&M.mipmapsAutoUpdate===!0&&w(nt),xt.__version=vt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Xt(I,M,B){if(M.image.length!==6)return;let nt=ye(I,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+B);let vt=n.get(K);if(K.version!==vt.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);let xt=Te.getPrimaries(Te.workingColorSpace),j=M.colorSpace===Fi?null:Te.getPrimaries(M.colorSpace),it=M.colorSpace===Fi||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Et=M.isCompressedTexture||M.image[0].isCompressedTexture,Ht=M.image[0]&&M.image[0].isDataTexture,N=[];for(let Bt=0;Bt<6;Bt++)!Et&&!Ht?N[Bt]=_(M.image[Bt],!0,s.maxCubemapSize):N[Bt]=Ht?M.image[Bt].image:M.image[Bt],N[Bt]=qt(M,N[Bt]);let et=N[0],ht=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),wt=E(M.internalFormat,ht,_t,M.normalized,M.colorSpace),Pt=M.isVideoTexture!==!0,ie=vt.__version===void 0||nt===!0,gt=K.dataReady,ve=A(M,et);me(i.TEXTURE_CUBE_MAP,M);let Kt;if(M.isDepthTexture){if(wt=x(M.format===gi,M.type),ie)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,et.width,et.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,wt,et.width,et.height,0,ht,_t,null)}else if(Et){Pt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,wt,et.width,et.height);for(let Bt=0;Bt<6;Bt++){Kt=N[Bt].mipmaps;for(let oe=0;oe<Kt.length;oe++){let Ye=Kt[oe];M.format!==ni?ht!==null?Pt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe,0,0,Ye.width,Ye.height,ht,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe,wt,Ye.width,Ye.height,0,Ye.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe,0,0,Ye.width,Ye.height,ht,_t,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe,wt,Ye.width,Ye.height,0,ht,_t,Ye.data)}}}else{if(Kt=M.mipmaps,Pt&&ie){Kt.length>0&&ve++;let Bt=$t(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,wt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Ht){Pt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,N[Bt].width,N[Bt].height,ht,_t,N[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,wt,N[Bt].width,N[Bt].height,0,ht,_t,N[Bt].data);for(let oe=0;oe<Kt.length;oe++){let Tn=Kt[oe].image[Bt].image;Pt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe+1,0,0,Tn.width,Tn.height,ht,_t,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe+1,wt,Tn.width,Tn.height,0,ht,_t,Tn.data)}}else{Pt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,ht,_t,N[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,wt,ht,_t,N[Bt]);for(let oe=0;oe<Kt.length;oe++){let Ye=Kt[oe];Pt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe+1,0,0,ht,_t,Ye.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,oe+1,wt,ht,_t,Ye.image[Bt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),vt.__version=K.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Dt(I,M,B,nt,K,vt){let xt=r.convert(B.format,B.colorSpace),j=r.convert(B.type),it=E(B.internalFormat,xt,j,B.normalized,B.colorSpace),Et=n.get(M),Ht=n.get(B);if(Ht.__renderTarget=M,!Et.__hasExternalTextures){let N=Math.max(1,M.width>>vt),et=Math.max(1,M.height>>vt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,vt,it,N,et,M.depth,0,xt,j,null):e.texImage2D(K,vt,it,N,et,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,Ht.__webglTexture,0,te(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,Ht.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(I,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let nt=M.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,vt=x(M.stencilBuffer,K),xt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(M),vt,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(M),vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,I)}else{let nt=M.textures;for(let K=0;K<nt.length;K++){let vt=nt[K],xt=r.convert(vt.format,vt.colorSpace),j=r.convert(vt.type),it=E(vt.internalFormat,xt,j,vt.normalized,vt.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(M),it,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(M),it,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,it,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(I,M,B){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let vt=nt?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||vt.width!==M.width||vt.height!==M.height)&&(vt.width=M.width,vt.height=M.height,M.depthTexture.needsUpdate=!0),nt?Ft(M.depthTexture,0):Ut(M.depthTexture,0);let xt=K.__webglTexture,j=te(M),it=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Et=M.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===fi)mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,xt,0);else if(M.depthTexture.format===gi)mt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(I){let M=n.get(I),B=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=nt}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let nt=0;nt<6;nt++)lt(M.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?lt(M.__webglFramebuffer[0],I,0):lt(M.__webglFramebuffer,I,0);else if(B){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),J(M.__webglDepthbuffer[nt],I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,vt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),J(M.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,M,B){let nt=n.get(I);M!==void 0&&Dt(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&pt(I)}function bt(I){let M=I.texture,B=n.get(I),nt=n.get(M);I.addEventListener("dispose",W),F(I);let K=I.textures,vt=I.isWebGLCubeRenderTarget===!0,xt=K.length>1;if(xt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++),vt){B.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){B.__webglFramebuffer[j]=[];for(let it=0;it<M.mipmaps.length;it++)B.__webglFramebuffer[j][it]=i.createFramebuffer()}else B.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)B.__webglFramebuffer[j]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,it=K.length;j<it;j++){let Et=n.get(K[j]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&mt(I)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let j=0;j<K.length;j++){let it=K[j];B.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[j]);let Et=r.convert(it.format,it.colorSpace),Ht=r.convert(it.type),N=E(it.internalFormat,Et,Ht,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),et=te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,B.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),J(B.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),me(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)Dt(B.__webglFramebuffer[j][it],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else Dt(B.__webglFramebuffer[j],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,it=K.length;j<it;j++){let Et=K[j],Ht=n.get(Et),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ht.__webglTexture),me(N,Et),Dt(B.__webglFramebuffer,I,Et,i.COLOR_ATTACHMENT0+j,N,0),T(Et)&&w(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),me(j,M),M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)Dt(B.__webglFramebuffer[it],I,M,i.COLOR_ATTACHMENT0,j,it);else Dt(B.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,j,0);T(M)?w(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&pt(I)}function L(I){let M=I.textures;for(let B=0,nt=M.length;B<nt;B++){let K=M[B];if(T(K)&&K.mipmapsAutoUpdate===!0){let vt=P(I),xt=n.get(K).__webglTexture;e.bindTexture(vt,xt),w(vt),e.unbindTexture()}}}let pe=[];function Wt(I){if(I.samples>0){if(mt(I)===!1){let M=I.textures,B=I.width,nt=I.height,K=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(I),j=M.length>1;if(j)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Et]);let Ht=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,B,nt,0,0,B,nt,K,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&pe.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Et]);let Ht=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ot(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function qt(I,M){let B=I.colorSpace,nt=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==ta&&B!==Fi&&(Te.getTransfer(B)===Oe?(nt!==ni||K!==Cn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",B)),M}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=dt,this.getTextureUnits=At,this.setTextureUnits=kt,this.setTexture2D=Ut,this.setTexture2DArray=Gt,this.setTexture3D=ee,this.setTextureCube=Ft,this.rebindTextures=St,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=mt,this.dispose=z}function H2(i,t){function e(n,s=Fi){let r,a=Te.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===vh)return i.RGB;if(n===ni)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Da)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===vl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===El||n===wl||n===Tl||n===Na||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Sl)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Ua||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qn({vertexShader:G2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Wh,g={},_=e.getContextAttributes(),T=null,w=null,P=[],E=[],x=new yt,A=null,F=null,D=new un;D.viewport=new He;let G=new un;G.viewport=new He;let W=[D,G],H=new ol,V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let Ut=P[rt];return Ut===void 0&&(Ut=new hr,P[rt]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(rt){let Ut=P[rt];return Ut===void 0&&(Ut=new hr,P[rt]=Ut),Ut.getGripSpace()},this.getHand=function(rt){let Ut=P[rt];return Ut===void 0&&(Ut=new hr,P[rt]=Ut),Ut.getHandSpace()};function at(rt){let Ut=E.indexOf(rt.inputSource);if(Ut===-1)return;let Gt=P[Ut];Gt!==void 0&&(Gt.update(rt.inputSource,rt.frame,c||a),Gt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function q(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ft);for(let rt=0;rt<P.length;rt++){let Ut=E[rt];Ut!==null&&(E[rt]=null,P[rt].disconnect(Ut))}V=null,z=null,m.reset();for(let rt in g)delete g[rt];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,w=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),F!==null){let rt=F.camera;rt.fov=F.fov,rt.zoom=F.zoom,rt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ft),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,ee=null,Ft=null;_.depth&&(Ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=_.stencil?gi:fi,ee=_.stencil?Is:ti);let Qt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new On(f.textureWidth,f.textureHeight,{format:ni,type:Cn,depthTexture:new Li(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new On(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(rt){for(let Ut=0;Ut<rt.removed.length;Ut++){let Gt=rt.removed[Ut],ee=E.indexOf(Gt);ee>=0&&(E[ee]=null,P[ee].disconnect(Gt))}for(let Ut=0;Ut<rt.added.length;Ut++){let Gt=rt.added[Ut],ee=E.indexOf(Gt);if(ee===-1){for(let Qt=0;Qt<P.length;Qt++)if(Qt>=E.length){E.push(Gt),ee=Qt;break}else if(E[Qt]===null){E[Qt]=Gt,ee=Qt;break}if(ee===-1)break}let Ft=P[ee];Ft&&Ft.connect(Gt)}}function Q(rt,Ut){Ut===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(Ut.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let Ut=rt.near,Gt=rt.far;m.texture!==null&&(m.depthNear>0&&(Ut=m.depthNear),m.depthFar>0&&(Gt=m.depthFar)),H.near=G.near=D.near=Ut,H.far=G.far=D.far=Gt,(V!==H.near||z!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,z=H.far),H.layers.mask=rt.layers.mask|6,D.layers.mask=H.layers.mask&-5,G.layers.mask=H.layers.mask&-3;let ee=rt.parent,Ft=H.cameras;Q(H,ee);for(let Qt=0;Qt<Ft.length;Qt++)Q(Ft[Qt],ee);H.projectionMatrix.copy(D.projectionMatrix),H.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&rt.isPerspectiveCamera&&(F={camera:rt,fov:rt.fov,zoom:rt.zoom}),dt(rt,H,ee)};function dt(rt,Ut,Gt){Gt===null?rt.matrix.copy(Ut.matrixWorld):(rt.matrix.copy(Gt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(Ut.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(Ut.projectionMatrix),rt.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Fo*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(rt){return g[rt]};let At=null;function kt(rt,Ut){if(h=Ut.getViewerPose(c||a),p=Ut,h!==null){let Gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ee=!1;Gt.length!==H.cameras.length&&(H.cameras.length=0,ee=!0);for(let re=0;re<Gt.length;re++){let me=Gt[re],ye=null;if(d!==null)ye=d.getViewport(me);else{let Rt=u.getViewSubImage(f,me);ye=Rt.viewport,re===0&&(t.setRenderTargetTextures(w,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(w))}let ct=W[re];ct===void 0&&(ct=new un,ct.layers.enable(re),ct.viewport=new He,W[re]=ct),ct.matrix.fromArray(me.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(me.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ye.x,ye.y,ye.width,ye.height),re===0&&(H.matrix.copy(ct.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ee===!0&&H.cameras.push(ct)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let re=u.getDepthInformation(Gt[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(Ft&&Ft.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let re=0;re<Gt.length;re++){let me=Gt[re].camera;if(me){let ye=g[me];ye||(ye=new ca,g[me]=ye);let ct=u.getCameraImage(me);ye.sourceTexture=ct}}}}for(let Gt=0;Gt<P.length;Gt++){let ee=E[Gt],Ft=P[Gt];ee!==null&&Ft!==void 0&&Ft.update(ee,Ut,c||a)}At&&At(rt,Ut),Ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ut}),p=null}let ae=new hd;ae.setAnimationLoop(kt),this.setAnimationLoop=function(rt){At=rt},this.dispose=function(){}}},W2=new Ce,yd=new ge;yd.set(-1,0,0,0,1,0,0,0,1);function X2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Th(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,w=_.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(W2.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q2(i,t,e,n){let s={},r={};function a(_,T){let w=T.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,T){let w=s[_.id];w===void 0&&(p(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",m));let P=T.program;n.updateUBOMapping(_,P);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=i.createBuffer(),w=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],w=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=w.length;E<x;E++){let A=w[E];if(Array.isArray(A))for(let F=0,D=A.length;F<D;F++)h(A[F],E,F,P);else h(A,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,w,P){if(f(_,T,w,P)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let A=0;for(let F=0;F<x.length;F++){let D=x[F],G=v(D,!0);u(D,_.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,T,w){typeof _=="number"||typeof _=="boolean"?T[w]=_:_.isMatrix3?(T[w]=_.elements[0],T[w+1]=_.elements[1],T[w+2]=_.elements[2],T[w+3]=0,T[w+4]=_.elements[3],T[w+5]=_.elements[4],T[w+6]=_.elements[5],T[w+7]=0,T[w+8]=_.elements[6],T[w+9]=_.elements[7],T[w+10]=_.elements[8],T[w+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-w),w):_.toArray(T,w)}function f(_,T,w,P){let E=_.value,x=T+"_"+w;if(Array.isArray(E)){P[x]===void 0&&(P[x]=[]);let A=P[x],F=!1;for(let D=0;D<E.length;D++)d(E[D],A,D)===!0&&(F=!0);return F}return d(E,P,x)}function d(_,T,w){if(T[w]===void 0)return typeof _=="number"||typeof _=="boolean"?T[w]=_:ArrayBuffer.isView(_)?T[w]=_.slice():T[w]=_.clone(),!0;{let P=T[w];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return T[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let T=_.uniforms,w=0,P=16;for(let x=0,A=T.length;x<A;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let D=0,G=F.length;D<G;D++){let W=F[D],H=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(T[x])||Array.isArray(W.value),z=w;for(let q=0,ft=H.length;q<ft;q++){let Q=H[q],dt=v(Q,V),At=w%P,kt=At%dt.boundary,ae=At+kt;w+=kt,ae!==0&&P-ae<dt.storage&&(w+=P-ae),q===0&&(z=w),w+=dt.storage}let at=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new at((w-z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=z}}let E=w%P;return E>0&&(w+=P-E),_.__size=w,_.__cache={},this}function v(_,T){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):de("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let T=_.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function $2(){return xi===null&&(xi=new aa(Y2,16,16,rs,ei),xi.name="DFG_LUT",xi.minFilter=yn,xi.magFilter=yn,xi.wrapS=ci,xi.wrapT=ci,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var ka=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([xl,gl,ml]),g=new Set([Cn,ti,Ir,Is,fl,dl]),_=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,E=null,x=[],A=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,W=null,H=null,V=null,z=null;this._outputColorSpace=ln;let at=0,q=0,ft=null,Q=-1,dt=null,At=new He,kt=new He,ae=null,rt=new xe(0),Ut=0,Gt=e.width,ee=e.height,Ft=1,Qt=null,Le=null,re=new He(0,0,Gt,ee),me=new He(0,0,Gt,ee),ye=!1,ct=new Ji,Rt=new zo,Mt=!1,Xt=!1,Dt=new Ce,J=new O,lt=new He,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function bt(){return ft===null?Ft:1}let L=n;function pe(S,k){return e.getContext(S,k)}let Wt,te,mt,Ot,qt,$t,I,M,B,nt,K,vt,xt,j,it,Et,Ht,N,et,ht,_t,wt,Pt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),L===null){let k="webgl2";if(L=pe(k,S),L===null)throw pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(S){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),le("WebGLRenderer: "+S.message),S}function ie(){Wt=new rg(L),Wt.init(),_t=new H2(L,Wt),te=new $1(L,Wt,t,_t),mt=new k2(L,Wt),te.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),H=L.createFramebuffer(),V=L.createFramebuffer(),z=L.createFramebuffer(),Ot=new lg(L),qt=new w2,$t=new z2(L,Wt,mt,qt,te,_t,Ot),I=new sg(D),M=new op(L),wt=new q1(L,M),B=new ag(L,M,Ot,wt),nt=new hg(L,B,M,wt,Ot),N=new cg(L,te,$t),it=new Z1(qt),K=new E2(D,I,Wt,te,wt,it),vt=new X2(D,qt),xt=new A2,j=new D2(Wt),Ht=new X1(D,I,mt,nt,p,l),Et=new B2(D,nt,te),Pt=new q2(L,Ot,te,mt),et=new Y1(L,Wt,Ot),ht=new og(L,Wt,Ot),Ot.programs=K.programs,D.capabilities=te,D.extensions=Wt,D.properties=qt,D.renderLists=xt,D.shadowMap=Et,D.state=mt,D.info=Ot}v!==Cn&&(F=new fg(v,e.width,e.height,o,s,r));let gt=new Xh(D,L);this.xr=gt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(S){S===void 0||S===Ft||(Ft=S,this.setSize(Gt,ee,!1))},this.getSize=function(S){return S.set(Gt,ee)},this.setSize=function(S,k,tt=!0){if(gt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=S,ee=k,e.width=Math.floor(S*Ft),e.height=Math.floor(k*Ft),tt===!0&&(e.style.width=S+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Gt*Ft,ee*Ft).floor()},this.setDrawingBufferSize=function(S,k,tt){Gt=S,ee=k,Ft=tt,e.width=Math.floor(S*tt),e.height=Math.floor(k*tt),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(v===Cn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(At)},this.getViewport=function(S){return S.copy(re)},this.setViewport=function(S,k,tt,X){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,k,tt,X),mt.viewport(At.copy(re).multiplyScalar(bt()).round())},this.getScissor=function(S){return S.copy(me)},this.setScissor=function(S,k,tt,X){S.isVector4?me.set(S.x,S.y,S.z,S.w):me.set(S,k,tt,X),mt.scissor(kt.copy(me).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(S){mt.setScissorTest(ye=S)},this.setOpaqueSort=function(S){Qt=S},this.setTransparentSort=function(S){Le=S},this.getClearColor=function(S){return S.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,tt=!0){let X=0;if(S){let $=!1;if(ft!==null){let Nt=ft.texture.format;$=m.has(Nt)}if($){let Nt=ft.texture.type,Zt=g.has(Nt),Ct=Ht.getClearColor(),zt=Ht.getClearAlpha(),se=Ct.r,he=Ct.g,Me=Ct.b;Zt?(_[0]=se,_[1]=he,_[2]=Me,_[3]=zt,L.clearBufferuiv(L.COLOR,0,_)):(T[0]=se,T[1]=he,T[2]=Me,T[3]=zt,L.clearBufferiv(L.COLOR,0,T))}else X|=L.COLOR_BUFFER_BIT}k&&(X|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),W=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),F!==null&&F.dispose(),Ht.dispose(),xt.dispose(),j.dispose(),$t.dispose(),qt.dispose(),I.dispose(),nt.dispose(),B.dispose(),wt.dispose(),Pt.dispose(),K.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Mi),gt.removeEventListener("sessionend",hs),An.stop()};function ve(S){S.preventDefault(),na("WebGLRenderer: Context Lost."),G=!0}function Kt(){na("WebGLRenderer: Context Restored."),G=!1;let S=Ot.autoReset,k=Et.enabled,tt=Et.autoUpdate,X=Et.needsUpdate,$=Et.type;ie(),Ot.autoReset=S,Et.enabled=k,Et.autoUpdate=tt,Et.needsUpdate=X,Et.type=$}function Bt(S){le("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function oe(S){let k=S.target;k.removeEventListener("dispose",oe),Ye(k)}function Ye(S){Tn(S),qt.remove(S)}function Tn(S){let k=qt.get(S).programs;k!==void 0&&(k.forEach(function(tt){K.releaseProgram(tt)}),(S.isShaderMaterial||S.isNodeMaterial)&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,tt,X,$,Nt){k===null&&(k=pt);let Zt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ct=fc(S,k,tt,X,$);mt.setMaterial(X,Zt);let zt=tt.index,se=1;if(X.wireframe===!0){if(zt=B.getWireframeAttribute(tt),zt===void 0)return;se=2}let he=tt.drawRange,Me=tt.attributes.position,Yt=he.start*se,Se=(he.start+he.count)*se;Nt!==null&&(Yt=Math.max(Yt,Nt.start*se),Se=Math.min(Se,(Nt.start+Nt.count)*se)),zt!==null?(Yt=Math.max(Yt,0),Se=Math.min(Se,zt.count)):Me!=null&&(Yt=Math.max(Yt,0),Se=Math.min(Se,Me.count));let Ge=Se-Yt;if(Ge<0||Ge===1/0)return;wt.setup($,X,Ct,tt,zt);let Be,De=et;if(zt!==null&&(Be=M.get(zt),De=ht,De.setIndex(Be)),$.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*bt()),De.setMode(L.LINES)):De.setMode(L.TRIANGLES);else if($.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),mt.setLineWidth(Ne*bt()),$.isLineSegments?De.setMode(L.LINES):$.isLineLoop?De.setMode(L.LINE_LOOP):De.setMode(L.LINE_STRIP)}else $.isPoints?De.setMode(L.POINTS):$.isSprite&&De.setMode(L.TRIANGLES);if($.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))De.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ne=$._multiDrawStarts,Jt=$._multiDrawCounts,on=$._multiDrawCount,Re=zt?M.get(zt).bytesPerElement:1,ri=qt.get(X).currentProgram.getUniforms();for(let en=0;en<on;en++)ri.setValue(L,"_gl_DrawID",en),De.render(Ne[en]/Re,Jt[en])}else if($.isInstancedMesh)De.renderInstances(Yt,Ge,$.count);else if(tt.isInstancedBufferGeometry){let Ne=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Jt=Math.min(tt.instanceCount,Ne);De.renderInstances(Yt,Ge,Jt)}else De.render(Yt,Ge)};function Br(S,k,tt,X){W!==null&&S.isNodeMaterial&&W.setObject(X,S),Mt===!0&&it.setState(S,tt,!1),S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,Us(S,k,X),S.side=is,S.needsUpdate=!0,Us(S,k,X),S.side=bn):Us(S,k,X)}this.compile=function(S,k,tt=null){tt===null&&(tt=S),W!==null&&W.renderStart(S,k,tt),E=j.get(tt),E.init(k),A.push(E),tt.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),S!==tt&&S.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),W!==null&&W.updateLights(E.state.lightsArray),Xt=this.localClippingEnabled,Mt=it.init(this.clippingPlanes,Xt),Mt===!0&&it.setGlobalState(this.clippingPlanes,k),W!==null&&Et.render(E.state.shadowsArray,tt,k);let X=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Nt=$.material;if(Nt)if(Array.isArray(Nt))for(let Zt=0;Zt<Nt.length;Zt++){let Ct=Nt[Zt];Br(Ct,tt,k,$),X.add(Ct)}else Br(Nt,tt,k,$),X.add(Nt)}),E=A.pop(),W!==null&&W.renderEnd(),X},this.compileAsync=function(S,k,tt=null){let X=this.compile(S,k,tt);return new Promise($=>{function Nt(){if(X.forEach(function(Zt){let zt=qt.get(Zt).currentProgram;(zt===void 0||zt.isReady())&&X.delete(Zt)}),X.size===0){$(S);return}setTimeout(Nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let $n=null;function Hi(S){$n&&$n(S)}function Mi(){An.stop()}function hs(){An.start()}let An=new hd;An.setAnimationLoop(Hi),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(S){$n=S,gt.setAnimationLoop(S),S===null?An.stop():An.start()},gt.addEventListener("sessionstart",Mi),gt.addEventListener("sessionend",hs),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(S,k);let tt=gt.enabled===!0&&gt.isPresenting===!0,X=F!==null&&(ft===null||tt)&&F.begin(D,ft);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(k),k=gt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,k,ft),E=j.get(S,A.length),E.init(k),E.state.textureUnits=$t.getTextureUnits(),A.push(E),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Rt.setFromArrayCamera(k):ct.setFromProjectionMatrix(Dt,qn,k.reversedDepth),Xt=this.localClippingEnabled,Mt=it.init(this.clippingPlanes,Xt),P=xt.get(S,x.length),P.init(),x.push(P),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Zt=D.xr.getDepthSensingMesh();Zt!==null&&us(Zt,k,-1/0,D.sortObjects)}us(S,k,0,D.sortObjects),P.finish(),W!==null&&W.updateLights(E.state.lightsArray),D.sortObjects===!0&&P.sort(Qt,Le),St=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,St&&Ht.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&it.beginShadows();let $=E.state.shadowsArray;if(Et.render($,S,k),Mt===!0&&it.endShadows(),(X&&F.hasRenderPass())===!1){let Zt=P.opaque,Ct=P.transmissive;if(E.setupLights(),k.isArrayCamera){let zt=k.cameras;if(Ct.length>0)for(let se=0,he=zt.length;se<he;se++){let Me=zt[se];zr(Zt,Ct,S,Me)}St&&Ht.render(S);for(let se=0,he=zt.length;se<he;se++){let Me=zt[se];kr(P,S,Me,Me.viewport)}}else Ct.length>0&&zr(Zt,Ct,S,k),St&&Ht.render(S),kr(P,S,k)}ft!==null&&q===0&&($t.updateMultisampleRenderTarget(ft),$t.updateRenderTargetMipmap(ft)),X&&F.end(D),S.isScene===!0&&S.onAfterRender(D,S,k),wt.resetDefaultState(),Q=-1,dt=null,A.pop(),A.length>0?(E=A[A.length-1],$t.setTextureUnits(E.state.textureUnits),Mt===!0&&it.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,W!==null&&W.renderEnd()};function us(S,k,tt,X){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)tt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Zt=k.isArrayCamera?Rt:ct;if(!S.frustumCulled||S.intersectsFrustum(Zt)){X&&lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Dt);let Ct=nt.update(S),zt=S.material;zt.visible&&P.push(S,Ct,zt,tt,lt.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Zt=k.isArrayCamera?Rt:ct;if(!S.frustumCulled||S.intersectsFrustum(Zt)){let Ct=nt.update(S),zt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),lt.copy(S.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),lt.copy(Ct.boundingSphere.center)),lt.applyMatrix4(S.matrixWorld).applyMatrix4(Dt)),Array.isArray(zt)){let se=Ct.groups;for(let he=0,Me=se.length;he<Me;he++){let Yt=se[he],Se=zt[Yt.materialIndex];Se&&Se.visible&&P.push(S,Ct,Se,tt,lt.z,Yt,k)}}else zt.visible&&P.push(S,Ct,zt,tt,lt.z,null,k)}}}let Nt=S.children;for(let Zt=0,Ct=Nt.length;Zt<Ct;Zt++)us(Nt[Zt],k,tt,X)}function kr(S,k,tt,X){let{opaque:$,transmissive:Nt,transparent:Zt}=S;E.setupLightsView(tt),Mt===!0&&it.setGlobalState(D.clippingPlanes,tt),X&&mt.viewport(At.copy(X)),$.length>0&&fs($,k,tt),Nt.length>0&&fs(Nt,k,tt),Zt.length>0&&fs(Zt,k,tt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function zr(S,k,tt,X){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Yt=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new On(1,1,{generateMipmaps:!0,type:Yt?ei:Cn,minFilter:Cs,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Nt=E.state.transmissionRenderTarget[X.id],Zt=X.viewport||At;Nt.setSize(Zt.z*D.transmissionResolutionScale,Zt.w*D.transmissionResolutionScale);let Ct=D.getRenderTarget(),zt=D.getActiveCubeFace(),se=D.getActiveMipmapLevel();D.setRenderTarget(Nt),D.getClearColor(rt),Ut=D.getClearAlpha(),Ut<1&&D.setClearColor(16777215,.5),D.clear(),St&&Ht.render(tt);let he=D.toneMapping;D.toneMapping=mi;let Me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Mt===!0&&it.setGlobalState(D.clippingPlanes,X),fs(S,tt,X),$t.updateMultisampleRenderTarget(Nt),$t.updateRenderTargetMipmap(Nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Se=0,Ge=k.length;Se<Ge;Se++){let Be=k[Se],{object:De,geometry:Ne,material:Jt,group:on}=Be;if(Jt.side===bn&&De.layers.test(X.layers)){let Re=Jt.side;Jt.side=mn,Jt.needsUpdate=!0,Ns(De,tt,X,Ne,Jt,on),Jt.side=Re,Jt.needsUpdate=!0,Yt=!0}}Yt===!0&&($t.updateMultisampleRenderTarget(Nt),$t.updateRenderTargetMipmap(Nt))}D.setRenderTarget(Ct,zt,se),D.setClearColor(rt,Ut),Me!==void 0&&(X.viewport=Me),D.toneMapping=he}function fs(S,k,tt){let X=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Nt=S.length;$<Nt;$++){let Zt=S[$],{object:Ct,geometry:zt,group:se}=Zt,he=Zt.material;he.allowOverride===!0&&X!==null&&(he=X),Ct.layers.test(tt.layers)&&Ns(Ct,k,tt,zt,he,se)}}function Ns(S,k,tt,X,$,Nt){W!==null&&$.isNodeMaterial&&W.setObject(S,$),S.onBeforeRender(D,k,tt,X,$,Nt),S.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(D,k,tt,X,S,Nt),$.transparent===!0&&$.side===bn&&$.forceSinglePass===!1?($.side=mn,$.needsUpdate=!0,D.renderBufferDirect(tt,k,X,$,S,Nt),$.side=is,$.needsUpdate=!0,D.renderBufferDirect(tt,k,X,$,S,Nt),$.side=bn):D.renderBufferDirect(tt,k,X,$,S,Nt),S.onAfterRender(D,k,tt,X,$,Nt)}function Gi(S){let k=0;for(let tt of S)tt.texture!==null&&k++;return k}function Us(S,k,tt){k.isScene!==!0&&(k=pt);let X=qt.get(S),$=E.state.lights,Nt=E.state.shadowsArray,Zt=$.state.version,Ct=K.getParameters(S,$.state,Nt,k,tt,E.state.lightProbeGridArray),zt=K.getProgramCacheKey(Ct),se=X.programs;X.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let he=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;X.envMap=I.get(S.envMap||X.environment,he),X.envMapRotation=X.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,se===void 0&&(S.addEventListener("dispose",oe),se=new Map,X.programs=se,X.programVariants=new Map);let Me=se.get(zt);if(Me!==void 0){if(X.currentProgram===Me&&X.lightsStateVersion===Zt)return Fs(S,Ct),Me}else Ct.uniforms=K.getUniforms(S),W!==null&&S.isNodeMaterial&&W.build(S,tt,Ct),S.onBeforeCompile(Ct,D),Me=K.acquireProgram(Ct,zt),se.set(zt,Me),X.uniforms=Ct.uniforms;let Yt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Yt.clippingPlanes=it.uniform),Fs(S,Ct),X.needsLights=ps(S),X.lightsStateVersion=Zt,X.needsLights&&(Yt.ambientLightColor.value=$.state.ambient,Yt.sunLights.value=$.state.sun,Yt.sunLightShadows.value=$.state.sunShadow,Yt.directionalLights.value=$.state.directional,Yt.directionalLightShadows.value=$.state.directionalShadow,Yt.spotLights.value=$.state.spot,Yt.spotLightShadows.value=$.state.spotShadow,Yt.rectAreaLights.value=$.state.rectArea,Yt.ltc_1.value=$.state.rectAreaLTC1,Yt.ltc_2.value=$.state.rectAreaLTC2,Yt.pointLights.value=$.state.point,Yt.pointLightShadows.value=$.state.pointShadow,Yt.hemisphereLights.value=$.state.hemi,Yt.sunShadowMatrix.value=$.state.sunShadowMatrix,Yt.sunShadowCascade.value=$.state.sunShadowCascade,Yt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Yt.spotLightMatrix.value=$.state.spotLightMatrix,Yt.spotLightMap.value=$.state.spotLightMap,Yt.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=Gi(E.state.lightProbeGridArray),X.currentProgram=Me,X.uniformsList=null,Me}function ds(S,k,tt,X,$){let Nt=qt.get(S),Zt=Nt.currentProgram.id+","+X+","+$,Ct=Nt.programVariants.get(Zt);return Ct===void 0?(Ct=Us(S,k,tt),Nt.programVariants.set(Zt,Ct)):(Nt.currentProgram=Ct,Nt.uniformsList=null,Nt.outputColorSpace=X,Nt.toneMapping=$),Ct}function Vi(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Pr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Fs(S,k){let tt=qt.get(S);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function fc(S,k,tt,X,$){k.isScene!==!0&&(k=pt),$t.resetTextureUnits();let Nt=k.fog,Zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Ct=ft===null?D.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Te.workingColorSpace,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,se=I.get(X.envMap||Zt,zt),he=X.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Me=!!tt.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Yt=!!tt.morphAttributes.position,Se=!!tt.morphAttributes.normal,Ge=!!tt.morphAttributes.color,Be=mi;X.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Be=D.toneMapping);let De=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ne=De!==void 0?De.length:0,Jt=qt.get(X),on=E.state.lights;if(Mt===!0&&(Xt===!0||S!==dt)){let Ue=S===dt&&X.id===Q;it.setState(X,S,Ue)}let Re=!1,ri=!1;X.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==on.state.version||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isBatchedMesh&&Jt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Jt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Jt.instancingMorph===!1&&$.morphTexture!==null||Jt.envMap!==se||X.fog===!0&&Jt.fog!==Nt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==it.numPlanes||Jt.numIntersection!==it.numIntersection)||Jt.vertexAlphas!==he||Jt.vertexTangents!==Me||Jt.morphTargets!==Yt||Jt.morphNormals!==Se||Jt.morphColors!==Ge||Jt.morphTargetsCount!==Ne||Jt.numLightProbeGrids!==Gi(E.state.lightProbeGridArray)?Re=!0:(Jt.outputColorSpace!==Ct||Jt.toneMapping!==Be)&&(ri=!0):(Re=!0,Jt.__version=X.version);let en=Jt.currentProgram;(Re===!0||ri===!0)&&(en=ri===!0?ds(X,k,$,Ct,Be):Us(X,k,$),W&&X.isNodeMaterial&&W.onUpdateProgram(X,en,Jt));let bi=!1,Ln=!1,Rn=!1,be=en.getUniforms(),ke=Jt.uniforms;if(mt.useProgram(en.program)&&(bi=!0,Ln=!0,Rn=!0),X.id!==Q&&(Q=X.id,Ln=!0),bi||dt!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),be.setValue(L,"projectionMatrix",S.projectionMatrix),be.setValue(L,"viewMatrix",S.matrixWorldInverse);let Xe=be.map.cameraPosition;Xe!==void 0&&Xe.setValue(L,J.setFromMatrixPosition(S.matrixWorld)),te.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),dt!==S&&(dt=S,Ln=!0,Rn=!0)}if(Jt.needsLights&&(on.state.sunShadowMap.length>0&&be.setValue(L,"sunShadowMap",on.state.sunShadowMap,$t),on.state.directionalShadowMap.length>0&&be.setValue(L,"directionalShadowMap",on.state.directionalShadowMap,$t),on.state.spotShadowMap.length>0&&be.setValue(L,"spotShadowMap",on.state.spotShadowMap,$t),on.state.pointShadowMap.length>0&&be.setValue(L,"pointShadowMap",on.state.pointShadowMap,$t)),$.isSkinnedMesh){be.setOptional(L,$,"bindMatrix"),be.setOptional(L,$,"bindMatrixInverse");let Ue=$.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),be.setValue(L,"boneTexture",Ue.boneTexture,$t))}$.isBatchedMesh&&(be.setOptional(L,$,"batchingTexture"),be.setValue(L,"batchingTexture",$._matricesTexture,$t),be.setOptional(L,$,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",$._indirectTexture,$t),be.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",$._colorsTexture,$t));let Je=tt.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&N.update($,tt,en),(Ln||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,be.setValue(L,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(ke.envMapIntensity.value=k.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=$2()),Ln){if(be.setValue(L,"toneMappingExposure",D.toneMappingExposure),Jt.needsLights&&Ga(ke,Rn),Nt&&X.fog===!0&&vt.refreshFogUniforms(ke,Nt),vt.refreshMaterialUniforms(ke,X,Ft,ee,E.state.transmissionRenderTarget[S.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ue=w,Xe=0;for(let Dn of E.state.lightProbeGridArray)Dn.texture!==null&&(Ue.textures[Xe]=Dn.texture,Ue.min[Xe]=Dn.boundingBox.min,Ue.max[Xe]=Dn.boundingBox.max,Ue.resolution[Xe]=Dn.resolution,Ue.intensity[Xe]=Dn.intensity,Xe++);for(let Dn in Ue)Ue[Dn].length=Xe;ke.probesSH.value=Ue.textures,ke.probesMin.value=Ue.min,ke.probesMax.value=Ue.max,ke.probesResolution.value=Ue.resolution,ke.probesIntensity.value=Ue.intensity}Pr.upload(L,Vi(Jt),ke,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Pr.upload(L,Vi(Jt),ke,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(L,"center",$.center),be.setValue(L,"modelViewMatrix",$.modelViewMatrix),be.setValue(L,"normalMatrix",$.normalMatrix),be.setValue(L,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let Ue=X.uniformsGroups;for(let Xe=0,Dn=Ue.length;Xe<Dn;Xe++){let Si=Ue[Xe];Pt.update(Si,en),Pt.bind(Si,en)}}return en}function Ga(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function ps(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(S,k,tt){let X=qt.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),qt.get(S.texture).__webglTexture=k,qt.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:tt,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let tt=qt.get(S);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,tt=0){ft=S,at=k,q=tt;let X=null,$=!1,Nt=!1;if(S){let Ct=qt.get(S);if(Ct.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(L.FRAMEBUFFER,Ct.__webglFramebuffer),At.copy(S.viewport),kt.copy(S.scissor),ae=S.scissorTest,mt.viewport(At),mt.scissor(kt),mt.setScissorTest(ae),Q=-1;return}else if(Ct.__webglFramebuffer===void 0)$t.setupRenderTarget(S);else if(Ct.__hasExternalTextures)$t.rebindTextures(S,qt.get(S.texture).__webglTexture,qt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let he=S.depthTexture;if(Ct.__boundDepthTexture!==he){if(he!==null&&qt.has(he)&&(S.width!==he.image.width||S.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let se=qt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(se[k])?X=se[k][tt]:X=se[k],$=!0):S.samples>0&&$t.useMultisampledRTT(S)===!1?X=qt.get(S).__webglMultisampledFramebuffer:Array.isArray(se)?X=se[tt]:X=se,At.copy(S.viewport),kt.copy(S.scissor),ae=S.scissorTest}else At.copy(re).multiplyScalar(Ft).round(),kt.copy(me).multiplyScalar(Ft).round(),ae=ye;if(tt!==0&&(X=H),mt.bindFramebuffer(L.FRAMEBUFFER,X)&&mt.drawBuffers(S,X),mt.viewport(At),mt.scissor(kt),mt.setScissorTest(ae),$){let Ct=qt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ct.__webglTexture,tt)}else if(Nt){let Ct=k;for(let zt=0;zt<S.textures.length;zt++){let se=qt.get(S.textures[zt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+zt,se.__webglTexture,tt,Ct)}}else if(S!==null&&tt!==0){let Ct=qt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,tt)}Q=-1};function si(S){let k=qt.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=te.textureFormatReadable(S.format),k.__typeReadable=te.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,tt,X,$,Nt,Zt,Ct=0){if(!(S&&S.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Zt!==void 0&&(zt=zt[Zt]),Array.isArray(zt)&&(zt=zt[0]),zt){let se=mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);mt.bindFramebuffer(L.READ_FRAMEBUFFER,zt);try{let he=S.textures[Ct],Me=he.format,Yt=he.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct);let Se=si(he);if(Se.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-X&&tt>=0&&tt<=S.height-$&&L.readPixels(k,tt,X,$,_t.convert(Me),_t.convert(Yt),Nt)}finally{mt.bindFramebuffer(L.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(S,k,tt,X,$,Nt,Zt,Ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Zt!==void 0&&(zt=zt[Zt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(k>=0&&k<=S.width-X&&tt>=0&&tt<=S.height-$){let se=mt.getBoundFramebuffer(L.READ_FRAMEBUFFER);mt.bindFramebuffer(L.READ_FRAMEBUFFER,zt);let he=S.textures[Ct],Me=he.format,Yt=he.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct);let Se=si(he);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.bufferData(L.PIXEL_PACK_BUFFER,Nt.byteLength,L.STREAM_READ),L.readPixels(k,tt,X,$,_t.convert(Me),_t.convert(Yt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(L.READ_FRAMEBUFFER,se);let Be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await If(L,Be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Nt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ge),L.deleteSync(Be),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,tt=0){let X=Math.pow(2,-tt),$=Math.floor(S.image.width*X),Nt=Math.floor(S.image.height*X),Zt=k!==null?k.x:0,Ct=k!==null?k.y:0;$t.setTexture2D(S,0),mt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,tt,0,0,Zt,Ct,$,Nt),mt.unbindTexture()},this.copyTextureToTexture=function(S,k,tt=null,X=null,$=0,Nt=0){let Zt,Ct,zt,se,he,Me,Yt,Se,Ge,Be=S.isCompressedTexture?S.mipmaps[Nt]:S.image;if(tt!==null)Zt=tt.max.x-tt.min.x,Ct=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,se=tt.min.x,he=tt.min.y,Me=tt.isBox3?tt.min.z:0;else{let be=Math.pow(2,-$);Zt=Math.floor(S.width*be),Ct=Math.floor(S.height*be),S.isDataArrayTexture?zt=Be.depth:S.isData3DTexture?zt=Math.floor(Be.depth*be):zt=1,se=0,he=0,Me=0}X!==null?(Yt=X.x,Se=X.y,Ge=X.z):(Yt=0,Se=0,Ge=0);let De=_t.convert(k.format),Ne=_t.convert(k.type),Jt;k.isData3DTexture?($t.setTexture3D(k,0),Jt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($t.setTexture2DArray(k,0),Jt=L.TEXTURE_2D_ARRAY):($t.setTexture2D(k,0),Jt=L.TEXTURE_2D),mt.activeTexture(L.TEXTURE0),mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let on=mt.getParameter(L.UNPACK_ROW_LENGTH),Re=mt.getParameter(L.UNPACK_IMAGE_HEIGHT),ri=mt.getParameter(L.UNPACK_SKIP_PIXELS),en=mt.getParameter(L.UNPACK_SKIP_ROWS),bi=mt.getParameter(L.UNPACK_SKIP_IMAGES);mt.pixelStorei(L.UNPACK_ROW_LENGTH,Be.width),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Be.height),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,se),mt.pixelStorei(L.UNPACK_SKIP_ROWS,he),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,Me);let Ln=S.isDataArrayTexture||S.isData3DTexture,Rn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let be=qt.get(S),ke=qt.get(k),Je=qt.get(be.__renderTarget),Ue=qt.get(ke.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Xe=0;Xe<zt;Xe++)Ln&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.get(S).__webglTexture,$,Me+Xe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.get(k).__webglTexture,Nt,Ge+Xe)),L.blitFramebuffer(se,he,se+Zt,he+Ct,Yt,Se,Yt+Zt,Se+Ct,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||qt.has(S)){let be=qt.get(S),ke=qt.get(k);mt.bindFramebuffer(L.READ_FRAMEBUFFER,V),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,z);for(let Je=0;Je<zt;Je++)Ln?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,$,Me+Je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,$),Rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ke.__webglTexture,Nt,Ge+Je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ke.__webglTexture,Nt),$!==0?L.blitFramebuffer(se,he,se+Zt,he+Ct,Yt,Se,Yt+Zt,Se+Ct,L.COLOR_BUFFER_BIT,L.NEAREST):Rn?L.copyTexSubImage3D(Jt,Nt,Yt,Se,Ge+Je,se,he,Zt,Ct):L.copyTexSubImage2D(Jt,Nt,Yt,Se,se,he,Zt,Ct);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rn?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Jt,Nt,Yt,Se,Ge,Zt,Ct,zt,De,Ne,Be.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Jt,Nt,Yt,Se,Ge,Be.width,Be.height,zt,De,Be.data):L.texSubImage3D(Jt,Nt,Yt,Se,Ge,Zt,Ct,zt,De,Ne,Be):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Nt,Yt,Se,Zt,Ct,De,Ne,Be.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Nt,Yt,Se,Be.width,Be.height,De,Be.data):L.texSubImage2D(L.TEXTURE_2D,Nt,Yt,Se,Zt,Ct,De,Ne,Be);mt.pixelStorei(L.UNPACK_ROW_LENGTH,on),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,ri),mt.pixelStorei(L.UNPACK_SKIP_ROWS,en),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,bi),Nt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(Jt),mt.unbindTexture()},this.initRenderTarget=function(S){qt.get(S).__webglFramebuffer===void 0&&$t.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$t.setTextureCube(S,0):S.isData3DTexture?$t.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$t.setTexture2DArray(S,0):$t.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){at=0,q=0,ft=null,mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Ls=[{n:"setia",path:[[-.7,8.11],[1.31,9.23],[3.29,9.81],[5.6,9.99],[8.08,10.17],[11.21,10.37],[12.7,10.58],[13.77,11.16],[14.35,10.22],[14.68,9.23],[14.68,7.91],[14.31,5.93],[13.98,4.65],[11.38,5.14],[8.57,5.69],[5.6,6.25],[5.27,5.19],[4.86,3.38],[6.43,3.05],[7.09,4.25],[8.98,3.85]],base:[9.92,2.34],block:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],b:[[1.42,-.46,.13,.13,-79,.52,0],[1.56,-.45,.12,.12,-90,.52,0],[1.69,-.44,.14,.12,-90,.52,0],[1.83,-.43,.16,.12,-90,.52,0],[1.96,-.43,.16,.12,-90,.52,0],[2.11,-.43,.17,.14,-90,.52,0],[2.4,-.41,.25,.13,-69,.52,0],[2.53,-.39,.3,.13,-72,.52,0],[2.67,-.37,.34,.13,-72,.52,0],[2.8,-.34,.38,.13,-72,.52,0],[2.93,-.3,.4,.13,-72,.52,0],[3.06,-.26,.4,.13,-72,.52,0],[3.22,-.21,.4,.19,-72,.52,0],[14.04,-.25,.42,.17,-90,.52,0],[14.22,-.24,.43,.17,-85,.52,0],[14.15,.36,.62,.19,-90,.52,0],[14.37,.38,.24,.57,-3,.52,0],[14.82,.39,.52,.21,-90,.52,0],[14.63,.45,.4,.16,-90,.52,0],[14.52,-.27,.41,.17,-84,.52,0],[14.7,-.17,.34,.2,-84,.52,0],[14.99,-.21,.47,.2,-86,.52,0],[15.17,-.19,.32,.16,-90,.52,0],[-.43,.12,.43,.15,-90,.52,0],[-.22,.11,.39,.13,-84,.52,0],[-.08,.13,.4,.13,-85,.52,0],[.05,.14,.39,.13,-86,.52,0],[.18,.15,.4,.13,-86,.52,0],[.32,.16,.39,.13,-86,.52,0],[.45,.17,.39,.13,-86,.52,0],[.58,.18,.39,.13,-84,.52,0],[.77,.2,.4,.23,-84,.52,0],[1.43,.22,.4,.27,-85,.52,0],[1.63,.24,.39,.13,-86,.52,0],[1.77,.26,.39,.13,-86,.52,0],[1.91,.26,.4,.15,-86,.52,0],[2.26,.34,.4,.13,-72,.52,0],[2.39,.39,.42,.13,-72,.52,0],[2.52,.43,.4,.13,-72,.52,0],[2.65,.47,.4,.13,-72,.52,0],[2.78,.51,.4,.13,-72,.52,0],[2.9,.55,.4,.13,-72,.52,0],[3.03,.6,.4,.13,-72,.52,0],[3.16,.64,.4,.13,-72,.52,0],[15.47,.42,.46,.05,-90,.52,0],[15.29,.42,.39,.22,-90,.52,0],[15.08,.44,.16,.39,-3,.52,0],[-.47,.66,.4,.08,-90,.52,0],[-.26,.66,.39,.13,-84,.52,0],[-.12,.67,.4,.13,-85,.52,0],[.01,.68,.39,.13,-84,.52,0],[.15,.69,.39,.14,-85,.52,0],[.28,.7,.39,.13,-86,.52,0],[.41,.71,.4,.13,-86,.52,0],[.55,.72,.39,.13,-86,.52,0],[.72,.74,.4,.21,-85,.52,0],[1.45,.78,.4,.18,-85,.52,0],[1.61,.79,.39,.13,-85,.52,0],[1.74,.8,.39,.14,-85,.52,0],[1.89,.81,.39,.15,-85,.52,0],[2.18,.88,.4,.13,-72,.52,0],[2.31,.93,.4,.13,-72,.52,0],[2.44,.97,.4,.13,-72,.52,0],[2.57,1.02,.4,.13,-72,.52,0],[2.7,1.06,.4,.13,-72,.52,0],[2.82,1.1,.4,.13,-72,.52,0],[2.95,1.14,.4,.13,-72,.52,0],[3.08,1.18,.4,.13,-72,.52,0],[3.21,1.23,.4,.13,-72,.52,0],[3.33,1.27,.4,.13,-72,.52,0],[14.86,1.31,.39,.19,-90,.52,0],[15.05,1.31,.39,.17,-90,.52,0],[15.33,1.31,.39,.17,-90,.52,0],[15.46,1.31,.39,.07,-90,.52,0],[14.38,1.33,.39,.19,-90,.52,0],[14.57,1.33,.39,.17,-90,.52,0],[-.45,1.45,.39,.12,-90,.52,0],[-.32,1.46,.39,.13,-86,.52,0],[-.19,1.47,.39,.13,-85,.52,0],[-.05,1.48,.4,.13,-85,.52,0],[.08,1.49,.4,.13,-87,.52,0],[.21,1.5,.39,.13,-87,.52,0],[.35,1.51,.39,.13,-86,.52,0],[.48,1.52,.39,.13,-86,.52,0],[.63,1.53,.4,.15,-85,.52,0],[1.39,1.58,.39,.13,-86,.52,0],[1.53,1.58,.39,.13,-85,.52,0],[1.67,1.6,.39,.15,-86,.52,0],[2.01,1.7,.4,.13,-72,.52,0],[2.14,1.75,.4,.13,-72,.52,0],[2.27,1.79,.4,.13,-72,.52,0],[2.4,1.83,.4,.13,-72,.52,0],[2.52,1.87,.4,.13,-72,.52,0],[2.65,1.92,.4,.13,-72,.52,0],[2.78,1.96,.4,.13,-72,.52,0],[2.9,2,.4,.13,-72,.52,0],[3.03,2.05,.4,.13,-72,.52,0],[3.16,2.09,.4,.13,-72,.52,0],[3.29,2.13,.4,.13,-72,.52,0],[3.43,2.18,.4,.15,-72,.52,0],[15.43,1.89,.48,.13,-90,.52,0],[15.2,1.93,.19,.48,-13,.52,0],[15.02,1.97,.19,.49,-12,.52,0],[14.74,2.03,.19,.49,-11,.52,0],[14.51,2.07,.28,.51,-12,.52,0],[-.47,1.97,.39,.09,-90,.52,0],[-.35,1.99,.39,.12,-90,.52,0],[-.21,1.99,.39,.13,-86,.52,0],[.06,2.01,.39,.13,-87,.52,0],[-.08,2.02,.38,.13,-86,.52,0],[.32,2.03,.4,.13,-85,.52,0],[.19,2.03,.38,.13,-87,.52,0],[.46,2.04,.4,.13,-85,.52,0],[.6,2.06,.4,.15,-86,.52,0],[1.49,2.12,.42,.13,-85,.52,0],[1.35,2.12,.4,.13,-85,.52,0],[1.62,2.13,.41,.13,-85,.52,0],[1.94,2.24,.4,.13,-72,.52,0],[2.06,2.28,.4,.13,-71,.52,0],[2.19,2.33,.4,.13,-72,.52,0],[2.32,2.37,.4,.13,-72,.52,0],[2.45,2.41,.4,.13,-72,.52,0],[2.58,2.46,.4,.13,-72,.52,0],[2.7,2.5,.4,.13,-72,.52,0],[2.83,2.54,.39,.13,-72,.52,0],[2.96,2.59,.4,.13,-72,.52,0],[3.09,2.62,.41,.13,-72,.52,0],[3.22,2.67,.41,.13,-72,.52,0],[3.34,2.71,.41,.13,-72,.52,0],[3.48,2.75,.41,.15,-72,.52,0],[3.64,2.81,.4,.18,-72,.52,0],[15.39,2.83,.19,.49,-10,.52,0],[15.2,2.86,.19,.49,-11,.52,0],[15.43,3.33,.49,.14,-90,.52,0],[15.28,3.36,.19,.51,-11,.52,0],[-.28,2.82,.39,.13,-86,.52,0],[-.14,2.83,.39,.13,-86,.52,0],[-.01,2.84,.4,.12,-90,.52,0],[.12,2.85,.4,.13,-85,.52,0],[.26,2.86,.39,.13,-85,.52,0],[.4,2.87,.39,.13,-85,.52,0],[.54,2.88,.39,.15,-86,.52,0],[14.94,2.93,.24,.49,-11,.52,0],[14.68,2.97,.27,.49,-10,.52,0],[15.02,3.43,.19,.49,-11,.52,0],[14.83,3.47,.19,.49,-10,.52,0],[1.3,2.94,.4,.13,-84,.52,0],[1.43,2.95,.4,.13,-85,.52,0],[1.57,2.96,.4,.13,-85,.52,0],[1.84,3.06,.4,.13,-72,.52,0],[1.97,3.11,.4,.13,-71,.52,0],[2.09,3.15,.4,.13,-72,.52,0],[2.22,3.2,.4,.13,-72,.52,0],[2.35,3.25,.4,.13,-72,.52,0],[2.48,3.29,.4,.13,-70,.52,0],[2.6,3.33,.4,.13,-71,.52,0],[2.73,3.38,.4,.13,-72,.52,0],[-.04,3.37,.4,.13,-85,.52,0],[.16,3.38,.41,.26,-85,.52,0],[.36,3.4,.4,.13,-85,.52,0],[.51,3.41,.39,.15,-86,.52,0],[-.42,3.48,.44,.19,-90,.52,0],[-.5,3.72,.12,.12,-45,.52,0],[2.97,3.46,.4,.14,-70,.52,0],[3.1,3.5,.4,.13,-70,.52,0],[3.23,3.54,.4,.13,-72,.52,0],[3.36,3.59,.4,.13,-72,.52,0],[3.48,3.63,.4,.13,-72,.52,0],[3.61,3.67,.4,.13,-72,.52,0],[3.76,3.72,.4,.17,-72,.52,0],[1.28,3.48,.35,.23,-72,.52,0],[1.46,3.51,.4,.13,-72,.52,0],[1.59,3.56,.4,.13,-72,.52,0],[1.72,3.6,.4,.13,-72,.52,0],[1.85,3.64,.4,.13,-72,.52,0],[1.98,3.69,.4,.13,-72,.52,0],[2.1,3.73,.4,.13,-72,.52,0],[2.23,3.77,.4,.13,-71,.52,0],[2.36,3.82,.4,.13,-72,.52,0],[2.49,3.86,.4,.13,-70,.52,0],[2.73,3.94,.4,.14,-72,.52,0],[2.87,3.98,.4,.13,-72,.52,0],[3,4.02,.4,.13,-72,.52,0],[3.12,4.07,.4,.13,-72,.52,0],[3.25,4.11,.4,.13,-72,.52,0],[3.38,4.15,.4,.13,-72,.52,0],[3.51,4.2,.4,.13,-71,.52,0],[3.63,4.24,.4,.13,-72,.52,0],[3.76,4.28,.4,.13,-72,.52,0],[3.89,4.33,.4,.13,-72,.52,0],[4.02,4.37,.4,.13,-72,.52,0],[14.92,4.45,.44,.57,-9,.52,0],[15.07,5.04,.34,.63,-9,.52,0],[1.23,4.37,.38,.41,-69,.52,0],[1.5,4.47,.37,.15,-70,.52,0],[1.64,4.52,.37,.14,-70,.52,0],[1.77,4.57,.37,.15,-70,.52,0],[1.91,4.62,.37,.14,-70,.52,0],[2.05,4.67,.37,.15,-71,.52,0],[2.19,4.72,.37,.14,-72,.52,0],[2.33,4.77,.37,.14,-70,.52,0],[2.47,4.82,.37,.15,-70,.52,0],[2.61,4.87,.38,.15,-70,.52,0],[2.75,4.92,.38,.14,-70,.52,0],[2.89,4.97,.38,.15,-70,.52,0],[1.28,4.94,.33,.25,-72,.52,0],[1.48,5.01,.33,.14,-72,.52,0],[1.62,5.05,.33,.14,-72,.52,0],[1.76,5.1,.34,.14,-70,.52,0],[1.89,5.15,.33,.15,-70,.52,0],[2.04,5.2,.33,.14,-72,.52,0],[2.18,5.25,.34,.14,-70,.52,0],[2.31,5.29,.34,.14,-72,.52,0],[2.45,5.34,.33,.14,-72,.52,0],[2.59,5.39,.33,.14,-70,.52,0],[2.74,5.43,.35,.15,-70,.52,0],[15.43,5,.4,.13,-90,.52,0],[3.14,5.06,.33,.15,-72,.52,0],[3.28,5.11,.33,.14,-72,.52,0],[3.42,5.15,.33,.14,-72,.52,0],[3.57,5.2,.33,.14,-72,.52,0],[3.7,5.25,.33,.14,-72,.52,0],[3.84,5.3,.34,.14,-72,.52,0],[3.98,5.34,.34,.14,-72,.52,0],[4.13,5.39,.33,.14,-72,.52,0],[2.98,5.54,.34,.16,-72,.52,0],[3.12,5.58,.34,.14,-73,.52,0],[3.27,5.63,.33,.14,-72,.52,0],[3.41,5.67,.34,.14,-72,.52,0],[3.55,5.72,.33,.14,-72,.52,0],[3.69,5.76,.34,.14,-73,.52,0],[3.83,5.8,.34,.14,-72,.52,0],[3.97,5.85,.34,.14,-72,.52,0],[4.11,5.89,.33,.14,-72,.52,0],[4.25,5.94,.34,.14,-72,.52,0],[.91,5.87,.33,.14,-63,.52,0],[1.04,5.93,.33,.14,-63,.52,0],[1.17,6,.33,.14,-63,.52,0],[1.3,6.07,.33,.14,-63,.52,0],[1.44,6.13,.33,.14,-63,.52,0],[1.57,6.2,.33,.14,-63,.52,0],[1.7,6.26,.33,.14,-63,.52,0],[1.83,6.33,.33,.14,-63,.52,0],[1.96,6.4,.33,.14,-63,.52,0],[2.1,6.46,.33,.14,-63,.52,0],[2.23,6.53,.33,.14,-63,.52,0],[15.44,6.16,.53,.1,-90,.52,0],[.51,6.36,.52,.25,-63,.52,0],[.73,6.37,.33,.14,-63,.52,0],[.87,6.43,.33,.14,-63,.52,0],[1,6.5,.33,.14,-63,.52,0],[1.13,6.56,.33,.14,-63,.52,0],[1.26,6.63,.33,.14,-63,.52,0],[1.4,6.69,.33,.14,-63,.52,0],[1.53,6.76,.33,.14,-63,.52,0],[1.66,6.82,.33,.14,-63,.52,0],[1.8,6.89,.33,.14,-65,.52,0],[1.93,6.95,.34,.14,-65,.52,0],[2.06,7.02,.33,.14,-63,.52,0],[15.1,6.38,.18,.26,-90,.52,0],[-.47,6.58,.17,.09,-90,.52,0],[-.44,6.73,.32,.13,-53,.52,0],[-.35,6.82,.34,.13,-52,.52,0],[-.21,6.94,.34,.23,-52,.52,0],[2.64,6.66,.34,.14,-74,.52,0],[2.79,6.7,.34,.14,-75,.52,0],[2.93,6.73,.34,.14,-74,.52,0],[3.07,6.77,.34,.14,-75,.52,0],[3.21,6.81,.33,.14,-76,.52,0],[3.36,6.85,.34,.14,-75,.52,0],[3.5,6.89,.34,.14,-74,.52,0],[3.64,6.93,.33,.14,-75,.52,0],[3.78,6.97,.34,.15,-75,.52,0],[3.92,7.01,.34,.15,-75,.52,0],[4.07,7.05,.34,.14,-74,.52,0],[.16,7.12,.36,.14,-63,.52,0],[.28,7.18,.36,.13,-63,.52,0],[.4,7.24,.36,.14,-63,.52,0],[.52,7.3,.36,.13,-63,.52,0],[.65,7.36,.36,.13,-63,.52,0],[.77,7.42,.35,.13,-63,.52,0],[.89,7.49,.35,.14,-63,.52,0],[1.01,7.55,.35,.13,-63,.52,0],[1.14,7.61,.35,.13,-63,.52,0],[1.26,7.67,.35,.13,-63,.52,0],[1.38,7.73,.35,.14,-63,.52,0],[1.5,7.79,.36,.13,-63,.52,0],[1.62,7.85,.35,.14,-63,.52,0],[1.74,7.92,.36,.13,-63,.52,0],[2.55,7.18,.33,.14,-76,.52,0],[2.69,7.22,.34,.14,-76,.52,0],[2.83,7.26,.33,.14,-76,.52,0],[2.98,7.3,.34,.14,-75,.52,0],[3.12,7.34,.33,.15,-75,.52,0],[3.27,7.37,.35,.14,-76,.52,0],[3.41,7.41,.35,.14,-76,.52,0],[3.55,7.44,.35,.14,-75,.52,0],[3.69,7.49,.33,.14,-75,.52,0],[3.84,7.52,.34,.14,-75,.52,0],[3.98,7.56,.34,.14,-76,.52,0],[-.1,7.53,.31,.13,-63,.52,0],[.02,7.58,.31,.13,-63,.52,0],[.14,7.65,.31,.13,-63,.52,0],[.26,7.7,.31,.13,-63,.52,0],[.39,7.77,.31,.13,-63,.52,0],[.51,7.83,.31,.13,-63,.52,0],[.63,7.89,.31,.13,-63,.52,0],[.75,7.95,.31,.13,-63,.52,0],[.88,8.01,.31,.13,-63,.52,0],[1,8.07,.31,.13,-63,.52,0],[1.12,8.14,.31,.13,-63,.52,0],[1.24,8.19,.31,.13,-63,.52,0],[1.37,8.26,.31,.13,-63,.52,0],[1.49,8.31,.31,.13,-63,.52,0],[1.61,8.37,.31,.14,-63,.52,0],[2.17,8.06,.34,.14,-75,.52,0],[2.3,8.1,.33,.13,-76,.52,0],[2.43,8.13,.34,.14,-73,.52,0],[2.57,8.17,.34,.14,-74,.52,0],[2.7,8.2,.34,.13,-76,.52,0],[2.83,8.24,.34,.14,-74,.52,0],[2.96,8.27,.34,.13,-76,.52,0],[3.09,8.31,.34,.13,-76,.52,0],[3.23,8.34,.33,.13,-75,.52,0],[3.36,8.38,.34,.13,-76,.52,0],[3.49,8.41,.33,.13,-76,.52,0],[3.62,8.45,.34,.13,-76,.52,0],[3.82,8.5,.34,.27,-75,.52,0],[2.02,8.53,.31,.14,-74,.52,0],[2.15,8.56,.31,.13,-76,.52,0],[2.28,8.6,.3,.13,-76,.52,0],[2.42,8.63,.31,.13,-76,.52,0],[2.55,8.67,.31,.14,-75,.52,0],[2.68,8.7,.31,.13,-75,.52,0],[2.81,8.73,.31,.14,-75,.52,0],[2.94,8.77,.31,.13,-74,.52,0],[3.08,8.8,.31,.13,-76,.52,0],[3.21,8.84,.31,.13,-76,.52,0],[3.34,8.87,.31,.13,-74,.52,0],[3.47,8.91,.31,.14,-74,.52,0],[3.66,8.96,.31,.26,-73,.52,0],[-.16,10.72,1.39,.44,-46,1.6,2],[14.95,11.39,.12,.11,-90,.52,0],[15.08,11.39,.12,.11,-90,.52,0],[15.19,11.39,.12,.11,-90,.52,0],[15.32,11.39,.12,.09,-90,.52,0],[15.44,11.39,.12,.11,-90,.52,0],[5.22,1.59,2.76,.56,79,.95,1],[5.97,1.46,2.92,.56,80,.95,1],[5.8,4.32,1.78,.49,77,.95,1],[6.5,4.2,1.93,.53,78,.95,1],[6.34,5.53,1.37,.46,-12,.95,1],[7.45,.08,2.19,.45,-11,.95,1],[9.56,-.36,1.92,.45,-11,.95,1],[7.54,.9,1.94,.49,-12,.95,1],[9.71,.45,2.12,.49,-11,.95,1],[7.21,2.77,2.14,.46,79,.95,1],[7.95,2.72,2.25,.46,79,.95,1],[11.43,.68,2.23,.56,80,.95,1],[12.18,.61,2.27,.53,78,.95,1],[11.94,3.09,1.93,.46,79,.95,1],[12.7,2.95,2.01,.53,76,.95,1],[8.24,4.37,1.95,.49,-12,.95,1],[10.42,3.91,2.02,.53,-12,.95,1],[8.42,5.17,2.1,.53,-10,.95,1],[10.61,4.74,2.07,.53,-11,.95,1],[12.56,4.28,1.23,.53,-11,.95,1],[2.14,10.49,1.11,.4,-10,.95,1]],p:[[.52,2,.06,-.5,.9,-.45,.9,-.5],[.52,2,15.22,4.17,15.35,4.6,15.48,4.58,15.48,4.22,15.38,4.15],[.52,2,-.5,7.1,-.5,7.52,-.38,7.55,-.25,7.25],[1.6,2,-.5,9.03,-.48,9.45,.28,9.84,.57,9.92,.65,9.63,.26,9.63,.19,9.35],[1.25,1,8.65,1.31,10.19,1.12,10.88,1.35,11.08,3.05,10.39,3.38,9.23,3.54]],t:[6.53,7.48,10.45,9.55,7.88,8.44,10.14,9.15,13.95,9.83,9.61,6.38,7.93,8.13,13.78,8.82,11.41,7.81,8.47,8.9,11.89,9.64,11.62,7.99,9.51,7.76,13.16,9.73,.29,4.1,2.42,3.56,11.56,7.53,7.5,8.54,5.55,8.14,9.26,8.32,11,9.43,14.89,5.83,5.31,7.63,7.88,7.37,12.14,8.49,7.07,7.38,10.02,7.7,12.22,9.81,8.65,9.07,9,8.08,11.67,6.25,5.65,6.58,3.18,10.65,8.44,7.19,14.39,9.17,8.09,7.32,12.65,9.64,5.65,7.52,10.96,8.03,12.22,8.06,8.94,5.9,14.05,9.53,5.82,7.27,9.38,8.56,6.23,7.53,12.22,7.01,.65,4.28,2.39,2.14,-.14,9.05,12.2,9.2,6.69,7.83,13.12,7.83,-.02,5.87,7.5,8.87,10.34,8.92,8.34,7.88,10.3,6.39,6.11,9.17,10.32,7.98,10.17,5.7,12.96,7.37,11.01,5.97,.49,5.14,11.36,5.44,10.67,9.28,8.23,9.13,3.74,10.3,11.03,9.91,6.21,6.53,13.88,5.88,5.06,9.55,14,10.19,13.29,8.41,10.11,5.9,7.17,8.37,11.11,8.56,11.39,8.57,7.27,7.53,11.81,5.82,7.19,6.26,8.26,7.66,12.28,6.33,8.77,8.09,4.46,10.52,9.07,7.9,12.43,7.02,14.84,4.93,7.91,6.03,15.24,2.52,12.7,6.26,6.92,9.26,9.36,9,8.16,8.42,8.47,7.62,13.19,7.25,5.57,6.94,13.55,5.11,13.31,6.63,12.73,8.98,8.74,6.91,12.93,7.85,8.46,6.99,8.16,6.51,-.29,5.29,10.35,9.89,10.8,5.64,5.67,7.85,12.14,6.71,10.54,6.39,11.69,8.59,13.64,9.18,.09,6.91,5.01,9.2,13.83,8.59,11.87,8.44,6.06,7.37,11.56,5.29,12.91,8.87,13.45,-.19,13.06,7.57,12.86,8.61,12.55,7.43,10.04,8.09,5.93,8.87,7.53,7.86,7.63,9.59,6.48,8.39,12.7,6.68,12.78,8.41,9.61,8.29,12.55,5.22,13.52,9.58,14.1,1.22,13.65,4.86,11.28,5.65,5.78,9.12,10.09,6.21,12.1,5.78,13.77,5.06,-.42,5.55,10.73,9.84,13.78,9.64,11.36,6.28,9.79,7.73,15.35,-.27,13.75,7.9,6.63,9.51,5.88,9.45,6.72,8.62,13.09,5.62,10.96,9]},{n:"seri",path:[[11.41,-.7],[13.36,.49],[14.54,1.23],[14.54,2.47],[14.1,3.46],[13.19,5.19],[12.78,7.25],[12.5,9.4],[12.27,10.91],[11.05,11.05],[8.74,10.77],[6.26,10.63],[3.33,10.47],[3.36,8.9],[3.46,7.58],[3.49,6.59],[3.82,6.26],[4.86,6.23],[4.86,5.01],[3.29,4.89],[2.8,5.14],[2.16,5.93],[2.02,7.91],[1.97,10.06],[1.48,10.55]],base:[.41,10.06],block:[[10,1],[0,9],[1,9],[0,10]],b:[[13.03,-.47,.09,.14,-90,.52,0],[13.17,-.46,.18,.14,-63,.52,0],[13.31,-.42,.25,.14,-63,.52,0],[13.44,-.39,.33,.13,-61,.52,0],[13.56,-.33,.33,.13,-61,.52,0],[13.68,-.26,.33,.13,-63,.52,0],[13.8,-.2,.33,.13,-60,.52,0],[14.22,-.46,.17,.13,-63,.52,0],[14.35,-.42,.25,.13,-60,.52,0],[14.49,-.39,.32,.13,-61,.52,0],[14.61,-.33,.33,.13,-62,.52,0],[14.73,-.27,.33,.13,-61,.52,0],[14.85,-.2,.33,.13,-61,.52,0],[14.97,-.14,.33,.13,-63,.52,0],[14.02,-.07,.33,.13,-63,.52,0],[14.14,-.01,.33,.13,-61,.52,0],[14.26,.05,.33,.13,-62,.52,0],[14.37,.12,.33,.13,-62,.52,0],[14.49,.18,.33,.13,-61,.52,0],[14.61,.25,.33,.13,-61,.52,0],[14.73,.31,.33,.13,-61,.52,0],[9.09,2.44,.39,.13,-63,.52,0],[9.21,2.51,.39,.13,-63,.52,0],[9.33,2.57,.39,.13,-62,.52,0],[9.45,2.63,.4,.13,-62,.52,0],[9.56,2.69,.39,.13,-62,.52,0],[9.68,2.75,.39,.13,-63,.52,0],[9.8,2.82,.39,.13,-63,.52,0],[9.92,2.88,.39,.13,-63,.52,0],[10.04,2.94,.39,.13,-63,.52,0],[10.16,3,.39,.13,-62,.52,0],[10.72,2.72,.39,.2,-62,.52,0],[10.87,2.81,.39,.13,-63,.52,0],[10.98,2.87,.41,.13,-63,.52,0],[11.1,2.93,.39,.13,-62,.52,0],[11.22,2.99,.4,.13,-62,.52,0],[11.34,3.05,.39,.13,-62,.52,0],[11.46,3.12,.39,.13,-63,.52,0],[11.58,3.18,.39,.13,-63,.52,0],[11.74,3.26,.4,.22,-62,.52,0],[10.51,3.2,.39,.13,-62,.52,0],[10.63,3.26,.39,.13,-63,.52,0],[10.75,3.32,.4,.13,-62,.52,0],[10.87,3.39,.39,.13,-63,.52,0],[10.99,3.45,.39,.13,-63,.52,0],[11.1,3.51,.39,.13,-63,.52,0],[11.22,3.57,.39,.13,-62,.52,0],[11.34,3.64,.39,.13,-62,.52,0],[11.5,3.72,.39,.22,-63,.52,0],[9.18,3.4,.24,.39,-81,.52,0],[9.15,3.59,.13,.39,-82,.52,0],[9.14,3.72,.13,.4,-82,.52,0],[9.12,3.85,.13,.4,-82,.52,0],[9.1,3.99,.13,.4,-81,.52,0],[9.08,4.12,.13,.39,-82,.52,0],[9.06,4.26,.13,.4,-81,.52,0],[9.04,4.39,.13,.39,-81,.52,0],[9.02,4.52,.13,.39,-81,.52,0],[9,4.65,.13,.39,-82,.52,0],[8.98,4.81,.18,.4,-81,.52,0],[12.4,3.51,.22,.39,-63,.52,0],[12.31,3.67,.13,.39,-62,.52,0],[12.25,3.79,.13,.4,-62,.52,0],[12.19,3.91,.13,.39,-62,.52,0],[12.12,4.03,.13,.39,-63,.52,0],[12.06,4.15,.13,.39,-63,.52,0],[12,4.26,.13,.39,-63,.52,0],[11.94,4.38,.13,.39,-62,.52,0],[15.15,3.76,.38,.13,-72,.52,0],[15.28,3.8,.39,.13,-73,.52,0],[15.41,3.83,.37,.13,-73,.52,0],[15.46,3.95,.21,.07,-90,.52,0],[9.64,3.72,.25,.39,-82,.52,0],[9.62,3.91,.13,.39,-82,.52,0],[9.6,4.05,.13,.39,-82,.52,0],[9.58,4.18,.13,.39,-82,.52,0],[9.57,4.32,.13,.38,-82,.52,0],[9.55,4.45,.13,.39,-82,.52,0],[9.53,4.58,.13,.39,-82,.52,0],[9.51,4.71,.13,.39,-83,.52,0],[9.5,4.85,.13,.39,-83,.52,0],[12.91,3.79,.26,.4,-63,.52,0],[12.82,3.96,.13,.4,-62,.52,0],[12.76,4.08,.13,.4,-62,.52,0],[12.69,4.2,.14,.4,-63,.52,0],[12.63,4.32,.13,.4,-61,.52,0],[12.57,4.44,.13,.4,-62,.52,0],[12.5,4.55,.13,.4,-62,.52,0],[12.44,4.67,.13,.4,-62,.52,0],[14.86,4.26,.38,.13,-73,.52,0],[14.99,4.29,.38,.13,-73,.52,0],[15.12,4.34,.37,.13,-72,.52,0],[15.25,4.38,.37,.13,-72,.52,0],[15.38,4.42,.38,.13,-73,.52,0],[15.45,4.49,.31,.09,-90,.52,0],[11.86,4.64,.18,.39,-80,.52,0],[11.82,4.86,.25,.39,-81,.52,0],[14.41,4.92,.38,.33,-73,.52,0],[14.64,4.99,.38,.13,-73,.52,0],[14.77,5.03,.38,.13,-72,.52,0],[14.89,5.07,.38,.13,-73,.52,0],[15.02,5.11,.38,.13,-73,.52,0],[15.15,5.15,.38,.13,-73,.52,0],[15.28,5.18,.37,.13,-72,.52,0],[15.4,5.23,.37,.13,-73,.52,0],[15.47,5.34,.19,.06,-90,.52,0],[3.48,5.31,.38,.13,-87,.52,0],[3.62,5.32,.39,.12,-90,.52,0],[3.76,5.32,.39,.12,-90,.52,0],[3.89,5.32,.39,.12,-90,.52,0],[4.02,5.33,.39,.12,-85,.52,0],[4.15,5.34,.39,.12,-90,.52,0],[4.28,5.34,.39,.12,-90,.52,0],[4.42,5.34,.39,.11,-90,.52,0],[4.56,5.34,.39,.12,-90,.52,0],[4.69,5.35,.38,.13,-87,.52,0],[4.98,5.36,.37,.12,-90,.52,0],[5.11,5.36,.37,.12,-90,.52,0],[5.21,5.38,.42,.19,-85,.52,0],[5.37,5.37,.39,.12,-90,.52,0],[5.5,5.38,.37,.12,-90,.52,0],[5.64,5.38,.37,.12,-90,.52,0],[5.77,5.39,.41,.13,-87,.52,0],[5.91,5.4,.41,.13,-87,.52,0],[6.05,5.39,.39,.12,-90,.52,0],[6.18,5.4,.37,.12,-90,.52,0],[6.31,5.41,.39,.12,-90,.52,0],[6.44,5.41,.4,.12,-90,.52,0],[6.58,5.41,.4,.12,-90,.52,0],[14.23,5.45,.37,.13,-72,.52,0],[14.35,5.49,.37,.13,-73,.52,0],[14.48,5.53,.38,.13,-73,.52,0],[14.61,5.57,.38,.13,-73,.52,0],[14.74,5.61,.38,.13,-73,.52,0],[14.87,5.65,.38,.13,-73,.52,0],[15,5.69,.38,.13,-73,.52,0],[15.12,5.73,.38,.13,-73,.52,0],[15.25,5.77,.37,.13,-72,.52,0],[15.38,5.81,.37,.13,-73,.52,0],[8.59,5.48,.37,.19,-90,.52,0],[8.75,5.49,.39,.12,-90,.52,0],[8.89,5.49,.39,.12,-90,.52,0],[9.03,5.49,.39,.12,-90,.52,0],[9.17,5.5,.37,.12,-90,.52,0],[9.3,5.5,.39,.12,-90,.52,0],[9.43,5.5,.39,.12,-90,.52,0],[9.56,5.5,.35,.12,-90,.52,0],[9.82,5.51,.38,.13,-87,.52,0],[9.96,5.51,.37,.12,-90,.52,0],[10.09,5.53,.4,.12,-90,.52,0],[10.22,5.52,.39,.12,-90,.52,0],[10.35,5.52,.39,.12,-90,.52,0],[10.49,5.54,.39,.12,-90,.52,0],[10.62,5.54,.39,.12,-90,.52,0],[10.77,5.54,.39,.12,-90,.52,0],[10.94,5.55,.37,.21,-90,.52,0],[3.13,5.46,.13,.39,-45,.52,0],[3.03,5.55,.13,.4,-43,.52,0],[2.93,5.64,.13,.39,-45,.52,0],[2.84,5.74,.13,.39,-43,.52,0],[2.73,5.83,.13,.39,-45,.52,0],[7.31,5.37,.12,.37,-90,.52,0],[7.3,5.5,.12,.39,-90,.52,0],[7.3,5.64,.12,.39,-90,.52,0],[7.3,5.77,.13,.39,-87,.52,0],[7.4,5.92,.12,.16,-90,.52,0],[7.29,6.05,.12,.37,-90,.52,0],[7.42,6.18,.12,.12,-90,.52,0],[7.29,6.3,.14,.39,-90,.52,0],[7.29,6.44,.12,.39,-90,.52,0],[7.28,6.58,.12,.37,-90,.52,0],[7.28,6.71,.12,.37,-90,.52,0],[7.27,6.85,.11,.39,-90,.52,0],[7.27,6.99,.12,.39,-90,.52,0],[7.27,7.12,.12,.39,-90,.52,0],[7.85,5.39,.12,.37,-90,.52,0],[7.85,5.52,.12,.39,-90,.52,0],[7.85,5.65,.12,.39,-90,.52,0],[7.85,5.79,.12,.39,-87,.52,0],[7.85,5.92,.11,.39,-90,.52,0],[7.83,6.06,.12,.39,-90,.52,0],[7.83,6.2,.12,.39,-90,.52,0],[7.83,6.33,.12,.39,-90,.52,0],[7.83,6.46,.12,.39,-90,.52,0],[7.82,6.59,.12,.37,-90,.52,0],[7.81,6.72,.12,.39,-90,.52,0],[7.82,6.86,.13,.39,-87,.52,0],[7.81,7,.13,.39,-87,.52,0],[7.81,7.14,.12,.39,-90,.52,0],[11.68,5.6,.22,.4,-77,.52,0],[11.64,5.77,.13,.39,-78,.52,0],[11.62,5.9,.13,.4,-77,.52,0],[11.59,6.03,.13,.39,-76,.52,0],[11.56,6.16,.13,.4,-79,.52,0],[11.53,6.29,.13,.39,-77,.52,0],[11.5,6.43,.13,.39,-79,.52,0],[12.21,5.59,.16,.4,-80,.52,0],[12.18,5.74,.13,.4,-79,.52,0],[12.15,5.87,.13,.39,-79,.52,0],[12.13,6,.13,.4,-79,.52,0],[12.1,6.13,.13,.39,-79,.52,0],[12.08,6.26,.13,.39,-78,.52,0],[12.05,6.39,.13,.4,-79,.52,0],[12.02,6.53,.13,.39,-79,.52,0],[3.73,5.85,.39,.13,-87,.52,0],[3.86,5.85,.39,.13,-87,.52,0],[4,5.85,.39,.12,-90,.52,0],[4.14,5.85,.39,.12,-90,.52,0],[4.27,5.86,.37,.12,-90,.52,0],[4.4,5.86,.37,.12,-90,.52,0],[4.53,5.87,.39,.12,-90,.52,0],[4.67,5.87,.39,.11,-90,.52,0],[4.94,5.88,.39,.12,-90,.52,0],[5.08,5.89,.37,.12,-90,.52,0],[5.21,5.89,.38,.13,-87,.52,0],[5.36,5.9,.39,.12,-90,.52,0],[5.49,5.9,.39,.12,-90,.52,0],[5.62,5.9,.39,.12,-90,.52,0],[5.75,5.9,.39,.12,-86,.52,0],[5.88,5.92,.39,.12,-90,.52,0],[6.02,5.92,.39,.12,-90,.52,0],[6.15,5.92,.39,.12,-90,.52,0],[6.29,5.92,.38,.13,-87,.52,0],[6.42,5.92,.38,.13,-87,.52,0],[6.56,5.81,.14,.12,-90,.52,0],[6.56,6.07,.14,.16,-90,.52,0],[8.58,5.97,.34,.2,-87,.52,0],[8.74,6,.39,.12,-90,.52,0],[8.87,6,.39,.12,-90,.52,0],[9,6.01,.37,.12,-90,.52,0],[9.15,6.02,.39,.12,-90,.52,0],[9.28,6.02,.39,.12,-90,.52,0],[9.41,6.02,.37,.12,-90,.52,0],[9.55,6.02,.37,.12,-90,.52,0],[9.83,6.03,.39,.12,-90,.52,0],[9.96,6.03,.39,.12,-90,.52,0],[10.09,6.05,.39,.12,-90,.52,0],[10.22,6.05,.39,.12,-90,.52,0],[10.35,6.05,.39,.12,-90,.52,0],[10.5,6.06,.37,.12,-90,.52,0],[10.63,6.06,.37,.12,-90,.52,0],[10.82,6.06,.39,.22,-90,.52,0],[3.32,6,.13,.39,-43,.52,0],[3.22,6.09,.13,.4,-45,.52,0],[14.01,6.22,.38,.13,-73,.52,0],[14.14,6.26,.37,.13,-73,.52,0],[14.27,6.3,.38,.13,-73,.52,0],[14.4,6.34,.38,.13,-73,.52,0],[14.52,6.38,.38,.13,-73,.52,0],[14.65,6.42,.38,.13,-73,.52,0],[14.78,6.45,.37,.13,-73,.52,0],[14.91,6.5,.38,.13,-73,.52,0],[15.04,6.53,.38,.14,-73,.52,0],[15.17,6.58,.38,.14,-73,.52,0],[2.54,6.22,.13,.39,-87,.52,0],[2.54,6.36,.12,.39,-90,.52,0],[2.54,6.49,.12,.39,-90,.52,0],[2.53,6.63,.12,.37,-90,.52,0],[2.53,6.76,.12,.37,-90,.52,0],[2.52,6.89,.12,.39,-90,.52,0],[2.52,7.02,.12,.39,-90,.52,0],[2.52,7.16,.11,.39,-90,.52,0],[2.53,7.29,.11,.4,-90,.52,0],[2.5,7.43,.12,.39,-90,.52,0],[2.5,7.57,.12,.39,-90,.52,0],[2.51,7.7,.12,.4,-90,.52,0],[2.49,7.83,.12,.37,-90,.52,0],[3.05,6.51,.12,.39,-90,.52,0],[3.05,6.63,.11,.39,-90,.52,0],[3.05,6.77,.12,.39,-90,.52,0],[3.05,6.91,.12,.39,-90,.52,0],[3.04,7.04,.12,.37,-90,.52,0],[3.03,7.17,.12,.39,-90,.52,0],[3.03,7.31,.11,.39,-90,.52,0],[3.03,7.44,.13,.39,-87,.52,0],[3.03,7.58,.13,.39,-87,.52,0],[3.01,7.71,.12,.39,-90,.52,0],[3.01,7.85,.12,.39,-90,.52,0],[15.41,6.65,.37,.14,-73,.52,0],[15.47,6.77,.19,.06,-90,.52,0],[3.84,6.68,.39,.12,-90,.52,0],[3.97,6.68,.39,.12,-90,.52,0],[4.1,6.68,.39,.12,-90,.52,0],[4.24,6.69,.39,.13,-87,.52,0],[4.38,6.69,.39,.13,-87,.52,0],[4.51,6.69,.39,.12,-90,.52,0],[4.65,6.69,.39,.12,-90,.52,0],[4.78,6.7,.37,.12,-90,.52,0],[4.91,6.7,.37,.12,-90,.52,0],[5.04,6.71,.39,.12,-90,.52,0],[5.34,6.72,.37,.12,-90,.52,0],[5.47,6.72,.37,.12,-90,.52,0],[5.6,6.72,.39,.12,-90,.52,0],[5.74,6.72,.39,.12,-90,.52,0],[5.88,6.72,.39,.11,-90,.52,0],[6.02,6.73,.37,.12,-90,.52,0],[6.15,6.74,.39,.12,-90,.52,0],[6.28,6.74,.39,.12,-90,.52,0],[6.41,6.74,.39,.12,-90,.52,0],[6.54,6.74,.39,.12,-90,.52,0],[13.98,6.77,.37,.13,-72,.52,0],[14.11,6.8,.38,.13,-73,.52,0],[14.24,6.85,.37,.13,-73,.52,0],[14.37,6.88,.37,.13,-72,.52,0],[14.5,6.92,.37,.13,-72,.52,0],[14.62,6.97,.38,.13,-73,.52,0],[14.75,7,.38,.13,-73,.52,0],[14.88,7.04,.37,.13,-72,.52,0],[15.01,7.08,.37,.13,-72,.52,0],[8.56,6.81,.39,.19,-90,.52,0],[8.72,6.82,.39,.12,-90,.52,0],[8.85,6.82,.39,.12,-90,.52,0],[8.99,6.82,.39,.13,-87,.52,0],[9.13,6.83,.39,.13,-86,.52,0],[9.26,6.83,.37,.12,-90,.52,0],[9.4,6.84,.39,.12,-90,.52,0],[9.53,6.84,.39,.12,-90,.52,0],[11.46,6.7,.13,.39,-77,.52,0],[11.43,6.83,.13,.4,-77,.52,0],[11.4,6.96,.13,.39,-79,.52,0],[11.37,7.09,.13,.4,-78,.52,0],[11.34,7.22,.13,.39,-77,.52,0],[11.29,7.47,.37,.4,-77,.52,0],[9.79,6.86,.39,.12,-90,.52,0],[9.92,6.86,.39,.12,-90,.52,0],[10.06,6.86,.39,.12,-90,.52,0],[10.19,6.86,.39,.12,-90,.52,0],[10.32,6.86,.37,.12,-90,.52,0],[10.45,6.87,.39,.12,-90,.52,0],[10.63,6.87,.39,.22,-90,.52,0],[11.95,6.81,.13,.39,-79,.52,0],[11.93,6.94,.13,.4,-79,.52,0],[11.9,7.07,.13,.39,-77,.52,0],[11.87,7.2,.13,.4,-77,.52,0],[11.84,7.33,.13,.41,-77,.52,0],[11.81,7.5,.21,.39,-78,.52,0],[15.26,7.16,.37,.13,-73,.52,0],[15.38,7.19,.38,.13,-73,.52,0],[15.45,7.28,.27,.09,-90,.52,0],[3.82,7.2,.39,.12,-90,.52,0],[3.95,7.2,.39,.12,-90,.52,0],[4.09,7.21,.37,.11,-90,.52,0],[4.23,7.21,.37,.12,-90,.52,0],[4.37,7.22,.39,.12,-90,.52,0],[4.5,7.22,.39,.12,-90,.52,0],[4.63,7.23,.37,.12,-90,.52,0],[4.76,7.23,.37,.12,-90,.52,0],[4.89,7.23,.37,.12,-90,.52,0],[5.03,7.24,.39,.12,-90,.52,0],[5.32,7.24,.37,.12,-90,.52,0],[5.45,7.24,.37,.12,-90,.52,0],[5.59,7.25,.39,.12,-90,.52,0],[5.72,7.25,.39,.12,-90,.52,0],[5.85,7.25,.39,.12,-90,.52,0],[5.98,7.25,.39,.12,-90,.52,0],[6.13,7.27,.39,.12,-90,.52,0],[6.26,7.27,.39,.12,-90,.52,0],[6.39,7.27,.39,.12,-90,.52,0],[6.53,7.27,.39,.12,-90,.52,0],[8.54,7.34,.37,.19,-90,.52,0],[8.72,7.35,.39,.12,-90,.52,0],[8.85,7.35,.39,.12,-90,.52,0],[8.98,7.36,.37,.12,-90,.52,0],[9.12,7.36,.37,.12,-90,.52,0],[9.25,7.37,.39,.12,-90,.52,0],[9.38,7.37,.39,.12,-90,.52,0],[9.51,7.37,.39,.12,-90,.52,0],[9.78,7.37,.39,.12,-90,.52,0],[9.91,7.38,.37,.12,-90,.52,0],[10.04,7.38,.39,.12,-90,.52,0],[10.17,7.38,.39,.12,-90,.52,0],[10.31,7.39,.39,.12,-87,.52,0],[10.49,7.39,.37,.21,-90,.52,0],[7.29,7.42,.19,.42,-86,.52,0],[7.28,7.52,.12,.38,-87,.52,0],[7.28,7.66,.11,.37,-90,.52,0],[7.29,7.8,.12,.39,-90,.52,0],[7.27,7.93,.12,.39,-90,.52,0],[7.28,8.06,.12,.41,-86,.52,0],[7.27,8.19,.12,.39,-90,.52,0],[7.27,8.32,.12,.39,-90,.52,0],[7.25,8.46,.12,.39,-90,.52,0],[7.26,8.6,.14,.41,-86,.52,0],[7.25,8.74,.12,.39,-90,.52,0],[7.25,8.94,.26,.39,-90,.52,0],[7.8,7.4,.12,.39,-90,.52,0],[7.8,7.53,.12,.39,-90,.52,0],[7.8,7.66,.12,.39,-90,.52,0],[7.79,7.81,.11,.37,-90,.52,0],[7.78,7.95,.12,.39,-90,.52,0],[7.78,8.08,.12,.39,-90,.52,0],[7.78,8.21,.12,.39,-90,.52,0],[7.78,8.34,.12,.39,-90,.52,0],[7.78,8.47,.12,.39,-90,.52,0],[7.76,8.61,.12,.39,-90,.52,0],[7.76,8.74,.12,.39,-90,.52,0],[7.76,8.88,.11,.39,-90,.52,0],[7.76,9.02,.12,.39,-90,.52,0],[13.86,7.56,.38,.14,-73,.52,0],[13.99,7.6,.38,.14,-73,.52,0],[14.13,7.64,.38,.13,-73,.52,0],[14.25,7.68,.37,.13,-73,.52,0],[14.38,7.72,.38,.13,-73,.52,0],[14.51,7.76,.38,.13,-73,.52,0],[14.64,7.8,.38,.13,-72,.52,0],[14.76,7.84,.38,.13,-73,.52,0],[14.89,7.88,.38,.13,-73,.52,0],[15.02,7.92,.38,.13,-72,.52,0],[15.15,7.96,.37,.13,-72,.52,0],[15.28,8,.38,.13,-73,.52,0],[5.31,8.06,.39,.11,-90,.52,0],[5.45,8.07,.37,.12,-90,.52,0],[5.59,8.07,.37,.12,-90,.52,0],[5.72,8.08,.39,.12,-90,.52,0],[5.85,8.08,.39,.12,-90,.52,0],[5.98,8.08,.39,.12,-90,.52,0],[6.11,8.08,.39,.12,-90,.52,0],[6.25,8.09,.37,.12,-90,.52,0],[6.38,8.09,.39,.12,-90,.52,0],[6.52,8.09,.39,.11,-90,.52,0],[13.7,8.07,.37,.14,-73,.52,0],[13.83,8.11,.39,.14,-73,.52,0],[13.96,8.16,.38,.13,-73,.52,0],[14.09,8.19,.38,.13,-73,.52,0],[14.22,8.23,.38,.13,-73,.52,0],[14.35,8.27,.38,.13,-73,.52,0],[14.47,8.31,.38,.13,-73,.52,0],[14.6,8.35,.38,.13,-73,.52,0],[14.73,8.39,.38,.13,-73,.52,0],[14.86,8.43,.38,.13,-73,.52,0],[14.99,8.47,.38,.13,-73,.52,0],[15.12,8.51,.38,.13,-73,.52,0],[2.45,8.16,.12,.39,-90,.52,0],[2.45,8.31,.12,.39,-90,.52,0],[2.44,8.44,.12,.39,-90,.52,0],[2.44,8.57,.12,.39,-90,.52,0],[2.44,8.7,.12,.39,-90,.52,0],[2.44,8.84,.12,.39,-90,.52,0],[2.43,8.97,.12,.37,-90,.52,0],[2.43,9.1,.12,.37,-90,.52,0],[2.43,9.24,.13,.38,-87,.52,0],[2.42,9.38,.13,.39,-87,.52,0],[2.42,9.51,.12,.39,-90,.52,0],[2.41,9.64,.12,.37,-90,.52,0],[2.41,9.78,.12,.37,-90,.52,0],[2.4,9.91,.12,.39,-90,.52,0],[3,8.18,.12,.39,-90,.52,0],[2.99,8.31,.12,.37,-90,.52,0],[2.99,8.45,.11,.37,-90,.52,0],[2.98,8.58,.11,.39,-90,.52,0],[2.98,8.72,.12,.39,-90,.52,0],[2.98,8.85,.12,.39,-90,.52,0],[2.97,8.98,.12,.37,-90,.52,0],[2.97,9.12,.12,.37,-90,.52,0],[2.97,9.25,.12,.37,-90,.52,0],[2.97,9.38,.12,.37,-90,.52,0],[2.97,9.51,.12,.37,-90,.52,0],[2.96,9.64,.12,.39,-90,.52,0],[2.96,9.79,.12,.37,-90,.52,0],[2.96,9.92,.12,.37,-90,.52,0],[11.48,8.38,.07,.23,-90,.95,1],[5.32,8.58,.37,.12,-90,.52,0],[5.44,8.59,.39,.09,-90,.52,0],[5.55,8.59,.39,.12,-90,.52,0],[5.69,8.59,.39,.12,-90,.52,0],[5.82,8.61,.39,.12,-90,.52,0],[5.95,8.61,.39,.12,-90,.52,0],[6.09,8.61,.39,.13,-87,.52,0],[6.23,8.62,.39,.12,-90,.52,0],[6.36,8.62,.39,.13,-87,.52,0],[6.57,8.62,.39,.27,-90,.52,0],[15.36,8.58,.38,.13,-73,.52,0],[15.44,8.64,.35,.11,-90,.52,0],[.18,8.78,.21,1.17,-88,3.1,0],[13.59,8.89,.37,.14,-73,.52,0],[13.72,8.93,.38,.14,-73,.52,0],[13.85,8.97,.38,.13,-73,.52,0],[13.98,9.01,.37,.13,-72,.52,0],[14.11,9.04,.38,.13,-73,.52,0],[14.23,9.09,.37,.13,-73,.52,0],[14.36,9.13,.37,.13,-72,.52,0],[14.49,9.16,.37,.13,-72,.52,0],[14.62,9.2,.37,.13,-73,.52,0],[14.75,9.24,.38,.13,-73,.52,0],[14.88,9.28,.37,.13,-72,.52,0],[1.37,9.33,1.02,.21,-88,3.1,0],[1.7,9.39,.99,.15,-89,3.1,2],[.17,9.11,.18,1.16,-88,3.1,2],[7.04,9.2,.13,.39,-43,.52,0],[6.95,9.3,.13,.39,-45,.52,0],[3.73,9.37,.4,.14,-90,.52,0],[3.87,9.36,.39,.12,-90,.52,0],[4,9.36,.39,.12,-90,.52,0],[4.14,9.37,.37,.12,-90,.52,0],[4.28,9.38,.39,.11,-90,.52,0],[4.41,9.38,.39,.11,-90,.52,0],[4.55,9.38,.39,.12,-90,.52,0],[4.68,9.38,.39,.12,-90,.52,0],[4.81,9.39,.37,.12,-90,.52,0],[4.94,9.4,.39,.12,-90,.52,0],[5.08,9.4,.39,.12,-90,.52,0],[5.21,9.4,.39,.13,-87,.52,0],[5.35,9.41,.37,.11,-90,.52,0],[5.49,9.41,.37,.12,-90,.52,0],[15.12,9.36,.38,.13,-73,.52,0],[15.25,9.4,.37,.13,-73,.52,0],[15.38,9.44,.38,.13,-73,.52,0],[15.45,9.51,.29,.09,-90,.52,0],[5.75,9.42,.37,.12,-90,.52,0],[5.88,9.42,.37,.12,-90,.52,0],[6.02,9.43,.39,.12,-90,.52,0],[6.15,9.43,.39,.12,-90,.52,0],[6.28,9.43,.39,.12,-90,.52,0],[6.41,9.43,.39,.12,-90,.52,0],[6.62,9.45,.39,.27,-90,.52,0],[7.65,9.37,.13,.39,-43,.52,0],[7.55,9.45,.13,.39,-45,.52,0],[7.45,9.55,.13,.39,-43,.52,0],[7.36,9.64,.13,.39,-45,.52,0],[7.25,9.73,.13,.4,-43,.52,0],[7.16,9.82,.13,.4,-45,.52,0],[13.58,9.45,.38,.14,-73,.52,0],[13.71,9.48,.38,.13,-73,.52,0],[13.83,9.52,.38,.13,-73,.52,0],[13.96,9.56,.38,.13,-73,.52,0],[14.09,9.6,.38,.13,-73,.52,0],[14.22,9.64,.38,.13,-73,.52,0],[14.34,9.68,.38,.13,-73,.52,0],[14.47,9.72,.38,.13,-73,.52,0],[14.6,9.76,.38,.13,-73,.52,0],[14.73,9.8,.38,.13,-73,.52,0],[-.48,9.74,.16,.07,-90,3.1,2],[3.71,9.9,.37,.12,-90,.52,0],[3.85,9.9,.37,.11,-90,.52,0],[3.99,9.91,.39,.12,-90,.52,0],[4.11,9.91,.39,.13,-87,.52,0],[4.25,9.92,.37,.12,-90,.52,0],[4.38,9.92,.37,.12,-90,.52,0],[4.51,9.92,.37,.12,-90,.52,0],[4.65,9.92,.39,.12,-90,.52,0],[4.78,9.92,.39,.12,-90,.52,0],[4.91,9.93,.37,.12,-90,.52,0],[5.04,9.93,.37,.12,-90,.52,0],[5.18,9.94,.39,.11,-90,.52,0],[5.32,9.94,.39,.12,-90,.52,0],[5.45,9.94,.39,.12,-90,.52,0],[14.97,9.88,.38,.13,-73,.52,0],[15.1,9.92,.38,.13,-73,.52,0],[15.23,9.96,.38,.13,-73,.52,0],[15.36,9.99,.38,.13,-73,.52,0],[15.44,10.04,.35,.11,-90,.52,0],[5.72,9.94,.39,.12,-90,.52,0],[5.85,9.94,.39,.12,-90,.52,0],[5.98,9.96,.39,.12,-90,.52,0],[6.11,9.96,.39,.12,-90,.52,0],[6.25,9.96,.39,.11,-90,.52,0],[6.39,9.96,.39,.12,-90,.52,0],[6.53,9.97,.37,.12,-90,.52,0],[6.66,9.97,.37,.12,-90,.52,0],[6.79,9.97,.39,.12,-90,.52,0],[.37,10.24,.32,.52,-90,3.1,0],[.36,10.56,.31,.82,-90,3.1,0],[.23,11.08,.75,.29,-90,3.1,0],[13.47,10.28,.38,.13,-73,.52,0],[13.59,10.32,.37,.13,-73,.52,0],[13.72,10.36,.37,.13,-73,.52,0],[13.85,10.39,.38,.13,-73,.52,0],[13.98,10.43,.37,.13,-73,.52,0],[14.11,10.48,.38,.13,-73,.52,0],[14.24,10.51,.38,.13,-73,.52,0],[14.36,10.55,.37,.13,-73,.52,0],[14.49,10.59,.38,.13,-73,.52,0],[.88,10.57,.31,.1,-90,3.1,2],[14.74,10.67,.38,.13,-73,.52,0],[14.87,10.71,.38,.13,-73,.52,0],[15,10.75,.38,.13,-73,.52,0],[15.12,10.79,.38,.13,-73,.52,0],[15.25,10.83,.38,.13,-73,.52,0],[15.38,10.87,.38,.13,-73,.52,0],[15.45,10.95,.29,.09,-90,.52,0],[13.34,10.79,.38,.13,-73,.52,0],[13.47,10.83,.39,.13,-73,.52,0],[13.59,10.87,.39,.13,-73,.52,0],[13.72,10.91,.38,.13,-73,.52,0],[13.85,10.95,.38,.13,-73,.52,0],[13.98,10.99,.38,.13,-73,.52,0],[14.11,11.03,.38,.13,-73,.52,0],[14.23,11.07,.38,.13,-73,.52,0],[14.36,11.11,.38,.13,-74,.52,0],[14.61,11.19,.38,.13,-73,.52,0],[14.74,11.22,.38,.13,-73,.52,0],[14.87,11.27,.37,.13,-73,.52,0],[15,11.3,.36,.13,-72,.52,0],[15.13,11.31,.32,.13,-72,.52,0],[15.27,11.34,.28,.13,-72,.52,0],[15.4,11.35,.24,.13,-72,.52,0],[2.64,11.36,.26,.11,-90,.52,0],[2.76,11.36,.26,.11,-90,.52,0],[2.87,11.36,.26,.11,-90,.52,0],[3.01,11.37,.24,.11,-90,.52,0],[3.12,11.37,.24,.11,-90,.52,0],[3.24,11.37,.24,.09,-90,.52,0],[3.37,11.37,.24,.11,-90,.52,0],[3.48,11.37,.24,.11,-90,.52,0],[3.6,11.38,.23,.11,-85,.52,0],[3.73,11.38,.22,.11,-90,.52,0],[3.85,11.38,.22,.11,-90,.52,0],[3.97,11.38,.22,.09,-90,.52,0],[4.09,11.38,.22,.11,-90,.52,0],[4.21,11.38,.21,.11,-90,.52,0],[4.33,11.38,.21,.09,-90,.52,0],[4.46,11.38,.21,.12,-90,.52,0],[1.86,11.38,.2,.21,-90,3.1,2],[4.72,11.39,.19,.11,-90,.52,0],[4.84,11.39,.19,.11,-90,.52,0],[4.97,11.39,.19,.11,-90,.52,0],[5.08,11.4,.17,.11,-90,.52,0],[5.2,11.4,.17,.11,-90,.52,0],[5.31,11.4,.17,.11,-90,.52,0],[5.45,11.4,.17,.11,-90,.52,0],[5.56,11.4,.17,.11,-90,.52,0],[5.69,11.41,.16,.09,-90,.52,0],[5.81,11.41,.16,.11,-90,.52,0],[5.92,11.41,.16,.11,-90,.52,0],[6.06,11.41,.16,.11,-90,.52,0],[6.17,11.41,.16,.11,-90,.52,0],[6.29,11.42,.14,.11,-90,.52,0],[6.4,11.42,.14,.11,-90,.52,0],[1.3,11.43,.12,.21,-90,3.1,2],[7.62,11.43,.1,.3,-90,.52,0],[7.18,11.44,.08,.33,-90,.52,0],[11.35,1.13,1.36,.49,27,.95,1],[12.94,1.97,1.6,.49,28,.95,1],[11.1,1.7,1.31,.46,28,.95,1],[12.59,2.49,1.45,.46,29,.95,1]],p:[[.95,1,10.12,2.14,10.04,2.14,10.02,2.22,9.84,2.17,9.99,2.29,9.94,2.54,10.06,2.42],[3.1,2,.13,8.11,.13,8.21,.47,8.18,.79,8.23,.79,8.01,.49,8.01,.44,7.95,.21,8.01,.21,8.09],[.52,2,9.97,8.09,9.96,8.85,10.16,8.87,10.17,9.03,10.62,9.05,10.58,8.95,10.68,8.92,10.72,8.16,10.6,8.16,10.57,8.08],[3.1,2,-.25,8.46,-.25,8.52,.8,8.56,.77,8.37,.36,8.32,-.14,8.36,-.19,8.46],[.95,1,11.59,8.49,11.38,8.49,11.38,8.57,11.26,8.61,11.26,9.28,11.49,9.28,11.49,8.97,11.69,8.95,11.67,8.69,11.51,8.67],[3.1,2,1.12,8.84,.94,8.84,.92,10.14,1.02,10.14,.98,9.86,1.13,9.76],[3.1,2,.69,9.38,.49,9.36,.47,9.3,.18,9.33,.23,9.51,.11,9.59,.03,9.51,.09,9.46,.09,9.33,-.4,9.35,-.4,9.5,-.29,9.5,-.25,9.64,-.04,9.68,-.05,9.74,-.4,9.78,-.4,9.88,-.02,9.99,.65,9.94,.64,9.79,.51,9.74,.51,9.55,.56,9.48,.69,9.48],[3.1,2,.89,11,.87,11.48,1.03,11.48,1.05,11.33,.95,11.23,.97,11.03],[3.1,2,1.61,11.24,1.58,11.48,1.69,11.48,1.68,11.28]],t:[11.34,10.8,10.45,9.55,10.49,3.82,5.09,2.47,8.47,8.9,2.6,2.29,8.56,1.43,-.42,1.5,7.95,-.4,2.14,.16,7.76,4.14,9.88,9.73,4.43,4.27,-.29,.11,6.89,4.7,3.97,3.06,.29,4.1,11.74,10.77,2.5,.14,2.42,3.56,.42,3.81,11.56,7.53,-.07,7.42,.56,1.76,7.95,-.01,6.3,2.01,.59,2.4,10.62,10.4,5.7,.09,5.19,4.63,1.05,2.98,6.74,-.22,4.46,-.22,-.24,5.62,3.08,3.19,11.1,9.41,2.02,2.24,4.14,1.12,8.69,11.29,10.37,4.15,6.79,-.01,4.22,3.84,7.7,-.34,10.44,4.78,11.82,9.81,8.65,9.07,3.33,1.63,8.59,.84,6.58,3.18,4.55,8.79,3.66,.8,6.46,.19,.39,2.65,4.09,2.72,6.1,4.07,8.13,.79,1.88,2.8,4.6,3.85,12.22,8.06,4.1,7.75,2.32,1.18,1.12,4.81,5.26,-.05,6.2,2.9,1.02,5.31,9.38,8.56,3.99,1.28,8.39,3.94,.92,6.36,.74,1.43,7.04,.65,2.14,4.63,3.23,4.15,3.28,3.76,5.04,.29,3.59,2.22,.04,2.44,6.76,.34,-.02,5.87,1.38,.11,3.69,.37,-.19,.87,4.68,2.22,-.3,4.05,11.1,4.61,.23,4.63,6.08,1.69,4.25,4.61,7.48,4.04,15.05,2.86,11.62,10.96,7.58,3.06,6.25,-.09,3.54,8.21,7.81,2.06,1.55,.65,9.99,10.58,.49,5.14,5.69,.49,5.59,3.41,9.78,8.32,6.03,2.55,9.61,10.29,3.06,2.19,2.55,4.6,6.53,4.42,3.87,-.24,6.36,3.36,8.11,4.68,.29,2.25,1.3,.79,7.14,4.14,7.95,3.48,15.37,1.43,1.78,2.02,3.72,5.62,6.21,.69,10.5,4.55,7.05,1.25,9.81,9.3,.19,6.08,7.15,3.59,2.73,9.86,8.34,1.51,8.28,.21,.42,1.23,-.43,.42,3.76,3.23,.14,2.78,7.2,1.84,.47,1.45,2.39,2.29,.67,5.41,-.27,.61,9.18,-.04,15.14,1.63,-.19,1.22,11.23,10.12,4.1,-.2,6.11,2.32,3.26,1.1,9,8.16,4.48,.46,1.3,-.4,8.24,4.07,10.19,4.7,-.3,1.68,4.12,9.64,5.47,4.73,10.22,10.68,3.56,2.73]},{n:"mount",path:[[15.7,8.41],[14.26,5.69],[13.19,3.54],[12.28,2.27],[11.29,2.96],[8.82,4.23],[6.18,5.55],[3.38,7.04],[.65,8.51],[.28,8.41],[1.4,7.85],[3.38,6.86],[5.03,5.95],[4.79,5.36],[3.95,3.79],[3.57,3],[3.64,3.43]],base:[2.55,4.45],block:[[2,4],[3,4],[0,5],[3,5],[4,5],[2,6],[3,6],[1,7],[13,9],[13,10]],b:[[15.45,2.51,.13,.34,-27,.52,0],[15.34,2.57,.13,.36,-27,.52,0],[15.21,2.63,.14,.36,-27,.52,0],[15.09,2.7,.13,.36,-28,.52,0],[14.97,2.76,.13,.36,-28,.52,0],[14.86,2.82,.12,.36,-27,.52,0],[14.74,2.88,.13,.36,-27,.52,0],[14.62,2.94,.13,.36,-27,.52,0],[14.51,3,.13,.36,-27,.52,0],[14.39,3.06,.13,.36,-27,.52,0],[14.27,3.13,.13,.36,-27,.52,0],[14.15,3.19,.13,.36,-27,.52,0],[3.17,2.95,.13,.25,-27,.52,0],[15.43,3.05,.14,.37,-27,.52,0],[15.32,3.13,.13,.36,-27,.52,0],[15.2,3.18,.13,.36,-27,.52,0],[15.08,3.24,.13,.36,-27,.52,0],[14.96,3.31,.13,.36,-27,.52,0],[14.85,3.37,.13,.36,-27,.52,0],[14.73,3.43,.13,.36,-27,.52,0],[14.61,3.49,.13,.36,-27,.52,0],[14.49,3.55,.13,.36,-28,.52,0],[14.38,3.61,.13,.36,-28,.52,0],[3.34,3.29,.13,.25,-21,.52,0],[15.47,4,.13,.28,-27,.52,0],[15.37,4.09,.12,.36,-27,.52,0],[15.25,4.15,.12,.36,-27,.52,0],[15.13,4.21,.13,.36,-27,.52,0],[15.01,4.28,.12,.36,-27,.52,0],[14.9,4.33,.13,.36,-28,.52,0],[14.78,4.39,.13,.36,-27,.52,0],[15.46,4.58,.13,.31,-28,.52,0],[15.35,4.66,.13,.36,-28,.52,0],[15.24,4.72,.12,.35,-27,.52,0],[15.12,4.78,.13,.36,-27,.52,0],[15,4.84,.13,.36,-27,.52,0],[8.69,5.36,.3,.27,-29,.52,0],[8.4,5.48,.25,.36,-27,.52,0],[8.9,5.7,.37,.36,-27,.52,0],[8.6,5.87,.27,.35,-29,.52,0],[15.44,5.47,.22,.11,-90,.52,0],[15.4,5.59,.13,.35,-28,.52,0],[8.06,5.66,.3,.37,-27,.52,0],[7.81,5.8,.28,.36,-27,.52,0],[8.28,6.06,.31,.43,-27,.52,0],[8.01,6.21,.3,.43,-29,.52,0],[7.47,5.98,.31,.36,-27,.52,0],[7.16,6.14,.39,.36,-27,.52,0],[7.67,6.35,.28,.36,-29,.52,0],[7.36,6.51,.4,.36,-27,.52,0],[12,6.35,.16,.12,-27,.95,1],[6.5,6.5,.33,.34,-27,.52,0],[6.19,6.65,.32,.35,-27,.52,0],[6.69,6.86,.33,.36,-27,.52,0],[5.84,6.84,.33,.35,-27,.52,0],[5.54,6.99,.33,.38,-27,.52,0],[6.39,7.01,.3,.31,-27,.52,0],[6.04,7.21,.34,.31,-29,.52,0],[5.75,7.36,.31,.31,-27,.52,0],[9.33,6.48,.33,.29,-27,.52,0],[9,6.64,.25,.33,-27,.52,0],[9.5,6.82,.47,.32,-13,.52,0],[9.18,6.99,.27,.33,-29,.52,0],[8.65,6.81,.3,.36,-27,.52,0],[8.41,6.95,.26,.33,-27,.52,0],[8.84,7.17,.29,.33,-27,.52,0],[8.59,7.31,.26,.35,-29,.52,0],[8.07,7.12,.28,.33,-27,.52,0],[7.8,7.27,.33,.31,-27,.52,0],[5.22,7.2,.3,.37,-24,.52,0],[4.88,7.35,.25,.34,-27,.52,0],[4.57,7.52,.31,.36,-29,.52,0],[5.06,7.71,.25,.36,-27,.52,0],[4.74,7.89,.25,.38,-27,.52,0],[8.25,7.49,.29,.31,-27,.52,0],[7.97,7.63,.33,.31,-27,.52,0],[5.4,7.56,.27,.41,-27,.52,0],[9.9,7.59,.36,.31,-27,.52,0],[9.55,7.74,.28,.36,-27,.52,0],[10.09,7.93,.35,.32,-27,.52,0],[9.75,8.09,.26,.34,-27,.52,0],[7.1,7.64,.34,.34,-27,.52,0],[6.79,7.79,.31,.36,-27,.52,0],[7.28,8.01,.35,.33,-27,.52,0],[6.98,8.15,.31,.31,-27,.52,0],[4.23,7.67,.23,.42,-27,.52,0],[4.46,8.04,.28,.39,-27,.52,0],[4.16,8.2,.27,.37,-27,.52,0],[3.86,8.35,.28,.37,-27,.52,0],[3.95,7.83,.27,.41,-27,.52,0],[-.07,7.79,.23,.18,-90,.95,1],[9.23,7.92,.29,.34,-27,.52,0],[8.97,8.05,.29,.34,-29,.52,0],[9.42,8.27,.29,.33,-27,.52,0],[9.16,8.4,.29,.34,-29,.52,0],[6.43,7.98,.31,.37,-27,.52,0],[6.15,8.14,.31,.33,-27,.52,0],[6.62,8.35,.3,.31,-27,.52,0],[6.34,8.49,.31,.32,-27,.52,0],[12.49,8.58,1.32,.81,-27,.52,0],[8.63,8.2,.29,.33,-27,.52,0],[8.36,8.35,.32,.33,-28,.52,0],[5.8,8.31,.27,.36,-27,.52,0],[5.99,8.68,.24,.38,-27,.52,0],[2.69,8.5,.21,.32,-27,.52,0],[2.88,8.84,.25,.41,-27,.52,0],[5.47,8.48,.25,.35,-27,.52,0],[5.15,8.65,.25,.35,-27,.52,0],[5.66,8.84,.26,.38,-27,.52,0],[4.85,8.81,.27,.33,-27,.52,0],[5.35,9,.31,.38,-27,.52,0],[5.05,9.17,.28,.38,-27,.52,0],[8.85,8.63,.3,.42,-30,.52,0],[8.54,8.72,.31,.31,-27,.52,0],[10.47,8.66,.39,.39,-27,.52,0],[2.36,8.7,.26,.34,-27,.52,0],[2.12,8.83,.27,.33,-27,.52,0],[2.52,9.01,.26,.34,-27,.52,0],[2.28,9.14,.27,.33,-27,.52,0],[7.66,8.73,.33,.32,-27,.52,0],[7.36,8.87,.31,.34,-27,.52,0],[10.14,8.84,.28,.34,-27,.52,0],[10.62,9.05,.36,.33,-27,.52,0],[10.32,9.18,.28,.33,-27,.52,0],[13.04,9.68,1.41,1.5,-28,1.2,2],[4.55,8.96,.26,.32,-27,.52,0],[4.25,9.09,.27,.39,-27,.52,0],[1.78,9,.26,.34,-27,.52,0],[1.54,9.13,.27,.33,-27,.52,0],[1.93,9.31,.26,.33,-27,.52,0],[1.69,9.43,.27,.33,-27,.52,0],[9.8,9.01,.28,.32,-27,.52,0],[9.55,9.15,.28,.32,-27,.52,0],[9.98,9.36,.28,.32,-27,.52,0],[9.73,9.49,.28,.31,-27,.52,0],[7,9.07,.33,.31,-27,.52,0],[6.7,9.21,.31,.34,-27,.52,0],[7.83,9.1,.31,.31,-27,.52,0],[7.55,9.24,.31,.3,-27,.52,0],[1.15,9.21,.28,.55,-27,.52,0],[1.38,9.65,.27,.42,-27,.52,0],[3.93,9.28,.34,.41,-31,.52,0],[4.74,9.35,.27,.41,-27,.52,0],[9.21,9.33,.3,.33,-27,.52,0],[8.92,9.45,.33,.32,-27,.52,0],[9.39,9.67,.27,.33,-28,.52,0],[9.11,9.82,.35,.33,-27,.52,0],[7.18,9.44,.31,.32,-29,.52,0],[6.89,9.58,.31,.29,-27,.52,0],[6.37,9.41,.25,.34,-27,.52,0],[6.55,9.76,.25,.38,-27,.52,0],[4.45,9.51,.27,.44,-20,.52,0],[6.03,9.58,.25,.34,-27,.52,0],[6.22,9.93,.25,.38,-27,.52,0],[4.14,9.64,.3,.4,-27,.52,0],[3.27,9.67,.26,.34,-28,.52,0],[3.03,9.79,.26,.34,-27,.52,0],[3.43,9.97,.26,.33,-27,.52,0],[3.18,10.09,.27,.33,-27,.52,0],[5.71,9.74,.25,.34,-27,.52,0],[5.9,10.1,.25,.38,-27,.52,0],[8.22,9.8,.31,.36,-27,.52,0],[7.92,9.97,.31,.36,-27,.52,0],[11.01,9.83,.22,.3,-27,.52,0],[11.2,10.15,.28,.33,-27,.52,0],[5.42,9.88,.3,.42,-27,.52,0],[.37,9.92,.22,.39,-27,.52,0],[.21,10,.14,.4,-27,.52,0],[.6,10.26,.27,.42,-27,.52,0],[.4,10.36,.17,.41,-27,.52,0],[2.66,9.98,.26,.34,-27,.52,0],[2.42,10.11,.28,.33,-27,.52,0],[2.82,10.29,.26,.33,-27,.52,0],[2.57,10.41,.27,.33,-27,.52,0],[-.04,10.06,.17,.5,-27,.52,0],[-.21,10.14,.17,.5,-27,.52,0],[-.42,10.22,.19,.56,-27,.52,0],[.18,10.5,.15,.44,-27,.52,0],[-.46,10.45,.26,.11,-90,.52,0],[.04,10.57,.14,.44,-27,.52,0],[-.17,10.73,.17,.52,-27,.52,0],[-.32,10.81,.17,.51,-27,.52,0],[-.45,11.05,.27,.12,-90,.52,0],[10.71,9.99,.23,.31,-29,.52,0],[10.89,10.33,.24,.39,-28,.52,0],[5.11,10.02,.28,.4,-28,.52,0],[5.31,10.41,.28,.38,-27,.52,0],[10.4,10.15,.22,.31,-27,.52,0],[10.58,10.49,.24,.37,-27,.52,0],[4.79,10.19,.22,.39,-27,.52,0],[4.5,10.38,.29,.33,-27,.52,0],[5.01,10.57,.28,.38,-27,.52,0],[4.68,10.73,.31,.38,-27,.52,0],[7.57,10.16,.31,.33,-27,.52,0],[7.3,10.31,.31,.33,-27,.52,0],[7.76,10.52,.33,.32,-28,.52,0],[7.47,10.67,.31,.31,-27,.52,0],[8.42,10.19,.31,.31,-27,.52,0],[8.11,10.33,.3,.3,-27,.52,0],[5.61,10.26,.29,.4,-24,.52,0],[10.12,10.29,.23,.32,-28,.52,0],[10.29,10.64,.22,.37,-27,.52,0],[2.07,10.3,.26,.34,-27,.52,0],[1.83,10.42,.27,.33,-27,.52,0],[2.23,10.61,.25,.33,-27,.52,0],[1.99,10.73,.27,.34,-27,.52,0],[9.81,10.44,.23,.31,-28,.52,0],[9.47,10.62,.42,.29,-27,.52,0],[9.99,10.79,.22,.37,-28,.52,0],[9.66,10.95,.32,.38,-27,.52,0],[1.24,10.38,.13,.1,-90,.52,0],[6.94,10.49,.25,.34,-27,.52,0],[7.13,10.84,.25,.39,-27,.52,0],[6.6,10.65,.25,.34,-27,.52,0],[6.79,11.02,.25,.38,-27,.52,0],[3.84,10.77,.26,.33,-27,.52,0],[3.6,10.89,.27,.33,-27,.52,0],[3.99,11.07,.26,.34,-27,.52,0],[3.75,11.2,.27,.33,-27,.52,0],[6.28,10.81,.25,.34,-27,.52,0],[6.47,11.18,.26,.37,-27,.52,0],[11.58,10.9,.29,.37,-27,.52,0],[11.79,11.25,.33,.34,-27,.52,0],[5.98,10.99,.26,.34,-27,.52,0],[6.16,11.34,.25,.38,-27,.52,0],[8.8,10.96,.22,.31,-27,.52,0],[8.97,11.3,.22,.37,-27,.52,0],[11.26,11.04,.22,.4,-27,.52,0],[11.44,11.37,.23,.27,-27,.52,0],[1.02,11.08,.23,.39,-27,.52,0],[.84,11.17,.16,.39,-27,.52,0],[1.18,11.39,.22,.31,-27,.52,0],[.98,11.43,.16,.19,-27,.52,0],[3.23,11.07,.26,.34,-27,.52,0],[2.99,11.2,.27,.33,-27,.52,0],[3.38,11.37,.26,.32,-27,.52,0],[3.12,11.44,.27,.21,-27,.52,0],[8.51,11.1,.23,.32,-28,.52,0],[8.21,11.26,.25,.31,-27,.52,0],[8.66,11.4,.24,.28,-27,.52,0],[8.37,11.44,.09,.24,-90,.52,0],[5.67,11.15,.25,.34,-27,.52,0],[5.39,11.3,.25,.34,-27,.52,0],[5.07,11.38,.21,.34,-90,.52,0],[5.82,11.43,.25,.23,-27,.52,0],[10.96,11.19,.22,.4,-27,.52,0],[11.13,11.43,.12,.29,-90,.52,0],[.6,11.3,.16,.39,-27,.52,0],[.44,11.35,.16,.33,-27,.52,0],[2.63,11.39,.26,.33,-27,.52,0],[2.39,11.42,.14,.26,-90,.52,0],[7.96,11.37,.23,.31,-90,.52,0],[.18,11.43,.16,.2,-27,.52,0],[.01,11.43,.11,.16,-90,.52,0],[7.6,11.45,.07,.25,-90,.52,0],[5.62,2.45,2.52,.49,-26,.95,1],[7.91,2.51,2.32,.63,73,.95,1],[4.72,4.12,2.1,.53,65,.95,1],[6.43,2.25,1.79,.46,-28,.95,1],[5.64,4.84,.75,.43,-29,.95,1],[8.31,.57,2.2,.53,64,.95,1],[9.7,.37,1.94,.53,63,.95,1],[10.62,.18,1.76,.53,61,.95,1],[9.92,1.72,2.15,.46,-26,.95,1],[10.24,2.41,2.22,.49,-25,.95,1],[10.61,4.34,2.24,.46,-25,.95,1],[11.02,5.15,2.31,.73,-25,.95,1],[11.52,6.33,2.03,.63,-23,.95,1],[12.41,4.1,1.41,.53,66,.95,1],[13.3,5.93,1.65,.53,64,.95,1],[14.18,7.77,1.61,.53,63,.95,1],[14.99,9.38,1.22,.53,63,.95,1]],p:[[.95,1,11.77,6.48,11.38,6.72,11.72,6.58],[.52,2,-.4,7.76,-.5,7.76,-.5,8.29,-.5,8.04,-.32,8.03,-.3,7.98],[.52,2,3.52,7.85,3.52,7.99,3.62,8.19,3.76,8.16,3.82,8.09,3.81,7.93,3.64,7.83],[.52,2,3.43,8.01,3.21,8.06,3.29,8.26,3.24,8.39,3.51,8.29],[.52,2,3.38,8.41,3.39,8.59,3.54,8.69,3.72,8.69,3.61,8.34],[.95,1,15.04,10.77,15.01,10.91,15.19,11.21,15.17,11.31,15.29,11.46,15.48,11.46],[.52,2,10.63,11.15,10.55,11.28,10.57,11.44,10.88,11.48,10.72,11.16],[.52,2,10.34,11.23,10.34,11.33,10.24,11.34,10.25,11.48,10.5,11.48,10.4,11.23],[1.35,2,1.68,3.57,2.85,3.03,4.45,5.44,.52,7.58,.04,6.76,2.47,5.6]],t:[14.69,1.53,2.47,-.1,2.6,2.29,11.89,9.64,13.21,2.57,.42,3.81,12.53,-.4,11.56,7.53,14.49,-.01,1.76,3.06,.59,2.4,5.7,.09,14.89,5.83,1.05,2.98,12.17,-.15,3.08,3.19,13.04,.75,12.35,10.62,13.49,-.34,.26,3.33,1.63,5.65,12.98,10.65,3,6.89,.95,1.38,1.88,2.8,12.22,8.06,1.12,4.81,1.02,5.31,12.78,-.19,2.39,2.14,5.04,.29,.04,2.44,5.21,-.19,15.01,.87,5.9,-.3,4.61,.23,13.26,2.02,14.94,.19,14.84,.65,15.4,-.15,1.91,5.17,.28,2.62,6.25,-.09,1.55,.65,13.54,2.22,5.69,.49,12.51,.37,3.06,2.19,3.87,-.24,2.25,1.3,12.25,.47,15.24,.92,12.04,7.53,12.98,7.83,14.49,.42,1.81,2.49,.42,1.23,4.6,5.21,13.12,1.69,3.23,2.44,1.81,4.93,.14,2.78,.47,1.45,.67,5.41,2.12,-.02,15.14,1.63,13.54,1.71,-.19,1.22,4.1,-.2,1.35,2.68,4.48,.46,12.75,10.68,2.73,1.86,12.07,9.28,.84,1.12,14.86,1.91,1.51,4.09,3.24,.42,5.49,.14,13.97,-.19,4.23,1.17,2.07,2.12,14.84,-.19,.56,2.86,13.11,1.08,.67,1.43,-.27,5.45,4.76,.56,14.1,1.22,2.14,4.96,3.16,2.7,3.99,4.45,13.36,.74,1.05,.26,5.52,-.12,1.05,5.06,.82,4.78,13.26,.09,12.83,10.93,13.92,2.06,.89,3.24,14.39,1.08,1.59,4.7,13.17,.49,1.2,4.04,1.51,5.39,3.82,1.63,4.02,.44,13.83,2.44,1.83,1.25,12.15,.26,14.05,1.46,.18,4.35,4.63,.79,12.5,7.71,12.1,9.94,1.81,3.57,10.78,7.55,3.16,.75,.16,1.88,13.55,-.09,4.18,4.68,.61,3.57,14,.87,.16,4.04,1.53,2.95,-.19,2.45,13.78,1.23,.32,2.86,1.17,5.72,2.93,2.02,2.25,2.37,2.93,2.85,4.35,-.05,1.53,5.19,13.59,.9,14.53,.89,3.38,-.42,-.12,2.88,1.99,5.42,1.79,1.81,.29,2.06,12.27,.95,15.09,1.94,3.31,1.81,4.5,1.07,.69,2.7,.49,1.73,14.16,.13,14.33,1.26,14.38,.24]}];Ls.push({n:"genting",path:[[-.45,11.86],[-.35,10.72],[-.1,10.46],[.77,10.72],[2.05,10.97],[3.32,10.41],[4.41,9.55],[5.5,9.19],[3.95,9.08],[3.14,8.77],[2.65,8.14],[2.54,7.23],[2.23,6.23],[1.32,5.05],[.83,4.14],[.65,3.05],[.77,2.23],[1.32,1.68],[2.59,1.5],[4.41,1.28],[6.05,1.12],[6.95,1.32],[8.05,1.86],[9.32,2.32],[10.95,2.39],[12.41,2.32],[12.59,3.05],[12.41,4.05],[12.12,4.75],[10.95,4.5],[9.32,4.17],[7.86,4.17],[6.95,4.77],[6.5,5.59],[6.3,6.46]],base:[9.17,7.23],block:[[3,1],[2,2],[3,2],[5,2],[7,2],[3,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,3],[4,4],[5,4],[11,4],[2,5],[3,6],[5,6],[6,6],[9,6],[10,6],[3,7],[5,7],[6,7],[5,8],[8,8],[9,8],[10,8],[11,8],[8,9],[9,9],[10,9],[11,9],[2,10],[9,10],[8,11]],b:[],p:[[.95,1,1.1,1.81,3.35,.9,3.5,1.23,1.32,2.14],[.95,2,3.54,.28,5.32,.41,5.32,.79,3.54,.68],[.7,2,1.77,2.25,3.61,1.95,3.68,2.25,1.9,2.54],[.7,2,3.86,2.06,5.41,1.81,5.5,2.14,4.52,2.43],[.95,2,3.1,2.54,3.43,2.61,3.57,3.95,3.17,3.88],[.95,2,4.88,3.48,6.12,2.79,6.3,3.08,5.03,3.81],[.6,1,3.72,3.55,4.85,3.45,4.74,4.54,3.79,4.35],[2.5,2,5.14,4.17,5.43,4.06,5.65,4.28,5.57,4.57,5.28,4.61,5.1,4.43],[3,2,4.19,5.99,5.14,5.41,5.39,5.74,4.48,6.39],[3,2,5.14,5.41,6.08,5.7,5.97,6.1,5.35,5.81],[1.1,1,4.23,6.46,5.35,5.92,5.94,6.21,5.86,7.01,5.06,7.37,4.19,7.23],[1.5,2,4.23,8.21,5.94,7.74,6.05,8.1,4.37,8.61],[1.5,2,1.9,4.9,2.23,4.75,3.25,6.28,2.99,6.46],[1.5,2,3.03,6.57,3.32,6.39,3.46,7.52,3.14,7.81],[1.5,2,1.9,9.81,2.74,9.23,2.95,9.55,2.15,10.17],[1.05,1,6.23,1.81,6.92,1.88,7.68,2.97,7.17,3.45,6.52,2.97],[1.05,1,7.86,2.94,11.9,3.15,11.86,3.88,9.57,3.63,8.05,3.55],[.95,1,9.35,5.12,10.14,5.3,10.26,5.88,9.57,5.77],[.8,1,6.99,7.05,7.75,7.15,7.79,7.81,6.95,7.81],[.6,1,6.99,10.61,8.41,10.86,8.34,11.23,6.95,11.01]],t:[14.35,-.41,14.57,1.79,9.61,-.35,-.32,4.55,6.52,10.32,4.5,.15,13.34,8.79,12.28,9.81,14.94,-.17,-.37,.52,15.28,7.9,12.55,8.57,3.99,-.37,.81,6.74,6.54,9.63,10.99,-.03,10.95,.86,4.43,10.9,15.1,10.9,.39,8.48,6.1,9.41,1.41,9.68,1.81,7.68,13.92,10.37,7.74,-.43,13.68,11.41,14.17,1.28,12.54,8.25,10.94,1.5,15.03,1.77,14.32,2.57,13.81,7.1,4.1,.15,-.17,9.39,15.15,4.61,1.32,8.12,14.9,11.35,14.48,3.03,12.68,9.5,12.32,1.77,14.14,10.21,.7,5.75,13.23,9.77,5.75,.08,8.85,.9,.23,9.06,14.48,10.28,1.08,6.17,.97,9.72,14.3,.23,1.65,8.34,.5,.06,15.39,1.39,12.95,.83,14.9,7.77,11.25,.5,1.41,7.15,14.43,11.34,5.05,-.41,15.25,-.28,5.45,.39,2.66,-.35,14.45,9.35,15.28,11.14,5.97,.34,14.94,1.34,1.54,7.79,15.41,6.03,14.34,4.05,.45,10.14,7.19,11.21,15.25,5.12,3.35,11.08,6.28,9.61,14.61,6.26,14.32,1.9,15.3,9.85,15.17,8.25,15.14,2.59,-.05,7.85,13.57,8.35,13.54,7.28,.5,8.14,1.5,7.5,3.59,-.3,14.86,3.72,1.72,.23,.7,6.97,2.3,8.35,-.05,7.03,1.01,8.32,4.85,11.14,8.45,.7,.37,5.61,5.52,10.85,1.3,8.74,14.92,7.39,13.08,2.39,15.35,1.72,1.06,6.59,7.61,-.12,14.95,8.83,7.21,.08,15.32,11.39,11.19,1.12,5.12,10.79,14.46,4.61,-.1,9.75,14.88,6.12,11.52,-.32,5.86,10.86,14.01,9.68,.92,-.15,-.17,7.46,4.65,10.34,-.39,4.01,2.01,9.34,-.08,5.03,14.34,7.9,14.39,2.17,4.12,11.1,4.39,11.26,.45,6.85,10.72,-.19,13.92,10.7,14.12,11.3,14.52,.86,15.01,9.86,11.72,1.79,12.15,10.21,10.77,1.19,10.19,.48,14.43,7.57,7.79,.19,8.3,.37,14.32,9.63,15.19,6.23,14.88,5.52,14.68,9.59,6.39,11.41,13.52,-.21,14.77,8.12,11.59,.7,6.26,.17,11.19,.17,7.54,.39,11.94,1.5,.5,6.28,1.19,6.86,8.1,.94,14.61,5.41,12.97,1.48,15.35,3.99,11.9,1.21,9.9,.43,14.81,9.35,1.7,8.01,15.37,5.41,14.79,.59,3.1,-.15,.7,9.15,14.19,2.86,12.7,.28,5.95,10.06,15.17,10.61,1.95,8.34,13.61,10.95,5.21,10.28,14.92,4.41,6.28,-.1,7.03,-.1,15.37,-.06,10.61,.94,12.26,.72,12.88,1.74,6.59,.12,15.3,.94,10.81,.32,4.1,10.48,14.45,1.23,2.54,-.12,14.15,9.94,4.55,10.08,4.88,-.12,2.01,8.85,.74,6.08,9.97,.77,15.3,2.35,7.61,.66,12.3,10.57,-.28,2.28,.48,9.66,.57,8.77,12.68,9.85,10.45,.39,15.05,1.03,2.43,8.85,.66,.35,.34,.92,14.46,8.19,13.25,.61,12.41,10.17,12.7,1.26,3.92,10.88,2.97,11.32,14.92,.17,1.05,.28,14.75,.95,9.08,-.37,-.3,3.35,.28,-.3,11.5,1.37,14.05,.86,13.35,1.05,8.19,.03,15.39,4.75,11.26,-.41,14.65,7.14,11.95,10.61,14.43,.63,11.85,.12,.83,.57,4.79,10.83,13.52,2.61,11.55,.01,4.99,11.41,1.55,9.15,14.92,2.1,2.08,-.17,14.65,.15,6.06,11.25],x:{hotel:[[7.54,3.63,1.9,.42,28,2.9],[10.34,3.45,2.7,.42,4,2.9]],wheel:[10.74,8.54],coaster:[[8.05,8.68],[8.81,7.95],[9.75,7.59],[9.95,8.41],[9.35,9.41],[8.52,9.68],[7.86,9.41]],cable:[[9.79,5.5],[3.68,11.74]],cable2:[[3.28,7.23],[-.57,8.9]],round:[7.35,7.45]}});var Ke=16,je=12,os=20,Oi=[{h:.62,v:.94,m:320,win:500,wv:30},{h:1,v:1,m:240,win:1e3,wv:35},{h:1.38,v:1.06,m:220,win:2e3,wv:40}],Z2=Ls.map(i=>i.path),ce=[{c:[50,55,95],r:[2.8,3.1,3.5],d:[6,12,23],t:[8,7,6]},{c:[70,70,110],r:[2.5,2.8,3.1],d:[5,11,20],t:[24,22,20],sp:1.05,slow:[.55,.47,.4]},{c:[120,120,190],r:[3.9,4.3,4.8],d:[26,54,108],t:[46,43,40],sp:1.2},{c:[150,140,220],r:[1.75,1.95,2.2],d:[17,35,68],t:[28,26,23],kn:.38},{c:[100,90,140],r:[2.3,2.6,3],d:[0,0,0],t:[90,80,70],up:[.77,.68,.6]},{c:[110,100,160],r:[2.1,2.4,2.7],d:[10,21,43],t:[10,10,10],shop:500},{c:[170,160,240],r:[3.2,3.6,4],d:[19,38,76],t:[20,19,18],ch:[4,5,6],shop:1e3},{c:[240,220,330],r:[4.6,5.2,5.8],d:[85,175,360],t:[60,56,52],shop:2e3},{c:[340,300,450],r:[5,5.6,6.4],d:[66,137,282],t:[56,52,48],sp:1.9,shop:3500},{c:[80,80,130],r:[.9,.9,.9],d:[0,0,0],t:[100,100,100],inc:[5,10,18],max:3},{c:[90,80,130],r:[2.6,3,3.4],d:[20,44,92],t:[34,31,28],st:[22,28,36]},{c:[150,140,220],r:[2.2,2.6,3],d:[34,72,150],t:[60,56,50],pu:[1.1,1.4,1.8],shop:1500},{c:[230,220,330],r:[4.2,4.7,5.3],d:[15,31,64],t:[74,70,66],sp:1.15,shop:3e3},{c:[300,280,420],r:[2.8,3.2,3.7],d:[55,125,290],t:[74,68,62],st:[46,54,62],shop:2e3},{c:[220,210,320],r:[2.2,2.2,2.2],d:[150,330,740],t:[100,92,84],len:[9,12,16],crate:1}],za=ce.map((i,t)=>t).sort((i,t)=>(ce[i].crate?1e6:ce[i].shop||0)-(ce[t].crate?1e6:ce[t].shop||0)||i-t),Bi=[{hp:30,v:.95,m:6,l:1,a:0,z:1},{hp:17,v:1.85,m:5,l:1,a:0,z:.74},{hp:62,v:.8,m:11,l:1,a:4,z:1.1},{hp:80,v:.85,m:12,l:2,a:0,z:1.15},{hp:950,v:.5,m:140,l:6,a:3,z:2.2},{hp:1500,v:.5,m:400,l:10,a:4,z:2.5},{hp:1700,v:.52,m:500,l:10,a:4,z:2.5},{hp:2050,v:.44,m:900,l:20,a:6,z:3.1}],$h=i=>{i.r=i.r+1831565813|0;let t=Math.imul(i.r^i.r>>>15,1|i.r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function J2(i){let t=Z2[i],e=[],n=0;for(let r=0;r<t.length-1;r++){let a=t[r+1][0]-t[r][0],o=t[r+1][1]-t[r][1],l=Math.sqrt(a*a+o*o);e.push({x:t[r][0],y:t[r][1],dx:a/l,dy:o/l,l,s:n}),n+=l}let s=new Set(Ls[i].block.map(r=>r[0]+","+r[1]));for(let r=0;r<je;r++)for(let a=0;a<Ke;a++)for(let o of e){let l=Math.max(0,Math.min(o.l,(a-o.x)*o.dx+(r-o.y)*o.dy)),c=o.x+o.dx*l-a,h=o.y+o.dy*l-r;if(c*c+h*h<.36){s.add(a+","+r);break}}return{seg:e,L:n,set:s,end:Ls[i].base}}var vi=(i,t)=>{for(let e of i.seg)if(t<=e.s+e.l||e===i.seg[i.seg.length-1]){let n=t-e.s;return[e.x+e.dx*n,e.y+e.dy*n,e.dx,e.dy]}};function Zh(i,t,e=1){let n=J2(t);return{r:i|0,map:t,df:e,P:n,tick:0,pl:new Map,z:[],t:[],p:[],q:[],fz:[],tp:[],lives:20,wave:0,st:"prep",tm:25*os,id:1,ev:[],kills:0,occ:new Map,sq:0}}var Nr=(i,t,e)=>t>=0&&e>=0&&t<Ke&&e<je&&!i.P.set.has(t+","+e)&&!i.occ.has(t+","+e)&&!(Math.abs(t-i.P.end[0])<1&&Math.abs(e-i.P.end[1])<1),Md=i=>{let t=0;for(let e of i.pl.values())e.off||t++;return Math.max(1,t)};function sc(i,t,e){let n=i.pl.get(t);if(e[0]==="j"){n?(n.off=0,n.n=e[1]):i.pl.set(t,{id:t,n:e[1],m:Oi[i.df].m+i.wave*70,off:0,bt:0,k:0,jw:i.wave,ix:i.pl.size%4}),i.ev.push(["j",e[1]]);return}if(n){if(e[0]==="l"){n.off=1,i.ev.push(["l",n.n]);return}if(!(i.st==="over"||i.st==="win")){if(e[0]==="b"){let s=e[1],r=e[2],a=e[3];if(!ce[s]||!Number.isInteger(r)||!Number.isInteger(a)||!Nr(i,r,a)||n.m<ce[s].c[0]||ce[s].max&&i.t.filter(l=>l.k===s&&l.o===t).length>=ce[s].max)return;n.m-=ce[s].c[0];let o={id:i.id++,k:s,x:r,y:a,lv:0,cd:6,o:t,sp:ce[s].c[0],tx:r,ty:a};i.t.push(o),i.occ.set(r+","+a,o),i.ev.push(["b",o])}else if(e[0]==="u"){let s=i.t.find(r=>r.id===e[1]);if(!s||s.o!==t||s.lv>1||n.m<ce[s.k].c[s.lv+1])return;s.lv++,n.m-=ce[s.k].c[s.lv],s.sp+=ce[s.k].c[s.lv],i.ev.push(["u",s])}else if(e[0]==="s"){let s=i.t.findIndex(a=>a.id===e[1]);if(s<0||i.t[s].o!==t)return;let r=i.t[s];n.m+=Math.floor(r.sp*.7),i.t.splice(s,1),i.occ.delete(r.x+","+r.y),i.ev.push(["s",r])}else if(e[0]==="n"){if(i.st==="prep"&&i.tm>10){let s=Math.floor(i.tm/os*1.5);for(let r of i.pl.values())r.off||(r.m+=s);i.tm=1}}else if(e[0]==="h"){let s=i.z.find(o=>o.id===e[1]);if(!s||i.tick<n.bt)return;n.bt=i.tick+5;let[r,a]=vi(i.P,s.d);i.p.push({k:5,x:r+($h(i)-.5)*3,y:a+4,z:s.id,tx:r,ty:a,a:0,n:7,d:5+i.wave*1.6,o:t})}}}}function K2(i){let t=++i.wave,e=t<21?t:20+(t-20)*.3,n=[],s=(r,a,o,l)=>{for(let c=0;c<a;c++)n.push([Math.round(l+c*o),r])};s(0,5+Math.floor(e*1.6),Math.max(9,26-t),0),t>1&&s(1,Math.floor(t%3===2?6+e*2:2+e),t%3===2?7:16,60),t>3&&s(2,Math.floor(e*.8),26,90),t>5&&s(3,Math.floor((e-3)*.6),34,120),t%5===0&&s(4,t>29?1:t>9?2:1,110,70),t===30&&s(5,1,1,150),t===35&&s(6,1,1,150),t===40&&s(7,1,1,150),n.sort((r,a)=>r[0]-a[0]||r[1]-a[1]),i.q=n,i.wt=0,i.st="wave",i.ev.push(["w",t])}var j2=i=>{let t=Math.min(i,19),e=i-t;return 1+.17*t+.035*t*t+e*.92};function Yh(i,t,e=0,n){let s=i.wave-1,r=Md(i),a=(n||Bi[t].hp)*Oi[i.df].h*j2(s)*(1+.52*(r-1));i.z.push({id:i.id++,k:t,d:e,pd:e,hp:a,mx:a,slow:0,sf:1,stun:0,im:0,kb:0,v:Bi[t].v*Oi[i.df].v*(.93+$h(i)*.14),o:($h(i)-.5)*.5,hit:0})}function Q2(i,t,e){t.pw=(t.pw||0)+1;let n=(r,a)=>{let[o,l]=vi(i.P,t.d),c=i.t.filter(h=>h.k!==9&&!(h.off>0)).map(h=>{let u=h.x-o,f=h.y-l;return[u*u+f*f,h]}).filter(h=>h[0]<30).sort((h,u)=>h[0]-u[0]||h[1].id-u[1].id).slice(0,r);for(let[,h]of c)h.off=a,i.ev.push(["cl",h])},s=(r,a)=>{for(let o=0;o<a;o++)e.push([r,Math.max(0,t.d-.5-o*.45)]);i.ev.push(["ca",t])};t.k===5&&t.pw%110===0&&n(2,80),t.k===6&&t.pw%100===0&&s(t.pw%200?1:0,3),t.k===7&&(t.pw%120===0&&n(3,80),t.pw%120===60&&s(2,2),!t.mad&&t.hp<t.mx/2&&(t.mad=1,t.v*=1.35,i.ev.push(["md",t])))}function Yn(i,t,e,n,s=1){if(t.hp<=0)return;let r=Bi[t.k].a;if(s&&r&&(e=Math.max(e*.35,e-r)),t.hp-=e,t.hit=3,t.hp<=0){i.kills++;let a=Md(i),o=Bi[t.k].m*(.5+.5/a);for(let c of i.pl.values())c.off||(c.m+=o);let l=i.pl.get(n);l&&l.k++,i.ev.push(["k",t])}}function bd(i){if(i.tick++,i.st==="over"||i.st==="win")return;if(i.st==="prep")--i.tm<=0&&K2(i);else{for(i.wt++;i.q.length&&i.q[0][0]<=i.wt;)Yh(i,i.q.shift()[1]);if(!i.q.length&&!i.z.length){if(i.wave>=Oi[i.df].wv){i.st="win",i.ev.push(["win"]);return}i.st="prep",i.tm=(i.wave>19?9:12)*os;for(let s of i.pl.values())s.off||(s.m+=28+i.wave*6);i.ev.push(["c",i.wave])}}let t=[];for(let s of i.z){if(s.pd=s.d,s.k>4&&Q2(i,s,t),s.hit&&s.hit--,s.ice>0&&s.ice--,s.stun>0){s.stun--;continue}let r=s.v/os;s.slow>0&&(s.slow--,r*=s.k>3?(1+s.sf)/2:s.sf),s.d+=r,s.d>=i.P.L-.15&&(s.hp=-1,s.out=1,i.lives-=Bi[s.k].l,i.ev.push(["x",s]),i.lives<=0&&(i.lives=0,i.st="over",i.ev.push(["over"])))}for(let[s,r]of t)Yh(i,s,r);let e=[];for(let s of i.z)if(s.hp>0){let r=vi(i.P,s.d);s.x=r[0],s.y=r[1],e.push(s)}let n=i.t.filter(s=>s.k===4);for(let s of i.t){if(s.an&&s.an--,s.off>0){s.off--;continue}let r=ce[s.k],a=s.lv,o=r.r[a];if(s.k===9){if(i.st==="wave"&&--s.cd<=0){s.cd=r.t[a];let f=i.pl.get(s.o);f&&!f.off&&(f.m+=r.inc[a],i.ev.push(["m",s]))}continue}if(s.cd>0){let f=1;if(s.k!==4)for(let d of n){let p=ce[4].r[d.lv]+.3,v=d.x-s.x,m=d.y-s.y;v*v+m*m<=p*p&&(f=Math.min(f,ce[4].up[d.lv]))}s.bo=f<1,s.cd-=1/f;continue}let l=null;if(s.k===3||s.k===4||s.k===5||s.k===11||s.k===13){let f=e.filter(d=>{let p=d.x-s.x,v=d.y-s.y;return p*p+v*v<=o*o&&d.hp>0});if(!f.length)continue;if(s.k===3)for(let d of f)Yn(i,d,r.d[a],s.o,0),d.k<4?d.d=Math.max(0,d.d-r.kn):d.d-=.04;else if(s.k===5)for(let d of f)Yn(i,d,r.d[a],s.o,0);else if(s.k===11)for(let d of f)Yn(i,d,r.d[a],s.o,0),i.tick>=d.kb&&(d.kb=i.tick+60,d.d=Math.max(0,d.d-(d.k>3?.15:r.pu[a])));else if(s.k===13)for(let d of f)Yn(i,d,r.d[a],s.o,0),d.k<4&&i.tick>=d.im&&(d.stun=r.st[a],d.ice=r.st[a],d.im=i.tick+r.st[a]+34),d.slow=Math.max(d.slow,70),d.sf=.5;else for(let d of f)d.k<4&&(d.stun=Math.max(d.stun,10+a*5));s.cd=r.t[a],s.an=12,i.ev.push(["f",s]);continue}if(s.k===6||s.k===7){for(let p of e){if(p.hp<=0)continue;let v=p.x-s.x,m=p.y-s.y;v*v+m*m<=o*o&&(!l||(s.k===7?p.hp>l.hp:p.d>l.d))&&(l=p)}if(!l)continue;let f=[[l.x,l.y]],d=new Set([l.id]);if(s.cd=r.t[a],s.an=8,s.tx=l.x,s.ty=l.y,Yn(i,l,r.d[a],s.o,0),s.k===6)for(let p=1,v=l;p<r.ch[a];p++){let m=null,g=3.2;for(let _ of e){if(_.hp<=0||d.has(_.id))continue;let T=_.x-v.x,w=_.y-v.y,P=T*T+w*w;P<g&&(g=P,m=_)}if(!m)break;d.add(m.id),f.push([m.x,m.y]),Yn(i,m,r.d[a],s.o,0),v=m}else for(let p of e){let v=p.x-l.x,m=p.y-l.y;p!==l&&p.hp>0&&v*v+m*m<1.3&&(Yn(i,p,r.d[a]*.25,s.o,0),p.k<4&&(p.stun=Math.max(p.stun,12)))}i.ev.push(["f",s]),i.ev.push(["z",s,f]);continue}if(s.k===14){if(s.rd===void 0){let f=1e9;for(let d=.5;d<i.P.L;d+=.25){let p=vi(i.P,d),v=p[0]-s.x,m=p[1]-s.y,g=v*v+m*m;g<f&&(f=g,s.rd=d)}f>o*o&&(s.rd=-1)}if(s.rd<0||!e.some(f=>f.hp>0&&f.d<s.rd+.5&&f.d>s.rd-r.len[a]+1))continue;s.cd=r.t[a],s.an=12,i.tp.push({d:s.rd+.6,pd:s.rd+.6,e:Math.max(0,s.rd-r.len[a]),o:s.o,l:a,dm:r.d[a],h:[]}),i.ev.push(["f",s]);continue}if(s.k===10){for(let f of e){if(f.hp<=0)continue;let d=f.x-s.x,p=f.y-s.y,v=m=>(i.tick>=m.im&&m.k<4?100:0)+m.v;d*d+p*p<=o*o&&(!l||v(f)>v(l))&&(l=f)}if(!l)continue;s.cd=r.t[a],s.an=8,s.tx=l.x,s.ty=l.y,l.k<4&&i.tick>=l.im&&(l.stun=Math.max(l.stun,r.st[a]),l.im=i.tick+r.st[a]+20),Yn(i,l,r.d[a],s.o,0),i.ev.push(["f",s]);continue}for(let f of e){if(f.hp<=0)continue;let d=f.x-s.x,p=f.y-s.y;d*d+p*p<=o*o&&(!l||(s.k===1?(f.slow>0?0:1e3)+f.d>(l.slow>0?0:1e3)+l.d:f.d>l.d))&&(l=f)}if(!l)continue;let c=l.x-s.x,h=l.y-s.y,u=Math.sqrt(c*c+h*h);s.cd=r.t[a],s.an=8,s.tx=l.x,s.ty=l.y,i.p.push({k:s.k,x:s.x,y:s.y,z:l.id,tx:l.x,ty:l.y,a:0,n:Math.max(2,Math.round(u*(s.k===0?1.3:s.k===1?2.6:5))),d:r.d[a],o:s.o,l:a}),i.ev.push(["f",s])}for(let s of i.p){s.a++;let r=i.z.find(a=>a.id===s.z&&a.hp>0);if(r&&r.x!==void 0&&(s.tx=r.x,s.ty=r.y),s.a>=s.n){s.done=1;let a=ce[s.k];if(s.k===12)i.fz.push({x:s.tx,y:s.ty,t:48,d:s.d,o:s.o}),i.ev.push(["h",s]);else if(a&&a.sp){for(let o of e){let l=o.x-s.tx,c=o.y-s.ty;l*l+c*c<=a.sp*a.sp&&(Yn(i,o,s.d,s.o,s.k===1),s.k===1&&(o.slow=44,o.sf=a.slow[s.l]))}i.ev.push(["h",s])}else r&&Yn(i,r,s.d,s.o,s.k===0),i.ev.push(["h",s])}}i.p=i.p.filter(s=>!s.done);for(let s of i.fz)if(--s.t%8===0){for(let r of e){let a=r.x-s.x,o=r.y-s.y;a*a+o*o<=1.33&&Yn(i,r,s.d,s.o,0)}i.ev.push(["b2",s])}i.fz=i.fz.filter(s=>s.t>0);for(let s of i.tp){s.pd=s.d,s.d-=.22;for(let r of e)r.hp>0&&r.d<s.d+.5&&r.d>s.d-.5&&!s.h.includes(r.id)&&(s.h.push(r.id),Yn(i,r,s.dm,s.o,0),i.ev.push(["tp",r.x,r.y]))}i.tp=i.tp.filter(s=>s.d>s.e);for(let s of i.z)if(s.hp<=0&&!s.out&&s.k===3)for(let r=0;r<2;r++)Yh(i,1,Math.max(0,s.d-r*.5));i.z=i.z.filter(s=>s.hp>0)}function Ed(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=Sd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Sd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new fn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var t3=new Float64Array(1),hv=new Int32Array(t3.buffer);var Jh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var e3=Ce;function y(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=1,h=1){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new e3().compose(new O(e,n,s),new dn().setFromEuler(new Bn(r,a,o)),new O(l,c,h)));let u=i.attributes.position.count,f=new Float32Array(u*3),d=new xe(t);for(let p=0;p<u;p++)d.toArray(f,p*3);return i.setAttribute("color",new fn(f,3)),i.deleteAttribute("uv"),i}var ne=i=>Ed(i);var xn=(i={})=>new Mn({vertexColors:!0,...i}),Ha=(i={})=>new Mn({vertexColors:!0,flatShading:!0,...i});var ut=(i,t,e)=>new kn(i,t,e),ot=(i,t,e,n=8)=>new Ss(i,t,e,n),Tt=(i,t=10,e=8)=>new Ni(i,t,e),ii=(i,t=1)=>new br(i,t),We=(i,t,e=8)=>new vr(i,t,e),In=(i,t,e=6.283)=>new Qi(i,t,6,14,e),ue=i=>(i-(Ke-1)/2)*2,fe=i=>(i-(je-1)/2)*2;function ac(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _r(n);return s.colorSpace=ln,s}var Fr="#8fb56a",Kh="#6f9450",ls=(i,t=1)=>[y(Tt(.27*t,10,8),Fr,0,i,0,0,0,0,1,1.08,.95),y(Tt(.085*t,7,6),"#fffbe0",.11*t,i+.05*t,.22*t),y(Tt(.07*t,7,6),"#fffbe0",-.11*t,i+.03*t,.22*t),y(Tt(.034*t,5,4),"#b3202c",.12*t,i+.04*t,.295*t),y(Tt(.03*t,5,4),"#b3202c",-.1*t,i+.02*t,.28*t),y(ut(.2*t,.07*t,.06*t),"#3a1f24",.02*t,i-.13*t,.22*t,0,0,.2),y(ut(.045*t,.05*t,.05*t),"#f2edd8",.06*t,i-.11*t,.25*t),y(Tt(.06*t,5,4),Kh,.27*t,i,0),y(Tt(.06*t,5,4),Kh,-.27*t,i,0)];var Td=()=>[ne([y(ot(.22,.26,.58,9),"#e8eef6",0,.86,0),y(ut(.08,.4,.03),"#c5283d",0,.9,.235,-.05),y(ot(.27,.27,.07,9),"#2a3348",0,.58,0),...ls(1.38),y(Tt(.285,9,6),"#2b211c",0,1.47,-.05,0,0,0,1,.7,1),y(ut(.34,.26,.1),"#6b4226",-.34,.5,.22),y(ut(.12,.06,.05),"#3a2415",-.34,.66,.22)]),ne([y(ot(.2,.24,.56,9),"#14b07a",0,.86,0),y(ot(.246,.246,.06,9),"#f5f27a",0,.84,0),...ls(1.36),y(new Ni(.33,12,7,0,6.283,0,1.75),"#14b07a",0,1.42,-.03),y(ut(.4,.05,.2),"#0c7a54",0,1.53,.27),y(ut(.56,.56,.46),"#14b07a",0,1,-.42),y(ut(.58,.1,.48),"#0c7a54",0,1.24,-.42),y(ut(.3,.2,.02),"#fff",0,1,-.66)]),ne([y(Tt(.42,11,8),Fr,0,1.02,0,0,0,0,1.18,.72,.8),y(ot(.3,.24,.5,9),"#1f1f2b",0,.82,0),y(ut(.1,.34,.3),"#1f1f2b",.22,1.1,.02),y(ut(.1,.34,.3),"#1f1f2b",-.22,1.1,.02),y(Tt(.2,8,6),Fr,.48,1.1,0),y(Tt(.2,8,6),Fr,-.48,1.1,0),y(ot(.27,.27,.12,9),"#d42a48",0,.56,0),...ls(1.5,.92),y(ot(.262,.262,.07,12),"#d42a48",0,1.6,0)]),ne([y(We(.42,.95,10),"#c04be0",0,.72,0),y(ot(.22,.26,.4,9),"#ff7ab0",0,1.04,0),...ls(1.42),y(Tt(.3,10,7),"#8a4b8f",0,1.52,-.04,0,0,0,1,.8,1),...[0,1,2,3,4,5].map(i=>y(ot(.075,.075,.2,7),i%2?"#ffd23f":"#5fe0ff",Math.cos(i*1.05)*.24,1.68+i%3*.03,Math.sin(i*1.05)*.2-.04,0,i,1.57)),y(ut(.34,.28,.12),"#ffd23f",.44,.66,.16),y(In(.13,.02),"#8a5a34",.44,.86,.16)]),ne([y(Tt(.47,13,10),Fr,0,.9,.04,0,0,0,1,.98,.95),y(new Ni(.485,13,8,0,6.283,.75,1.1),"#f4f1e6",0,.92,.04,0,0,0,1,1,.96),y(ot(.43,.4,.42,12),"#3a5fb0",0,.5,0),y(ot(.44,.44,.05,12),"#ffd23f",0,.66,0),...ls(1.52,1.12),y(Tt(.3,9,6),"#4a4038",0,1.56,-.1,0,0,0,1.02,.55,.95),y(ut(.3,.06,.06),"#2b211c",.02,1.47,.3),y(In(.25,.035),"#ffd23f",0,1.27,.1,1.25),y(ot(.11,.11,.03,12),"#ffd23f",0,1.1,.5,1.57),y(ut(.62,.8,.03),"#fffdf2",.52,1.1,.5,-.25,.35,.08),y(ut(.44,.14,.03),"#d42a48",.53,1.32,.52,-.25,.35,.08),...[0,1,2].map(i=>y(ut(.42,.04,.03),"#8a93a0",.53,1.14-i*.1,.55+i*.02,-.25,.35,.08)),y(In(.12,.02),"#c6d0d8",-.44,.66,.28)]),ne([y(ot(.34,.38,.66,11),"#f4f1e6",0,.86,0),y(ot(.39,.37,.24,11),"#1f2a44",0,.48,0),y(ot(.395,.395,.07,11),"#ffd23f",0,.6,0),y(ut(.14,.44,.03),"#1f2a44",0,.92,.35,-.05),y(ut(.2,.07,.24),"#ffd23f",.34,1.16,0),y(ut(.2,.07,.24),"#ffd23f",-.34,1.16,0),y(ut(.14,.1,.03),"#ffd23f",-.2,1,.35),...ls(1.46,1.1),y(ot(.37,.29,.16,14),"#1f2a44",0,1.74,-.01),y(ot(.39,.39,.04,14),"#1f2a44",0,1.83,-.01),y(ot(.3,.3,.06,14),"#ffd23f",0,1.66,0),y(ut(.36,.035,.2),"#111",0,1.64,.3,.25),y(Tt(.06,6,5),"#ffd23f",0,1.76,.33),y(ut(.56,.74,.06),"#fffdf2",.56,1.12,.42,-.25,.35,.08),y(ut(.56,.16,.07),"#d42a48",.57,1.4,.45,-.25,.35,.08),...[0,1,2,3].map(i=>y(ut(.4,.04,.07),"#8a93a0",.57,1.24-i*.1,.45+i*.022,-.25,.35,.08)),y(In(.17,.05,4.6),"#ffd23f",-.5,.74,.3,0,.5,.6),y(ut(.26,.1,.1),"#ffd23f",-.36,.62,.3,0,.5,.3),y(ot(.06,.06,.12,8),"#d42a48",-.5,.74,.36,1.57)]),ne([y(ot(.43,.33,.86,16),"#d9a36c",0,.72,0),y(ot(.44,.43,.1,16),"#fff3e2",0,1.17,0),y(ot(.345,.33,.1,16),"#8a5a34",0,.32,0),...Array.from({length:22},(i,t)=>y(Tt(.065,6,5),"#2b1710",Math.cos(t*2.4)*(.34+t%4*.022),.36+t%5*.07,Math.sin(t*2.4)*(.34+t%4*.022))),y(ut(.34,.26,.03),"#ff7ab0",0,.84,.41,-.06),y(Tt(.07,6,5),"#fff",-.06,.86,.43),y(Tt(.07,6,5),"#fff",.06,.86,.43),y(We(.09,.12,4),"#fff",0,.79,.43,3.14),...ls(1.46,1.1),y(Tt(.33,11,8),"#6b2f6e",0,1.55,-.07,0,0,0,1,.85,1),y(Tt(.17,8,6),"#6b2f6e",.27,1.3,-.14),y(Tt(.17,8,6),"#6b2f6e",-.27,1.3,-.14),y(ot(.2,.18,.12,12,1),"#ffd23f",0,1.86,0),...[0,1,2,3,4,5].map(i=>y(We(.05,.17,4),"#ffd23f",Math.cos(i*1.047)*.18,1.98,Math.sin(i*1.047)*.18)),...[0,1,2].map(i=>y(Tt(.045,6,5),"#ff5f8a",Math.cos(i*1.05+.5)*.2,1.86,Math.sin(i*1.05+.5)*.2)),y(ot(.055,.055,1.5,8),"#ff7ab0",.5,1.15,.24,.15,0,-.1),...[0,1,2,3].map(i=>y(ot(.058,.058,.1,8),"#fff",.44+i*.035,.72+i*.3,.19+i*.045,.15,0,-.1)),y(Tt(.14,8,7),"#2b1710",.575,1.95,.36)]),ne([y(Tt(.44,13,10),"#23232f",0,.94,0,0,0,0,1.08,.95,.85),y(ot(.36,.34,.4,12),"#23232f",0,.54,0),y(ut(.3,.52,.05),"#fff",0,1,.35,-.1),y(ut(.11,.46,.05),"#d4122a",0,.98,.39,-.1),y(We(.08,.1,4),"#d4122a",0,1.24,.36),...[1,-1].flatMap(i=>[y(ut(.14,.5,.06),"#39394a",i*.2,1,.34,-.1,0,i*.25),y(Tt(.2,9,7),"#23232f",i*.45,1.14,0),y(Tt(.065,6,5),"#ffd23f",i*.49,1.31,0)]),y(In(.27,.045),"#ffd23f",0,1.2,.12,1.15),y(ot(.14,.14,.05,14),"#ffd23f",0,.96,.45,1.45),...ls(1.52,1.18),y(ut(.46,.11,.06),"#0d0d12",0,1.6,.3),y(Tt(.32,10,7),"#1a1418",0,1.66,-.08,0,0,0,1,.6,1),y(ot(.29,.26,.16,14),"#ffd23f",0,1.88,-.01),...[0,1,2,3,4,5,6].map(i=>y(We(.07,.24,4),"#ffd23f",Math.cos(i*.898)*.25,2.05,Math.sin(i*.898)*.25)),...[0,1,2,3,4,5,6].map(i=>y(Tt(.045,6,5),i%2?"#e8413c":"#2b7de0",Math.cos(i*.898+.45)*.285,1.89,Math.sin(i*.898+.45)*.285)),y(We(.5,1,12),"#a3142a",0,.68,-.32,.18,0,0,1.1,1,.5),y(ut(.44,.32,.16),"#6b4226",-.52,.5,.3),y(ut(.46,.06,.17),"#ffd23f",-.52,.58,.3),y(ut(.2,.14,.05),"#57b348",-.52,.72,.3,0,0,.2)])],Ad=()=>ne([y(In(.62,.12,4.9),"#ffd23f",0,.62,.62,0,0,.7),y(ot(.25,.25,.16,16),"#d4122a",0,.62,.66,1.57),y(ut(.3,.07,.06),"#fff",0,.62,.76),y(ut(1.5,.13,.1),"#ffd23f",0,.22,.68),...[-.55,-.25,.05,.35,.6].map(i=>y(ut(.14,.14,.11),"#1b2028",i,.22,.685))]),Rd=()=>ne([y(ut(.15,.46,.17),"#33405c",0,-.22,0),y(ut(.17,.12,.28),"#2a1f1a",0,-.46,.05)]),Cd=()=>ne([y(ot(.065,.06,.5,6),Fr,0,-.25,0),y(Tt(.085,6,5),Kh,0,-.53,0),y(ot(.085,.08,.18,6),"#c9c2ae",0,-.06,0)]),lc=["#ff7420","#2b7de0","#36b37e","#c04be0"],rc,Ur=(i,t="#d39a66")=>[y(Tt(.23,10,8),t,0,i,0),y(Tt(.032,5,4),"#111",.085,i+.03,.205),y(Tt(.032,5,4),"#111",-.085,i+.03,.205),y(Tt(.03,5,4),"#b9805a",0,i-.02,.23)],jh=(i="#2b7de0")=>[y(ot(.15,.15,.06,12),i,0,0,.14),y(ut(.27,.06,.34),i,0,0,0),y(ot(.14,.14,.06,12),i,0,0,-.17),y(ut(.04,.07,.2),"#fff",.06,.05,.1,0,.5),y(ut(.04,.07,.2),"#fff",-.06,.05,.1,0,-.5)];function cc(i,t=0,e=0){rc=rc||{m:xn(),f:Ha()};let n=new ze,s=new ze,r=(h,u)=>{let f=new Ie(h,u?rc.f:rc.m);return f.castShadow=f.receiveShadow=!0,f},a=lc[e],o=t>1,l="#ffd23f",c=[y(ot(.84,.9,.14,20),"#cfd3d6",0,.07,0),y(ot(.86,.86,.06,20),a,0,.13,0),y(ot(.74,.74,.05,20),"#e9e4d8",0,.155,0)];for(let h=0;h<=t;h++)c.push(y(Tt(.1,7,5),o?l:"#fff",-.14*t+h*.28,.2,.82));if(n.add(r(ne(c)),s),s.position.y=.18,n.turn=s,i===0){s.add(r(ne([y(We(.44,1.1,12),"#e0457b",0,.52,0),y(ot(.2,.27,.42,10),"#e0457b",0,.95,0),...[0,1,2,3,4,5,6].map(u=>y(Tt(.05,5,4),u%2?"#fff":l,Math.cos(u*.9)*(.38-u*.02),.2+u*.11,Math.sin(u*.9)*(.38-u*.02))),...Ur(1.34),y(Tt(.285,11,8),o?l:"#7a3fa0",0,1.38,-.06,0,0,0,1,1.05,.95),y(We(.3,.34,11),o?l:"#7a3fa0",0,1.12,-.02),y(ot(.07,.07,.4,6),"#d39a66",-.3,.9,.12,.5,0,-.6),y(ut(.56,.3,.4),"#a06b3e",-.5,.17,-.2,0,.4),...[0,1,2].map(u=>y(ut(.12,.05,.34),["#2b7de0","#ff7420","#36c275"][u],-.5+(u-1)*.13,.36,-.2,.5,.4))])));let h=new ze;if(h.position.set(.27,1.06,0),h.add(r(ne([y(ot(.065,.065,.5,6),"#d39a66",0,.24,0),...jh(o?l:"#2b7de0").map(u=>(u.applyMatrix4(new Ce().makeRotationX(.4).setPosition(0,.58,.02)),u))]))),t){let u=r(ne(jh("#ff7420")));u.position.set(0,.74,-.02),u.rotation.x=.4,h.add(u)}s.add(h),n.swing=h}else if(i===1){s.add(r(ne([y(ut(1.05,.5,.66),"#e8413c",0,.38,0),y(ut(1.12,.07,.74),"#f4f1e6",0,.66,0),y(ot(.17,.17,.07,10),"#1b2028",.56,.17,0,0,0,1.57),y(ot(.17,.17,.07,10),"#1b2028",-.56,.17,0,0,0,1.57),...[0,1,2].map(u=>y(ot(.085,.065,.2,9),"#c9823f",-.36+u*.2,.79,-.2)),...[0,1,2].map(u=>y(ot(.088,.088,.05,9),"#fff3dc",-.36+u*.2,.91,-.2)),y(ot(.03,.03,1.5,5),"#c6d0d8",0,1.2,-.3),y(We(.86,.36,8),o?l:a,0,1.95,-.3),...[0,1,2,3].map(u=>y(We(.868,.362,8,1),"#fff",0,1.949,-.3,0,0,0,.001,1,.001))])));let h=new ze;h.position.set(.1,1,.12),h.add(r(ne([y(ot(.27,.33,.5,12),"#dfe6ea",0,0,0),y(ot(.1,.27,.12,12),"#c6d0d8",0,.3,0),y(Tt(.06,6,5),"#1b2028",0,.39,0),y(ot(.05,.085,.62,8),"#dfe6ea",0,.12,.42,1.15),y(In(.2,.035,3.14),"#1b2028",0,.02,-.3,0,1.57,1.57)]))),t&&h.scale.setScalar(1+t*.15),s.add(h),n.drum=h}else if(i===2){s.add(r(ne([...[-1,1].flatMap(f=>[y(ut(.14,.14,1.4),"#8a5a34",f*.42,.12,0),y(ut(.12,1,.14),"#a06b3e",f*.42,.55,.1,-.2),y(ut(.12,.9,.12),"#7a4f2c",f*.42,.5,-.25,.5)]),y(ot(.08,.08,1,7),o?l:a,0,1,0,0,0,1.57),...[.5,-.5].flatMap(f=>[.56,-.56].map(d=>y(ot(.18,.18,.1,10),"#5d3820",d,.18,f,0,0,1.57)))])));let h=new ze;h.position.y=1,h.add(r(ne([y(ut(.12,.12,1.5),"#c08a50",0,0,-.45),y(ot(.28,.16,.16,9),"#8a5a34",0,.08,-1.15),y(ut(.34,.34,.3),"#6b4a30",0,-.02,.36)])));let u=r(oc(),1);u.scale.setScalar(.62+t*.08),u.position.set(0,.3,-1.15),h.add(u),s.add(h),n.arm=h,n.ammo=u}else if(i===3){s.add(r(ne([y(ot(.4,.46,.3,10),"#39424e",0,.15,0),y(ot(.43,.43,.05,12),"#c6d0d8",0,.31,0),y(ut(.17,.34,.18),"#24384f",.11,.5,0),y(ut(.17,.34,.18),"#24384f",-.11,.5,0),y(ot(.22,.27,.5,10),"#fff",0,.9,0),y(ut(.3,.36,.03),o?l:a,0,.84,.25),...Ur(1.34,"#a9683c"),y(ot(.19,.22,.17,12),"#1f1f2b",0,1.56,0),y(ut(.2,.05,.05),"#1b1210",0,1.28,.22),y(ot(.06,.06,.66,6),"#a9683c",.26,1.36,0,0,0,-.35),y(ot(.06,.06,.66,6),"#a9683c",-.26,1.36,0,0,0,.35)])));let h=new ze;h.position.y=1.86;let u=[y(ot(.62,.56,.05,22),o?"#ffd98a":"#f2d9a2",0,0,0)];for(let f=0;f<9;f++)u.push(y(ot(.07,.07,.02,7),"#c98a4a",Math.cos(f*2.4)*(.12+f*.05),.03,Math.sin(f*2.4)*(.12+f*.05)));h.add(r(ne(u))),h.scale.setScalar(1+t*.12),s.add(h),n.roti=h}else if(i===4){s.add(r(ne([y(ut(.66,.16,1.5),"#39424e",0,.3,0),y(ut(.64,.56,.46),o?l:a,0,.64,.5),y(ut(.56,.24,.04),"#bfe9ff",0,.76,.74),y(ut(.05,.26,.34),"#bfe9ff",.33,.76,.5),y(ut(.05,.26,.34),"#bfe9ff",-.33,.76,.5),y(Tt(.06,6,5),"#fff6cc",.22,.48,.74),y(Tt(.06,6,5),"#fff6cc",-.22,.48,.74),y(ut(.72,.3,.05),"#8a5a34",0,.52,-.74),y(ut(.05,.3,.94),"#8a5a34",.35,.52,-.26),y(ut(.05,.3,.94),"#8a5a34",-.35,.52,-.26),...[[.3,-.5],[-.3,-.5],[.3,.5],[-.3,.5]].map(([u,f])=>y(ot(.18,.18,.12,11),"#1b2028",u,.2,f,0,0,1.57)),...[0,1,2,3,4,5].map(u=>y(ut(.28,.12,.36),u%2?"#e6e2d4":"#fffdf2",u%2?.16:-.16,.5+Math.floor(u/2)*.13,-.44+u%3*.2,0,u*.2)),...[0,1,2].map(u=>y(ut(.3,.03,.04),"#8a93a0",-.16,.58+u*.13,-.24))])));let h=r(ne([y(We(.24+t*.06,.46,12,1),o?"#ff7420":"#e8413c",0,0,.24,-1.57),y(ot(.06,.06,.14,7),"#fff",0,0,0,1.57),y(ot(.03,.03,.2,5),"#39424e",0,-.14,0)]));h.position.set(0,1.1,.5),s.add(h),n.horn=h}else if(i===5){s.add(r(ne([y(ut(1.15,.26,.44),o?l:"#39424e",.05,.62,.3),y(ut(1.05,.06,.34),"#ff6a1f",.05,.75,.3),...[[-.42,.14],[.52,.14],[-.42,.46],[.52,.46]].map(([u,f])=>y(ot(.03,.03,.5,5),"#1b2028",u,.26,f)),...[0,1,2,3,4,5,6].flatMap(u=>[y(ot(.012,.012,.66,4),"#e9c98a",-.38+u*.145,.82,.36,1.57),y(ut(.075,.07,.3),u%2?"#8a4a22":"#a85a2a",-.38+u*.145,.83,.26)]),y(ot(.22,.3,.66,10),"#f4f1e6",0,.52,-.3),y(ut(.34,.42,.03),a,0,.56,-.03),...Ur(1.1,"#a9683c").map(u=>u.translate(0,0,-.3)),y(ot(.235,.245,.09,12),"#e8413c",0,1.24,-.3)])));let h=new ze;h.position.set(.32,.86,-.2),h.add(r(ne([y(ot(.05,.05,.42,6),"#a9683c",0,.16,.1,.6),y(ot(.02,.02,.2,4),"#8a5a34",0,.38,.26,.6),y(ot(.2,.2,.03,14),o?"#ff7420":"#e9c98a",0,.58,.38,2.1)]))),s.add(h),n.fan=h}else if(i===6){s.add(r(ne([y(ut(.17,.44,.2),"#3a5fb0",.12,.26,0),y(ut(.17,.44,.2),"#3a5fb0",-.12,.26,0),y(ot(.24,.28,.56,10),"#fff",0,.74,0),y(ut(.3,.03,.03),a,0,.9,.25),...Ur(1.22),y(Tt(.235,9,5),"#dfe3e8",0,1.3,-.07,0,0,0,1,.6,.9),y(In(.07,.015),"#111",.085,1.25,.21),y(In(.07,.015),"#111",-.085,1.25,.21),y(ot(.055,.055,.4,6),"#d39a66",-.3,.78,.08,.4,0,-.5)])));let h=new ze;h.position.set(.3,.98,0);let u=[y(ot(.055,.055,.4,6),"#d39a66",0,.18,0),y(ot(.05,.05,.42,7),o?l:"#ff7ab0",0,.52,.02),y(new Qi(.27,.04,7,18),o?l:"#ff7ab0",0,1,.02)];for(let f=-3;f<4;f++){let d=2*Math.sqrt(.07-(f*.07)**2);u.push(y(ut(.014,d,.014),"#8ff0ff",f*.07,1,.02),y(ut(d,.014,.014),"#8ff0ff",0,1+f*.07,.02))}h.add(r(ne(u))),s.add(h),n.swing=h}else if(i===7){s.add(r(ne([y(ot(.5,.56,.1,10),"#8a5a34",0,.06,0),y(We(.4,.9,10),o?"#e9b82a":"#2a7a72",0,.5,0),y(ot(.2,.26,.3,9),o?"#e9b82a":"#2a7a72",0,.86,0),y(ut(.12,.6,.03),a,0,.6,.27,-.3),...Ur(1.18,"#b87743"),y(Tt(.14,7,6),"#f4f1e6",0,1.02,.15,0,0,0,1,1.3,.6),y(ot(.2,.235,.13,12),"#14263a",0,1.36,0),y(ot(.05,.05,.5,6),"#b87743",.3,1.1,.06,.3,0,-.5),y(ot(.05,.05,.5,6),"#b87743",-.3,1.1,.06,.3,0,.5)])));let h=new ze;h.position.y=2.15,h.add(r(ne([y(ii(.42),"#6f7d9a",0,0,0,0,0,0,1.2,.6,1),y(ii(.32),"#8796b5",.4,.05,.08,0,1,0,1.1,.6,1),y(ii(.32),"#5c6987",-.4,-.02,-.05,0,2,0,1.1,.6,1),y(ii(.26),"#9aa8c4",.05,.22,.05),...[0,1,2,3,4,5,6].map(u=>y(ot(.012,.012,.18,4),"#8fdcff",-.42+u*.14,-.36-u%3*.07,u%2*.16-.08))]),1)),h.scale.setScalar(1+t*.14),s.add(h),n.cloud=h}else if(i===8){s.add(r(ne([y(ut(.9,.2,1.1),"#6b4226",0,.34,-.05),...[-1,1].flatMap(f=>[y(ot(.34,.34,.12,14),"#3a2415",f*.52,.34,.12,0,0,1.57),y(ot(.12,.12,.15,10),l,f*.52,.34,.12,0,0,1.57),y(ut(.12,.5,.5),"#8a5a34",f*.34,.62,.05)])])));let h=new ze;h.position.set(0,.86,.05),h.rotation.x=-.5,h.add(r(ne([y(ot(.42,.5,1.25,16),o?"#ff7420":"#e9b82a",0,0,.3,1.57),y(ot(.5,.5,.14,16),"#b8860f",0,0,.9,1.57),y(Tt(.49,12,9),o?"#ff7420":"#e9b82a",0,0,-.34),y(ot(.44,.44,.1,16),a,0,0,.15,1.57),y(ot(.04,.04,.3,5),"#c98a4a",0,.5,-.4)])));let u=r(oc(),1);u.scale.setScalar(.88+t*.06),u.position.set(0,0,1.02),h.add(u),s.add(h),n.gun=h,n.ammo=u}else if(i===9){s.add(r(ne([y(ut(1.3,.9,.7),"#f4e3c0",0,.45,-.28),y(ut(1.34,.24,.74),"#2f8f83",0,.12,-.28),y(ut(.5,.5,.03),"#5d3820",-.3,.5,.08),y(ut(.44,.34,.03),"#ffe9a8",.34,.56,.08),y(ut(1.44,.08,.86),"#8a4a32",0,.94,-.28),...[0,1,2,3,4,5,6].map(u=>y(ut(.2,.04,.46),u%2?"#fff":o?l:a,-.6+u*.2,.84,.26,.45)),y(ot(.2,.2,.03,14),"#f6f2ea",.36,.34,.56),y(ot(.03,.05,.34,6),"#39424e",.36,.17,.56),y(ot(.1,.08,.18,8),"#e8413c",.08,.09,.6),y(ot(.1,.08,.18,8),"#2b7de0",.66,.09,.58),y(ot(.05,.04,.08,8),"#fff",.36,.4,.56)])));let h=new ze;if(h.position.set(0,1.3,-.2),h.add(r(ne([y(ot(.34,.24,.42,16),o?l:"#fffdf2",0,0,0),y(ot(.345,.335,.06,16),"#2f8f83",0,.1,0),y(ot(.3,.3,.02,16),"#4a2a16",0,.205,0),y(In(.13,.04),o?l:"#fffdf2",.38,0,0),y(ot(.44,.36,.05,18),"#fffdf2",0,-.24,0)]))),t){let u=r(ne([0,1,2].slice(0,t+1).map(f=>y(ot(.15,.15,.05,12),l,-.5+f*.05,-.28+f*.055,.3))));h.add(u)}s.add(h),n.cup=h}else if(i===10){let h=o?l:t?"#8b8f98":"#f08a2c",u=o?"#d99a12":t?"#5f636d":"#c9641a";s.add(r(ne([y(ot(.42,.35,.72,14),"#3f8f5a",0,.36,0),...[0,1,2,3,4,5,6,7].map(d=>y(ut(.05,.6,.05),"#2f7347",Math.cos(d*.785)*.4,.36,Math.sin(d*.785)*.4)),y(ot(.47,.47,.09,14),"#2f7347",0,.74,0),y(ut(.3,.2,.03),a,0,.42,.4),y(Tt(.22,7,5),"#1f2733",.52,.16,-.2,0,0,0,1,.85,1),y(We(.07,.16,5),"#1f2733",.52,.38,-.2)])));let f=new ze;f.position.y=.8,f.add(r(ne([y(Tt(.27,10,8),h,0,.26,-.06,0,0,0,.9,1,1.25),y(Tt(.2,9,7),"#fff3dc",0,.24,.12,0,0,0,.8,.95,.8),y(Tt(.27,11,9),h,0,.64,.18,0,0,0,1.08,.94,.9),y(We(.1,.2,4),h,.17,.9,.16,0,.78,-.2),y(We(.1,.2,4),h,-.17,.9,.16,0,.78,.2),y(We(.055,.12,4),"#ffb3b3",.17,.89,.2,0,.78,-.2),y(We(.055,.12,4),"#ffb3b3",-.17,.89,.2,0,.78,.2),y(Tt(.06,7,6),"#d8ff5a",.11,.68,.39),y(Tt(.06,7,6),"#d8ff5a",-.11,.68,.39),y(ut(.022,.09,.03),"#111",.11,.68,.445),y(ut(.022,.09,.03),"#111",-.11,.68,.445),y(Tt(.1,7,6),"#fff3dc",0,.57,.37,0,0,0,1.2,.7,.7),y(Tt(.03,5,4),"#ff7a8a",0,.61,.45),...[.09,-.09].map(d=>y(Tt(.075,6,5),"#fff3dc",d*1.3,.06,.28)),...[0,1,2].map(d=>y(ut(.3-d*.05,.04,.05),u,0,.5-d*.01,-.1-d*.11,.2)),...[0,1,2].map(d=>y(ut(.03,.03,.14),u,(d-1)*.08,.895,.2,-.3)),...[0,1,2,3,4].map(d=>y(Tt(.07,6,5),d>3?"#fff3dc":h,Math.sin(d*.5)*.18,.16+d*.14,-.4-Math.sin(d*.8)*.12))]))),s.add(f),n.cat=f}else if(i===11){let h=o?l:t?"#ffb21f":"#e8322c",u="#fffdf2",f=o?"#e8322c":"#ffd23f";s.add(r(ne([...[[.42,.3],[-.42,.3],[.42,-.45],[-.42,-.45]].map(([p,v])=>y(ot(.13,.16,.34,10),"#7a5a42",p,.17,v)),y(ot(.24,.24,.3,12),a,.66,.3,-.62),y(ot(.25,.25,.05,12),"#f6ead2",.66,.47,-.62)])));let d=new ze;d.position.y=.34,d.add(r(ne([...[[.17,.24],[-.17,.24],[.17,-.5],[-.17,-.5]].flatMap(([p,v])=>[y(ot(.1,.1,.34,7),h,p,.18,v),y(ot(.14,.15,.1,8),u,p,.08,v),y(ut(.15,.07,.24),"#1f1f2b",p,.03,v+.04)]),y(Tt(.33,10,8),h,0,.54,-.3,0,0,0,1,.82,1.5),...[0,1,2,3].map(p=>y(In(.3,.045,3.14),p%2?u:f,0,.54,-.02-p*.18)),y(Tt(.1,7,5),u,0,.68,-.8),y(Tt(.43,12,9),h,0,.9,.3,0,0,0,1.05,.9,.85),y(ut(.6,.1,.34),f,0,.66,.56,.15),y(ut(.5,.13,.06),"#3a1414",0,.74,.66),...[-2,-1,0,1,2].map(p=>y(ut(.07,.08,.04),u,p*.1,.77,.7)),...[1,-1].flatMap(p=>[y(Tt(.14,9,7),u,p*.2,1.04,.6),y(Tt(.07,7,6),"#111",p*.2,1.05,.72),y(In(.15,.035),f,p*.2,1.04,.62),y(Tt(.11,7,5),u,p*.2,1.22,.55,0,0,0,1.3,.5,.8),y(We(.1,.22,6),f,p*.42,1.08,.22,0,0,-p*1.1)]),y(Tt(.09,7,6),"#36b37e",0,.9,.7),y(We(.1,.34,7),f,0,1.38,.3),y(Tt(.1,7,6),"#ff7ab0",0,1.3,.46),...[0,1,2,3,4,5,6,7,8].map(p=>y(Tt(.1,6,5),u,Math.cos(3.4+p*.36)*.45,.86+Math.sin(p*.39)*.34,.06))]))),s.add(d),n.lion=d}else if(i===12){let h=o?"#ffb21f":"#e0252a";s.add(r(ne([y(ut(.17,.44,.2),"#39424e",.12,.26,0),y(ut(.17,.44,.2),"#39424e",-.12,.26,0),y(ot(.24,.29,.56,10),o?l:"#c5283d",0,.74,0),y(ut(.05,.5,.03),"#ffd23f",0,.76,.27),y(ut(.24,.1,.03),a,-.12,.92,.25),...Ur(1.22),y(We(.42,.24,12),"#e9c98a",0,1.46,0),y(ut(.24,.04,.05),"#f4f1e6",0,1.13,.21),y(ot(.055,.055,.4,6),"#d39a66",-.3,.8,.1,.7,0,-.5),y(ot(.012,.012,.3,4),"#8a5a34",-.4,.74,.34,1.1),y(Tt(.035,5,4),"#ff7420",-.4,.8,.47),y(ot(.035,.035,1.75,6),"#7aa04a",.62,.88,-.3),y(ut(.5,.03,.03),"#7aa04a",.44,1.72,-.3),...Array.from({length:12+t*4},(f,d)=>y(ot(.05,.05,.17,6),d%4===3?"#ffd23f":h,.24+(d%2?.06:-.06),1.62-d*(1.2/(12+t*4)),-.3,0,0,d%2?1:-1)),y(ut(.5,.34,.4),"#a06b3e",-.56,.17,-.24,0,.3),...[0,1,2].map(f=>y(ot(.09,.09,.06,9),h,-.66+f*.12,.37,-.24))])));let u=new ze;u.position.set(.28,.98,0),u.add(r(ne([y(ot(.055,.055,.42,6),"#d39a66",0,.2,0),y(ot(.13,.13,.1,12),h,0,.46,.02,1.57),y(ot(.135,.135,.03,12),"#ffd23f",0,.46,.02,1.57)]))),s.add(u),n.swing=u}else if(i===13){s.add(r(ne([y(ut(1.24,.5,.72),"#5cc3dd",0,.34,0),y(ut(1.3,.07,.8),"#fff",0,.62,0),y(ut(.9,.26,.03),a,0,.36,.375),y(Tt(.06,6,5),"#fff",-.22,.36,.4),y(Tt(.06,6,5),"#fff",.22,.36,.4),y(Tt(.06,6,5),"#fff",0,.36,.4),...[[.5,.24],[-.5,.24],[.5,-.24],[-.5,-.24]].map(([f,d])=>y(ot(.12,.12,.07,10),"#1b2028",f,.1,d,0,0,1.57)),...[["#e8413c",.48],["#36b37e",.34]].flatMap(([f,d])=>[y(ot(.06,.06,.24,8),f,d,.77,-.24),y(We(.05,.1,8),"#fff",d,.94,-.24)])])));let h=new ze;h.position.set(-.08,.68,.04);let u=[y(ot(.44,.24,.24,18),o?l:"#dff6ff",0,.14,0),y(ot(.16,.2,.06,12),o?l:"#dff6ff",0,.02,0),y(ii(.4,2),"#f4fcff",0,.42,0,0,0,0,1,1.05,1),y(ii(.24,1),"#ffffff",0,.78,0),y(Tt(.26,9,7),"#ff5f8a",.1,.6,.12,0,0,0,1,.9,.9),y(Tt(.24,9,7),"#57c95a",-.18,.52,.1,0,0,0,.9,.9,.9),y(Tt(.2,9,7),"#8a4a22",.02,.5,-.2),y(Tt(.1,8,6),"#d4122a",0,1.02,0),y(ot(.012,.012,.16,4),"#4a7a2a",.03,1.16,0,0,0,-.3)];for(let f=0;f<14;f++)u.push(y(Tt(.045,5,4),f%3?"#6b1f2a":"#ffd23f",Math.cos(f*2.4)*.37,.3+f%3*.05,Math.sin(f*2.4)*.37));h.add(r(ne(u))),t&&h.scale.setScalar(1+t*.12),s.add(h),n.ice=h}else if(i===14){s.add(r(ne([...[0,1,2,3,4,5,6].map(u=>y(We(.05,.3,4),"#4f9a45",Math.cos(u*.9)*.68,.13,Math.sin(u*.9)*.68)),y(ut(.5,.16,.03),a,0,.12,.72)])));let h=new ze;h.add(r(Qh())),o&&h.add(r(ne([y(ot(.15,.13,.1,10,1),l,0,1.14,.42),...[0,1,2,3,4].map(u=>y(We(.04,.12,4),l,Math.cos(u*1.257)*.13,1.24,.42+Math.sin(u*1.257)*.13))]))),s.add(h),n.tap=h}return n.scale.setScalar(.92),s.scale.setScalar(1+t*.07),n}function oc(){let i=[y(Tt(.4,10,8),"#8fa32e",0,0,0,0,0,0,1,1.12,1),y(ot(.05,.06,.22,5),"#6b4a22",0,.52,0)];for(let t=0;t<40;t++){let e=1-2*(t+.5)/40,n=Math.sqrt(1-e*e),s=t*2.4,r=new O(Math.cos(s)*n,e,Math.sin(s)*n),a=new dn().setFromUnitVectors(new O(0,1,0),r),o=new Bn().setFromQuaternion(a);i.push(y(We(.075,.18,4),t%3?"#a9bd3a":"#74871f",r.x*.43,r.y*.48,r.z*.43,o.x,o.y,o.z))}return ne(i)}function Qh(){let i="#2a2a33",t="#f2efe6";return ne([y(Tt(.33,11,9),t,0,.6,-.16,0,0,0,1,.95,1.25),y(Tt(.315,11,9),i,0,.6,.2,0,0,0,.98,.95,.9),y(Tt(.27,10,8),i,0,.58,-.46,0,0,0,.95,.9,.7),y(Tt(.23,10,8),i,0,.88,.44,0,0,0,.9,.9,1.1),y(ot(.07,.13,.3,8),i,0,.8,.7,1.9),y(Tt(.075,7,6),"#55505e",0,.73,.85),...[1,-1].flatMap(e=>[y(Tt(.08,7,5),i,e*.15,1.07,.34,0,0,0,.8,1.1,.5),y(Tt(.045,6,5),t,e*.15,1.12,.35,0,0,0,.9,.9,.5),y(Tt(.05,6,5),"#fff",e*.14,.94,.6),y(Tt(.028,5,4),"#111",e*.15,.95,.645)]),...[[.16,.24],[-.16,.24],[.16,-.42],[-.16,-.42]].flatMap(([e,n])=>[y(ot(.09,.08,.36,7),i,e,.2,n),y(ot(.095,.1,.07,7),"#8b8794",e,.05,n+.01)]),y(We(.04,.14,5),i,0,.66,-.68,-2)])}function Id(){let i="#b0793f",t="#8a5a2c",e="#ffd23f",n=new ze,s=ac(128,128,a=>{a.fillStyle="#e8413c",a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.fillStyle="#fff",a.font='400 100px "Bowlby One",Impact,sans-serif',a.textAlign="center",a.fillText("?",64,101)}),r=[y(ut(1.3,1.05,1.1),i,0,.56,0),y(ut(1.4,.16,1.2),t,0,1.12,0),y(ut(1.4,.12,1.2),t,0,.06,0)];for(let a of[-.63,.63])for(let o of[-.53,.53])r.push(y(ut(.15,1.1,.15),t,a,.58,o));for(let a of[.34,.6,.86])r.push(y(ut(1.31,.025,1.11),"#8f602f",0,a,0));r.push(y(ut(.16,1.2,1.24),e,-.34,.6,0),y(ut(.16,1.2,1.24),e,.34,.6,0),y(ut(.26,.2,.08),e,0,1.02,.6)),n.add(new Ie(ne(r),xn()));for(let a of[0,1]){let o=new Ie(new Di(.3,24),new nn({map:s,transparent:!0}));a?(o.position.set(.67,.58,0),o.rotation.y=Math.PI/2):o.position.set(0,.56,.575),n.add(o)}return n}var Pd=()=>[ne(jh()),y(ii(.24),"#c9823f"),oc(),y(Tt(.01,4,3),"#000"),y(Tt(.01,4,3),"#000"),ne([y(Tt(.3,10,8),"#7a5230"),y(Tt(.05,5,4),"#3a2415",.08,.08,.27),y(Tt(.05,5,4),"#3a2415",-.08,.08,.27),y(Tt(.05,5,4),"#3a2415",0,-.05,.29)]),y(Tt(.01,4,3),"#000"),y(Tt(.01,4,3),"#000"),oc(),y(Tt(.01,4,3),"#000"),y(Tt(.01,4,3),"#000"),y(Tt(.01,4,3),"#000"),ne([0,1,2,3,4,5,6,7].map(i=>y(ot(.05,.05,.2,6),i%4===3?"#ffd23f":"#e0252a",i%2?.07:-.07,0,-.32+i*.09,1.57,0,i%2?.7:-.7))),y(Tt(.01,4,3),"#000")],n3=[{bg:"#8fd0ea",hs:"#eaf6ff",hg:"#8f8f7a",hi:1.9,sc:"#fff0d0",si:2.5,d:[-26,26,14]},{bg:"#101a40",hs:"#b9c8ff",hg:"#4a5678",hi:2.2,sc:"#d4e0ff",si:2.1,d:[16,34,14],night:1},{bg:"#f2a272",hs:"#ffe6d8",hg:"#8a7c78",hi:1.8,sc:"#ffd0a0",si:2.6,d:[24,28,16],night:0},{bg:"#b9d2e0",hs:"#f4faff",hg:"#7d9084",hi:2,sc:"#fff3dc",si:2.2,d:[-20,30,18]}],i3=["#f6ead2","#f3dcc0","#e9eef0","#fbe3a8","#dfe9dc","#f4cfc0"],s3=["#b5533a","#a3482f","#8a5a44","#6f6a72","#c0683f"],r3=["#f6dcb4","#cfe2e6","#f3cdc4","#dfe6c8","#f1e6d4","#dcd6ea"],a3=["#e8413c","#2b7de0","#ffd23f","#36b37e","#ff7ab0","#ff7420","#12b5a6"];function wd(i,t,e){return ac(128,128,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=s/e,c=r/t,h=i&&(a*7+o*5+a*o)%3;n.fillStyle=h?"#ffe08a":i?"#4a5578":"#7fb4c8",n.fillRect(o*l+l*.22,a*c+c*.24,l*.56,c*.5)}})}function Ld(i,t){let e=n3[i.map],n=Ls[i.map],s=new ze,r=Jh(i.map*17+5),a=i.P,o=[],l=(...J)=>o.push(y(...J)),c=new tn,h=new xe,u=J=>J[Math.floor(r()*J.length)],f=new Sa().load("/zmap"+i.map+".jpg");f.colorSpace=ln,f.anisotropy=8;let d=new Ie(new Hn(Ke*2,je*2).rotateX(-Math.PI/2),new Mn({map:f}));d.receiveShadow=!0,s.add(d),l(ut(Ke*2+.5,1.1,je*2+.5),"#7a5a42",0,-.58,0),l(ut(Ke*2+.9,.34,je*2+.9),"#4b3a2a",0,-1.2,0);let p=[],v=[],m=(J,lt,pt,St)=>{for(let bt of a.seg){let pe=-bt.dy*pt,Wt=bt.dx*pt,te=[bt.x-bt.dx*0,bt.y-bt.dy*0],mt=[bt.x+bt.dx*(bt.l+0),bt.y+bt.dy*(bt.l+0)],Ot=(qt,$t)=>p.push(ue(qt[0]+pe*$t),lt,fe(qt[1]+Wt*$t));Ot(te,1),Ot(mt,1),Ot(te,-1),Ot(te,-1),Ot(mt,1),Ot(mt,-1),h.set(St);for(let qt=0;qt<6;qt++)h.toArray(v,v.length);for(let qt=0;qt<10;qt++){let $t=qt/10*6.283,I=(qt+1)/10*6.283;p.push(ue(mt[0]),lt,fe(mt[1]),ue(mt[0]+Math.cos(I)*pt),lt,fe(mt[1]+Math.sin(I)*pt),ue(mt[0]+Math.cos($t)*pt),lt,fe(mt[1]+Math.sin($t)*pt));for(let M=0;M<3;M++)h.toArray(v,v.length)}}};m(0,.02,.34,"#e9c46a"),m(0,.03,.3,e.night?"#5d6480":"#6d7280");let g=new qe;g.setAttribute("position",new _e(p,3)),g.setAttribute("color",new _e(v,3)),g.setAttribute("normal",new _e(p.map((J,lt)=>lt%3===1?1:0),3));let _=new Ie(g,xn({side:bn}));_.receiveShadow=!0,s.add(_);let T=new sn(new Ma(new ji([[-.16,-.14],[0,.02],[.16,-.14],[.16,-.02],[0,.16],[-.16,-.02]].map(J=>new yt(...J)))).rotateX(-Math.PI/2),new nn({color:"#ffe9b0",side:bn,transparent:!0,opacity:.8}),Math.floor(a.L/1.1));s.add(T);let w=[],P=[],E=(J,lt)=>Math.round(J)+","+Math.round(lt),x=new Map,A=[],F=[],D=[],G=[],W=(J,lt,pt,St,bt,L,pe,Wt,te)=>{J.push({x:lt,y:pt,w:St,h:bt,d:L,rot:pe,c:Wt,...te})};for(let[J,lt,pt,St,bt,L,pe]of n.b){let Wt=-bt*Math.PI/180;if(pe===1){let te=Math.max(1,Math.round(pt/.13)),mt=pt/te;for(let Ot=0;Ot<te;Ot++){let qt=(Ot+.5)*mt-pt/2,$t=Math.cos(-Wt),I=Math.sin(-Wt);W(D,J+$t*qt,lt+I*qt,mt*2*.98,L*(.94+r()*.12)*1.05,St*2*.94,Wt,u(r3)),W(G,J+$t*qt,lt+I*qt,mt*2*.96,.15,St*2+.06,Wt,u(a3),{yy:.34})}}else if(L>1){if(Math.abs(J-7.5)+Math.max(pt,St)/2>8.7||Math.abs(lt-5.5)+Math.max(pt,St)/2>6.7)continue;W(D,J,lt,pt*2,L,St*2,Wt,"#f3e6cf",{tall:1})}else{let te=u(i3);W(A,J,lt,pt*2*.94,L*.68,St*2*.9,Wt,te);let mt=pt<St;W(F,J,lt,(mt?pt:St)*2*(pt/St>.6&&pt/St<1.6?1:1.02),L*.52,(mt?St:pt)*2*.97,Wt+(mt?0:Math.PI/2),u(s3),{yy:L*.68})}}let H=J=>{let lt=ut(1,1,1).translate(0,.5,0);return new sn(lt,new Mn({map:J}),1)},V=(J,lt,pt,St=!0)=>{let bt=new sn(lt,pt,Math.max(1,J.length));return bt.count=J.length,J.forEach((L,pe)=>{c.position.set(ue(L.x),L.yy||0,fe(L.y)),c.rotation.set(0,L.rot,0),c.scale.set(L.w,L.h,L.d),c.updateMatrix(),bt.setMatrixAt(pe,c.matrix),bt.setColorAt(pe,h.set(L.c));let Wt=E(L.x,L.y);x.has(Wt)||x.set(Wt,[]),x.get(Wt).push([bt,pe,c.matrix.clone()])}),bt.castShadow=St,bt.receiveShadow=!0,s.add(bt),bt},z=()=>{let J=ut(1,1,1).translate(0,.5,0),lt=J.attributes.uv;for(let pt=8;pt<16;pt++)lt.setXY(pt,.02,.02);return J},at=(()=>{let J=new qe,lt=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,0],[.5,1,0]],pt=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]];return J.setAttribute("position",new _e(pt.flat().flatMap(St=>lt[St]),3)),J.computeVertexNormals(),J})(),q=(J,lt)=>new Mn({map:wd(e.night,J,lt),...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}});V(A,z(),q(2,2)),V(F,at,new Mn({})),V(D.filter(J=>!J.tall),z(),q(3,2)),V(G,z(),new Mn({...e.night&&{emissive:"#555",emissiveIntensity:.6}}),!1);let ft=wd(e.night,4,4);ft.wrapS=ft.wrapT=Ms;let Q=new Mn({map:ft,color:"#f6ead8",...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}}),dt=new Mn({color:"#b7a894"}),At=J=>{let lt=new kn(J.w,J.h,J.d).translate(0,J.h/2,0),pt=lt.attributes.uv;for(let bt=0;bt<24;bt++){let L=Math.floor(bt/4),pe=L<2?J.d:J.w;L===2||L===3||pt.setXY(bt,pt.getX(bt)*Math.max(1,Math.round(pe/1.1)),pt.getY(bt)*Math.max(.5,J.h/.95))}let St=new Ie(lt,[Q,Q,dt,dt,Q,Q]);St.position.set(ue(J.x),0,fe(J.y)),St.rotation.y=J.rot,St.castShadow=St.receiveShadow=!0,s.add(St)};D.filter(J=>J.tall).forEach(At);for(let J of n.p){let lt=new ji;for(let bt=2;bt<J.length;bt+=2)lt[bt===2?"moveTo":"lineTo"](ue(J[bt]),-fe(J[bt+1]));let pt=new va(lt,{depth:J[0],bevelEnabled:!1}).rotateX(-Math.PI/2);{let bt=pt.attributes.uv,L=pt.attributes.position,pe=pt.attributes.normal;for(let Wt=0;Wt<bt.count;Wt++)Math.abs(pe.getY(Wt))<.5&&bt.setXY(Wt,(Math.abs(pe.getX(Wt))>Math.abs(pe.getZ(Wt))?L.getZ(Wt):L.getX(Wt))/1.1,L.getY(Wt)/.95)}let St=new Ie(pt,[dt,Q]);St.castShadow=St.receiveShadow=!0,s.add(St)}let kt=[];for(let J=0;J<n.t.length;J+=4)kt.push({x:n.t[J],y:n.t[J+1],w:.45+r()*.35,rot:r()*6.3,c:u(["#ffffff","#e6ffd8","#fff6cc"])});kt.forEach(J=>{J.h=J.d=J.w}),V(kt,ne([y(ot(.07,.11,.5,5),"#6b4a30",0,.25,0),y(ii(.52),"#3f9a3f",0,.86,0,0,0,0,1,.85,1),y(ii(.34),"#57b348",.3,.72,.14),y(ii(.32),"#348a3c",-.28,.74,-.12)]),Ha());let ae=[],rt=[];for(let J=1.5,lt=0;J<a.L-1;J+=1.7,lt++){let pt=a.seg.find(L=>J<=L.s+L.l)||a.seg[0],St=J-pt.s,bt=lt%2?1:-1;ae.push([pt.x+pt.dx*St-pt.dy*bt*.42,pt.y+pt.dy*St+pt.dx*bt*.42]),lt%3===1&&rt.push({x:pt.x+pt.dx*St+pt.dy*bt*.4,y:pt.y+pt.dy*St-pt.dx*bt*.4,w:1,h:1,d:1,rot:Math.atan2(pt.dx,pt.dy),c:u(["#e8413c","#2b7de0","#ffffff","#ffd23f","#c6d0d8"])})}V(rt,ne([y(ut(.2,.1,.42),"#fff",0,.1,0),y(ut(.17,.09,.2),"#fff",0,.19,-.02),y(ut(.174,.05,.16),"#33475c",0,.2,-.02),...[[.09,.13],[-.09,.13],[.09,-.13],[-.09,-.13]].map(([J,lt])=>y(ot(.045,.045,.04,7),"#111",J,.05,lt,0,0,1.57))]),xn());for(let[J,lt]of ae)l(ot(.03,.04,1.05,5),"#dfe5e8",ue(J),.52,fe(lt)),l(Tt(.075,6,5),e.night?"#fff0b0":"#fff",ue(J),1.08,fe(lt));if(e.night){let J=new sn(new Hn(2.6,2.6).rotateX(-Math.PI/2),new nn({color:"#ffb95e",map:ac(64,64,lt=>{let pt=lt.createRadialGradient(32,32,0,32,32,32);pt.addColorStop(0,"#fff"),pt.addColorStop(1,"#000"),lt.fillStyle=pt,lt.fillRect(0,0,64,64)}),transparent:!0,opacity:.5,depthWrite:!1,blending:Cr}),ae.length);ae.forEach(([lt,pt],St)=>{c.position.set(ue(lt),.045,fe(pt)),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),J.setMatrixAt(St,c.matrix)}),s.add(J)}let Ut=[];if(n.x){let J=n.x,lt=["#e8413c","#ff8a2b","#ffd23f","#36b37e","#2b9de0","#7a5cd0","#ff7ab0"],pt=B=>[ue(B[0]),fe(B[1])];for(let[B,nt,K,vt,xt,j]of J.hotel){let it=Math.round(K*2/.3),Et=K*2/it,Ht=-xt*Math.PI/180,N=Math.cos(Ht),et=Math.sin(Ht);for(let ht=0;ht<it;ht++){let _t=(ht+.5)*Et-K,wt=j*(ht%5===2?1.06:1);l(ut(Et*.98,wt,vt*2),lt[ht%7],ue(B)+N*_t,wt/2,fe(nt)-et*_t,0,Ht);for(let Pt=1;Pt<9;Pt++)for(let ie of[1,-1])l(ut(Et*.55,.13,.03),e.night?"#ffe08a":"#fdf6e4",ue(B)+N*_t+et*ie*vt*1.005,Pt*j/9.3,fe(nt)-et*_t+N*ie*vt*1.005,0,Ht)}}let[St,bt]=pt(J.round);l(new Ni(.85,16,8,0,6.283,0,1.57),"#7a5cd0",St,.78,bt,0,0,0,1,.55,1),l(ot(.88,.88,.08,16),"#ffd23f",St,.8,bt);let[L,pe]=pt(J.wheel),Wt=new ze,te=[y(In(1.15,.05),"#fff"),y(In(.95,.03),"#ff7ab0"),y(ot(.12,.12,.3,10),"#ffd23f",0,0,0,1.57)];for(let B=0;B<10;B++){let nt=B*.6283;te.push(y(ut(.035,2.3,.035),"#f4f1e6",0,0,0,0,0,nt))}Wt.add(new Ie(ne(te),xn()));let mt=[];for(let B=0;B<10;B++){let nt=new Ie(ne([y(ut(.24,.24,.22),lt[B%7],0,-.14,0),y(ut(.25,.08,.23),"#dff2ff",0,-.1,0)]),xn());nt.castShadow=!0,Wt.add(nt),mt.push(nt)}Wt.position.set(L,1.5,pe),Wt.rotation.y=.35,s.add(Wt);for(let B of[-1,1])for(let nt of[-.5,.5])l(ot(.045,.06,1.6,6),"#dfe5e8",L+nt*.5+B*.06,.75,pe+B*.24,0,.35,nt*.62);Ut.push(B=>{Wt.children[0].rotation.z=B*.3,mt.forEach((nt,K)=>{let vt=B*.3+K*.6283;nt.position.set(Math.cos(vt)*1.15,Math.sin(vt)*1.15,0)})});let Ot=new Ki(J.coaster.map((B,nt)=>new O(ue(B[0]),[.5,1.5,.6,1.15,.45,1,.55][nt],fe(B[1]))),!0);l(new ws(Ot,90,.055,6,!0),"#e8413c");for(let B=0;B<20;B++){let nt=Ot.getPointAt(B/20);l(ot(.03,.04,nt.y,5),"#f4f1e6",nt.x,nt.y/2,nt.z)}let qt=[0,1,2,3].map(B=>{let nt=new Ie(ne([y(ut(.2,.15,.24),B?"#2b7de0":"#ffd23f",0,.12,0),y(Tt(.06,6,5),"#d39a66",0,.24,0)]),xn());return nt.castShadow=!0,s.add(nt),nt}),$t=new O;Ut.push(B=>qt.forEach((nt,K)=>{let vt=(B*.09-K*.022+10)%1;Ot.getPointAt(vt,nt.position),Ot.getPointAt((vt+.01)%1,$t),nt.lookAt($t)}));for(let[B,nt,K,vt]of[[J.cable,6,1.7,3.1],[J.cable2,4,1.9,2.9]]){let[xt,j]=B.map(pt),it=ht=>K+(vt-K)*Math.min(1,ht*3)+Math.sin(ht*Math.PI)*-.15,Et=Math.hypot(j[0]-xt[0],j[1]-xt[1]),Ht=Math.atan2(j[0]-xt[0],j[1]-xt[1]),N=Math.cos(Ht)*.16,et=-Math.sin(Ht)*.16;for(let ht of[1,-1]){let _t=new Ki([0,.2,.34,.55,.8,1].map(wt=>new O(xt[0]+(j[0]-xt[0])*wt+N*ht,it(wt),xt[1]+(j[1]-xt[1])*wt+et*ht)));l(new ws(_t,24,.018,4),"#39424e")}for(let ht of[.36,.78]){let _t=xt[0]+(j[0]-xt[0])*ht,wt=xt[1]+(j[1]-xt[1])*ht;l(ot(.05,.09,it(ht),7),"#e9eef0",_t,it(ht)/2,wt),l(ut(.5,.06,.08),"#e9eef0",_t,it(ht),wt,0,Ht)}for(let ht=0;ht<nt;ht++){let _t=new Ie(ne([y(ut(.3,.28,.24),lt[ht%7],0,-.36,0),y(ut(.31,.12,.25),"#dff2ff",0,-.32,0),y(ot(.012,.012,.24,4),"#39424e",0,-.12,0)]),xn());_t.castShadow=!0,s.add(_t),Ut.push(wt=>{let Pt=(wt*.02*12/Et+ht/nt)%1,ie=Pt<.5?1:-1,gt=Pt<.5?Pt*2:2-Pt*2;_t.position.set(xt[0]+(j[0]-xt[0])*gt+N*ie,it(gt),xt[1]+(j[1]-xt[1])*gt+et*ie),_t.rotation.y=Ht})}}let I=[];for(let B=0;B<26;B++){let nt=B/26*6.283,K=1.03+r()*.1;for(let vt=0;vt<3;vt++)I.push(y(ii(1+r()*.9,2),"#ffffff",Math.cos(nt)*(Ke*1.06)*K+(r()-.5)*2.4,-1.5-r()*.9,Math.sin(nt)*(je*1.1)*K+(r()-.5)*2,0,r()*6,0,1.5,.55,1.1))}let M=new Ie(ne(I),new Mn({color:"#f6fbff",emissive:"#8fa8b8",emissiveIntensity:.35,transparent:!0,opacity:.92}));s.add(M),Ut.push(B=>{M.position.set(Math.sin(B*.12)*.5,Math.sin(B*.3)*.1,0)})}let Gt=a.seg[0],ee=Math.max(-Ke-.2,Math.min(Ke+.2,ue(Gt.x))),Ft=Math.max(-je-.2,Math.min(je+.2,fe(Gt.y))),Qt=new Ie(new Qi(.95,.16,8,24),new nn({color:"#7dff6a"}));Qt.position.set(ee,.9,Ft),Qt.rotation.y=Math.atan2(Gt.dx,Gt.dy);let Le=new Ie(new Di(.9,24),new nn({color:"#1f5a2a",side:bn,transparent:!0,opacity:.85}));Qt.add(Le),s.add(Qt);let me=((J,lt,pt)=>{let St=ac(512,128,(L,pe,Wt)=>{L.font='400 54px "Bowlby One","Noto Sans SC",Impact,sans-serif';let te=Math.min(490,L.measureText(J).width+56);L.fillStyle=lt,L.beginPath(),L.roundRect(pe/2-te/2,10,te,94,24),L.fill(),L.beginPath(),L.moveTo(pe/2-16,102),L.lineTo(pe/2+16,102),L.lineTo(pe/2,126),L.fill(),L.fillStyle=pt,L.textAlign="center",L.fillText(J,pe/2,77,450)}),bt=new gr(new bs({map:St,depthTest:!1}));return bt.scale.set(5.6,1.4,1),bt.renderOrder=9,bt})(t,"#ffd23f","#14263a"),ye=i.map===1?4.3:2.6;me.position.set(ue(a.end[0]),ye,fe(a.end[1])),s.add(me);let ct=a.seg[a.seg.length-1],Rt=new Ie(new ya(.55,.75,28).rotateX(-Math.PI/2),new nn({color:"#ffd23f",transparent:!0,opacity:.9}));Rt.position.set(ue(ct.x+ct.dx*ct.l),.06,fe(ct.y+ct.dy*ct.l)),s.add(Rt);let Mt=new Ie(ne(o),xn());return Mt.receiveShadow=!0,s.add(Mt),{G:s,K:e,tick:J=>{for(let lt of Ut)lt(J);Qt.scale.setScalar(1+Math.sin(J*4)*.06),Le.rotation.z=J,Rt.scale.setScalar(1+Math.sin(J*3)*.14),me.position.y=ye+Math.sin(J*2)*.12;for(let lt=0;lt<T.count;lt++){let pt=(lt/T.count*a.L+J*.55)%a.L,St=a.seg.find(L=>pt<=L.s+L.l)||a.seg[0],bt=pt-St.s;c.position.set(ue(St.x+St.dx*bt),.05,fe(St.y+St.dy*bt)),c.rotation.set(0,Math.atan2(-St.dx,-St.dy),0),c.scale.setScalar(.9),c.updateMatrix(),T.setMatrixAt(lt,c.matrix)}T.instanceMatrix.needsUpdate=!0},cover:(J,lt,pt)=>{for(let[St,bt,L]of x.get(J+","+lt)||[])pt?(c.scale.setScalar(0),c.position.set(0,-9,0),c.updateMatrix(),St.setMatrixAt(bt,c.matrix)):St.setMatrixAt(bt,L),St.instanceMatrix.needsUpdate=!0},sign:me,dispose(){s.traverse(J=>{J.geometry&&J.geometry.dispose();for(let lt of[].concat(J.material||[]))lt.map&&lt.map.dispose(),lt.dispose()})}}}var Pn=i=>document.getElementById(i),o3={en:{on:"# online",rd:"# playing",ch:"Chat",say:"Say something...",send:"Send",hide:"Hide this person",hid:"Messages from # are hidden.",none:"No messages yet. Say hi!",slow:"Slow down a little, please.",bad:"Not sent. No links, phone numbers or bad words, please.",off:"Connecting..."},zh:{on:"# \u4EBA\u5728\u7EBF",rd:"# \u4EBA\u5728\u73A9",ch:"\u804A\u5929",say:"\u8BF4\u70B9\u4EC0\u4E48\u2026\u2026",send:"\u53D1\u9001",hide:"\u9690\u85CF\u8FD9\u4E2A\u4EBA",hid:"\u5DF2\u9690\u85CF # \u7684\u8BAF\u606F\u3002",none:"\u8FD8\u6CA1\u6709\u8BAF\u606F\uFF0C\u6253\u4E2A\u62DB\u547C\u5427\uFF01",slow:"\u6162\u4E00\u70B9\uFF0C\u4F11\u606F\u4E00\u4E0B\u518D\u53D1\u3002",bad:"\u6CA1\u6709\u53D1\u51FA\uFF1A\u8BF7\u4E0D\u8981\u53D1\u94FE\u63A5\u3001\u7535\u8BDD\u53F7\u7801\u6216\u7C97\u8BDD\u3002",off:"\u8FDE\u7EBF\u4E2D\u2026\u2026"},ms:{on:"# dalam talian",rd:"# sedang bermain",ch:"Sembang",say:"Tulis sesuatu...",send:"Hantar",hide:"Sembunyikan orang ini",hid:"Mesej daripada # disembunyikan.",none:"Belum ada mesej. Katakan hai!",slow:"Perlahan sikit ya.",bad:"Tak dihantar. Jangan hantar pautan, nombor telefon atau kata kesat.",off:"Menyambung..."}},l3=`.onl{font-weight:800;color:#1c7a44;font-size:15px}.onl::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:#2fbf71;margin-right:7px}.onl.no{color:#6b5a44}.onl.no::before{background:#c9a15a}
#chat{position:fixed;right:16px;bottom:16px;width:330px;height:min(430px,calc(100% - 32px));background:#fff8ea;border-radius:18px;box-shadow:0 8px 0 #0003;display:flex;flex-direction:column;overflow:hidden;z-index:3}
#ct{box-shadow:none;border-radius:0;background:#14263a;color:#fff;display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:8px 14px;min-height:50px;flex:none}#ct:active{transform:none}#ct>span:first-child{flex:1}#ct .onl{color:#8df0b4;font-size:13px;display:block}#ct .onl.no{color:#ffd98a}#cu{background:#e8413c;border-radius:12px;padding:2px 9px;font-size:13px}#ct svg{width:16px;flex:none}#chat.open #ct svg{transform:rotate(180deg)}
#cl{flex:1;overflow-y:auto;padding:10px 14px;touch-action:pan-y;user-select:text;-webkit-user-select:text;font-size:15px}#cl div{margin-bottom:7px;overflow-wrap:anywhere;position:relative;padding-right:26px}#cl button{position:absolute;right:-6px;top:-6px;min-height:34px;width:34px;padding:0;background:none;box-shadow:none;color:#8a7c66;font-size:17px}
#cn{font-size:13px;font-weight:800;color:#b3202c;padding:0 14px}#cf{display:flex;gap:6px;padding:8px 10px 10px;flex:none}#cf input{font-size:16px;min-height:44px;padding:6px 11px;border-width:2px}#cf button{white-space:nowrap;flex:none;min-height:44px;padding:6px 14px;background:#ffd23f;box-shadow:none}
#chat:not(.open){height:auto}#chat:not(.open)>:not(#ct){display:none}
@media(max-width:1180px),(max-height:480px){#chat{left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom));width:auto}#chat.open{height:38%}.co #start{max-height:calc(62% - 30px - env(safe-area-inset-top));margin-top:calc(env(safe-area-inset-top)/2);top:calc(31% - 3px);padding:12px 16px}.co #start h1{font-size:24px;line-height:1.5;margin:0}.co #start form .row{position:sticky;bottom:-12px;background:#fff8ea;margin-top:8px;padding:6px 0 12px;z-index:1}.co #start .go{font-size:17px;padding:10px 16px}.co #start form .lb{margin:8px 0 4px}.co #start .trk button{min-height:38px;padding:4px 10px;font-size:14px}.co #start .onl{margin:2px 0}.co #start nav{float:right;margin:0}.co #start nav button{min-height:36px;padding:4px 8px;font-size:13px}.co #start form label{margin-top:8px}.co #start .sub{display:none}#start{max-height:calc(100% - 84px);top:calc(50% - 32px)}#chat.w{top:126px;bottom:auto;height:calc(100% - 510px);min-height:200px}}
@media(max-height:480px){#chat.w{left:auto;right:12px;top:12px;height:calc(100% - 24px);width:44%;min-height:0}#wait{left:12px;transform:none;width:50%}#chat.open:not(.w){height:calc(100% - 20px);left:61%;right:8px}.co #start{columns:auto;padding:10px 16px;width:calc(61% - 20px);left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 16px)}}
@media(min-width:1181px) and (min-height:481px){#start{left:calc(50% - 190px)}}`;function Dd({lang:i,tell:t,name:e,ping:n}){let s=document.createElement("style");s.textContent=l3,document.head.append(s);let r=document.createElement("section");r.id="chat",r.hidden=!0,r.setAttribute("aria-label","Chat"),r.innerHTML='<button id="ct"><span><span id="ctt"></span><span class="onl no"></span></span><span id="cu" hidden></span><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 9l7-7 7 7" fill="none" stroke="#fff" stroke-width="3"/></svg></button><div id="cl" role="log"></div><div id="cn" role="status"></div><form id="cf"><input id="ci" maxlength="80" autocomplete="off" aria-label="Message"><button id="cs"></button></form>',document.body.append(r);let a=[],o=0,l=!0,c=0,h=null,u=0,f=new Set,d=()=>o3[i()],p=_=>{Pn("cn").textContent=_,clearTimeout(u),u=setTimeout(()=>Pn("cn").textContent="",4e3)};function v(){let _=d(),T=h?_.on.replace("#",h[0]):_.off;document.querySelectorAll(".onl").forEach(w=>{w.textContent=T+(h&&h[1]?", "+_.rd.replace("#",h[1]):""),w.classList.toggle("no",!h)}),Pn("cu").textContent=o||"",Pn("cu").hidden=!o||l,r.classList.toggle("open",l),document.documentElement.classList.toggle("co",l&&!r.hidden),Pn("ct").setAttribute("aria-expanded",l),Pn("ctt").textContent=_.ch,Pn("ci").placeholder=_.say,Pn("cs").textContent=_.send}function m(){let _=Pn("cl"),T=d();_.textContent="";let w=a.filter(P=>!f.has(P.i));if(!w.length){let P=document.createElement("p");P.textContent=T.none,_.append(P)}for(let P of w){let E=document.createElement("div"),x=document.createElement("b"),A=document.createElement("span");if(x.textContent=P.n,x.style.color=P.i===c?"#c02a26":["#1d5fb0","#1c7a50","#a8560a","#7a35c0","#b03078","#0c7486"][P.i%6],A.textContent=" "+P.m,E.append(x,A),P.i!==c){let F=document.createElement("button");F.textContent="\xD7",F.title=T.hide,F.setAttribute("aria-label",T.hide+": "+P.n),F.onclick=()=>{f.add(P.i),p(T.hid.replace("#",P.n)),m()},E.append(F)}_.append(E)}_.scrollTop=_.scrollHeight}let g=window.visualViewport;return g&&g.addEventListener("resize",()=>{let _=Math.max(0,innerHeight-g.height-g.offsetTop);r.style.bottom=_>120&&!r.classList.contains("w")?_+6+"px":""}),Pn("ct").onclick=()=>{l=!l,o=0,v(),m()},Pn("cf").onsubmit=_=>{_.preventDefault();let T=Pn("ci").value.trim();if(T){if(!h)return p(d().off);t({t:"c",n:e(),m:T}),Pn("ci").value=""}},{got(_){if(_.t==="hi")c=_.id,m();else if(_.t==="on")h=[_.n,_.r],v();else if(_.t==="h")a=_.l,m();else if(_.t==="c"&&_.m!==void 0)a.push(_),a.length>60&&a.shift(),m(),r.hidden||(_.i!==c&&n(),l||(o++,v()));else if(_.t==="no")p(_.w==="slow"?d().slow:d().bad);else return!1;return!0},lost(){h=null,v()},show(_,T){r.hidden=!_,r.classList.toggle("w",!!T),T&&!l&&(l=!0,o=0),_?(v(),m()):(Pn("ci").blur(),document.documentElement.classList.remove("co"))},get id(){return c},refresh(){v(),m()}}}var It=i=>document.getElementById(i),ki=matchMedia("(prefers-reduced-motion:reduce)").matches,tu=matchMedia("(pointer:coarse)").matches,Fd={en:{dl:"Choose a level",dn:["Easy","Medium","Hard"],dw:"bonus RM #",spd:"Speed",vts:"@ voted for #. Most votes wins.",sh:"Shop",lk:"#: buy it in the shop for @",sh1:"You get RM 20 for every wave you clear, win or lose. Win bonus: Easy RM 500, Medium RM 1,000, Hard RM 2,000. Helpers you buy are yours for every game.",buy:"Buy",own:"Yours",need:"# more",got:"You earned RM #",back:"Back",bought:"# has joined your team!",dev:"Your money and helpers are saved on this phone or computer only.",ig:"In the game it costs RM # to place.",sub:"Zombies are walking down the real streets of Johor Bahru and Genting. Stop them with slippers and durians.",nm:"Your nickname",ph:"e.g. Uncle Parking",co:"Defend with everyone",solo:"Play alone",mp:"Choose a neighbourhood",how:"1. Tap a helper at the bottom. 2. Tap a house or grass beside the road. 3. Tap zombies to throw coconuts at them.",info:"Up to 4 people defend together, each with their own money. Other players see your nickname, what you build and what you type in the chat. Please don\u2019t share your real name or phone number. Streets and buildings follow the real map, but the heights are made up.",map:["Taman Setia Indah","Seri Austin","Mount Austin","Genting Highlands"],base:["Save the market!","Save the apartments!","Save the water park!","Save the theme park!"],life:"lives",wave:"Wave",next:"Start now",son:"Sound on",soff:"Sound off",quit:"Leave",up:"Upgrade",sell:"Sell",max:"Top level",tw:["Mak Cik Slippers","Teh Tarik Hose","Durian Catapult","Roti Canai Spinner","Old Paper Lorry","Satay Grill","Mosquito Racket Uncle","Rain Uncle","Musang King Cannon","Kopitiam","Street Cat","Lion Dance","Firecracker Uncle","Ais Kacang Stall","Tapir Stampede"],td:["Throws slippers fast. Never misses.","Sticky tea slows zombies down.","Slow, but hits a whole crowd.","Whacks everyone nearby and pushes them back.","Its loudspeaker makes nearby helpers faster and confuses zombies.","Burns everyone close by, non-stop.","Electric zap jumps from zombie to zombie.","Calls lightning on the strongest zombie. Great against bosses.","Giant durian. Giant boom.","Doesn\u2019t fight. Earns you money during every wave. Most you can have: 3.","Jumps on the fastest zombie and pins it down.","Scares everyone nearby back down the road.","Firecrackers keep popping on the road for a few seconds.","Freezes everyone nearby. Bosses only slow down.","Charges down the road and knocks into every zombie in the way. Put it right beside the road."],mx:"You can only have # of these",t0:"Tap a helper below, then tap beside the road",t1:"Tap a house or grass to put it there",other:"This belongs to ",poor:"Not enough money",bad:"Not there, please",w:["They\u2019re coming!","More of them!","Food riders! Fast ones!","Gym bros! Tough ones!","THE LANDLORD WANTS RENT!","","THE PARKING TICKET KING! He clamps your helpers!","THE BUBBLE TEA QUEEN! She keeps calling more zombies!","THE BIG BOSS! The last one. Give it everything!"],mad:"The Big Boss is ANGRY!",wv:"# waves",lose:["They ate the char kuey teow!","My parking spot!","Not the wifi!"],clr:"Wave cleared!",join:"# came to help",left:"# left",win:"The neighbourhood is safe!",win2:"Everyone go and makan. You earned it.",over:"The zombies got in",over2:"Now they\u2019re queueing for bubble tea.",st:"Waves: @. Zombies sent home: #.",best:"Your best: wave #",again:"Play again",menu:"Menu",share:"Share",copied:"Copied",msg:"I defended # until wave @ with slippers and durians \u{1F602} Can you save it?",lost:"Connection lost. You can still play alone.",nogl:"This browser cannot show 3D. Please try Chrome or Safari.",look:"Look closer",cam:["Zoom in","Zoom out","Turn the map","Change the angle","Show the whole map","Full screen"],fs1:"How to use the whole screen",fs2:"Safari cannot hide its bars for a website. Tap the Share button, choose \u201CAdd to Home Screen\u201D, then open the game from that icon. Your shop money may start again from RM 0 there.",fs3:"This browser cannot hide its bars. The map now fills the page.",g1:"Pinch to zoom. Twist to turn. Slide two fingers up or down to tilt.",g2:"Scroll to zoom. Right-drag to turn and tilt. Drag to move.",catch:"Joining a game in progress...",here:"# here",empty:"empty"},zh:{dl:"\u9009\u62E9\u96BE\u5EA6",dn:["\u7B80\u5355","\u4E2D\u7B49","\u56F0\u96BE"],dw:"\u5956\u91D1 RM #",spd:"\u901F\u5EA6",vts:"@ \u4EBA\u9009 #\uFF0C\u7968\u591A\u7684\u8D62\u3002",sh:"\u5546\u5E97",lk:"#\uFF1A\u5728\u5546\u5E97\u7528 @ \u5C31\u80FD\u4E70",sh1:"\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u6709 RM 20\uFF0C\u8F93\u4E86\u4E5F\u6709\u3002\u8D62\u4E86\u518D\u52A0\uFF1A\u7B80\u5355 RM 500\uFF0C\u4E2D\u7B49 RM 1,000\uFF0C\u56F0\u96BE RM 2,000\u3002\u4E70\u4E86\u7684\u5E2E\u624B\uFF0C\u4EE5\u540E\u6BCF\u573A\u90FD\u80FD\u7528\u3002",buy:"\u4E70",own:"\u5DF2\u62E5\u6709",need:"\u8FD8\u5DEE #",got:"\u4F60\u8D5A\u4E86 RM #",back:"\u8FD4\u56DE",bought:"# \u52A0\u5165\u4F60\u7684\u961F\u4F0D\u4E86\uFF01",dev:"\u94B1\u548C\u5E2E\u624B\u53EA\u5B58\u5728\u8FD9\u53F0\u624B\u673A\u6216\u7535\u8111\u91CC\u3002",ig:"\u6E38\u620F\u91CC\u653E\u4E00\u4E2A\u8981 RM #\u3002",sub:"\u50F5\u5C38\u6CBF\u7740\u65B0\u5C71\u548C\u4E91\u9876\u771F\u5B9E\u7684\u9A6C\u8DEF\u8D70\u6765\u4E86\uFF0C\u7528\u62D6\u978B\u548C\u69B4\u83B2\u6321\u4F4F\u4ED6\u4EEC\u3002",nm:"\u4F60\u7684\u82B1\u540D",ph:"\u4F8B\u5982\uFF1A\u505C\u8F66\u963F\u4F2F",co:"\u8DDF\u5927\u5BB6\u4E00\u8D77\u5B88",solo:"\u81EA\u5DF1\u73A9",mp:"\u9009\u62E9\u5730\u533A",how:"1. \u70B9\u4E0B\u9762\u7684\u5E2E\u624B\u30022. \u70B9\u9A6C\u8DEF\u65C1\u8FB9\u7684\u623F\u5B50\u6216\u8349\u5730\u30023. \u70B9\u50F5\u5C38\u53EF\u4EE5\u4E22\u6930\u5B50\u3002",info:"\u6700\u591A 4 \u4E2A\u4EBA\u4E00\u8D77\u5B88\uFF0C\u6BCF\u4E2A\u4EBA\u6709\u81EA\u5DF1\u7684\u94B1\u3002\u522B\u4EBA\u4F1A\u770B\u5230\u4F60\u7684\u82B1\u540D\u3001\u4F60\u653E\u7684\u5E2E\u624B\u548C\u4F60\u6253\u7684\u5B57\uFF0C\u8BF7\u4E0D\u8981\u5199\u771F\u540D\u6216\u7535\u8BDD\u53F7\u7801\u3002\u9A6C\u8DEF\u548C\u5EFA\u7B51\u7167\u771F\u5B9E\u5730\u56FE\u505A\uFF0C\u697C\u7684\u9AD8\u5EA6\u662F\u4F30\u8BA1\u7684\u3002",map:["Taman Setia Indah","Seri Austin","Mount Austin","\u4E91\u9876 Genting"],base:["\u5B88\u4F4F\u5DF4\u5239\uFF01","\u5B88\u4F4F\u516C\u5BD3\uFF01","\u5B88\u4F4F\u6C34\u4E0A\u4E50\u56ED\uFF01","\u5B88\u4F4F\u4E3B\u9898\u4E50\u56ED\uFF01"],life:"\u6761\u547D",wave:"\u7B2C",next:"\u73B0\u5728\u5F00\u59CB",son:"\u58F0\u97F3 \u5F00",soff:"\u58F0\u97F3 \u5173",quit:"\u79BB\u5F00",up:"\u5347\u7EA7",sell:"\u5356\u6389",max:"\u6700\u9AD8\u7EA7",tw:["\u62D6\u978B Mak Cik","\u62C9\u8336\u6C34\u67AA","\u69B4\u83B2\u6295\u77F3\u673A","\u7529\u5370\u5EA6\u714E\u997C","\u6536\u65E7\u62A5\u7EB8\u7F57\u91CC","\u6C99\u7239\u70AD\u7089","\u7535\u868A\u62CD\u963F\u4F2F","\u6C42\u96E8\u963F\u4F2F","\u732B\u5C71\u738B\u5927\u70AE","\u5496\u5561\u5E97","\u8857\u5934\u91CE\u732B","\u821E\u72EE","\u97AD\u70AE\u963F\u4F2F","\u7EA2\u8C46\u51B0\u6863","\u9A6C\u6765\u8C98\u51B2\u51B2\u51B2"],td:["\u4E22\u62D6\u978B\u5F88\u5FEB\uFF0C\u4ECE\u6765\u4E0D\u4F1A\u4E22\u4E0D\u4E2D\u3002","\u9ECF\u9ECF\u7684\u62C9\u8336\uFF0C\u8BA9\u50F5\u5C38\u8D70\u6162\u3002","\u6BD4\u8F83\u6162\uFF0C\u4F46\u4E00\u6B21\u6253\u4E00\u5927\u7FA4\u3002","\u6253\u5230\u65C1\u8FB9\u5168\u90E8\u50F5\u5C38\uFF0C\u8FD8\u4F1A\u63A8\u56DE\u53BB\u3002","\u5587\u53ED\u4E00\u54CD\uFF0C\u65C1\u8FB9\u7684\u5E2E\u624B\u66F4\u5FEB\uFF0C\u50F5\u5C38\u4F1A\u5446\u4F4F\u3002","\u4E0D\u505C\u70E7\u65C1\u8FB9\u7684\u5168\u90E8\u50F5\u5C38\u3002","\u7535\u4F1A\u4ECE\u4E00\u53EA\u8DF3\u5230\u53E6\u4E00\u53EA\u3002","\u53EB\u95EA\u7535\u5288\u6700\u5F3A\u7684\u50F5\u5C38\uFF0C\u4E13\u6253 Boss\u3002","\u8D85\u5927\u69B4\u83B2\uFF0C\u8D85\u5927\u7206\u70B8\u3002","\u4E0D\u6253\u67B6\uFF0C\u6BCF\u4E00\u6CE2\u90FD\u5E2E\u4F60\u8D5A\u94B1\u3002\u6700\u591A 3 \u95F4\u3002","\u6251\u5411\u8DD1\u6700\u5FEB\u7684\u50F5\u5C38\uFF0C\u6309\u4F4F\u4E0D\u653E\u3002","\u628A\u65C1\u8FB9\u7684\u50F5\u5C38\u5168\u90E8\u5413\u5230\u5F80\u56DE\u8DD1\u3002","\u97AD\u70AE\u5728\u9A6C\u8DEF\u4E0A\u8FDE\u73AF\u70B8\u51E0\u79D2\u3002","\u628A\u65C1\u8FB9\u7684\u50F5\u5C38\u5168\u90E8\u51BB\u4F4F\u3002Boss \u53EA\u4F1A\u53D8\u6162\u3002","\u6CBF\u7740\u9A6C\u8DEF\u5F80\u524D\u51B2\uFF0C\u649E\u98DE\u8DEF\u4E0A\u6BCF\u4E00\u53EA\u50F5\u5C38\u3002\u8981\u653E\u5728\u9A6C\u8DEF\u65C1\u8FB9\u3002"],mx:"\u8FD9\u4E2A\u6700\u591A\u53EA\u80FD\u6709 # \u4E2A",t0:"\u5148\u70B9\u4E0B\u9762\u7684\u5E2E\u624B\uFF0C\u518D\u70B9\u9A6C\u8DEF\u65C1\u8FB9",t1:"\u70B9\u623F\u5B50\u6216\u8349\u5730\uFF0C\u653E\u5728\u90A3\u91CC",other:"\u8FD9\u662F\u522B\u4EBA\u7684\uFF1A",poor:"\u94B1\u4E0D\u591F",bad:"\u8FD9\u91CC\u4E0D\u80FD\u653E",w:["\u6765\u4E86\u6765\u4E86\uFF01","\u8D8A\u6765\u8D8A\u591A\uFF01","\u5916\u5356\u50F5\u5C38\uFF01\u8DD1\u5F88\u5FEB\uFF01","\u5065\u8EAB\u50F5\u5C38\uFF01\u5F88\u786C\uFF01","\u623F\u4E1C\u6765\u6536\u79DF\u4E86\uFF01","","\u6284\u724C\u5927\u738B\u6765\u4E86\uFF01\u4F1A\u9501\u4F4F\u4F60\u7684\u5E2E\u624B\uFF01","\u73CD\u73E0\u5976\u8336\u5973\u738B\u6765\u4E86\uFF01\u4F1A\u4E00\u76F4\u53EB\u50F5\u5C38\u6765\uFF01","\u5927 Boss \u6765\u4E86\uFF01\u6700\u540E\u4E00\u5173\uFF0C\u5168\u529B\u6253\uFF01"],mad:"\u5927 Boss \u751F\u6C14\u4E86\uFF01",wv:"# \u6CE2",lose:["\u4ED6\u4EEC\u5403\u6389\u4E86\u7092\u7CBF\u6761\uFF01","\u6211\u7684\u505C\u8F66\u4F4D\uFF01","\u4E0D\u8981\u52A8\u6211\u7684 wifi\uFF01"],clr:"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86\uFF01",join:"# \u6765\u5E2E\u5FD9\u4E86",left:"# \u79BB\u5F00\u4E86",win:"\u6574\u4E2A\u82B1\u56ED\u90FD\u5B89\u5168\u4E86\uFF01",win2:"\u5927\u5BB6\u53BB\u5403\u996D\u5427\uFF0C\u4F60\u4EEC\u5E94\u5F97\u7684\u3002",over:"\u50F5\u5C38\u8FDB\u6765\u4E86",over2:"\u73B0\u5728\u4ED6\u4EEC\u5728\u6392\u961F\u4E70\u73CD\u73E0\u5976\u8336\u3002",st:"\u5B88\u5230\u7B2C @ \u6CE2\uFF0C\u9001\u8D70 # \u53EA\u50F5\u5C38\u3002",best:"\u4F60\u7684\u6700\u4F73\uFF1A\u7B2C # \u6CE2",again:"\u518D\u73A9\u4E00\u6B21",menu:"\u4E3B\u9875",share:"\u5206\u4EAB",copied:"\u5DF2\u590D\u5236",msg:"\u6211\u7528\u62D6\u978B\u548C\u69B4\u83B2\u5B88 #\uFF0C\u5B88\u5230\u7B2C @ \u6CE2 \u{1F602} \u4F60\u5B88\u5F97\u4F4F\u5417\uFF1F",lost:"\u65AD\u7EBF\u4E86\uFF0C\u8FD8\u662F\u53EF\u4EE5\u81EA\u5DF1\u73A9\u3002",nogl:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u663E\u793A 3D\uFF0C\u8BF7\u7528 Chrome \u6216 Safari\u3002",look:"\u8FD1\u4E00\u70B9\u770B",cam:["\u653E\u5927","\u7F29\u5C0F","\u8F6C\u5730\u56FE","\u6362\u89D2\u5EA6","\u770B\u6574\u5F20\u5730\u56FE","\u5168\u5C4F"],fs1:"\u600E\u4E48\u7528\u6574\u4E2A\u753B\u9762",fs2:"Safari \u4E0D\u8BA9\u7F51\u9875\u81EA\u5DF1\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\u3002\u8BF7\u6309\u201C\u5206\u4EAB\u201D\uFF0C\u9009\u201C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u201D\uFF0C\u518D\u4ECE\u90A3\u4E2A\u56FE\u6807\u6253\u5F00\u6E38\u620F\u3002\u6CE8\u610F\uFF1A\u90A3\u91CC\u7684\u5546\u5E97\u94B1\u53EF\u80FD\u4F1A\u4ECE RM 0 \u91CD\u65B0\u5F00\u59CB\u3002",fs3:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\uFF0C\u5730\u56FE\u5DF2\u7ECF\u653E\u5927\u5230\u586B\u6EE1\u9875\u9762\u3002",g1:"\u4E24\u6307\u62C9\u5F00\u653E\u5927\uFF0C\u8F6C\u52A8\u4E24\u6307\u8F6C\u5730\u56FE\uFF0C\u4E24\u6307\u4E00\u8D77\u4E0A\u4E0B\u6ED1\u53EF\u4EE5\u6362\u89D2\u5EA6\u3002",g2:"\u6EDA\u8F6E\u653E\u5927\uFF0C\u6309\u53F3\u952E\u62D6\u53EF\u4EE5\u8F6C\u5730\u56FE\u548C\u6362\u89D2\u5EA6\uFF0C\u5DE6\u952E\u62D6\u53EF\u4EE5\u79FB\u52A8\u3002",catch:"\u6B63\u5728\u52A0\u5165\u8FDB\u884C\u4E2D\u7684\u6E38\u620F\u2026\u2026",here:"# \u4EBA\u5728\u91CC\u9762",empty:"\u6CA1\u6709\u4EBA"},ms:{dl:"Pilih tahap",dn:["Mudah","Sederhana","Susah"],dw:"bonus RM #",spd:"Kelajuan",vts:"@ undi untuk #. Undi terbanyak menang.",sh:"Kedai",lk:"#: beli di kedai dengan harga @",sh1:"Dapat RM 20 bagi setiap gelombang yang selesai, menang atau kalah. Bonus menang: Mudah RM 500, Sederhana RM 1,000, Susah RM 2,000. Pembantu yang dibeli boleh guna setiap kali main.",buy:"Beli",own:"Milik anda",need:"Kurang #",got:"Anda dapat RM #",back:"Kembali",bought:"# dah sertai pasukan anda!",dev:"Duit dan pembantu disimpan dalam telefon atau komputer ini sahaja.",ig:"Dalam permainan, RM # untuk letak.",sub:"Zombi berjalan di jalan sebenar Johor Bahru dan Genting. Halang mereka dengan selipar dan durian.",nm:"Nama samaran",ph:"cth. Pakcik Parking",co:"Bertahan bersama semua",solo:"Main sendiri",mp:"Pilih kawasan",how:"1. Tekan pembantu di bawah. 2. Tekan rumah atau rumput tepi jalan. 3. Tekan zombi untuk baling kelapa.",info:"Sampai 4 orang boleh bertahan bersama, masing-masing ada duit sendiri. Pemain lain nampak nama samaran, apa yang anda letak dan apa yang anda taip. Jangan kongsi nama sebenar atau nombor telefon. Jalan dan bangunan ikut peta sebenar, tapi ketinggian bangunan cuma anggaran.",map:["Taman Setia Indah","Seri Austin","Mount Austin","Genting Highlands"],base:["Selamatkan pasar!","Selamatkan pangsapuri!","Selamatkan taman air!","Selamatkan taman tema!"],life:"nyawa",wave:"Gelombang",next:"Mula",son:"Bunyi on",soff:"Bunyi off",quit:"Keluar",up:"Naik taraf",sell:"Jual",max:"Tahap tertinggi",tw:["Mak Cik Selipar","Hos Teh Tarik","Lastik Durian","Pusing Roti Canai","Lori Surat Khabar Lama","Pemanggang Satay","Pakcik Raket Nyamuk","Pakcik Panggil Hujan","Meriam Musang King","Kopitiam","Kucing Jalanan","Tarian Singa","Pakcik Mercun","Gerai Ais Kacang","Tapir Merempuh"],td:["Baling selipar laju. Tak pernah tersasar.","Teh melekit buat zombi perlahan.","Perlahan, tapi kena ramai sekali gus.","Pukul semua yang dekat dan tolak ke belakang.","Pembesar suara buat pembantu dekat jadi laju dan zombi keliru.","Bakar semua yang dekat tanpa henti.","Kuasa elektrik melompat dari zombi ke zombi.","Panggil kilat pada zombi paling kuat. Bagus lawan bos.","Durian gergasi. Letupan gergasi.","Tak berlawan. Cari duit untuk anda setiap gelombang. Paling banyak 3.","Terkam zombi paling laju dan tahan dia.","Takutkan semua yang dekat sampai patah balik.","Mercun meletup atas jalan beberapa saat.","Bekukan semua yang dekat. Bos cuma jadi perlahan.","Merempuh sepanjang jalan dan langgar setiap zombi. Letak betul-betul di tepi jalan."],mx:"Paling banyak # sahaja",t0:"Tekan pembantu di bawah, kemudian tekan tepi jalan",t1:"Tekan rumah atau rumput untuk letak",other:"Ini milik ",poor:"Duit tak cukup",bad:"Tak boleh letak sini",w:["Mereka dah datang!","Makin ramai!","Zombi penghantar makanan! Laju!","Zombi gim! Kebal!","TUAN RUMAH MINTA SEWA!","","RAJA SAMAN! Dia kunci pembantu anda!","RATU TEH BOBA! Dia asyik panggil zombi lagi!","BOS BESAR! Yang terakhir. Lawan habis-habisan!"],mad:"Bos Besar dah MARAH!",wv:"# gelombang",lose:["Mereka makan char kuey teow!","Parking saya!","Jangan kacau wifi!"],clr:"Gelombang selesai!",join:"# datang tolong",left:"# dah keluar",win:"Taman kita selamat!",win2:"Jom semua pergi makan.",over:"Zombi dah masuk",over2:"Sekarang mereka beratur beli bubble tea.",st:"Gelombang: @. Zombi dihantar balik: #.",best:"Terbaik anda: gelombang #",again:"Main lagi",menu:"Menu",share:"Kongsi",copied:"Disalin",msg:"Saya pertahankan # sampai gelombang @ guna selipar dan durian \u{1F602} Boleh lawan?",lost:"Sambungan terputus. Anda masih boleh main sendiri.",nogl:"Pelayar ini tak boleh papar 3D. Cuba Chrome atau Safari.",look:"Tengok dekat",cam:["Besarkan","Kecilkan","Pusing peta","Tukar sudut","Tunjuk seluruh peta","Skrin penuh"],fs1:"Cara guna seluruh skrin",fs2:"Safari tak benarkan laman web sorok bar. Tekan Kongsi, pilih \u201CTambah ke Skrin Utama\u201D, kemudian buka permainan dari ikon itu. Duit kedai mungkin bermula semula dari RM 0 di situ.",fs3:"Pelayar ini tak boleh sorok bar. Peta kini memenuhi halaman.",g1:"Cubit untuk zum. Pusing dua jari untuk putar. Gerak dua jari naik turun untuk condongkan.",g2:"Skrol untuk zum. Seret klik kanan untuk putar dan condongkan. Seret untuk gerak.",catch:"Menyertai permainan yang sedang berjalan...",here:"# orang",empty:"kosong"}},En="en",_n="",Ds=!1,zi=3,Or=0,wn=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}};{let i=wn("qs-lang"),t=navigator.languages||[navigator.language];En=Fd[i]?i:t.some(n=>/^zh/i.test(n))?"zh":/^(ms|id)/i.test(t[0])?"ms":"en",_n=wn("qs-nick")||"",Ds=wn("siap-mute")==="1";let e=wn("zombi-level");(e==="1"||e==="2")&&(Or=+e)}var Pe=()=>Fd[En],Nd=i=>i[Math.floor(Math.random()*i.length)],eu=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),yi=750,hc={en:{n:"Mystery Crate",d:"What will you get? Never a helper you already have. At least one helper in every 4 crates.",o:"Your chances now",h:"A shop helper",sure:"Your next crate has a helper for sure!",all:"You have every helper!",op:"Opening\u2026",got:"You got #!",cash:"You got # back!",big:"Lucky! You got #!",rare:"Super rare!",more:"Open another",bk:"Back to shop",lk:"#: only inside Mystery Crates in the shop",tag:"Crate",play:"Play money only. You can\u2019t buy it with real money."},zh:{n:"\u795E\u79D8\u7BB1\u5B50",d:"\u4F1A\u5F00\u5230\u4EC0\u4E48\uFF1F\u4E0D\u4F1A\u5F00\u5230\u4F60\u5DF2\u7ECF\u6709\u7684\u5E2E\u624B\u3002\u6BCF 4 \u7BB1\u91CC\u81F3\u5C11\u6709\u4E00\u4E2A\u5E2E\u624B\u3002",o:"\u4F60\u73B0\u5728\u7684\u51E0\u7387",h:"\u5546\u5E97\u91CC\u7684\u5E2E\u624B",sure:"\u4E0B\u4E00\u7BB1\u4E00\u5B9A\u6709\u5E2E\u624B\uFF01",all:"\u5168\u90E8\u5E2E\u624B\u90FD\u6709\u4E86\uFF01",op:"\u6B63\u5728\u6253\u5F00\u2026",got:"\u4F60\u5F97\u5230 #\uFF01",cash:"\u62FF\u56DE #\uFF01",big:"\u597D\u8FD0\uFF01\u4F60\u5F97\u5230 #\uFF01",rare:"\u8D85\u7EA7\u7A00\u6709\uFF01",more:"\u518D\u5F00\u4E00\u7BB1",bk:"\u56DE\u5546\u5E97",lk:"#\uFF1A\u53EA\u6709\u5546\u5E97\u7684\u795E\u79D8\u7BB1\u5B50\u91CC\u624D\u6709",tag:"\u795E\u79D8\u7BB1\u5B50",play:"\u53EA\u662F\u6E38\u620F\u91CC\u7684\u94B1\uFF0C\u4E0D\u80FD\u7528\u771F\u94B1\u4E70\u3002"},ms:{n:"Kotak Misteri",d:"Apa yang anda akan dapat? Tak akan dapat pembantu yang sudah ada. Sekurang-kurangnya satu pembantu dalam setiap 4 kotak.",o:"Peluang anda sekarang",h:"Pembantu dari kedai",sure:"Kotak seterusnya pasti ada pembantu!",all:"Semua pembantu sudah ada!",op:"Sedang dibuka\u2026",got:"Anda dapat #!",cash:"Dapat balik #!",big:"Bertuah! Anda dapat #!",rare:"Sangat jarang!",more:"Buka lagi",bk:"Balik ke kedai",lk:"#: hanya ada dalam Kotak Misteri di kedai",tag:"Kotak",play:"Duit dalam permainan sahaja. Tak boleh beli dengan duit sebenar."}},uc=i=>!!(ce[i].shop||ce[i].crate),Ae={c:0,o:[],n:0};try{let i=JSON.parse(wn("zombi-bag")||"");i&&i.c>=0&&Array.isArray(i.o)&&(Ae={c:Math.floor(i.c),o:i.o.filter(t=>ce[t]&&uc(t)),n:Math.max(0,Math.min(3,i.n|0))})}catch{}var nu=()=>wn("zombi-bag",JSON.stringify(Ae)),Ud=()=>za.filter(i=>!uc(i)||Ae.o.includes(i)),Vn=i=>"RM "+i.toLocaleString("en-MY"),cs;try{cs=new ka({canvas:It("c"),antialias:!0,powerPreference:"high-performance"})}catch{}cs?c3():It("start").innerHTML=`<h1>Zombi, Boss!</h1><p>${Pe().nogl}</p>`;function c3(){let i=new ur,t=new un(38,1,1,400),e=new Er,n=new wr;i.add(e,n,n.target),cs.shadowMap.enabled=!0,cs.shadowMap.type=Ts,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:110}),n.shadow.bias=-.0015,n.shadow.normalBias=.04;let s={x:0,z:0,d:50,a:0,e:.9,p:null},r={x:0,z:0,d:50,a:0,e:.9},a=null,o=!1,l=!1,c=0,h=Math.min(1.75,devicePixelRatio||1),u=null,f=null,d=0,p="menu",v=!1,m=null,g=-1,_=null,T=1,w=0,P=0,E=0,x=null,A=0,F=0,D=0,G=-1,W=-1,H=[],V=new O,z=new tn,at=new xe;function q(){let b=innerWidth,R=innerHeight;cs.setPixelRatio(h),cs.setSize(b,R,!1),t.aspect=b/R;let C=b<R*.95,U=p==="menu"?.04:(R<480?98:tu||b<620?124:130)/R*2,Y=p==="menu"?.04:((b<620?104:58)+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--st"))||0))/R*2,st=C?1.12:.9;t.updateProjectionMatrix();let Z=0;for(let Lt=24;Lt<130&&!Z;Lt+=1)for(let jt=-9;jt<=9;jt+=1){Object.assign(s,{x:C?jt:0,z:C?0:jt,d:Lt,a:C?Math.PI/2:0,e:st}),ft(s);let Fe=!0;for(let Wn of[-1,1])for(let Ei of[-1,1])for(let Wi of[0,1.2])V.set(Wn*(Ke+.4),Wi,Ei*(je+.4)).project(t),(Math.abs(V.x)>.99||V.y>1-Y||V.y<-1+U)&&(Fe=!1);if(Fe){Z=1;break}}(!o||C!==s.p)&&Q(!0),s.p=C,ft(r)}function ft(b){let R=Math.cos(b.e)*b.d;t.position.set(b.x+Math.sin(b.a)*R,Math.sin(b.e)*b.d,b.z+Math.cos(b.a)*R),t.up.set(0,1,0),t.lookAt(b.x,0,b.z),t.updateMatrixWorld()}function Q(b){let{x:R,z:C,d:U,a:Y,e:st}=s;o=l=!1,c=0,b?(Object.assign(r,{x:R,z:C,d:U,a:Y,e:st}),a=null):a={x:R,z:C,d:U,a:Y+Math.round((r.a-Y)/(Math.PI*2))*Math.PI*2,e:st}}let dt=b=>(b.d=Math.max(6.5,Math.min(s.d*1.15,b.d)),b.e=Math.max(.24,Math.min(1.45,b.e)),b.x=Math.max(-Ke,Math.min(Ke,b.x)),b.z=Math.max(-je,Math.min(je,b.z)),b),At=!1,kt=document.documentElement,ae=kt.requestFullscreen||kt.webkitRequestFullscreen,rt=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),Ut=()=>rt()||navigator.standalone===!0||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;function Gt(){let b={...r},R={...s},C=innerWidth,U=innerHeight,Y=(Z,Lt)=>{let jt=Si(Z,Lt);return jt&&jt[0]>=-.6&&jt[1]>=-.6&&jt[0]<=Ke-.4&&jt[1]<=je-.4};R.e=Math.max(s.e,1.1);let st=!1;for(let Z=s.d;Z>12&&!st;Z-=1)for(let Lt=-10;Lt<=10&&!st;Lt+=1)R.d=Z,s.p?R.x=Lt:R.z=Lt,s.p?R.z=0:R.x=0,ft(R),Y(2,2)&&Y(C-2,2)&&Y(2,U-2)&&Y(C-2,U-2)&&(st=!0);ft(b),st&&(l=!0,o=!0,c=0,a={...R})}function ee(b){At=b,b?Gt():Q(),It("cam").querySelector('[data-c="f"]').setAttribute("aria-pressed",b)}function Ft(){if(Ne(),At){ee(!1),rt()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(ee(!0),!Ut())if(ae&&document.fullscreenEnabled!==!1)try{let b=ae.call(kt);b&&b.catch&&b.catch(()=>Le())}catch{Le()}else Le()}let Qt=/iPhone|iPod/.test(navigator.userAgent);function Le(){if(wn("zombi-fs")==="1")return;let b=Pe();It("fsb").innerHTML=`<b>${b.fs1}</b><p>${Qt?b.fs2:b.fs3}</p><button>OK</button>`,It("fsb").hidden=!1,It("fsb").querySelector("button").onclick=()=>{It("fsb").hidden=!0,wn("zombi-fs","1")}}for(let b of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(b,()=>{!rt()&&At&&navigator.standalone!==!0&&ee(!1),setTimeout(()=>{q(),At&&Gt()},250)});let re=b=>{if(!l){let R=Math.max(0,Math.min(1,(b.d/s.d-.22)/.6));b.e=.5+(s.e-.5)*R}},me=b=>{c=0;let R={...a||r};b(R),re(R),a=dt(R),o=!0,Ne()};addEventListener("resize",()=>{q(),Ne(),At&&p==="play"&&Gt()});function ye(b){if(f&&f.m===b&&f.l===En)return;f&&(i.remove(f.G),f.dispose()),f=Ld(Zh(1,b),Pe().base[b]),f.m=b,f.l=En,i.add(f.G);let R=f.K;i.background=new xe(R.bg),e.color.set(R.hs),e.groundColor.set(R.hg),e.intensity=R.hi,n.color.set(R.sc),n.intensity=R.si,n.position.set(...R.d)}let ct=260,Rt=xn(),Mt=Td().map(b=>new sn(b,Rt,ct)),Xt=new sn(Rd(),xn(),ct*2),Dt=new sn(Cd(),xn(),ct*2),J=new sn(new Hn(1,1),new nn({depthTest:!1,transparent:!0}),ct*2);for(let b of[...Mt,Xt,Dt])b.castShadow=!0,b.frustumCulled=!1,b.count=0,i.add(b);J.frustumCulled=!1,J.count=0,J.renderOrder=8,i.add(J);let lt=new xe("#fff");for(let b of[...Mt,J])for(let R=0;R<b.instanceMatrix.count;R++)b.setColorAt(R,lt);let pt=new sn(Qh(),xn(),30);pt.frustumCulled=!1,pt.count=0,pt.castShadow=!0,i.add(pt);let St=Pd().map((b,R)=>{let C=new sn(b,R===2||R===8?Ha():xn(),60);return C.frustumCulled=!1,C.count=0,C.castShadow=!0,i.add(C),C}),bt=260,L=new sn(new kn(.13,.13,.13),new nn,bt),pe=[];L.frustumCulled=!1,i.add(L);for(let b=0;b<bt;b++)L.setColorAt(b,lt);let Wt=0,te=(b,R,C,U,Y,st=3,Z=4,Lt=1)=>{for(let jt=0;jt<U;jt++){let Fe=Wt++%bt;pe[Fe]={x:b,y:R,z:C,vx:(Math.random()-.5)*st,vy:Math.random()*Z+1,vz:(Math.random()-.5)*st,a:.5+Math.random()*.5,s:Lt*(.6+Math.random()*.8)},L.setColorAt(Fe,at.set(Nd(Y)))}L.instanceColor.needsUpdate=!0},mt,Ot=(b,R=.12,C="triangle",U=b,Y=.1,st=0)=>{if(Ds||!mt)return;let Z=mt.createOscillator(),Lt=mt.createGain(),jt=mt.currentTime+st;Z.type=C,Z.frequency.setValueAtTime(b,jt),Z.frequency.exponentialRampToValueAtTime(Math.max(20,U),jt+R),Lt.gain.setValueAtTime(Y,jt),Lt.gain.exponentialRampToValueAtTime(.001,jt+R),Z.connect(Lt).connect(mt.destination),Z.start(jt),Z.stop(jt+R)},qt=()=>{try{mt=mt||new(window.AudioContext||window.webkitAudioContext),mt.state==="suspended"&&mt.resume()}catch{}};addEventListener("pointerdown",qt),addEventListener("keydown",qt);let $t=0,I=new Ie(new Di(1,48).rotateX(-Math.PI/2),new nn({color:"#fff",transparent:!0,opacity:.22,depthWrite:!1})),M=new Ie(new Hn(1.9,1.9).rotateX(-Math.PI/2),new nn({color:"#5dff7a",transparent:!0,opacity:.5,depthWrite:!1}));I.renderOrder=3,I.visible=M.visible=!1,i.add(I,M);let B=new sn(new Hn(1.84,1.84).rotateX(-Math.PI/2),new nn({color:"#aaffb0",transparent:!0,opacity:.2,depthWrite:!1}),Ke*je);B.visible=!1,B.frustumCulled=!1,i.add(B);let nt=ce.map((b,R)=>{let C=cc(R,0,0);return C.visible=!1,i.add(C),C}),K=b=>{let R=It("say");R.textContent=b,R.classList.remove("on"),R.offsetWidth,R.classList.add("on")},vt=[],xt=new sn(new kn(1,1,1),new nn({color:"#c8f6ff"}),160);xt.frustumCulled=!1,xt.count=0,i.add(xt);let j=0,it=new O,Et=new O;function Ht(b){let R=0;for(let C of vt)if(C.t-=b,!(C.t<=0)){it.set(...C.a);for(let U=1;U<=6&&R<160;U++){let Y=U/6,st=U<6?.28*C.w:0;Et.set(C.a[0]+(C.b[0]-C.a[0])*Y+(Math.random()-.5)*st,C.a[1]+(C.b[1]-C.a[1])*Y+(Math.random()-.5)*st,C.a[2]+(C.b[2]-C.a[2])*Y+(Math.random()-.5)*st),z.position.copy(it).add(Et).multiplyScalar(.5),z.scale.set(.055*C.w,.055*C.w,it.distanceTo(Et)+.03),z.lookAt(Et),z.updateMatrix(),xt.setMatrixAt(R++,z.matrix),it.copy(Et)}}for(;vt.length&&vt[0].t<=0;)vt.shift();xt.count=R,xt.instanceMatrix.needsUpdate=!0}let N=new Map,et=null,ht=b=>{let R=u&&u.pl.get(b);return R?R.ix:0};function _t(b){let R=cc(b.k,b.lv,ht(b.o));return R.position.set(ue(b.x),0,fe(b.y)),R.born=E,i.add(R),N.set(b.id,R),f.cover(b.x,b.y,!0),R}let wt=b=>{let R=N.get(b);R&&(i.remove(R),R.traverse(C=>C.geometry&&C.geometry!==et&&C.geometry.dispose()),N.delete(b))};function Pt(){for(let b of[...N.keys()])wt(b);for(let b of[...Mt,Xt,Dt,J,pt,...St])b.count=0;vt.length=0,g=-1,H=[],Ne(),oe()}let ie=0,gt=0,ve=(b,R,C)=>{let U=ce[b.k].r[b.lv]*1.5;for(let Y=0;Y<C;Y++){let st=Y/C*6.283,Z=Y%2?1:.55;te(ue(b.x)+Math.cos(st)*U*Z,.4,fe(b.y)+Math.sin(st)*U*Z,1,R,1.2,4,.9)}};function Kt(b){let R=Pe();for(let C of u.ev){let U=C[1];if(C[0]==="b")_t(U),b||(te(ue(U.x),.3,fe(U.y),12,["#e9e4d8","#b5533a","#fff"],4,4),Ot(300,.12,"square",200,.08)),oe();else if(C[0]==="u"){let Y=N.get(U.id)?.turn.rotation.y||0;wt(U.id);let st=_t(U);st.turn.rotation.y=Y,b||(te(ue(U.x),.6,fe(U.y),18,["#ffd23f","#fff"],4,6),[523,784].forEach((Z,Lt)=>Ot(Z,.14,"triangle",Z,.1,Lt*.08)))}else if(C[0]==="s")wt(U.id),f.cover(U.x,U.y,!1),b||te(ue(U.x),.3,fe(U.y),10,["#ffd23f"],3,5),oe();else{if(b)continue;if(C[0]==="f"){let Y=N.get(U.id);Y&&(Y.shot=E),E-$t>.07&&($t=E,[()=>Ot(620,.06,"triangle",420,.035),()=>Ot(260,.14,"sine",140,.05),()=>Ot(170,.2,"square",90,.04),()=>Ot(210,.16,"triangle",480,.05),()=>{Ot(740,.1,"sawtooth",740,.03),Ot(590,.16,"sawtooth",590,.03,.12)},()=>Ot(120+Math.random()*60,.1,"triangle",70,.02),()=>Ot(1400,.12,"sawtooth",300,.05),()=>{Ot(90,.6,"sawtooth",30,.1),Ot(1800,.08,"square",200,.04)},()=>Ot(110,.35,"square",35,.07),()=>0,()=>{Ot(620,.16,"sawtooth",980,.04),Ot(900,.14,"sawtooth",480,.03,.14)},()=>{[0,.1,.2].forEach((st,Z)=>Ot(Z===2?120:160,.14,"triangle",60,.14,st)),Ot(2400,.18,"square",1900,.018,.2)},()=>Ot(900,.18,"sawtooth",1600,.025),()=>[1568,2093,2637].forEach((st,Z)=>Ot(st,.22,"sine",st,.05,Z*.05)),()=>[0,.09,.18,.27,.36,.45].forEach((st,Z)=>Ot(95+Z%2*20,.07,"square",55,.07,st))][U.k]()),U.k===13&&ve(U,["#dff6ff","#8fdcff","#fff","#ff9ab8"],26),U.k===11&&ve(U,["#ffd23f","#e8322c","#fff"],12),U.k===10&&U.tx!==void 0&&te(ue(U.tx),.8,fe(U.ty),6,["#fff","#f08a2c","#ffd23f"],3.5,4)}else if(C[0]==="m"){let Y=N.get(U.id);Y&&(Y.shot=E),te(ue(U.x),1.9,fe(U.y),5+U.lv*3,["#ffd23f","#ffe78a","#e0a81c"],1.6,5,.9),U.o===d&&E-ie>.12&&(ie=E,Ot(1180,.07,"square",1180,.025),Ot(1570,.16,"square",1570,.025,.07))}else if(C[0]==="tp")te(ue(U),.7,fe(C[2]),8,["#e9e4d8","#fff","#8fb56a"],5,6),Ot(140,.12,"square",60,.05);else if(C[0]==="cl")te(ue(U.x),.8,fe(U.y),12,["#ffd23f","#1b2028","#d4122a"],3,4),E-$t>.07&&($t=E,Ot(520,.05,"square",180,.07),Ot(300,.12,"square",120,.07,.07));else if(C[0]==="ca"){let[Y,st]=vi(u.P,U.d);te(ue(Y),1.6,fe(st),16,["#2b1710","#d9a36c","#ff7ab0"],4,5),[700,900,700].forEach((Z,Lt)=>Ot(Z,.1,"triangle",Z*1.2,.06,Lt*.1))}else if(C[0]==="md")K(R.mad),j=.9,Ot(90,.8,"sawtooth",45,.16);else if(C[0]==="b2")te(ue(U.x)+(Math.random()-.5)*1.3,.35,fe(U.y)+(Math.random()-.5)*1.3,9,["#e0252a","#ffd23f","#fff","#ff7420"],4.5,5,.9),E-gt>.06&&(gt=E,Ot(300+Math.random()*500,.05,"square",90,.06));else if(C[0]==="h"){let Y=[["#2b7de0","#fff"],["#c9823f","#fff3dc"],["#8fa32e","#ffe08a","#a9bd3a"],0,0,["#7a5230","#fff"],0,0,["#ffd23f","#ffe08a","#8fa32e","#fff"]][U.k];Y&&te(ue(U.tx),.5,fe(U.ty),U.k===8?34:U.k===2?16:U.k===1?8:3,Y,U.k===8?8:U.k===2?5:2.5,U.k===8?7:U.k===2?5:3,U.k===2?1.3:.8),U.k===8&&(j=.5),(U.k===2||U.k===8)&&Ot(90,.22,"square",40,.09)}else if(C[0]==="z"){let Y=[ue(U.x),U.k===7?2.3:1.6,fe(U.y)];U.k===7&&(Y=[ue(C[2][0][0])+.6,9,fe(C[2][0][1])-.6]);for(let[st,Z]of C[2]){let Lt=[ue(st),.9,fe(Z)];vt.push({a:Y,b:Lt,t:U.k===7?.32:.2,w:U.k===7?2.4:1}),te(Lt[0],.9,Lt[2],U.k===7?22:5,["#bff4ff","#fff","#8ff0ff"],U.k===7?6:3,U.k===7?6:3,.8),Y=Lt}U.k===7&&(j=.35)}else if(C[0]==="k"){let[Y,st]=vi(u.P,U.d);te(ue(Y),.7,fe(st),U.k>3?50:10,["#8fb56a","#6f9450","#fffdf2","#d42a48"],U.k>3?8:3.5,U.k>3?9:5,U.k>3?1.8:1),U.k>4&&(j=.7,[60,50,40].forEach((Z,Lt)=>Ot(Z*2,.4,"square",Z,.12,Lt*.14))),E-$t>.05&&($t=E,Ot(160+Math.random()*60,.16,"sawtooth",60,.05))}else C[0]==="x"?(K(Nd(R.lose)),Ot(200,.5,"sawtooth",60,.13)):C[0]==="w"?(K(`${Bt(u.wave)} ${u.wave>29&&u.wave%5===0?R.w[u.wave/5]:u.wave%5===0?R.w[4]:u.wave%3===2?R.w[2]:u.wave===4?R.w[3]:u.wave===1?R.w[0]:u.wave===3?R.w[1]:""}`),[196,185,175].forEach((Y,st)=>Ot(Y,.3,"sawtooth",Y*.9,.08,st*.2))):C[0]==="c"?(K(R.clr),[523,659,784].forEach((Y,st)=>Ot(Y,.18,"triangle",Y,.1,st*.08))):C[0]==="j"&&v&&U!==_n?K(R.join.replace("#",U)):C[0]==="l"&&v&&K(R.left.replace("#",U))}}u.ev.length=0}let Bt=b=>En==="zh"?`\u7B2C ${b} \u6CE2`:`${Pe().wave} ${b}`;function oe(){let b=0;if(u&&g>=0)for(let R=0;R<je;R++)for(let C=0;C<Ke;C++)Nr(u,C,R)&&(z.position.set(ue(C),.07,fe(R)),z.rotation.set(0,0,0),z.scale.setScalar(1),z.updateMatrix(),B.setMatrixAt(b++,z.matrix));B.count=b,B.visible=b>0,B.instanceMatrix.needsUpdate=!0,nt.forEach((R,C)=>R.visible=!1),I.visible=M.visible=!1,x=null}function Ye(b,R,C){o=!1,Pt(),ye(R);for(let U=0;U<je;U++)for(let Y=0;Y<Ke;Y++)f.cover(Y,U,!1);u=Zh(b,R,C),P=0,w=0,G=-1,W=-1,p="play",At&&setTimeout(()=>At&&p==="play"&&Gt(),60),T=v?1:Se,Me=T,Yt=0,Vi(),q(),he()}function Tn(){v=!1,Br(),d=1,Ye(1+Math.floor(Math.random()*1e9),zi,Or),sc(u,1,["j",_n]),Kt()}let Br=()=>$n({t:"out"}),$n=b=>{m&&m.readyState===1&&m.send(JSON.stringify(b))},Hi=b=>{u&&(v?$n({t:"c",c:b}):(sc(u,d,b),Kt()))},Mi=!1,hs=1500,An=null,us=null,kr=()=>$n({t:"in",n:_n,map:zi,df:Or});function zr(){let b;try{if(location.protocol==="file:")throw 0;b=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/zombi-ws")}catch{return}m=b,b.onopen=()=>{hs=1500,Mi&&(Mi=!1,kr())},b.onclose=()=>{m===b&&(m=null,An=null,Gi.lost(),Ns(),v&&p==="play"&&(K(Pe().lost),setTimeout(()=>{v&&p==="play"&&ds(Pe().lost)},1800)),setTimeout(zr,hs),hs=Math.min(2e4,hs*1.7))},b.onmessage=R=>{let C;try{C=JSON.parse(R.data)}catch{return}if(m===b&&(C.t==="on"&&(An=C.q,us=C.l,Ns()),!(Gi.got(C)||!v)))if(C.t==="start"){d=C.id,_n=C.n,Ye(C.seed,C.map,C.df),C.tick>200&&K(Pe().catch);for(let[U,Y]of C.log)H.push([U,Y]);w=C.tick}else if(C.t==="sp"){let U=T;T=C.v,!Yt&&U!==T&&Me===U&&(Me=T),p==="play"&&(U!==T?K(Pe().spd+" x"+T):Yt&&Yt!==T&&K(Pe().vts.replace("#","x"+Yt).replace("@",C.c[Yt-1]))),Yt=0,Ge()}else C.t==="k"&&u&&p!=="menu"&&(C.c&&H.push([w,C.c]),w=C.k)}}function fs(){v=!0,m&&m.readyState===1?kr():(Mi=!0,Os(Pe().catch),setTimeout(()=>{Mi&&(Mi=!1,ds(Pe().lost))},7e4))}function Ns(){document.querySelectorAll("#start .lvl button").forEach((b,R)=>{let C=b.querySelector("em"),U=An&&us?us[zi][R]:0;C.textContent=U?Pe().here.replace("#",U):"",C.hidden=!U}),document.querySelectorAll("#start .maps button").forEach(b=>{let R=+b.dataset.n,C=b.querySelector("small"),U=An?An[R][0]:0;C.textContent=An?U?Pe().here.replace("#",U):Pe().empty:"",C.className=U?"yes":""})}let Gi=Dd({lang:()=>En,tell:b=>$n({...b,t:"say"}),ping:()=>Ot(900,.06,"sine",1200,.04),name(){return It("nick")&&p==="menu"&&(_n=It("nick").value.trim(),_n||(_n="Jiran"+Math.floor(10+Math.random()*90),It("nick").value=_n),wn("qs-nick",_n)),_n}}),Us=()=>ds(Pe().lost);function ds(b){p==="play"&&Ga(),v=!1,Mi=!1,Br(),u=null,o=!1,Pt();for(let R=0;R<je;R++)for(let C=0;C<Ke;C++)f.cover(C,R,!1);p="menu",It("pl").innerHTML=It("pl")._h="",ye(zi),Os(typeof b=="string"?b:""),Vi(),q()}function Vi(){It("store").hidden=!0,Gi.show(p==="menu"),document.body.className=p,It("fsb").hidden=!0,It("start").hidden=p!=="menu",It("end").hidden=p!=="end";for(let b of["top","shop","tip","cam"])It(b).hidden=p!=="play"}function Fs(b,R){for(let C=0;C<b;C++){for(;H.length&&H[0][0]<=u.tick;)for(let[U,Y]of H.shift()[1])sc(u,U,Y);if(bd(u),R||Kt(),u.st==="win"||u.st==="over")break}R&&Kt(!0)}function fc(b){if(v){let R=w-u.tick;if(R>30*T){Fs(Math.min(R-2,900),!0),P=0;return}P+=b*os*T*(R>5*T?1.25:R<2*T?.8:1);let C=Math.min(Math.floor(P),R);C>0&&(P-=C,Fs(C)),P>1&&(P=1)}else{P+=Math.min(b,.25)*os*T;let R=Math.floor(P);P-=R,Fs(R)}v&&u.wave!==W&&(W=u.wave,$n({t:"w",w:u.wave}))}function Ga(){if(!u||u.paid)return 0;let b=u.pl.get(d);if(!b)return 0;let R=u.st==="win",C=(R?Oi[u.df].win:0)+Math.max(0,u.wave-(R||u.st==="prep"?0:1)-b.jw)*20;return u.paid=1,C&&(Ae.c+=C,nu()),C}let ps="menu",si=()=>za.filter(b=>uc(b)&&!Ae.o.includes(b)),S=()=>{let b=si(),R=b.some(Y=>!ce[Y].crate),C=b.some(Y=>ce[Y].crate),U=Ae.n>2?100:50;return{c:Ae.n>2?0:40,b:Ae.n>2?0:10,h:R?C?U*.9:U:0,r:C?R?U*.1:U:0}};function k(){let b=S(),R=Math.random()*100;if(R<b.c)return{c:300};if(R<b.c+b.b)return{c:1200};if(R>=100-b.r)return{k:si().find(st=>ce[st].crate)};let C=si().filter(st=>!ce[st].crate),U=C.map(st=>1/ce[st].shop),Y=Math.random()*U.reduce((st,Z)=>st+Z,0);for(let st=0;st<C.length;st++)if((Y-=U[st])<=0)return{k:C[st]};return{k:C[C.length-1]}}function tt(){let b=hc[En],R=Pe(),C=S(),U=!si().length,Y=(st,Z)=>Z?`<li><b>${+Z.toFixed(1)}%</b> ${st}</li>`:"";return`<div class="crt"><div class="it"><img src="${zt}" alt=""><div><b>${b.n}</b><p>${U?b.all:Ae.n>2?b.sure:b.d}</p></div>${U?"":`<button id="cb" ${Ae.c<yi?"disabled":""}>${Vn(yi)}<small>${Ae.c<yi?R.need.replace("#",(yi-Ae.c).toLocaleString("en-MY")):R.buy}</small></button>`}</div>${U?"":`<p class="od">${b.o}</p><ul>${Y(b.h,C.h)}${Y(R.tw[14],C.r)}${Y(Vn(300),C.c)}${Y(Vn(1200),C.b)}</ul><p class="sm">${b.play}</p>`}</div>`}let X=0;function $(){if(X||Ae.c<yi||!si().length)return;let b=hc[En],R=Pe(),C=k();Ae.c-=yi,C.c?(Ae.c+=C.c,Ae.n=Math.min(3,Ae.n+1)):(Ae.o.push(C.k),Ae.n=0),nu(),X=1;let U=It("store");U.innerHTML=`<h2>${b.n}</h2><div class="opn ${ki?"":"shake"}"><img src="${zt}" alt=""></div><p class="res" role="status">${b.op}</p>`,U.scrollTop=0,ki||[0,.22,.44,.66,.88].forEach((Y,st)=>Ot(110+st*22,.1,"square",70,.07,Y)),setTimeout(()=>{if(X=0,U.hidden)return;let Y=C.k!==void 0,st=Y&&ce[C.k].crate,Z=["#ffd23f","#e8413c","#36b37e","#2b7de0","#ff7ab0"];U.innerHTML=`<h2>${st?b.rare:b.n}</h2><div class="opn got">${ki?"":Array.from({length:22},(jt,Fe)=>`<i style="--a:${Fe*16.4}deg;--r:${80+Fe%4*22}px;background:${Z[Fe%5]}"></i>`).join("")}${Y?`<img src="${Ct[C.k]}" alt="">`:`<strong>${Vn(C.c)}</strong>`}</div><p class="res" role="status">${Y?b.got.replace("#",R.tw[C.k]):(C.c>yi?b.big:b.cash).replace("#",Vn(C.c))}</p>${Y?`<p class="rd">${R.td[C.k]}</p>`:""}<p class="wal">${Vn(Ae.c)}</p>${Ae.n>2&&si().length?`<p class="rd"><b>${b.sure}</b></p>`:""}<div class="row">${si().length&&Ae.c>=yi?`<button id="cb">${b.more} (${Vn(yi)})</button>`:""}<button id="cs">${b.bk}</button></div>`,It("cb")&&(It("cb").onclick=$);let Lt=ps;It("cs").onclick=()=>{Nt(),ps=Lt},(Y||C.c>yi?[523,659,784,1047,...st?[1319,1568]:[]]:[392,440]).forEach((jt,Fe)=>Ot(jt,.24,"triangle",jt,.12,Fe*.09))},ki?300:1150)}function Nt(){let b=Pe();Ct||se(),ps=p==="end"?"end":"menu",It("store").innerHTML=`<h2>${b.sh}</h2><p class="wal">${Vn(Ae.c)}</p><p id="sn" role="status"></p><p class="sm">${b.sh1}</p>${tt()}<div id="sl">${za.map(R=>[ce[R],R]).map(([R,C])=>R.shop?`<div class="it"><img src="${Ct[C]}" alt=""><div><b>${b.tw[C]}</b><p>${b.td[C]} ${b.ig.replace("#",R.c[0])}</p></div>${Ae.o.includes(C)?`<span class="own">${b.own}</span>`:`<button data-b="${C}" ${Ae.c<R.shop?"disabled":""}>${Vn(R.shop)}<small>${Ae.c<R.shop?b.need.replace("#",(R.shop-Ae.c).toLocaleString("en-MY")):b.buy}</small></button>`}</div>`:"").join("")}</div><p class="sm">${b.dev}</p><div class="row"><button id="bk">${b.back}</button></div>`,It("store").hidden=!1,It("start").hidden=It("end").hidden=!0,Gi.show(!1),It("cb")&&(It("cb").onclick=$),It("bk").onclick=()=>{It("store").hidden=!0,ps==="menu"&&Os(),Vi(),ps==="end"&&It("ew")&&(It("ew").textContent=`${b.sh}: ${Vn(Ae.c)}`)},It("sl").onclick=R=>{let C=R.target.closest("[data-b]");if(!C)return;let U=+C.dataset.b;Ae.c<ce[U].shop||Ae.o.includes(U)||(Ae.c-=ce[U].shop,Ae.o.push(U),nu(),Nt(),It("sn").textContent=b.bought.replace("#",b.tw[U]),It("store").scrollTop=0,[523,659,784,1047].forEach((Y,st)=>Ot(Y,.2,"triangle",Y,.12,st*.08)))}}function Zt(){if(p==="end")return;let b=Ga();p="end",g=-1,oe(),Ne();let R=Pe(),C=u.st==="win",U=+wn("zombi-best-"+u.map+u.df)||0;u.wave>U&&wn("zombi-best-"+u.map+u.df,u.wave),v&&$n({t:"w",w:u.wave,over:1}),It("end").innerHTML=`<h2 style="${C?"":"color:var(--r)"}">${C?R.win:R.over}</h2><p><b>${C?R.win2:R.over2}</b></p><p>${R.map[u.map]}, ${R.dn[u.df]}. ${R.st.replace("@",u.wave).replace("#",u.kills)}</p>${u.pl.size>1?`<p>${[...u.pl.values()].sort((jt,Fe)=>Fe.k-jt.k).map(jt=>`<b style="color:${lc[jt.ix]}">${eu(jt.n)}</b> ${jt.k}`).join(" &nbsp; ")}</p>`:""}${b?`<p class="wal">${R.got.replace("#",b)}</p>`:""}<p class="sm">${R.best.replace("#",Math.max(U,u.wave))}</p><div class="row"><button class="go" id="ag">${R.again}</button><button id="sh">${R.share}</button><button id="ew">${R.sh}: ${Vn(Ae.c)}</button><button id="mu">${R.menu}</button></div>`,It("ew").onclick=Nt;let Y=v,st=u.map,Z=u.wave,Lt=u.df;It("ag").onclick=()=>Y?fs():Tn(),It("mu").onclick=()=>ds(),It("sh").onclick=async()=>{let jt=R.msg.replace("#",R.map[st]+" ("+R.dn[Lt]+")").replace("@",Z)+" "+location.origin+"/zombi";try{navigator.share?await navigator.share({text:jt}):(await navigator.clipboard.writeText(jt),It("sh").textContent=R.copied)}catch(Fe){Fe.name!=="AbortError"&&open("https://wa.me/?text="+encodeURIComponent(jt),"_blank","noopener")}},(C?[523,659,784,1047]:[300,260,220,160]).forEach((jt,Fe)=>Ot(jt,.35,C?"triangle":"sawtooth",jt,.12,Fe*.16)),Vi(),q()}let Ct=null,zt="";function se(){let b=new ur,R=new un(30,58/54,.1,30),C=new Er("#fff","#998",2.2),U=new wr("#fff",2.2);U.position.set(3,5,4),b.add(C,U);let Y=new ka({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Y.setSize(116,108),Ct=ce.map((st,Z)=>{let Lt=cc(Z,0,0);return Lt.turn.rotation.y=Z===2?2.3:Z===8?.9:Z===11?.75:Z===14?1.25:.5,b.add(Lt),R.position.set(2.1,2.9,4.6),R.lookAt(0,Z===1||Z===3?1.02:Z===7?1.15:Z===6||Z===12||Z===13||Z===10?1:.82,0),Y.render(b,R),b.remove(Lt),Y.domElement.toDataURL()});{let st=Id();st.rotation.y=-.5,b.add(st),Y.setSize(232,216),R.position.set(0,2,4.2),R.lookAt(0,.58,0),Y.render(b,R),zt=Y.domElement.toDataURL()}Y.dispose(),Y.forceContextLoss&&Y.forceContextLoss()}function he(){let b=Pe();Ct||se(),It("shop").innerHTML=Ud().map(R=>`<button data-k="${R}"><img src="${Ct[R]}" alt=""><b>${b.tw[R]}</b><i>RM ${ce[R].c[0]}</i></button>`).join("")+za.map(R=>uc(R)&&!Ae.o.includes(R)?`<button class="lock" data-l="${R}"><img src="${Ct[R]}" alt=""><b>${b.tw[R]}</b><i><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/><rect x="1.5" y="7" width="11" height="8" rx="2" fill="#fff"/></svg>${ce[R].crate?hc[En].tag:b.sh}</i></button>`:"").join(""),It("shop").classList.add("many"),It("quit").textContent=b.quit,It("mute").textContent=Ds?b.soff:b.son,It("nx").textContent=b.next,[...It("cam").children].forEach((R,C)=>{R.title=b.cam[C],R.setAttribute("aria-label",b.cam[C])}),Ge()}let Me=1,Yt=0,Se=1;function Ge(){for(let b of It("spd").children){let R=+b.dataset.v;b.setAttribute("aria-pressed",R===T),b.classList.toggle("mine",v&&R===Me&&Me!==T),b.title=Pe().spd+" x"+R}}new ResizeObserver(()=>document.documentElement.style.setProperty("--tb",It("top").getBoundingClientRect().bottom+6+"px")).observe(It("top")),It("shop").addEventListener("wheel",b=>{b.deltaY&&!b.shiftKey&&(It("shop").scrollLeft+=b.deltaY,b.preventDefault())},{passive:!1}),It("shop").onclick=b=>{let R=b.target.closest("button");if(!R||!u)return;if(R.dataset.l){let U=+R.dataset.l;ce[U].crate?K(hc[En].lk.replace("#",Pe().tw[U])):K(Pe().lk.replace("#",Pe().tw[U]).replace("@",Vn(ce[U].shop))),R.blur();return}let C=+R.dataset.k;if(Ne(),De(C)){K(Pe().mx.replace("#",ce[C].max)),g=-1,oe(),R.blur();return}g=g===C?-1:C,oe(),R.blur()};function Be(){let b=Pe(),R=u.pl.get(d),C=R?Math.floor(R.m):0;It("lv").innerHTML=`<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 17L2 9a5 5 0 1 1 8-6 5 5 0 1 1 8 6z" fill="#ff5f6a"/></svg>${u.lives}`,It("lv").title=b.life,It("mn").textContent="RM "+C;let U=u.st==="prep",Y=Math.ceil(u.tm/os);It("wv").innerHTML=`${Bt(U?u.wave+1:u.wave)}<small>/${Oi[u.df].wv}</small>`,It("nx").hidden=!U,U&&(It("nx").textContent=`${b.next} (${Y})`);for(let Lt of It("shop").children){if(Lt.dataset.l)continue;let jt=+Lt.dataset.k;Lt.className=(g===jt?"on ":"")+(C<ce[jt].c[0]||De(jt)?"no":"")}let st=g>=0?`${b.tw[g]}: ${b.td[g]} ${b.t1}`:u.t.length?!o&&u.wave<2?tu?b.g1:b.g2:"":b.t0;It("tip").hidden=p!=="play"||!st,It("tip").textContent!==st&&(It("tip").textContent=st);let Z=`<span style="border-color:${["#5dea6a","#ffd23f","#ff5050"][u.df]}">${b.dn[u.df]}</span>`+(v?[...u.pl.values()].filter(Lt=>!Lt.off).map(Lt=>`<span style="border-color:${lc[Lt.ix]}">${eu(Lt.n)}</span>`).join(""):"");if(It("pl")._h!==Z&&(It("pl")._h=Z,It("pl").innerHTML=Z),_){let Lt=u.t.find(jt=>jt.id===_);if(!Lt)Ne();else if(It("pu")){let jt=ce[Lt.k].c[Lt.lv+1];It("pu").disabled=Lt.lv>1||C<jt}}}let De=b=>!!ce[b].max&&u.t.filter(R=>R.k===b&&R.o===d).length>=ce[b].max;function Ne(){_=null,It("pan").hidden=!0,g<0&&(I.visible=!1)}function Jt(b){N.get(b.id)&&(Ne(),l=!0,o=!0,a=dt({x:ue(b.x),z:fe(b.y),d:t.aspect<1?11:7.5,a:r.a,e:.42}),c=1)}function on(b){let R=Pe(),C=It("pan"),U=b.o===d,Y=ce[b.k].c[b.lv+1];_=b.id,C.innerHTML=`<b>${R.tw[b.k]}</b><p>${U?R.td[b.k]:R.other+eu(u.pl.get(b.o)?.n||"")}</p>${U?`<div class="row"><button id="pu">${b.lv>1?R.max:`${R.up}<br>RM ${Y}`}</button><button id="ps">${R.sell}<br>RM ${Math.floor(b.sp*.7)}</button></div>`:""}<button id="pk">${R.look}</button>`,C.hidden=!1,It("pk").onclick=()=>Jt(b),V.set(ue(b.x),1.6,fe(b.y)).project(t);let st=(V.x+1)/2*innerWidth,Z=(1-V.y)/2*innerHeight;C.style.left=Math.max(6,Math.min(innerWidth-226,st-110))+"px",C.style.top=(Z>220?Math.max(6,Z-C.offsetHeight-24):Math.min(innerHeight-C.offsetHeight-8,Z+50))+"px",I.position.set(ue(b.x),.09,fe(b.y)),I.scale.setScalar(ce[b.k].r[b.lv]*2),I.visible=!0,U&&(It("pu").onclick=()=>{Hi(["u",b.id]),Ne()},It("ps").onclick=()=>{Hi(["s",b.id]),Ne()})}let Re=new Aa,ri=new Fn(new O(0,1,0),0),en=new yt,bi=(b,R=0)=>{en.set(b.clientX/innerWidth*2-1,1-b.clientY/innerHeight*2),Re.setFromCamera(en,t),ri.constant=-R;let C=Re.ray.intersectPlane(ri,new O);return C?[C.x/2+(Ke-1)/2,C.z/2+(je-1)/2]:null};function Ln(b){if(!u||g<0)return;let R=bi(b);if(nt.forEach((st,Z)=>st.visible=!1),!R||R[0]<-.5||R[1]<-.5||R[0]>Ke-.5||R[1]>je-.5){I.visible=M.visible=!1,x=null;return}let C=Math.round(R[0]),U=Math.round(R[1]);if(!Nr(u,C,U)){let st=9;for(let Z=-1;Z<2;Z++)for(let Lt=-1;Lt<2;Lt++)if(Nr(u,C+Z,U+Lt)){let jt=(C+Z-R[0])**2+(U+Lt-R[1])**2;jt<st&&jt<.95&&(st=jt,x=[C+Z,U+Lt])}st<9&&([C,U]=x)}let Y=Nr(u,C,U);x=Y?[C,U]:null,M.material.color.set(Y?"#5dff7a":"#ff4d4d"),M.position.set(ue(C),.1,fe(U)),M.visible=!0,I.visible=Y,Y&&(I.position.set(ue(C),.09,fe(U)),I.scale.setScalar(ce[g].r[0]*2),nt[g].position.set(ue(C),0,fe(U)),nt[g].visible=!0)}let Rn=It("c"),be=0,ke=new Map,Je=null,Ue=!1,Xe=0,Dn=()=>{let[b,R]=[...ke.values()];return{x:(b.x+R.x)/2,y:(b.y+R.y)/2,d:Math.max(20,Math.hypot(b.x-R.x,b.y-R.y)),r:Math.atan2(R.y-b.y,R.x-b.x)}},Si=(b,R)=>bi({clientX:b,clientY:R}),Od=(b,R,C,U)=>{let Y=Si(b,R),st=Si(C,U);Y&&st&&(r.x+=Math.max(-4,Math.min(4,(Y[0]-st[0])*2)),r.z+=Math.max(-4,Math.min(4,(Y[1]-st[1])*2)))},iu=(b,R,C)=>{let U=Si(R,C);r.d*=b,re(r),dt(r),ft(r);let Y=Si(R,C);U&&Y&&(r.x+=(U[0]-Y[0])*2,r.z+=(U[1]-Y[1])*2)},Va=()=>{dt(r),ft(r),o=!0,a=null};Rn.addEventListener("pointerdown",b=>{if(!(p!=="play"||!u)){b.preventDefault();try{Rn.setPointerCapture(b.pointerId)}catch{}if(ke.set(b.pointerId,{x:b.clientX,y:b.clientY}),c=0,Ne(),ke.size>1){Ue=!0,be=0,Je=Dn(),g>=0&&oe();return}Ue=!1,Xe=b.button,be=Xe===0?1:0,Je={x:b.clientX,y:b.clientY,go:!1},g>=0&&be&&Ln(b)}}),Rn.addEventListener("pointermove",b=>{if(p!=="play")return;let R=ke.get(b.pointerId);if(!R){g>=0&&b.pointerType==="mouse"&&Ln(b);return}let C=R.x,U=R.y;if(R.x=b.clientX,R.y=b.clientY,ke.size===2){let Y=Dn(),st=Je;if(Je=Y,!st||st.r===void 0)return;iu(st.d/Y.d,Y.x,Y.y);let Z=Y.r-st.r;Z=Math.atan2(Math.sin(Z),Math.cos(Z));let Lt=Si(Y.x,Y.y);if(r.a+=Z,Lt){let Fe=ue(Lt[0]),Wn=fe(Lt[1]),Ei=Math.cos(Z),Wi=Math.sin(Z),ms=r.x-Fe,Wa=r.z-Wn;r.x=Fe+ms*Ei+Wa*Wi,r.z=Wn-ms*Wi+Wa*Ei}let jt=Y.y-st.y;Math.abs(jt)>.4&&(l=!0,r.e+=jt*.0075),Va();return}if(!Ue){if(Xe===2||Xe===1){r.a-=(b.clientX-C)*.008,r.e+=(b.clientY-U)*.006,l=!0,Va();return}if(g>=0){Ln(b);return}!Je.go&&Math.hypot(b.clientX-Je.x,b.clientY-Je.y)>(b.pointerType==="mouse"?6:12)&&(Je.go=!0,be=0),Je.go&&(Od(C,U,b.clientX,b.clientY),Va())}});let su=b=>{ke.delete(b.pointerId),ke.size<2&&(Je=ke.size?{go:!0}:null)};Rn.addEventListener("wheel",b=>{p==="play"&&(b.preventDefault(),Ne(),iu(Math.exp(Math.max(-60,Math.min(60,b.deltaY))*.0022),b.clientX,b.clientY),Va())},{passive:!1}),Rn.addEventListener("contextmenu",b=>b.preventDefault());for(let b of["gesturestart","gesturechange"])addEventListener(b,R=>R.preventDefault());addEventListener("pointercancel",b=>{su(b),be=0}),addEventListener("pointerup",b=>{if(su(b),Ue){ke.size||(Ue=!1),be=0;return}if(!be||b.target!==Rn){be=0;return}if(be=0,p!=="play"||!u)return;{let Z=g>=0&&bi(b,.5),Lt=Z&&u.occ.get(Math.round(Z[0])+","+Math.round(Z[1]));if(Lt){g=-1,oe(),on(Lt);return}}if(g>=0){if(De(g)){K(Pe().mx.replace("#",ce[g].max)),g=-1,oe();return}if(Ln(b),!x){K(Pe().bad);return}let Z=u.pl.get(d);if(!Z||Z.m<ce[g].c[0]){K(Pe().poor),Ot(140,.15,"square",100,.08);return}Hi(["b",g,...x]),v?Z.m<ce[g].c[0]*2&&(g=-1):Z.m<ce[g].c[0]&&(g=-1),oe();return}let R=null,C=34**2,U=tu?44**2:30**2;for(let Z of u.z){let[Lt,jt]=vi(u.P,Z.d);V.set(ue(Lt),.8*Bi[Z.k].z,fe(jt)).project(t);let Fe=((V.x+1)/2*innerWidth-b.clientX)**2+((1-V.y)/2*innerHeight-b.clientY)**2;Fe<U&&(!R||Fe<C)&&(C=Fe,R=Z)}let Y=bi(b,.5),st=Y&&u.occ.get(Math.round(Y[0])+","+Math.round(Y[1]));if(st&&(!R||C>18**2)){on(st);return}R&&(Hi(["h",R.id]),Ot(330,.08,"triangle",200,.06))}),It("cam").onclick=b=>{let R=b.target.closest("button");if(!R)return;let C=R.dataset.c;C==="f"?Ft():C==="h"?At?ee(!1):Q():me(U=>{C==="+"&&(U.d*=.72),C==="-"&&(U.d*=1.38),C==="r"&&(U.a+=Math.PI/4),C==="t"&&(l=!0,U.e=U.e>1.05?.8:U.e>.6?.38:1.27)}),R.blur()},addEventListener("keydown",b=>{if(b.target.tagName==="INPUT"||p!=="play")return;let R={q:Y=>Y.a+=.4,e:Y=>Y.a-=.4,"+":Y=>Y.d*=.8,"=":Y=>Y.d*=.8,"-":Y=>Y.d*=1.25,t:Y=>{l=!0,Y.e=Y.e>1.05?.8:Y.e>.6?.38:1.27}}[b.key.toLowerCase()];if(R)return me(R);if(b.key==="0")return Q();let C=+b.key,U=Ud();C>=1&&C<=U.length?(g=g===U[C-1]?-1:U[C-1],Ne(),oe()):b.key==="Escape"?(g=-1,Ne(),oe()):b.key===" "&&b.target.tagName!=="BUTTON"&&(b.preventDefault(),Hi(["n"]))}),It("nx").onclick=b=>{Hi(["n"]),b.currentTarget.blur()},It("spd").onclick=b=>{let R=b.target.closest("button");if(!R)return;let C=+R.dataset.v;R.blur(),v?(Me=C,$n({t:"sp",v:C}),C!==T&&(Yt=C)):T=Se=C,Ge()},It("quit").onclick=()=>ds(),It("mute").onclick=b=>{Ds=!Ds,wn("siap-mute",Ds?"1":"0"),b.currentTarget.textContent=Ds?Pe().soff:Pe().son,b.currentTarget.blur()};function Os(b){let R=Pe();document.documentElement.lang=En==="zh"?"zh-Hans":En,It("start").innerHTML=`<nav aria-label="Language">${[["zh","\u4E2D\u6587"],["en","English"],["ms","Melayu"]].map(([Y,st])=>`<button data-l="${Y}" aria-pressed="${Y===En}">${st}</button>`).join("")}</nav><h1>Zombi, Boss!</h1><div class="ln"><p class="onl"></p><button type="button" id="wb">${R.sh}: ${Vn(Ae.c)}</button></div><p class="sub"><b>${R.sub}</b></p>${b?`<p role="alert"><b>${b}</b></p>`:""}<form id="f"><label for="nick">${R.nm}</label><input id="nick" maxlength="10" autocomplete="off" placeholder="${R.ph}"><span class="lb">${R.mp}</span><div class="trk maps">${[3,0,1,2].map(Y=>[R.map[Y],Y]).map(([Y,st])=>`<button type="button" data-n="${st}" aria-pressed="${st===zi}">${Y}<small></small></button>`).join("")}</div><span class="lb">${R.dl}</span><div class="trk lvl">${R.dn.map((Y,st)=>`<button type="button" data-d="${st}" aria-pressed="${st===Or}">${Y}<small>${R.wv.replace("#",Oi[st].wv)}</small><small>${R.dw.replace("#",Oi[st].win.toLocaleString("en-MY"))}</small><em hidden></em></button>`).join("")}</div><div class="row"><button class="go">${R.co}</button><button type="button" id="so">${R.solo}</button></div></form><p class="sm"><b>${R.how}</b></p><p class="sm">${R.info}</p>`,It("nick").value=_n,It("wb").onclick=()=>{C(),Nt()},It("start").querySelector(".lvl").onclick=Y=>{let st=Y.target.closest("button");st&&(Or=+st.dataset.d,wn("zombi-level",Or),st.parentNode.querySelectorAll("button").forEach(Z=>Z.setAttribute("aria-pressed",Z===st)))},Gi.refresh(),Ns();let C=()=>{_n=It("nick").value.trim(),wn("qs-nick",_n)},U=()=>{C(),_n||(_n="Jiran"+Math.floor(10+Math.random()*90))};It("start").querySelector("nav").onclick=Y=>{let st=Y.target.closest("button");st&&(C(),En=st.dataset.l,wn("qs-lang",En),ye(zi),Os())},It("start").querySelector(".maps").onclick=Y=>{let st=Y.target.closest("button");st&&(C(),zi=+st.dataset.n,ye(zi),Os())},It("f").onsubmit=Y=>{Y.preventDefault(),U(),It("nick").blur(),fs()},It("so").onclick=()=>{U(),Tn()}}let dc=new dn;function Bd(b){let R=Mt.map(()=>0),C=0,U=0;dc.copy(t.quaternion);for(let Z of u.z){if(C>=ct*2-2)break;let Lt=Z.pd+(Z.d-Z.pd)*b,[jt,Fe,Wn,Ei]=vi(u.P,Math.max(0,Lt)),Wi=Bi[Z.k].z*(Z.k>3?.86:.98),ms=Lt*(Z.k===1?9:7)/Bi[Z.k].z+Z.id,Wa=Z.stun>0,au=ue(jt-Ei*Z.o*.5),ou=fe(Fe+Wn*Z.o*.5),zd=Math.atan2(Wn,Ei),Hd=Math.abs(Math.sin(ms))*.07*Wi,Gd=Z.ice>0?0:Wa?Math.sin(E*30)*.12:Math.sin(ms)*.09;z.position.set(au,Hd,ou),z.rotation.set(.1,zd,Gd,"YXZ"),z.scale.setScalar(Wi),z.updateMatrix(),Mt[Z.k].setMatrixAt(R[Z.k],z.matrix),Mt[Z.k].setColorAt(R[Z.k]++,at.set(Z.ice>0?"#7fd4ff":Z.hit?"#ff7a7a":Z.mad?"#ffa08a":Z.slow?"#e0b27a":"#ffffff"));let lu=z.matrix.clone();for(let ai of[-1,1])z.position.set(ai*.13,.56,0),z.rotation.set(Math.sin(ms)*.7*ai,0,0),z.scale.setScalar(1),z.updateMatrix(),Xt.setMatrixAt(C,z.matrix.premultiply(lu)),z.position.set(ai*(Z.k===2?.44:Z.k===7?.5:Z.k>3?.4:.28),1.08,.04),z.rotation.set(-1.45+Math.sin(ms*.7+ai)*.22,0,ai*.12),z.scale.setScalar(Z.k===2?1.5:1),z.updateMatrix(),Dt.setMatrixAt(C++,z.matrix.premultiply(lu));if(Z.hp<Z.mx||Z.k>3){let ai=Math.max(0,Z.hp/Z.mx),pc=Z.k===7?3.4:Z.k>4?2.6:Z.k===4?1.9:.9;for(let Xa of[0,1])z.position.set(au,Wi*2.05+.12,ou),z.quaternion.copy(dc),z.scale.set(Xa?pc*ai:pc+.08,Xa?.1:.18,1),Xa&&(V.set(-(pc*(1-ai))/2,0,.01).applyQuaternion(dc),z.position.add(V)),z.updateMatrix(),J.setMatrixAt(U,z.matrix),J.setColorAt(U++,at.set(Xa?ai>.5?"#5dea6a":ai>.25?"#ffd23f":"#ff5050":"#14263a"))}}Mt.forEach((Z,Lt)=>{Z.count=R[Lt],Z.instanceMatrix.needsUpdate=!0,Z.instanceColor.needsUpdate=!0}),Xt.count=Dt.count=C,Xt.instanceMatrix.needsUpdate=Dt.instanceMatrix.needsUpdate=!0,J.count=U,J.instanceMatrix.needsUpdate=J.instanceColor.needsUpdate=!0;let Y=St.map(()=>0);for(let Z of u.p){let Lt=Z.k;if(Y[Lt]>=60)continue;let jt=Math.min(1,(Z.a+b)/Z.n),Fe=Lt===12?2.2:Lt===2?3.2:Lt===8?3.6:Lt===5?0:.5,Wn=Lt===5?5:1.15;z.position.set(ue(Z.x+(Z.tx-Z.x)*jt),Wn+(.6-Wn)*jt+Math.sin(jt*Math.PI)*Fe,fe(Z.y+(Z.ty-Z.y)*jt)),z.rotation.set(E*(Lt===0?16:6),E*9,0),z.scale.setScalar(Lt===2?.75+Z.l*.15:Lt===8?1.5+Z.l*.25:Lt===5?1.1:Lt===1?.9:Lt===12?1.5:1.15),z.updateMatrix(),St[Lt].setMatrixAt(Y[Lt]++,z.matrix)}St.forEach((Z,Lt)=>{Z.count=Y[Lt],Z.instanceMatrix.needsUpdate=!0});let st=0;for(let Z of u.tp){if(st>=30)break;let Lt=Z.pd+(Z.d-Z.pd)*b,[jt,Fe,Wn,Ei]=vi(u.P,Math.max(0,Lt));z.position.set(ue(jt),Math.abs(Math.sin(E*16))*.16,fe(Fe)),z.rotation.set(Math.sin(E*16)*.14,Math.atan2(-Wn,-Ei),0,"YXZ"),z.scale.setScalar(1.15+Z.l*.2),z.updateMatrix(),pt.setMatrixAt(st++,z.matrix),!ki&&Math.random()<.35&&te(ue(jt),.15,fe(Fe),1,["#e9e4d8","#c9ccd0"],1.5,2,.8)}pt.count=st,pt.instanceMatrix.needsUpdate=!0}function kd(b){for(let R of u.t){let C=N.get(R.id);if(!C)continue;let U=E-(C.shot??-9),Y=Math.min(1,(E-C.born)*5);if(C.scale.setScalar(.92*(Y<1?.4+Y*.75-Math.max(0,Y-.8)*.75:1)),(R.k<3||R.k===6||R.k===8||R.k===10||R.k===12)&&R.tx!==void 0){let Z=Math.atan2(R.tx-R.x,R.ty-R.y)-C.turn.rotation.y;Z=Math.atan2(Math.sin(Z),Math.cos(Z)),C.turn.rotation.y+=Z*Math.min(1,b*12)}if(C.swing&&(C.swing.rotation.x=U<.25?-.9+U*9:-.9+Math.max(0,1.35-(U-.25)*4)),C.drum&&(C.drum.rotation.x=U<.3?.25-U*.8:Math.sin(E*2+R.id)*.05),C.arm&&(C.arm.rotation.x=U<.18?-U*9:-Math.max(0,1.6-(U-.18)*2.2),C.ammo.visible=U>.9),C.roti){C.roti.rotation.y+=b*(U<.6?22:5);let st=U<.5?Math.sin(U/.5*Math.PI):0;C.roti.scale.setScalar((1+R.lv*.12)*(1+st*(ce[3].r[R.lv]*2/.62-1)*.9)),C.roti.position.y=1.86-st*1.1}if(R.off>0?(C.clamp||(C.clamp=new Ie(et||(et=Ad()),Rt),C.clamp.castShadow=!0,C.add(C.clamp)),C.clamp.visible=!0,C.clamp.rotation.y=r.a,C.clamp.position.x=Math.sin(E*40)*(R.off>72?.06:0)):C.clamp&&(C.clamp.visible=!1),C.tap){C.tap.visible=U>1.6,C.tap.position.y=Math.abs(Math.sin(E*2.2+R.id))*.05;let st=U-1.6;st<.3?C.tap.scale.setScalar(Math.max(.1,st/.3)):C.tap.scale.setScalar(1),C.turn.rotation.y=Math.sin(E*.5+R.id)*.5+.3}if(C.cup&&(C.cup.rotation.y=E*.9+R.id,C.cup.position.y=1.3+Math.sin(E*2+R.id)*.05+(U<.4?Math.sin(U/.4*Math.PI)*.35:0),!ki&&Math.random()<b*2&&te(ue(R.x),1.7,fe(R.y)-.1,1,["#fff","#e9e4d8"],.3,1.6,.6)),C.cat){let st=U<.5?Math.sin(U/.5*Math.PI):0,Z=R.tx===void 0?0:Math.hypot(R.tx-R.x,R.ty-R.y)*2/(.92*(1+R.lv*.07));C.cat.position.set(0,.8+st*.9-st*st*.9,st*Z),C.cat.rotation.x=U<.5?-.5+U*2.4:Math.sin(E*2+R.id)*.04}if(C.lion){let st=U<.7?Math.abs(Math.sin(U/.35*Math.PI)):0;C.lion.position.y=.34+st*.6+Math.abs(Math.sin(E*3+R.id))*.05,C.lion.rotation.set(-st*.45,0,Math.sin(E*3+R.id)*.07),C.turn.rotation.y+=b*(U<.7?6:.5)}C.ice&&C.ice.scale.setScalar((1+R.lv*.12)*(1+(U<.35?Math.sin(U/.35*Math.PI)*.3:Math.sin(E*2+R.id)*.015))),C.fan&&(C.fan.rotation.x=Math.sin(E*14)*.35,!ki&&Math.random()<b*5&&te(ue(R.x)+(Math.random()-.5)*.8,1,fe(R.y)+.3,1,["#ffb04a","#ff6a1f","#c9ccd0"],.6,1.6,.7)),C.cloud&&(C.cloud.position.y=2.15+Math.sin(E*2+R.id)*.08-(U<.3?.18:0)),C.gun&&(C.gun.position.z=.05-(U<.4?(.4-U)*.9:0),C.ammo.visible=U>.8),C.horn&&(C.horn.scale.setScalar(1+(U<.5?Math.abs(Math.sin(U*24))*.4:0)),C.turn.rotation.y=Math.sin(E*.6+R.id)*.5)}}function ru(b){requestAnimationFrame(ru);let R=Math.min(.5,(b-A)/1e3||.016);A=b,E+=R,document.hidden||(F+=R,++D===80&&(F/80>.03&&h>.8&&(h=Math.max(.8,h*.8),q(),h<1.1&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&n.shadow.map.dispose(),n.shadow.map=null)),F=D=0)),u&&p==="play"&&(u.st==="win"||u.st==="over"?(u.fin=(u.fin||0)+R)>1.1&&Zt():fc(R),Be()),u&&(Bd(Math.min(1,P)),kd(R));for(let C=0;C<bt;C++){let U=pe[C];U&&U.a>0?(U.a-=R,U.vy-=12*R,U.x+=U.vx*R,U.y=Math.max(.06,U.y+U.vy*R),U.z+=U.vz*R,z.position.set(U.x,U.y,U.z),z.rotation.set(U.a*9,U.a*7,0),z.scale.setScalar(Math.max(.01,Math.min(1,U.a*3)*U.s))):z.scale.setScalar(0),z.updateMatrix(),L.setMatrixAt(C,z.matrix)}if(L.instanceMatrix.needsUpdate=!0,c&&!ki){let C=R*.55;r.a+=C,a?a.a+=C:ft(r)}if(a){let C=1-Math.exp(-R*9),U=0;for(let Y of["x","z","d","a","e"]){let st=(a[Y]-r[Y])*C;r[Y]+=st,U+=Math.abs(st)}ft(r),U<.002&&(a=null)}if(f.sign.scale.set(5.6,1.4,1).multiplyScalar(Math.max(.34,Math.min(1,r.d/s.d))),f.tick(E),Ht(R),j*=Math.exp(-R*7),j>.01&&!ki){let C=t.position.clone();t.position.x+=(Math.random()-.5)*j*.5,t.position.y+=(Math.random()-.5)*j*.5,cs.render(i,t),t.position.copy(C)}else cs.render(i,t)}ye(zi),Os(),Vi(),q(),zr(),requestAnimationFrame(ru)}})();
