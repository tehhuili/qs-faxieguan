(()=>{var $u=0,Qc=1,Zu=2;var Ms=1,Ju=2,yr=3,es=0,xn=1,Sn=2,bs=0,Mr=1,br=2,th=3,eh=4,Ku=5;var Ss=100,ju=101,Qu=102,tf=103,ef=104,nf=200,sf=201,rf=202,af=203,nh=204,ih=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,wo=0,To=1,Ao=2,Ks=3,Ro=4,Co=5,Io=6,Po=7,ol=0,gf=1,xf=2,pi=0,sh=1,rh=2,ah=3,oh=4,lh=5,ch=6,hh=7;var uh=300,Di=301,ns=302,Sa=303,Ea=304,xs=1e3,li=1001,Lo=1002,Xe=1003,ll=1004;var fh=1005;var bn=1006,_f=1007;var Es=1008;var Cn=1009,dh=1010,ph=1011,Sr=1012,cl=1013,Qn=1014,En=1015,ti=1016,hl=1017,ul=1018,ws=1020,mh=35902,gh=35899,xh=1021,_h=1022,ei=1023,ui=1026,mi=1027,fl=1028,dl=1029,is=1030,pl=1031;var ml=1033,wa=33776,Ta=33777,Aa=33778,Ra=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,El=37489,Ca=37490,wl=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Ia=36285,Xl=36286;var $r=2300,Do=2301,bo=2302,Hc=2303,Gc=2400,Vc=2401,Wc=2402;var vf=3200;var ql=0,yf=1,Ni="",hn="srgb",Zr="srgb-linear",Jr="linear",Fe="srgb";var So=7680;var Mf=519,bf=512,Sf=513,Ef=514,vh=515,wf=516,Tf=517,yh=518,Mh=519,bh=35044;var Sh="300 es",Vn=2e3,js=2001;function Hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){let i=Qs("canvas");return i.style.display="block",i}var lu={},tr=null;function Kr(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=Rf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Rf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in lu||(lu[t]=!0,ue(...i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[wo]:wo,[Ao]:Io,[Ro]:Ro,[Ks]:Co,[To]:To,[Io]:Ao,[Po]:Po,[Co]:Ks},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,No=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function pc(i,t,e){return(1-e)*i+e*t}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var gt=Ch,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],c=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(c!==_||l!==f||h!==d||u!==p){let g=l*f+h*d+u*p+c*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+_*o}else{l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+_*o;let v=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=v,h*=v,u*=v,c*=v}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],c=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*c+l*d-h*f,t[e+1]=l*p+u*f+h*c-o*d,t[e+2]=h*p+u*d+o*f-l*c,t[e+3]=u*p-o*c-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),c=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"YXZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"ZXY":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"ZYX":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"YZX":this._x=f*u*c+h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c-f*d*p;break;case"XZY":this._x=f*u*c-h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c+f*d*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],f=n+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>c){let d=2*Math.sqrt(1+n-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),c=2*(r*n-a*e);return this.x=e+l*h+a*c-o*u,this.y=n+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var O=Ih,mc=new O,cu=new mn,Ph=class Ph{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],c=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],A=s[4],E=s[7],P=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*g+o*A+l*S,r[6]=a*m+o*E+l*x,r[1]=h*_+u*v+c*P,r[4]=h*g+u*A+c*S,r[7]=h*m+u*E+c*x,r[2]=f*_+d*v+p*P,r[5]=f*g+d*A+p*S,r[8]=f*m+d*E+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,p=e*c+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=c*_,t[1]=(s*h-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var pe=Ph,gc=new pe,hu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var Ae=Xd();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Qs("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Yd=0,_c=new O,gn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=bn,a=Es,o=ei,l=Cn,h=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ss(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=uh;gn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,E=(d+1)/2,P=(m+1)/2,S=(u+f)/4,x=(c+_)/4,T=(p+g)/4;return A>E&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=x/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(c-_)*(c-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(c-_)/v,this.z=(f-u)/v,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var ze=Lh,Fo=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var al=class al{constructor(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,g)}set(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*c,p=o*u,_=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=d+p*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*c,p=h*u,_=h*c;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*c,p=h*u,_=h*c;e[0]=f-_*o,e[4]=-a*c,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*c,p=o*u,_=o*c;e[0]=l*u,e[4]=p*h-d,e[8]=f*h+_,e[1]=l*c,e[5]=_*h+f,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,p=o*l,_=o*h;e[0]=l*u,e[4]=_-f*c,e[8]=p*c+d,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*c+p,e[10]=f-_*c}else if(t.order==="XZY"){let f=a*l,d=a*h,p=o*l,_=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=f*c+_,e[5]=a*u,e[9]=d*c-p,e[2]=p*c-d,e[6]=o*u,e[10]=_*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Zd)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Vi.crossVectors(n,Pn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Vi.crossVectors(n,Pn)),Vi.normalize(),Wa.crossVectors(Pn,Vi),s[0]=Vi.x,s[4]=Wa.x,s[8]=Pn.x,s[1]=Vi.y,s[5]=Wa.y,s[9]=Pn.y,s[2]=Vi.z,s[6]=Wa.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],c=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],A=n[7],E=n[11],P=n[15],S=s[0],x=s[4],T=s[8],F=s[12],L=s[1],H=s[5],W=s[9],z=s[13],G=s[2],k=s[6],nt=s[10],Y=s[14],ot=s[3],j=s[7],ct=s[11],bt=s[15];return r[0]=a*S+o*L+l*G+h*ot,r[4]=a*x+o*H+l*k+h*j,r[8]=a*T+o*W+l*nt+h*ct,r[12]=a*F+o*z+l*Y+h*bt,r[1]=u*S+c*L+f*G+d*ot,r[5]=u*x+c*H+f*k+d*j,r[9]=u*T+c*W+f*nt+d*ct,r[13]=u*F+c*z+f*Y+d*bt,r[2]=p*S+_*L+g*G+m*ot,r[6]=p*x+_*H+g*k+m*j,r[10]=p*T+_*W+g*nt+m*ct,r[14]=p*F+_*z+g*Y+m*bt,r[3]=v*S+A*L+E*G+P*ot,r[7]=v*x+A*H+E*k+P*j,r[11]=v*T+A*W+E*nt+P*ct,r[15]=v*F+A*z+E*Y+P*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=l*d-h*f,A=o*d-h*c,E=o*f-l*c,P=a*d-h*u,S=a*f-l*u,x=a*c-o*u;return e*(_*v-g*A+m*E)-n*(p*v-g*P+m*S)+s*(p*A-_*P+m*x)-r*(p*E-_*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*o-n*a,A=e*l-s*a,E=e*h-r*a,P=n*l-s*o,S=n*h-r*o,x=s*h-r*l,T=u*_-c*p,F=u*g-f*p,L=u*m-d*p,H=c*g-f*_,W=c*m-d*_,z=f*m-d*g,G=v*z-A*W+E*H+P*L-S*F+x*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*z-l*W+h*H)*k,t[1]=(s*W-n*z-r*H)*k,t[2]=(_*x-g*S+m*P)*k,t[3]=(f*S-c*x-d*P)*k,t[4]=(l*L-a*z-h*F)*k,t[5]=(e*z-s*L+r*F)*k,t[6]=(g*E-p*x-m*A)*k,t[7]=(u*x-f*E+d*A)*k,t[8]=(a*W-o*L+h*T)*k,t[9]=(n*L-e*W-r*T)*k,t[10]=(p*S-_*E+m*v)*k,t[11]=(c*E-u*S-d*v)*k,t[12]=(o*F-a*H-l*T)*k,t[13]=(e*H-n*F+s*T)*k,t[14]=(_*A-p*P-g*v)*k,t[15]=(u*P-c*A+f*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,p=r*c,_=a*u,g=a*c,m=o*c,v=l*h,A=l*u,E=l*c,P=n.x,S=n.y,x=n.z;return s[0]=(1-(_+m))*P,s[1]=(d+E)*P,s[2]=(p-A)*P,s[3]=0,s[4]=(d-E)*S,s[5]=(1-(f+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+A)*x,s[9]=(g-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let h=1/a,u=1/o,c=1/l;return $n.elements[0]*=h,$n.elements[1]*=h,$n.elements[2]*=h,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=c,$n.elements[9]*=c,$n.elements[10]*=c,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let h=this.elements,u=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Vn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let h=this.elements,u=2/(e-t),c=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Vn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};al.prototype.isMatrix4=!0;var Ie=al,Ls=new O,$n=new Ie,$d=new O(0,0,0),Zd=new O(1,1,1),Vi=new O,Wa=new O,Pn=new O,fu=new Ie,du=new mn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,pu=new O,Ds=new mn,Ei=new Ie,Xa=new O,Fr=new O,Kd=new O,jd=new mn,mu=new O(1,0,0),gu=new O(0,1,0),xu=new O(0,0,1),_u={type:"added"},Qd={type:"removed"},Ns={type:"childadded",child:null},vc={type:"childremoved",child:null},yc=!0,Mc=!0,Je=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Un,n=new mn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new pe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Fr,Xa,this.up):Ei.lookAt(Xa,Fr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};Je.DEFAULT_UP=new O(0,1,0);var ke=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(h,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Wd(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Ae.workingToColorSpace(fn.copy(this),t),Math.round(Te(fn.r*255,0,255))*65536+Math.round(Te(fn.g*255,0,255))*256+Math.round(Te(fn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=hn){Ae.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(fs),Zn.s===0&&(Zn.h=fs.h),fs.s===0&&(fs.h=Zn.h);let n=pc(Zn.h,fs.h,e),s=pc(Zn.s,fs.s,e),r=pc(Zn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new me;me.NAMES=Df;var sr=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new O,wi=new O,Sc=new O,Ti=new O,Us=new O,Fs=new O,vu=new O,Ec=new O,wc=new O,Tc=new O,Ac=new ze,Rc=new ze,Cc=new ze,rr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),wi.subVectors(n,e),Sc.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(wi),l=Jn.dot(Sc),h=wi.dot(wi),u=wi.dot(Sc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ac,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),wi.subVectors(t,e),Jn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Fs.subVectors(r,n),Ec.subVectors(t,n);let l=Us.dot(Ec),h=Fs.dot(Ec);if(l<=0&&h<=0)return e.copy(n);wc.subVectors(t,s);let u=Us.dot(wc),c=Fs.dot(wc);if(u>=0&&c<=u)return e.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Us,a);Tc.subVectors(t,r);let d=Us.dot(Tc),p=Fs.dot(Tc);if(p>=0&&d<=p)return e.copy(r);let _=d*h-l*p;if(_<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Fs,o);let g=u*p-d*c;if(g<=0&&c-u>=0&&d-p>=0)return vu.subVectors(r,s),o=(c-u)/(c-u+(d-p)),e.copy(s).addScaledVector(vu,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),Ya.subVectors(this.max,Or),Os.subVectors(t.a,Or),Bs.subVectors(t.b,Or),ks.subVectors(t.c,Or),!Ic(e0,Os,Bs,ks,Ya)))return!1;Wi.subVectors(Bs,Os),Xi.subVectors(ks,Bs),ds.subVectors(Os,ks);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ds.z,ds.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ds.z,0,-ds.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ds.y,ds.x,0];return Ic(e,Os,Bs,ks,Ya)?($a.crossVectors(Wi,Xi),e=[$a.x,$a.y,$a.z],Ic(e,Os,Bs,ks,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,qa=new di,Os=new O,Bs=new O,ks=new O,Wi=new O,Xi=new O,ds=new O,Or=new O,Ya=new O,$a=new O,ps=new O,e0=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),h=e.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Ze=new O,Za=new gt,n0=0,pn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?$l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var ar=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},i0=new di,Br=new O,Pc=new O,Yi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Pc)),this.expandByPoint(Br.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,Gn=new Ie,Lc=new Je,zs=new O,Ln=new di,kr=new di,ai=new O,Ja=new O,Ka=new O,qe=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Ln.min),Ka.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ja.addVectors(Ln.min,kr.min),Ka.addVectors(Ln.max,kr.max),Ln.expandByPoint(Ja),Ln.expandByPoint(Ka)):(Ln.expandByPoint(kr.min),Ln.expandByPoint(kr.max))}Ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ai.fromBufferAttribute(o,h),l&&(zs.fromBufferAttribute(t,h),ai.add(zs)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new O,l[F]=new O;let u=new O,c=new O,f=new O,d=new gt,p=new gt,_=new gt,g=new O,m=new O;function v(F,L,H){h[F]=h[L]=h[H]=1,u.fromBufferAttribute(n,F),c.fromBufferAttribute(n,L),f.fromBufferAttribute(n,H),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,L),_.fromBufferAttribute(r,H),c.sub(u),f.sub(u),p.sub(d),_.sub(d);let W=1/(p.x*_.y-_.x*p.y);isFinite(W)&&(g.copy(c).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(W),m.copy(f).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(W),o[F].add(g),o[L].add(g),o[H].add(g),l[F].add(m),l[L].add(m),l[H].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,L=A.length;F<L;++F){let H=A[F],W=H.start,z=H.count;for(let G=W,k=Math.min(t.count,W+z);G<k;G+=3)v(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let E=new O,P=new O,S=new O,x=new O;function T(F){S.fromBufferAttribute(s,F),x.copy(S);let L=o[F];E.copy(L),E.sub(S.multiplyScalar(S.dot(L))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),P.crossVectors(x,L);let W=P.dot(l[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,W)}for(let F=0,L=n.count;F<L;++F)h[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,u=new O,c=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)f[p++]=h[d++]}return new pn(f,u,c)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new O,lr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.data.array)}},Dc=new O,r0=new O,a0=new pe,Dn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,Ii=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Mr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hs,zr=new O,Gs=new O,Vs=new O,Ws=new gt,Hr=new gt,Nf=new Ie,ja=new O,Gr=new O,Qa=new O,Mu=new gt,Nc=new gt,bu=new gt,cr=class extends Je{constructor(t=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new lr(n,3,0,!1)),Hs.setAttribute("uv",new lr(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;to(ja.set(-.5,-.5,0),Vs,a,Gs,s,r),to(Gr.set(.5,-.5,0),Vs,a,Gs,s,r),to(Qa.set(.5,.5,0),Vs,a,Gs,s,r),Mu.set(0,0),Nc.set(1,0),bu.set(1,1);let o=t.ray.intersectTriangle(ja,Gr,Qa,!1,zr);if(o===null&&(to(Gr.set(-.5,.5,0),Vs,a,Gs,s,r),Nc.set(0,1),o=t.ray.intersectTriangle(ja,Qa,Gr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:rr.getInterpolation(zr,ja,Gr,Qa,Mu,Nc,bu,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function to(i,t,e,n,s,r){Ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*Ws.x-s*Ws.y,Hr.y=s*Ws.x+r*Ws.y):Hr.copy(Ws),i.copy(t),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(Nf)}var Ri=new O,Uc=new O,eo=new O,no=new O,ta=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),h=no.lengthSq(),u=Math.abs(1-a*a),c,f,d,p;if(u>0)if(c=a*l-o,f=a*o-l,p=r*u,c>=0)if(f>=-p)if(f<=p){let _=1/u;c*=_,f*=_,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-p?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Uc).addScaledVector(eo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(o=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,E=Math.abs(l),P=Math.abs(h),S=Math.abs(u),x,T,F,L,H,W,z,G,k,nt,Y,ot;if(E>=P&&E>=S?(F=l,W=c,k=p,ot=m,l>=0?(x=h,T=u,L=f,H=d,z=_,G=g,nt=v,Y=A):(x=u,T=h,L=d,H=f,z=g,G=_,nt=A,Y=v)):P>=S?(F=h,W=f,k=_,ot=v,h>=0?(x=u,T=l,L=d,H=c,z=g,G=p,nt=A,Y=m):(x=l,T=u,L=c,H=d,z=p,G=g,nt=m,Y=A)):(F=u,W=d,k=g,ot=A,u>=0?(x=l,T=h,L=c,H=f,z=p,G=_,nt=m,Y=v):(x=h,T=l,L=f,H=c,z=_,G=p,nt=v,Y=m)),F===0)return null;let j=x/F,ct=T/F,bt=1/F,Bt=L-j*W,re=H-ct*W,tt=z-j*k,Lt=G-ct*k,Vt=nt-j*ot,Kt=Y-ct*ot,It=Vt*Lt-Kt*tt,te=Bt*Kt-re*Vt,De=tt*re-Lt*Bt;if(s){if(It<0||te<0||De<0)return null}else if((It<0||te<0||De<0)&&(It>0||te>0||De>0))return null;let Qt=It+te+De;if(Qt===0)return null;let ge=bt*(It*W+te*k+De*ot);return(Qt>0?ge<0:ge>0)?null:this.at(ge/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new Ie,ms=new ta,io=new Yi,Eu=new O,so=new O,ro=new O,ao=new O,wu=new O,Tu=new O,Au=new O,oo=new gt,lo=new gt,co=new gt,Fc=new ze,ho=new ze,Ru=new O,uo=new O,Be=class extends Je{constructor(t=new qe,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let h=0,u=a.length;h<u;h++){let c=l[h];c!==0&&(Fc.fromBufferAttribute(a[h],e),o?ho.addScaledVector(Fc,c):ho.addScaledVector(Fc.sub(n),c))}n.add(ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(io.containsPoint(ms.origin)===!1&&(ms.intersectSphere(io,Eu)===null||ms.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=v,P=A;E<P;E+=3){let S=o.getX(E),x=o.getX(E+1),T=o.getX(E+2);s=fo(this,m,t,n,h,u,c,S,x,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),A=o.getX(g+1),E=o.getX(g+2);s=fo(this,a,t,n,h,u,c,v,A,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=v,P=A;E<P;E+=3){let S=E,x=E+1,T=E+2;s=fo(this,m,t,n,h,u,c,S,x,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=g,A=g+1,E=g+2;s=fo(this,a,t,n,h,u,c,v,A,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function l0(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(uo);return h<e.near||h>e.far?null:{distance:h,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,so),i.getVertexAttribute("position",l,ro),i.getVertexAttribute("position",h,ao);let u=l0(i,t,e,n,so,ro,ao,Ru);if(u){let c=new O;rr.getBarycoord(Ru,so,ro,ao,c),s&&(i.getVertexAttribute("uv",o,oo),i.getVertexAttribute("uv",l,lo),i.getVertexAttribute("uv",h,co),u.uv=new gt().addScaledVector(oo,c.x).addScaledVector(lo,c.y).addScaledVector(co,c.z)),r&&(i.getVertexAttribute("uv1",o,oo),i.getVertexAttribute("uv1",l,lo),i.getVertexAttribute("uv1",h,co),u.uv1=new gt().addScaledVector(oo,c.x).addScaledVector(lo,c.y).addScaledVector(co,c.z)),a&&(i.getVertexAttribute("normal",o,wu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",h,Au),u.normal=new O().addScaledVector(wu,c.x).addScaledVector(Tu,c.y).addScaledVector(Au,c.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new O,materialIndex:0};rr.getNormal(so,ro,ao,f.normal),u.face=f,u.barycoord=c}return u}var ea=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Xe,u=Xe,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Ie,Cu=new Ie,po=[],Iu=new di,c0=new Ie,Vr=new Be,Wr=new Yi,en=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Iu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Wr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Cu.multiplyMatrices(n,Xs),Vr.matrixWorld=Cu,Vr.raycast(t,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,fl,En));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Yi,h0=new gt(.5,.5),mo=new O,$i=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],A=r[13],E=r[14],P=r[15];if(s[0].setComponents(h-a,d-u,m-p,P-v).normalize(),s[1].setComponents(h+a,d+u,m+p,P+v).normalize(),s[2].setComponents(h+o,d+c,m+_,P+A).normalize(),s[3].setComponents(h-o,d-c,m-_,P-A).normalize(),n)s[4].setComponents(l,f,g,E).normalize(),s[5].setComponents(h-l,d-f,m-g,P-E).normalize();else if(s[4].setComponents(h-l,d-f,m-g,P-E).normalize(),e===Vn)s[5].setComponents(h+l,d+f,m+g,P+E).normalize();else if(e===js)s[5].setComponents(l,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=h0.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Ie,Bo=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var na=class extends gn{constructor(t=[],e=Di,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends gn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends gn{constructor(t,e,n=Qn,s,r,a,o=Xe,l=Xe,h,u=ui,c=1){if(u!==ui&&u!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:c};super(f,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends Pi{constructor(t,e=Qn,n=Di,s,r,a=Xe,o=Xe,l,h=ui){let u={width:t,height:t,depth:1},c=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(c,2));function p(_,g,m,v,A,E,P,S,x,T,F){let L=E/x,H=P/T,W=E/2,z=P/2,G=S/2,k=x+1,nt=T+1,Y=0,ot=0,j=new O;for(let ct=0;ct<nt;ct++){let bt=ct*H-z;for(let Bt=0;Bt<k;Bt++){let re=Bt*L-W;j[_]=re*v,j[g]=bt*A,j[m]=G,h.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[m]=S>0?1:-1,u.push(j.x,j.y,j.z),c.push(Bt/x),c.push(1-ct/T),Y+=1}}for(let ct=0;ct<T;ct++)for(let bt=0;bt<x;bt++){let Bt=f+bt+k*ct,re=f+bt+k*(ct+1),tt=f+(bt+1)+k*(ct+1),Lt=f+(bt+1)+k*ct;l.push(Bt,re,Lt),l.push(re,tt,Lt),ot+=6}o.addGroup(d,ot,F),d+=ot,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Li=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new O,u=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=e;c++,f+=3){let d=n+c/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vs=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function v(){let E=new O,P=new O,S=0,x=(e-t)/n;for(let T=0;T<=r;T++){let F=[],L=T/r,H=L*(e-t)+t;for(let W=0;W<=s;W++){let z=W/s,G=z*l+o,k=Math.sin(G),nt=Math.cos(G);P.x=H*k,P.y=-L*n+g,P.z=H*nt,c.push(P.x,P.y,P.z),E.set(k,x,nt).normalize(),f.push(E.x,E.y,E.z),d.push(z,1-L),F.push(p++)}_.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let L=_[F][T],H=_[F+1][T],W=_[F+1][T+1],z=_[F][T+1];(t>0||F!==0)&&(u.push(L,H,z),S+=3),(e>0||F!==r-1)&&(u.push(H,W,z),S+=3)}h.addGroup(m,S,0),m+=S}function A(E){let P=p,S=new gt,x=new O,T=0,F=E===!0?t:e,L=E===!0?1:-1;for(let W=1;W<=s;W++)c.push(0,g*L,0),f.push(0,L,0),d.push(.5,.5),p++;let H=p;for(let W=0;W<=s;W++){let G=W/s*l+o,k=Math.cos(G),nt=Math.sin(G);x.x=F*nt,x.y=g*L,x.z=F*k,c.push(x.x,x.y,x.z),f.push(0,L,0),S.x=k*.5+.5,S.y=nt*.5*L+.5,d.push(S.x,S.y),p++}for(let W=0;W<s;W++){let z=P+W,G=H+W;E===!0?u.push(G,G+1,z):u.push(G+1,G,z),T+=3}h.addGroup(m,T,E===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class i extends vs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new O,E=new O,P=new O;for(let S=0;S<e.length;S+=3)d(e[S+0],A),d(e[S+1],E),d(e[S+2],P),l(A,E,P,v)}function l(v,A,E,P){let S=P+1,x=[];for(let T=0;T<=S;T++){x[T]=[];let F=v.clone().lerp(E,T/S),L=A.clone().lerp(E,T/S),H=S-T;for(let W=0;W<=H;W++)W===0&&T===S?x[T][W]=F:x[T][W]=F.clone().lerp(L,W/H)}for(let T=0;T<S;T++)for(let F=0;F<2*(S-T)-1;F++){let L=Math.floor(F/2);F%2===0?(f(x[T][L+1]),f(x[T+1][L]),f(x[T][L])):(f(x[T][L+1]),f(x[T+1][L+1]),f(x[T+1][L]))}}function h(v){let A=new O;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(v),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function u(){let v=new O;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let E=g(v)/2/Math.PI+.5,P=m(v)/Math.PI+.5;a.push(E,1-P)}p(),c()}function c(){for(let v=0;v<a.length;v+=6){let A=a[v+0],E=a[v+2],P=a[v+4],S=Math.max(A,E,P),x=Math.min(A,E,P);S>.9&&x<.1&&(A<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),P<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,A){let E=v*3;A.x=t[E+0],A.y=t[E+1],A.z=t[E+2]}function p(){let v=new O,A=new O,E=new O,P=new O,S=new gt,x=new gt,T=new gt;for(let F=0,L=0;F<r.length;F+=9,L+=6){v.set(r[F+0],r[F+1],r[F+2]),A.set(r[F+3],r[F+4],r[F+5]),E.set(r[F+6],r[F+7],r[F+8]),S.set(a[L+0],a[L+1]),x.set(a[L+2],a[L+3]),T.set(a[L+4],a[L+5]),P.copy(v).add(A).add(E).divideScalar(3);let H=g(P);_(S,L+0,v,H),_(x,L+2,A,H),_(T,L+4,E,H)}}function _(v,A,E,P){P<0&&v.x===1&&(a[A]=v.x-1),E.x===0&&E.z===0&&(a[A]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*u-d*c+this.aX,h=f*c+d*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zo=class extends dr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,c){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lu=new O,Du=new O,Oc=new Eh,Bc=new Eh,kc=new Eh,ra=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),h=Du);let c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Lu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Oc.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,p,_,g),Bc.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,p,_,g),kc.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),Bc.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),kc.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function u0(i,t){let e=1-i;return e*e*t}function f0(i,t){return 2*(1-i)*i*t}function d0(i,t){return i*i*t}function qr(i,t,e,n){return u0(i,t)+f0(i,e)+d0(i,n)}function p0(i,t){let e=1-i;return e*e*e*t}function m0(i,t){let e=1-i;return 3*e*e*i*t}function g0(i,t){return 3*(1-i)*i*i*t}function x0(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return p0(i,t)+m0(i,e)+g0(i,n)+x0(i,s)}var aa=class extends On{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends On{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends On{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends On{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends On{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends On{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y),qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(Nu(o,l.x,h.x,u.x,c.x),Nu(o,l.y,h.y,u.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ra,CubicBezierCurve:aa,CubicBezierCurve3:Ho,EllipseCurve:dr,LineCurve:oa,LineCurve3:Go,QuadraticBezierCurve:la,QuadraticBezierCurve3:Vo,SplineCurve:ca}),Wo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new oa(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new aa(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new dr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends ha{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ha().fromJSON(s))}return this}};function _0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=S0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,c=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>c&&(c=p)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return ua(r,a,e,o,l,h,0),a}function Uf(i,t,e,n,s){let r;if(s===N0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Uu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Uu(a/n|0,i[a],i[a+1],r);return r&&pr(r,r.next)&&(da(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||We(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(i,t,e,n,s,r,a){if(!i)return;!a&&r&&R0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?y0(i,n,s,r):v0(i)){t.push(l.i,i.i,h.i),da(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=M0(ys(i),t),ua(i,t,e,n,s,r,2)):a===2&&b0(i,t,e,n,s,r):ua(ys(i),t,e,n,s,r,1);break}}}function v0(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,u=Math.min(s,r,a),c=Math.min(o,l,h),f=Math.max(s,r,a),d=Math.max(o,l,h),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=c&&p.y<=d&&Xr(s,o,r,l,a,h,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,c=r.y,f=a.y,d=Math.min(o,l,h),p=Math.min(u,c,f),_=Math.max(o,l,h),g=Math.max(u,c,f),m=qc(d,p,t,e,n),v=qc(_,g,t,e,n),A=i.prevZ,E=i.nextZ;for(;A&&A.z>=m&&E&&E.z<=v;){if(A.x>=d&&A.x<=_&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Xr(o,u,l,c,h,f,A.x,A.y)&&We(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Xr(o,u,l,c,h,f,E.x,E.y)&&We(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=_&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&Xr(o,u,l,c,h,f,A.x,A.y)&&We(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=v;){if(E.x>=d&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&Xr(o,u,l,c,h,f,E.x,E.y)&&We(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function M0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pr(n,s)&&Of(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),da(e),da(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function b0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&P0(a,o)){let l=Bf(a,o);a=ys(a,a.next),l=ys(l,l.next),ua(a,t,e,n,s,r,0),ua(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function S0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=Uf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(I0(h))}s.sort(E0);for(let r=0;r<s.length;r++)e=w0(s[r],e);return e}function E0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function w0(i,t){let e=T0(i,t);if(!e)return t;let n=Bf(e,i);return ys(n,n.next),ys(e,e.next)}function T0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let c=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>r&&(r=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let c=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(c<u||c===u&&(e.x>a.x||e.x===a.x&&A0(a,e)))&&(a=e,u=c)}e=e.next}while(e!==o);return a}function A0(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function I0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ff(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ff(i,t,e,n,s,r,a,o)}function P0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(fa(i,t)&&fa(t,i)&&D0(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||pr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Of(i,t,e,n){let s=xo(We(i,t,e)),r=xo(We(i,t,n)),a=xo(We(e,n,i)),o=xo(We(e,n,t));return!!(s!==r&&a!==o||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||o===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function D0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bf(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(t,e,n=2){return _0(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fu(t),Ou(n,t);let a=t.length;e.forEach(Fu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ou(n,e[l]);let o=$c.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ou(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pa=class i extends qe{constructor(t=new Zi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,c=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:U0,A,E=!1,P,S,x,T;if(m){A=m.getSpacedPoints(u),E=!0,f=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(u,lt),S=new O,x=new O,T=new O}f||(g=0,d=0,p=0,_=0);let F=o.extractPoints(h),L=F.shape,H=F.holes;!hi.isClockWise(L)&&(L=L.reverse());for(let lt=0,Rt=H.length;lt<Rt;lt++){let yt=H[lt];hi.isClockWise(yt)&&(H[lt]=yt.reverse())}function z(lt){let yt=10000000000000001e-36,Gt=lt[0];for(let V=1;V<=lt.length;V++){let ht=V%lt.length,at=lt[ht],xt=at.x-Gt.x,_t=at.y-Gt.y,Et=xt*xt+_t*_t,U=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(Gt.x),Math.abs(Gt.y)),ce=yt*U*U;if(Et<=ce){lt.splice(ht,1),V--;continue}Gt=at}}z(L),H.forEach(z);let G=H.length,k=L;for(let lt=0;lt<G;lt++){let Rt=H[lt];L=L.concat(Rt)}function nt(lt,Rt,yt){return Rt||oe("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Rt,yt)}let Y=L.length;function ot(lt,Rt,yt){let Gt,V,ht,at=lt.x-Rt.x,xt=lt.y-Rt.y,_t=yt.x-lt.x,Et=yt.y-lt.y,U=at*at+xt*xt,ce=at*Et-xt*_t;if(Math.abs(ce)>Number.EPSILON){let se=Math.sqrt(U),jt=Math.sqrt(_t*_t+Et*Et),dt=Rt.x-xt/se,zt=Rt.y+at/se,$t=yt.x-Et/jt,ee=yt.y+_t/jt,C=(($t-dt)*Et-(ee-zt)*_t)/(at*Et-xt*_t);Gt=dt+at*C-lt.x,V=zt+xt*C-lt.y;let y=Gt*Gt+V*V;if(y<=2)return new gt(Gt,V);ht=Math.sqrt(y/2)}else{let se=!1;at>Number.EPSILON?_t>Number.EPSILON&&(se=!0):at<-Number.EPSILON?_t<-Number.EPSILON&&(se=!0):Math.sign(xt)===Math.sign(Et)&&(se=!0),se?(Gt=-xt,V=at,ht=Math.sqrt(U)):(Gt=at,V=xt,ht=Math.sqrt(U/2))}return new gt(Gt/ht,V/ht)}let j=[];for(let lt=0,Rt=k.length,yt=Rt-1,Gt=lt+1;lt<Rt;lt++,yt++,Gt++)yt===Rt&&(yt=0),Gt===Rt&&(Gt=0),j[lt]=ot(k[lt],k[yt],k[Gt]);let ct=[],bt,Bt=j.concat();for(let lt=0,Rt=G;lt<Rt;lt++){let yt=H[lt];bt=[];for(let Gt=0,V=yt.length,ht=V-1,at=Gt+1;Gt<V;Gt++,ht++,at++)ht===V&&(ht=0),at===V&&(at=0),bt[Gt]=ot(yt[Gt],yt[ht],yt[at]);ct.push(bt),Bt=Bt.concat(bt)}let re;if(g===0)re=hi.triangulateShape(k,H);else{let lt=[],Rt=[];for(let yt=0;yt<g;yt++){let Gt=yt/g,V=d*Math.cos(Gt*Math.PI/2),ht=p*Math.sin(Gt*Math.PI/2)+_;for(let at=0,xt=k.length;at<xt;at++){let _t=nt(k[at],j[at],ht);te(_t.x,_t.y,-V),Gt===0&&lt.push(_t)}for(let at=0,xt=G;at<xt;at++){let _t=H[at];bt=ct[at];let Et=[];for(let U=0,ce=_t.length;U<ce;U++){let se=nt(_t[U],bt[U],ht);te(se.x,se.y,-V),Gt===0&&Et.push(se)}Gt===0&&Rt.push(Et)}}re=hi.triangulateShape(lt,Rt)}let tt=re.length,Lt=p+_;for(let lt=0;lt<Y;lt++){let Rt=f?nt(L[lt],Bt[lt],Lt):L[lt];E?(x.copy(P.normals[0]).multiplyScalar(Rt.x),S.copy(P.binormals[0]).multiplyScalar(Rt.y),T.copy(A[0]).add(x).add(S),te(T.x,T.y,T.z)):te(Rt.x,Rt.y,0)}for(let lt=1;lt<=u;lt++)for(let Rt=0;Rt<Y;Rt++){let yt=f?nt(L[Rt],Bt[Rt],Lt):L[Rt];E?(x.copy(P.normals[lt]).multiplyScalar(yt.x),S.copy(P.binormals[lt]).multiplyScalar(yt.y),T.copy(A[lt]).add(x).add(S),te(T.x,T.y,T.z)):te(yt.x,yt.y,c/u*lt)}for(let lt=g-1;lt>=0;lt--){let Rt=lt/g,yt=d*Math.cos(Rt*Math.PI/2),Gt=p*Math.sin(Rt*Math.PI/2)+_;for(let V=0,ht=k.length;V<ht;V++){let at=nt(k[V],j[V],Gt);te(at.x,at.y,c+yt)}for(let V=0,ht=H.length;V<ht;V++){let at=H[V];bt=ct[V];for(let xt=0,_t=at.length;xt<_t;xt++){let Et=nt(at[xt],bt[xt],Gt);E?te(Et.x,Et.y+A[u-1].y,A[u-1].x+yt):te(Et.x,Et.y,c+yt)}}}Vt(),Kt();function Vt(){let lt=s.length/3;if(f){let Rt=0,yt=Y*Rt;for(let Gt=0;Gt<tt;Gt++){let V=re[Gt];De(V[2]+yt,V[1]+yt,V[0]+yt)}Rt=u+g*2,yt=Y*Rt;for(let Gt=0;Gt<tt;Gt++){let V=re[Gt];De(V[0]+yt,V[1]+yt,V[2]+yt)}}else{for(let Rt=0;Rt<tt;Rt++){let yt=re[Rt];De(yt[2],yt[1],yt[0])}for(let Rt=0;Rt<tt;Rt++){let yt=re[Rt];De(yt[0]+Y*u,yt[1]+Y*u,yt[2]+Y*u)}}n.addGroup(lt,s.length/3-lt,0)}function Kt(){let lt=s.length/3,Rt=0;It(k,Rt),Rt+=k.length;for(let yt=0,Gt=H.length;yt<Gt;yt++){let V=H[yt];It(V,Rt),Rt+=V.length}n.addGroup(lt,s.length/3-lt,1)}function It(lt,Rt){let yt=lt.length;for(;--yt>=0;){let Gt=yt,V=yt-1;V<0&&(V=lt.length-1);for(let ht=0,at=u+g*2;ht<at;ht++){let xt=Y*ht,_t=Y*(ht+1),Et=Rt+Gt+xt,U=Rt+V+xt,ce=Rt+V+_t,se=Rt+Gt+_t;Qt(Et,U,ce,se)}}}function te(lt,Rt,yt){l.push(lt),l.push(Rt),l.push(yt)}function De(lt,Rt,yt){ge(lt),ge(Rt),ge(yt);let Gt=s.length/3,V=v.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);fe(V[0]),fe(V[1]),fe(V[2])}function Qt(lt,Rt,yt,Gt){ge(lt),ge(Rt),ge(Gt),ge(Rt),ge(yt),ge(Gt);let V=s.length/3,ht=v.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);fe(ht[0]),fe(ht[1]),fe(ht[3]),fe(ht[1]),fe(ht[2]),fe(ht[3])}function ge(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function fe(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,t.options)}},U0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],u=t[n*3+1],c=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new gt(a,1-l),new gt(h,1-c),new gt(f,1-p),new gt(_,1-m)]:[new gt(o,1-l),new gt(u,1-c),new gt(d,1-p),new gt(g,1-m)]}};function F0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class i extends ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bn=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,c=t/o,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*f-a;for(let A=0;A<h;A++){let E=A*c-r;p.push(E,-v,0),_.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+h*m,E=v+h*(m+1),P=v+1+h*(m+1),S=v+1+h*m;d.push(A,E,S),d.push(E,P,S)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ma=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],u=[],c=t,f=(e-t)/s,d=new O,p=new gt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=c*Math.cos(m),d.y=c*Math.sin(m),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}c+=f}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,A=v,E=v+n+1,P=v+n+2,S=v+1;o.push(A,E,S),o.push(E,P,S)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ga=class i extends qe{constructor(t=new Zi([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function h(u){let c=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];hi.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=hi.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],A=v[0]+c,E=v[1]+c,P=v[2]+c;n.push(A,E,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function O0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ji=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new O,f=new O,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],A=m/n,E=a+A*o,P=t*Math.cos(E),S=Math.sqrt(t*t-P*P),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let F=T/e,L=s+F*r;c.x=-S*Math.cos(L),c.y=P,c.z=S*Math.sin(L),p.push(c.x,c.y,c.z),f.copy(c).normalize(),_.push(f.x,f.y,f.z),g.push(F+x,1-A),v.push(h++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let A=u[m][v+1],E=u[m][v],P=u[m+1][v],S=u[m+1][v+1];(m!==0||a>0)&&d.push(A,E,S),(m!==n-1||l<Math.PI)&&d.push(E,P,S)}this.setIndex(d),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],u=[],c=[],f=new O,d=new O,p=new O;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),h.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),c.push(m/s),c.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,A=(s+1)*(_-1)+g,E=(s+1)*_+g;l.push(m,v,E),l.push(v,A,E)}this.setIndex(l),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bu(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function B0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var kf={clone:Ts,merge:_n},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xo=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rn=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qo=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-n;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,l=2*n-e;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,A=(-1-d)*g+(1.5+d)*_+.5*p,E=d*g-d*_;for(let P=0;P!==o;++P)r[P]=m*a[u+P]+v*a[h+P]+A*a[l+P]+E*a[c+P];return r}},Zo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},Jo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*_+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[h+p],g=a[l+p],m=d*f+p*2,v=c[m],A=c[m+1],E=t*f+p*2,P=u[E],S=u[E+1],x=G0(n,e,v,P,s);r[p]=zf(x,_,A,S,g)}return r}};function zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function H0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function G0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=zf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=H0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){oe("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let c=o*n,f=c-n,d=c+n;for(let p=0;p!==n;++p){let _=e[c+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Do;var Qi=class extends kn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=$r;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="number";var tl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)mn.slerpFlat(r,0,a,h-o,a,h,l);return r}},xa=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=$r;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var Eo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Hu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var nl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new nl,gr=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,il=class extends gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Eo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let c=Ys.get(a);c===void 0&&(c=[],Ys.set(a,c)),c.push({onLoad:e,onError:s})}return a}let o=Qs("img");function l(){u(),e&&e(this);let c=Ys.get(this)||[];for(let f=0;f<c.length;f++){let d=c[f];d.onLoad&&d.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function h(c){u(),s&&s(c),Eo.remove(`image:${t}`);let f=Ys.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(c)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Eo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var _a=class extends gr{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},va=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xr=class extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zc=new Ie,Gu=new O,Vu=new O,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new O,yo=new mn,oi=new O,ya=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,yo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,yo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new O,Wu=new gt,Xu=new gt,dn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ma=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends sl{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Zs=1,vr=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new dn($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new dn($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new dn($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new dn($s,Zs,t,e);l.layers=this.layers,this.add(l);let h=new dn($s,Zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(c,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",V0=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",W0="[^"+Th.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Z0=new RegExp("^"+X0+q0+Y0+$0+"$"),J0=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Jc=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Jc;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);var qu=new Ie,ba=class{constructor(t,e,n=0,s=1/0){this.ray=new ta(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(Yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(Yu),n}};function Yu(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kc(r[a],t,e,!0)}}var Dh=class Dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var jc=Dh;function Rh(i,t,e,n){let s=K0(n);switch(e){case xh:return i*t;case fl:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ca:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case Cn:case dh:return{byteLength:1,components:1};case Sr:case ph:case ti:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Qn:case cl:case En:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){let t=new WeakMap;function e(l,h){let u=l.array,c=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,u,c),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,u){let c=h.array,f=h.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,c);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`uniform sampler2D dfgLUT;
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,P1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:fp,aomap_fragment:dp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:wp,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Ip,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:kp,envmap_pars_fragment:zp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:jp,envmap_vertex:Gp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:$p,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:fm,map_fragment:dm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:Em,normal_fragment_maps:wm,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:km,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:$m,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:a1,background_frag:o1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distance_vert:p1,distance_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:_1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:M1,meshlambert_vert:b1,meshlambert_frag:S1,meshmatcap_vert:E1,meshmatcap_frag:w1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:I1,meshphysical_frag:P1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:N1,points_frag:U1,shadow_vert:F1,shadow_frag:O1,sprite_vert:B1,sprite_frag:k1},Da=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:bs});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=bn),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Be(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new Da(i,{minFilter:Es,generateMipmaps:t,type:ti,colorSpace:Zr,depthBuffer:e})}function wr(i,t,e){return new jn({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:xn,blending:bs,depthTest:!1,depthWrite:!1})}function Gf(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,Wf=256,H1=512,Fh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yl(6/r),16),z1),o=Math.min(2*a,Wf),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jl(a,!1,!1),n.texture.minFilter=bn);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=G1());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(s),Wf),H1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function G1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},xi={basic:{uniforms:_n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:_n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:_n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:_n([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:_n([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new me(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:_n([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:_n([Ht.points,Ht.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:_n([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:_n([Ht.common,Ht.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:_n([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:_n([Ht.sprite,Ht.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:_n([Ht.common,Ht.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:_n([Ht.lights,Ht.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};xi.physical={uniforms:_n([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Zl={r:0,b:0,g:0},V1=new Ie,hd=new pe;hd.set(-1,0,0,0,1,0,0,0,1);function W1(i,t,e,n,s,r){let a=new me(0),o=s===!0?0:1,l,h,u=null,c=0,f=null,d=new WeakMap,p=null;function _(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Di||x===ns||x===Sa||x===Ea)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(P):S=t.get(S)}return S}function g(P){let S=P.background,x=d.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(P,x));let T=P.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let F=S.image;if(!(F&&(S.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new Fh(i)),x.renderTarget=p.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(P){let S=!1,x=_(P);x===null?A(a,o):x&&x.isColor&&(A(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,S){let x=_(S);x&&x.isCubeTexture?(h===void 0&&(h=new Be(new Fn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ts(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hd),h.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Fe,(u!==x||c!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new Bn(2,2),new jn({name:"BackgroundMaterial",uniforms:Ts(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function A(P,S){P.getRGB(Zl,wh(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,S=1){a.set(P),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,A(a,o)},render:m,addToRenderList:v,dispose:E}}function X1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(H,W,z,G,k){let nt=!1,Y=c(H,G,z,W);r!==Y&&(r=Y,h(r.object)),nt=d(H,G,z,k),nt&&p(H,G,z,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,E(H,W,z,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function h(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function c(H,W,z,G){let k=G.wireframe===!0,nt=n[W.id];nt===void 0&&(nt={},n[W.id]=nt);let Y=H.isInstancedMesh===!0?H.id:0,ot=nt[Y];ot===void 0&&(ot={},nt[Y]=ot);let j=ot[z.id];j===void 0&&(j={},ot[z.id]=j);let ct=j[k];return ct===void 0&&(ct=f(l()),j[k]=ct),ct}function f(H){let W=[],z=[],G=[];for(let k=0;k<e;k++)W[k]=0,z[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:z,attributeDivisors:G,object:H,attributes:{},index:null}}function d(H,W,z,G){let k=r.attributes,nt=W.attributes,Y=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let bt=k[j],Bt=nt[j];if(Bt===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(Bt=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(Bt=H.instanceColor)),bt===void 0||bt.attribute!==Bt||Bt&&bt.data!==Bt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function p(H,W,z,G){let k={},nt=W.attributes,Y=0,ot=z.getAttributes();for(let j in ot)if(ot[j].location>=0){let bt=nt[j];bt===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(bt=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(bt=H.instanceColor));let Bt={};Bt.attribute=bt,bt&&bt.data&&(Bt.data=bt.data),k[j]=Bt,Y++}r.attributes=k,r.attributesNum=Y,r.index=G}function _(){let H=r.newAttributes;for(let W=0,z=H.length;W<z;W++)H[W]=0}function g(H){m(H,0)}function m(H,W){let z=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;z[H]=1,G[H]===0&&(i.enableVertexAttribArray(H),G[H]=1),k[H]!==W&&(i.vertexAttribDivisor(H,W),k[H]=W)}function v(){let H=r.newAttributes,W=r.enabledAttributes;for(let z=0,G=W.length;z<G;z++)W[z]!==H[z]&&(i.disableVertexAttribArray(z),W[z]=0)}function A(H,W,z,G,k,nt,Y){Y===!0?i.vertexAttribIPointer(H,W,z,k,nt):i.vertexAttribPointer(H,W,z,G,k,nt)}function E(H,W,z,G){_();let k=G.attributes,nt=z.getAttributes(),Y=W.defaultAttributeValues;for(let ot in nt){let j=nt[ot];if(j.location>=0){let ct=k[ot];if(ct===void 0&&(ot==="instanceMatrix"&&H.instanceMatrix&&(ct=H.instanceMatrix),ot==="instanceColor"&&H.instanceColor&&(ct=H.instanceColor)),ct!==void 0){let bt=ct.normalized,Bt=ct.itemSize,re=t.get(ct);if(re===void 0)continue;let tt=re.buffer,Lt=re.type,Vt=re.bytesPerElement,Kt=Lt===i.INT||Lt===i.UNSIGNED_INT||ct.gpuType===cl;if(ct.isInterleavedBufferAttribute){let It=ct.data,te=It.isInterleavedBuffer===!0?It.stride:It.itemSize,De=ct.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Qt=0;Qt<j.locationSize;Qt++)m(j.location+Qt,It.meshPerAttribute);H.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Qt=0;Qt<j.locationSize;Qt++)g(j.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Qt=0;Qt<j.locationSize;Qt++)A(j.location+Qt,Bt/j.locationSize,Lt,bt,te*Vt,(De+Bt/j.locationSize*Qt)*Vt,Kt)}else{if(ct.isInstancedBufferAttribute){for(let It=0;It<j.locationSize;It++)m(j.location+It,ct.meshPerAttribute);H.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<j.locationSize;It++)g(j.location+It);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let It=0;It<j.locationSize;It++)A(j.location+It,Bt/j.locationSize,Lt,bt,Bt*Vt,Bt/j.locationSize*It*Vt,Kt)}}else if(Y!==void 0){let bt=Y[ot];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(j.location,bt);break;case 3:i.vertexAttrib3fv(j.location,bt);break;case 4:i.vertexAttrib4fv(j.location,bt);break;default:i.vertexAttrib1fv(j.location,bt)}}}}v()}function P(){F();for(let H in n){let W=n[H];for(let z in W){let G=W[z];for(let k in G){let nt=G[k];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete G[k]}}delete n[H]}}function S(H){if(n[H.id]===void 0)return;let W=n[H.id];for(let z in W){let G=W[z];for(let k in G){let nt=G[k];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete G[k]}}delete n[H.id]}function x(H){for(let W in n){let z=n[W];for(let G in z){let k=z[G];if(k[H.id]===void 0)continue;let nt=k[H.id];for(let Y in nt)u(nt[Y].object),delete nt[Y];delete k[H.id]}}}function T(H){for(let W in n){let z=n[W],G=H.isInstancedMesh===!0?H.id:0,k=z[G];if(k!==void 0){for(let nt in k){let Y=k[nt];for(let ot in Y)u(Y[ot].object),delete Y[ot];delete k[nt]}delete z[G],Object.keys(z).length===0&&delete n[W]}}}function F(){L(),a=!0,r!==s&&(r=s,h(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function q1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==En&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(ue("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:E,maxSamples:P,samples:S}}function $1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||n!==0||s;return s=f,n=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){e=u(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,_=c.clipIntersection,g=c.clipShadows,m=i.get(c);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let v=r?0:n,A=v*4,E=m.clippingState||null;l.value=E,E=u(p,f,A,d);for(let P=0;P!==A;++P)E[P]=e[P];m.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(c,f,d,p){let _=c!==null?c.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,E=d;A!==_;++A,E+=4)a.copy(c[A]).applyMatrix4(v,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Xf=256,Z1=3,J1=20,ud=256,fd=16,K1=3,j1=new O,Q1=new me,Ql=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=j1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Q1));let g=new vr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,Yl(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ns?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-Z1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=eg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tg(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function eg(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function ng(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J1}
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
	`)}function ig(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sa||d===Ea)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Da(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",h),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Sa||d===Ea,_=d===Di||d===ns;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ql(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ql(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===Sa?f.mapping=Di:d===Ea&&(f.mapping=ns),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function sg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function c(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,A=g.count>=65535?or:ar,E=new A(Math.ceil(v/3)*6,1),P=E.array;if(_!==null){let x=_.array;m=_.version;for(let T=0,F=0;T<v;T+=3){let L=x[T+0],H=x[T+1],W=x[T+2];P[F++]=L,P[F++]=H,P[F++]=H,P[F++]=W,P[F++]=W,P[F++]=L}}else{m=g.version;for(let x=0,T=0;x<v;x+=3){let F=x+0,L=x+1,H=x+2;P[T++]=F,P[T++]=L,P[T++]=L,P[T++]=H,P[T++]=H,P[T++]=F}}E.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,E)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:f,dispose:d}}function ag(i,t,e){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){i.drawElements(n,f,r,c*a),e.update(f,n,1)}function h(c,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,c*a,d),e.update(f,n,d))}function u(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function og(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){let n=new WeakMap,s=new ze;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==c){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let E=o.attributes.position.count*A,P=1;E>t.maxTextureSize&&(P=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*P*4*c),x=new jr(S,E,P,c);x.type=En,x.needsUpdate=!0;let T=A*4;for(let L=0;L<c;L++){let H=g[L],W=m[L],z=v[L],G=E*P*4*L;for(let k=0;k<H.count;k++){let nt=k*T;d===!0&&(s.fromBufferAttribute(H,k),S[G+nt+0]=s.x,S[G+nt+1]=s.y,S[G+nt+2]=s.z,S[G+nt+3]=0),p===!0&&(s.fromBufferAttribute(W,k),S[G+nt+4]=s.x,S[G+nt+5]=s.y,S[G+nt+6]=s.z,S[G+nt+7]=0),_===!0&&(s.fromBufferAttribute(z,k),S[G+nt+8]=s.x,S[G+nt+9]=s.y,S[G+nt+10]=s.z,S[G+nt+11]=z.itemSize===4?s.w:1)}}f={count:c,texture:x,size:new gt(E,P)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cg(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=t.get(h,c);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var hg={[sh]:"LINEAR_TONE_MAPPING",[rh]:"REINHARD_TONE_MAPPING",[ah]:"CINEON_TONE_MAPPING",[oh]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};function ug(i,t,e,n,s,r){let a=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new qe;u.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let c=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(u,c),d=new Ma(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,A=[],E=!1,P=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let T=0;T<A.length;T++){let F=A[T];F.setSize&&F.setSize(S,x)}},this.setEffects=function(S){A=S,E=A.length>0&&A[0].isRenderPass===!0;let x=a.width,T=a.height;A.length>0&&o===null&&(o=new Nn(x,T,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(x,T,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&A.some(L=>L.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&h===null&&(h=new Pi(x,T),r===!0&&(h.format=mi,h.type=ws)),a.dispose(),a.depthTexture=F?h:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let L=0;L<A.length;L++){let H=A[L];H.setSize&&H.setSize(x,T),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(S,x){if(g||S.toneMapping===pi&&A.length===0)return!1;if(v=x,x!==null){let T=x.width,F=x.height;(a.width!==T||a.height!==F)&&this.setSize(T,F)}return E===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),T=(x-P)/1e3;P=x;let F=a,L=o;for(let H=0;H<A.length;H++){let W=A[H];W.enabled!==!1&&(W.render(S,L,F,T),W.needsSwap!==!1&&(F=L,L=L===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,c.defines={},Ae.getTransfer(p)===Fe&&(c.defines.SRGB_TRANSFER="");let H=hg[_];H&&(c.defines[H]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=F.texture,S.setRenderTarget(v),S.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}var dd=new gn,pd=new Pi(1,1),md=new ia(1),gd=new jr,xd=new Oo,_d=new na,qf=[],Yf=[],$f=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Yf[t];e===void 0&&(e=new Int32Array(t),Yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),sn(e,n)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),sn(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),sn(e,n)}}function vg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(pd):r=dd,e.setTexture2D(t||r,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(md):r=_d,e.setTextureCube(t||r,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gd,s)}function Pg(i){switch(i){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Sg;case 36294:return Eg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ng(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Og(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kg(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function Hg(i,t){i.uniform3iv(this.addr,t)}function Gg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Wg(i,t){i.uniform2uiv(this.addr,t)}function Xg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function Yg(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(pd):a=dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xd,r[a])}function Zg(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(md):a=_d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jg(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gd,r[a])}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function jg(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Kf(e,h===void 0?new Oh(o,i,t):new Bh(o,i,t));break}else{let c=e.map[o];c===void 0&&(c=new kh(o),Kf(e,c)),e=c}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function jf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qg=37297,t2=0;function e2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qf=new pe;function n2(i){Ae._getMatrix(Qf,Ae.workingColorSpace,i);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+e2(i.getShaderSource(t),o)}else return r}function i2(i,t){let e=n2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s2={[sh]:"Linear",[rh]:"Reinhard",[ah]:"Cineon",[oh]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};function r2(i,t){let e=s2[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new O;function a2(){Ae.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function l2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(h2,u2)}function u2(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(f2,d2)}function d2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var p2={[Ms]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function m2(i){return p2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g2={[ns]:"ENVMAP_MODE_REFRACTION"};function x2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _2={[ol]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function v2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_2[i.combine]||"ENVMAP_BLENDING_NONE"}function y2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m2(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x2(e),c=v2(e),f=o2(e),d=l2(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),g.length>0&&(g+=`
`)):(_=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?we.tonemapping_pars_fragment:"",e.toneMapping!==pi?r2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,i2("linearToOutputTexel",e.outputColorSpace),a2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=zh(a),a=ed(a,e),a=nd(a,e),o=zh(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,A=m+g+o,E=jf(s,s.VERTEX_SHADER,v),P=jf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,E),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(P)||"",G=H.trim(),k=W.trim(),nt=z.trim(),Y=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,P);else{let j=td(s,E,"vertex"),ct=td(s,P,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+j+`
`+ct)}else G!==""?ue("WebGLProgram: Program Info Log:",G):(k===""||nt==="")&&(ot=!1);ot&&(L.diagnostics={runnable:Y,programLog:G,vertexShader:{log:k,prefix:_},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(E),s.deleteShader(P),x=new Er(s,p),T=c2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Qg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=P,this}var M2=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=M2++,this.code=t,this.usedTimes=0}};function b2(i){return i===is||i===Ca||i===Ia}function S2(i,t,e,n,s,r){let a=new nr,o=new Hh,l=new Set,h=[],u=new Map,c=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,F,L,H,W){let z=L.fog,G=H.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,nt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||k,nt),ot=f[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&ue("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=ct!==void 0?ct.length:0,Bt=0;G.morphAttributes.position!==void 0&&(Bt=1),G.morphAttributes.normal!==void 0&&(Bt=2),G.morphAttributes.color!==void 0&&(Bt=3);let re,tt,Lt,Vt;if(ot){let Tt=xi[ot];re=Tt.vertexShader,tt=Tt.fragmentShader}else{re=x.vertexShader,tt=x.fragmentShader;let Tt=o.getVertexShaderStage(x),ye=o.getFragmentShaderStage(x);o.update(x,Tt,ye),Lt=Tt.id,Vt=ye.id}let Kt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),te=H.isInstancedMesh===!0,De=H.isBatchedMesh===!0,Qt=!!x.map,ge=!!x.matcap,fe=!!Y,lt=fe&&Y.isPMREMTexture===!0,Rt=!!x.aoMap,yt=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,V=!!x.normalMap,ht=!!x.displacementMap,at=!!x.emissiveMap,xt=!!x.metalnessMap,_t=!!x.roughnessMap,Et=x.anisotropy>0,U=x.clearcoat>0,ce=x.diffuseRoughness>0,se=x.dispersion>0,jt=x.retroreflectivity>0,dt=x.iridescence>0,zt=x.sheen>0,$t=x.transmission>0,ee=Et&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,X=U&&!!x.clearcoatRoughnessMap,ut=ce&&!!x.diffuseRoughnessMap,Q=dt&&!!x.iridescenceMap,St=dt&&!!x.iridescenceThicknessMap,Ct=zt&&!!x.sheenColorMap,et=zt&&!!x.sheenRoughnessMap,rt=!!x.specularMap,wt=!!x.specularColorMap,Xt=!!x.specularIntensityMap,D=$t&&!!x.transmissionMap,it=$t&&!!x.thicknessMap,pt=!!x.gradientMap,Mt=!!x.alphaMap,Ut=x.alphaTest>0,Ft=!!x.alphaHash,ae=!!x.extensions,mt=pi;x.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let de=lt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Jt={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:tt,defines:x.defines,customVertexShaderID:Lt,customFragmentShaderID:Vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:De,batchingColor:De&&H._colorsTexture!==null,instancing:te,instancingColor:te&&H.instanceColor!==null,instancingMorph:te&&H.morphTexture!==null,outputColorSpace:Kt===null?i.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Qt,matcap:ge,envMap:fe,envMapMode:fe&&Y.mapping,envMapPMREM:lt,envMapMaxLod:lt?de.length-1:null,envMapSize:lt?de[0].width:null,aoMap:Rt,lightMap:yt,bumpMap:Gt,normalMap:V,displacementMap:ht,emissiveMap:at,normalMapObjectSpace:V&&x.normalMapType===yf,normalMapTangentSpace:V&&x.normalMapType===ql,packedNormalMap:V&&x.normalMapType===ql&&b2(x.normalMap.format),metalnessMap:xt,roughnessMap:_t,anisotropy:Et,anisotropyMap:ee,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:ce,diffuseRoughnessMap:ut,dispersion:se,retroreflection:jt,iridescence:dt,iridescenceMap:Q,iridescenceThicknessMap:St,sheen:zt,sheenColorMap:Ct,sheenRoughnessMap:et,specularMap:rt,specularColorMap:wt,specularIntensityMap:Xt,transmission:$t,transmissionMap:D,thicknessMap:it,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Mr&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ut,alphaHash:Ft,combine:x.combine,mapUv:Qt&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:yt&&d(x.lightMap.channel),bumpMapUv:Gt&&d(x.bumpMap.channel),normalMapUv:V&&d(x.normalMap.channel),displacementMapUv:ht&&d(x.displacementMap.channel),emissiveMapUv:at&&d(x.emissiveMap.channel),metalnessMapUv:xt&&d(x.metalnessMap.channel),roughnessMapUv:_t&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:rt&&d(x.specularMap.channel),specularColorMapUv:wt&&d(x.specularColorMap.channel),specularIntensityMapUv:Xt&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:it&&d(x.thicknessMap.channel),alphaMapUv:Mt&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(V||Et),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(Qt||Mt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&V===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:It,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Qt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Fe,decodeVideoTextureEmissive:at&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)T.push(F),T.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=f[x.type],F;if(T){let L=xi[T];F=kf.clone(L.uniforms)}else F=x.uniforms;return F}function A(x,T){let F=u.get(T);return F!==void 0?++F.usedTimes:(F=new y2(i,T,x,s),h.push(F),u.set(T,F)),F}function E(x){if(--x.usedTimes===0){let T=h.indexOf(x);h[T]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:S}}function E2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let A=o(f,d,p,_,g,m);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function h(f,d,p,_,g,m){let v=o(f,d,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,d){e.length>1&&e.sort(f||w2),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function c(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function T2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function A2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new me};break;case"SpotLight":e={position:new O,direction:new O,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function R2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C2=0;function I2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P2(i){let t=new A2,e=R2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ie,a=new Ie;function o(h){let u=0,c=0,f=0,d=0,p=0,_=0,g=0,m=0,v=0,A=0,E=0,P=0,S=0,x=0,T=0,F=0;h.sort(I2);for(let H=0,W=h.length;H<W;H++){let z=h[H],G=z.color,k=z.intensity,nt=z.distance,Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===is?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=G.r*k,c+=G.g*k,f+=G.b*k;else if(z.isSunLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=ct,n.sunShadowMap[p]=Y;let bt=j.getViewportCount();for(let Bt=0;Bt<bt;Bt++)n.sunShadowMatrix[_+Bt]=j.getMatrix(Bt),n.sunShadowCascade[_+Bt]=j._cascadeData[Bt];_+=bt,p++}n.sun[d]=ot,d++}else if(z.isDirectionalLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.directionalShadow[g]=ct,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=z.shadow.matrix,P++}n.directional[g]=ot,g++}else if(z.isSpotLight){let ot=t.get(z);ot.position.setFromMatrixPosition(z.matrixWorld),ot.color.copy(G).multiplyScalar(k),ot.distance=nt,ot.coneCos=Math.cos(z.angle),ot.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ot.decay=z.decay,n.spot[v]=ot;let j=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,j.updateMatrices(z),z.castShadow&&F++),n.spotLightMatrix[v]=j.matrix,z.castShadow){let ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.spotShadow[v]=ct,n.spotShadowMap[v]=Y,x++}v++}else if(z.isRectAreaLight){let ot=t.get(z);ot.color.copy(G).multiplyScalar(k),ot.halfWidth.set(z.width*.5,0,0),ot.halfHeight.set(0,z.height*.5,0),n.rectArea[A]=ot,A++}else if(z.isPointLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),ot.distance=z.distance,ot.decay=z.decay,z.castShadow){let j=z.shadow,ct=e.get(z);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,ct.shadowCameraNear=j.camera.near,ct.shadowCameraFar=j.camera.far,n.pointShadow[m]=ct,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=z.shadow.matrix,S++}n.point[m]=ot,m++}else if(z.isHemisphereLight){let ot=t.get(z);ot.skyColor.copy(z.color).multiplyScalar(k),ot.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[E]=ot,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==A||L.hemiLength!==E||L.numSunShadows!==p||L.numDirectionalShadows!==P||L.numPointShadows!==S||L.numSpotShadows!==x||L.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,L.sunLength=d,L.directionalLength=g,L.pointLength=m,L.spotLength=v,L.rectAreaLength=A,L.hemiLength=E,L.numSunShadows=p,L.numDirectionalShadows=P,L.numPointShadows=S,L.numSpotShadows=x,L.numSpotMaps=T,n.version=C2++)}function l(h,u){let c=0,f=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let v=0,A=h.length;v<A;v++){let E=h[v];if(E.isSunLight){let P=n.sun[c];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),c++}else if(E.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),f++}else if(E.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let P=n.rectArea[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function od(i){let t=new P2(i),e=[],n=[],s=[];function r(c){u.camera=c,e.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function o(c){n.push(c)}function l(){t.setup(e),s.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function h(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function L2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new od(i),t.set(s,[o])):r>=a.length?(o=new od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`,U2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],F2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ld=new Ie,Pa=new O,Uh=new O;function O2(i,t,e){let n=new $i,s=new gt,r=new gt,a=new ze,o=new qo,l=new Yo,h={},u=e.maxTextureSize,c={[es]:xn,[xn]:es,[Sn]:Sn},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(S,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Ju&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let F=i.getRenderTarget(),L=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),W=i.state;W.setBlending(bs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=S.length;G<k;G++){let nt=S[G],Y=nt.shadow;if(Y===void 0){ue("WebGLShadowMap:",nt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ot=Y.getFrameExtents();s.multiply(ot),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===yr){if(nt.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Nn(s.x,s.y,{format:is,type:ti,minFilter:bn,magFilter:bn,generateMipmaps:!1}),Y.map.texture.name=nt.name+".shadowMap",Y.map.depthTexture=new Pi(s.x,s.y,En),Y.map.depthTexture.name=nt.name+".shadowMapDepth",Y.map.depthTexture.format=ui,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe}else nt.isPointLight?(Y.map=new Da(s.x),Y.map.depthTexture=new ia(s.x,Qn)):(Y.map=new Nn(s.x,s.y),Y.map.depthTexture=new Pi(s.x,s.y,Qn)),Y.map.depthTexture.name=nt.name+".shadowMap",Y.map.depthTexture.format=ui,this.type===Ms?(Y.map.depthTexture.compareFunction=j?yh:vh,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ct=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();nt.isPointLight!==!0&&Y.updateMatrices(nt,T);let bt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let Bt=0;Bt<ct;Bt++){let re=Y.getCamera(Bt);if(nt.isPointLight){let tt=Y.camera,Lt=Y.matrix,Vt=nt.distance||tt.far;Vt!==tt.far&&(tt.far=Vt,tt.updateProjectionMatrix()),Pa.setFromMatrixPosition(nt.matrixWorld),tt.position.copy(Pa),Uh.copy(tt.position),Uh.add(U2[Bt]),tt.up.copy(F2[Bt]),tt.lookAt(Uh),tt.updateMatrixWorld(),Lt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),ld.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ld,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(Y.map),i.clear());let tt=Y.getViewport(Bt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(a)}n=Y.getFrustum(Bt),E(x,T,re,nt,bt,this.type)}Y.isPointLightShadow!==!0&&this.type===yr&&v(Y,T),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,L,H)};function v(S,x){let T=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Nn(s.x,s.y,{format:is,type:ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,T,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,T,d,_,null)}function A(S,x,T,F){let L=null,H=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(H!==void 0)L=H;else if(L=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=L.uuid,z=x.uuid,G=h[W];G===void 0&&(G={},h[W]=G);let k=G[z];k===void 0&&(k=L.clone(),G[z]=k,x.addEventListener("dispose",P)),L=k}if(L.visible=x.visible,L.wireframe=x.wireframe,F===yr?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:c[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=i.properties.get(L);W.light=T}return L}function E(S,x,T,F,L,H){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&H===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let G=t.update(S),k=S.material;if(Array.isArray(k)){let nt=G.groups;for(let Y=0,ot=nt.length;Y<ot;Y++){let j=nt[Y],ct=k[j.materialIndex];if(ct&&ct.visible){let bt=A(S,ct,F,H);S.onBeforeShadow(i,S,x,T,G,bt,j),i.renderBufferDirect(T,null,G,bt,S,j),S.onAfterShadow(i,S,x,T,G,bt,j)}}}else if(k.visible){let nt=A(S,k,F,H);S.onBeforeShadow(i,S,x,T,G,nt,null),i.renderBufferDirect(T,null,G,nt,S,null),S.onAfterShadow(i,S,x,T,G,nt,null)}}let z=S.children;for(let G=0,k=z.length;G<k;G++)E(z[G],x,T,F,L,H)}function P(S){S.target.removeEventListener("dispose",P);for(let T in h){let F=h[T],L=S.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function B2(i,t){function e(){let D=!1,it=new ze,pt=null,Mt=new ze(0,0,0,0);return{setMask:function(Ut){pt!==Ut&&!D&&(i.colorMask(Ut,Ut,Ut,Ut),pt=Ut)},setLocked:function(Ut){D=Ut},setClear:function(Ut,Ft,ae,mt,de){de===!0&&(Ut*=mt,Ft*=mt,ae*=mt),it.set(Ut,Ft,ae,mt),Mt.equals(it)===!1&&(i.clearColor(Ut,Ft,ae,mt),Mt.copy(it))},reset:function(){D=!1,pt=null,Mt.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,pt=null,Mt=null,Ut=null;return{setReversed:function(Ft){if(it!==Ft){let ae=t.get("EXT_clip_control");Ft?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),it=Ft;let mt=Ut;Ut=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(Ft){Ft?It(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ft){pt!==Ft&&!D&&(i.depthMask(Ft),pt=Ft)},setFunc:function(Ft){if(it&&(Ft=If[Ft]),Mt!==Ft){switch(Ft){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ft}},setLocked:function(Ft){D=Ft},setClear:function(Ft){Ut!==Ft&&(Ut=Ft,it&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){D=!1,pt=null,Mt=null,Ut=null,it=!1}}}function s(){let D=!1,it=null,pt=null,Mt=null,Ut=null,Ft=null,ae=null,mt=null,de=null;return{setTest:function(Jt){D||(Jt?It(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Jt){it!==Jt&&!D&&(i.stencilMask(Jt),it=Jt)},setFunc:function(Jt,Tt,ye){(pt!==Jt||Mt!==Tt||Ut!==ye)&&(i.stencilFunc(Jt,Tt,ye),pt=Jt,Mt=Tt,Ut=ye)},setOp:function(Jt,Tt,ye){(Ft!==Jt||ae!==Tt||mt!==ye)&&(i.stencilOp(Jt,Tt,ye),Ft=Jt,ae=Tt,mt=ye)},setLocked:function(Jt){D=Jt},setClear:function(Jt){de!==Jt&&(i.clearStencil(Jt),de=Jt)},reset:function(){D=!1,it=null,pt=null,Mt=null,Ut=null,Ft=null,ae=null,mt=null,de=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},c={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,A=null,E=null,P=null,S=null,x=null,T=new me(0,0,0),F=0,L=!1,H=null,W=null,z=null,G=null,k=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=ot>=2);let ct=null,bt={},Bt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),tt=new ze().fromArray(Bt),Lt=new ze().fromArray(re);function Vt(D,it,pt,Mt){let Ut=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(D,Ft),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<pt;ae++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(it+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Ft}let Kt={};Kt[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Kt[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Kt[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Kt[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(i.DEPTH_TEST),a.setFunc(Ks),V(!1),ht(Qc),It(i.CULL_FACE),yt(bs);function It(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function te(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function De(D,it){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[D]===it?!1:(i.bindFramebuffer(D,it),f[D]=it,!0)}function Qt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ge(D,it){let pt=p,Mt=!1;if(D){pt=d.get(it),pt===void 0&&(pt=[],d.set(it,pt));let Ut=D.textures;if(pt.length!==Ut.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ae=Ut.length;Ft<ae;Ft++)pt[Ft]=i.COLOR_ATTACHMENT0+Ft;pt.length=Ut.length,Mt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(pt)}function fe(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let lt={[Ss]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};lt[tf]=i.MIN,lt[ef]=i.MAX;let Rt={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(D,it,pt,Mt,Ut,Ft,ae,mt,de,Jt){if(D===bs){g===!0&&(te(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),D!==Ku){if(D!==m||Jt!==L){if((v!==Ss||P!==Ss)&&(i.blendEquation(i.FUNC_ADD),v=Ss,P=Ss),Jt)switch(D){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",D);break}A=null,E=null,S=null,x=null,T.set(0,0,0),F=0,m=D,L=Jt}return}Ut=Ut||it,Ft=Ft||pt,ae=ae||Mt,(it!==v||Ut!==P)&&(i.blendEquationSeparate(lt[it],lt[Ut]),v=it,P=Ut),(pt!==A||Mt!==E||Ft!==S||ae!==x)&&(i.blendFuncSeparate(Rt[pt],Rt[Mt],Rt[Ft],Rt[ae]),A=pt,E=Mt,S=Ft,x=ae),(mt.equals(T)===!1||de!==F)&&(i.blendColor(mt.r,mt.g,mt.b,de),T.copy(mt),F=de),m=D,L=!1}function Gt(D,it){D.side===Sn?te(i.CULL_FACE):It(i.CULL_FACE);let pt=D.side===xn;it&&(pt=!pt),V(pt),D.blending===Mr&&D.transparent===!1?yt(bs):yt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Mt=D.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(D){H!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),H=D)}function ht(D){D!==$u?(It(i.CULL_FACE),D!==W&&(D===Qc?i.cullFace(i.BACK):D===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),W=D}function at(D){D!==z&&(Y&&i.lineWidth(D),z=D)}function xt(D,it,pt){D?(It(i.POLYGON_OFFSET_FILL),(G!==it||k!==pt)&&(G=it,k=pt,a.getReversed()&&(it=-it,pt=-pt),i.polygonOffset(it,pt))):te(i.POLYGON_OFFSET_FILL)}function _t(D){D?It(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function Et(D){D===void 0&&(D=i.TEXTURE0+nt-1),ct!==D&&(i.activeTexture(D),ct=D)}function U(D,it,pt){pt===void 0&&(ct===null?pt=i.TEXTURE0+nt-1:pt=ct);let Mt=bt[pt];Mt===void 0&&(Mt={type:void 0,texture:void 0},bt[pt]=Mt),(Mt.type!==D||Mt.texture!==it)&&(ct!==pt&&(i.activeTexture(pt),ct=pt),i.bindTexture(D,it||Kt[D]),Mt.type=D,Mt.texture=it)}function ce(){let D=bt[ct];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function dt(){try{i.texSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function zt(){try{i.texSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function X(){try{i.texImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function ut(){try{i.texImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function Q(D){return c[D]!==void 0?c[D]:i.getParameter(D)}function St(D,it){c[D]!==it&&(i.pixelStorei(D,it),c[D]=it)}function Ct(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function et(D){Lt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Lt.copy(D))}function rt(D,it){let pt=h.get(it);pt===void 0&&(pt=new WeakMap,h.set(it,pt));let Mt=pt.get(D);Mt===void 0&&(Mt=i.getUniformBlockIndex(it,D.name),i.uniformBlockBinding(it,Mt,Mt),pt.set(D,Mt))}function wt(D,it,pt){let Ut=h.get(it).get(D);l[Ut]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,pt),l[Ut]=pt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},c={},ct=null,bt={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,A=null,E=null,P=null,S=null,x=null,T=new me(0,0,0),F=0,L=!1,H=null,W=null,z=null,G=null,k=null,tt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:te,bindFramebuffer:De,getBoundFramebuffer:Qt,drawBuffers:ge,useProgram:fe,setBlending:yt,setMaterial:Gt,setFlipSided:V,setCullFace:ht,setLineWidth:at,setPolygonOffset:xt,setScissorTest:_t,activeTexture:Et,bindTexture:U,unbindTexture:ce,compressedTexImage2D:se,compressedTexImage3D:jt,texImage2D:X,texImage3D:ut,pixelStorei:St,getParameter:Q,updateUBOMapping:rt,uniformBlockBinding:wt,texStorage2D:C,texStorage3D:y,texSubImage2D:dt,texSubImage3D:zt,compressedTexSubImage2D:$t,compressedTexSubImage3D:ee,scissor:Ct,viewport:et,reset:Xt}}function k2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new gt,u=new WeakMap,c=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return g?new OffscreenCanvas(C,y):Qs("canvas")}function v(C,y,X){let ut=1,Q=ee(C);if((Q.width>X||Q.height>X)&&(ut=X/Math.max(Q.width,Q.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let St=Math.floor(ut*Q.width),Ct=Math.floor(ut*Q.height);f===void 0&&(f=m(St,Ct));let et=y?m(St,Ct):f;return et.width=St,et.height=Ct,et.getContext("2d").drawImage(C,0,0,St,Ct),ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+St+"x"+Ct+")."),et}else return"data"in C&&ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function A(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){i.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,X,ut,Q,St=!1){if(C!==null){if(i[C]!==void 0)return i[C];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ct;ut&&(Ct=t.get("EXT_texture_norm16"),Ct||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=y;if(y===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8),X===i.UNSIGNED_SHORT&&Ct&&(et=Ct.R16_EXT),X===i.SHORT&&Ct&&(et=Ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),y===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8),X===i.UNSIGNED_SHORT&&Ct&&(et=Ct.RG16_EXT),X===i.SHORT&&Ct&&(et=Ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),y===i.RGB&&(X===i.UNSIGNED_SHORT&&Ct&&(et=Ct.RGB16_EXT),X===i.SHORT&&Ct&&(et=Ct.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),y===i.RGBA){let rt=St?Jr:Ae.getTransfer(Q);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=rt===Fe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ct&&(et=Ct.RGBA16_EXT),X===i.SHORT&&Ct&&(et=Ct.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,y){let X;return C?y===null||y===Qn||y===ws?X=i.DEPTH24_STENCIL8:y===En?X=i.DEPTH32F_STENCIL8:y===Sr&&(X=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Qn||y===ws?X=i.DEPTH_COMPONENT24:y===En?X=i.DEPTH_COMPONENT32F:y===Sr&&(X=i.DEPTH_COMPONENT16),X}function T(C,y){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function F(C){let y=new WeakRef(C);n.get(C).__ref=y,p.add(y),_.register(C,y,y)}function L(C){let y=n.get(C).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function H(C){z(C.target)}function W(C){G(C.target)}function z(C){C.removeEventListener("dispose",H),L(C),nt(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&c.delete(C)}function G(C){C.removeEventListener("dispose",W),L(C),ot(C)}function k(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):z(y))}p.clear(),c.clear()}function nt(C){let y=n.get(C);if(y.__webglInit===void 0)return;let X=C.source,ut=d.get(X);if(ut){let Q=ut[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&Y(C),Object.keys(ut).length===0&&d.delete(X)}n.remove(C)}function Y(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let X=C.source,ut=d.get(X);delete ut[y.__cacheKey],a.memory.textures--}function ot(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&z(X),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let St=0;St<y.__webglFramebuffer[Q].length;St++)i.deleteFramebuffer(y.__webglFramebuffer[Q][St]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ut=C.textures;for(let Q=0,St=ut.length;Q<St;Q++){let Ct=n.get(ut[Q]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(ut[Q])}n.remove(C)}let j=0;function ct(){j=0}function bt(){return j}function Bt(C){j=C}function re(){let C=j;return C>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function tt(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Lt(C,y){let X=n.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ut=C.image;if(ut===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(X,C,y);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function Vt(C,y){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){yt(X,C,y);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function Kt(C,y){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){yt(X,C,y);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function It(C,y){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Gt(X,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}let te={[xs]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},De={[Xe]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[_f]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Qt={[bf]:i.NEVER,[Mh]:i.ALWAYS,[Sf]:i.LESS,[vh]:i.LEQUAL,[Ef]:i.EQUAL,[yh]:i.GEQUAL,[wf]:i.GREATER,[Tf]:i.NOTEQUAL};function ge(C,y){let X=y.magFilter,ut=y.minFilter;if(y.type===En&&y.format!==ui&&y.format!==mi&&t.has("OES_texture_float_linear")===!1&&((X!==Xe||ut!==Xe&&ut!==ll)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Xe,ut=ut!==Xe&&ut!==bn&&y.mipmaps.length>0?ll:Xe),i.texParameteri(C,i.TEXTURE_WRAP_S,te[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,te[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,te[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,De[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,De[ut]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Qt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xe||y.minFilter!==fh&&y.minFilter!==Es||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function fe(C,y){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",H),F(y));let ut=y.source,Q=d.get(ut);Q===void 0&&(Q={},d.set(ut,Q));let St=tt(y);if(St!==C.__cacheKey){Q[St]===void 0&&(Q[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),Q[St].usedTimes++;let Ct=Q[C.__cacheKey];Ct!==void 0&&(Q[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&Y(y)),C.__cacheKey=St,C.__webglTexture=Q[St].texture}return X}function lt(C,y,X){return Math.floor(Math.floor(C/X)/y)}function Rt(C,y,X,ut){let St=C.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,X,ut,y.data);else{St.sort((Xt,D)=>Xt.start-D.start);let Ct=0;for(let Xt=1;Xt<St.length;Xt++){let D=St[Ct],it=St[Xt],pt=D.start+D.count,Mt=lt(it.start,y.width,4),Ut=lt(D.start,y.width,4);it.start<=pt+1&&Mt===Ut&&lt(it.start+it.count-1,y.width,4)===Mt?D.count=Math.max(D.count,it.start+it.count-D.start):(++Ct,St[Ct]=it)}St.length=Ct+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Xt=0,D=St.length;Xt<D;Xt++){let it=St[Xt],pt=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),Ut=pt%y.width,Ft=Math.floor(pt/y.width),ae=Mt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Ft,ae,mt,X,ut,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function yt(C,y,X){let ut=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ut=i.TEXTURE_3D);let Q=fe(C,y),St=y.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+X);let Ct=n.get(St);if(St.version!==Ct.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let mt=Ae.getPrimaries(Ae.workingColorSpace),de=y.colorSpace===Ni?null:Ae.getPrimaries(y.colorSpace),Jt=y.colorSpace===Ni||mt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let rt=v(y.image,!1,s.maxTextureSize);rt=$t(y,rt);let wt=r.convert(y.format,y.colorSpace),Xt=r.convert(y.type),D=S(y.internalFormat,wt,Xt,y.normalized,y.colorSpace,y.isVideoTexture);ge(ut,y);let it,pt=y.mipmaps,Mt=y.isVideoTexture!==!0,Ut=Ct.__version===void 0||Q===!0,Ft=St.dataReady,ae=T(y,rt);if(y.isDepthTexture)D=x(y.format===mi,y.type),Ut&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,D,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,wt,Xt,null));else if(y.isDataTexture)if(pt.length>0){Mt&&Ut&&e.texStorage2D(i.TEXTURE_2D,ae,D,pt[0].width,pt[0].height);for(let mt=0,de=pt.length;mt<de;mt++)it=pt[mt],Mt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,wt,Xt,it.data):e.texImage2D(i.TEXTURE_2D,mt,D,it.width,it.height,0,wt,Xt,it.data);y.generateMipmaps=!1}else Mt?(Ut&&e.texStorage2D(i.TEXTURE_2D,ae,D,rt.width,rt.height),Ft&&Rt(y,rt,wt,Xt)):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,wt,Xt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Mt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,D,pt[0].width,pt[0].height,rt.depth);for(let mt=0,de=pt.length;mt<de;mt++)if(it=pt[mt],y.format!==ei)if(wt!==null)if(Mt){if(Ft)if(y.layerUpdates.size>0){let Jt=Rh(it.width,it.height,y.format,y.type);for(let Tt of y.layerUpdates){let ye=it.data.subarray(Tt*Jt/it.data.BYTES_PER_ELEMENT,(Tt+1)*Jt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Tt,it.width,it.height,1,wt,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,rt.depth,wt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,D,it.width,it.height,rt.depth,0,it.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,rt.depth,wt,Xt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,D,it.width,it.height,rt.depth,0,wt,Xt,it.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Mt&&Ut&&e.texStorage2D(i.TEXTURE_2D,ae,D,pt[0].width,pt[0].height);for(let mt=0,de=pt.length;mt<de;mt++)it=pt[mt],y.format!==ei?wt!==null?Mt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,wt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,D,it.width,it.height,0,it.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,wt,Xt,it.data):e.texImage2D(i.TEXTURE_2D,mt,D,it.width,it.height,0,wt,Xt,it.data)}else if(y.isDataArrayTexture)if(Mt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,D,rt.width,rt.height,rt.depth),Ft)if(y.layerUpdates.size>0){let mt=Rh(rt.width,rt.height,y.format,y.type);for(let de of y.layerUpdates){let Jt=rt.data.subarray(de*mt/rt.data.BYTES_PER_ELEMENT,(de+1)*mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,rt.width,rt.height,1,wt,Xt,Jt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Xt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,rt.width,rt.height,rt.depth,0,wt,Xt,rt.data);else if(y.isData3DTexture)Mt?(Ut&&e.texStorage3D(i.TEXTURE_3D,ae,D,rt.width,rt.height,rt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Xt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,D,rt.width,rt.height,rt.depth,0,wt,Xt,rt.data);else if(y.isFramebufferTexture){if(Ut)if(Mt)e.texStorage2D(i.TEXTURE_2D,ae,D,rt.width,rt.height);else{let mt=rt.width,de=rt.height;for(let Jt=0;Jt<ae;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,D,mt,de,0,wt,Xt,null),mt>>=1,de>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==mt){mt.appendChild(rt),c.add(y),mt.onpaint=ye=>{let Ve=ye.changedElements;for(let An of c)Ve.includes(An.image)&&(An.needsUpdate=!0)},mt.requestPaint();return}let de;try{de=mt.getElementImageDefaultSize(rt)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;mt.requestPaint();return}let Jt=Math.ceil(de.width),Tt=Math.ceil(de.height);if(Jt===0||Tt===0)return;(Ut||C.__width!==Jt||C.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Jt,C.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Jt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(Mt&&Ut){let mt=ee(pt[0]);e.texStorage2D(i.TEXTURE_2D,ae,D,mt.width,mt.height)}for(let mt=0,de=pt.length;mt<de;mt++)it=pt[mt],Mt?Ft&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,wt,Xt,it):e.texImage2D(i.TEXTURE_2D,mt,D,wt,Xt,it);y.generateMipmaps=!1}else if(Mt){if(Ut){let mt=ee(rt);e.texStorage2D(i.TEXTURE_2D,ae,D,mt.width,mt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Xt,rt)}else e.texImage2D(i.TEXTURE_2D,0,D,wt,Xt,rt);A(y)&&y.mipmapsAutoUpdate===!0&&E(ut),Ct.__version=St.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Gt(C,y,X){if(y.image.length!==6)return;let ut=fe(C,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let St=n.get(Q);if(Q.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+X);let Ct=Ae.getPrimaries(Ae.workingColorSpace),et=y.colorSpace===Ni?null:Ae.getPrimaries(y.colorSpace),rt=y.colorSpace===Ni||Ct===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=y.isCompressedTexture||y.image[0].isCompressedTexture,Xt=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Tt=0;Tt<6;Tt++)!wt&&!Xt?D[Tt]=v(y.image[Tt],!0,s.maxCubemapSize):D[Tt]=Xt?y.image[Tt].image:y.image[Tt],D[Tt]=$t(y,D[Tt]);let it=D[0],pt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),Ut=S(y.internalFormat,pt,Mt,y.normalized,y.colorSpace),Ft=y.isVideoTexture!==!0,ae=St.__version===void 0||ut===!0,mt=Q.dataReady,de=T(y,it);ge(i.TEXTURE_CUBE_MAP,y);let Jt;if(y.isDepthTexture){if(Ut=x(y.format===mi,y.type),ae)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,it.width,it.height,0,pt,Mt,null)}else if(wt){Ft&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ut,it.width,it.height);for(let Tt=0;Tt<6;Tt++){Jt=D[Tt].mipmaps;for(let ye=0;ye<Jt.length;ye++){let Ve=Jt[ye];y.format!==ei?pt!==null?Ft?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye,0,0,Ve.width,Ve.height,pt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye,Ut,Ve.width,Ve.height,0,Ve.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye,0,0,Ve.width,Ve.height,pt,Mt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye,Ut,Ve.width,Ve.height,0,pt,Mt,Ve.data)}}}else{if(Jt=y.mipmaps,Ft&&ae){Jt.length>0&&de++;let Tt=ee(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ut,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Xt){Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,D[Tt].width,D[Tt].height,pt,Mt,D[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,D[Tt].width,D[Tt].height,0,pt,Mt,D[Tt].data);for(let ye=0;ye<Jt.length;ye++){let An=Jt[ye].image[Tt].image;Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye+1,0,0,An.width,An.height,pt,Mt,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye+1,Ut,An.width,An.height,0,pt,Mt,An.data)}}else{Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,pt,Mt,D[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,pt,Mt,D[Tt]);for(let ye=0;ye<Jt.length;ye++){let Ve=Jt[ye];Ft?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye+1,0,0,pt,Mt,Ve.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ye+1,Ut,pt,Mt,Ve.image[Tt])}}}A(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),St.__version=Q.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function V(C,y,X,ut,Q,St){let Ct=r.convert(X.format,X.colorSpace),et=r.convert(X.type),rt=S(X.internalFormat,Ct,et,X.normalized,X.colorSpace),wt=n.get(y),Xt=n.get(X);if(Xt.__renderTarget=y,!wt.__hasExternalTextures){let D=Math.max(1,y.width>>St),it=Math.max(1,y.height>>St);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,St,rt,D,it,y.depth,0,Ct,et,null):e.texImage2D(Q,St,rt,D,it,0,Ct,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,Q,Xt.__webglTexture,0,jt(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,Q,Xt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let ut=y.depthTexture,Q=ut&&ut.isDepthTexture?ut.type:null,St=x(y.stencilBuffer,Q),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(y),St,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(y),St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,C)}else{let ut=y.textures;for(let Q=0;Q<ut.length;Q++){let St=ut[Q],Ct=r.convert(St.format,St.colorSpace),et=r.convert(St.type),rt=S(St.internalFormat,Ct,et,St.normalized,St.colorSpace);dt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(y),rt,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(y),rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,rt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(C,y,X){let ut=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let St=ut?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||St.width!==y.width||St.height!==y.height)&&(St.width=y.width,St.height=y.height,y.depthTexture.needsUpdate=!0),ut?It(y.depthTexture,0):Lt(y.depthTexture,0);let Ct=Q.__webglTexture,et=jt(y),rt=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,wt=y.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ui)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,rt,Ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,wt,rt,Ct,0);else if(y.depthTexture.format===mi)dt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,rt,Ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,wt,rt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(C){let y=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ut){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ut.removeEventListener("dispose",Q)};ut.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=ut}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let ut=0;ut<6;ut++)at(y.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?at(y.__webglFramebuffer[0],C,0):at(y.__webglFramebuffer,C,0);else if(X){y.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ut]),y.__webglDepthbuffer[ut]===void 0)y.__webglDepthbuffer[ut]=i.createRenderbuffer(),ht(y.__webglDepthbuffer[ut],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,St)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ht(y.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,y,X){let ut=n.get(C);y!==void 0&&V(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&xt(C)}function Et(C){let y=C.texture,X=n.get(C),ut=n.get(y);C.addEventListener("dispose",W),F(C);let Q=C.textures,St=C.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=y.version,a.memory.textures++),St){X.__webglFramebuffer=[];for(let et=0;et<6;et++)if(y.mipmaps.length>0){X.__webglFramebuffer[et]=[];for(let rt=0;rt<y.mipmaps.length;rt++)X.__webglFramebuffer[et][rt]=i.createFramebuffer()}else X.__webglFramebuffer[et]=i.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let et=0;et<y.mipmaps.length;et++)X.__webglFramebuffer[et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let et=0,rt=Q.length;et<rt;et++){let wt=n.get(Q[et]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let et=0;et<Q.length;et++){let rt=Q[et];X.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[et]);let wt=r.convert(rt.format,rt.colorSpace),Xt=r.convert(rt.type),D=S(rt.internalFormat,wt,Xt,rt.normalized,rt.colorSpace,C.isXRRenderTarget===!0),it=jt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,X.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),ge(i.TEXTURE_CUBE_MAP,y);for(let et=0;et<6;et++)if(y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)V(X.__webglFramebuffer[et][rt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,rt);else V(X.__webglFramebuffer[et],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);A(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let et=0,rt=Q.length;et<rt;et++){let wt=Q[et],Xt=n.get(wt),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Xt.__webglTexture),ge(D,wt),V(X.__webglFramebuffer,C,wt,i.COLOR_ATTACHMENT0+et,D,0),A(wt)&&E(D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ut.__webglTexture),ge(et,y),y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)V(X.__webglFramebuffer[rt],C,y,i.COLOR_ATTACHMENT0,et,rt);else V(X.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,et,0);A(y)?E(et):y.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&xt(C)}function U(C){let y=C.textures;for(let X=0,ut=y.length;X<ut;X++){let Q=y[X];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let St=P(C),Ct=n.get(Q).__webglTexture;e.bindTexture(St,Ct),E(St),e.unbindTexture()}}}let ce=[];function se(C){if(C.samples>0){if(dt(C)===!1){let y=C.textures,X=C.width,ut=C.height,Q=i.COLOR_BUFFER_BIT,St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),et=y.length>1;if(et)for(let wt=0;wt<y.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<y.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Xt=n.get(y[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,X,ut,0,0,X,ut,Q,i.NEAREST),l===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ce.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let wt=0;wt<y.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Xt=n.get(y[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function jt(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function zt(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function $t(C,y){let X=C.colorSpace,ut=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Zr&&X!==Ni&&(Ae.getTransfer(X)===Fe?(ut!==ei||Q!==Cn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",X)),y}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=re,this.resetTextureUnits=ct,this.getTextureUnits=bt,this.setTextureUnits=Bt,this.setTexture2D=Lt,this.setTexture2DArray=Vt,this.setTexture3D=Kt,this.setTextureCube=It,this.rebindTextures=_t,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=dt,this.dispose=k}function z2(i,t){function e(n,s=Ni){let r,a=Ae.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===ei)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===is)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===wa||n===Ta||n===Aa||n===Ra)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===bl||n===Sl||n===El||n===Ca||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Hl||n===Gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Ia||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G2=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:H2,fragmentShader:G2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Vh,m={},v=e.getContextAttributes(),A=null,E=null,P=[],S=[],x=new gt,T=null,F=null,L=new dn;L.viewport=new ze;let H=new dn;H.viewport=new ze;let W=[L,H],z=new rl,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Lt=P[tt];return Lt===void 0&&(Lt=new ir,P[tt]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(tt){let Lt=P[tt];return Lt===void 0&&(Lt=new ir,P[tt]=Lt),Lt.getGripSpace()},this.getHand=function(tt){let Lt=P[tt];return Lt===void 0&&(Lt=new ir,P[tt]=Lt),Lt.getHandSpace()};function nt(tt){let Lt=S.indexOf(tt.inputSource);if(Lt===-1)return;let Vt=P[Lt];Vt!==void 0&&(Vt.update(tt.inputSource,tt.frame,h||a),Vt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<P.length;tt++){let Lt=S[tt];Lt!==null&&(S[tt]=null,P[tt].disconnect(Lt))}G=null,k=null,g.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(A),d=null,f=null,c=null,s=null,E=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Kt=null,It=null;v.depth&&(It=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=v.stencil?mi:ui,Kt=v.stencil?ws:Qn);let te={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Nn(f.textureWidth,f.textureHeight,{format:ei,type:Cn,depthTexture:new Pi(f.textureWidth,f.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Nn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(tt){for(let Lt=0;Lt<tt.removed.length;Lt++){let Vt=tt.removed[Lt],Kt=S.indexOf(Vt);Kt>=0&&(S[Kt]=null,P[Kt].disconnect(Vt))}for(let Lt=0;Lt<tt.added.length;Lt++){let Vt=tt.added[Lt],Kt=S.indexOf(Vt);if(Kt===-1){for(let te=0;te<P.length;te++)if(te>=S.length){S.push(Vt),Kt=te;break}else if(S[te]===null){S[te]=Vt,Kt=te;break}if(Kt===-1)break}let It=P[Kt];It&&It.connect(Vt)}}function j(tt,Lt){Lt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Lt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Lt=tt.near,Vt=tt.far;g.texture!==null&&(g.depthNear>0&&(Lt=g.depthNear),g.depthFar>0&&(Vt=g.depthFar)),z.near=H.near=L.near=Lt,z.far=H.far=L.far=Vt,(G!==z.near||k!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,k=z.far),z.layers.mask=tt.layers.mask|6,L.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let Kt=tt.parent,It=z.cameras;j(z,Kt);for(let te=0;te<It.length;te++)j(It[te],Kt);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),ct(tt,z,Kt)};function ct(tt,Lt,Vt){Vt===null?tt.matrix.copy(Lt.matrixWorld):(tt.matrix.copy(Vt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Lt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Lt.projectionMatrix),tt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=No*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(tt){return m[tt]};let bt=null;function Bt(tt,Lt){if(u=Lt.getViewerPose(h||a),p=Lt,u!==null){let Vt=u.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let Kt=!1;Vt.length!==z.cameras.length&&(z.cameras.length=0,Kt=!0);for(let Qt=0;Qt<Vt.length;Qt++){let ge=Vt[Qt],fe=null;if(d!==null)fe=d.getViewport(ge);else{let Rt=c.getViewSubImage(f,ge);fe=Rt.viewport,Qt===0&&(t.setRenderTargetTextures(E,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(E))}let lt=W[Qt];lt===void 0&&(lt=new dn,lt.layers.enable(Qt),lt.viewport=new ze,W[Qt]=lt),lt.matrix.fromArray(ge.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ge.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(fe.x,fe.y,fe.width,fe.height),Qt===0&&(z.matrix.copy(lt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Kt===!0&&z.cameras.push(lt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=n.getBinding();let Qt=c.getDepthInformation(Vt[0]);Qt&&Qt.isValid&&Qt.texture&&g.init(Qt,s.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),c=n.getBinding();for(let Qt=0;Qt<Vt.length;Qt++){let ge=Vt[Qt].camera;if(ge){let fe=m[ge];fe||(fe=new sa,m[ge]=fe);let lt=c.getCameraImage(ge);fe.sourceTexture=lt}}}}for(let Vt=0;Vt<P.length;Vt++){let Kt=S[Vt],It=P[Vt];Kt!==null&&It!==void 0&&It.update(Kt,Lt,h||a)}bt&&bt(tt,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),p=null}let re=new cd;re.setAnimationLoop(Bt),this.setAnimationLoop=function(tt){bt=tt},this.dispose=function(){}}},V2=new Ie,vd=new pe;vd.set(-1,0,0,0,1,0,0,0,1);function W2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,A,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),c(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,A):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,E=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X2(i,t,e,n){let s={},r={};function a(v,A){let E=A.program;n.uniformBlockBinding(v,E,s[v.id])}function o(v,A){let E=s[v.id];E===void 0&&(p(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",g));let P=A.program;n.updateUBOMapping(v,P);let S=t.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function l(v){let A=i.createBuffer(),E=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(v){let A=s[v.id],E=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,x=E.length;S<x;S++){let T=E[S];if(Array.isArray(T))for(let F=0,L=T.length;F<L;F++)u(T[F],S,F,P);else u(T,S,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,E,P){if(f(v,A,E,P)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let F=0;F<x.length;F++){let L=x[F],H=_(L,!0);c(L,v.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else c(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function c(v,A,E){typeof v=="number"||typeof v=="boolean"?A[E]=v:v.isMatrix3?(A[E]=v.elements[0],A[E+1]=v.elements[1],A[E+2]=v.elements[2],A[E+3]=0,A[E+4]=v.elements[3],A[E+5]=v.elements[4],A[E+6]=v.elements[5],A[E+7]=0,A[E+8]=v.elements[6],A[E+9]=v.elements[7],A[E+10]=v.elements[8],A[E+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-E),E):v.toArray(A,E)}function f(v,A,E,P){let S=v.value,x=A+"_"+E;if(Array.isArray(S)){P[x]===void 0&&(P[x]=[]);let T=P[x],F=!1;for(let L=0;L<S.length;L++)d(S[L],T,L)===!0&&(F=!0);return F}return d(S,P,x)}function d(v,A,E){if(A[E]===void 0)return typeof v=="number"||typeof v=="boolean"?A[E]=v:ArrayBuffer.isView(v)?A[E]=v.slice():A[E]=v.clone(),!0;{let P=A[E];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return A[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function p(v){let A=v.uniforms,E=0,P=16;for(let x=0,T=A.length;x<T;x++){let F=Array.isArray(A[x])?A[x]:[A[x]];for(let L=0,H=F.length;L<H;L++){let W=F[L],z=Array.isArray(W.value)?W.value:[W.value],G=Array.isArray(A[x])||Array.isArray(W.value),k=E;for(let Y=0,ot=z.length;Y<ot;Y++){let j=z[Y],ct=_(j,G),bt=E%P,Bt=bt%ct.boundary,re=bt+Bt;E+=Bt,re!==0&&P-re<ct.storage&&(E+=P-re),Y===0&&(k=E),E+=ct.storage}let nt=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new nt((E-k)/Float32Array.BYTES_PER_ELEMENT),W.__offset=k}}let S=E%P;return S>0&&(E+=P-S),v.__size=E,v.__cache={},this}function _(v,A){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(v){let A=v.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Y2(){return gi===null&&(gi=new ea(q2,16,16,is,ti),gi.name="DFG_LUT",gi.minFilter=bn,gi.magFilter=bn,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Na=class{constructor(t={}){let{canvas:e=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([ml,pl,dl]),m=new Set([Cn,Qn,Sr,ws,hl,ul]),v=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,S=null,x=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,H=!1,W=null,z=null,G=null,k=null;this._outputColorSpace=hn;let nt=0,Y=0,ot=null,j=-1,ct=null,bt=new ze,Bt=new ze,re=null,tt=new me(0),Lt=0,Vt=e.width,Kt=e.height,It=1,te=null,De=null,Qt=new ze(0,0,Vt,Kt),ge=new ze(0,0,Vt,Kt),fe=!1,lt=new $i,Rt=new Bo,yt=!1,Gt=!1,V=new Ie,ht=new O,at=new ze,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Et(){return ot===null?It:1}let U=n;function ce(b,B){return e.getContext(b,B)}let se,jt,dt,zt,$t,ee,C,y,X,ut,Q,St,Ct,et,rt,wt,Xt,D,it,pt,Mt,Ut,Ft;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let B="webgl2";if(U=ce(B,b),U===null)throw ce(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(b){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),oe("WebGLRenderer: "+b.message),b}function ae(){se=new sg(U),se.init(),Mt=new z2(U,se),jt=new Y1(U,se,t,Mt),dt=new B2(U,se),jt.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),z=U.createFramebuffer(),G=U.createFramebuffer(),k=U.createFramebuffer(),zt=new og(U),$t=new E2,ee=new k2(U,se,dt,$t,jt,Mt,zt),C=new ig(L),y=new ap(U),Ut=new X1(U,y),X=new rg(U,y,zt,Ut),ut=new cg(U,X,y,Ut,zt),D=new lg(U,jt,ee),rt=new $1($t),Q=new S2(L,C,se,jt,Ut,rt),St=new W2(L,$t),Ct=new T2,et=new L2(se),Xt=new W1(L,C,dt,ut,p,l),wt=new O2(L,ut,jt),Ft=new X2(U,zt,jt,dt),it=new q1(U,se,zt),pt=new ag(U,se,zt),zt.programs=Q.programs,L.capabilities=jt,L.extensions=se,L.properties=$t,L.renderLists=Ct,L.shadowMap=wt,L.state=dt,L.info=zt}_!==Cn&&(F=new ug(_,e.width,e.height,o,s,r));let mt=new Wh(L,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(b){b===void 0||b===It||(It=b,this.setSize(Vt,Kt,!1))},this.getSize=function(b){return b.set(Vt,Kt)},this.setSize=function(b,B,K=!0){if(mt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=b,Kt=B,e.width=Math.floor(b*It),e.height=Math.floor(B*It),K===!0&&(e.style.width=b+"px",e.style.height=B+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(Vt*It,Kt*It).floor()},this.setDrawingBufferSize=function(b,B,K){Vt=b,Kt=B,It=K,e.width=Math.floor(b*K),e.height=Math.floor(B*K),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(_===Cn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(bt)},this.getViewport=function(b){return b.copy(Qt)},this.setViewport=function(b,B,K,q){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,B,K,q),dt.viewport(bt.copy(Qt).multiplyScalar(Et()).round())},this.getScissor=function(b){return b.copy(ge)},this.setScissor=function(b,B,K,q){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,B,K,q),dt.scissor(Bt.copy(ge).multiplyScalar(Et()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(b){dt.setScissorTest(fe=b)},this.setOpaqueSort=function(b){te=b},this.setTransparentSort=function(b){De=b},this.getClearColor=function(b){return b.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,K=!0){let q=0;if(b){let $=!1;if(ot!==null){let Nt=ot.texture.format;$=g.has(Nt)}if($){let Nt=ot.texture.type,Wt=m.has(Nt),Pt=Xt.getClearColor(),kt=Xt.getClearAlpha(),ne=Pt.r,ie=Pt.g,xe=Pt.b;Wt?(v[0]=ne,v[1]=ie,v[2]=xe,v[3]=kt,U.clearBufferuiv(U.COLOR,0,v)):(A[0]=ne,A[1]=ie,A[2]=xe,A[3]=kt,U.clearBufferiv(U.COLOR,0,A))}else q|=U.COLOR_BUFFER_BIT}B&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),W=b},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),F!==null&&F.dispose(),Xt.dispose(),Ct.dispose(),et.dispose(),ee.dispose(),$t.dispose(),C.dispose(),ut.dispose(),X.dispose(),Ut.dispose(),Ft.dispose(),Q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ls),mt.removeEventListener("sessionend",yi),qn.stop()};function de(b){b.preventDefault(),Kr("WebGLRenderer: Context Lost."),H=!0}function Jt(){Kr("WebGLRenderer: Context Restored."),H=!1;let b=zt.autoReset,B=wt.enabled,K=wt.autoUpdate,q=wt.needsUpdate,$=wt.type;ae(),zt.autoReset=b,wt.enabled=B,wt.autoUpdate=K,wt.needsUpdate=q,wt.type=$}function Tt(b){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){let B=b.target;B.removeEventListener("dispose",ye),Ve(B)}function Ve(b){An(b),$t.remove(b)}function An(b){let B=$t.get(b).programs;B!==void 0&&(B.forEach(function(K){Q.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,K,q,$,Nt){B===null&&(B=xt);let Wt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Pt=ka(b,B,K,q,$);dt.setMaterial(q,Wt);let kt=K.index,ne=1;if(q.wireframe===!0){if(kt=X.getWireframeAttribute(K),kt===void 0)return;ne=2}let ie=K.drawRange,xe=K.attributes.position,Zt=ie.start*ne,be=(ie.start+ie.count)*ne;Nt!==null&&(Zt=Math.max(Zt,Nt.start*ne),be=Math.min(be,(Nt.start+Nt.count)*ne)),kt!==null?(Zt=Math.max(Zt,0),be=Math.min(be,kt.count)):xe!=null&&(Zt=Math.max(Zt,0),be=Math.min(be,xe.count));let Ge=be-Zt;if(Ge<0||Ge===1/0)return;Ut.setup($,q,Pt,K,kt);let Ne,Se=it;if(kt!==null&&(Ne=y.get(kt),Se=pt,Se.setIndex(Ne)),$.isMesh)q.wireframe===!0?(dt.setLineWidth(q.wireframeLinewidth*Et()),Se.setMode(U.LINES)):Se.setMode(U.TRIANGLES);else if($.isLine){let rn=q.linewidth;rn===void 0&&(rn=1),dt.setLineWidth(rn*Et()),$.isLineSegments?Se.setMode(U.LINES):$.isLineLoop?Se.setMode(U.LINE_LOOP):Se.setMode(U.LINE_STRIP)}else $.isPoints?Se.setMode(U.POINTS):$.isSprite&&Se.setMode(U.TRIANGLES);if($.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let rn=$._multiDrawStarts,qt=$._multiDrawCounts,an=$._multiDrawCount,Ce=kt?y.get(kt).bytesPerElement:1,si=$t.get(q).currentProgram.getUniforms();for(let $e=0;$e<an;$e++)si.setValue(U,"_gl_DrawID",$e),Se.render(rn[$e]/Ce,qt[$e])}else if($.isInstancedMesh)Se.renderInstances(Zt,Ge,$.count);else if(K.isInstancedBufferGeometry){let rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,qt=Math.min(K.instanceCount,rn);Se.renderInstances(Zt,Ge,qt)}else Se.render(Zt,Ge)};function ni(b,B,K,q){W!==null&&b.isNodeMaterial&&W.setObject(q,b),yt===!0&&rt.setState(b,K,!1),b.transparent===!0&&b.side===Sn&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,Yn(b,B,q),b.side=es,b.needsUpdate=!0,Yn(b,B,q),b.side=Sn):Yn(b,B,q)}this.compile=function(b,B,K=null){K===null&&(K=b),W!==null&&W.renderStart(b,B,K),S=et.get(K),S.init(B),T.push(S),K.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),b!==K&&b.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),W!==null&&W.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,yt=rt.init(this.clippingPlanes,Gt),yt===!0&&rt.setGlobalState(this.clippingPlanes,B),W!==null&&wt.render(S.state.shadowsArray,K,B);let q=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Nt=$.material;if(Nt)if(Array.isArray(Nt))for(let Wt=0;Wt<Nt.length;Wt++){let Pt=Nt[Wt];ni(Pt,K,B,$),q.add(Pt)}else ni(Nt,K,B,$),q.add(Nt)}),S=T.pop(),W!==null&&W.renderEnd(),q},this.compileAsync=function(b,B,K=null){let q=this.compile(b,B,K);return new Promise($=>{function Nt(){if(q.forEach(function(Wt){let kt=$t.get(Wt).currentProgram;(kt===void 0||kt.isReady())&&q.delete(Wt)}),q.size===0){$(b);return}setTimeout(Nt,10)}se.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ii=null;function ki(b){ii&&ii(b)}function ls(){qn.stop()}function yi(){qn.start()}let qn=new cd;qn.setAnimationLoop(ki),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(b){ii=b,mt.setAnimationLoop(b),b===null?qn.stop():qn.start()},mt.addEventListener("sessionstart",ls),mt.addEventListener("sessionend",yi),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;W!==null&&W.renderStart(b,B);let K=mt.enabled===!0&&mt.isPresenting===!0,q=F!==null&&(ot===null||K)&&F.begin(L,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(B),B=mt.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,B,ot),S=et.get(b,T.length),S.init(B),S.state.textureUnits=ee.getTextureUnits(),T.push(S),V.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Rt.setFromArrayCamera(B):lt.setFromProjectionMatrix(V,Vn,B.reversedDepth),Gt=this.localClippingEnabled,yt=rt.init(this.clippingPlanes,Gt),P=Ct.get(b,x.length),P.init(),x.push(P),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Wt=L.xr.getDepthSensingMesh();Wt!==null&&Rs(Wt,B,-1/0,L.sortObjects)}Rs(b,B,0,L.sortObjects),P.finish(),W!==null&&W.updateLights(S.state.lightsArray),L.sortObjects===!0&&P.sort(te,De),_t=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,_t&&Xt.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),yt===!0&&rt.beginShadows();let $=S.state.shadowsArray;if(wt.render($,b,B),yt===!0&&rt.endShadows(),(q&&F.hasRenderPass())===!1){let Wt=P.opaque,Pt=P.transmissive;if(S.setupLights(),B.isArrayCamera){let kt=B.cameras;if(Pt.length>0)for(let ne=0,ie=kt.length;ne<ie;ne++){let xe=kt[ne];Nr(Wt,Pt,b,xe)}_t&&Xt.render(b);for(let ne=0,ie=kt.length;ne<ie;ne++){let xe=kt[ne];Dr(P,b,xe,xe.viewport)}}else Pt.length>0&&Nr(Wt,Pt,b,B),_t&&Xt.render(b),Dr(P,b,B)}ot!==null&&Y===0&&(ee.updateMultisampleRenderTarget(ot),ee.updateRenderTargetMipmap(ot)),q&&F.end(L),b.isScene===!0&&b.onAfterRender(L,b,B),Ut.resetDefaultState(),j=-1,ct=null,T.pop(),T.length>0?(S=T[T.length-1],ee.setTextureUnits(S.state.textureUnits),yt===!0&&rt.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,W!==null&&W.renderEnd()};function Rs(b,B,K,q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Wt=B.isArrayCamera?Rt:lt;if(!b.frustumCulled||b.intersectsFrustum(Wt)){q&&at.setFromMatrixPosition(b.matrixWorld).applyMatrix4(V);let Pt=ut.update(b),kt=b.material;kt.visible&&P.push(b,Pt,kt,K,at.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let Wt=B.isArrayCamera?Rt:lt;if(!b.frustumCulled||b.intersectsFrustum(Wt)){let Pt=ut.update(b),kt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),at.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),at.copy(Pt.boundingSphere.center)),at.applyMatrix4(b.matrixWorld).applyMatrix4(V)),Array.isArray(kt)){let ne=Pt.groups;for(let ie=0,xe=ne.length;ie<xe;ie++){let Zt=ne[ie],be=kt[Zt.materialIndex];be&&be.visible&&P.push(b,Pt,be,K,at.z,Zt,B)}}else kt.visible&&P.push(b,Pt,kt,K,at.z,null,B)}}}let Nt=b.children;for(let Wt=0,Pt=Nt.length;Wt<Pt;Wt++)Rs(Nt[Wt],B,K,q)}function Dr(b,B,K,q){let{opaque:$,transmissive:Nt,transparent:Wt}=b;S.setupLightsView(K),yt===!0&&rt.setGlobalState(L.clippingPlanes,K),q&&dt.viewport(bt.copy(q)),$.length>0&&zi($,B,K),Nt.length>0&&zi(Nt,B,K),Wt.length>0&&zi(Wt,B,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Nr(b,B,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Zt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Nn(1,1,{generateMipmaps:!0,type:Zt?ti:Cn,minFilter:Es,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Nt=S.state.transmissionRenderTarget[q.id],Wt=q.viewport||bt;Nt.setSize(Wt.z*L.transmissionResolutionScale,Wt.w*L.transmissionResolutionScale);let Pt=L.getRenderTarget(),kt=L.getActiveCubeFace(),ne=L.getActiveMipmapLevel();L.setRenderTarget(Nt),L.getClearColor(tt),Lt=L.getClearAlpha(),Lt<1&&L.setClearColor(16777215,.5),L.clear(),_t&&Xt.render(K);let ie=L.toneMapping;L.toneMapping=pi;let xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),yt===!0&&rt.setGlobalState(L.clippingPlanes,q),zi(b,K,q),ee.updateMultisampleRenderTarget(Nt),ee.updateRenderTargetMipmap(Nt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let be=0,Ge=B.length;be<Ge;be++){let Ne=B[be],{object:Se,geometry:rn,material:qt,group:an}=Ne;if(qt.side===Sn&&Se.layers.test(q.layers)){let Ce=qt.side;qt.side=xn,qt.needsUpdate=!0,Hi(Se,K,q,rn,qt,an),qt.side=Ce,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ee.updateMultisampleRenderTarget(Nt),ee.updateRenderTargetMipmap(Nt))}L.setRenderTarget(Pt,kt,ne),L.setClearColor(tt,Lt),xe!==void 0&&(q.viewport=xe),L.toneMapping=ie}function zi(b,B,K){let q=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Nt=b.length;$<Nt;$++){let Wt=b[$],{object:Pt,geometry:kt,group:ne}=Wt,ie=Wt.material;ie.allowOverride===!0&&q!==null&&(ie=q),Pt.layers.test(K.layers)&&Hi(Pt,B,K,kt,ie,ne)}}function Hi(b,B,K,q,$,Nt){W!==null&&$.isNodeMaterial&&W.setObject(b,$),b.onBeforeRender(L,B,K,q,$,Nt),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(L,B,K,q,b,Nt),$.transparent===!0&&$.side===Sn&&$.forceSinglePass===!1?($.side=xn,$.needsUpdate=!0,L.renderBufferDirect(K,B,q,$,b,Nt),$.side=es,$.needsUpdate=!0,L.renderBufferDirect(K,B,q,$,b,Nt),$.side=Sn):L.renderBufferDirect(K,B,q,$,b,Nt),b.onAfterRender(L,B,K,q,$,Nt)}function hc(b){let B=0;for(let K of b)K.texture!==null&&B++;return B}function Yn(b,B,K){B.isScene!==!0&&(B=xt);let q=$t.get(b),$=S.state.lights,Nt=S.state.shadowsArray,Wt=$.state.version,Pt=Q.getParameters(b,$.state,Nt,B,K,S.state.lightProbeGridArray),kt=Q.getProgramCacheKey(Pt),ne=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let ie=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=C.get(b.envMap||q.environment,ie),q.envMapRotation=q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,ne===void 0&&(b.addEventListener("dispose",ye),ne=new Map,q.programs=ne,q.programVariants=new Map);let xe=ne.get(kt);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===Wt)return Ba(b,Pt),xe}else Pt.uniforms=Q.getUniforms(b),W!==null&&b.isNodeMaterial&&W.build(b,K,Pt),b.onBeforeCompile(Pt,L),xe=Q.acquireProgram(Pt,kt),ne.set(kt,xe),q.uniforms=Pt.uniforms;let Zt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Zt.clippingPlanes=rt.uniform),Ba(b,Pt),q.needsLights=Mi(b),q.lightsStateVersion=Wt,q.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.sunLights.value=$.state.sun,Zt.sunLightShadows.value=$.state.sunShadow,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.sunShadowMatrix.value=$.state.sunShadowMatrix,Zt.sunShadowCascade.value=$.state.sunShadowCascade,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=hc(S.state.lightProbeGridArray),q.currentProgram=xe,q.uniformsList=null,xe}function cs(b,B,K,q,$){let Nt=$t.get(b),Wt=Nt.currentProgram.id+","+q+","+$,Pt=Nt.programVariants.get(Wt);return Pt===void 0?(Pt=Yn(b,B,K),Nt.programVariants.set(Wt,Pt)):(Nt.currentProgram=Pt,Nt.uniformsList=null,Nt.outputColorSpace=q,Nt.toneMapping=$),Pt}function Cs(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=Er.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Ba(b,B){let K=$t.get(b);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function ka(b,B,K,q,$){B.isScene!==!0&&(B=xt),ee.resetTextureUnits();let Nt=B.fog,Wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Pt=ot===null?L.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ae.workingColorSpace,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ne=C.get(q.envMap||Wt,kt),ie=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xe=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Zt=!!K.morphAttributes.position,be=!!K.morphAttributes.normal,Ge=!!K.morphAttributes.color,Ne=pi;q.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ne=L.toneMapping);let Se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,rn=Se!==void 0?Se.length:0,qt=$t.get(q),an=S.state.lights;if(yt===!0&&(Gt===!0||b!==ct)){let Ue=b===ct&&q.id===j;rt.setState(q,b,Ue)}let Ce=!1,si=!1;q.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==an.state.version||$.isBatchedMesh&&qt.batching===!1||!$.isBatchedMesh&&qt.batching===!0||$.isBatchedMesh&&qt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qt.instancing===!1||!$.isInstancedMesh&&qt.instancing===!0||$.isSkinnedMesh&&qt.skinning===!1||!$.isSkinnedMesh&&qt.skinning===!0||$.isInstancedMesh&&qt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qt.instancingMorph===!1&&$.morphTexture!==null||qt.envMap!==ne||q.fog===!0&&qt.fog!==Nt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==rt.numPlanes||qt.numIntersection!==rt.numIntersection)||qt.vertexAlphas!==ie||qt.vertexTangents!==xe||qt.morphTargets!==Zt||qt.morphNormals!==be||qt.morphColors!==Ge||qt.morphTargetsCount!==rn||qt.numLightProbeGrids!==hc(S.state.lightProbeGridArray)?Ce=!0:(qt.outputColorSpace!==Pt||qt.toneMapping!==Ne)&&(si=!0):(Ce=!0,qt.__version=q.version);let $e=qt.currentProgram;(Ce===!0||si===!0)&&($e=si===!0?cs(q,B,$,Pt,Ne):Yn(q,B,$),W&&q.isNodeMaterial&&W.onUpdateProgram(q,$e,qt));let bi=!1,yn=!1,on=!1,Me=$e.getUniforms(),Oe=qt.uniforms;if(dt.useProgram($e.program)&&(bi=!0,yn=!0,on=!0),q.id!==j&&(j=q.id,yn=!0),bi||ct!==b){dt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",b.projectionMatrix),Me.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,ht.setFromMatrixPosition(b.matrixWorld)),jt.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Me.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),ct!==b&&(ct=b,yn=!0,on=!0)}if(qt.needsLights&&(an.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",an.state.sunShadowMap,ee),an.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,ee),an.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",an.state.spotShadowMap,ee),an.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",an.state.pointShadowMap,ee)),$.isSkinnedMesh){Me.setOptional(U,$,"bindMatrix"),Me.setOptional(U,$,"bindMatrixInverse");let Ue=$.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Me.setValue(U,"boneTexture",Ue.boneTexture,ee))}$.isBatchedMesh&&(Me.setOptional(U,$,"batchingTexture"),Me.setValue(U,"batchingTexture",$._matricesTexture,ee),Me.setOptional(U,$,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",$._indirectTexture,ee),Me.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",$._colorsTexture,ee));let ln=K.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&D.update($,K,$e),(yn||qt.receiveShadow!==$.receiveShadow)&&(qt.receiveShadow=$.receiveShadow,Me.setValue(U,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Oe.envMapIntensity.value=B.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Y2()),yn){if(Me.setValue(U,"toneMappingExposure",L.toneMappingExposure),qt.needsLights&&hs(Oe,on),Nt&&q.fog===!0&&St.refreshFogUniforms(Oe,Nt),St.refreshMaterialUniforms(Oe,q,It,Kt,S.state.transmissionRenderTarget[b.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ue=E,Ye=0;for(let cn of S.state.lightProbeGridArray)cn.texture!==null&&(Ue.textures[Ye]=cn.texture,Ue.min[Ye]=cn.boundingBox.min,Ue.max[Ye]=cn.boundingBox.max,Ue.resolution[Ye]=cn.resolution,Ue.intensity[Ye]=cn.intensity,Ye++);for(let cn in Ue)Ue[cn].length=Ye;Oe.probesSH.value=Ue.textures,Oe.probesMin.value=Ue.min,Oe.probesMax.value=Ue.max,Oe.probesResolution.value=Ue.resolution,Oe.probesIntensity.value=Ue.intensity}Er.upload(U,Cs(qt),Oe,ee)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Er.upload(U,Cs(qt),Oe,ee),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Me.setValue(U,"center",$.center),Me.setValue(U,"modelViewMatrix",$.modelViewMatrix),Me.setValue(U,"normalMatrix",$.normalMatrix),Me.setValue(U,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Ue=q.uniformsGroups;for(let Ye=0,cn=Ue.length;Ye<cn;Ye++){let za=Ue[Ye];Ft.update(za,$e),Ft.bind(za,$e)}}return $e}function hs(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Mi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,B,K){let q=$t.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),$t.get(b.texture).__webglTexture=B,$t.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let K=$t.get(b);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,K=0){ot=b,nt=B,Y=K;let q=null,$=!1,Nt=!1;if(b){let Pt=$t.get(b);if(Pt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(U.FRAMEBUFFER,Pt.__webglFramebuffer),bt.copy(b.viewport),Bt.copy(b.scissor),re=b.scissorTest,dt.viewport(bt),dt.scissor(Bt),dt.setScissorTest(re),j=-1;return}else if(Pt.__webglFramebuffer===void 0)ee.setupRenderTarget(b);else if(Pt.__hasExternalTextures)ee.rebindTextures(b,$t.get(b.texture).__webglTexture,$t.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ie=b.depthTexture;if(Pt.__boundDepthTexture!==ie){if(ie!==null&&$t.has(ie)&&(b.width!==ie.image.width||b.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(b)}}let kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Nt=!0);let ne=$t.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?q=ne[B][K]:q=ne[B],$=!0):b.samples>0&&ee.useMultisampledRTT(b)===!1?q=$t.get(b).__webglMultisampledFramebuffer:Array.isArray(ne)?q=ne[K]:q=ne,bt.copy(b.viewport),Bt.copy(b.scissor),re=b.scissorTest}else bt.copy(Qt).multiplyScalar(It).round(),Bt.copy(ge).multiplyScalar(It).round(),re=fe;if(K!==0&&(q=z),dt.bindFramebuffer(U.FRAMEBUFFER,q)&&dt.drawBuffers(b,q),dt.viewport(bt),dt.scissor(Bt),dt.setScissorTest(re),$){let Pt=$t.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,K)}else if(Nt){let Pt=B;for(let kt=0;kt<b.textures.length;kt++){let ne=$t.get(b.textures[kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+kt,ne.__webglTexture,K,Pt)}}else if(b!==null&&K!==0){let Pt=$t.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,K)}j=-1};function Ur(b){let B=$t.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=jt.textureFormatReadable(b.format),B.__typeReadable=jt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,K,q,$,Nt,Wt,Pt=0){if(!(b&&b.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=$t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt){let ne=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,kt);try{let ie=b.textures[Pt],xe=ie.format,Zt=ie.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt);let be=Ur(ie);if(be.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-q&&K>=0&&K<=b.height-$&&U.readPixels(B,K,q,$,Mt.convert(xe),Mt.convert(Zt),Nt)}finally{dt.bindFramebuffer(U.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(b,B,K,q,$,Nt,Wt,Pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=$t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Wt!==void 0&&(kt=kt[Wt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(B>=0&&B<=b.width-q&&K>=0&&K<=b.height-$){let ne=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,kt);let ie=b.textures[Pt],xe=ie.format,Zt=ie.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt);let be=Ur(ie);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,Nt.byteLength,U.STREAM_READ),U.readPixels(B,K,q,$,Mt.convert(xe),Mt.convert(Zt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(U.READ_FRAMEBUFFER,ne);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Cf(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Nt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ge),U.deleteSync(Ne),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,K=0){let q=Math.pow(2,-K),$=Math.floor(b.image.width*q),Nt=Math.floor(b.image.height*q),Wt=B!==null?B.x:0,Pt=B!==null?B.y:0;ee.setTexture2D(b,0),dt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Wt,Pt,$,Nt),dt.unbindTexture()},this.copyTextureToTexture=function(b,B,K=null,q=null,$=0,Nt=0){let Wt,Pt,kt,ne,ie,xe,Zt,be,Ge,Ne=b.isCompressedTexture?b.mipmaps[Nt]:b.image;if(K!==null)Wt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,kt=K.isBox3?K.max.z-K.min.z:1,ne=K.min.x,ie=K.min.y,xe=K.isBox3?K.min.z:0;else{let Me=Math.pow(2,-$);Wt=Math.floor(b.width*Me),Pt=Math.floor(b.height*Me),b.isDataArrayTexture?kt=Ne.depth:b.isData3DTexture?kt=Math.floor(Ne.depth*Me):kt=1,ne=0,ie=0,xe=0}q!==null?(Zt=q.x,be=q.y,Ge=q.z):(Zt=0,be=0,Ge=0);let Se=Mt.convert(B.format),rn=Mt.convert(B.type),qt;B.isData3DTexture?(ee.setTexture3D(B,0),qt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),qt=U.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),qt=U.TEXTURE_2D),dt.activeTexture(U.TEXTURE0),dt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let an=dt.getParameter(U.UNPACK_ROW_LENGTH),Ce=dt.getParameter(U.UNPACK_IMAGE_HEIGHT),si=dt.getParameter(U.UNPACK_SKIP_PIXELS),$e=dt.getParameter(U.UNPACK_SKIP_ROWS),bi=dt.getParameter(U.UNPACK_SKIP_IMAGES);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Ne.width),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne.height),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,ne),dt.pixelStorei(U.UNPACK_SKIP_ROWS,ie),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let yn=b.isDataArrayTexture||b.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let Me=$t.get(b),Oe=$t.get(B),ln=$t.get(Me.__renderTarget),Ue=$t.get(Oe.__renderTarget);dt.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ye=0;Ye<kt;Ye++)yn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(b).__webglTexture,$,xe+Ye),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(B).__webglTexture,Nt,Ge+Ye)),U.blitFramebuffer(ne,ie,ne+Wt,ie+Pt,Zt,be,Zt+Wt,be+Pt,U.DEPTH_BUFFER_BIT,U.NEAREST);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||$t.has(b)){let Me=$t.get(b),Oe=$t.get(B);dt.bindFramebuffer(U.READ_FRAMEBUFFER,G),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,k);for(let ln=0;ln<kt;ln++)yn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,$,xe+ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,$),on?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,Nt,Ge+ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,Nt),$!==0?U.blitFramebuffer(ne,ie,ne+Wt,ie+Pt,Zt,be,Zt+Wt,be+Pt,U.COLOR_BUFFER_BIT,U.NEAREST):on?U.copyTexSubImage3D(qt,Nt,Zt,be,Ge+ln,ne,ie,Wt,Pt):U.copyTexSubImage2D(qt,Nt,Zt,be,ne,ie,Wt,Pt);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else on?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(qt,Nt,Zt,be,Ge,Wt,Pt,kt,Se,rn,Ne.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(qt,Nt,Zt,be,Ge,Ne.width,Ne.height,kt,Se,Ne.data):U.texSubImage3D(qt,Nt,Zt,be,Ge,Wt,Pt,kt,Se,rn,Ne):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Nt,Zt,be,Wt,Pt,Se,rn,Ne.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Nt,Zt,be,Ne.width,Ne.height,Se,Ne.data):U.texSubImage2D(U.TEXTURE_2D,Nt,Zt,be,Wt,Pt,Se,rn,Ne);dt.pixelStorei(U.UNPACK_ROW_LENGTH,an),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,si),dt.pixelStorei(U.UNPACK_SKIP_ROWS,$e),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,bi),Nt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(qt),dt.unbindTexture()},this.initRenderTarget=function(b){$t.get(b).__webglFramebuffer===void 0&&ee.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ee.setTextureCube(b,0):b.isData3DTexture?ee.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ee.setTexture2DArray(b,0):ee.setTexture2D(b,0),dt.unbindTexture()},this.resetState=function(){nt=0,Y=0,ot=null,dt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Ar=[{n:"setia",path:[[-.7,8.11],[1.31,9.23],[3.29,9.81],[5.6,9.99],[8.08,10.17],[11.21,10.37],[12.7,10.58],[13.77,11.16],[14.35,10.22],[14.68,9.23],[14.68,7.91],[14.31,5.93],[13.98,4.65],[11.38,5.14],[8.57,5.69],[5.6,6.25],[5.27,5.19],[4.86,3.38],[6.43,3.05],[7.09,4.25],[8.98,3.85]],base:[9.92,2.34],block:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],b:[[1.42,-.46,.13,.13,-79,.52,0],[1.56,-.45,.12,.12,-90,.52,0],[1.69,-.44,.14,.12,-90,.52,0],[1.83,-.43,.16,.12,-90,.52,0],[1.96,-.43,.16,.12,-90,.52,0],[2.11,-.43,.17,.14,-90,.52,0],[2.4,-.41,.25,.13,-69,.52,0],[2.53,-.39,.3,.13,-72,.52,0],[2.67,-.37,.34,.13,-72,.52,0],[2.8,-.34,.38,.13,-72,.52,0],[2.93,-.3,.4,.13,-72,.52,0],[3.06,-.26,.4,.13,-72,.52,0],[3.22,-.21,.4,.19,-72,.52,0],[14.04,-.25,.42,.17,-90,.52,0],[14.22,-.24,.43,.17,-85,.52,0],[14.15,.36,.62,.19,-90,.52,0],[14.37,.38,.24,.57,-3,.52,0],[14.82,.39,.52,.21,-90,.52,0],[14.63,.45,.4,.16,-90,.52,0],[14.52,-.27,.41,.17,-84,.52,0],[14.7,-.17,.34,.2,-84,.52,0],[14.99,-.21,.47,.2,-86,.52,0],[15.17,-.19,.32,.16,-90,.52,0],[-.43,.12,.43,.15,-90,.52,0],[-.22,.11,.39,.13,-84,.52,0],[-.08,.13,.4,.13,-85,.52,0],[.05,.14,.39,.13,-86,.52,0],[.18,.15,.4,.13,-86,.52,0],[.32,.16,.39,.13,-86,.52,0],[.45,.17,.39,.13,-86,.52,0],[.58,.18,.39,.13,-84,.52,0],[.77,.2,.4,.23,-84,.52,0],[1.43,.22,.4,.27,-85,.52,0],[1.63,.24,.39,.13,-86,.52,0],[1.77,.26,.39,.13,-86,.52,0],[1.91,.26,.4,.15,-86,.52,0],[2.26,.34,.4,.13,-72,.52,0],[2.39,.39,.42,.13,-72,.52,0],[2.52,.43,.4,.13,-72,.52,0],[2.65,.47,.4,.13,-72,.52,0],[2.78,.51,.4,.13,-72,.52,0],[2.9,.55,.4,.13,-72,.52,0],[3.03,.6,.4,.13,-72,.52,0],[3.16,.64,.4,.13,-72,.52,0],[15.47,.42,.46,.05,-90,.52,0],[15.29,.42,.39,.22,-90,.52,0],[15.08,.44,.16,.39,-3,.52,0],[-.47,.66,.4,.08,-90,.52,0],[-.26,.66,.39,.13,-84,.52,0],[-.12,.67,.4,.13,-85,.52,0],[.01,.68,.39,.13,-84,.52,0],[.15,.69,.39,.14,-85,.52,0],[.28,.7,.39,.13,-86,.52,0],[.41,.71,.4,.13,-86,.52,0],[.55,.72,.39,.13,-86,.52,0],[.72,.74,.4,.21,-85,.52,0],[1.45,.78,.4,.18,-85,.52,0],[1.61,.79,.39,.13,-85,.52,0],[1.74,.8,.39,.14,-85,.52,0],[1.89,.81,.39,.15,-85,.52,0],[2.18,.88,.4,.13,-72,.52,0],[2.31,.93,.4,.13,-72,.52,0],[2.44,.97,.4,.13,-72,.52,0],[2.57,1.02,.4,.13,-72,.52,0],[2.7,1.06,.4,.13,-72,.52,0],[2.82,1.1,.4,.13,-72,.52,0],[2.95,1.14,.4,.13,-72,.52,0],[3.08,1.18,.4,.13,-72,.52,0],[3.21,1.23,.4,.13,-72,.52,0],[3.33,1.27,.4,.13,-72,.52,0],[14.86,1.31,.39,.19,-90,.52,0],[15.05,1.31,.39,.17,-90,.52,0],[15.33,1.31,.39,.17,-90,.52,0],[15.46,1.31,.39,.07,-90,.52,0],[14.38,1.33,.39,.19,-90,.52,0],[14.57,1.33,.39,.17,-90,.52,0],[-.45,1.45,.39,.12,-90,.52,0],[-.32,1.46,.39,.13,-86,.52,0],[-.19,1.47,.39,.13,-85,.52,0],[-.05,1.48,.4,.13,-85,.52,0],[.08,1.49,.4,.13,-87,.52,0],[.21,1.5,.39,.13,-87,.52,0],[.35,1.51,.39,.13,-86,.52,0],[.48,1.52,.39,.13,-86,.52,0],[.63,1.53,.4,.15,-85,.52,0],[1.39,1.58,.39,.13,-86,.52,0],[1.53,1.58,.39,.13,-85,.52,0],[1.67,1.6,.39,.15,-86,.52,0],[2.01,1.7,.4,.13,-72,.52,0],[2.14,1.75,.4,.13,-72,.52,0],[2.27,1.79,.4,.13,-72,.52,0],[2.4,1.83,.4,.13,-72,.52,0],[2.52,1.87,.4,.13,-72,.52,0],[2.65,1.92,.4,.13,-72,.52,0],[2.78,1.96,.4,.13,-72,.52,0],[2.9,2,.4,.13,-72,.52,0],[3.03,2.05,.4,.13,-72,.52,0],[3.16,2.09,.4,.13,-72,.52,0],[3.29,2.13,.4,.13,-72,.52,0],[3.43,2.18,.4,.15,-72,.52,0],[15.43,1.89,.48,.13,-90,.52,0],[15.2,1.93,.19,.48,-13,.52,0],[15.02,1.97,.19,.49,-12,.52,0],[14.74,2.03,.19,.49,-11,.52,0],[14.51,2.07,.28,.51,-12,.52,0],[-.47,1.97,.39,.09,-90,.52,0],[-.35,1.99,.39,.12,-90,.52,0],[-.21,1.99,.39,.13,-86,.52,0],[.06,2.01,.39,.13,-87,.52,0],[-.08,2.02,.38,.13,-86,.52,0],[.32,2.03,.4,.13,-85,.52,0],[.19,2.03,.38,.13,-87,.52,0],[.46,2.04,.4,.13,-85,.52,0],[.6,2.06,.4,.15,-86,.52,0],[1.49,2.12,.42,.13,-85,.52,0],[1.35,2.12,.4,.13,-85,.52,0],[1.62,2.13,.41,.13,-85,.52,0],[1.94,2.24,.4,.13,-72,.52,0],[2.06,2.28,.4,.13,-71,.52,0],[2.19,2.33,.4,.13,-72,.52,0],[2.32,2.37,.4,.13,-72,.52,0],[2.45,2.41,.4,.13,-72,.52,0],[2.58,2.46,.4,.13,-72,.52,0],[2.7,2.5,.4,.13,-72,.52,0],[2.83,2.54,.39,.13,-72,.52,0],[2.96,2.59,.4,.13,-72,.52,0],[3.09,2.62,.41,.13,-72,.52,0],[3.22,2.67,.41,.13,-72,.52,0],[3.34,2.71,.41,.13,-72,.52,0],[3.48,2.75,.41,.15,-72,.52,0],[3.64,2.81,.4,.18,-72,.52,0],[15.39,2.83,.19,.49,-10,.52,0],[15.2,2.86,.19,.49,-11,.52,0],[15.43,3.33,.49,.14,-90,.52,0],[15.28,3.36,.19,.51,-11,.52,0],[-.28,2.82,.39,.13,-86,.52,0],[-.14,2.83,.39,.13,-86,.52,0],[-.01,2.84,.4,.12,-90,.52,0],[.12,2.85,.4,.13,-85,.52,0],[.26,2.86,.39,.13,-85,.52,0],[.4,2.87,.39,.13,-85,.52,0],[.54,2.88,.39,.15,-86,.52,0],[14.94,2.93,.24,.49,-11,.52,0],[14.68,2.97,.27,.49,-10,.52,0],[15.02,3.43,.19,.49,-11,.52,0],[14.83,3.47,.19,.49,-10,.52,0],[1.3,2.94,.4,.13,-84,.52,0],[1.43,2.95,.4,.13,-85,.52,0],[1.57,2.96,.4,.13,-85,.52,0],[1.84,3.06,.4,.13,-72,.52,0],[1.97,3.11,.4,.13,-71,.52,0],[2.09,3.15,.4,.13,-72,.52,0],[2.22,3.2,.4,.13,-72,.52,0],[2.35,3.25,.4,.13,-72,.52,0],[2.48,3.29,.4,.13,-70,.52,0],[2.6,3.33,.4,.13,-71,.52,0],[2.73,3.38,.4,.13,-72,.52,0],[-.04,3.37,.4,.13,-85,.52,0],[.16,3.38,.41,.26,-85,.52,0],[.36,3.4,.4,.13,-85,.52,0],[.51,3.41,.39,.15,-86,.52,0],[-.42,3.48,.44,.19,-90,.52,0],[-.5,3.72,.12,.12,-45,.52,0],[2.97,3.46,.4,.14,-70,.52,0],[3.1,3.5,.4,.13,-70,.52,0],[3.23,3.54,.4,.13,-72,.52,0],[3.36,3.59,.4,.13,-72,.52,0],[3.48,3.63,.4,.13,-72,.52,0],[3.61,3.67,.4,.13,-72,.52,0],[3.76,3.72,.4,.17,-72,.52,0],[1.28,3.48,.35,.23,-72,.52,0],[1.46,3.51,.4,.13,-72,.52,0],[1.59,3.56,.4,.13,-72,.52,0],[1.72,3.6,.4,.13,-72,.52,0],[1.85,3.64,.4,.13,-72,.52,0],[1.98,3.69,.4,.13,-72,.52,0],[2.1,3.73,.4,.13,-72,.52,0],[2.23,3.77,.4,.13,-71,.52,0],[2.36,3.82,.4,.13,-72,.52,0],[2.49,3.86,.4,.13,-70,.52,0],[2.73,3.94,.4,.14,-72,.52,0],[2.87,3.98,.4,.13,-72,.52,0],[3,4.02,.4,.13,-72,.52,0],[3.12,4.07,.4,.13,-72,.52,0],[3.25,4.11,.4,.13,-72,.52,0],[3.38,4.15,.4,.13,-72,.52,0],[3.51,4.2,.4,.13,-71,.52,0],[3.63,4.24,.4,.13,-72,.52,0],[3.76,4.28,.4,.13,-72,.52,0],[3.89,4.33,.4,.13,-72,.52,0],[4.02,4.37,.4,.13,-72,.52,0],[14.92,4.45,.44,.57,-9,.52,0],[15.07,5.04,.34,.63,-9,.52,0],[1.23,4.37,.38,.41,-69,.52,0],[1.5,4.47,.37,.15,-70,.52,0],[1.64,4.52,.37,.14,-70,.52,0],[1.77,4.57,.37,.15,-70,.52,0],[1.91,4.62,.37,.14,-70,.52,0],[2.05,4.67,.37,.15,-71,.52,0],[2.19,4.72,.37,.14,-72,.52,0],[2.33,4.77,.37,.14,-70,.52,0],[2.47,4.82,.37,.15,-70,.52,0],[2.61,4.87,.38,.15,-70,.52,0],[2.75,4.92,.38,.14,-70,.52,0],[2.89,4.97,.38,.15,-70,.52,0],[1.28,4.94,.33,.25,-72,.52,0],[1.48,5.01,.33,.14,-72,.52,0],[1.62,5.05,.33,.14,-72,.52,0],[1.76,5.1,.34,.14,-70,.52,0],[1.89,5.15,.33,.15,-70,.52,0],[2.04,5.2,.33,.14,-72,.52,0],[2.18,5.25,.34,.14,-70,.52,0],[2.31,5.29,.34,.14,-72,.52,0],[2.45,5.34,.33,.14,-72,.52,0],[2.59,5.39,.33,.14,-70,.52,0],[2.74,5.43,.35,.15,-70,.52,0],[15.43,5,.4,.13,-90,.52,0],[3.14,5.06,.33,.15,-72,.52,0],[3.28,5.11,.33,.14,-72,.52,0],[3.42,5.15,.33,.14,-72,.52,0],[3.57,5.2,.33,.14,-72,.52,0],[3.7,5.25,.33,.14,-72,.52,0],[3.84,5.3,.34,.14,-72,.52,0],[3.98,5.34,.34,.14,-72,.52,0],[4.13,5.39,.33,.14,-72,.52,0],[2.98,5.54,.34,.16,-72,.52,0],[3.12,5.58,.34,.14,-73,.52,0],[3.27,5.63,.33,.14,-72,.52,0],[3.41,5.67,.34,.14,-72,.52,0],[3.55,5.72,.33,.14,-72,.52,0],[3.69,5.76,.34,.14,-73,.52,0],[3.83,5.8,.34,.14,-72,.52,0],[3.97,5.85,.34,.14,-72,.52,0],[4.11,5.89,.33,.14,-72,.52,0],[4.25,5.94,.34,.14,-72,.52,0],[.91,5.87,.33,.14,-63,.52,0],[1.04,5.93,.33,.14,-63,.52,0],[1.17,6,.33,.14,-63,.52,0],[1.3,6.07,.33,.14,-63,.52,0],[1.44,6.13,.33,.14,-63,.52,0],[1.57,6.2,.33,.14,-63,.52,0],[1.7,6.26,.33,.14,-63,.52,0],[1.83,6.33,.33,.14,-63,.52,0],[1.96,6.4,.33,.14,-63,.52,0],[2.1,6.46,.33,.14,-63,.52,0],[2.23,6.53,.33,.14,-63,.52,0],[15.44,6.16,.53,.1,-90,.52,0],[.51,6.36,.52,.25,-63,.52,0],[.73,6.37,.33,.14,-63,.52,0],[.87,6.43,.33,.14,-63,.52,0],[1,6.5,.33,.14,-63,.52,0],[1.13,6.56,.33,.14,-63,.52,0],[1.26,6.63,.33,.14,-63,.52,0],[1.4,6.69,.33,.14,-63,.52,0],[1.53,6.76,.33,.14,-63,.52,0],[1.66,6.82,.33,.14,-63,.52,0],[1.8,6.89,.33,.14,-65,.52,0],[1.93,6.95,.34,.14,-65,.52,0],[2.06,7.02,.33,.14,-63,.52,0],[15.1,6.38,.18,.26,-90,.52,0],[-.47,6.58,.17,.09,-90,.52,0],[-.44,6.73,.32,.13,-53,.52,0],[-.35,6.82,.34,.13,-52,.52,0],[-.21,6.94,.34,.23,-52,.52,0],[2.64,6.66,.34,.14,-74,.52,0],[2.79,6.7,.34,.14,-75,.52,0],[2.93,6.73,.34,.14,-74,.52,0],[3.07,6.77,.34,.14,-75,.52,0],[3.21,6.81,.33,.14,-76,.52,0],[3.36,6.85,.34,.14,-75,.52,0],[3.5,6.89,.34,.14,-74,.52,0],[3.64,6.93,.33,.14,-75,.52,0],[3.78,6.97,.34,.15,-75,.52,0],[3.92,7.01,.34,.15,-75,.52,0],[4.07,7.05,.34,.14,-74,.52,0],[.16,7.12,.36,.14,-63,.52,0],[.28,7.18,.36,.13,-63,.52,0],[.4,7.24,.36,.14,-63,.52,0],[.52,7.3,.36,.13,-63,.52,0],[.65,7.36,.36,.13,-63,.52,0],[.77,7.42,.35,.13,-63,.52,0],[.89,7.49,.35,.14,-63,.52,0],[1.01,7.55,.35,.13,-63,.52,0],[1.14,7.61,.35,.13,-63,.52,0],[1.26,7.67,.35,.13,-63,.52,0],[1.38,7.73,.35,.14,-63,.52,0],[1.5,7.79,.36,.13,-63,.52,0],[1.62,7.85,.35,.14,-63,.52,0],[1.74,7.92,.36,.13,-63,.52,0],[2.55,7.18,.33,.14,-76,.52,0],[2.69,7.22,.34,.14,-76,.52,0],[2.83,7.26,.33,.14,-76,.52,0],[2.98,7.3,.34,.14,-75,.52,0],[3.12,7.34,.33,.15,-75,.52,0],[3.27,7.37,.35,.14,-76,.52,0],[3.41,7.41,.35,.14,-76,.52,0],[3.55,7.44,.35,.14,-75,.52,0],[3.69,7.49,.33,.14,-75,.52,0],[3.84,7.52,.34,.14,-75,.52,0],[3.98,7.56,.34,.14,-76,.52,0],[-.1,7.53,.31,.13,-63,.52,0],[.02,7.58,.31,.13,-63,.52,0],[.14,7.65,.31,.13,-63,.52,0],[.26,7.7,.31,.13,-63,.52,0],[.39,7.77,.31,.13,-63,.52,0],[.51,7.83,.31,.13,-63,.52,0],[.63,7.89,.31,.13,-63,.52,0],[.75,7.95,.31,.13,-63,.52,0],[.88,8.01,.31,.13,-63,.52,0],[1,8.07,.31,.13,-63,.52,0],[1.12,8.14,.31,.13,-63,.52,0],[1.24,8.19,.31,.13,-63,.52,0],[1.37,8.26,.31,.13,-63,.52,0],[1.49,8.31,.31,.13,-63,.52,0],[1.61,8.37,.31,.14,-63,.52,0],[2.17,8.06,.34,.14,-75,.52,0],[2.3,8.1,.33,.13,-76,.52,0],[2.43,8.13,.34,.14,-73,.52,0],[2.57,8.17,.34,.14,-74,.52,0],[2.7,8.2,.34,.13,-76,.52,0],[2.83,8.24,.34,.14,-74,.52,0],[2.96,8.27,.34,.13,-76,.52,0],[3.09,8.31,.34,.13,-76,.52,0],[3.23,8.34,.33,.13,-75,.52,0],[3.36,8.38,.34,.13,-76,.52,0],[3.49,8.41,.33,.13,-76,.52,0],[3.62,8.45,.34,.13,-76,.52,0],[3.82,8.5,.34,.27,-75,.52,0],[2.02,8.53,.31,.14,-74,.52,0],[2.15,8.56,.31,.13,-76,.52,0],[2.28,8.6,.3,.13,-76,.52,0],[2.42,8.63,.31,.13,-76,.52,0],[2.55,8.67,.31,.14,-75,.52,0],[2.68,8.7,.31,.13,-75,.52,0],[2.81,8.73,.31,.14,-75,.52,0],[2.94,8.77,.31,.13,-74,.52,0],[3.08,8.8,.31,.13,-76,.52,0],[3.21,8.84,.31,.13,-76,.52,0],[3.34,8.87,.31,.13,-74,.52,0],[3.47,8.91,.31,.14,-74,.52,0],[3.66,8.96,.31,.26,-73,.52,0],[-.16,10.72,1.39,.44,-46,1.6,2],[14.95,11.39,.12,.11,-90,.52,0],[15.08,11.39,.12,.11,-90,.52,0],[15.19,11.39,.12,.11,-90,.52,0],[15.32,11.39,.12,.09,-90,.52,0],[15.44,11.39,.12,.11,-90,.52,0],[5.22,1.59,2.76,.56,79,.95,1],[5.97,1.46,2.92,.56,80,.95,1],[5.8,4.32,1.78,.49,77,.95,1],[6.5,4.2,1.93,.53,78,.95,1],[6.34,5.53,1.37,.46,-12,.95,1],[7.45,.08,2.19,.45,-11,.95,1],[9.56,-.36,1.92,.45,-11,.95,1],[7.54,.9,1.94,.49,-12,.95,1],[9.71,.45,2.12,.49,-11,.95,1],[7.21,2.77,2.14,.46,79,.95,1],[7.95,2.72,2.25,.46,79,.95,1],[11.43,.68,2.23,.56,80,.95,1],[12.18,.61,2.27,.53,78,.95,1],[11.94,3.09,1.93,.46,79,.95,1],[12.7,2.95,2.01,.53,76,.95,1],[8.24,4.37,1.95,.49,-12,.95,1],[10.42,3.91,2.02,.53,-12,.95,1],[8.42,5.17,2.1,.53,-10,.95,1],[10.61,4.74,2.07,.53,-11,.95,1],[12.56,4.28,1.23,.53,-11,.95,1],[2.14,10.49,1.11,.4,-10,.95,1]],p:[[.52,2,.06,-.5,.9,-.45,.9,-.5],[.52,2,15.22,4.17,15.35,4.6,15.48,4.58,15.48,4.22,15.38,4.15],[.52,2,-.5,7.1,-.5,7.52,-.38,7.55,-.25,7.25],[1.6,2,-.5,9.03,-.48,9.45,.28,9.84,.57,9.92,.65,9.63,.26,9.63,.19,9.35],[1.25,1,8.65,1.31,10.19,1.12,10.88,1.35,11.08,3.05,10.39,3.38,9.23,3.54]],t:[6.53,7.48,10.45,9.55,7.88,8.44,10.14,9.15,13.95,9.83,9.61,6.38,7.93,8.13,13.78,8.82,11.41,7.81,8.47,8.9,11.89,9.64,11.62,7.99,9.51,7.76,13.16,9.73,.29,4.1,2.42,3.56,11.56,7.53,7.5,8.54,5.55,8.14,9.26,8.32,11,9.43,14.89,5.83,5.31,7.63,7.88,7.37,12.14,8.49,7.07,7.38,10.02,7.7,12.22,9.81,8.65,9.07,9,8.08,11.67,6.25,5.65,6.58,3.18,10.65,8.44,7.19,14.39,9.17,8.09,7.32,12.65,9.64,5.65,7.52,10.96,8.03,12.22,8.06,8.94,5.9,14.05,9.53,5.82,7.27,9.38,8.56,6.23,7.53,12.22,7.01,.65,4.28,2.39,2.14,-.14,9.05,12.2,9.2,6.69,7.83,13.12,7.83,-.02,5.87,7.5,8.87,10.34,8.92,8.34,7.88,10.3,6.39,6.11,9.17,10.32,7.98,10.17,5.7,12.96,7.37,11.01,5.97,.49,5.14,11.36,5.44,10.67,9.28,8.23,9.13,3.74,10.3,11.03,9.91,6.21,6.53,13.88,5.88,5.06,9.55,14,10.19,13.29,8.41,10.11,5.9,7.17,8.37,11.11,8.56,11.39,8.57,7.27,7.53,11.81,5.82,7.19,6.26,8.26,7.66,12.28,6.33,8.77,8.09,4.46,10.52,9.07,7.9,12.43,7.02,14.84,4.93,7.91,6.03,15.24,2.52,12.7,6.26,6.92,9.26,9.36,9,8.16,8.42,8.47,7.62,13.19,7.25,5.57,6.94,13.55,5.11,13.31,6.63,12.73,8.98,8.74,6.91,12.93,7.85,8.46,6.99,8.16,6.51,-.29,5.29,10.35,9.89,10.8,5.64,5.67,7.85,12.14,6.71,10.54,6.39,11.69,8.59,13.64,9.18,.09,6.91,5.01,9.2,13.83,8.59,11.87,8.44,6.06,7.37,11.56,5.29,12.91,8.87,13.45,-.19,13.06,7.57,12.86,8.61,12.55,7.43,10.04,8.09,5.93,8.87,7.53,7.86,7.63,9.59,6.48,8.39,12.7,6.68,12.78,8.41,9.61,8.29,12.55,5.22,13.52,9.58,14.1,1.22,13.65,4.86,11.28,5.65,5.78,9.12,10.09,6.21,12.1,5.78,13.77,5.06,-.42,5.55,10.73,9.84,13.78,9.64,11.36,6.28,9.79,7.73,15.35,-.27,13.75,7.9,6.63,9.51,5.88,9.45,6.72,8.62,13.09,5.62,10.96,9]},{n:"seri",path:[[11.41,-.7],[13.36,.49],[14.54,1.23],[14.54,2.47],[14.1,3.46],[13.19,5.19],[12.78,7.25],[12.5,9.4],[12.27,10.91],[11.05,11.05],[8.74,10.77],[6.26,10.63],[3.33,10.47],[3.36,8.9],[3.46,7.58],[3.49,6.59],[3.82,6.26],[4.86,6.23],[4.86,5.01],[3.29,4.89],[2.8,5.14],[2.16,5.93],[2.02,7.91],[1.97,10.06],[1.48,10.55]],base:[.41,10.06],block:[[10,1],[0,9],[1,9],[0,10]],b:[[13.03,-.47,.09,.14,-90,.52,0],[13.17,-.46,.18,.14,-63,.52,0],[13.31,-.42,.25,.14,-63,.52,0],[13.44,-.39,.33,.13,-61,.52,0],[13.56,-.33,.33,.13,-61,.52,0],[13.68,-.26,.33,.13,-63,.52,0],[13.8,-.2,.33,.13,-60,.52,0],[14.22,-.46,.17,.13,-63,.52,0],[14.35,-.42,.25,.13,-60,.52,0],[14.49,-.39,.32,.13,-61,.52,0],[14.61,-.33,.33,.13,-62,.52,0],[14.73,-.27,.33,.13,-61,.52,0],[14.85,-.2,.33,.13,-61,.52,0],[14.97,-.14,.33,.13,-63,.52,0],[14.02,-.07,.33,.13,-63,.52,0],[14.14,-.01,.33,.13,-61,.52,0],[14.26,.05,.33,.13,-62,.52,0],[14.37,.12,.33,.13,-62,.52,0],[14.49,.18,.33,.13,-61,.52,0],[14.61,.25,.33,.13,-61,.52,0],[14.73,.31,.33,.13,-61,.52,0],[9.09,2.44,.39,.13,-63,.52,0],[9.21,2.51,.39,.13,-63,.52,0],[9.33,2.57,.39,.13,-62,.52,0],[9.45,2.63,.4,.13,-62,.52,0],[9.56,2.69,.39,.13,-62,.52,0],[9.68,2.75,.39,.13,-63,.52,0],[9.8,2.82,.39,.13,-63,.52,0],[9.92,2.88,.39,.13,-63,.52,0],[10.04,2.94,.39,.13,-63,.52,0],[10.16,3,.39,.13,-62,.52,0],[10.72,2.72,.39,.2,-62,.52,0],[10.87,2.81,.39,.13,-63,.52,0],[10.98,2.87,.41,.13,-63,.52,0],[11.1,2.93,.39,.13,-62,.52,0],[11.22,2.99,.4,.13,-62,.52,0],[11.34,3.05,.39,.13,-62,.52,0],[11.46,3.12,.39,.13,-63,.52,0],[11.58,3.18,.39,.13,-63,.52,0],[11.74,3.26,.4,.22,-62,.52,0],[10.51,3.2,.39,.13,-62,.52,0],[10.63,3.26,.39,.13,-63,.52,0],[10.75,3.32,.4,.13,-62,.52,0],[10.87,3.39,.39,.13,-63,.52,0],[10.99,3.45,.39,.13,-63,.52,0],[11.1,3.51,.39,.13,-63,.52,0],[11.22,3.57,.39,.13,-62,.52,0],[11.34,3.64,.39,.13,-62,.52,0],[11.5,3.72,.39,.22,-63,.52,0],[9.18,3.4,.24,.39,-81,.52,0],[9.15,3.59,.13,.39,-82,.52,0],[9.14,3.72,.13,.4,-82,.52,0],[9.12,3.85,.13,.4,-82,.52,0],[9.1,3.99,.13,.4,-81,.52,0],[9.08,4.12,.13,.39,-82,.52,0],[9.06,4.26,.13,.4,-81,.52,0],[9.04,4.39,.13,.39,-81,.52,0],[9.02,4.52,.13,.39,-81,.52,0],[9,4.65,.13,.39,-82,.52,0],[8.98,4.81,.18,.4,-81,.52,0],[12.4,3.51,.22,.39,-63,.52,0],[12.31,3.67,.13,.39,-62,.52,0],[12.25,3.79,.13,.4,-62,.52,0],[12.19,3.91,.13,.39,-62,.52,0],[12.12,4.03,.13,.39,-63,.52,0],[12.06,4.15,.13,.39,-63,.52,0],[12,4.26,.13,.39,-63,.52,0],[11.94,4.38,.13,.39,-62,.52,0],[15.15,3.76,.38,.13,-72,.52,0],[15.28,3.8,.39,.13,-73,.52,0],[15.41,3.83,.37,.13,-73,.52,0],[15.46,3.95,.21,.07,-90,.52,0],[9.64,3.72,.25,.39,-82,.52,0],[9.62,3.91,.13,.39,-82,.52,0],[9.6,4.05,.13,.39,-82,.52,0],[9.58,4.18,.13,.39,-82,.52,0],[9.57,4.32,.13,.38,-82,.52,0],[9.55,4.45,.13,.39,-82,.52,0],[9.53,4.58,.13,.39,-82,.52,0],[9.51,4.71,.13,.39,-83,.52,0],[9.5,4.85,.13,.39,-83,.52,0],[12.91,3.79,.26,.4,-63,.52,0],[12.82,3.96,.13,.4,-62,.52,0],[12.76,4.08,.13,.4,-62,.52,0],[12.69,4.2,.14,.4,-63,.52,0],[12.63,4.32,.13,.4,-61,.52,0],[12.57,4.44,.13,.4,-62,.52,0],[12.5,4.55,.13,.4,-62,.52,0],[12.44,4.67,.13,.4,-62,.52,0],[14.86,4.26,.38,.13,-73,.52,0],[14.99,4.29,.38,.13,-73,.52,0],[15.12,4.34,.37,.13,-72,.52,0],[15.25,4.38,.37,.13,-72,.52,0],[15.38,4.42,.38,.13,-73,.52,0],[15.45,4.49,.31,.09,-90,.52,0],[11.86,4.64,.18,.39,-80,.52,0],[11.82,4.86,.25,.39,-81,.52,0],[14.41,4.92,.38,.33,-73,.52,0],[14.64,4.99,.38,.13,-73,.52,0],[14.77,5.03,.38,.13,-72,.52,0],[14.89,5.07,.38,.13,-73,.52,0],[15.02,5.11,.38,.13,-73,.52,0],[15.15,5.15,.38,.13,-73,.52,0],[15.28,5.18,.37,.13,-72,.52,0],[15.4,5.23,.37,.13,-73,.52,0],[15.47,5.34,.19,.06,-90,.52,0],[3.48,5.31,.38,.13,-87,.52,0],[3.62,5.32,.39,.12,-90,.52,0],[3.76,5.32,.39,.12,-90,.52,0],[3.89,5.32,.39,.12,-90,.52,0],[4.02,5.33,.39,.12,-85,.52,0],[4.15,5.34,.39,.12,-90,.52,0],[4.28,5.34,.39,.12,-90,.52,0],[4.42,5.34,.39,.11,-90,.52,0],[4.56,5.34,.39,.12,-90,.52,0],[4.69,5.35,.38,.13,-87,.52,0],[4.98,5.36,.37,.12,-90,.52,0],[5.11,5.36,.37,.12,-90,.52,0],[5.21,5.38,.42,.19,-85,.52,0],[5.37,5.37,.39,.12,-90,.52,0],[5.5,5.38,.37,.12,-90,.52,0],[5.64,5.38,.37,.12,-90,.52,0],[5.77,5.39,.41,.13,-87,.52,0],[5.91,5.4,.41,.13,-87,.52,0],[6.05,5.39,.39,.12,-90,.52,0],[6.18,5.4,.37,.12,-90,.52,0],[6.31,5.41,.39,.12,-90,.52,0],[6.44,5.41,.4,.12,-90,.52,0],[6.58,5.41,.4,.12,-90,.52,0],[14.23,5.45,.37,.13,-72,.52,0],[14.35,5.49,.37,.13,-73,.52,0],[14.48,5.53,.38,.13,-73,.52,0],[14.61,5.57,.38,.13,-73,.52,0],[14.74,5.61,.38,.13,-73,.52,0],[14.87,5.65,.38,.13,-73,.52,0],[15,5.69,.38,.13,-73,.52,0],[15.12,5.73,.38,.13,-73,.52,0],[15.25,5.77,.37,.13,-72,.52,0],[15.38,5.81,.37,.13,-73,.52,0],[8.59,5.48,.37,.19,-90,.52,0],[8.75,5.49,.39,.12,-90,.52,0],[8.89,5.49,.39,.12,-90,.52,0],[9.03,5.49,.39,.12,-90,.52,0],[9.17,5.5,.37,.12,-90,.52,0],[9.3,5.5,.39,.12,-90,.52,0],[9.43,5.5,.39,.12,-90,.52,0],[9.56,5.5,.35,.12,-90,.52,0],[9.82,5.51,.38,.13,-87,.52,0],[9.96,5.51,.37,.12,-90,.52,0],[10.09,5.53,.4,.12,-90,.52,0],[10.22,5.52,.39,.12,-90,.52,0],[10.35,5.52,.39,.12,-90,.52,0],[10.49,5.54,.39,.12,-90,.52,0],[10.62,5.54,.39,.12,-90,.52,0],[10.77,5.54,.39,.12,-90,.52,0],[10.94,5.55,.37,.21,-90,.52,0],[3.13,5.46,.13,.39,-45,.52,0],[3.03,5.55,.13,.4,-43,.52,0],[2.93,5.64,.13,.39,-45,.52,0],[2.84,5.74,.13,.39,-43,.52,0],[2.73,5.83,.13,.39,-45,.52,0],[7.31,5.37,.12,.37,-90,.52,0],[7.3,5.5,.12,.39,-90,.52,0],[7.3,5.64,.12,.39,-90,.52,0],[7.3,5.77,.13,.39,-87,.52,0],[7.4,5.92,.12,.16,-90,.52,0],[7.29,6.05,.12,.37,-90,.52,0],[7.42,6.18,.12,.12,-90,.52,0],[7.29,6.3,.14,.39,-90,.52,0],[7.29,6.44,.12,.39,-90,.52,0],[7.28,6.58,.12,.37,-90,.52,0],[7.28,6.71,.12,.37,-90,.52,0],[7.27,6.85,.11,.39,-90,.52,0],[7.27,6.99,.12,.39,-90,.52,0],[7.27,7.12,.12,.39,-90,.52,0],[7.85,5.39,.12,.37,-90,.52,0],[7.85,5.52,.12,.39,-90,.52,0],[7.85,5.65,.12,.39,-90,.52,0],[7.85,5.79,.12,.39,-87,.52,0],[7.85,5.92,.11,.39,-90,.52,0],[7.83,6.06,.12,.39,-90,.52,0],[7.83,6.2,.12,.39,-90,.52,0],[7.83,6.33,.12,.39,-90,.52,0],[7.83,6.46,.12,.39,-90,.52,0],[7.82,6.59,.12,.37,-90,.52,0],[7.81,6.72,.12,.39,-90,.52,0],[7.82,6.86,.13,.39,-87,.52,0],[7.81,7,.13,.39,-87,.52,0],[7.81,7.14,.12,.39,-90,.52,0],[11.68,5.6,.22,.4,-77,.52,0],[11.64,5.77,.13,.39,-78,.52,0],[11.62,5.9,.13,.4,-77,.52,0],[11.59,6.03,.13,.39,-76,.52,0],[11.56,6.16,.13,.4,-79,.52,0],[11.53,6.29,.13,.39,-77,.52,0],[11.5,6.43,.13,.39,-79,.52,0],[12.21,5.59,.16,.4,-80,.52,0],[12.18,5.74,.13,.4,-79,.52,0],[12.15,5.87,.13,.39,-79,.52,0],[12.13,6,.13,.4,-79,.52,0],[12.1,6.13,.13,.39,-79,.52,0],[12.08,6.26,.13,.39,-78,.52,0],[12.05,6.39,.13,.4,-79,.52,0],[12.02,6.53,.13,.39,-79,.52,0],[3.73,5.85,.39,.13,-87,.52,0],[3.86,5.85,.39,.13,-87,.52,0],[4,5.85,.39,.12,-90,.52,0],[4.14,5.85,.39,.12,-90,.52,0],[4.27,5.86,.37,.12,-90,.52,0],[4.4,5.86,.37,.12,-90,.52,0],[4.53,5.87,.39,.12,-90,.52,0],[4.67,5.87,.39,.11,-90,.52,0],[4.94,5.88,.39,.12,-90,.52,0],[5.08,5.89,.37,.12,-90,.52,0],[5.21,5.89,.38,.13,-87,.52,0],[5.36,5.9,.39,.12,-90,.52,0],[5.49,5.9,.39,.12,-90,.52,0],[5.62,5.9,.39,.12,-90,.52,0],[5.75,5.9,.39,.12,-86,.52,0],[5.88,5.92,.39,.12,-90,.52,0],[6.02,5.92,.39,.12,-90,.52,0],[6.15,5.92,.39,.12,-90,.52,0],[6.29,5.92,.38,.13,-87,.52,0],[6.42,5.92,.38,.13,-87,.52,0],[6.56,5.81,.14,.12,-90,.52,0],[6.56,6.07,.14,.16,-90,.52,0],[8.58,5.97,.34,.2,-87,.52,0],[8.74,6,.39,.12,-90,.52,0],[8.87,6,.39,.12,-90,.52,0],[9,6.01,.37,.12,-90,.52,0],[9.15,6.02,.39,.12,-90,.52,0],[9.28,6.02,.39,.12,-90,.52,0],[9.41,6.02,.37,.12,-90,.52,0],[9.55,6.02,.37,.12,-90,.52,0],[9.83,6.03,.39,.12,-90,.52,0],[9.96,6.03,.39,.12,-90,.52,0],[10.09,6.05,.39,.12,-90,.52,0],[10.22,6.05,.39,.12,-90,.52,0],[10.35,6.05,.39,.12,-90,.52,0],[10.5,6.06,.37,.12,-90,.52,0],[10.63,6.06,.37,.12,-90,.52,0],[10.82,6.06,.39,.22,-90,.52,0],[3.32,6,.13,.39,-43,.52,0],[3.22,6.09,.13,.4,-45,.52,0],[14.01,6.22,.38,.13,-73,.52,0],[14.14,6.26,.37,.13,-73,.52,0],[14.27,6.3,.38,.13,-73,.52,0],[14.4,6.34,.38,.13,-73,.52,0],[14.52,6.38,.38,.13,-73,.52,0],[14.65,6.42,.38,.13,-73,.52,0],[14.78,6.45,.37,.13,-73,.52,0],[14.91,6.5,.38,.13,-73,.52,0],[15.04,6.53,.38,.14,-73,.52,0],[15.17,6.58,.38,.14,-73,.52,0],[2.54,6.22,.13,.39,-87,.52,0],[2.54,6.36,.12,.39,-90,.52,0],[2.54,6.49,.12,.39,-90,.52,0],[2.53,6.63,.12,.37,-90,.52,0],[2.53,6.76,.12,.37,-90,.52,0],[2.52,6.89,.12,.39,-90,.52,0],[2.52,7.02,.12,.39,-90,.52,0],[2.52,7.16,.11,.39,-90,.52,0],[2.53,7.29,.11,.4,-90,.52,0],[2.5,7.43,.12,.39,-90,.52,0],[2.5,7.57,.12,.39,-90,.52,0],[2.51,7.7,.12,.4,-90,.52,0],[2.49,7.83,.12,.37,-90,.52,0],[3.05,6.51,.12,.39,-90,.52,0],[3.05,6.63,.11,.39,-90,.52,0],[3.05,6.77,.12,.39,-90,.52,0],[3.05,6.91,.12,.39,-90,.52,0],[3.04,7.04,.12,.37,-90,.52,0],[3.03,7.17,.12,.39,-90,.52,0],[3.03,7.31,.11,.39,-90,.52,0],[3.03,7.44,.13,.39,-87,.52,0],[3.03,7.58,.13,.39,-87,.52,0],[3.01,7.71,.12,.39,-90,.52,0],[3.01,7.85,.12,.39,-90,.52,0],[15.41,6.65,.37,.14,-73,.52,0],[15.47,6.77,.19,.06,-90,.52,0],[3.84,6.68,.39,.12,-90,.52,0],[3.97,6.68,.39,.12,-90,.52,0],[4.1,6.68,.39,.12,-90,.52,0],[4.24,6.69,.39,.13,-87,.52,0],[4.38,6.69,.39,.13,-87,.52,0],[4.51,6.69,.39,.12,-90,.52,0],[4.65,6.69,.39,.12,-90,.52,0],[4.78,6.7,.37,.12,-90,.52,0],[4.91,6.7,.37,.12,-90,.52,0],[5.04,6.71,.39,.12,-90,.52,0],[5.34,6.72,.37,.12,-90,.52,0],[5.47,6.72,.37,.12,-90,.52,0],[5.6,6.72,.39,.12,-90,.52,0],[5.74,6.72,.39,.12,-90,.52,0],[5.88,6.72,.39,.11,-90,.52,0],[6.02,6.73,.37,.12,-90,.52,0],[6.15,6.74,.39,.12,-90,.52,0],[6.28,6.74,.39,.12,-90,.52,0],[6.41,6.74,.39,.12,-90,.52,0],[6.54,6.74,.39,.12,-90,.52,0],[13.98,6.77,.37,.13,-72,.52,0],[14.11,6.8,.38,.13,-73,.52,0],[14.24,6.85,.37,.13,-73,.52,0],[14.37,6.88,.37,.13,-72,.52,0],[14.5,6.92,.37,.13,-72,.52,0],[14.62,6.97,.38,.13,-73,.52,0],[14.75,7,.38,.13,-73,.52,0],[14.88,7.04,.37,.13,-72,.52,0],[15.01,7.08,.37,.13,-72,.52,0],[8.56,6.81,.39,.19,-90,.52,0],[8.72,6.82,.39,.12,-90,.52,0],[8.85,6.82,.39,.12,-90,.52,0],[8.99,6.82,.39,.13,-87,.52,0],[9.13,6.83,.39,.13,-86,.52,0],[9.26,6.83,.37,.12,-90,.52,0],[9.4,6.84,.39,.12,-90,.52,0],[9.53,6.84,.39,.12,-90,.52,0],[11.46,6.7,.13,.39,-77,.52,0],[11.43,6.83,.13,.4,-77,.52,0],[11.4,6.96,.13,.39,-79,.52,0],[11.37,7.09,.13,.4,-78,.52,0],[11.34,7.22,.13,.39,-77,.52,0],[11.29,7.47,.37,.4,-77,.52,0],[9.79,6.86,.39,.12,-90,.52,0],[9.92,6.86,.39,.12,-90,.52,0],[10.06,6.86,.39,.12,-90,.52,0],[10.19,6.86,.39,.12,-90,.52,0],[10.32,6.86,.37,.12,-90,.52,0],[10.45,6.87,.39,.12,-90,.52,0],[10.63,6.87,.39,.22,-90,.52,0],[11.95,6.81,.13,.39,-79,.52,0],[11.93,6.94,.13,.4,-79,.52,0],[11.9,7.07,.13,.39,-77,.52,0],[11.87,7.2,.13,.4,-77,.52,0],[11.84,7.33,.13,.41,-77,.52,0],[11.81,7.5,.21,.39,-78,.52,0],[15.26,7.16,.37,.13,-73,.52,0],[15.38,7.19,.38,.13,-73,.52,0],[15.45,7.28,.27,.09,-90,.52,0],[3.82,7.2,.39,.12,-90,.52,0],[3.95,7.2,.39,.12,-90,.52,0],[4.09,7.21,.37,.11,-90,.52,0],[4.23,7.21,.37,.12,-90,.52,0],[4.37,7.22,.39,.12,-90,.52,0],[4.5,7.22,.39,.12,-90,.52,0],[4.63,7.23,.37,.12,-90,.52,0],[4.76,7.23,.37,.12,-90,.52,0],[4.89,7.23,.37,.12,-90,.52,0],[5.03,7.24,.39,.12,-90,.52,0],[5.32,7.24,.37,.12,-90,.52,0],[5.45,7.24,.37,.12,-90,.52,0],[5.59,7.25,.39,.12,-90,.52,0],[5.72,7.25,.39,.12,-90,.52,0],[5.85,7.25,.39,.12,-90,.52,0],[5.98,7.25,.39,.12,-90,.52,0],[6.13,7.27,.39,.12,-90,.52,0],[6.26,7.27,.39,.12,-90,.52,0],[6.39,7.27,.39,.12,-90,.52,0],[6.53,7.27,.39,.12,-90,.52,0],[8.54,7.34,.37,.19,-90,.52,0],[8.72,7.35,.39,.12,-90,.52,0],[8.85,7.35,.39,.12,-90,.52,0],[8.98,7.36,.37,.12,-90,.52,0],[9.12,7.36,.37,.12,-90,.52,0],[9.25,7.37,.39,.12,-90,.52,0],[9.38,7.37,.39,.12,-90,.52,0],[9.51,7.37,.39,.12,-90,.52,0],[9.78,7.37,.39,.12,-90,.52,0],[9.91,7.38,.37,.12,-90,.52,0],[10.04,7.38,.39,.12,-90,.52,0],[10.17,7.38,.39,.12,-90,.52,0],[10.31,7.39,.39,.12,-87,.52,0],[10.49,7.39,.37,.21,-90,.52,0],[7.29,7.42,.19,.42,-86,.52,0],[7.28,7.52,.12,.38,-87,.52,0],[7.28,7.66,.11,.37,-90,.52,0],[7.29,7.8,.12,.39,-90,.52,0],[7.27,7.93,.12,.39,-90,.52,0],[7.28,8.06,.12,.41,-86,.52,0],[7.27,8.19,.12,.39,-90,.52,0],[7.27,8.32,.12,.39,-90,.52,0],[7.25,8.46,.12,.39,-90,.52,0],[7.26,8.6,.14,.41,-86,.52,0],[7.25,8.74,.12,.39,-90,.52,0],[7.25,8.94,.26,.39,-90,.52,0],[7.8,7.4,.12,.39,-90,.52,0],[7.8,7.53,.12,.39,-90,.52,0],[7.8,7.66,.12,.39,-90,.52,0],[7.79,7.81,.11,.37,-90,.52,0],[7.78,7.95,.12,.39,-90,.52,0],[7.78,8.08,.12,.39,-90,.52,0],[7.78,8.21,.12,.39,-90,.52,0],[7.78,8.34,.12,.39,-90,.52,0],[7.78,8.47,.12,.39,-90,.52,0],[7.76,8.61,.12,.39,-90,.52,0],[7.76,8.74,.12,.39,-90,.52,0],[7.76,8.88,.11,.39,-90,.52,0],[7.76,9.02,.12,.39,-90,.52,0],[13.86,7.56,.38,.14,-73,.52,0],[13.99,7.6,.38,.14,-73,.52,0],[14.13,7.64,.38,.13,-73,.52,0],[14.25,7.68,.37,.13,-73,.52,0],[14.38,7.72,.38,.13,-73,.52,0],[14.51,7.76,.38,.13,-73,.52,0],[14.64,7.8,.38,.13,-72,.52,0],[14.76,7.84,.38,.13,-73,.52,0],[14.89,7.88,.38,.13,-73,.52,0],[15.02,7.92,.38,.13,-72,.52,0],[15.15,7.96,.37,.13,-72,.52,0],[15.28,8,.38,.13,-73,.52,0],[5.31,8.06,.39,.11,-90,.52,0],[5.45,8.07,.37,.12,-90,.52,0],[5.59,8.07,.37,.12,-90,.52,0],[5.72,8.08,.39,.12,-90,.52,0],[5.85,8.08,.39,.12,-90,.52,0],[5.98,8.08,.39,.12,-90,.52,0],[6.11,8.08,.39,.12,-90,.52,0],[6.25,8.09,.37,.12,-90,.52,0],[6.38,8.09,.39,.12,-90,.52,0],[6.52,8.09,.39,.11,-90,.52,0],[13.7,8.07,.37,.14,-73,.52,0],[13.83,8.11,.39,.14,-73,.52,0],[13.96,8.16,.38,.13,-73,.52,0],[14.09,8.19,.38,.13,-73,.52,0],[14.22,8.23,.38,.13,-73,.52,0],[14.35,8.27,.38,.13,-73,.52,0],[14.47,8.31,.38,.13,-73,.52,0],[14.6,8.35,.38,.13,-73,.52,0],[14.73,8.39,.38,.13,-73,.52,0],[14.86,8.43,.38,.13,-73,.52,0],[14.99,8.47,.38,.13,-73,.52,0],[15.12,8.51,.38,.13,-73,.52,0],[2.45,8.16,.12,.39,-90,.52,0],[2.45,8.31,.12,.39,-90,.52,0],[2.44,8.44,.12,.39,-90,.52,0],[2.44,8.57,.12,.39,-90,.52,0],[2.44,8.7,.12,.39,-90,.52,0],[2.44,8.84,.12,.39,-90,.52,0],[2.43,8.97,.12,.37,-90,.52,0],[2.43,9.1,.12,.37,-90,.52,0],[2.43,9.24,.13,.38,-87,.52,0],[2.42,9.38,.13,.39,-87,.52,0],[2.42,9.51,.12,.39,-90,.52,0],[2.41,9.64,.12,.37,-90,.52,0],[2.41,9.78,.12,.37,-90,.52,0],[2.4,9.91,.12,.39,-90,.52,0],[3,8.18,.12,.39,-90,.52,0],[2.99,8.31,.12,.37,-90,.52,0],[2.99,8.45,.11,.37,-90,.52,0],[2.98,8.58,.11,.39,-90,.52,0],[2.98,8.72,.12,.39,-90,.52,0],[2.98,8.85,.12,.39,-90,.52,0],[2.97,8.98,.12,.37,-90,.52,0],[2.97,9.12,.12,.37,-90,.52,0],[2.97,9.25,.12,.37,-90,.52,0],[2.97,9.38,.12,.37,-90,.52,0],[2.97,9.51,.12,.37,-90,.52,0],[2.96,9.64,.12,.39,-90,.52,0],[2.96,9.79,.12,.37,-90,.52,0],[2.96,9.92,.12,.37,-90,.52,0],[11.48,8.38,.07,.23,-90,.95,1],[5.32,8.58,.37,.12,-90,.52,0],[5.44,8.59,.39,.09,-90,.52,0],[5.55,8.59,.39,.12,-90,.52,0],[5.69,8.59,.39,.12,-90,.52,0],[5.82,8.61,.39,.12,-90,.52,0],[5.95,8.61,.39,.12,-90,.52,0],[6.09,8.61,.39,.13,-87,.52,0],[6.23,8.62,.39,.12,-90,.52,0],[6.36,8.62,.39,.13,-87,.52,0],[6.57,8.62,.39,.27,-90,.52,0],[15.36,8.58,.38,.13,-73,.52,0],[15.44,8.64,.35,.11,-90,.52,0],[.18,8.78,.21,1.17,-88,3.1,0],[13.59,8.89,.37,.14,-73,.52,0],[13.72,8.93,.38,.14,-73,.52,0],[13.85,8.97,.38,.13,-73,.52,0],[13.98,9.01,.37,.13,-72,.52,0],[14.11,9.04,.38,.13,-73,.52,0],[14.23,9.09,.37,.13,-73,.52,0],[14.36,9.13,.37,.13,-72,.52,0],[14.49,9.16,.37,.13,-72,.52,0],[14.62,9.2,.37,.13,-73,.52,0],[14.75,9.24,.38,.13,-73,.52,0],[14.88,9.28,.37,.13,-72,.52,0],[1.37,9.33,1.02,.21,-88,3.1,0],[1.7,9.39,.99,.15,-89,3.1,2],[.17,9.11,.18,1.16,-88,3.1,2],[7.04,9.2,.13,.39,-43,.52,0],[6.95,9.3,.13,.39,-45,.52,0],[3.73,9.37,.4,.14,-90,.52,0],[3.87,9.36,.39,.12,-90,.52,0],[4,9.36,.39,.12,-90,.52,0],[4.14,9.37,.37,.12,-90,.52,0],[4.28,9.38,.39,.11,-90,.52,0],[4.41,9.38,.39,.11,-90,.52,0],[4.55,9.38,.39,.12,-90,.52,0],[4.68,9.38,.39,.12,-90,.52,0],[4.81,9.39,.37,.12,-90,.52,0],[4.94,9.4,.39,.12,-90,.52,0],[5.08,9.4,.39,.12,-90,.52,0],[5.21,9.4,.39,.13,-87,.52,0],[5.35,9.41,.37,.11,-90,.52,0],[5.49,9.41,.37,.12,-90,.52,0],[15.12,9.36,.38,.13,-73,.52,0],[15.25,9.4,.37,.13,-73,.52,0],[15.38,9.44,.38,.13,-73,.52,0],[15.45,9.51,.29,.09,-90,.52,0],[5.75,9.42,.37,.12,-90,.52,0],[5.88,9.42,.37,.12,-90,.52,0],[6.02,9.43,.39,.12,-90,.52,0],[6.15,9.43,.39,.12,-90,.52,0],[6.28,9.43,.39,.12,-90,.52,0],[6.41,9.43,.39,.12,-90,.52,0],[6.62,9.45,.39,.27,-90,.52,0],[7.65,9.37,.13,.39,-43,.52,0],[7.55,9.45,.13,.39,-45,.52,0],[7.45,9.55,.13,.39,-43,.52,0],[7.36,9.64,.13,.39,-45,.52,0],[7.25,9.73,.13,.4,-43,.52,0],[7.16,9.82,.13,.4,-45,.52,0],[13.58,9.45,.38,.14,-73,.52,0],[13.71,9.48,.38,.13,-73,.52,0],[13.83,9.52,.38,.13,-73,.52,0],[13.96,9.56,.38,.13,-73,.52,0],[14.09,9.6,.38,.13,-73,.52,0],[14.22,9.64,.38,.13,-73,.52,0],[14.34,9.68,.38,.13,-73,.52,0],[14.47,9.72,.38,.13,-73,.52,0],[14.6,9.76,.38,.13,-73,.52,0],[14.73,9.8,.38,.13,-73,.52,0],[-.48,9.74,.16,.07,-90,3.1,2],[3.71,9.9,.37,.12,-90,.52,0],[3.85,9.9,.37,.11,-90,.52,0],[3.99,9.91,.39,.12,-90,.52,0],[4.11,9.91,.39,.13,-87,.52,0],[4.25,9.92,.37,.12,-90,.52,0],[4.38,9.92,.37,.12,-90,.52,0],[4.51,9.92,.37,.12,-90,.52,0],[4.65,9.92,.39,.12,-90,.52,0],[4.78,9.92,.39,.12,-90,.52,0],[4.91,9.93,.37,.12,-90,.52,0],[5.04,9.93,.37,.12,-90,.52,0],[5.18,9.94,.39,.11,-90,.52,0],[5.32,9.94,.39,.12,-90,.52,0],[5.45,9.94,.39,.12,-90,.52,0],[14.97,9.88,.38,.13,-73,.52,0],[15.1,9.92,.38,.13,-73,.52,0],[15.23,9.96,.38,.13,-73,.52,0],[15.36,9.99,.38,.13,-73,.52,0],[15.44,10.04,.35,.11,-90,.52,0],[5.72,9.94,.39,.12,-90,.52,0],[5.85,9.94,.39,.12,-90,.52,0],[5.98,9.96,.39,.12,-90,.52,0],[6.11,9.96,.39,.12,-90,.52,0],[6.25,9.96,.39,.11,-90,.52,0],[6.39,9.96,.39,.12,-90,.52,0],[6.53,9.97,.37,.12,-90,.52,0],[6.66,9.97,.37,.12,-90,.52,0],[6.79,9.97,.39,.12,-90,.52,0],[.37,10.24,.32,.52,-90,3.1,0],[.36,10.56,.31,.82,-90,3.1,0],[.23,11.08,.75,.29,-90,3.1,0],[13.47,10.28,.38,.13,-73,.52,0],[13.59,10.32,.37,.13,-73,.52,0],[13.72,10.36,.37,.13,-73,.52,0],[13.85,10.39,.38,.13,-73,.52,0],[13.98,10.43,.37,.13,-73,.52,0],[14.11,10.48,.38,.13,-73,.52,0],[14.24,10.51,.38,.13,-73,.52,0],[14.36,10.55,.37,.13,-73,.52,0],[14.49,10.59,.38,.13,-73,.52,0],[.88,10.57,.31,.1,-90,3.1,2],[14.74,10.67,.38,.13,-73,.52,0],[14.87,10.71,.38,.13,-73,.52,0],[15,10.75,.38,.13,-73,.52,0],[15.12,10.79,.38,.13,-73,.52,0],[15.25,10.83,.38,.13,-73,.52,0],[15.38,10.87,.38,.13,-73,.52,0],[15.45,10.95,.29,.09,-90,.52,0],[13.34,10.79,.38,.13,-73,.52,0],[13.47,10.83,.39,.13,-73,.52,0],[13.59,10.87,.39,.13,-73,.52,0],[13.72,10.91,.38,.13,-73,.52,0],[13.85,10.95,.38,.13,-73,.52,0],[13.98,10.99,.38,.13,-73,.52,0],[14.11,11.03,.38,.13,-73,.52,0],[14.23,11.07,.38,.13,-73,.52,0],[14.36,11.11,.38,.13,-74,.52,0],[14.61,11.19,.38,.13,-73,.52,0],[14.74,11.22,.38,.13,-73,.52,0],[14.87,11.27,.37,.13,-73,.52,0],[15,11.3,.36,.13,-72,.52,0],[15.13,11.31,.32,.13,-72,.52,0],[15.27,11.34,.28,.13,-72,.52,0],[15.4,11.35,.24,.13,-72,.52,0],[2.64,11.36,.26,.11,-90,.52,0],[2.76,11.36,.26,.11,-90,.52,0],[2.87,11.36,.26,.11,-90,.52,0],[3.01,11.37,.24,.11,-90,.52,0],[3.12,11.37,.24,.11,-90,.52,0],[3.24,11.37,.24,.09,-90,.52,0],[3.37,11.37,.24,.11,-90,.52,0],[3.48,11.37,.24,.11,-90,.52,0],[3.6,11.38,.23,.11,-85,.52,0],[3.73,11.38,.22,.11,-90,.52,0],[3.85,11.38,.22,.11,-90,.52,0],[3.97,11.38,.22,.09,-90,.52,0],[4.09,11.38,.22,.11,-90,.52,0],[4.21,11.38,.21,.11,-90,.52,0],[4.33,11.38,.21,.09,-90,.52,0],[4.46,11.38,.21,.12,-90,.52,0],[1.86,11.38,.2,.21,-90,3.1,2],[4.72,11.39,.19,.11,-90,.52,0],[4.84,11.39,.19,.11,-90,.52,0],[4.97,11.39,.19,.11,-90,.52,0],[5.08,11.4,.17,.11,-90,.52,0],[5.2,11.4,.17,.11,-90,.52,0],[5.31,11.4,.17,.11,-90,.52,0],[5.45,11.4,.17,.11,-90,.52,0],[5.56,11.4,.17,.11,-90,.52,0],[5.69,11.41,.16,.09,-90,.52,0],[5.81,11.41,.16,.11,-90,.52,0],[5.92,11.41,.16,.11,-90,.52,0],[6.06,11.41,.16,.11,-90,.52,0],[6.17,11.41,.16,.11,-90,.52,0],[6.29,11.42,.14,.11,-90,.52,0],[6.4,11.42,.14,.11,-90,.52,0],[1.3,11.43,.12,.21,-90,3.1,2],[7.62,11.43,.1,.3,-90,.52,0],[7.18,11.44,.08,.33,-90,.52,0],[11.35,1.13,1.36,.49,27,.95,1],[12.94,1.97,1.6,.49,28,.95,1],[11.1,1.7,1.31,.46,28,.95,1],[12.59,2.49,1.45,.46,29,.95,1]],p:[[.95,1,10.12,2.14,10.04,2.14,10.02,2.22,9.84,2.17,9.99,2.29,9.94,2.54,10.06,2.42],[3.1,2,.13,8.11,.13,8.21,.47,8.18,.79,8.23,.79,8.01,.49,8.01,.44,7.95,.21,8.01,.21,8.09],[.52,2,9.97,8.09,9.96,8.85,10.16,8.87,10.17,9.03,10.62,9.05,10.58,8.95,10.68,8.92,10.72,8.16,10.6,8.16,10.57,8.08],[3.1,2,-.25,8.46,-.25,8.52,.8,8.56,.77,8.37,.36,8.32,-.14,8.36,-.19,8.46],[.95,1,11.59,8.49,11.38,8.49,11.38,8.57,11.26,8.61,11.26,9.28,11.49,9.28,11.49,8.97,11.69,8.95,11.67,8.69,11.51,8.67],[3.1,2,1.12,8.84,.94,8.84,.92,10.14,1.02,10.14,.98,9.86,1.13,9.76],[3.1,2,.69,9.38,.49,9.36,.47,9.3,.18,9.33,.23,9.51,.11,9.59,.03,9.51,.09,9.46,.09,9.33,-.4,9.35,-.4,9.5,-.29,9.5,-.25,9.64,-.04,9.68,-.05,9.74,-.4,9.78,-.4,9.88,-.02,9.99,.65,9.94,.64,9.79,.51,9.74,.51,9.55,.56,9.48,.69,9.48],[3.1,2,.89,11,.87,11.48,1.03,11.48,1.05,11.33,.95,11.23,.97,11.03],[3.1,2,1.61,11.24,1.58,11.48,1.69,11.48,1.68,11.28]],t:[11.34,10.8,10.45,9.55,10.49,3.82,5.09,2.47,8.47,8.9,2.6,2.29,8.56,1.43,-.42,1.5,7.95,-.4,2.14,.16,7.76,4.14,9.88,9.73,4.43,4.27,-.29,.11,6.89,4.7,3.97,3.06,.29,4.1,11.74,10.77,2.5,.14,2.42,3.56,.42,3.81,11.56,7.53,-.07,7.42,.56,1.76,7.95,-.01,6.3,2.01,.59,2.4,10.62,10.4,5.7,.09,5.19,4.63,1.05,2.98,6.74,-.22,4.46,-.22,-.24,5.62,3.08,3.19,11.1,9.41,2.02,2.24,4.14,1.12,8.69,11.29,10.37,4.15,6.79,-.01,4.22,3.84,7.7,-.34,10.44,4.78,11.82,9.81,8.65,9.07,3.33,1.63,8.59,.84,6.58,3.18,4.55,8.79,3.66,.8,6.46,.19,.39,2.65,4.09,2.72,6.1,4.07,8.13,.79,1.88,2.8,4.6,3.85,12.22,8.06,4.1,7.75,2.32,1.18,1.12,4.81,5.26,-.05,6.2,2.9,1.02,5.31,9.38,8.56,3.99,1.28,8.39,3.94,.92,6.36,.74,1.43,7.04,.65,2.14,4.63,3.23,4.15,3.28,3.76,5.04,.29,3.59,2.22,.04,2.44,6.76,.34,-.02,5.87,1.38,.11,3.69,.37,-.19,.87,4.68,2.22,-.3,4.05,11.1,4.61,.23,4.63,6.08,1.69,4.25,4.61,7.48,4.04,15.05,2.86,11.62,10.96,7.58,3.06,6.25,-.09,3.54,8.21,7.81,2.06,1.55,.65,9.99,10.58,.49,5.14,5.69,.49,5.59,3.41,9.78,8.32,6.03,2.55,9.61,10.29,3.06,2.19,2.55,4.6,6.53,4.42,3.87,-.24,6.36,3.36,8.11,4.68,.29,2.25,1.3,.79,7.14,4.14,7.95,3.48,15.37,1.43,1.78,2.02,3.72,5.62,6.21,.69,10.5,4.55,7.05,1.25,9.81,9.3,.19,6.08,7.15,3.59,2.73,9.86,8.34,1.51,8.28,.21,.42,1.23,-.43,.42,3.76,3.23,.14,2.78,7.2,1.84,.47,1.45,2.39,2.29,.67,5.41,-.27,.61,9.18,-.04,15.14,1.63,-.19,1.22,11.23,10.12,4.1,-.2,6.11,2.32,3.26,1.1,9,8.16,4.48,.46,1.3,-.4,8.24,4.07,10.19,4.7,-.3,1.68,4.12,9.64,5.47,4.73,10.22,10.68,3.56,2.73]},{n:"mount",path:[[15.7,8.41],[14.26,5.69],[13.19,3.54],[12.28,2.27],[11.29,2.96],[8.82,4.23],[6.18,5.55],[3.38,7.04],[.65,8.51],[.28,8.41],[1.4,7.85],[3.38,6.86],[5.03,5.95],[4.79,5.36],[3.95,3.79],[3.57,3],[3.64,3.43]],base:[2.55,4.45],block:[[2,4],[3,4],[0,5],[3,5],[4,5],[2,6],[3,6],[1,7],[13,9],[13,10]],b:[[15.45,2.51,.13,.34,-27,.52,0],[15.34,2.57,.13,.36,-27,.52,0],[15.21,2.63,.14,.36,-27,.52,0],[15.09,2.7,.13,.36,-28,.52,0],[14.97,2.76,.13,.36,-28,.52,0],[14.86,2.82,.12,.36,-27,.52,0],[14.74,2.88,.13,.36,-27,.52,0],[14.62,2.94,.13,.36,-27,.52,0],[14.51,3,.13,.36,-27,.52,0],[14.39,3.06,.13,.36,-27,.52,0],[14.27,3.13,.13,.36,-27,.52,0],[14.15,3.19,.13,.36,-27,.52,0],[3.17,2.95,.13,.25,-27,.52,0],[15.43,3.05,.14,.37,-27,.52,0],[15.32,3.13,.13,.36,-27,.52,0],[15.2,3.18,.13,.36,-27,.52,0],[15.08,3.24,.13,.36,-27,.52,0],[14.96,3.31,.13,.36,-27,.52,0],[14.85,3.37,.13,.36,-27,.52,0],[14.73,3.43,.13,.36,-27,.52,0],[14.61,3.49,.13,.36,-27,.52,0],[14.49,3.55,.13,.36,-28,.52,0],[14.38,3.61,.13,.36,-28,.52,0],[3.34,3.29,.13,.25,-21,.52,0],[15.47,4,.13,.28,-27,.52,0],[15.37,4.09,.12,.36,-27,.52,0],[15.25,4.15,.12,.36,-27,.52,0],[15.13,4.21,.13,.36,-27,.52,0],[15.01,4.28,.12,.36,-27,.52,0],[14.9,4.33,.13,.36,-28,.52,0],[14.78,4.39,.13,.36,-27,.52,0],[15.46,4.58,.13,.31,-28,.52,0],[15.35,4.66,.13,.36,-28,.52,0],[15.24,4.72,.12,.35,-27,.52,0],[15.12,4.78,.13,.36,-27,.52,0],[15,4.84,.13,.36,-27,.52,0],[8.69,5.36,.3,.27,-29,.52,0],[8.4,5.48,.25,.36,-27,.52,0],[8.9,5.7,.37,.36,-27,.52,0],[8.6,5.87,.27,.35,-29,.52,0],[15.44,5.47,.22,.11,-90,.52,0],[15.4,5.59,.13,.35,-28,.52,0],[8.06,5.66,.3,.37,-27,.52,0],[7.81,5.8,.28,.36,-27,.52,0],[8.28,6.06,.31,.43,-27,.52,0],[8.01,6.21,.3,.43,-29,.52,0],[7.47,5.98,.31,.36,-27,.52,0],[7.16,6.14,.39,.36,-27,.52,0],[7.67,6.35,.28,.36,-29,.52,0],[7.36,6.51,.4,.36,-27,.52,0],[12,6.35,.16,.12,-27,.95,1],[6.5,6.5,.33,.34,-27,.52,0],[6.19,6.65,.32,.35,-27,.52,0],[6.69,6.86,.33,.36,-27,.52,0],[5.84,6.84,.33,.35,-27,.52,0],[5.54,6.99,.33,.38,-27,.52,0],[6.39,7.01,.3,.31,-27,.52,0],[6.04,7.21,.34,.31,-29,.52,0],[5.75,7.36,.31,.31,-27,.52,0],[9.33,6.48,.33,.29,-27,.52,0],[9,6.64,.25,.33,-27,.52,0],[9.5,6.82,.47,.32,-13,.52,0],[9.18,6.99,.27,.33,-29,.52,0],[8.65,6.81,.3,.36,-27,.52,0],[8.41,6.95,.26,.33,-27,.52,0],[8.84,7.17,.29,.33,-27,.52,0],[8.59,7.31,.26,.35,-29,.52,0],[8.07,7.12,.28,.33,-27,.52,0],[7.8,7.27,.33,.31,-27,.52,0],[5.22,7.2,.3,.37,-24,.52,0],[4.88,7.35,.25,.34,-27,.52,0],[4.57,7.52,.31,.36,-29,.52,0],[5.06,7.71,.25,.36,-27,.52,0],[4.74,7.89,.25,.38,-27,.52,0],[8.25,7.49,.29,.31,-27,.52,0],[7.97,7.63,.33,.31,-27,.52,0],[5.4,7.56,.27,.41,-27,.52,0],[9.9,7.59,.36,.31,-27,.52,0],[9.55,7.74,.28,.36,-27,.52,0],[10.09,7.93,.35,.32,-27,.52,0],[9.75,8.09,.26,.34,-27,.52,0],[7.1,7.64,.34,.34,-27,.52,0],[6.79,7.79,.31,.36,-27,.52,0],[7.28,8.01,.35,.33,-27,.52,0],[6.98,8.15,.31,.31,-27,.52,0],[4.23,7.67,.23,.42,-27,.52,0],[4.46,8.04,.28,.39,-27,.52,0],[4.16,8.2,.27,.37,-27,.52,0],[3.86,8.35,.28,.37,-27,.52,0],[3.95,7.83,.27,.41,-27,.52,0],[-.07,7.79,.23,.18,-90,.95,1],[9.23,7.92,.29,.34,-27,.52,0],[8.97,8.05,.29,.34,-29,.52,0],[9.42,8.27,.29,.33,-27,.52,0],[9.16,8.4,.29,.34,-29,.52,0],[6.43,7.98,.31,.37,-27,.52,0],[6.15,8.14,.31,.33,-27,.52,0],[6.62,8.35,.3,.31,-27,.52,0],[6.34,8.49,.31,.32,-27,.52,0],[12.49,8.58,1.32,.81,-27,.52,0],[8.63,8.2,.29,.33,-27,.52,0],[8.36,8.35,.32,.33,-28,.52,0],[5.8,8.31,.27,.36,-27,.52,0],[5.99,8.68,.24,.38,-27,.52,0],[2.69,8.5,.21,.32,-27,.52,0],[2.88,8.84,.25,.41,-27,.52,0],[5.47,8.48,.25,.35,-27,.52,0],[5.15,8.65,.25,.35,-27,.52,0],[5.66,8.84,.26,.38,-27,.52,0],[4.85,8.81,.27,.33,-27,.52,0],[5.35,9,.31,.38,-27,.52,0],[5.05,9.17,.28,.38,-27,.52,0],[8.85,8.63,.3,.42,-30,.52,0],[8.54,8.72,.31,.31,-27,.52,0],[10.47,8.66,.39,.39,-27,.52,0],[2.36,8.7,.26,.34,-27,.52,0],[2.12,8.83,.27,.33,-27,.52,0],[2.52,9.01,.26,.34,-27,.52,0],[2.28,9.14,.27,.33,-27,.52,0],[7.66,8.73,.33,.32,-27,.52,0],[7.36,8.87,.31,.34,-27,.52,0],[10.14,8.84,.28,.34,-27,.52,0],[10.62,9.05,.36,.33,-27,.52,0],[10.32,9.18,.28,.33,-27,.52,0],[13.04,9.68,1.41,1.5,-28,1.2,2],[4.55,8.96,.26,.32,-27,.52,0],[4.25,9.09,.27,.39,-27,.52,0],[1.78,9,.26,.34,-27,.52,0],[1.54,9.13,.27,.33,-27,.52,0],[1.93,9.31,.26,.33,-27,.52,0],[1.69,9.43,.27,.33,-27,.52,0],[9.8,9.01,.28,.32,-27,.52,0],[9.55,9.15,.28,.32,-27,.52,0],[9.98,9.36,.28,.32,-27,.52,0],[9.73,9.49,.28,.31,-27,.52,0],[7,9.07,.33,.31,-27,.52,0],[6.7,9.21,.31,.34,-27,.52,0],[7.83,9.1,.31,.31,-27,.52,0],[7.55,9.24,.31,.3,-27,.52,0],[1.15,9.21,.28,.55,-27,.52,0],[1.38,9.65,.27,.42,-27,.52,0],[3.93,9.28,.34,.41,-31,.52,0],[4.74,9.35,.27,.41,-27,.52,0],[9.21,9.33,.3,.33,-27,.52,0],[8.92,9.45,.33,.32,-27,.52,0],[9.39,9.67,.27,.33,-28,.52,0],[9.11,9.82,.35,.33,-27,.52,0],[7.18,9.44,.31,.32,-29,.52,0],[6.89,9.58,.31,.29,-27,.52,0],[6.37,9.41,.25,.34,-27,.52,0],[6.55,9.76,.25,.38,-27,.52,0],[4.45,9.51,.27,.44,-20,.52,0],[6.03,9.58,.25,.34,-27,.52,0],[6.22,9.93,.25,.38,-27,.52,0],[4.14,9.64,.3,.4,-27,.52,0],[3.27,9.67,.26,.34,-28,.52,0],[3.03,9.79,.26,.34,-27,.52,0],[3.43,9.97,.26,.33,-27,.52,0],[3.18,10.09,.27,.33,-27,.52,0],[5.71,9.74,.25,.34,-27,.52,0],[5.9,10.1,.25,.38,-27,.52,0],[8.22,9.8,.31,.36,-27,.52,0],[7.92,9.97,.31,.36,-27,.52,0],[11.01,9.83,.22,.3,-27,.52,0],[11.2,10.15,.28,.33,-27,.52,0],[5.42,9.88,.3,.42,-27,.52,0],[.37,9.92,.22,.39,-27,.52,0],[.21,10,.14,.4,-27,.52,0],[.6,10.26,.27,.42,-27,.52,0],[.4,10.36,.17,.41,-27,.52,0],[2.66,9.98,.26,.34,-27,.52,0],[2.42,10.11,.28,.33,-27,.52,0],[2.82,10.29,.26,.33,-27,.52,0],[2.57,10.41,.27,.33,-27,.52,0],[-.04,10.06,.17,.5,-27,.52,0],[-.21,10.14,.17,.5,-27,.52,0],[-.42,10.22,.19,.56,-27,.52,0],[.18,10.5,.15,.44,-27,.52,0],[-.46,10.45,.26,.11,-90,.52,0],[.04,10.57,.14,.44,-27,.52,0],[-.17,10.73,.17,.52,-27,.52,0],[-.32,10.81,.17,.51,-27,.52,0],[-.45,11.05,.27,.12,-90,.52,0],[10.71,9.99,.23,.31,-29,.52,0],[10.89,10.33,.24,.39,-28,.52,0],[5.11,10.02,.28,.4,-28,.52,0],[5.31,10.41,.28,.38,-27,.52,0],[10.4,10.15,.22,.31,-27,.52,0],[10.58,10.49,.24,.37,-27,.52,0],[4.79,10.19,.22,.39,-27,.52,0],[4.5,10.38,.29,.33,-27,.52,0],[5.01,10.57,.28,.38,-27,.52,0],[4.68,10.73,.31,.38,-27,.52,0],[7.57,10.16,.31,.33,-27,.52,0],[7.3,10.31,.31,.33,-27,.52,0],[7.76,10.52,.33,.32,-28,.52,0],[7.47,10.67,.31,.31,-27,.52,0],[8.42,10.19,.31,.31,-27,.52,0],[8.11,10.33,.3,.3,-27,.52,0],[5.61,10.26,.29,.4,-24,.52,0],[10.12,10.29,.23,.32,-28,.52,0],[10.29,10.64,.22,.37,-27,.52,0],[2.07,10.3,.26,.34,-27,.52,0],[1.83,10.42,.27,.33,-27,.52,0],[2.23,10.61,.25,.33,-27,.52,0],[1.99,10.73,.27,.34,-27,.52,0],[9.81,10.44,.23,.31,-28,.52,0],[9.47,10.62,.42,.29,-27,.52,0],[9.99,10.79,.22,.37,-28,.52,0],[9.66,10.95,.32,.38,-27,.52,0],[1.24,10.38,.13,.1,-90,.52,0],[6.94,10.49,.25,.34,-27,.52,0],[7.13,10.84,.25,.39,-27,.52,0],[6.6,10.65,.25,.34,-27,.52,0],[6.79,11.02,.25,.38,-27,.52,0],[3.84,10.77,.26,.33,-27,.52,0],[3.6,10.89,.27,.33,-27,.52,0],[3.99,11.07,.26,.34,-27,.52,0],[3.75,11.2,.27,.33,-27,.52,0],[6.28,10.81,.25,.34,-27,.52,0],[6.47,11.18,.26,.37,-27,.52,0],[11.58,10.9,.29,.37,-27,.52,0],[11.79,11.25,.33,.34,-27,.52,0],[5.98,10.99,.26,.34,-27,.52,0],[6.16,11.34,.25,.38,-27,.52,0],[8.8,10.96,.22,.31,-27,.52,0],[8.97,11.3,.22,.37,-27,.52,0],[11.26,11.04,.22,.4,-27,.52,0],[11.44,11.37,.23,.27,-27,.52,0],[1.02,11.08,.23,.39,-27,.52,0],[.84,11.17,.16,.39,-27,.52,0],[1.18,11.39,.22,.31,-27,.52,0],[.98,11.43,.16,.19,-27,.52,0],[3.23,11.07,.26,.34,-27,.52,0],[2.99,11.2,.27,.33,-27,.52,0],[3.38,11.37,.26,.32,-27,.52,0],[3.12,11.44,.27,.21,-27,.52,0],[8.51,11.1,.23,.32,-28,.52,0],[8.21,11.26,.25,.31,-27,.52,0],[8.66,11.4,.24,.28,-27,.52,0],[8.37,11.44,.09,.24,-90,.52,0],[5.67,11.15,.25,.34,-27,.52,0],[5.39,11.3,.25,.34,-27,.52,0],[5.07,11.38,.21,.34,-90,.52,0],[5.82,11.43,.25,.23,-27,.52,0],[10.96,11.19,.22,.4,-27,.52,0],[11.13,11.43,.12,.29,-90,.52,0],[.6,11.3,.16,.39,-27,.52,0],[.44,11.35,.16,.33,-27,.52,0],[2.63,11.39,.26,.33,-27,.52,0],[2.39,11.42,.14,.26,-90,.52,0],[7.96,11.37,.23,.31,-90,.52,0],[.18,11.43,.16,.2,-27,.52,0],[.01,11.43,.11,.16,-90,.52,0],[7.6,11.45,.07,.25,-90,.52,0],[5.62,2.45,2.52,.49,-26,.95,1],[7.91,2.51,2.32,.63,73,.95,1],[4.72,4.12,2.1,.53,65,.95,1],[6.43,2.25,1.79,.46,-28,.95,1],[5.64,4.84,.75,.43,-29,.95,1],[8.31,.57,2.2,.53,64,.95,1],[9.7,.37,1.94,.53,63,.95,1],[10.62,.18,1.76,.53,61,.95,1],[9.92,1.72,2.15,.46,-26,.95,1],[10.24,2.41,2.22,.49,-25,.95,1],[10.61,4.34,2.24,.46,-25,.95,1],[11.02,5.15,2.31,.73,-25,.95,1],[11.52,6.33,2.03,.63,-23,.95,1],[12.41,4.1,1.41,.53,66,.95,1],[13.3,5.93,1.65,.53,64,.95,1],[14.18,7.77,1.61,.53,63,.95,1],[14.99,9.38,1.22,.53,63,.95,1]],p:[[.95,1,11.77,6.48,11.38,6.72,11.72,6.58],[.52,2,-.4,7.76,-.5,7.76,-.5,8.29,-.5,8.04,-.32,8.03,-.3,7.98],[.52,2,3.52,7.85,3.52,7.99,3.62,8.19,3.76,8.16,3.82,8.09,3.81,7.93,3.64,7.83],[.52,2,3.43,8.01,3.21,8.06,3.29,8.26,3.24,8.39,3.51,8.29],[.52,2,3.38,8.41,3.39,8.59,3.54,8.69,3.72,8.69,3.61,8.34],[.95,1,15.04,10.77,15.01,10.91,15.19,11.21,15.17,11.31,15.29,11.46,15.48,11.46],[.52,2,10.63,11.15,10.55,11.28,10.57,11.44,10.88,11.48,10.72,11.16],[.52,2,10.34,11.23,10.34,11.33,10.24,11.34,10.25,11.48,10.5,11.48,10.4,11.23],[1.35,2,1.68,3.57,2.85,3.03,4.45,5.44,.52,7.58,.04,6.76,2.47,5.6]],t:[14.69,1.53,2.47,-.1,2.6,2.29,11.89,9.64,13.21,2.57,.42,3.81,12.53,-.4,11.56,7.53,14.49,-.01,1.76,3.06,.59,2.4,5.7,.09,14.89,5.83,1.05,2.98,12.17,-.15,3.08,3.19,13.04,.75,12.35,10.62,13.49,-.34,.26,3.33,1.63,5.65,12.98,10.65,3,6.89,.95,1.38,1.88,2.8,12.22,8.06,1.12,4.81,1.02,5.31,12.78,-.19,2.39,2.14,5.04,.29,.04,2.44,5.21,-.19,15.01,.87,5.9,-.3,4.61,.23,13.26,2.02,14.94,.19,14.84,.65,15.4,-.15,1.91,5.17,.28,2.62,6.25,-.09,1.55,.65,13.54,2.22,5.69,.49,12.51,.37,3.06,2.19,3.87,-.24,2.25,1.3,12.25,.47,15.24,.92,12.04,7.53,12.98,7.83,14.49,.42,1.81,2.49,.42,1.23,4.6,5.21,13.12,1.69,3.23,2.44,1.81,4.93,.14,2.78,.47,1.45,.67,5.41,2.12,-.02,15.14,1.63,13.54,1.71,-.19,1.22,4.1,-.2,1.35,2.68,4.48,.46,12.75,10.68,2.73,1.86,12.07,9.28,.84,1.12,14.86,1.91,1.51,4.09,3.24,.42,5.49,.14,13.97,-.19,4.23,1.17,2.07,2.12,14.84,-.19,.56,2.86,13.11,1.08,.67,1.43,-.27,5.45,4.76,.56,14.1,1.22,2.14,4.96,3.16,2.7,3.99,4.45,13.36,.74,1.05,.26,5.52,-.12,1.05,5.06,.82,4.78,13.26,.09,12.83,10.93,13.92,2.06,.89,3.24,14.39,1.08,1.59,4.7,13.17,.49,1.2,4.04,1.51,5.39,3.82,1.63,4.02,.44,13.83,2.44,1.83,1.25,12.15,.26,14.05,1.46,.18,4.35,4.63,.79,12.5,7.71,12.1,9.94,1.81,3.57,10.78,7.55,3.16,.75,.16,1.88,13.55,-.09,4.18,4.68,.61,3.57,14,.87,.16,4.04,1.53,2.95,-.19,2.45,13.78,1.23,.32,2.86,1.17,5.72,2.93,2.02,2.25,2.37,2.93,2.85,4.35,-.05,1.53,5.19,13.59,.9,14.53,.89,3.38,-.42,-.12,2.88,1.99,5.42,1.79,1.81,.29,2.06,12.27,.95,15.09,1.94,3.31,1.81,4.5,1.07,.69,2.7,.49,1.73,14.16,.13,14.33,1.26,14.38,.24]}];var Ke=16,je=12,rs=20,Yh=20,Rr=[{h:.62,v:.94,m:320,win:500},{h:1,v:1,m:240,win:750},{h:1.38,v:1.06,m:220,win:1e3}],$2=Ar.map(i=>i.path),le=[{c:[50,55,95],r:[2.8,3.1,3.5],d:[6,12,23],t:[8,7,6]},{c:[70,70,110],r:[2.5,2.8,3.1],d:[5,11,20],t:[24,22,20],sp:1.05,slow:[.55,.47,.4]},{c:[120,120,190],r:[3.9,4.3,4.8],d:[26,54,108],t:[46,43,40],sp:1.2},{c:[150,140,220],r:[1.75,1.95,2.2],d:[17,35,68],t:[28,26,23],kn:.38},{c:[100,90,140],r:[2.3,2.6,3],d:[0,0,0],t:[90,80,70],up:[.77,.68,.6]},{c:[110,100,160],r:[2.1,2.4,2.7],d:[10,21,43],t:[10,10,10],shop:500},{c:[170,160,240],r:[3.2,3.6,4],d:[19,38,76],t:[20,19,18],ch:[4,5,6],shop:1e3},{c:[240,220,330],r:[4.6,5.2,5.8],d:[85,175,360],t:[60,56,52],shop:2e3},{c:[340,300,450],r:[5,5.6,6.4],d:[66,137,282],t:[56,52,48],sp:1.9,shop:3500},{c:[80,80,130],r:[.9,.9,.9],d:[0,0,0],t:[100,100,100],inc:[5,10,18],max:3},{c:[90,80,130],r:[2.6,3,3.4],d:[20,44,92],t:[34,31,28],st:[22,28,36]},{c:[150,140,220],r:[2.2,2.6,3],d:[34,72,150],t:[60,56,50],pu:[1.1,1.4,1.8],shop:1500},{c:[230,220,330],r:[4.2,4.7,5.3],d:[15,31,64],t:[74,70,66],sp:1.15,shop:3e3},{c:[300,280,420],r:[2.8,3.2,3.7],d:[55,125,290],t:[74,68,62],st:[46,54,62],shop:2e3},{c:[220,210,320],r:[2.2,2.2,2.2],d:[150,330,740],t:[100,92,84],len:[9,12,16],crate:1}],Ua=le.map((i,t)=>t).sort((i,t)=>(le[i].crate?1e6:le[i].shop||0)-(le[t].crate?1e6:le[t].shop||0)||i-t),Ui=[{hp:30,v:.95,m:6,l:1,a:0,z:1},{hp:17,v:1.85,m:5,l:1,a:0,z:.74},{hp:62,v:.8,m:11,l:1,a:4,z:1.1},{hp:80,v:.85,m:12,l:2,a:0,z:1.15},{hp:950,v:.5,m:140,l:6,a:3,z:2.2}],qh=i=>{i.r=i.r+1831565813|0;let t=Math.imul(i.r^i.r>>>15,1|i.r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Z2(i){let t=$2[i],e=[],n=0;for(let r=0;r<t.length-1;r++){let a=t[r+1][0]-t[r][0],o=t[r+1][1]-t[r][1],l=Math.sqrt(a*a+o*o);e.push({x:t[r][0],y:t[r][1],dx:a/l,dy:o/l,l,s:n}),n+=l}let s=new Set(Ar[i].block.map(r=>r[0]+","+r[1]));for(let r=0;r<je;r++)for(let a=0;a<Ke;a++)for(let o of e){let l=Math.max(0,Math.min(o.l,(a-o.x)*o.dx+(r-o.y)*o.dy)),h=o.x+o.dx*l-a,u=o.y+o.dy*l-r;if(h*h+u*u<.36){s.add(a+","+r);break}}return{seg:e,L:n,set:s,end:Ar[i].base}}var as=(i,t)=>{for(let e of i.seg)if(t<=e.s+e.l||e===i.seg[i.seg.length-1]){let n=t-e.s;return[e.x+e.dx*n,e.y+e.dy*n,e.dx,e.dy]}};function $h(i,t,e=1){let n=Z2(t);return{r:i|0,map:t,df:e,P:n,tick:0,pl:new Map,z:[],t:[],p:[],q:[],fz:[],tp:[],lives:20,wave:0,st:"prep",tm:25*rs,id:1,ev:[],kills:0,occ:new Map,sq:0}}var Cr=(i,t,e)=>t>=0&&e>=0&&t<Ke&&e<je&&!i.P.set.has(t+","+e)&&!i.occ.has(t+","+e)&&!(Math.abs(t-i.P.end[0])<1&&Math.abs(e-i.P.end[1])<1),Md=i=>{let t=0;for(let e of i.pl.values())e.off||t++;return Math.max(1,t)};function nc(i,t,e){let n=i.pl.get(t);if(e[0]==="j"){n?(n.off=0,n.n=e[1]):i.pl.set(t,{id:t,n:e[1],m:Rr[i.df].m+i.wave*70,off:0,bt:0,k:0,jw:i.wave,ix:i.pl.size%4}),i.ev.push(["j",e[1]]);return}if(n){if(e[0]==="l"){n.off=1,i.ev.push(["l",n.n]);return}if(!(i.st==="over"||i.st==="win")){if(e[0]==="b"){let s=e[1],r=e[2],a=e[3];if(!le[s]||!Number.isInteger(r)||!Number.isInteger(a)||!Cr(i,r,a)||n.m<le[s].c[0]||le[s].max&&i.t.filter(l=>l.k===s&&l.o===t).length>=le[s].max)return;n.m-=le[s].c[0];let o={id:i.id++,k:s,x:r,y:a,lv:0,cd:6,o:t,sp:le[s].c[0],tx:r,ty:a};i.t.push(o),i.occ.set(r+","+a,o),i.ev.push(["b",o])}else if(e[0]==="u"){let s=i.t.find(r=>r.id===e[1]);if(!s||s.o!==t||s.lv>1||n.m<le[s.k].c[s.lv+1])return;s.lv++,n.m-=le[s.k].c[s.lv],s.sp+=le[s.k].c[s.lv],i.ev.push(["u",s])}else if(e[0]==="s"){let s=i.t.findIndex(a=>a.id===e[1]);if(s<0||i.t[s].o!==t)return;let r=i.t[s];n.m+=Math.floor(r.sp*.7),i.t.splice(s,1),i.occ.delete(r.x+","+r.y),i.ev.push(["s",r])}else if(e[0]==="n"){if(i.st==="prep"&&i.tm>10){let s=Math.floor(i.tm/rs*1.5);for(let r of i.pl.values())r.off||(r.m+=s);i.tm=1}}else if(e[0]==="h"){let s=i.z.find(o=>o.id===e[1]);if(!s||i.tick<n.bt)return;n.bt=i.tick+5;let[r,a]=as(i.P,s.d);i.p.push({k:5,x:r+(qh(i)-.5)*3,y:a+4,z:s.id,tx:r,ty:a,a:0,n:7,d:5+i.wave*1.6,o:t})}}}}function J2(i){let t=++i.wave,e=[],n=(s,r,a,o)=>{for(let l=0;l<r;l++)e.push([Math.round(o+l*a),s])};n(0,5+Math.floor(t*1.6),Math.max(9,26-t),0),t>1&&n(1,t%3===2?6+t*2:2+t,t%3===2?7:16,60),t>3&&n(2,Math.floor(t*.8),26,90),t>5&&n(3,Math.floor((t-3)*.6),34,120),t%5===0&&n(4,t===20?3:t>9?2:1,110,70),e.sort((s,r)=>s[0]-r[0]||s[1]-r[1]),i.q=e,i.wt=0,i.st="wave",i.ev.push(["w",t])}function yd(i,t,e=0,n){let s=i.wave-1,r=Md(i),a=(n||Ui[t].hp)*Rr[i.df].h*(1+.17*s+.035*s*s)*(1+.52*(r-1));i.z.push({id:i.id++,k:t,d:e,pd:e,hp:a,mx:a,slow:0,sf:1,stun:0,im:0,kb:0,v:Ui[t].v*Rr[i.df].v*(.93+qh(i)*.14),o:(qh(i)-.5)*.5,hit:0})}function Wn(i,t,e,n,s=1){if(t.hp<=0)return;let r=Ui[t.k].a;if(s&&r&&(e=Math.max(e*.35,e-r)),t.hp-=e,t.hit=3,t.hp<=0){i.kills++;let a=Md(i),o=Ui[t.k].m*(.5+.5/a);for(let h of i.pl.values())h.off||(h.m+=o);let l=i.pl.get(n);l&&l.k++,i.ev.push(["k",t])}}function bd(i){if(i.tick++,i.st==="over"||i.st==="win")return;if(i.st==="prep")--i.tm<=0&&J2(i);else{for(i.wt++;i.q.length&&i.q[0][0]<=i.wt;)yd(i,i.q.shift()[1]);if(!i.q.length&&!i.z.length){if(i.wave>=Yh){i.st="win",i.ev.push(["win"]);return}i.st="prep",i.tm=12*rs;for(let n of i.pl.values())n.off||(n.m+=28+i.wave*6);i.ev.push(["c",i.wave])}}for(let n of i.z){if(n.pd=n.d,n.hit&&n.hit--,n.ice>0&&n.ice--,n.stun>0){n.stun--;continue}let s=n.v/rs;n.slow>0&&(n.slow--,s*=n.k===4?(1+n.sf)/2:n.sf),n.d+=s,n.d>=i.P.L-.15&&(n.hp=-1,n.out=1,i.lives-=Ui[n.k].l,i.ev.push(["x",n]),i.lives<=0&&(i.lives=0,i.st="over",i.ev.push(["over"])))}let t=[];for(let n of i.z)if(n.hp>0){let s=as(i.P,n.d);n.x=s[0],n.y=s[1],t.push(n)}let e=i.t.filter(n=>n.k===4);for(let n of i.t){n.an&&n.an--;let s=le[n.k],r=n.lv,a=s.r[r];if(n.k===9){if(i.st==="wave"&&--n.cd<=0){n.cd=s.t[r];let c=i.pl.get(n.o);c&&!c.off&&(c.m+=s.inc[r],i.ev.push(["m",n]))}continue}if(n.cd>0){let c=1;if(n.k!==4)for(let f of e){let d=le[4].r[f.lv]+.3,p=f.x-n.x,_=f.y-n.y;p*p+_*_<=d*d&&(c=Math.min(c,le[4].up[f.lv]))}n.bo=c<1,n.cd-=1/c;continue}let o=null;if(n.k===3||n.k===4||n.k===5||n.k===11||n.k===13){let c=t.filter(f=>{let d=f.x-n.x,p=f.y-n.y;return d*d+p*p<=a*a&&f.hp>0});if(!c.length)continue;if(n.k===3)for(let f of c)Wn(i,f,s.d[r],n.o,0),f.k!==4?f.d=Math.max(0,f.d-s.kn):f.d-=.04;else if(n.k===5)for(let f of c)Wn(i,f,s.d[r],n.o,0);else if(n.k===11)for(let f of c)Wn(i,f,s.d[r],n.o,0),i.tick>=f.kb&&(f.kb=i.tick+60,f.d=Math.max(0,f.d-(f.k===4?.15:s.pu[r])));else if(n.k===13)for(let f of c)Wn(i,f,s.d[r],n.o,0),f.k!==4&&i.tick>=f.im&&(f.stun=s.st[r],f.ice=s.st[r],f.im=i.tick+s.st[r]+34),f.slow=Math.max(f.slow,70),f.sf=.5;else for(let f of c)f.k!==4&&(f.stun=Math.max(f.stun,10+r*5));n.cd=s.t[r],n.an=12,i.ev.push(["f",n]);continue}if(n.k===6||n.k===7){for(let d of t){if(d.hp<=0)continue;let p=d.x-n.x,_=d.y-n.y;p*p+_*_<=a*a&&(!o||(n.k===7?d.hp>o.hp:d.d>o.d))&&(o=d)}if(!o)continue;let c=[[o.x,o.y]],f=new Set([o.id]);if(n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,Wn(i,o,s.d[r],n.o,0),n.k===6)for(let d=1,p=o;d<s.ch[r];d++){let _=null,g=3.2;for(let m of t){if(m.hp<=0||f.has(m.id))continue;let v=m.x-p.x,A=m.y-p.y,E=v*v+A*A;E<g&&(g=E,_=m)}if(!_)break;f.add(_.id),c.push([_.x,_.y]),Wn(i,_,s.d[r],n.o,0),p=_}else for(let d of t){let p=d.x-o.x,_=d.y-o.y;d!==o&&d.hp>0&&p*p+_*_<1.3&&(Wn(i,d,s.d[r]*.25,n.o,0),d.k!==4&&(d.stun=Math.max(d.stun,12)))}i.ev.push(["f",n]),i.ev.push(["z",n,c]);continue}if(n.k===14){if(n.rd===void 0){let c=1e9;for(let f=.5;f<i.P.L;f+=.25){let d=as(i.P,f),p=d[0]-n.x,_=d[1]-n.y,g=p*p+_*_;g<c&&(c=g,n.rd=f)}c>a*a&&(n.rd=-1)}if(n.rd<0||!t.some(c=>c.hp>0&&c.d<n.rd+.5&&c.d>n.rd-s.len[r]+1))continue;n.cd=s.t[r],n.an=12,i.tp.push({d:n.rd+.6,pd:n.rd+.6,e:Math.max(0,n.rd-s.len[r]),o:n.o,l:r,dm:s.d[r],h:[]}),i.ev.push(["f",n]);continue}if(n.k===10){for(let c of t){if(c.hp<=0)continue;let f=c.x-n.x,d=c.y-n.y,p=_=>(i.tick>=_.im&&_.k!==4?100:0)+_.v;f*f+d*d<=a*a&&(!o||p(c)>p(o))&&(o=c)}if(!o)continue;n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,o.k!==4&&i.tick>=o.im&&(o.stun=Math.max(o.stun,s.st[r]),o.im=i.tick+s.st[r]+20),Wn(i,o,s.d[r],n.o,0),i.ev.push(["f",n]);continue}for(let c of t){if(c.hp<=0)continue;let f=c.x-n.x,d=c.y-n.y;f*f+d*d<=a*a&&(!o||(n.k===1?(c.slow>0?0:1e3)+c.d>(o.slow>0?0:1e3)+o.d:c.d>o.d))&&(o=c)}if(!o)continue;let l=o.x-n.x,h=o.y-n.y,u=Math.sqrt(l*l+h*h);n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,i.p.push({k:n.k,x:n.x,y:n.y,z:o.id,tx:o.x,ty:o.y,a:0,n:Math.max(2,Math.round(u*(n.k===0?1.3:n.k===1?2.6:5))),d:s.d[r],o:n.o,l:r}),i.ev.push(["f",n])}for(let n of i.p){n.a++;let s=i.z.find(r=>r.id===n.z&&r.hp>0);if(s&&s.x!==void 0&&(n.tx=s.x,n.ty=s.y),n.a>=n.n){n.done=1;let r=le[n.k];if(n.k===12)i.fz.push({x:n.tx,y:n.ty,t:48,d:n.d,o:n.o}),i.ev.push(["h",n]);else if(r&&r.sp){for(let a of t){let o=a.x-n.tx,l=a.y-n.ty;o*o+l*l<=r.sp*r.sp&&(Wn(i,a,n.d,n.o,n.k===1),n.k===1&&(a.slow=44,a.sf=r.slow[n.l]))}i.ev.push(["h",n])}else s&&Wn(i,s,n.d,n.o,n.k===0),i.ev.push(["h",n])}}i.p=i.p.filter(n=>!n.done);for(let n of i.fz)if(--n.t%8===0){for(let s of t){let r=s.x-n.x,a=s.y-n.y;r*r+a*a<=1.33&&Wn(i,s,n.d,n.o,0)}i.ev.push(["b2",n])}i.fz=i.fz.filter(n=>n.t>0);for(let n of i.tp){n.pd=n.d,n.d-=.22;for(let s of t)s.hp>0&&s.d<n.d+.5&&s.d>n.d-.5&&!n.h.includes(s.id)&&(n.h.push(s.id),Wn(i,s,n.dm,n.o,0),i.ev.push(["tp",s.x,s.y]))}i.tp=i.tp.filter(n=>n.d>n.e);for(let n of i.z)if(n.hp<=0&&!n.out&&n.k===3)for(let s=0;s<2;s++)yd(i,1,Math.max(0,n.d-s*.5));i.z=i.z.filter(n=>n.hp>0)}function Ed(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new qe;l.morphTargetsRelative=o;let h=0;for(let u=0;u<i.length;++u){let c=i[u],f=0,d=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,u),h+=p}}if(e){let u=0,c=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(c)}for(let u in r){let c=Sd(r[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,c)}for(let u in a){let c=a[u][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<c;++f){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);let p=Sd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Sd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let c=u.isInterleavedBufferAttribute?En:u.gpuType;if(s===-1&&(s=c),s!==c)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new pn(a,e,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let c=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let _=u.getComponent(f,p);o.setComponent(f+c,p,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var K2=new Float64Array(1),ov=new Int32Array(K2.buffer);var Zh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var j2=Ie;function R(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,h=1,u=1){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new j2().compose(new O(e,n,s),new mn().setFromEuler(new Un(r,a,o)),new O(l,h,u)));let c=i.attributes.position.count,f=new Float32Array(c*3),d=new me(t);for(let p=0;p<c;p++)d.toArray(f,p*3);return i.setAttribute("color",new pn(f,3)),i.deleteAttribute("uv"),i}var he=i=>Ed(i);var Xn=(i={})=>new Rn({vertexColors:!0,...i}),Fa=(i={})=>new Rn({vertexColors:!0,flatShading:!0,...i});var vt=(i,t,e)=>new Fn(i,t,e),ft=(i,t,e,n=8)=>new vs(i,t,e,n),Ot=(i,t=10,e=8)=>new Ji(i,t,e),_i=(i,t=1)=>new mr(i,t),Qe=(i,t,e=8)=>new fr(i,t,e),Fi=(i,t,e=6.283)=>new Ki(i,t,6,14,e),_e=i=>(i-(Ke-1)/2)*2,ve=i=>(i-(je-1)/2)*2;function sc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ur(n);return s.colorSpace=hn,s}var Pr="#8fb56a",Jh="#6f9450",Oa=(i,t=1)=>[R(Ot(.27*t,10,8),Pr,0,i,0,0,0,0,1,1.08,.95),R(Ot(.085*t,7,6),"#fffbe0",.11*t,i+.05*t,.22*t),R(Ot(.07*t,7,6),"#fffbe0",-.11*t,i+.03*t,.22*t),R(Ot(.034*t,5,4),"#b3202c",.12*t,i+.04*t,.295*t),R(Ot(.03*t,5,4),"#b3202c",-.1*t,i+.02*t,.28*t),R(vt(.2*t,.07*t,.06*t),"#3a1f24",.02*t,i-.13*t,.22*t,0,0,.2),R(vt(.045*t,.05*t,.05*t),"#f2edd8",.06*t,i-.11*t,.25*t),R(Ot(.06*t,5,4),Jh,.27*t,i,0),R(Ot(.06*t,5,4),Jh,-.27*t,i,0)];var Td=()=>[he([R(ft(.22,.26,.58,9),"#e8eef6",0,.86,0),R(vt(.08,.4,.03),"#c5283d",0,.9,.235,-.05),R(ft(.27,.27,.07,9),"#2a3348",0,.58,0),...Oa(1.38),R(Ot(.285,9,6),"#2b211c",0,1.47,-.05,0,0,0,1,.7,1),R(vt(.34,.26,.1),"#6b4226",-.34,.5,.22),R(vt(.12,.06,.05),"#3a2415",-.34,.66,.22)]),he([R(ft(.2,.24,.56,9),"#14b07a",0,.86,0),R(ft(.246,.246,.06,9),"#f5f27a",0,.84,0),...Oa(1.36),R(new Ji(.33,12,7,0,6.283,0,1.75),"#14b07a",0,1.42,-.03),R(vt(.4,.05,.2),"#0c7a54",0,1.53,.27),R(vt(.56,.56,.46),"#14b07a",0,1,-.42),R(vt(.58,.1,.48),"#0c7a54",0,1.24,-.42),R(vt(.3,.2,.02),"#fff",0,1,-.66)]),he([R(Ot(.42,11,8),Pr,0,1.02,0,0,0,0,1.18,.72,.8),R(ft(.3,.24,.5,9),"#1f1f2b",0,.82,0),R(vt(.1,.34,.3),"#1f1f2b",.22,1.1,.02),R(vt(.1,.34,.3),"#1f1f2b",-.22,1.1,.02),R(Ot(.2,8,6),Pr,.48,1.1,0),R(Ot(.2,8,6),Pr,-.48,1.1,0),R(ft(.27,.27,.12,9),"#d42a48",0,.56,0),...Oa(1.5,.92),R(ft(.262,.262,.07,12),"#d42a48",0,1.6,0)]),he([R(Qe(.42,.95,10),"#c04be0",0,.72,0),R(ft(.22,.26,.4,9),"#ff7ab0",0,1.04,0),...Oa(1.42),R(Ot(.3,10,7),"#8a4b8f",0,1.52,-.04,0,0,0,1,.8,1),...[0,1,2,3,4,5].map(i=>R(ft(.075,.075,.2,7),i%2?"#ffd23f":"#5fe0ff",Math.cos(i*1.05)*.24,1.68+i%3*.03,Math.sin(i*1.05)*.2-.04,0,i,1.57)),R(vt(.34,.28,.12),"#ffd23f",.44,.66,.16),R(Fi(.13,.02),"#8a5a34",.44,.86,.16)]),he([R(Ot(.47,13,10),Pr,0,.9,.04,0,0,0,1,.98,.95),R(new Ji(.485,13,8,0,6.283,.75,1.1),"#f4f1e6",0,.92,.04,0,0,0,1,1,.96),R(ft(.43,.4,.42,12),"#3a5fb0",0,.5,0),R(ft(.44,.44,.05,12),"#ffd23f",0,.66,0),...Oa(1.52,1.12),R(Ot(.3,9,6),"#4a4038",0,1.56,-.1,0,0,0,1.02,.55,.95),R(vt(.3,.06,.06),"#2b211c",.02,1.47,.3),R(Fi(.25,.035),"#ffd23f",0,1.27,.1,1.25),R(ft(.11,.11,.03,12),"#ffd23f",0,1.1,.5,1.57),R(vt(.62,.8,.03),"#fffdf2",.52,1.1,.5,-.25,.35,.08),R(vt(.44,.14,.03),"#d42a48",.53,1.32,.52,-.25,.35,.08),...[0,1,2].map(i=>R(vt(.42,.04,.03),"#8a93a0",.53,1.14-i*.1,.55+i*.02,-.25,.35,.08)),R(Fi(.12,.02),"#c6d0d8",-.44,.66,.28)])],Ad=()=>he([R(vt(.15,.46,.17),"#33405c",0,-.22,0),R(vt(.17,.12,.28),"#2a1f1a",0,-.46,.05)]),Rd=()=>he([R(ft(.065,.06,.5,6),Pr,0,-.25,0),R(Ot(.085,6,5),Jh,0,-.53,0),R(ft(.085,.08,.18,6),"#c9c2ae",0,-.06,0)]),ac=["#ff7420","#2b7de0","#36b37e","#c04be0"],ic,Ir=(i,t="#d39a66")=>[R(Ot(.23,10,8),t,0,i,0),R(Ot(.032,5,4),"#111",.085,i+.03,.205),R(Ot(.032,5,4),"#111",-.085,i+.03,.205),R(Ot(.03,5,4),"#b9805a",0,i-.02,.23)],Kh=(i="#2b7de0")=>[R(ft(.15,.15,.06,12),i,0,0,.14),R(vt(.27,.06,.34),i,0,0,0),R(ft(.14,.14,.06,12),i,0,0,-.17),R(vt(.04,.07,.2),"#fff",.06,.05,.1,0,.5),R(vt(.04,.07,.2),"#fff",-.06,.05,.1,0,-.5)];function oc(i,t=0,e=0){ic=ic||{m:Xn(),f:Fa()};let n=new ke,s=new ke,r=(u,c)=>{let f=new Be(u,c?ic.f:ic.m);return f.castShadow=f.receiveShadow=!0,f},a=ac[e],o=t>1,l="#ffd23f",h=[R(ft(.84,.9,.14,20),"#cfd3d6",0,.07,0),R(ft(.86,.86,.06,20),a,0,.13,0),R(ft(.74,.74,.05,20),"#e9e4d8",0,.155,0)];for(let u=0;u<=t;u++)h.push(R(Ot(.1,7,5),o?l:"#fff",-.14*t+u*.28,.2,.82));if(n.add(r(he(h)),s),s.position.y=.18,n.turn=s,i===0){s.add(r(he([R(Qe(.44,1.1,12),"#e0457b",0,.52,0),R(ft(.2,.27,.42,10),"#e0457b",0,.95,0),...[0,1,2,3,4,5,6].map(c=>R(Ot(.05,5,4),c%2?"#fff":l,Math.cos(c*.9)*(.38-c*.02),.2+c*.11,Math.sin(c*.9)*(.38-c*.02))),...Ir(1.34),R(Ot(.285,11,8),o?l:"#7a3fa0",0,1.38,-.06,0,0,0,1,1.05,.95),R(Qe(.3,.34,11),o?l:"#7a3fa0",0,1.12,-.02),R(ft(.07,.07,.4,6),"#d39a66",-.3,.9,.12,.5,0,-.6),R(vt(.56,.3,.4),"#a06b3e",-.5,.17,-.2,0,.4),...[0,1,2].map(c=>R(vt(.12,.05,.34),["#2b7de0","#ff7420","#36c275"][c],-.5+(c-1)*.13,.36,-.2,.5,.4))])));let u=new ke;if(u.position.set(.27,1.06,0),u.add(r(he([R(ft(.065,.065,.5,6),"#d39a66",0,.24,0),...Kh(o?l:"#2b7de0").map(c=>(c.applyMatrix4(new Ie().makeRotationX(.4).setPosition(0,.58,.02)),c))]))),t){let c=r(he(Kh("#ff7420")));c.position.set(0,.74,-.02),c.rotation.x=.4,u.add(c)}s.add(u),n.swing=u}else if(i===1){s.add(r(he([R(vt(1.05,.5,.66),"#e8413c",0,.38,0),R(vt(1.12,.07,.74),"#f4f1e6",0,.66,0),R(ft(.17,.17,.07,10),"#1b2028",.56,.17,0,0,0,1.57),R(ft(.17,.17,.07,10),"#1b2028",-.56,.17,0,0,0,1.57),...[0,1,2].map(c=>R(ft(.085,.065,.2,9),"#c9823f",-.36+c*.2,.79,-.2)),...[0,1,2].map(c=>R(ft(.088,.088,.05,9),"#fff3dc",-.36+c*.2,.91,-.2)),R(ft(.03,.03,1.5,5),"#c6d0d8",0,1.2,-.3),R(Qe(.86,.36,8),o?l:a,0,1.95,-.3),...[0,1,2,3].map(c=>R(Qe(.868,.362,8,1),"#fff",0,1.949,-.3,0,0,0,.001,1,.001))])));let u=new ke;u.position.set(.1,1,.12),u.add(r(he([R(ft(.27,.33,.5,12),"#dfe6ea",0,0,0),R(ft(.1,.27,.12,12),"#c6d0d8",0,.3,0),R(Ot(.06,6,5),"#1b2028",0,.39,0),R(ft(.05,.085,.62,8),"#dfe6ea",0,.12,.42,1.15),R(Fi(.2,.035,3.14),"#1b2028",0,.02,-.3,0,1.57,1.57)]))),t&&u.scale.setScalar(1+t*.15),s.add(u),n.drum=u}else if(i===2){s.add(r(he([...[-1,1].flatMap(f=>[R(vt(.14,.14,1.4),"#8a5a34",f*.42,.12,0),R(vt(.12,1,.14),"#a06b3e",f*.42,.55,.1,-.2),R(vt(.12,.9,.12),"#7a4f2c",f*.42,.5,-.25,.5)]),R(ft(.08,.08,1,7),o?l:a,0,1,0,0,0,1.57),...[.5,-.5].flatMap(f=>[.56,-.56].map(d=>R(ft(.18,.18,.1,10),"#5d3820",d,.18,f,0,0,1.57)))])));let u=new ke;u.position.y=1,u.add(r(he([R(vt(.12,.12,1.5),"#c08a50",0,0,-.45),R(ft(.28,.16,.16,9),"#8a5a34",0,.08,-1.15),R(vt(.34,.34,.3),"#6b4a30",0,-.02,.36)])));let c=r(rc(),1);c.scale.setScalar(.62+t*.08),c.position.set(0,.3,-1.15),u.add(c),s.add(u),n.arm=u,n.ammo=c}else if(i===3){s.add(r(he([R(ft(.4,.46,.3,10),"#39424e",0,.15,0),R(ft(.43,.43,.05,12),"#c6d0d8",0,.31,0),R(vt(.17,.34,.18),"#24384f",.11,.5,0),R(vt(.17,.34,.18),"#24384f",-.11,.5,0),R(ft(.22,.27,.5,10),"#fff",0,.9,0),R(vt(.3,.36,.03),o?l:a,0,.84,.25),...Ir(1.34,"#a9683c"),R(ft(.19,.22,.17,12),"#1f1f2b",0,1.56,0),R(vt(.2,.05,.05),"#1b1210",0,1.28,.22),R(ft(.06,.06,.66,6),"#a9683c",.26,1.36,0,0,0,-.35),R(ft(.06,.06,.66,6),"#a9683c",-.26,1.36,0,0,0,.35)])));let u=new ke;u.position.y=1.86;let c=[R(ft(.62,.56,.05,22),o?"#ffd98a":"#f2d9a2",0,0,0)];for(let f=0;f<9;f++)c.push(R(ft(.07,.07,.02,7),"#c98a4a",Math.cos(f*2.4)*(.12+f*.05),.03,Math.sin(f*2.4)*(.12+f*.05)));u.add(r(he(c))),u.scale.setScalar(1+t*.12),s.add(u),n.roti=u}else if(i===4){s.add(r(he([R(vt(.66,.16,1.5),"#39424e",0,.3,0),R(vt(.64,.56,.46),o?l:a,0,.64,.5),R(vt(.56,.24,.04),"#bfe9ff",0,.76,.74),R(vt(.05,.26,.34),"#bfe9ff",.33,.76,.5),R(vt(.05,.26,.34),"#bfe9ff",-.33,.76,.5),R(Ot(.06,6,5),"#fff6cc",.22,.48,.74),R(Ot(.06,6,5),"#fff6cc",-.22,.48,.74),R(vt(.72,.3,.05),"#8a5a34",0,.52,-.74),R(vt(.05,.3,.94),"#8a5a34",.35,.52,-.26),R(vt(.05,.3,.94),"#8a5a34",-.35,.52,-.26),...[[.3,-.5],[-.3,-.5],[.3,.5],[-.3,.5]].map(([c,f])=>R(ft(.18,.18,.12,11),"#1b2028",c,.2,f,0,0,1.57)),...[0,1,2,3,4,5].map(c=>R(vt(.28,.12,.36),c%2?"#e6e2d4":"#fffdf2",c%2?.16:-.16,.5+Math.floor(c/2)*.13,-.44+c%3*.2,0,c*.2)),...[0,1,2].map(c=>R(vt(.3,.03,.04),"#8a93a0",-.16,.58+c*.13,-.24))])));let u=r(he([R(Qe(.24+t*.06,.46,12,1),o?"#ff7420":"#e8413c",0,0,.24,-1.57),R(ft(.06,.06,.14,7),"#fff",0,0,0,1.57),R(ft(.03,.03,.2,5),"#39424e",0,-.14,0)]));u.position.set(0,1.1,.5),s.add(u),n.horn=u}else if(i===5){s.add(r(he([R(vt(1.15,.26,.44),o?l:"#39424e",.05,.62,.3),R(vt(1.05,.06,.34),"#ff6a1f",.05,.75,.3),...[[-.42,.14],[.52,.14],[-.42,.46],[.52,.46]].map(([c,f])=>R(ft(.03,.03,.5,5),"#1b2028",c,.26,f)),...[0,1,2,3,4,5,6].flatMap(c=>[R(ft(.012,.012,.66,4),"#e9c98a",-.38+c*.145,.82,.36,1.57),R(vt(.075,.07,.3),c%2?"#8a4a22":"#a85a2a",-.38+c*.145,.83,.26)]),R(ft(.22,.3,.66,10),"#f4f1e6",0,.52,-.3),R(vt(.34,.42,.03),a,0,.56,-.03),...Ir(1.1,"#a9683c").map(c=>c.translate(0,0,-.3)),R(ft(.235,.245,.09,12),"#e8413c",0,1.24,-.3)])));let u=new ke;u.position.set(.32,.86,-.2),u.add(r(he([R(ft(.05,.05,.42,6),"#a9683c",0,.16,.1,.6),R(ft(.02,.02,.2,4),"#8a5a34",0,.38,.26,.6),R(ft(.2,.2,.03,14),o?"#ff7420":"#e9c98a",0,.58,.38,2.1)]))),s.add(u),n.fan=u}else if(i===6){s.add(r(he([R(vt(.17,.44,.2),"#3a5fb0",.12,.26,0),R(vt(.17,.44,.2),"#3a5fb0",-.12,.26,0),R(ft(.24,.28,.56,10),"#fff",0,.74,0),R(vt(.3,.03,.03),a,0,.9,.25),...Ir(1.22),R(Ot(.235,9,5),"#dfe3e8",0,1.3,-.07,0,0,0,1,.6,.9),R(Fi(.07,.015),"#111",.085,1.25,.21),R(Fi(.07,.015),"#111",-.085,1.25,.21),R(ft(.055,.055,.4,6),"#d39a66",-.3,.78,.08,.4,0,-.5)])));let u=new ke;u.position.set(.3,.98,0);let c=[R(ft(.055,.055,.4,6),"#d39a66",0,.18,0),R(ft(.05,.05,.42,7),o?l:"#ff7ab0",0,.52,.02),R(new Ki(.27,.04,7,18),o?l:"#ff7ab0",0,1,.02)];for(let f=-3;f<4;f++){let d=2*Math.sqrt(.07-(f*.07)**2);c.push(R(vt(.014,d,.014),"#8ff0ff",f*.07,1,.02),R(vt(d,.014,.014),"#8ff0ff",0,1+f*.07,.02))}u.add(r(he(c))),s.add(u),n.swing=u}else if(i===7){s.add(r(he([R(ft(.5,.56,.1,10),"#8a5a34",0,.06,0),R(Qe(.4,.9,10),o?"#e9b82a":"#2a7a72",0,.5,0),R(ft(.2,.26,.3,9),o?"#e9b82a":"#2a7a72",0,.86,0),R(vt(.12,.6,.03),a,0,.6,.27,-.3),...Ir(1.18,"#b87743"),R(Ot(.14,7,6),"#f4f1e6",0,1.02,.15,0,0,0,1,1.3,.6),R(ft(.2,.235,.13,12),"#14263a",0,1.36,0),R(ft(.05,.05,.5,6),"#b87743",.3,1.1,.06,.3,0,-.5),R(ft(.05,.05,.5,6),"#b87743",-.3,1.1,.06,.3,0,.5)])));let u=new ke;u.position.y=2.15,u.add(r(he([R(_i(.42),"#6f7d9a",0,0,0,0,0,0,1.2,.6,1),R(_i(.32),"#8796b5",.4,.05,.08,0,1,0,1.1,.6,1),R(_i(.32),"#5c6987",-.4,-.02,-.05,0,2,0,1.1,.6,1),R(_i(.26),"#9aa8c4",.05,.22,.05),...[0,1,2,3,4,5,6].map(c=>R(ft(.012,.012,.18,4),"#8fdcff",-.42+c*.14,-.36-c%3*.07,c%2*.16-.08))]),1)),u.scale.setScalar(1+t*.14),s.add(u),n.cloud=u}else if(i===8){s.add(r(he([R(vt(.9,.2,1.1),"#6b4226",0,.34,-.05),...[-1,1].flatMap(f=>[R(ft(.34,.34,.12,14),"#3a2415",f*.52,.34,.12,0,0,1.57),R(ft(.12,.12,.15,10),l,f*.52,.34,.12,0,0,1.57),R(vt(.12,.5,.5),"#8a5a34",f*.34,.62,.05)])])));let u=new ke;u.position.set(0,.86,.05),u.rotation.x=-.5,u.add(r(he([R(ft(.42,.5,1.25,16),o?"#ff7420":"#e9b82a",0,0,.3,1.57),R(ft(.5,.5,.14,16),"#b8860f",0,0,.9,1.57),R(Ot(.49,12,9),o?"#ff7420":"#e9b82a",0,0,-.34),R(ft(.44,.44,.1,16),a,0,0,.15,1.57),R(ft(.04,.04,.3,5),"#c98a4a",0,.5,-.4)])));let c=r(rc(),1);c.scale.setScalar(.88+t*.06),c.position.set(0,0,1.02),u.add(c),s.add(u),n.gun=u,n.ammo=c}else if(i===9){s.add(r(he([R(vt(1.3,.9,.7),"#f4e3c0",0,.45,-.28),R(vt(1.34,.24,.74),"#2f8f83",0,.12,-.28),R(vt(.5,.5,.03),"#5d3820",-.3,.5,.08),R(vt(.44,.34,.03),"#ffe9a8",.34,.56,.08),R(vt(1.44,.08,.86),"#8a4a32",0,.94,-.28),...[0,1,2,3,4,5,6].map(c=>R(vt(.2,.04,.46),c%2?"#fff":o?l:a,-.6+c*.2,.84,.26,.45)),R(ft(.2,.2,.03,14),"#f6f2ea",.36,.34,.56),R(ft(.03,.05,.34,6),"#39424e",.36,.17,.56),R(ft(.1,.08,.18,8),"#e8413c",.08,.09,.6),R(ft(.1,.08,.18,8),"#2b7de0",.66,.09,.58),R(ft(.05,.04,.08,8),"#fff",.36,.4,.56)])));let u=new ke;if(u.position.set(0,1.3,-.2),u.add(r(he([R(ft(.34,.24,.42,16),o?l:"#fffdf2",0,0,0),R(ft(.345,.335,.06,16),"#2f8f83",0,.1,0),R(ft(.3,.3,.02,16),"#4a2a16",0,.205,0),R(Fi(.13,.04),o?l:"#fffdf2",.38,0,0),R(ft(.44,.36,.05,18),"#fffdf2",0,-.24,0)]))),t){let c=r(he([0,1,2].slice(0,t+1).map(f=>R(ft(.15,.15,.05,12),l,-.5+f*.05,-.28+f*.055,.3))));u.add(c)}s.add(u),n.cup=u}else if(i===10){let u=o?l:t?"#8b8f98":"#f08a2c",c=o?"#d99a12":t?"#5f636d":"#c9641a";s.add(r(he([R(ft(.42,.35,.72,14),"#3f8f5a",0,.36,0),...[0,1,2,3,4,5,6,7].map(d=>R(vt(.05,.6,.05),"#2f7347",Math.cos(d*.785)*.4,.36,Math.sin(d*.785)*.4)),R(ft(.47,.47,.09,14),"#2f7347",0,.74,0),R(vt(.3,.2,.03),a,0,.42,.4),R(Ot(.22,7,5),"#1f2733",.52,.16,-.2,0,0,0,1,.85,1),R(Qe(.07,.16,5),"#1f2733",.52,.38,-.2)])));let f=new ke;f.position.y=.8,f.add(r(he([R(Ot(.27,10,8),u,0,.26,-.06,0,0,0,.9,1,1.25),R(Ot(.2,9,7),"#fff3dc",0,.24,.12,0,0,0,.8,.95,.8),R(Ot(.27,11,9),u,0,.64,.18,0,0,0,1.08,.94,.9),R(Qe(.1,.2,4),u,.17,.9,.16,0,.78,-.2),R(Qe(.1,.2,4),u,-.17,.9,.16,0,.78,.2),R(Qe(.055,.12,4),"#ffb3b3",.17,.89,.2,0,.78,-.2),R(Qe(.055,.12,4),"#ffb3b3",-.17,.89,.2,0,.78,.2),R(Ot(.06,7,6),"#d8ff5a",.11,.68,.39),R(Ot(.06,7,6),"#d8ff5a",-.11,.68,.39),R(vt(.022,.09,.03),"#111",.11,.68,.445),R(vt(.022,.09,.03),"#111",-.11,.68,.445),R(Ot(.1,7,6),"#fff3dc",0,.57,.37,0,0,0,1.2,.7,.7),R(Ot(.03,5,4),"#ff7a8a",0,.61,.45),...[.09,-.09].map(d=>R(Ot(.075,6,5),"#fff3dc",d*1.3,.06,.28)),...[0,1,2].map(d=>R(vt(.3-d*.05,.04,.05),c,0,.5-d*.01,-.1-d*.11,.2)),...[0,1,2].map(d=>R(vt(.03,.03,.14),c,(d-1)*.08,.895,.2,-.3)),...[0,1,2,3,4].map(d=>R(Ot(.07,6,5),d>3?"#fff3dc":u,Math.sin(d*.5)*.18,.16+d*.14,-.4-Math.sin(d*.8)*.12))]))),s.add(f),n.cat=f}else if(i===11){let u=o?l:t?"#ffb21f":"#e8322c",c="#fffdf2",f=o?"#e8322c":"#ffd23f";s.add(r(he([...[[.42,.3],[-.42,.3],[.42,-.45],[-.42,-.45]].map(([p,_])=>R(ft(.13,.16,.34,10),"#7a5a42",p,.17,_)),R(ft(.24,.24,.3,12),a,.66,.3,-.62),R(ft(.25,.25,.05,12),"#f6ead2",.66,.47,-.62)])));let d=new ke;d.position.y=.34,d.add(r(he([...[[.17,.24],[-.17,.24],[.17,-.5],[-.17,-.5]].flatMap(([p,_])=>[R(ft(.1,.1,.34,7),u,p,.18,_),R(ft(.14,.15,.1,8),c,p,.08,_),R(vt(.15,.07,.24),"#1f1f2b",p,.03,_+.04)]),R(Ot(.33,10,8),u,0,.54,-.3,0,0,0,1,.82,1.5),...[0,1,2,3].map(p=>R(Fi(.3,.045,3.14),p%2?c:f,0,.54,-.02-p*.18)),R(Ot(.1,7,5),c,0,.68,-.8),R(Ot(.43,12,9),u,0,.9,.3,0,0,0,1.05,.9,.85),R(vt(.6,.1,.34),f,0,.66,.56,.15),R(vt(.5,.13,.06),"#3a1414",0,.74,.66),...[-2,-1,0,1,2].map(p=>R(vt(.07,.08,.04),c,p*.1,.77,.7)),...[1,-1].flatMap(p=>[R(Ot(.14,9,7),c,p*.2,1.04,.6),R(Ot(.07,7,6),"#111",p*.2,1.05,.72),R(Fi(.15,.035),f,p*.2,1.04,.62),R(Ot(.11,7,5),c,p*.2,1.22,.55,0,0,0,1.3,.5,.8),R(Qe(.1,.22,6),f,p*.42,1.08,.22,0,0,-p*1.1)]),R(Ot(.09,7,6),"#36b37e",0,.9,.7),R(Qe(.1,.34,7),f,0,1.38,.3),R(Ot(.1,7,6),"#ff7ab0",0,1.3,.46),...[0,1,2,3,4,5,6,7,8].map(p=>R(Ot(.1,6,5),c,Math.cos(3.4+p*.36)*.45,.86+Math.sin(p*.39)*.34,.06))]))),s.add(d),n.lion=d}else if(i===12){let u=o?"#ffb21f":"#e0252a";s.add(r(he([R(vt(.17,.44,.2),"#39424e",.12,.26,0),R(vt(.17,.44,.2),"#39424e",-.12,.26,0),R(ft(.24,.29,.56,10),o?l:"#c5283d",0,.74,0),R(vt(.05,.5,.03),"#ffd23f",0,.76,.27),R(vt(.24,.1,.03),a,-.12,.92,.25),...Ir(1.22),R(Qe(.42,.24,12),"#e9c98a",0,1.46,0),R(vt(.24,.04,.05),"#f4f1e6",0,1.13,.21),R(ft(.055,.055,.4,6),"#d39a66",-.3,.8,.1,.7,0,-.5),R(ft(.012,.012,.3,4),"#8a5a34",-.4,.74,.34,1.1),R(Ot(.035,5,4),"#ff7420",-.4,.8,.47),R(ft(.035,.035,1.75,6),"#7aa04a",.62,.88,-.3),R(vt(.5,.03,.03),"#7aa04a",.44,1.72,-.3),...Array.from({length:12+t*4},(f,d)=>R(ft(.05,.05,.17,6),d%4===3?"#ffd23f":u,.24+(d%2?.06:-.06),1.62-d*(1.2/(12+t*4)),-.3,0,0,d%2?1:-1)),R(vt(.5,.34,.4),"#a06b3e",-.56,.17,-.24,0,.3),...[0,1,2].map(f=>R(ft(.09,.09,.06,9),u,-.66+f*.12,.37,-.24))])));let c=new ke;c.position.set(.28,.98,0),c.add(r(he([R(ft(.055,.055,.42,6),"#d39a66",0,.2,0),R(ft(.13,.13,.1,12),u,0,.46,.02,1.57),R(ft(.135,.135,.03,12),"#ffd23f",0,.46,.02,1.57)]))),s.add(c),n.swing=c}else if(i===13){s.add(r(he([R(vt(1.24,.5,.72),"#5cc3dd",0,.34,0),R(vt(1.3,.07,.8),"#fff",0,.62,0),R(vt(.9,.26,.03),a,0,.36,.375),R(Ot(.06,6,5),"#fff",-.22,.36,.4),R(Ot(.06,6,5),"#fff",.22,.36,.4),R(Ot(.06,6,5),"#fff",0,.36,.4),...[[.5,.24],[-.5,.24],[.5,-.24],[-.5,-.24]].map(([f,d])=>R(ft(.12,.12,.07,10),"#1b2028",f,.1,d,0,0,1.57)),...[["#e8413c",.48],["#36b37e",.34]].flatMap(([f,d])=>[R(ft(.06,.06,.24,8),f,d,.77,-.24),R(Qe(.05,.1,8),"#fff",d,.94,-.24)])])));let u=new ke;u.position.set(-.08,.68,.04);let c=[R(ft(.44,.24,.24,18),o?l:"#dff6ff",0,.14,0),R(ft(.16,.2,.06,12),o?l:"#dff6ff",0,.02,0),R(_i(.4,2),"#f4fcff",0,.42,0,0,0,0,1,1.05,1),R(_i(.24,1),"#ffffff",0,.78,0),R(Ot(.26,9,7),"#ff5f8a",.1,.6,.12,0,0,0,1,.9,.9),R(Ot(.24,9,7),"#57c95a",-.18,.52,.1,0,0,0,.9,.9,.9),R(Ot(.2,9,7),"#8a4a22",.02,.5,-.2),R(Ot(.1,8,6),"#d4122a",0,1.02,0),R(ft(.012,.012,.16,4),"#4a7a2a",.03,1.16,0,0,0,-.3)];for(let f=0;f<14;f++)c.push(R(Ot(.045,5,4),f%3?"#6b1f2a":"#ffd23f",Math.cos(f*2.4)*.37,.3+f%3*.05,Math.sin(f*2.4)*.37));u.add(r(he(c))),t&&u.scale.setScalar(1+t*.12),s.add(u),n.ice=u}else if(i===14){s.add(r(he([...[0,1,2,3,4,5,6].map(c=>R(Qe(.05,.3,4),"#4f9a45",Math.cos(c*.9)*.68,.13,Math.sin(c*.9)*.68)),R(vt(.5,.16,.03),a,0,.12,.72)])));let u=new ke;u.add(r(jh())),o&&u.add(r(he([R(ft(.15,.13,.1,10,1),l,0,1.14,.42),...[0,1,2,3,4].map(c=>R(Qe(.04,.12,4),l,Math.cos(c*1.257)*.13,1.24,.42+Math.sin(c*1.257)*.13))]))),s.add(u),n.tap=u}return n.scale.setScalar(.92),s.scale.setScalar(1+t*.07),n}function rc(){let i=[R(Ot(.4,10,8),"#8fa32e",0,0,0,0,0,0,1,1.12,1),R(ft(.05,.06,.22,5),"#6b4a22",0,.52,0)];for(let t=0;t<40;t++){let e=1-2*(t+.5)/40,n=Math.sqrt(1-e*e),s=t*2.4,r=new O(Math.cos(s)*n,e,Math.sin(s)*n),a=new mn().setFromUnitVectors(new O(0,1,0),r),o=new Un().setFromQuaternion(a);i.push(R(Qe(.075,.18,4),t%3?"#a9bd3a":"#74871f",r.x*.43,r.y*.48,r.z*.43,o.x,o.y,o.z))}return he(i)}function jh(){let i="#2a2a33",t="#f2efe6";return he([R(Ot(.33,11,9),t,0,.6,-.16,0,0,0,1,.95,1.25),R(Ot(.315,11,9),i,0,.6,.2,0,0,0,.98,.95,.9),R(Ot(.27,10,8),i,0,.58,-.46,0,0,0,.95,.9,.7),R(Ot(.23,10,8),i,0,.88,.44,0,0,0,.9,.9,1.1),R(ft(.07,.13,.3,8),i,0,.8,.7,1.9),R(Ot(.075,7,6),"#55505e",0,.73,.85),...[1,-1].flatMap(e=>[R(Ot(.08,7,5),i,e*.15,1.07,.34,0,0,0,.8,1.1,.5),R(Ot(.045,6,5),t,e*.15,1.12,.35,0,0,0,.9,.9,.5),R(Ot(.05,6,5),"#fff",e*.14,.94,.6),R(Ot(.028,5,4),"#111",e*.15,.95,.645)]),...[[.16,.24],[-.16,.24],[.16,-.42],[-.16,-.42]].flatMap(([e,n])=>[R(ft(.09,.08,.36,7),i,e,.2,n),R(ft(.095,.1,.07,7),"#8b8794",e,.05,n+.01)]),R(Qe(.04,.14,5),i,0,.66,-.68,-2)])}function Cd(){let i="#b0793f",t="#8a5a2c",e="#ffd23f",n=new ke,s=sc(128,128,a=>{a.fillStyle="#e8413c",a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.fillStyle="#fff",a.font='400 100px "Bowlby One",Impact,sans-serif',a.textAlign="center",a.fillText("?",64,101)}),r=[R(vt(1.3,1.05,1.1),i,0,.56,0),R(vt(1.4,.16,1.2),t,0,1.12,0),R(vt(1.4,.12,1.2),t,0,.06,0)];for(let a of[-.63,.63])for(let o of[-.53,.53])r.push(R(vt(.15,1.1,.15),t,a,.58,o));for(let a of[.34,.6,.86])r.push(R(vt(1.31,.025,1.11),"#8f602f",0,a,0));r.push(R(vt(.16,1.2,1.24),e,-.34,.6,0),R(vt(.16,1.2,1.24),e,.34,.6,0),R(vt(.26,.2,.08),e,0,1.02,.6)),n.add(new Be(he(r),Xn()));for(let a of[0,1]){let o=new Be(new Li(.3,24),new tn({map:s,transparent:!0}));a?(o.position.set(.67,.58,0),o.rotation.y=Math.PI/2):o.position.set(0,.56,.575),n.add(o)}return n}var Id=()=>[he(Kh()),R(_i(.24),"#c9823f"),rc(),R(Ot(.01,4,3),"#000"),R(Ot(.01,4,3),"#000"),he([R(Ot(.3,10,8),"#7a5230"),R(Ot(.05,5,4),"#3a2415",.08,.08,.27),R(Ot(.05,5,4),"#3a2415",-.08,.08,.27),R(Ot(.05,5,4),"#3a2415",0,-.05,.29)]),R(Ot(.01,4,3),"#000"),R(Ot(.01,4,3),"#000"),rc(),R(Ot(.01,4,3),"#000"),R(Ot(.01,4,3),"#000"),R(Ot(.01,4,3),"#000"),he([0,1,2,3,4,5,6,7].map(i=>R(ft(.05,.05,.2,6),i%4===3?"#ffd23f":"#e0252a",i%2?.07:-.07,0,-.32+i*.09,1.57,0,i%2?.7:-.7))),R(Ot(.01,4,3),"#000")],Q2=[{bg:"#8fd0ea",hs:"#eaf6ff",hg:"#8f8f7a",hi:1.9,sc:"#fff0d0",si:2.5,d:[-26,26,14]},{bg:"#101a40",hs:"#b9c8ff",hg:"#4a5678",hi:2.2,sc:"#d4e0ff",si:2.1,d:[16,34,14],night:1},{bg:"#f2a272",hs:"#ffe6d8",hg:"#8a7c78",hi:1.8,sc:"#ffd0a0",si:2.6,d:[24,28,16],night:0}],tx=["#f6ead2","#f3dcc0","#e9eef0","#fbe3a8","#dfe9dc","#f4cfc0"],ex=["#b5533a","#a3482f","#8a5a44","#6f6a72","#c0683f"],nx=["#f6dcb4","#cfe2e6","#f3cdc4","#dfe6c8","#f1e6d4","#dcd6ea"],ix=["#e8413c","#2b7de0","#ffd23f","#36b37e","#ff7ab0","#ff7420","#12b5a6"];function wd(i,t,e){return sc(128,128,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=s/e,h=r/t,u=i&&(a*7+o*5+a*o)%3;n.fillStyle=u?"#ffe08a":i?"#4a5578":"#7fb4c8",n.fillRect(o*l+l*.22,a*h+h*.24,l*.56,h*.5)}})}function Pd(i,t){let e=Q2[i.map],n=Ar[i.map],s=new ke,r=Zh(i.map*17+5),a=i.P,o=[],l=(...V)=>o.push(R(...V)),h=new Je,u=new me,c=V=>V[Math.floor(r()*V.length)],f=new _a().load("/zmap"+i.map+".jpg");f.colorSpace=hn,f.anisotropy=8;let d=new Be(new Bn(Ke*2,je*2).rotateX(-Math.PI/2),new Rn({map:f}));d.receiveShadow=!0,s.add(d),l(vt(Ke*2+.5,1.1,je*2+.5),"#7a5a42",0,-.58,0),l(vt(Ke*2+.9,.34,je*2+.9),"#4b3a2a",0,-1.2,0);let p=[],_=[],g=(V,ht,at,xt)=>{for(let _t of a.seg){let U=-_t.dy*at,ce=_t.dx*at,se=[_t.x-_t.dx*0,_t.y-_t.dy*0],jt=[_t.x+_t.dx*(_t.l+0),_t.y+_t.dy*(_t.l+0)],dt=(zt,$t)=>p.push(_e(zt[0]+U*$t),ht,ve(zt[1]+ce*$t));dt(se,1),dt(jt,1),dt(se,-1),dt(se,-1),dt(jt,1),dt(jt,-1),u.set(xt);for(let zt=0;zt<6;zt++)u.toArray(_,_.length);for(let zt=0;zt<10;zt++){let $t=zt/10*6.283,ee=(zt+1)/10*6.283;p.push(_e(jt[0]),ht,ve(jt[1]),_e(jt[0]+Math.cos(ee)*at),ht,ve(jt[1]+Math.sin(ee)*at),_e(jt[0]+Math.cos($t)*at),ht,ve(jt[1]+Math.sin($t)*at));for(let C=0;C<3;C++)u.toArray(_,_.length)}}};g(0,.02,.34,"#e9c46a"),g(0,.03,.3,e.night?"#5d6480":"#6d7280");let m=new qe;m.setAttribute("position",new Ee(p,3)),m.setAttribute("color",new Ee(_,3)),m.setAttribute("normal",new Ee(p.map((V,ht)=>ht%3===1?1:0),3));let v=new Be(m,Xn({side:Sn}));v.receiveShadow=!0,s.add(v);let A=new en(new ga(new Zi([[-.16,-.14],[0,.02],[.16,-.14],[.16,-.02],[0,.16],[-.16,-.02]].map(V=>new gt(...V)))).rotateX(-Math.PI/2),new tn({color:"#ffe9b0",side:Sn,transparent:!0,opacity:.8}),Math.floor(a.L/1.1));s.add(A);let E=[],P=[],S=(V,ht)=>Math.round(V)+","+Math.round(ht),x=new Map,T=[],F=[],L=[],H=[],W=(V,ht,at,xt,_t,Et,U,ce,se)=>{V.push({x:ht,y:at,w:xt,h:_t,d:Et,rot:U,c:ce,...se})};for(let[V,ht,at,xt,_t,Et,U]of n.b){let ce=-_t*Math.PI/180;if(U===1){let se=Math.max(1,Math.round(at/.13)),jt=at/se;for(let dt=0;dt<se;dt++){let zt=(dt+.5)*jt-at/2,$t=Math.cos(-ce),ee=Math.sin(-ce);W(L,V+$t*zt,ht+ee*zt,jt*2*.98,Et*(.94+r()*.12)*1.05,xt*2*.94,ce,c(nx)),W(H,V+$t*zt,ht+ee*zt,jt*2*.96,.15,xt*2+.06,ce,c(ix),{yy:.34})}}else if(Et>1){if(Math.abs(V-7.5)+Math.max(at,xt)/2>8.7||Math.abs(ht-5.5)+Math.max(at,xt)/2>6.7)continue;W(L,V,ht,at*2,Et,xt*2,ce,"#f3e6cf",{tall:1})}else{let se=c(tx);W(T,V,ht,at*2*.94,Et*.68,xt*2*.9,ce,se);let jt=at<xt;W(F,V,ht,(jt?at:xt)*2*(at/xt>.6&&at/xt<1.6?1:1.02),Et*.52,(jt?xt:at)*2*.97,ce+(jt?0:Math.PI/2),c(ex),{yy:Et*.68})}}let z=V=>{let ht=vt(1,1,1).translate(0,.5,0);return new en(ht,new Rn({map:V}),1)},G=(V,ht,at,xt=!0)=>{let _t=new en(ht,at,Math.max(1,V.length));return _t.count=V.length,V.forEach((Et,U)=>{h.position.set(_e(Et.x),Et.yy||0,ve(Et.y)),h.rotation.set(0,Et.rot,0),h.scale.set(Et.w,Et.h,Et.d),h.updateMatrix(),_t.setMatrixAt(U,h.matrix),_t.setColorAt(U,u.set(Et.c));let ce=S(Et.x,Et.y);x.has(ce)||x.set(ce,[]),x.get(ce).push([_t,U,h.matrix.clone()])}),_t.castShadow=xt,_t.receiveShadow=!0,s.add(_t),_t},k=()=>{let V=vt(1,1,1).translate(0,.5,0),ht=V.attributes.uv;for(let at=8;at<16;at++)ht.setXY(at,.02,.02);return V},nt=(()=>{let V=new qe,ht=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,0],[.5,1,0]],at=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]];return V.setAttribute("position",new Ee(at.flat().flatMap(xt=>ht[xt]),3)),V.computeVertexNormals(),V})(),Y=(V,ht)=>new Rn({map:wd(e.night,V,ht),...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}});G(T,k(),Y(2,2)),G(F,nt,new Rn({})),G(L.filter(V=>!V.tall),k(),Y(3,2)),G(H,k(),new Rn({...e.night&&{emissive:"#555",emissiveIntensity:.6}}),!1);let ot=wd(e.night,4,4);ot.wrapS=ot.wrapT=xs;let j=new Rn({map:ot,color:"#f6ead8",...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}}),ct=new Rn({color:"#b7a894"}),bt=V=>{let ht=new Fn(V.w,V.h,V.d).translate(0,V.h/2,0),at=ht.attributes.uv;for(let _t=0;_t<24;_t++){let Et=Math.floor(_t/4),U=Et<2?V.d:V.w;Et===2||Et===3||at.setXY(_t,at.getX(_t)*Math.max(1,Math.round(U/1.1)),at.getY(_t)*Math.max(.5,V.h/.95))}let xt=new Be(ht,[j,j,ct,ct,j,j]);xt.position.set(_e(V.x),0,ve(V.y)),xt.rotation.y=V.rot,xt.castShadow=xt.receiveShadow=!0,s.add(xt)};L.filter(V=>V.tall).forEach(bt);for(let V of n.p){let ht=new Zi;for(let _t=2;_t<V.length;_t+=2)ht[_t===2?"moveTo":"lineTo"](_e(V[_t]),-ve(V[_t+1]));let at=new pa(ht,{depth:V[0],bevelEnabled:!1}).rotateX(-Math.PI/2);{let _t=at.attributes.uv,Et=at.attributes.position,U=at.attributes.normal;for(let ce=0;ce<_t.count;ce++)Math.abs(U.getY(ce))<.5&&_t.setXY(ce,(Math.abs(U.getX(ce))>Math.abs(U.getZ(ce))?Et.getZ(ce):Et.getX(ce))/1.1,Et.getY(ce)/.95)}let xt=new Be(at,[ct,j]);xt.castShadow=xt.receiveShadow=!0,s.add(xt)}let Bt=[];for(let V=0;V<n.t.length;V+=4)Bt.push({x:n.t[V],y:n.t[V+1],w:.45+r()*.35,rot:r()*6.3,c:c(["#ffffff","#e6ffd8","#fff6cc"])});Bt.forEach(V=>{V.h=V.d=V.w}),G(Bt,he([R(ft(.07,.11,.5,5),"#6b4a30",0,.25,0),R(_i(.52),"#3f9a3f",0,.86,0,0,0,0,1,.85,1),R(_i(.34),"#57b348",.3,.72,.14),R(_i(.32),"#348a3c",-.28,.74,-.12)]),Fa());let re=[],tt=[];for(let V=1.5,ht=0;V<a.L-1;V+=1.7,ht++){let at=a.seg.find(Et=>V<=Et.s+Et.l)||a.seg[0],xt=V-at.s,_t=ht%2?1:-1;re.push([at.x+at.dx*xt-at.dy*_t*.42,at.y+at.dy*xt+at.dx*_t*.42]),ht%3===1&&tt.push({x:at.x+at.dx*xt+at.dy*_t*.4,y:at.y+at.dy*xt-at.dx*_t*.4,w:1,h:1,d:1,rot:Math.atan2(at.dx,at.dy),c:c(["#e8413c","#2b7de0","#ffffff","#ffd23f","#c6d0d8"])})}G(tt,he([R(vt(.2,.1,.42),"#fff",0,.1,0),R(vt(.17,.09,.2),"#fff",0,.19,-.02),R(vt(.174,.05,.16),"#33475c",0,.2,-.02),...[[.09,.13],[-.09,.13],[.09,-.13],[-.09,-.13]].map(([V,ht])=>R(ft(.045,.045,.04,7),"#111",V,.05,ht,0,0,1.57))]),Xn());for(let[V,ht]of re)l(ft(.03,.04,1.05,5),"#dfe5e8",_e(V),.52,ve(ht)),l(Ot(.075,6,5),e.night?"#fff0b0":"#fff",_e(V),1.08,ve(ht));if(e.night){let V=new en(new Bn(2.6,2.6).rotateX(-Math.PI/2),new tn({color:"#ffb95e",map:sc(64,64,ht=>{let at=ht.createRadialGradient(32,32,0,32,32,32);at.addColorStop(0,"#fff"),at.addColorStop(1,"#000"),ht.fillStyle=at,ht.fillRect(0,0,64,64)}),transparent:!0,opacity:.5,depthWrite:!1,blending:br}),re.length);re.forEach(([ht,at],xt)=>{h.position.set(_e(ht),.045,ve(at)),h.rotation.set(0,0,0),h.scale.set(1,1,1),h.updateMatrix(),V.setMatrixAt(xt,h.matrix)}),s.add(V)}let Lt=a.seg[0],Vt=Math.max(-Ke-.2,Math.min(Ke+.2,_e(Lt.x))),Kt=Math.max(-je-.2,Math.min(je+.2,ve(Lt.y))),It=new Be(new Ki(.95,.16,8,24),new tn({color:"#7dff6a"}));It.position.set(Vt,.9,Kt),It.rotation.y=Math.atan2(Lt.dx,Lt.dy);let te=new Be(new Li(.9,24),new tn({color:"#1f5a2a",side:Sn,transparent:!0,opacity:.85}));It.add(te),s.add(It);let Qt=((V,ht,at)=>{let xt=sc(512,128,(Et,U,ce)=>{Et.font='400 54px "Bowlby One","Noto Sans SC",Impact,sans-serif';let se=Math.min(490,Et.measureText(V).width+56);Et.fillStyle=ht,Et.beginPath(),Et.roundRect(U/2-se/2,10,se,94,24),Et.fill(),Et.beginPath(),Et.moveTo(U/2-16,102),Et.lineTo(U/2+16,102),Et.lineTo(U/2,126),Et.fill(),Et.fillStyle=at,Et.textAlign="center",Et.fillText(V,U/2,77,450)}),_t=new cr(new _s({map:xt,depthTest:!1}));return _t.scale.set(5.6,1.4,1),_t.renderOrder=9,_t})(t,"#ffd23f","#14263a"),ge=i.map===1?4.3:2.6;Qt.position.set(_e(a.end[0]),ge,ve(a.end[1])),s.add(Qt);let fe=a.seg[a.seg.length-1],lt=new Be(new ma(.55,.75,28).rotateX(-Math.PI/2),new tn({color:"#ffd23f",transparent:!0,opacity:.9}));lt.position.set(_e(fe.x+fe.dx*fe.l),.06,ve(fe.y+fe.dy*fe.l)),s.add(lt);let Rt=new Be(he(o),Xn());return Rt.receiveShadow=!0,s.add(Rt),{G:s,K:e,tick:V=>{It.scale.setScalar(1+Math.sin(V*4)*.06),te.rotation.z=V,lt.scale.setScalar(1+Math.sin(V*3)*.14),Qt.position.y=ge+Math.sin(V*2)*.12;for(let ht=0;ht<A.count;ht++){let at=(ht/A.count*a.L+V*.55)%a.L,xt=a.seg.find(Et=>at<=Et.s+Et.l)||a.seg[0],_t=at-xt.s;h.position.set(_e(xt.x+xt.dx*_t),.05,ve(xt.y+xt.dy*_t)),h.rotation.set(0,Math.atan2(-xt.dx,-xt.dy),0),h.scale.setScalar(.9),h.updateMatrix(),A.setMatrixAt(ht,h.matrix)}A.instanceMatrix.needsUpdate=!0},cover:(V,ht,at)=>{for(let[xt,_t,Et]of x.get(V+","+ht)||[])at?(h.scale.setScalar(0),h.position.set(0,-9,0),h.updateMatrix(),xt.setMatrixAt(_t,h.matrix)):xt.setMatrixAt(_t,Et),xt.instanceMatrix.needsUpdate=!0},sign:Qt,dispose(){s.traverse(V=>{V.geometry&&V.geometry.dispose();for(let ht of[].concat(V.material||[]))ht.map&&ht.map.dispose(),ht.dispose()})}}}var In=i=>document.getElementById(i),sx={en:{on:"# online",rd:"# playing",ch:"Chat",say:"Say something...",send:"Send",hide:"Hide this person",hid:"Messages from # are hidden.",none:"No messages yet. Say hi!",slow:"Slow down a little, please.",bad:"Not sent. No links, phone numbers or bad words, please.",off:"Connecting..."},zh:{on:"# \u4EBA\u5728\u7EBF",rd:"# \u4EBA\u5728\u73A9",ch:"\u804A\u5929",say:"\u8BF4\u70B9\u4EC0\u4E48\u2026\u2026",send:"\u53D1\u9001",hide:"\u9690\u85CF\u8FD9\u4E2A\u4EBA",hid:"\u5DF2\u9690\u85CF # \u7684\u8BAF\u606F\u3002",none:"\u8FD8\u6CA1\u6709\u8BAF\u606F\uFF0C\u6253\u4E2A\u62DB\u547C\u5427\uFF01",slow:"\u6162\u4E00\u70B9\uFF0C\u4F11\u606F\u4E00\u4E0B\u518D\u53D1\u3002",bad:"\u6CA1\u6709\u53D1\u51FA\uFF1A\u8BF7\u4E0D\u8981\u53D1\u94FE\u63A5\u3001\u7535\u8BDD\u53F7\u7801\u6216\u7C97\u8BDD\u3002",off:"\u8FDE\u7EBF\u4E2D\u2026\u2026"},ms:{on:"# dalam talian",rd:"# sedang bermain",ch:"Sembang",say:"Tulis sesuatu...",send:"Hantar",hide:"Sembunyikan orang ini",hid:"Mesej daripada # disembunyikan.",none:"Belum ada mesej. Katakan hai!",slow:"Perlahan sikit ya.",bad:"Tak dihantar. Jangan hantar pautan, nombor telefon atau kata kesat.",off:"Menyambung..."}},rx=`.onl{font-weight:800;color:#1c7a44;font-size:15px}.onl::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:#2fbf71;margin-right:7px}.onl.no{color:#6b5a44}.onl.no::before{background:#c9a15a}
#chat{position:fixed;right:16px;bottom:16px;width:330px;height:min(430px,calc(100% - 32px));background:#fff8ea;border-radius:18px;box-shadow:0 8px 0 #0003;display:flex;flex-direction:column;overflow:hidden;z-index:3}
#ct{box-shadow:none;border-radius:0;background:#14263a;color:#fff;display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:8px 14px;min-height:50px;flex:none}#ct:active{transform:none}#ct>span:first-child{flex:1}#ct .onl{color:#8df0b4;font-size:13px;display:block}#ct .onl.no{color:#ffd98a}#cu{background:#e8413c;border-radius:12px;padding:2px 9px;font-size:13px}#ct svg{width:16px;flex:none}#chat.open #ct svg{transform:rotate(180deg)}
#cl{flex:1;overflow-y:auto;padding:10px 14px;touch-action:pan-y;user-select:text;-webkit-user-select:text;font-size:15px}#cl div{margin-bottom:7px;overflow-wrap:anywhere;position:relative;padding-right:26px}#cl button{position:absolute;right:-6px;top:-6px;min-height:34px;width:34px;padding:0;background:none;box-shadow:none;color:#8a7c66;font-size:17px}
#cn{font-size:13px;font-weight:800;color:#b3202c;padding:0 14px}#cf{display:flex;gap:6px;padding:8px 10px 10px;flex:none}#cf input{font-size:16px;min-height:44px;padding:6px 11px;border-width:2px}#cf button{white-space:nowrap;flex:none;min-height:44px;padding:6px 14px;background:#ffd23f;box-shadow:none}
#chat:not(.open){height:auto}#chat:not(.open)>:not(#ct){display:none}
@media(max-width:1180px),(max-height:480px){#chat{left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom));width:auto}#chat.open{height:38%}.co #start{max-height:calc(62% - 30px - env(safe-area-inset-top));margin-top:calc(env(safe-area-inset-top)/2);top:calc(31% - 3px);padding:12px 16px}.co #start h1{font-size:24px;line-height:1.5;margin:0}.co #start form .row{position:sticky;bottom:-12px;background:#fff8ea;margin-top:8px;padding:6px 0 12px;z-index:1}.co #start .go{font-size:17px;padding:10px 16px}.co #start form .lb{margin:8px 0 4px}.co #start .trk button{min-height:38px;padding:4px 10px;font-size:14px}.co #start .onl{margin:2px 0}.co #start nav{float:right;margin:0}.co #start nav button{min-height:36px;padding:4px 8px;font-size:13px}.co #start form label{margin-top:8px}.co #start .sub{display:none}#start{max-height:calc(100% - 84px);top:calc(50% - 32px)}#chat.w{top:126px;bottom:auto;height:calc(100% - 510px);min-height:200px}}
@media(max-height:480px){#chat.w{left:auto;right:12px;top:12px;height:calc(100% - 24px);width:44%;min-height:0}#wait{left:12px;transform:none;width:50%}#chat.open:not(.w){height:calc(100% - 20px);left:61%;right:8px}.co #start{columns:auto;padding:10px 16px;width:calc(61% - 20px);left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 16px)}}
@media(min-width:1181px) and (min-height:481px){#start{left:calc(50% - 190px)}}`;function Ld({lang:i,tell:t,name:e,ping:n}){let s=document.createElement("style");s.textContent=rx,document.head.append(s);let r=document.createElement("section");r.id="chat",r.hidden=!0,r.setAttribute("aria-label","Chat"),r.innerHTML='<button id="ct"><span><span id="ctt"></span><span class="onl no"></span></span><span id="cu" hidden></span><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 9l7-7 7 7" fill="none" stroke="#fff" stroke-width="3"/></svg></button><div id="cl" role="log"></div><div id="cn" role="status"></div><form id="cf"><input id="ci" maxlength="80" autocomplete="off" aria-label="Message"><button id="cs"></button></form>',document.body.append(r);let a=[],o=0,l=!0,h=0,u=null,c=0,f=new Set,d=()=>sx[i()],p=v=>{In("cn").textContent=v,clearTimeout(c),c=setTimeout(()=>In("cn").textContent="",4e3)};function _(){let v=d(),A=u?v.on.replace("#",u[0]):v.off;document.querySelectorAll(".onl").forEach(E=>{E.textContent=A+(u&&u[1]?", "+v.rd.replace("#",u[1]):""),E.classList.toggle("no",!u)}),In("cu").textContent=o||"",In("cu").hidden=!o||l,r.classList.toggle("open",l),document.documentElement.classList.toggle("co",l&&!r.hidden),In("ct").setAttribute("aria-expanded",l),In("ctt").textContent=v.ch,In("ci").placeholder=v.say,In("cs").textContent=v.send}function g(){let v=In("cl"),A=d();v.textContent="";let E=a.filter(P=>!f.has(P.i));if(!E.length){let P=document.createElement("p");P.textContent=A.none,v.append(P)}for(let P of E){let S=document.createElement("div"),x=document.createElement("b"),T=document.createElement("span");if(x.textContent=P.n,x.style.color=P.i===h?"#c02a26":["#1d5fb0","#1c7a50","#a8560a","#7a35c0","#b03078","#0c7486"][P.i%6],T.textContent=" "+P.m,S.append(x,T),P.i!==h){let F=document.createElement("button");F.textContent="\xD7",F.title=A.hide,F.setAttribute("aria-label",A.hide+": "+P.n),F.onclick=()=>{f.add(P.i),p(A.hid.replace("#",P.n)),g()},S.append(F)}v.append(S)}v.scrollTop=v.scrollHeight}let m=window.visualViewport;return m&&m.addEventListener("resize",()=>{let v=Math.max(0,innerHeight-m.height-m.offsetTop);r.style.bottom=v>120&&!r.classList.contains("w")?v+6+"px":""}),In("ct").onclick=()=>{l=!l,o=0,_(),g()},In("cf").onsubmit=v=>{v.preventDefault();let A=In("ci").value.trim();if(A){if(!u)return p(d().off);t({t:"c",n:e(),m:A}),In("ci").value=""}},{got(v){if(v.t==="hi")h=v.id,g();else if(v.t==="on")u=[v.n,v.r],_();else if(v.t==="h")a=v.l,g();else if(v.t==="c"&&v.m!==void 0)a.push(v),a.length>60&&a.shift(),g(),r.hidden||(v.i!==h&&n(),l||(o++,_()));else if(v.t==="no")p(v.w==="slow"?d().slow:d().bad);else return!1;return!0},lost(){u=null,_()},show(v,A){r.hidden=!v,r.classList.toggle("w",!!A),A&&!l&&(l=!0,o=0),v?(_(),g()):(In("ci").blur(),document.documentElement.classList.remove("co"))},get id(){return h},refresh(){_(),g()}}}var At=i=>document.getElementById(i),Oi=matchMedia("(prefers-reduced-motion:reduce)").matches,Qh=matchMedia("(pointer:coarse)").matches,Ud={en:{dl:"Choose a level",dn:["Easy","Medium","Hard"],dw:"win RM #",spd:"Speed",vts:"@ voted for #. Most votes wins.",sh:"Shop",lk:"#: buy it in the shop for @",sh1:"Win a game: Easy RM 500, Medium RM 750, Hard RM 1,000. If you lose, you still get RM 20 for every wave you cleared. Helpers you buy are yours for every game.",buy:"Buy",own:"Yours",need:"# more",got:"You earned RM #",back:"Back",bought:"# has joined your team!",dev:"Your money and helpers are saved on this phone or computer only.",ig:"In the game it costs RM # to place.",sub:"Zombies are walking down the real streets of Johor Bahru. Stop them with slippers and durians.",nm:"Your nickname",ph:"e.g. Uncle Parking",co:"Defend with everyone",solo:"Play alone",mp:"Choose a neighbourhood",how:"1. Tap a helper at the bottom. 2. Tap a house or grass beside the road. 3. Tap zombies to throw coconuts at them.",info:"Up to 4 people defend together, each with their own money. Other players see your nickname, what you build and what you type in the chat. Please don\u2019t share your real name or phone number. Streets and buildings follow the real map, but the heights are made up.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Save the market!","Save the apartments!","Save the water park!"],life:"lives",wave:"Wave",next:"Start now",son:"Sound on",soff:"Sound off",quit:"Leave",up:"Upgrade",sell:"Sell",max:"Top level",tw:["Mak Cik Slippers","Teh Tarik Hose","Durian Catapult","Roti Canai Spinner","Old Paper Lorry","Satay Grill","Mosquito Racket Uncle","Rain Uncle","Musang King Cannon","Kopitiam","Street Cat","Lion Dance","Firecracker Uncle","Ais Kacang Stall","Tapir Stampede"],td:["Throws slippers fast. Never misses.","Sticky tea slows zombies down.","Slow, but hits a whole crowd.","Whacks everyone nearby and pushes them back.","Its loudspeaker makes nearby helpers faster and confuses zombies.","Burns everyone close by, non-stop.","Electric zap jumps from zombie to zombie.","Calls lightning on the strongest zombie. Great against the Landlord.","Giant durian. Giant boom.","Doesn\u2019t fight. Earns you money during every wave. Most you can have: 3.","Jumps on the fastest zombie and pins it down.","Scares everyone nearby back down the road.","Firecrackers keep popping on the road for a few seconds.","Freezes everyone nearby. The Landlord only slows down.","Charges down the road and knocks into every zombie in the way. Put it right beside the road."],mx:"You can only have # of these",t0:"Tap a helper below, then tap beside the road",t1:"Tap a house or grass to put it there",other:"This belongs to ",poor:"Not enough money",bad:"Not there, please",w:["They\u2019re coming!","More of them!","Food riders! Fast ones!","Gym bros! Tough ones!","THE LANDLORD WANTS RENT!"],lose:["They ate the char kuey teow!","My parking spot!","Not the wifi!"],clr:"Wave cleared!",join:"# came to help",left:"# left",win:"The neighbourhood is safe!",win2:"Everyone go and makan. You earned it.",over:"The zombies got in",over2:"Now they\u2019re queueing for bubble tea.",st:"Waves: @. Zombies sent home: #.",best:"Your best: wave #",again:"Play again",menu:"Menu",share:"Share",copied:"Copied",msg:"I defended # until wave @ with slippers and durians \u{1F602} Can you save it?",lost:"Connection lost. You can still play alone.",nogl:"This browser cannot show 3D. Please try Chrome or Safari.",look:"Look closer",cam:["Zoom in","Zoom out","Turn the map","Change the angle","Show the whole map","Full screen"],fs1:"How to use the whole screen",fs2:"Safari cannot hide its bars for a website. Tap the Share button, choose \u201CAdd to Home Screen\u201D, then open the game from that icon. Your shop money may start again from RM 0 there.",fs3:"This browser cannot hide its bars. The map now fills the page.",g1:"Pinch to zoom. Twist to turn. Slide two fingers up or down to tilt.",g2:"Scroll to zoom. Right-drag to turn and tilt. Drag to move.",catch:"Joining a game in progress...",here:"# here",empty:"empty"},zh:{dl:"\u9009\u62E9\u96BE\u5EA6",dn:["\u7B80\u5355","\u4E2D\u7B49","\u56F0\u96BE"],dw:"\u8D62 RM #",spd:"\u901F\u5EA6",vts:"@ \u4EBA\u9009 #\uFF0C\u7968\u591A\u7684\u8D62\u3002",sh:"\u5546\u5E97",lk:"#\uFF1A\u5728\u5546\u5E97\u7528 @ \u5C31\u80FD\u4E70",sh1:"\u8D62\u4E00\u573A\uFF1A\u7B80\u5355 RM 500\uFF0C\u4E2D\u7B49 RM 750\uFF0C\u56F0\u96BE RM 1,000\u3002\u8F93\u4E86\uFF0C\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u4E5F\u6709 RM 20\u3002\u4E70\u4E86\u7684\u5E2E\u624B\uFF0C\u4EE5\u540E\u6BCF\u573A\u90FD\u80FD\u7528\u3002",buy:"\u4E70",own:"\u5DF2\u62E5\u6709",need:"\u8FD8\u5DEE #",got:"\u4F60\u8D5A\u4E86 RM #",back:"\u8FD4\u56DE",bought:"# \u52A0\u5165\u4F60\u7684\u961F\u4F0D\u4E86\uFF01",dev:"\u94B1\u548C\u5E2E\u624B\u53EA\u5B58\u5728\u8FD9\u53F0\u624B\u673A\u6216\u7535\u8111\u91CC\u3002",ig:"\u6E38\u620F\u91CC\u653E\u4E00\u4E2A\u8981 RM #\u3002",sub:"\u50F5\u5C38\u6CBF\u7740\u65B0\u5C71\u771F\u5B9E\u7684\u9A6C\u8DEF\u8D70\u6765\u4E86\uFF0C\u7528\u62D6\u978B\u548C\u69B4\u83B2\u6321\u4F4F\u4ED6\u4EEC\u3002",nm:"\u4F60\u7684\u82B1\u540D",ph:"\u4F8B\u5982\uFF1A\u505C\u8F66\u963F\u4F2F",co:"\u8DDF\u5927\u5BB6\u4E00\u8D77\u5B88",solo:"\u81EA\u5DF1\u73A9",mp:"\u9009\u62E9\u5730\u533A",how:"1. \u70B9\u4E0B\u9762\u7684\u5E2E\u624B\u30022. \u70B9\u9A6C\u8DEF\u65C1\u8FB9\u7684\u623F\u5B50\u6216\u8349\u5730\u30023. \u70B9\u50F5\u5C38\u53EF\u4EE5\u4E22\u6930\u5B50\u3002",info:"\u6700\u591A 4 \u4E2A\u4EBA\u4E00\u8D77\u5B88\uFF0C\u6BCF\u4E2A\u4EBA\u6709\u81EA\u5DF1\u7684\u94B1\u3002\u522B\u4EBA\u4F1A\u770B\u5230\u4F60\u7684\u82B1\u540D\u3001\u4F60\u653E\u7684\u5E2E\u624B\u548C\u4F60\u6253\u7684\u5B57\uFF0C\u8BF7\u4E0D\u8981\u5199\u771F\u540D\u6216\u7535\u8BDD\u53F7\u7801\u3002\u9A6C\u8DEF\u548C\u5EFA\u7B51\u7167\u771F\u5B9E\u5730\u56FE\u505A\uFF0C\u697C\u7684\u9AD8\u5EA6\u662F\u4F30\u8BA1\u7684\u3002",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["\u5B88\u4F4F\u5DF4\u5239\uFF01","\u5B88\u4F4F\u516C\u5BD3\uFF01","\u5B88\u4F4F\u6C34\u4E0A\u4E50\u56ED\uFF01"],life:"\u6761\u547D",wave:"\u7B2C",next:"\u73B0\u5728\u5F00\u59CB",son:"\u58F0\u97F3 \u5F00",soff:"\u58F0\u97F3 \u5173",quit:"\u79BB\u5F00",up:"\u5347\u7EA7",sell:"\u5356\u6389",max:"\u6700\u9AD8\u7EA7",tw:["\u62D6\u978B Mak Cik","\u62C9\u8336\u6C34\u67AA","\u69B4\u83B2\u6295\u77F3\u673A","\u7529\u5370\u5EA6\u714E\u997C","\u6536\u65E7\u62A5\u7EB8\u7F57\u91CC","\u6C99\u7239\u70AD\u7089","\u7535\u868A\u62CD\u963F\u4F2F","\u6C42\u96E8\u963F\u4F2F","\u732B\u5C71\u738B\u5927\u70AE","\u5496\u5561\u5E97","\u8857\u5934\u91CE\u732B","\u821E\u72EE","\u97AD\u70AE\u963F\u4F2F","\u7EA2\u8C46\u51B0\u6863","\u9A6C\u6765\u8C98\u51B2\u51B2\u51B2"],td:["\u4E22\u62D6\u978B\u5F88\u5FEB\uFF0C\u4ECE\u6765\u4E0D\u4F1A\u4E22\u4E0D\u4E2D\u3002","\u9ECF\u9ECF\u7684\u62C9\u8336\uFF0C\u8BA9\u50F5\u5C38\u8D70\u6162\u3002","\u6BD4\u8F83\u6162\uFF0C\u4F46\u4E00\u6B21\u6253\u4E00\u5927\u7FA4\u3002","\u6253\u5230\u65C1\u8FB9\u5168\u90E8\u50F5\u5C38\uFF0C\u8FD8\u4F1A\u63A8\u56DE\u53BB\u3002","\u5587\u53ED\u4E00\u54CD\uFF0C\u65C1\u8FB9\u7684\u5E2E\u624B\u66F4\u5FEB\uFF0C\u50F5\u5C38\u4F1A\u5446\u4F4F\u3002","\u4E0D\u505C\u70E7\u65C1\u8FB9\u7684\u5168\u90E8\u50F5\u5C38\u3002","\u7535\u4F1A\u4ECE\u4E00\u53EA\u8DF3\u5230\u53E6\u4E00\u53EA\u3002","\u53EB\u95EA\u7535\u5288\u6700\u5F3A\u7684\u50F5\u5C38\uFF0C\u4E13\u6253\u623F\u4E1C\u3002","\u8D85\u5927\u69B4\u83B2\uFF0C\u8D85\u5927\u7206\u70B8\u3002","\u4E0D\u6253\u67B6\uFF0C\u6BCF\u4E00\u6CE2\u90FD\u5E2E\u4F60\u8D5A\u94B1\u3002\u6700\u591A 3 \u95F4\u3002","\u6251\u5411\u8DD1\u6700\u5FEB\u7684\u50F5\u5C38\uFF0C\u6309\u4F4F\u4E0D\u653E\u3002","\u628A\u65C1\u8FB9\u7684\u50F5\u5C38\u5168\u90E8\u5413\u5230\u5F80\u56DE\u8DD1\u3002","\u97AD\u70AE\u5728\u9A6C\u8DEF\u4E0A\u8FDE\u73AF\u70B8\u51E0\u79D2\u3002","\u628A\u65C1\u8FB9\u7684\u50F5\u5C38\u5168\u90E8\u51BB\u4F4F\u3002\u623F\u4E1C\u53EA\u4F1A\u53D8\u6162\u3002","\u6CBF\u7740\u9A6C\u8DEF\u5F80\u524D\u51B2\uFF0C\u649E\u98DE\u8DEF\u4E0A\u6BCF\u4E00\u53EA\u50F5\u5C38\u3002\u8981\u653E\u5728\u9A6C\u8DEF\u65C1\u8FB9\u3002"],mx:"\u8FD9\u4E2A\u6700\u591A\u53EA\u80FD\u6709 # \u4E2A",t0:"\u5148\u70B9\u4E0B\u9762\u7684\u5E2E\u624B\uFF0C\u518D\u70B9\u9A6C\u8DEF\u65C1\u8FB9",t1:"\u70B9\u623F\u5B50\u6216\u8349\u5730\uFF0C\u653E\u5728\u90A3\u91CC",other:"\u8FD9\u662F\u522B\u4EBA\u7684\uFF1A",poor:"\u94B1\u4E0D\u591F",bad:"\u8FD9\u91CC\u4E0D\u80FD\u653E",w:["\u6765\u4E86\u6765\u4E86\uFF01","\u8D8A\u6765\u8D8A\u591A\uFF01","\u5916\u5356\u50F5\u5C38\uFF01\u8DD1\u5F88\u5FEB\uFF01","\u5065\u8EAB\u50F5\u5C38\uFF01\u5F88\u786C\uFF01","\u623F\u4E1C\u6765\u6536\u79DF\u4E86\uFF01"],lose:["\u4ED6\u4EEC\u5403\u6389\u4E86\u7092\u7CBF\u6761\uFF01","\u6211\u7684\u505C\u8F66\u4F4D\uFF01","\u4E0D\u8981\u52A8\u6211\u7684 wifi\uFF01"],clr:"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86\uFF01",join:"# \u6765\u5E2E\u5FD9\u4E86",left:"# \u79BB\u5F00\u4E86",win:"\u6574\u4E2A\u82B1\u56ED\u90FD\u5B89\u5168\u4E86\uFF01",win2:"\u5927\u5BB6\u53BB\u5403\u996D\u5427\uFF0C\u4F60\u4EEC\u5E94\u5F97\u7684\u3002",over:"\u50F5\u5C38\u8FDB\u6765\u4E86",over2:"\u73B0\u5728\u4ED6\u4EEC\u5728\u6392\u961F\u4E70\u73CD\u73E0\u5976\u8336\u3002",st:"\u5B88\u5230\u7B2C @ \u6CE2\uFF0C\u9001\u8D70 # \u53EA\u50F5\u5C38\u3002",best:"\u4F60\u7684\u6700\u4F73\uFF1A\u7B2C # \u6CE2",again:"\u518D\u73A9\u4E00\u6B21",menu:"\u4E3B\u9875",share:"\u5206\u4EAB",copied:"\u5DF2\u590D\u5236",msg:"\u6211\u7528\u62D6\u978B\u548C\u69B4\u83B2\u5B88 #\uFF0C\u5B88\u5230\u7B2C @ \u6CE2 \u{1F602} \u4F60\u5B88\u5F97\u4F4F\u5417\uFF1F",lost:"\u65AD\u7EBF\u4E86\uFF0C\u8FD8\u662F\u53EF\u4EE5\u81EA\u5DF1\u73A9\u3002",nogl:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u663E\u793A 3D\uFF0C\u8BF7\u7528 Chrome \u6216 Safari\u3002",look:"\u8FD1\u4E00\u70B9\u770B",cam:["\u653E\u5927","\u7F29\u5C0F","\u8F6C\u5730\u56FE","\u6362\u89D2\u5EA6","\u770B\u6574\u5F20\u5730\u56FE","\u5168\u5C4F"],fs1:"\u600E\u4E48\u7528\u6574\u4E2A\u753B\u9762",fs2:"Safari \u4E0D\u8BA9\u7F51\u9875\u81EA\u5DF1\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\u3002\u8BF7\u6309\u201C\u5206\u4EAB\u201D\uFF0C\u9009\u201C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u201D\uFF0C\u518D\u4ECE\u90A3\u4E2A\u56FE\u6807\u6253\u5F00\u6E38\u620F\u3002\u6CE8\u610F\uFF1A\u90A3\u91CC\u7684\u5546\u5E97\u94B1\u53EF\u80FD\u4F1A\u4ECE RM 0 \u91CD\u65B0\u5F00\u59CB\u3002",fs3:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\uFF0C\u5730\u56FE\u5DF2\u7ECF\u653E\u5927\u5230\u586B\u6EE1\u9875\u9762\u3002",g1:"\u4E24\u6307\u62C9\u5F00\u653E\u5927\uFF0C\u8F6C\u52A8\u4E24\u6307\u8F6C\u5730\u56FE\uFF0C\u4E24\u6307\u4E00\u8D77\u4E0A\u4E0B\u6ED1\u53EF\u4EE5\u6362\u89D2\u5EA6\u3002",g2:"\u6EDA\u8F6E\u653E\u5927\uFF0C\u6309\u53F3\u952E\u62D6\u53EF\u4EE5\u8F6C\u5730\u56FE\u548C\u6362\u89D2\u5EA6\uFF0C\u5DE6\u952E\u62D6\u53EF\u4EE5\u79FB\u52A8\u3002",catch:"\u6B63\u5728\u52A0\u5165\u8FDB\u884C\u4E2D\u7684\u6E38\u620F\u2026\u2026",here:"# \u4EBA\u5728\u91CC\u9762",empty:"\u6CA1\u6709\u4EBA"},ms:{dl:"Pilih tahap",dn:["Mudah","Sederhana","Susah"],dw:"menang RM #",spd:"Kelajuan",vts:"@ undi untuk #. Undi terbanyak menang.",sh:"Kedai",lk:"#: beli di kedai dengan harga @",sh1:"Menang satu permainan: Mudah RM 500, Sederhana RM 750, Susah RM 1,000. Kalau kalah, tetap dapat RM 20 bagi setiap gelombang yang selesai. Pembantu yang dibeli boleh guna setiap kali main.",buy:"Beli",own:"Milik anda",need:"Kurang #",got:"Anda dapat RM #",back:"Kembali",bought:"# dah sertai pasukan anda!",dev:"Duit dan pembantu disimpan dalam telefon atau komputer ini sahaja.",ig:"Dalam permainan, RM # untuk letak.",sub:"Zombi berjalan di jalan sebenar Johor Bahru. Halang mereka dengan selipar dan durian.",nm:"Nama samaran",ph:"cth. Pakcik Parking",co:"Bertahan bersama semua",solo:"Main sendiri",mp:"Pilih kawasan",how:"1. Tekan pembantu di bawah. 2. Tekan rumah atau rumput tepi jalan. 3. Tekan zombi untuk baling kelapa.",info:"Sampai 4 orang boleh bertahan bersama, masing-masing ada duit sendiri. Pemain lain nampak nama samaran, apa yang anda letak dan apa yang anda taip. Jangan kongsi nama sebenar atau nombor telefon. Jalan dan bangunan ikut peta sebenar, tapi ketinggian bangunan cuma anggaran.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Selamatkan pasar!","Selamatkan pangsapuri!","Selamatkan taman air!"],life:"nyawa",wave:"Gelombang",next:"Mula",son:"Bunyi on",soff:"Bunyi off",quit:"Keluar",up:"Naik taraf",sell:"Jual",max:"Tahap tertinggi",tw:["Mak Cik Selipar","Hos Teh Tarik","Lastik Durian","Pusing Roti Canai","Lori Surat Khabar Lama","Pemanggang Satay","Pakcik Raket Nyamuk","Pakcik Panggil Hujan","Meriam Musang King","Kopitiam","Kucing Jalanan","Tarian Singa","Pakcik Mercun","Gerai Ais Kacang","Tapir Merempuh"],td:["Baling selipar laju. Tak pernah tersasar.","Teh melekit buat zombi perlahan.","Perlahan, tapi kena ramai sekali gus.","Pukul semua yang dekat dan tolak ke belakang.","Pembesar suara buat pembantu dekat jadi laju dan zombi keliru.","Bakar semua yang dekat tanpa henti.","Kuasa elektrik melompat dari zombi ke zombi.","Panggil kilat pada zombi paling kuat. Bagus lawan Tuan Rumah.","Durian gergasi. Letupan gergasi.","Tak berlawan. Cari duit untuk anda setiap gelombang. Paling banyak 3.","Terkam zombi paling laju dan tahan dia.","Takutkan semua yang dekat sampai patah balik.","Mercun meletup atas jalan beberapa saat.","Bekukan semua yang dekat. Tuan Rumah cuma jadi perlahan.","Merempuh sepanjang jalan dan langgar setiap zombi. Letak betul-betul di tepi jalan."],mx:"Paling banyak # sahaja",t0:"Tekan pembantu di bawah, kemudian tekan tepi jalan",t1:"Tekan rumah atau rumput untuk letak",other:"Ini milik ",poor:"Duit tak cukup",bad:"Tak boleh letak sini",w:["Mereka dah datang!","Makin ramai!","Zombi penghantar makanan! Laju!","Zombi gim! Kebal!","TUAN RUMAH MINTA SEWA!"],lose:["Mereka makan char kuey teow!","Parking saya!","Jangan kacau wifi!"],clr:"Gelombang selesai!",join:"# datang tolong",left:"# dah keluar",win:"Taman kita selamat!",win2:"Jom semua pergi makan.",over:"Zombi dah masuk",over2:"Sekarang mereka beratur beli bubble tea.",st:"Gelombang: @. Zombi dihantar balik: #.",best:"Terbaik anda: gelombang #",again:"Main lagi",menu:"Menu",share:"Kongsi",copied:"Disalin",msg:"Saya pertahankan # sampai gelombang @ guna selipar dan durian \u{1F602} Boleh lawan?",lost:"Sambungan terputus. Anda masih boleh main sendiri.",nogl:"Pelayar ini tak boleh papar 3D. Cuba Chrome atau Safari.",look:"Tengok dekat",cam:["Besarkan","Kecilkan","Pusing peta","Tukar sudut","Tunjuk seluruh peta","Skrin penuh"],fs1:"Cara guna seluruh skrin",fs2:"Safari tak benarkan laman web sorok bar. Tekan Kongsi, pilih \u201CTambah ke Skrin Utama\u201D, kemudian buka permainan dari ikon itu. Duit kedai mungkin bermula semula dari RM 0 di situ.",fs3:"Pelayar ini tak boleh sorok bar. Peta kini memenuhi halaman.",g1:"Cubit untuk zum. Pusing dua jari untuk putar. Gerak dua jari naik turun untuk condongkan.",g2:"Skrol untuk zum. Seret klik kanan untuk putar dan condongkan. Seret untuk gerak.",catch:"Menyertai permainan yang sedang berjalan...",here:"# orang",empty:"kosong"}},wn="en",vn="",As=!1,Bi=2,Lr=0,Tn=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}};{let i=Tn("qs-lang"),t=navigator.languages||[navigator.language];wn=Ud[i]?i:t.some(n=>/^zh/i.test(n))?"zh":/^(ms|id)/i.test(t[0])?"ms":"en",vn=Tn("qs-nick")||"",As=Tn("siap-mute")==="1";let e=Tn("zombi-level");(e==="1"||e==="2")&&(Lr=+e)}var Pe=()=>Ud[wn],Dd=i=>i[Math.floor(Math.random()*i.length)],tu=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),vi=750,lc={en:{n:"Mystery Crate",d:"What will you get? Never a helper you already have. At least one helper in every 4 crates.",o:"Your chances now",h:"A shop helper",sure:"Your next crate has a helper for sure!",all:"You have every helper!",op:"Opening\u2026",got:"You got #!",cash:"You got # back!",big:"Lucky! You got #!",rare:"Super rare!",more:"Open another",bk:"Back to shop",lk:"#: only inside Mystery Crates in the shop",tag:"Crate",play:"Play money only. You can\u2019t buy it with real money."},zh:{n:"\u795E\u79D8\u7BB1\u5B50",d:"\u4F1A\u5F00\u5230\u4EC0\u4E48\uFF1F\u4E0D\u4F1A\u5F00\u5230\u4F60\u5DF2\u7ECF\u6709\u7684\u5E2E\u624B\u3002\u6BCF 4 \u7BB1\u91CC\u81F3\u5C11\u6709\u4E00\u4E2A\u5E2E\u624B\u3002",o:"\u4F60\u73B0\u5728\u7684\u51E0\u7387",h:"\u5546\u5E97\u91CC\u7684\u5E2E\u624B",sure:"\u4E0B\u4E00\u7BB1\u4E00\u5B9A\u6709\u5E2E\u624B\uFF01",all:"\u5168\u90E8\u5E2E\u624B\u90FD\u6709\u4E86\uFF01",op:"\u6B63\u5728\u6253\u5F00\u2026",got:"\u4F60\u5F97\u5230 #\uFF01",cash:"\u62FF\u56DE #\uFF01",big:"\u597D\u8FD0\uFF01\u4F60\u5F97\u5230 #\uFF01",rare:"\u8D85\u7EA7\u7A00\u6709\uFF01",more:"\u518D\u5F00\u4E00\u7BB1",bk:"\u56DE\u5546\u5E97",lk:"#\uFF1A\u53EA\u6709\u5546\u5E97\u7684\u795E\u79D8\u7BB1\u5B50\u91CC\u624D\u6709",tag:"\u795E\u79D8\u7BB1\u5B50",play:"\u53EA\u662F\u6E38\u620F\u91CC\u7684\u94B1\uFF0C\u4E0D\u80FD\u7528\u771F\u94B1\u4E70\u3002"},ms:{n:"Kotak Misteri",d:"Apa yang anda akan dapat? Tak akan dapat pembantu yang sudah ada. Sekurang-kurangnya satu pembantu dalam setiap 4 kotak.",o:"Peluang anda sekarang",h:"Pembantu dari kedai",sure:"Kotak seterusnya pasti ada pembantu!",all:"Semua pembantu sudah ada!",op:"Sedang dibuka\u2026",got:"Anda dapat #!",cash:"Dapat balik #!",big:"Bertuah! Anda dapat #!",rare:"Sangat jarang!",more:"Buka lagi",bk:"Balik ke kedai",lk:"#: hanya ada dalam Kotak Misteri di kedai",tag:"Kotak",play:"Duit dalam permainan sahaja. Tak boleh beli dengan duit sebenar."}},cc=i=>!!(le[i].shop||le[i].crate),Re={c:0,o:[],n:0};try{let i=JSON.parse(Tn("zombi-bag")||"");i&&i.c>=0&&Array.isArray(i.o)&&(Re={c:Math.floor(i.c),o:i.o.filter(t=>le[t]&&cc(t)),n:Math.max(0,Math.min(3,i.n|0))})}catch{}var eu=()=>Tn("zombi-bag",JSON.stringify(Re)),Nd=()=>Ua.filter(i=>!cc(i)||Re.o.includes(i)),zn=i=>"RM "+i.toLocaleString("en-MY"),os;try{os=new Na({canvas:At("c"),antialias:!0,powerPreference:"high-performance"})}catch{}os?ax():At("start").innerHTML=`<h1>Zombi, Boss!</h1><p>${Pe().nogl}</p>`;function ax(){let i=new sr,t=new dn(38,1,1,400),e=new xr,n=new _r;i.add(e,n,n.target),os.shadowMap.enabled=!0,os.shadowMap.type=Ms,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:110}),n.shadow.bias=-.0015,n.shadow.normalBias=.04;let s={x:0,z:0,d:50,a:0,e:.9,p:null},r={x:0,z:0,d:50,a:0,e:.9},a=null,o=!1,l=!1,h=0,u=Math.min(1.75,devicePixelRatio||1),c=null,f=null,d=0,p="menu",_=!1,g=null,m=-1,v=null,A=1,E=0,P=0,S=0,x=null,T=0,F=0,L=0,H=-1,W=-1,z=[],G=new O,k=new Je,nt=new me;function Y(){let M=innerWidth,w=innerHeight;os.setPixelRatio(u),os.setSize(M,w,!1),t.aspect=M/w;let I=M<w*.95,N=p==="menu"?.04:(w<480?98:Qh||M<620?124:130)/w*2,Z=p==="menu"?.04:((M<620?104:58)+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--st"))||0))/w*2,st=I?1.12:.9;t.updateProjectionMatrix();let J=0;for(let Dt=24;Dt<130&&!J;Dt+=1)for(let Yt=-9;Yt<=9;Yt+=1){Object.assign(s,{x:I?Yt:0,z:I?0:Yt,d:Dt,a:I?Math.PI/2:0,e:st}),ot(s);let Le=!0;for(let Hn of[-1,1])for(let Si of[-1,1])for(let Gi of[0,1.2])G.set(Hn*(Ke+.4),Gi,Si*(je+.4)).project(t),(Math.abs(G.x)>.99||G.y>1-Z||G.y<-1+N)&&(Le=!1);if(Le){J=1;break}}(!o||I!==s.p)&&j(!0),s.p=I,ot(r)}function ot(M){let w=Math.cos(M.e)*M.d;t.position.set(M.x+Math.sin(M.a)*w,Math.sin(M.e)*M.d,M.z+Math.cos(M.a)*w),t.up.set(0,1,0),t.lookAt(M.x,0,M.z),t.updateMatrixWorld()}function j(M){let{x:w,z:I,d:N,a:Z,e:st}=s;o=l=!1,h=0,M?(Object.assign(r,{x:w,z:I,d:N,a:Z,e:st}),a=null):a={x:w,z:I,d:N,a:Z+Math.round((r.a-Z)/(Math.PI*2))*Math.PI*2,e:st}}let ct=M=>(M.d=Math.max(6.5,Math.min(s.d*1.15,M.d)),M.e=Math.max(.24,Math.min(1.45,M.e)),M.x=Math.max(-Ke,Math.min(Ke,M.x)),M.z=Math.max(-je,Math.min(je,M.z)),M),bt=!1,Bt=document.documentElement,re=Bt.requestFullscreen||Bt.webkitRequestFullscreen,tt=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),Lt=()=>tt()||navigator.standalone===!0||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;function Vt(){let M={...r},w={...s},I=innerWidth,N=innerHeight,Z=(J,Dt)=>{let Yt=cn(J,Dt);return Yt&&Yt[0]>=-.6&&Yt[1]>=-.6&&Yt[0]<=Ke-.4&&Yt[1]<=je-.4};w.e=Math.max(s.e,1.1);let st=!1;for(let J=s.d;J>12&&!st;J-=1)for(let Dt=-10;Dt<=10&&!st;Dt+=1)w.d=J,s.p?w.x=Dt:w.z=Dt,s.p?w.z=0:w.x=0,ot(w),Z(2,2)&&Z(I-2,2)&&Z(2,N-2)&&Z(I-2,N-2)&&(st=!0);ot(M),st&&(l=!0,o=!0,h=0,a={...w})}function Kt(M){bt=M,M?Vt():j(),At("cam").querySelector('[data-c="f"]').setAttribute("aria-pressed",M)}function It(){if(Se(),bt){Kt(!1),tt()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(Kt(!0),!Lt())if(re&&document.fullscreenEnabled!==!1)try{let M=re.call(Bt);M&&M.catch&&M.catch(()=>De())}catch{De()}else De()}let te=/iPhone|iPod/.test(navigator.userAgent);function De(){if(Tn("zombi-fs")==="1")return;let M=Pe();At("fsb").innerHTML=`<b>${M.fs1}</b><p>${te?M.fs2:M.fs3}</p><button>OK</button>`,At("fsb").hidden=!1,At("fsb").querySelector("button").onclick=()=>{At("fsb").hidden=!0,Tn("zombi-fs","1")}}for(let M of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(M,()=>{!tt()&&bt&&navigator.standalone!==!0&&Kt(!1),setTimeout(()=>{Y(),bt&&Vt()},250)});let Qt=M=>{if(!l){let w=Math.max(0,Math.min(1,(M.d/s.d-.22)/.6));M.e=.5+(s.e-.5)*w}},ge=M=>{h=0;let w={...a||r};M(w),Qt(w),a=ct(w),o=!0,Se()};addEventListener("resize",()=>{Y(),Se(),bt&&p==="play"&&Vt()});function fe(M){if(f&&f.m===M&&f.l===wn)return;f&&(i.remove(f.G),f.dispose()),f=Pd($h(1,M),Pe().base[M]),f.m=M,f.l=wn,i.add(f.G);let w=f.K;i.background=new me(w.bg),e.color.set(w.hs),e.groundColor.set(w.hg),e.intensity=w.hi,n.color.set(w.sc),n.intensity=w.si,n.position.set(...w.d)}let lt=260,Rt=Xn(),yt=Td().map(M=>new en(M,Rt,lt)),Gt=new en(Ad(),Xn(),lt*2),V=new en(Rd(),Xn(),lt*2),ht=new en(new Bn(1,1),new tn({depthTest:!1,transparent:!0}),lt*2);for(let M of[...yt,Gt,V])M.castShadow=!0,M.frustumCulled=!1,M.count=0,i.add(M);ht.frustumCulled=!1,ht.count=0,ht.renderOrder=8,i.add(ht);let at=new me("#fff");for(let M of[...yt,ht])for(let w=0;w<M.instanceMatrix.count;w++)M.setColorAt(w,at);let xt=new en(jh(),Xn(),30);xt.frustumCulled=!1,xt.count=0,xt.castShadow=!0,i.add(xt);let _t=Id().map((M,w)=>{let I=new en(M,w===2||w===8?Fa():Xn(),60);return I.frustumCulled=!1,I.count=0,I.castShadow=!0,i.add(I),I}),Et=260,U=new en(new Fn(.13,.13,.13),new tn,Et),ce=[];U.frustumCulled=!1,i.add(U);for(let M=0;M<Et;M++)U.setColorAt(M,at);let se=0,jt=(M,w,I,N,Z,st=3,J=4,Dt=1)=>{for(let Yt=0;Yt<N;Yt++){let Le=se++%Et;ce[Le]={x:M,y:w,z:I,vx:(Math.random()-.5)*st,vy:Math.random()*J+1,vz:(Math.random()-.5)*st,a:.5+Math.random()*.5,s:Dt*(.6+Math.random()*.8)},U.setColorAt(Le,nt.set(Dd(Z)))}U.instanceColor.needsUpdate=!0},dt,zt=(M,w=.12,I="triangle",N=M,Z=.1,st=0)=>{if(As||!dt)return;let J=dt.createOscillator(),Dt=dt.createGain(),Yt=dt.currentTime+st;J.type=I,J.frequency.setValueAtTime(M,Yt),J.frequency.exponentialRampToValueAtTime(Math.max(20,N),Yt+w),Dt.gain.setValueAtTime(Z,Yt),Dt.gain.exponentialRampToValueAtTime(.001,Yt+w),J.connect(Dt).connect(dt.destination),J.start(Yt),J.stop(Yt+w)},$t=()=>{try{dt=dt||new(window.AudioContext||window.webkitAudioContext),dt.state==="suspended"&&dt.resume()}catch{}};addEventListener("pointerdown",$t),addEventListener("keydown",$t);let ee=0,C=new Be(new Li(1,48).rotateX(-Math.PI/2),new tn({color:"#fff",transparent:!0,opacity:.22,depthWrite:!1})),y=new Be(new Bn(1.9,1.9).rotateX(-Math.PI/2),new tn({color:"#5dff7a",transparent:!0,opacity:.5,depthWrite:!1}));C.renderOrder=3,C.visible=y.visible=!1,i.add(C,y);let X=new en(new Bn(1.84,1.84).rotateX(-Math.PI/2),new tn({color:"#aaffb0",transparent:!0,opacity:.2,depthWrite:!1}),Ke*je);X.visible=!1,X.frustumCulled=!1,i.add(X);let ut=le.map((M,w)=>{let I=oc(w,0,0);return I.visible=!1,i.add(I),I}),Q=M=>{let w=At("say");w.textContent=M,w.classList.remove("on"),w.offsetWidth,w.classList.add("on")},St=[],Ct=new en(new Fn(1,1,1),new tn({color:"#c8f6ff"}),160);Ct.frustumCulled=!1,Ct.count=0,i.add(Ct);let et=0,rt=new O,wt=new O;function Xt(M){let w=0;for(let I of St)if(I.t-=M,!(I.t<=0)){rt.set(...I.a);for(let N=1;N<=6&&w<160;N++){let Z=N/6,st=N<6?.28*I.w:0;wt.set(I.a[0]+(I.b[0]-I.a[0])*Z+(Math.random()-.5)*st,I.a[1]+(I.b[1]-I.a[1])*Z+(Math.random()-.5)*st,I.a[2]+(I.b[2]-I.a[2])*Z+(Math.random()-.5)*st),k.position.copy(rt).add(wt).multiplyScalar(.5),k.scale.set(.055*I.w,.055*I.w,rt.distanceTo(wt)+.03),k.lookAt(wt),k.updateMatrix(),Ct.setMatrixAt(w++,k.matrix),rt.copy(wt)}}for(;St.length&&St[0].t<=0;)St.shift();Ct.count=w,Ct.instanceMatrix.needsUpdate=!0}let D=new Map,it=M=>{let w=c&&c.pl.get(M);return w?w.ix:0};function pt(M){let w=oc(M.k,M.lv,it(M.o));return w.position.set(_e(M.x),0,ve(M.y)),w.born=S,i.add(w),D.set(M.id,w),f.cover(M.x,M.y,!0),w}let Mt=M=>{let w=D.get(M);w&&(i.remove(w),w.traverse(I=>I.geometry&&I.geometry.dispose()),D.delete(M))};function Ut(){for(let M of[...D.keys()])Mt(M);for(let M of[...yt,Gt,V,ht,xt,..._t])M.count=0;St.length=0,m=-1,z=[],Se(),Tt()}let Ft=0,ae=0,mt=(M,w,I)=>{let N=le[M.k].r[M.lv]*1.5;for(let Z=0;Z<I;Z++){let st=Z/I*6.283,J=Z%2?1:.55;jt(_e(M.x)+Math.cos(st)*N*J,.4,ve(M.y)+Math.sin(st)*N*J,1,w,1.2,4,.9)}};function de(M){let w=Pe();for(let I of c.ev){let N=I[1];if(I[0]==="b")pt(N),M||(jt(_e(N.x),.3,ve(N.y),12,["#e9e4d8","#b5533a","#fff"],4,4),zt(300,.12,"square",200,.08)),Tt();else if(I[0]==="u"){let Z=D.get(N.id)?.turn.rotation.y||0;Mt(N.id);let st=pt(N);st.turn.rotation.y=Z,M||(jt(_e(N.x),.6,ve(N.y),18,["#ffd23f","#fff"],4,6),[523,784].forEach((J,Dt)=>zt(J,.14,"triangle",J,.1,Dt*.08)))}else if(I[0]==="s")Mt(N.id),f.cover(N.x,N.y,!1),M||jt(_e(N.x),.3,ve(N.y),10,["#ffd23f"],3,5),Tt();else{if(M)continue;if(I[0]==="f"){let Z=D.get(N.id);Z&&(Z.shot=S),S-ee>.07&&(ee=S,[()=>zt(620,.06,"triangle",420,.035),()=>zt(260,.14,"sine",140,.05),()=>zt(170,.2,"square",90,.04),()=>zt(210,.16,"triangle",480,.05),()=>{zt(740,.1,"sawtooth",740,.03),zt(590,.16,"sawtooth",590,.03,.12)},()=>zt(120+Math.random()*60,.1,"triangle",70,.02),()=>zt(1400,.12,"sawtooth",300,.05),()=>{zt(90,.6,"sawtooth",30,.1),zt(1800,.08,"square",200,.04)},()=>zt(110,.35,"square",35,.07),()=>0,()=>{zt(620,.16,"sawtooth",980,.04),zt(900,.14,"sawtooth",480,.03,.14)},()=>{[0,.1,.2].forEach((st,J)=>zt(J===2?120:160,.14,"triangle",60,.14,st)),zt(2400,.18,"square",1900,.018,.2)},()=>zt(900,.18,"sawtooth",1600,.025),()=>[1568,2093,2637].forEach((st,J)=>zt(st,.22,"sine",st,.05,J*.05)),()=>[0,.09,.18,.27,.36,.45].forEach((st,J)=>zt(95+J%2*20,.07,"square",55,.07,st))][N.k]()),N.k===13&&mt(N,["#dff6ff","#8fdcff","#fff","#ff9ab8"],26),N.k===11&&mt(N,["#ffd23f","#e8322c","#fff"],12),N.k===10&&N.tx!==void 0&&jt(_e(N.tx),.8,ve(N.ty),6,["#fff","#f08a2c","#ffd23f"],3.5,4)}else if(I[0]==="m"){let Z=D.get(N.id);Z&&(Z.shot=S),jt(_e(N.x),1.9,ve(N.y),5+N.lv*3,["#ffd23f","#ffe78a","#e0a81c"],1.6,5,.9),N.o===d&&S-Ft>.12&&(Ft=S,zt(1180,.07,"square",1180,.025),zt(1570,.16,"square",1570,.025,.07))}else if(I[0]==="tp")jt(_e(N),.7,ve(I[2]),8,["#e9e4d8","#fff","#8fb56a"],5,6),zt(140,.12,"square",60,.05);else if(I[0]==="b2")jt(_e(N.x)+(Math.random()-.5)*1.3,.35,ve(N.y)+(Math.random()-.5)*1.3,9,["#e0252a","#ffd23f","#fff","#ff7420"],4.5,5,.9),S-ae>.06&&(ae=S,zt(300+Math.random()*500,.05,"square",90,.06));else if(I[0]==="h"){let Z=[["#2b7de0","#fff"],["#c9823f","#fff3dc"],["#8fa32e","#ffe08a","#a9bd3a"],0,0,["#7a5230","#fff"],0,0,["#ffd23f","#ffe08a","#8fa32e","#fff"]][N.k];Z&&jt(_e(N.tx),.5,ve(N.ty),N.k===8?34:N.k===2?16:N.k===1?8:3,Z,N.k===8?8:N.k===2?5:2.5,N.k===8?7:N.k===2?5:3,N.k===2?1.3:.8),N.k===8&&(et=.5),(N.k===2||N.k===8)&&zt(90,.22,"square",40,.09)}else if(I[0]==="z"){let Z=[_e(N.x),N.k===7?2.3:1.6,ve(N.y)];N.k===7&&(Z=[_e(I[2][0][0])+.6,9,ve(I[2][0][1])-.6]);for(let[st,J]of I[2]){let Dt=[_e(st),.9,ve(J)];St.push({a:Z,b:Dt,t:N.k===7?.32:.2,w:N.k===7?2.4:1}),jt(Dt[0],.9,Dt[2],N.k===7?22:5,["#bff4ff","#fff","#8ff0ff"],N.k===7?6:3,N.k===7?6:3,.8),Z=Dt}N.k===7&&(et=.35)}else if(I[0]==="k"){let[Z,st]=as(c.P,N.d);jt(_e(Z),.7,ve(st),N.k===4?50:10,["#8fb56a","#6f9450","#fffdf2","#d42a48"],N.k===4?8:3.5,N.k===4?9:5,N.k===4?1.8:1),S-ee>.05&&(ee=S,zt(160+Math.random()*60,.16,"sawtooth",60,.05))}else I[0]==="x"?(Q(Dd(w.lose)),zt(200,.5,"sawtooth",60,.13)):I[0]==="w"?(Q(`${Jt(c.wave)} ${c.wave%5===0?w.w[4]:c.wave%3===2?w.w[2]:c.wave===4?w.w[3]:c.wave===1?w.w[0]:c.wave===3?w.w[1]:""}`),[196,185,175].forEach((Z,st)=>zt(Z,.3,"sawtooth",Z*.9,.08,st*.2))):I[0]==="c"?(Q(w.clr),[523,659,784].forEach((Z,st)=>zt(Z,.18,"triangle",Z,.1,st*.08))):I[0]==="j"&&_&&N!==vn?Q(w.join.replace("#",N)):I[0]==="l"&&_&&Q(w.left.replace("#",N))}}c.ev.length=0}let Jt=M=>wn==="zh"?`\u7B2C ${M} \u6CE2`:`${Pe().wave} ${M}`;function Tt(){let M=0;if(c&&m>=0)for(let w=0;w<je;w++)for(let I=0;I<Ke;I++)Cr(c,I,w)&&(k.position.set(_e(I),.07,ve(w)),k.rotation.set(0,0,0),k.scale.setScalar(1),k.updateMatrix(),X.setMatrixAt(M++,k.matrix));X.count=M,X.visible=M>0,X.instanceMatrix.needsUpdate=!0,ut.forEach((w,I)=>w.visible=!1),C.visible=y.visible=!1,x=null}function ye(M,w,I){o=!1,Ut(),fe(w);for(let N=0;N<je;N++)for(let Z=0;Z<Ke;Z++)f.cover(Z,N,!1);c=$h(M,w,I),P=0,E=0,H=-1,W=-1,p="play",bt&&setTimeout(()=>bt&&p==="play"&&Vt(),60),A=_?1:Zt,ie=A,xe=0,cs(),Y(),ne()}function Ve(){_=!1,An(),d=1,ye(1+Math.floor(Math.random()*1e9),Bi,Lr),nc(c,1,["j",vn]),de()}let An=()=>ni({t:"out"}),ni=M=>{g&&g.readyState===1&&g.send(JSON.stringify(M))},ii=M=>{c&&(_?ni({t:"c",c:M}):(nc(c,d,M),de()))},ki=!1,ls=1500,yi=null,qn=null,Rs=()=>ni({t:"in",n:vn,map:Bi,df:Lr});function Dr(){let M;try{if(location.protocol==="file:")throw 0;M=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/zombi-ws")}catch{return}g=M,M.onopen=()=>{ls=1500,ki&&(ki=!1,Rs())},M.onclose=()=>{g===M&&(g=null,yi=null,Hi.lost(),zi(),_&&p==="play"&&(Q(Pe().lost),setTimeout(()=>{_&&p==="play"&&Yn(Pe().lost)},1800)),setTimeout(Dr,ls),ls=Math.min(2e4,ls*1.7))},M.onmessage=w=>{let I;try{I=JSON.parse(w.data)}catch{return}if(g===M&&(I.t==="on"&&(yi=I.q,qn=I.l,zi()),!(Hi.got(I)||!_)))if(I.t==="start"){d=I.id,vn=I.n,ye(I.seed,I.map,I.df),I.tick>200&&Q(Pe().catch);for(let[N,Z]of I.log)z.push([N,Z]);E=I.tick}else if(I.t==="sp"){let N=A;A=I.v,!xe&&N!==A&&ie===N&&(ie=A),p==="play"&&(N!==A?Q(Pe().spd+" x"+A):xe&&xe!==A&&Q(Pe().vts.replace("#","x"+xe).replace("@",I.c[xe-1]))),xe=0,be()}else I.t==="k"&&c&&p!=="menu"&&(I.c&&z.push([E,I.c]),E=I.k)}}function Nr(){_=!0,g&&g.readyState===1?Rs():(ki=!0,Is(Pe().catch),setTimeout(()=>{ki&&(ki=!1,Yn(Pe().lost))},7e4))}function zi(){document.querySelectorAll("#start .lvl button").forEach((M,w)=>{let I=M.querySelector("em"),N=yi&&qn?qn[Bi][w]:0;I.textContent=N?Pe().here.replace("#",N):"",I.hidden=!N}),document.querySelectorAll("#start .maps button").forEach((M,w)=>{let I=M.querySelector("small"),N=yi?yi[w][0]:0;I.textContent=yi?N?Pe().here.replace("#",N):Pe().empty:"",I.className=N?"yes":""})}let Hi=Ld({lang:()=>wn,tell:M=>ni({...M,t:"say"}),ping:()=>zt(900,.06,"sine",1200,.04),name(){return At("nick")&&p==="menu"&&(vn=At("nick").value.trim(),vn||(vn="Jiran"+Math.floor(10+Math.random()*90),At("nick").value=vn),Tn("qs-nick",vn)),vn}}),hc=()=>Yn(Pe().lost);function Yn(M){p==="play"&&ka(),_=!1,ki=!1,An(),c=null,o=!1,Ut();for(let w=0;w<je;w++)for(let I=0;I<Ke;I++)f.cover(I,w,!1);p="menu",At("pl").innerHTML=At("pl")._h="",fe(Bi),Is(typeof M=="string"?M:""),cs(),Y()}function cs(){At("store").hidden=!0,Hi.show(p==="menu"),document.body.className=p,At("fsb").hidden=!0,At("start").hidden=p!=="menu",At("end").hidden=p!=="end";for(let M of["top","shop","tip","cam"])At(M).hidden=p!=="play"}function Cs(M,w){for(let I=0;I<M;I++){for(;z.length&&z[0][0]<=c.tick;)for(let[N,Z]of z.shift()[1])nc(c,N,Z);if(bd(c),w||de(),c.st==="win"||c.st==="over")break}w&&de(!0)}function Ba(M){if(_){let w=E-c.tick;if(w>30*A){Cs(Math.min(w-2,900),!0),P=0;return}P+=M*rs*A*(w>5*A?1.25:w<2*A?.8:1);let I=Math.min(Math.floor(P),w);I>0&&(P-=I,Cs(I)),P>1&&(P=1)}else{P+=Math.min(M,.25)*rs*A;let w=Math.floor(P);P-=w,Cs(w)}_&&c.wave!==W&&(W=c.wave,ni({t:"w",w:c.wave}))}function ka(){if(!c||c.paid)return 0;let M=c.pl.get(d);if(!M)return 0;let w=c.st==="win"?Rr[c.df].win:Math.max(0,c.wave-(c.st==="prep"?0:1)-M.jw)*20;return c.paid=1,w&&(Re.c+=w,eu()),w}let hs="menu",Mi=()=>Ua.filter(M=>cc(M)&&!Re.o.includes(M)),Ur=()=>{let M=Mi(),w=M.some(Z=>!le[Z].crate),I=M.some(Z=>le[Z].crate),N=Re.n>2?100:50;return{c:Re.n>2?0:40,b:Re.n>2?0:10,h:w?I?N*.9:N:0,r:I?w?N*.1:N:0}};function b(){let M=Ur(),w=Math.random()*100;if(w<M.c)return{c:300};if(w<M.c+M.b)return{c:1200};if(w>=100-M.r)return{k:Mi().find(st=>le[st].crate)};let I=Mi().filter(st=>!le[st].crate),N=I.map(st=>1/le[st].shop),Z=Math.random()*N.reduce((st,J)=>st+J,0);for(let st=0;st<I.length;st++)if((Z-=N[st])<=0)return{k:I[st]};return{k:I[I.length-1]}}function B(){let M=lc[wn],w=Pe(),I=Ur(),N=!Mi().length,Z=(st,J)=>J?`<li><b>${+J.toFixed(1)}%</b> ${st}</li>`:"";return`<div class="crt"><div class="it"><img src="${Pt}" alt=""><div><b>${M.n}</b><p>${N?M.all:Re.n>2?M.sure:M.d}</p></div>${N?"":`<button id="cb" ${Re.c<vi?"disabled":""}>${zn(vi)}<small>${Re.c<vi?w.need.replace("#",(vi-Re.c).toLocaleString("en-MY")):w.buy}</small></button>`}</div>${N?"":`<p class="od">${M.o}</p><ul>${Z(M.h,I.h)}${Z(w.tw[14],I.r)}${Z(zn(300),I.c)}${Z(zn(1200),I.b)}</ul><p class="sm">${M.play}</p>`}</div>`}let K=0;function q(){if(K||Re.c<vi||!Mi().length)return;let M=lc[wn],w=Pe(),I=b();Re.c-=vi,I.c?(Re.c+=I.c,Re.n=Math.min(3,Re.n+1)):(Re.o.push(I.k),Re.n=0),eu(),K=1;let N=At("store");N.innerHTML=`<h2>${M.n}</h2><div class="opn ${Oi?"":"shake"}"><img src="${Pt}" alt=""></div><p class="res" role="status">${M.op}</p>`,N.scrollTop=0,Oi||[0,.22,.44,.66,.88].forEach((Z,st)=>zt(110+st*22,.1,"square",70,.07,Z)),setTimeout(()=>{if(K=0,N.hidden)return;let Z=I.k!==void 0,st=Z&&le[I.k].crate,J=["#ffd23f","#e8413c","#36b37e","#2b7de0","#ff7ab0"];N.innerHTML=`<h2>${st?M.rare:M.n}</h2><div class="opn got">${Oi?"":Array.from({length:22},(Yt,Le)=>`<i style="--a:${Le*16.4}deg;--r:${80+Le%4*22}px;background:${J[Le%5]}"></i>`).join("")}${Z?`<img src="${Wt[I.k]}" alt="">`:`<strong>${zn(I.c)}</strong>`}</div><p class="res" role="status">${Z?M.got.replace("#",w.tw[I.k]):(I.c>vi?M.big:M.cash).replace("#",zn(I.c))}</p>${Z?`<p class="rd">${w.td[I.k]}</p>`:""}<p class="wal">${zn(Re.c)}</p>${Re.n>2&&Mi().length?`<p class="rd"><b>${M.sure}</b></p>`:""}<div class="row">${Mi().length&&Re.c>=vi?`<button id="cb">${M.more} (${zn(vi)})</button>`:""}<button id="cs">${M.bk}</button></div>`,At("cb")&&(At("cb").onclick=q);let Dt=hs;At("cs").onclick=()=>{$(),hs=Dt},(Z||I.c>vi?[523,659,784,1047,...st?[1319,1568]:[]]:[392,440]).forEach((Yt,Le)=>zt(Yt,.24,"triangle",Yt,.12,Le*.09))},Oi?300:1150)}function $(){let M=Pe();Wt||kt(),hs=p==="end"?"end":"menu",At("store").innerHTML=`<h2>${M.sh}</h2><p class="wal">${zn(Re.c)}</p><p id="sn" role="status"></p><p class="sm">${M.sh1}</p>${B()}<div id="sl">${Ua.map(w=>[le[w],w]).map(([w,I])=>w.shop?`<div class="it"><img src="${Wt[I]}" alt=""><div><b>${M.tw[I]}</b><p>${M.td[I]} ${M.ig.replace("#",w.c[0])}</p></div>${Re.o.includes(I)?`<span class="own">${M.own}</span>`:`<button data-b="${I}" ${Re.c<w.shop?"disabled":""}>${zn(w.shop)}<small>${Re.c<w.shop?M.need.replace("#",(w.shop-Re.c).toLocaleString("en-MY")):M.buy}</small></button>`}</div>`:"").join("")}</div><p class="sm">${M.dev}</p><div class="row"><button id="bk">${M.back}</button></div>`,At("store").hidden=!1,At("start").hidden=At("end").hidden=!0,Hi.show(!1),At("cb")&&(At("cb").onclick=q),At("bk").onclick=()=>{At("store").hidden=!0,hs==="menu"&&Is(),cs(),hs==="end"&&At("ew")&&(At("ew").textContent=`${M.sh}: ${zn(Re.c)}`)},At("sl").onclick=w=>{let I=w.target.closest("[data-b]");if(!I)return;let N=+I.dataset.b;Re.c<le[N].shop||Re.o.includes(N)||(Re.c-=le[N].shop,Re.o.push(N),eu(),$(),At("sn").textContent=M.bought.replace("#",M.tw[N]),At("store").scrollTop=0,[523,659,784,1047].forEach((Z,st)=>zt(Z,.2,"triangle",Z,.12,st*.08)))}}function Nt(){if(p==="end")return;let M=ka();p="end",m=-1,Tt(),Se();let w=Pe(),I=c.st==="win",N=+Tn("zombi-best-"+c.map+c.df)||0;c.wave>N&&Tn("zombi-best-"+c.map+c.df,c.wave),_&&ni({t:"w",w:c.wave,over:1}),At("end").innerHTML=`<h2 style="${I?"":"color:var(--r)"}">${I?w.win:w.over}</h2><p><b>${I?w.win2:w.over2}</b></p><p>${w.map[c.map]}, ${w.dn[c.df]}. ${w.st.replace("@",c.wave).replace("#",c.kills)}</p>${c.pl.size>1?`<p>${[...c.pl.values()].sort((Yt,Le)=>Le.k-Yt.k).map(Yt=>`<b style="color:${ac[Yt.ix]}">${tu(Yt.n)}</b> ${Yt.k}`).join(" &nbsp; ")}</p>`:""}${M?`<p class="wal">${w.got.replace("#",M)}</p>`:""}<p class="sm">${w.best.replace("#",Math.max(N,c.wave))}</p><div class="row"><button class="go" id="ag">${w.again}</button><button id="sh">${w.share}</button><button id="ew">${w.sh}: ${zn(Re.c)}</button><button id="mu">${w.menu}</button></div>`,At("ew").onclick=$;let Z=_,st=c.map,J=c.wave,Dt=c.df;At("ag").onclick=()=>Z?Nr():Ve(),At("mu").onclick=()=>Yn(),At("sh").onclick=async()=>{let Yt=w.msg.replace("#",w.map[st]+" ("+w.dn[Dt]+")").replace("@",J)+" "+location.origin+"/zombi";try{navigator.share?await navigator.share({text:Yt}):(await navigator.clipboard.writeText(Yt),At("sh").textContent=w.copied)}catch(Le){Le.name!=="AbortError"&&open("https://wa.me/?text="+encodeURIComponent(Yt),"_blank","noopener")}},(I?[523,659,784,1047]:[300,260,220,160]).forEach((Yt,Le)=>zt(Yt,.35,I?"triangle":"sawtooth",Yt,.12,Le*.16)),cs(),Y()}let Wt=null,Pt="";function kt(){let M=new sr,w=new dn(30,58/54,.1,30),I=new xr("#fff","#998",2.2),N=new _r("#fff",2.2);N.position.set(3,5,4),M.add(I,N);let Z=new Na({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Z.setSize(116,108),Wt=le.map((st,J)=>{let Dt=oc(J,0,0);return Dt.turn.rotation.y=J===2?2.3:J===8?.9:J===11?.75:J===14?1.25:.5,M.add(Dt),w.position.set(2.1,2.9,4.6),w.lookAt(0,J===1||J===3?1.02:J===7?1.15:J===6||J===12||J===13||J===10?1:.82,0),Z.render(M,w),M.remove(Dt),Z.domElement.toDataURL()});{let st=Cd();st.rotation.y=-.5,M.add(st),Z.setSize(232,216),w.position.set(0,2,4.2),w.lookAt(0,.58,0),Z.render(M,w),Pt=Z.domElement.toDataURL()}Z.dispose(),Z.forceContextLoss&&Z.forceContextLoss()}function ne(){let M=Pe();Wt||kt(),At("shop").innerHTML=Nd().map(w=>`<button data-k="${w}"><img src="${Wt[w]}" alt=""><b>${M.tw[w]}</b><i>RM ${le[w].c[0]}</i></button>`).join("")+Ua.map(w=>cc(w)&&!Re.o.includes(w)?`<button class="lock" data-l="${w}"><img src="${Wt[w]}" alt=""><b>${M.tw[w]}</b><i><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/><rect x="1.5" y="7" width="11" height="8" rx="2" fill="#fff"/></svg>${le[w].crate?lc[wn].tag:M.sh}</i></button>`:"").join(""),At("shop").classList.add("many"),At("quit").textContent=M.quit,At("mute").textContent=As?M.soff:M.son,At("nx").textContent=M.next,[...At("cam").children].forEach((w,I)=>{w.title=M.cam[I],w.setAttribute("aria-label",M.cam[I])}),be()}let ie=1,xe=0,Zt=1;function be(){for(let M of At("spd").children){let w=+M.dataset.v;M.setAttribute("aria-pressed",w===A),M.classList.toggle("mine",_&&w===ie&&ie!==A),M.title=Pe().spd+" x"+w}}new ResizeObserver(()=>document.documentElement.style.setProperty("--tb",At("top").getBoundingClientRect().bottom+6+"px")).observe(At("top")),At("shop").addEventListener("wheel",M=>{M.deltaY&&!M.shiftKey&&(At("shop").scrollLeft+=M.deltaY,M.preventDefault())},{passive:!1}),At("shop").onclick=M=>{let w=M.target.closest("button");if(!w||!c)return;if(w.dataset.l){let N=+w.dataset.l;le[N].crate?Q(lc[wn].lk.replace("#",Pe().tw[N])):Q(Pe().lk.replace("#",Pe().tw[N]).replace("@",zn(le[N].shop))),w.blur();return}let I=+w.dataset.k;if(Se(),Ne(I)){Q(Pe().mx.replace("#",le[I].max)),m=-1,Tt(),w.blur();return}m=m===I?-1:I,Tt(),w.blur()};function Ge(){let M=Pe(),w=c.pl.get(d),I=w?Math.floor(w.m):0;At("lv").innerHTML=`<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 17L2 9a5 5 0 1 1 8-6 5 5 0 1 1 8 6z" fill="#ff5f6a"/></svg>${c.lives}`,At("lv").title=M.life,At("mn").textContent="RM "+I;let N=c.st==="prep",Z=Math.ceil(c.tm/rs);At("wv").innerHTML=`${Jt(N?c.wave+1:c.wave)}<small>/${Yh}</small>`,At("nx").hidden=!N,N&&(At("nx").textContent=`${M.next} (${Z})`);for(let Dt of At("shop").children){if(Dt.dataset.l)continue;let Yt=+Dt.dataset.k;Dt.className=(m===Yt?"on ":"")+(I<le[Yt].c[0]||Ne(Yt)?"no":"")}let st=m>=0?`${M.tw[m]}: ${M.td[m]} ${M.t1}`:c.t.length?!o&&c.wave<2?Qh?M.g1:M.g2:"":M.t0;At("tip").hidden=p!=="play"||!st,At("tip").textContent!==st&&(At("tip").textContent=st);let J=`<span style="border-color:${["#5dea6a","#ffd23f","#ff5050"][c.df]}">${M.dn[c.df]}</span>`+(_?[...c.pl.values()].filter(Dt=>!Dt.off).map(Dt=>`<span style="border-color:${ac[Dt.ix]}">${tu(Dt.n)}</span>`).join(""):"");if(At("pl")._h!==J&&(At("pl")._h=J,At("pl").innerHTML=J),v){let Dt=c.t.find(Yt=>Yt.id===v);if(!Dt)Se();else if(At("pu")){let Yt=le[Dt.k].c[Dt.lv+1];At("pu").disabled=Dt.lv>1||I<Yt}}}let Ne=M=>!!le[M].max&&c.t.filter(w=>w.k===M&&w.o===d).length>=le[M].max;function Se(){v=null,At("pan").hidden=!0,m<0&&(C.visible=!1)}function rn(M){D.get(M.id)&&(Se(),l=!0,o=!0,a=ct({x:_e(M.x),z:ve(M.y),d:t.aspect<1?11:7.5,a:r.a,e:.42}),h=1)}function qt(M){let w=Pe(),I=At("pan"),N=M.o===d,Z=le[M.k].c[M.lv+1];v=M.id,I.innerHTML=`<b>${w.tw[M.k]}</b><p>${N?w.td[M.k]:w.other+tu(c.pl.get(M.o)?.n||"")}</p>${N?`<div class="row"><button id="pu">${M.lv>1?w.max:`${w.up}<br>RM ${Z}`}</button><button id="ps">${w.sell}<br>RM ${Math.floor(M.sp*.7)}</button></div>`:""}<button id="pk">${w.look}</button>`,I.hidden=!1,At("pk").onclick=()=>rn(M),G.set(_e(M.x),1.6,ve(M.y)).project(t);let st=(G.x+1)/2*innerWidth,J=(1-G.y)/2*innerHeight;I.style.left=Math.max(6,Math.min(innerWidth-226,st-110))+"px",I.style.top=(J>220?Math.max(6,J-I.offsetHeight-24):Math.min(innerHeight-I.offsetHeight-8,J+50))+"px",C.position.set(_e(M.x),.09,ve(M.y)),C.scale.setScalar(le[M.k].r[M.lv]*2),C.visible=!0,N&&(At("pu").onclick=()=>{ii(["u",M.id]),Se()},At("ps").onclick=()=>{ii(["s",M.id]),Se()})}let an=new ba,Ce=new Dn(new O(0,1,0),0),si=new gt,$e=(M,w=0)=>{si.set(M.clientX/innerWidth*2-1,1-M.clientY/innerHeight*2),an.setFromCamera(si,t),Ce.constant=-w;let I=an.ray.intersectPlane(Ce,new O);return I?[I.x/2+(Ke-1)/2,I.z/2+(je-1)/2]:null};function bi(M){if(!c||m<0)return;let w=$e(M);if(ut.forEach((st,J)=>st.visible=!1),!w||w[0]<-.5||w[1]<-.5||w[0]>Ke-.5||w[1]>je-.5){C.visible=y.visible=!1,x=null;return}let I=Math.round(w[0]),N=Math.round(w[1]);if(!Cr(c,I,N)){let st=9;for(let J=-1;J<2;J++)for(let Dt=-1;Dt<2;Dt++)if(Cr(c,I+J,N+Dt)){let Yt=(I+J-w[0])**2+(N+Dt-w[1])**2;Yt<st&&Yt<.95&&(st=Yt,x=[I+J,N+Dt])}st<9&&([I,N]=x)}let Z=Cr(c,I,N);x=Z?[I,N]:null,y.material.color.set(Z?"#5dff7a":"#ff4d4d"),y.position.set(_e(I),.1,ve(N)),y.visible=!0,C.visible=Z,Z&&(C.position.set(_e(I),.09,ve(N)),C.scale.setScalar(le[m].r[0]*2),ut[m].position.set(_e(I),0,ve(N)),ut[m].visible=!0)}let yn=At("c"),on=0,Me=new Map,Oe=null,ln=!1,Ue=0,Ye=()=>{let[M,w]=[...Me.values()];return{x:(M.x+w.x)/2,y:(M.y+w.y)/2,d:Math.max(20,Math.hypot(M.x-w.x,M.y-w.y)),r:Math.atan2(w.y-M.y,w.x-M.x)}},cn=(M,w)=>$e({clientX:M,clientY:w}),za=(M,w,I,N)=>{let Z=cn(M,w),st=cn(I,N);Z&&st&&(r.x+=Math.max(-4,Math.min(4,(Z[0]-st[0])*2)),r.z+=Math.max(-4,Math.min(4,(Z[1]-st[1])*2)))},nu=(M,w,I)=>{let N=cn(w,I);r.d*=M,Qt(r),ct(r),ot(r);let Z=cn(w,I);N&&Z&&(r.x+=(N[0]-Z[0])*2,r.z+=(N[1]-Z[1])*2)},Ha=()=>{ct(r),ot(r),o=!0,a=null};yn.addEventListener("pointerdown",M=>{if(!(p!=="play"||!c)){M.preventDefault();try{yn.setPointerCapture(M.pointerId)}catch{}if(Me.set(M.pointerId,{x:M.clientX,y:M.clientY}),h=0,Se(),Me.size>1){ln=!0,on=0,Oe=Ye(),m>=0&&Tt();return}ln=!1,Ue=M.button,on=Ue===0?1:0,Oe={x:M.clientX,y:M.clientY,go:!1},m>=0&&on&&bi(M)}}),yn.addEventListener("pointermove",M=>{if(p!=="play")return;let w=Me.get(M.pointerId);if(!w){m>=0&&M.pointerType==="mouse"&&bi(M);return}let I=w.x,N=w.y;if(w.x=M.clientX,w.y=M.clientY,Me.size===2){let Z=Ye(),st=Oe;if(Oe=Z,!st||st.r===void 0)return;nu(st.d/Z.d,Z.x,Z.y);let J=Z.r-st.r;J=Math.atan2(Math.sin(J),Math.cos(J));let Dt=cn(Z.x,Z.y);if(r.a+=J,Dt){let Le=_e(Dt[0]),Hn=ve(Dt[1]),Si=Math.cos(J),Gi=Math.sin(J),us=r.x-Le,Ga=r.z-Hn;r.x=Le+us*Si+Ga*Gi,r.z=Hn-us*Gi+Ga*Si}let Yt=Z.y-st.y;Math.abs(Yt)>.4&&(l=!0,r.e+=Yt*.0075),Ha();return}if(!ln){if(Ue===2||Ue===1){r.a-=(M.clientX-I)*.008,r.e+=(M.clientY-N)*.006,l=!0,Ha();return}if(m>=0){bi(M);return}!Oe.go&&Math.hypot(M.clientX-Oe.x,M.clientY-Oe.y)>(M.pointerType==="mouse"?6:12)&&(Oe.go=!0,on=0),Oe.go&&(za(I,N,M.clientX,M.clientY),Ha())}});let iu=M=>{Me.delete(M.pointerId),Me.size<2&&(Oe=Me.size?{go:!0}:null)};yn.addEventListener("wheel",M=>{p==="play"&&(M.preventDefault(),Se(),nu(Math.exp(Math.max(-60,Math.min(60,M.deltaY))*.0022),M.clientX,M.clientY),Ha())},{passive:!1}),yn.addEventListener("contextmenu",M=>M.preventDefault());for(let M of["gesturestart","gesturechange"])addEventListener(M,w=>w.preventDefault());addEventListener("pointercancel",M=>{iu(M),on=0}),addEventListener("pointerup",M=>{if(iu(M),ln){Me.size||(ln=!1),on=0;return}if(!on||M.target!==yn){on=0;return}if(on=0,p!=="play"||!c)return;{let J=m>=0&&$e(M,.5),Dt=J&&c.occ.get(Math.round(J[0])+","+Math.round(J[1]));if(Dt){m=-1,Tt(),qt(Dt);return}}if(m>=0){if(Ne(m)){Q(Pe().mx.replace("#",le[m].max)),m=-1,Tt();return}if(bi(M),!x){Q(Pe().bad);return}let J=c.pl.get(d);if(!J||J.m<le[m].c[0]){Q(Pe().poor),zt(140,.15,"square",100,.08);return}ii(["b",m,...x]),_?J.m<le[m].c[0]*2&&(m=-1):J.m<le[m].c[0]&&(m=-1),Tt();return}let w=null,I=34**2,N=Qh?44**2:30**2;for(let J of c.z){let[Dt,Yt]=as(c.P,J.d);G.set(_e(Dt),.8*Ui[J.k].z,ve(Yt)).project(t);let Le=((G.x+1)/2*innerWidth-M.clientX)**2+((1-G.y)/2*innerHeight-M.clientY)**2;Le<N&&(!w||Le<I)&&(I=Le,w=J)}let Z=$e(M,.5),st=Z&&c.occ.get(Math.round(Z[0])+","+Math.round(Z[1]));if(st&&(!w||I>18**2)){qt(st);return}w&&(ii(["h",w.id]),zt(330,.08,"triangle",200,.06))}),At("cam").onclick=M=>{let w=M.target.closest("button");if(!w)return;let I=w.dataset.c;I==="f"?It():I==="h"?bt?Kt(!1):j():ge(N=>{I==="+"&&(N.d*=.72),I==="-"&&(N.d*=1.38),I==="r"&&(N.a+=Math.PI/4),I==="t"&&(l=!0,N.e=N.e>1.05?.8:N.e>.6?.38:1.27)}),w.blur()},addEventListener("keydown",M=>{if(M.target.tagName==="INPUT"||p!=="play")return;let w={q:Z=>Z.a+=.4,e:Z=>Z.a-=.4,"+":Z=>Z.d*=.8,"=":Z=>Z.d*=.8,"-":Z=>Z.d*=1.25,t:Z=>{l=!0,Z.e=Z.e>1.05?.8:Z.e>.6?.38:1.27}}[M.key.toLowerCase()];if(w)return ge(w);if(M.key==="0")return j();let I=+M.key,N=Nd();I>=1&&I<=N.length?(m=m===N[I-1]?-1:N[I-1],Se(),Tt()):M.key==="Escape"?(m=-1,Se(),Tt()):M.key===" "&&M.target.tagName!=="BUTTON"&&(M.preventDefault(),ii(["n"]))}),At("nx").onclick=M=>{ii(["n"]),M.currentTarget.blur()},At("spd").onclick=M=>{let w=M.target.closest("button");if(!w)return;let I=+w.dataset.v;w.blur(),_?(ie=I,ni({t:"sp",v:I}),I!==A&&(xe=I)):A=Zt=I,be()},At("quit").onclick=()=>Yn(),At("mute").onclick=M=>{As=!As,Tn("siap-mute",As?"1":"0"),M.currentTarget.textContent=As?Pe().soff:Pe().son,M.currentTarget.blur()};function Is(M){let w=Pe();document.documentElement.lang=wn==="zh"?"zh-Hans":wn,At("start").innerHTML=`<nav aria-label="Language">${[["zh","\u4E2D\u6587"],["en","English"],["ms","Melayu"]].map(([Z,st])=>`<button data-l="${Z}" aria-pressed="${Z===wn}">${st}</button>`).join("")}</nav><h1>Zombi, Boss!</h1><div class="ln"><p class="onl"></p><button type="button" id="wb">${w.sh}: ${zn(Re.c)}</button></div><p class="sub"><b>${w.sub}</b></p>${M?`<p role="alert"><b>${M}</b></p>`:""}<form id="f"><label for="nick">${w.nm}</label><input id="nick" maxlength="10" autocomplete="off" placeholder="${w.ph}"><span class="lb">${w.mp}</span><div class="trk maps">${w.map.map((Z,st)=>`<button type="button" data-n="${st}" aria-pressed="${st===Bi}">${Z}<small></small></button>`).join("")}</div><span class="lb">${w.dl}</span><div class="trk lvl">${w.dn.map((Z,st)=>`<button type="button" data-d="${st}" aria-pressed="${st===Lr}">${Z}<small>${w.dw.replace("#",Rr[st].win.toLocaleString("en-MY"))}</small><em hidden></em></button>`).join("")}</div><div class="row"><button class="go">${w.co}</button><button type="button" id="so">${w.solo}</button></div></form><p class="sm"><b>${w.how}</b></p><p class="sm">${w.info}</p>`,At("nick").value=vn,At("wb").onclick=()=>{I(),$()},At("start").querySelector(".lvl").onclick=Z=>{let st=Z.target.closest("button");st&&(Lr=+st.dataset.d,Tn("zombi-level",Lr),st.parentNode.querySelectorAll("button").forEach(J=>J.setAttribute("aria-pressed",J===st)))},Hi.refresh(),zi();let I=()=>{vn=At("nick").value.trim(),Tn("qs-nick",vn)},N=()=>{I(),vn||(vn="Jiran"+Math.floor(10+Math.random()*90))};At("start").querySelector("nav").onclick=Z=>{let st=Z.target.closest("button");st&&(I(),wn=st.dataset.l,Tn("qs-lang",wn),fe(Bi),Is())},At("start").querySelector(".maps").onclick=Z=>{let st=Z.target.closest("button");st&&(I(),Bi=+st.dataset.n,fe(Bi),Is())},At("f").onsubmit=Z=>{Z.preventDefault(),N(),At("nick").blur(),Nr()},At("so").onclick=()=>{N(),Ve()}}let uc=new mn;function Fd(M){let w=[0,0,0,0,0],I=0,N=0;uc.copy(t.quaternion);for(let J of c.z){if(I>=lt*2-2)break;let Dt=J.pd+(J.d-J.pd)*M,[Yt,Le,Hn,Si]=as(c.P,Math.max(0,Dt)),Gi=Ui[J.k].z*(J.k===4?.86:.98),us=Dt*(J.k===1?9:7)/Ui[J.k].z+J.id,Ga=J.stun>0,ru=_e(Yt-Si*J.o*.5),au=ve(Le+Hn*J.o*.5),Bd=Math.atan2(Hn,Si),kd=Math.abs(Math.sin(us))*.07*Gi,zd=J.ice>0?0:Ga?Math.sin(S*30)*.12:Math.sin(us)*.09;k.position.set(ru,kd,au),k.rotation.set(.1,Bd,zd,"YXZ"),k.scale.setScalar(Gi),k.updateMatrix(),yt[J.k].setMatrixAt(w[J.k],k.matrix),yt[J.k].setColorAt(w[J.k]++,nt.set(J.ice>0?"#7fd4ff":J.hit?"#ff7a7a":J.slow?"#e0b27a":"#ffffff"));let ou=k.matrix.clone();for(let ri of[-1,1])k.position.set(ri*.13,.56,0),k.rotation.set(Math.sin(us)*.7*ri,0,0),k.scale.setScalar(1),k.updateMatrix(),Gt.setMatrixAt(I,k.matrix.premultiply(ou)),k.position.set(ri*(J.k===2?.44:J.k===4?.4:.28),1.08,.04),k.rotation.set(-1.45+Math.sin(us*.7+ri)*.22,0,ri*.12),k.scale.setScalar(J.k===2?1.5:1),k.updateMatrix(),V.setMatrixAt(I++,k.matrix.premultiply(ou));if(J.hp<J.mx||J.k===4){let ri=Math.max(0,J.hp/J.mx),fc=J.k===4?1.9:.9;for(let Va of[0,1])k.position.set(ru,Gi*2.05+.12,au),k.quaternion.copy(uc),k.scale.set(Va?fc*ri:fc+.08,Va?.1:.18,1),Va&&(G.set(-(fc*(1-ri))/2,0,.01).applyQuaternion(uc),k.position.add(G)),k.updateMatrix(),ht.setMatrixAt(N,k.matrix),ht.setColorAt(N++,nt.set(Va?ri>.5?"#5dea6a":ri>.25?"#ffd23f":"#ff5050":"#14263a"))}}yt.forEach((J,Dt)=>{J.count=w[Dt],J.instanceMatrix.needsUpdate=!0,J.instanceColor.needsUpdate=!0}),Gt.count=V.count=I,Gt.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=!0,ht.count=N,ht.instanceMatrix.needsUpdate=ht.instanceColor.needsUpdate=!0;let Z=_t.map(()=>0);for(let J of c.p){let Dt=J.k;if(Z[Dt]>=60)continue;let Yt=Math.min(1,(J.a+M)/J.n),Le=Dt===12?2.2:Dt===2?3.2:Dt===8?3.6:Dt===5?0:.5,Hn=Dt===5?5:1.15;k.position.set(_e(J.x+(J.tx-J.x)*Yt),Hn+(.6-Hn)*Yt+Math.sin(Yt*Math.PI)*Le,ve(J.y+(J.ty-J.y)*Yt)),k.rotation.set(S*(Dt===0?16:6),S*9,0),k.scale.setScalar(Dt===2?.75+J.l*.15:Dt===8?1.5+J.l*.25:Dt===5?1.1:Dt===1?.9:Dt===12?1.5:1.15),k.updateMatrix(),_t[Dt].setMatrixAt(Z[Dt]++,k.matrix)}_t.forEach((J,Dt)=>{J.count=Z[Dt],J.instanceMatrix.needsUpdate=!0});let st=0;for(let J of c.tp){if(st>=30)break;let Dt=J.pd+(J.d-J.pd)*M,[Yt,Le,Hn,Si]=as(c.P,Math.max(0,Dt));k.position.set(_e(Yt),Math.abs(Math.sin(S*16))*.16,ve(Le)),k.rotation.set(Math.sin(S*16)*.14,Math.atan2(-Hn,-Si),0,"YXZ"),k.scale.setScalar(1.15+J.l*.2),k.updateMatrix(),xt.setMatrixAt(st++,k.matrix),!Oi&&Math.random()<.35&&jt(_e(Yt),.15,ve(Le),1,["#e9e4d8","#c9ccd0"],1.5,2,.8)}xt.count=st,xt.instanceMatrix.needsUpdate=!0}function Od(M){for(let w of c.t){let I=D.get(w.id);if(!I)continue;let N=S-(I.shot??-9),Z=Math.min(1,(S-I.born)*5);if(I.scale.setScalar(.92*(Z<1?.4+Z*.75-Math.max(0,Z-.8)*.75:1)),(w.k<3||w.k===6||w.k===8||w.k===10||w.k===12)&&w.tx!==void 0){let J=Math.atan2(w.tx-w.x,w.ty-w.y)-I.turn.rotation.y;J=Math.atan2(Math.sin(J),Math.cos(J)),I.turn.rotation.y+=J*Math.min(1,M*12)}if(I.swing&&(I.swing.rotation.x=N<.25?-.9+N*9:-.9+Math.max(0,1.35-(N-.25)*4)),I.drum&&(I.drum.rotation.x=N<.3?.25-N*.8:Math.sin(S*2+w.id)*.05),I.arm&&(I.arm.rotation.x=N<.18?-N*9:-Math.max(0,1.6-(N-.18)*2.2),I.ammo.visible=N>.9),I.roti){I.roti.rotation.y+=M*(N<.6?22:5);let st=N<.5?Math.sin(N/.5*Math.PI):0;I.roti.scale.setScalar((1+w.lv*.12)*(1+st*(le[3].r[w.lv]*2/.62-1)*.9)),I.roti.position.y=1.86-st*1.1}if(I.tap){I.tap.visible=N>1.6,I.tap.position.y=Math.abs(Math.sin(S*2.2+w.id))*.05;let st=N-1.6;st<.3?I.tap.scale.setScalar(Math.max(.1,st/.3)):I.tap.scale.setScalar(1),I.turn.rotation.y=Math.sin(S*.5+w.id)*.5+.3}if(I.cup&&(I.cup.rotation.y=S*.9+w.id,I.cup.position.y=1.3+Math.sin(S*2+w.id)*.05+(N<.4?Math.sin(N/.4*Math.PI)*.35:0),!Oi&&Math.random()<M*2&&jt(_e(w.x),1.7,ve(w.y)-.1,1,["#fff","#e9e4d8"],.3,1.6,.6)),I.cat){let st=N<.5?Math.sin(N/.5*Math.PI):0,J=w.tx===void 0?0:Math.hypot(w.tx-w.x,w.ty-w.y)*2/(.92*(1+w.lv*.07));I.cat.position.set(0,.8+st*.9-st*st*.9,st*J),I.cat.rotation.x=N<.5?-.5+N*2.4:Math.sin(S*2+w.id)*.04}if(I.lion){let st=N<.7?Math.abs(Math.sin(N/.35*Math.PI)):0;I.lion.position.y=.34+st*.6+Math.abs(Math.sin(S*3+w.id))*.05,I.lion.rotation.set(-st*.45,0,Math.sin(S*3+w.id)*.07),I.turn.rotation.y+=M*(N<.7?6:.5)}I.ice&&I.ice.scale.setScalar((1+w.lv*.12)*(1+(N<.35?Math.sin(N/.35*Math.PI)*.3:Math.sin(S*2+w.id)*.015))),I.fan&&(I.fan.rotation.x=Math.sin(S*14)*.35,!Oi&&Math.random()<M*5&&jt(_e(w.x)+(Math.random()-.5)*.8,1,ve(w.y)+.3,1,["#ffb04a","#ff6a1f","#c9ccd0"],.6,1.6,.7)),I.cloud&&(I.cloud.position.y=2.15+Math.sin(S*2+w.id)*.08-(N<.3?.18:0)),I.gun&&(I.gun.position.z=.05-(N<.4?(.4-N)*.9:0),I.ammo.visible=N>.8),I.horn&&(I.horn.scale.setScalar(1+(N<.5?Math.abs(Math.sin(N*24))*.4:0)),I.turn.rotation.y=Math.sin(S*.6+w.id)*.5)}}function su(M){requestAnimationFrame(su);let w=Math.min(.5,(M-T)/1e3||.016);T=M,S+=w,document.hidden||(F+=w,++L===80&&(F/80>.03&&u>.8&&(u=Math.max(.8,u*.8),Y(),u<1.1&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&n.shadow.map.dispose(),n.shadow.map=null)),F=L=0)),c&&p==="play"&&(c.st==="win"||c.st==="over"?(c.fin=(c.fin||0)+w)>1.1&&Nt():Ba(w),Ge()),c&&(Fd(Math.min(1,P)),Od(w));for(let I=0;I<Et;I++){let N=ce[I];N&&N.a>0?(N.a-=w,N.vy-=12*w,N.x+=N.vx*w,N.y=Math.max(.06,N.y+N.vy*w),N.z+=N.vz*w,k.position.set(N.x,N.y,N.z),k.rotation.set(N.a*9,N.a*7,0),k.scale.setScalar(Math.max(.01,Math.min(1,N.a*3)*N.s))):k.scale.setScalar(0),k.updateMatrix(),U.setMatrixAt(I,k.matrix)}if(U.instanceMatrix.needsUpdate=!0,h&&!Oi){let I=w*.55;r.a+=I,a?a.a+=I:ot(r)}if(a){let I=1-Math.exp(-w*9),N=0;for(let Z of["x","z","d","a","e"]){let st=(a[Z]-r[Z])*I;r[Z]+=st,N+=Math.abs(st)}ot(r),N<.002&&(a=null)}if(f.sign.scale.set(5.6,1.4,1).multiplyScalar(Math.max(.34,Math.min(1,r.d/s.d))),f.tick(S),Xt(w),et*=Math.exp(-w*7),et>.01&&!Oi){let I=t.position.clone();t.position.x+=(Math.random()-.5)*et*.5,t.position.y+=(Math.random()-.5)*et*.5,os.render(i,t),t.position.copy(I)}else os.render(i,t)}fe(Bi),Is(),cs(),Y(),Dr(),requestAnimationFrame(su)}})();
