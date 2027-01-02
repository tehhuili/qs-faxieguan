(()=>{var Pu=0,zc=1,Lu=2;var ls=1,Du=2,or=3,Gi=0,fn=1,_n=2,cs=0,lr=1,cr=2,Hc=3,Gc=4,Nu=5;var hs=100,Uu=101,Fu=102,Ou=103,Bu=104,ku=200,zu=201,Hu=202,Gu=203,Vc=204,Wc=205,Vu=206,Wu=207,Xu=208,qu=209,Yu=210,$u=211,Zu=212,Ju=213,Ku=214,mo=0,go=1,xo=2,Bs=3,_o=4,vo=5,yo=6,Mo=7,Ko=0,ju=1,Qu=2,si=0,Xc=1,qc=2,Yc=3,$c=4,Zc=5,Jc=6,Kc=7;var jc=300,Mi=301,Vi=302,da=303,pa=304,ss=1e3,jn=1001,bo=1002,He=1003,jo=1004;var Qc=1005;var xn=1006,tf=1007;var us=1008;var Sn=1009,th=1010,eh=1011,hr=1012,Qo=1013,Vn=1014,vn=1015,Wn=1016,tl=1017,el=1018,fs=1020,nh=35902,ih=35899,sh=1021,rh=1022,Xn=1023,ei=1026,ri=1027,nl=1028,il=1029,Wi=1030,sl=1031;var rl=1033,ma=33776,ga=33777,xa=33778,_a=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,va=37490,ml=37491,gl=37808,xl=37809,_l=37810,vl=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,El=37816,wl=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Nl=36284,ya=36285,Ul=36286;var Br=2300,So=2301,uo=2302,Rc=2303,Cc=2400,Ic=2401,Pc=2402;var ef=3200;var Fl=0,nf=1,bi="",nn="srgb",kr="srgb-linear",zr="linear",De="srgb";var fo=7680;var sf=519,rf=512,af=513,of=514,ah=515,lf=516,cf=517,oh=518,lh=519,ch=35044;var hh="300 es",Un=2e3,ks=2001;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=zs("canvas");return i.style.display="block",i}var Xh={},Hs=null;function Hr(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=uf(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=uf(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Xh||(Xh[t]=!0,oe(...i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df={[mo]:mo,[xo]:yo,[_o]:_o,[Bs]:vo,[go]:go,[yo]:xo,[Mo]:Mo,[vo]:Bs},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,Eo=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function wd(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gh=class gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;var pt=gh,hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xh=class xh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xh.prototype.isVector3=!0;var U=xh,nc=new U,qh=new hn,_h=class _h{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],T=s[4],b=s[7],C=s[2],E=s[5],x=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*g+o*T+l*E,r[6]=a*m+o*b+l*x,r[1]=c*v+u*_+h*C,r[4]=c*g+u*T+h*E,r[7]=c*m+u*b+h*x,r[2]=f*v+d*_+p*C,r[5]=f*g+d*T+p*E,r[8]=f*m+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_h.prototype.isMatrix3=!0;var ue=_h,ic=new ue,Yh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var be=Td();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=zs("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ad=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Rd=0,rc=new U,un=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=xn,a=us,o=Xn,l=Sn,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Xi(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ss:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ss:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=jc;un.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,C=(m+1)/2,E=(u+f)/4,x=(h+v)/4,w=(p+g)/4;return T>b&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var Fe=vh,To=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jo=class Jo{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Id)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ci.crossVectors(n,wn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ci.crossVectors(n,wn)),Ci.normalize(),Na.crossVectors(wn,Ci),s[0]=Ci.x,s[4]=Na.x,s[8]=wn.x,s[1]=Ci.y,s[5]=Na.y,s[9]=wn.y,s[2]=Ci.z,s[6]=Na.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],T=n[7],b=n[11],C=n[15],E=s[0],x=s[4],w=s[8],N=s[12],I=s[1],k=s[5],W=s[9],O=s[13],G=s[2],B=s[6],Q=s[10],Y=s[14],rt=s[3],J=s[7],lt=s[11],vt=s[15];return r[0]=a*E+o*I+l*G+c*rt,r[4]=a*x+o*k+l*B+c*J,r[8]=a*w+o*W+l*Q+c*lt,r[12]=a*N+o*O+l*Y+c*vt,r[1]=u*E+h*I+f*G+d*rt,r[5]=u*x+h*k+f*B+d*J,r[9]=u*w+h*W+f*Q+d*lt,r[13]=u*N+h*O+f*Y+d*vt,r[2]=p*E+v*I+g*G+m*rt,r[6]=p*x+v*k+g*B+m*J,r[10]=p*w+v*W+g*Q+m*lt,r[14]=p*N+v*O+g*Y+m*vt,r[3]=_*E+T*I+b*G+C*rt,r[7]=_*x+T*k+b*B+C*J,r[11]=_*w+T*W+b*Q+C*lt,r[15]=_*N+T*O+b*Y+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*f,T=o*d-c*h,b=o*f-l*h,C=a*d-c*u,E=a*f-l*u,x=a*h-o*u;return e*(v*_-g*T+m*b)-n*(p*_-g*C+m*E)+s*(p*T-v*C+m*x)-r*(p*b-v*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,T=e*l-s*a,b=e*c-r*a,C=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=u*v-h*p,N=u*g-f*p,I=u*m-d*p,k=h*g-f*v,W=h*m-d*v,O=f*m-d*g,G=_*O-T*W+b*k+C*I-E*N+x*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/G;return t[0]=(o*O-l*W+c*k)*B,t[1]=(s*W-n*O-r*k)*B,t[2]=(v*x-g*E+m*C)*B,t[3]=(f*E-h*x-d*C)*B,t[4]=(l*I-a*O-c*N)*B,t[5]=(e*O-s*I+r*N)*B,t[6]=(g*b-p*x-m*T)*B,t[7]=(u*x-f*b+d*T)*B,t[8]=(a*W-o*I+c*w)*B,t[9]=(n*I-e*W-r*w)*B,t[10]=(p*E-v*b+m*_)*B,t[11]=(h*b-u*E-d*_)*B,t[12]=(o*N-a*k-l*w)*B,t[13]=(e*k-n*N+s*w)*B,t[14]=(v*T-p*C-g*_)*B,t[15]=(u*C-h*T+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,g=a*h,m=o*h,_=l*c,T=l*u,b=l*h,C=n.x,E=n.y,x=n.z;return s[0]=(1-(v+m))*C,s[1]=(d+b)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+T)*x,s[9]=(g-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,h=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Un)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ks)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jo.prototype.isMatrix4=!0;var Te=Jo,vs=new U,Bn=new Te,Cd=new U(0,0,0),Id=new U(1,1,1),Ci=new U,Na=new U,wn=new U,Zh=new Te,Jh=new hn,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,Kh=new U,ys=new hn,di=new Te,Ua=new U,Tr=new U,Ld=new U,Dd=new hn,jh=new U(1,0,0),Qh=new U(0,1,0),tu=new U(0,0,1),eu={type:"added"},Nd={type:"removed"},Ms={type:"childadded",child:null},ac={type:"childremoved",child:null},oc=!0,lc=!0,Ze=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Cn,n=new hn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ue}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Tr,Ua,this.up):di.lookAt(Ua,Tr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(di),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=t}};Ze.DEFAULT_UP=new U(0,1,0);var $e=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=wd(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=cc(a,r,t+1/3),this.g=cc(a,r,t),this.b=cc(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return be.workingToColorSpace(on.copy(this),t),Math.round(ve(on.r*255,0,255))*65536+Math.round(ve(on.g*255,0,255))*256+Math.round(ve(on.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=nn){be.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Qi),kn.s===0&&(kn.h=Qi.h),Qi.s===0&&(Qi.h=kn.h);let n=ec(kn.h,Qi.h,e),s=ec(kn.s,Qi.s,e),r=ec(kn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new fe;fe.NAMES=gf;var Xs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new U,pi=new U,hc=new U,mi=new U,bs=new U,Ss=new U,nu=new U,uc=new U,fc=new U,dc=new U,pc=new Fe,mc=new Fe,gc=new Fe,qs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),pi.subVectors(n,e),hc.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(hc),c=pi.dot(pi),u=pi.dot(hc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),pi.subVectors(t,e),zn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Ss.subVectors(r,n),uc.subVectors(t,n);let l=bs.dot(uc),c=Ss.dot(uc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let u=bs.dot(fc),h=Ss.dot(fc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(bs,a);dc.subVectors(t,r);let d=bs.dot(dc),p=Ss.dot(dc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ss,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return nu.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(nu,o);let m=1/(g+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ii=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Oa.subVectors(this.max,Ar),Es.subVectors(t.a,Ar),ws.subVectors(t.b,Ar),Ts.subVectors(t.c,Ar),!xc(Fd,Es,ws,Ts,Oa)))return!1;Ii.subVectors(ws,Es),Pi.subVectors(Ts,ws),ts.subVectors(Es,Ts);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ts.z,ts.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ts.z,0,-ts.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ts.y,ts.x,0];return xc(e,Es,ws,Ts,Oa)?(Ba.crossVectors(Ii,Pi),e=[Ba.x,Ba.y,Ba.z],xc(e,Es,ws,Ts,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new U,new U,new U,new U,new U,new U,new U,new U],Hn=new U,Fa=new ii,Es=new U,ws=new U,Ts=new U,Ii=new U,Pi=new U,ts=new U,Ar=new U,Oa=new U,Ba=new U,es=new U,Fd=[1,0,0,0,1,0,0,0,1];function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ye=new U,ka=new pt,Od=0,cn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var Ys=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bd=new ii,Rr=new U,_c=new U,Di=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(_c)),this.expandByPoint(Rr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kd=0,Nn=new Te,vc=new Ze,As=new U,Tn=new ii,Cr=new ii,Jn=new U,za=new U,Ha=new U,Ge=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?$s:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Tn.min),Ha.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(Tn.min,Cr.min),Ha.addVectors(Tn.max,Cr.max),Tn.expandByPoint(za),Tn.expandByPoint(Ha)):(Tn.expandByPoint(Cr.min),Tn.expandByPoint(Cr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Jn.add(As)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new U,l[N]=new U;let u=new U,h=new U,f=new U,d=new pt,p=new pt,v=new pt,g=new U,m=new U;function _(N,I,k){c[N]=c[I]=c[k]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,k),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,I),v.fromBufferAttribute(r,k),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let W=1/(p.x*v.y-v.x*p.y);isFinite(W)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(W),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(W),o[N].add(g),o[I].add(g),o[k].add(g),l[N].add(m),l[I].add(m),l[k].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,I=T.length;N<I;++N){let k=T[N],W=k.start,O=k.count;for(let G=W,B=Math.min(t.count,W+O);G<B;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new U,C=new U,E=new U,x=new U;function w(N){E.fromBufferAttribute(s,N),x.copy(E);let I=o[N];b.copy(I),b.sub(E.multiplyScalar(E.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),C.crossVectors(x,I);let W=C.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,W)}for(let N=0,I=n.count;N<I;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new cn(f,u,h)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=iu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=iu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function iu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new U,Zs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.data.array)}},yc=new U,zd=new U,Hd=new ue,An=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gd=0,vi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=lr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Wc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,Ir=new U,Cs=new U,Is=new U,Ps=new pt,Pr=new pt,xf=new Te,Ga=new U,Lr=new U,Va=new U,su=new pt,Mc=new pt,ru=new pt,Js=class extends Ze{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vr(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Zs(n,3,0,!1)),Rs.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wa(Ga.set(-.5,-.5,0),Is,a,Cs,s,r),Wa(Lr.set(.5,-.5,0),Is,a,Cs,s,r),Wa(Va.set(.5,.5,0),Is,a,Cs,s,r),su.set(0,0),Mc.set(1,0),ru.set(1,1);let o=t.ray.intersectTriangle(Ga,Lr,Va,!1,Ir);if(o===null&&(Wa(Lr.set(-.5,.5,0),Is,a,Cs,s,r),Mc.set(0,1),o=t.ray.intersectTriangle(Ga,Va,Lr,!1,Ir),o===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:qs.getInterpolation(Ir,Ga,Lr,Va,su,Mc,ru,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Wa(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Ps.x-s*Ps.y,Pr.y=s*Ps.x+r*Ps.y):Pr.copy(Ps),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(xf)}var xi=new U,bc=new U,Xa=new U,qa=new U,Wr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bc).addScaledVector(Xa,f),d}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,T=n.z-a.z,b=Math.abs(l),C=Math.abs(c),E=Math.abs(u),x,w,N,I,k,W,O,G,B,Q,Y,rt;if(b>=C&&b>=E?(N=l,W=h,B=p,rt=m,l>=0?(x=c,w=u,I=f,k=d,O=v,G=g,Q=_,Y=T):(x=u,w=c,I=d,k=f,O=g,G=v,Q=T,Y=_)):C>=E?(N=c,W=f,B=v,rt=_,c>=0?(x=u,w=l,I=d,k=h,O=g,G=p,Q=T,Y=m):(x=l,w=u,I=h,k=d,O=p,G=g,Q=m,Y=T)):(N=u,W=d,B=g,rt=T,u>=0?(x=l,w=c,I=h,k=f,O=p,G=v,Q=m,Y=_):(x=c,w=l,I=f,k=h,O=v,G=p,Q=_,Y=m)),N===0)return null;let J=x/N,lt=w/N,vt=1/N,Nt=I-J*W,ne=k-lt*W,K=O-J*B,At=G-lt*B,kt=Q-J*rt,Zt=Y-lt*rt,wt=kt*At-Zt*K,Qt=Nt*Zt-ne*kt,Le=K*ne-At*Nt;if(s){if(wt<0||Qt<0||Le<0)return null}else if((wt<0||Qt<0||Le<0)&&(wt>0||Qt>0||Le>0))return null;let jt=wt+Qt+Le;if(jt===0)return null;let de=vt*(wt*W+Qt*B+Le*rt);return(jt>0?de<0:de>0)?null:this.at(de/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new Te,ns=new Wr,Ya=new Di,ou=new U,$a=new U,Za=new U,Ja=new U,lu=new U,cu=new U,hu=new U,Ka=new pt,ja=new pt,Qa=new pt,Sc=new Fe,to=new Fe,uu=new U,eo=new U,Oe=class extends Ze{constructor(t=new Ge,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Sc.fromBufferAttribute(a[c],e),o?to.addScaledVector(Sc,h):to.addScaledVector(Sc.sub(n),h))}n.add(to)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Ya.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ya,ou)===null||ns.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(au.copy(r).invert(),ns.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,C=T;b<C;b+=3){let E=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=no(this,m,t,n,c,u,h,E,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=no(this,a,t,n,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,C=T;b<C;b+=3){let E=b,x=b+1,w=b+2;s=no(this,m,t,n,c,u,h,E,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,T=g+1,b=g+2;s=no(this,a,t,n,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Vd(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ja);let u=Vd(i,t,e,n,$a,Za,Ja,uu);if(u){let h=new U;qs.getBarycoord(uu,$a,Za,Ja,h),s&&(i.getVertexAttribute("uv",o,Ka),i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",c,Qa),u.uv=new pt().addScaledVector(Ka,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),r&&(i.getVertexAttribute("uv1",o,Ka),i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",c,Qa),u.uv1=new pt().addScaledVector(Ka,h.x).addScaledVector(ja,h.y).addScaledVector(Qa,h.z)),a&&(i.getVertexAttribute("normal",o,lu),i.getVertexAttribute("normal",l,cu),i.getVertexAttribute("normal",c,hu),u.normal=new U().addScaledVector(lu,h.x).addScaledVector(cu,h.y).addScaledVector(hu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};qs.getNormal($a,Za,Ja,f.normal),u.face=f,u.barycoord=h}return u}var Xr=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,u=He,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Te,fu=new Te,io=[],du=new ii,Wd=new Te,Dr=new Oe,Nr=new Di,en=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),du.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Nr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),fu.multiplyMatrices(n,Ls),Dr.matrixWorld=fu,Dr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,e.push(l)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,nl,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Di,Xd=new pt(.5,.5),so=new U,Ni=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],T=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,d-u,m-p,C-_).normalize(),s[1].setComponents(c+a,d+u,m+p,C+_).normalize(),s[2].setComponents(c+o,d+h,m+v,C+T).normalize(),s[3].setComponents(c-o,d-h,m-v,C-T).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,d-f,m-g,C-b).normalize();else if(s[4].setComponents(c-l,d-f,m-g,C-b).normalize(),e===Un)s[5].setComponents(c+l,d+f,m+g,C+b).normalize();else if(e===ks)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Xd.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new Te,Ro=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qr=class extends un{constructor(t=[],e=Mi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},js=class extends un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends un{constructor(t,e,n=Vn,s,r,a,o=He,l=He,c,u=ei,h=1){if(u!==ei&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends yi{constructor(t,e=Vn,n=Mi,s,r,a=He,o=He,l,c=ei){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2));function p(v,g,m,_,T,b,C,E,x,w,N){let I=b/x,k=C/w,W=b/2,O=C/2,G=E/2,B=x+1,Q=w+1,Y=0,rt=0,J=new U;for(let lt=0;lt<Q;lt++){let vt=lt*k-O;for(let Nt=0;Nt<B;Nt++){let ne=Nt*I-W;J[v]=ne*_,J[g]=vt*T,J[m]=G,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=E>0?1:-1,u.push(J.x,J.y,J.z),h.push(Nt/x),h.push(1-lt/w),Y+=1}}for(let lt=0;lt<w;lt++)for(let vt=0;vt<x;vt++){let Nt=f+vt+B*lt,ne=f+vt+B*(lt+1),K=f+(vt+1)+B*(lt+1),At=f+(vt+1)+B*lt;l.push(Nt,ne,At),l.push(ne,K,At),rt+=6}o.addGroup(d,rt,N),d+=rt,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ui=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},as=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function _(){let b=new U,C=new U,E=0,x=(e-t)/n;for(let w=0;w<=r;w++){let N=[],I=w/r,k=I*(e-t)+t;for(let W=0;W<=s;W++){let O=W/s,G=O*l+o,B=Math.sin(G),Q=Math.cos(G);C.x=k*B,C.y=-I*n+g,C.z=k*Q,h.push(C.x,C.y,C.z),b.set(B,x,Q).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-I),N.push(p++)}v.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let I=v[N][w],k=v[N+1][w],W=v[N+1][w+1],O=v[N][w+1];(t>0||N!==0)&&(u.push(I,k,O),E+=3),(e>0||N!==r-1)&&(u.push(k,W,O),E+=3)}c.addGroup(m,E,0),m+=E}function T(b){let C=p,E=new pt,x=new U,w=0,N=b===!0?t:e,I=b===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,g*I,0),f.push(0,I,0),d.push(.5,.5),p++;let k=p;for(let W=0;W<=s;W++){let G=W/s*l+o,B=Math.cos(G),Q=Math.sin(G);x.x=N*Q,x.y=g*I,x.z=N*B,h.push(x.x,x.y,x.z),f.push(0,I,0),E.x=B*.5+.5,E.y=Q*.5*I+.5,d.push(E.x,E.y),p++}for(let W=0;W<s;W++){let O=C+W,G=k+W;b===!0?u.push(G,G+1,O):u.push(G+1,G,O),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class i extends as{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Co=class i extends Ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new U,b=new U,C=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],T),d(e[E+1],b),d(e[E+2],C),l(T,b,C,_)}function l(_,T,b,C){let E=C+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let N=_.clone().lerp(b,w/E),I=T.clone().lerp(b,w/E),k=E-w;for(let W=0;W<=k;W++)W===0&&w===E?x[w][W]=N:x[w][W]=N.clone().lerp(I,W/k)}for(let w=0;w<E;w++)for(let N=0;N<2*(E-w)-1;N++){let I=Math.floor(N/2);N%2===0?(f(x[w][I+1]),f(x[w+1][I]),f(x[w][I])):(f(x[w][I+1]),f(x[w+1][I+1]),f(x[w+1][I]))}}function c(_){let T=new U;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let _=new U;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=g(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;a.push(b,1-C)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],C=a[_+4],E=Math.max(T,b,C),x=Math.min(T,b,C);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let _=new U,T=new U,b=new U,C=new U,E=new pt,x=new pt,w=new pt;for(let N=0,I=0;N<r.length;N+=9,I+=6){_.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),E.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),C.copy(_).add(T).add(b).divideScalar(3);let k=g(C);v(E,I+0,_,k),v(x,I+2,T,k),v(w,I+4,b,k)}}function v(_,T,b,C){C<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=C/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Io=class extends tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mu=new U,gu=new U,Ec=new uh,wc=new uh,Tc=new uh,Zr=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(gu.subVectors(s[0],s[1]).add(s[0]),c=gu);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Ec.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,g),wc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,g),Tc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Tc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Ec.calc(l),wc.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qd(i,t){let e=1-i;return e*e*t}function Yd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function Fr(i,t,e,n){return qd(i,t)+Yd(i,e)+$d(i,n)}function Zd(i,t){let e=1-i;return e*e*e*t}function Jd(i,t){let e=1-i;return 3*e*e*i*t}function Kd(i,t){return 3*(1-i)*i*i*t}function jd(i,t){return i*i*i*t}function Or(i,t,e,n,s){return Zd(i,t)+Jd(i,e)+Kd(i,n)+jd(i,s)}var Jr=class extends Pn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Po=class extends Pn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kr=class extends Pn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Pn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Pn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Pn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(xu(o,l.x,c.x,u.x,h.x),xu(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Zr,CubicBezierCurve:Jr,CubicBezierCurve3:Po,EllipseCurve:tr,LineCurve:Kr,LineCurve3:Lo,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Do,SplineCurve:Qr}),No=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Kr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends ta{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function Qd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ea(r,a,e,o,l,c,0),a}function _f(i,t,e,n,s){let r;if(s===m0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_u(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_u(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(ia(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||ze(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?e0(i,n,s,r):t0(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=n0(os(i),t),ea(i,t,e,n,s,r,2)):a===2&&i0(i,t,e,n,s,r):ea(os(i),t,e,n,s,r,1);break}}}function t0(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ur(s,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function e0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=Dc(d,p,t,e,n),_=Dc(v,g,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=_;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Ur(o,u,l,h,c,f,T.x,T.y)&&ze(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ur(o,u,l,h,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Ur(o,u,l,h,c,f,T.x,T.y)&&ze(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ur(o,u,l,h,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function n0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&yf(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function i0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f0(a,o)){let l=Mf(a,o);a=os(a,a.next),l=os(l,l.next),ea(a,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function s0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_f(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(r0);for(let r=0;r<s.length;r++)e=a0(s[r],e);return e}function r0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function a0(i,t){let e=o0(i,t);if(!e)return t;let n=Mf(e,i);return os(n,n.next),os(e,e.next)}function o0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&l0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function l0(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function c0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function u0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&vf(i,t,e,n,s,r,a,o)}function f0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!d0(i,t)&&(na(i,t)&&na(t,i)&&p0(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||er(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=ao(ze(i,t,e)),r=ao(ze(i,t,n)),a=ao(ze(e,n,i)),o=ao(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||o===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function d0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function p0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mf(i,t){let e=Nc(i.i,i.x,i.y),n=Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(i,t,e,n){let s=Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uc=class{static triangulate(t,e,n=2){return Qd(t,e,n)}},ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vu(t),yu(n,t);let a=t.length;e.forEach(vu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yu(n,e[l]);let o=Uc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sa=class i extends Ge{constructor(t=new Fi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:g0,T,b=!1,C,E,x,w;if(m){T=m.getSpacedPoints(u),b=!0,f=!1;let ot=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(u,ot),E=new U,x=new U,w=new U}f||(g=0,d=0,p=0,v=0);let N=o.extractPoints(c),I=N.shape,k=N.holes;!ti.isClockWise(I)&&(I=I.reverse());for(let ot=0,St=k.length;ot<St;ot++){let gt=k[ot];ti.isClockWise(gt)&&(k[ot]=gt.reverse())}function O(ot){let gt=10000000000000001e-36,Ot=ot[0];for(let V=1;V<=ot.length;V++){let ht=V%ot.length,st=ot[ht],_t=st.x-Ot.x,mt=st.y-Ot.y,yt=_t*_t+mt*mt,D=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(Ot.x),Math.abs(Ot.y)),ae=gt*D*D;if(yt<=ae){ot.splice(ht,1),V--;continue}Ot=st}}O(I),k.forEach(O);let G=k.length,B=I;for(let ot=0;ot<G;ot++){let St=k[ot];I=I.concat(St)}function Q(ot,St,gt){return St||re("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(St,gt)}let Y=I.length;function rt(ot,St,gt){let Ot,V,ht,st=ot.x-St.x,_t=ot.y-St.y,mt=gt.x-ot.x,yt=gt.y-ot.y,D=st*st+_t*_t,ae=st*yt-_t*mt;if(Math.abs(ae)>Number.EPSILON){let Jt=Math.sqrt(D),ee=Math.sqrt(mt*mt+yt*yt),ct=St.x-_t/Jt,ge=St.y+st/Jt,Xt=gt.x-yt/ee,Gt=gt.y+mt/ee,R=((Xt-ct)*yt-(Gt-ge)*mt)/(st*yt-_t*mt);Ot=ct+st*R-ot.x,V=ge+_t*R-ot.y;let y=Ot*Ot+V*V;if(y<=2)return new pt(Ot,V);ht=Math.sqrt(y/2)}else{let Jt=!1;st>Number.EPSILON?mt>Number.EPSILON&&(Jt=!0):st<-Number.EPSILON?mt<-Number.EPSILON&&(Jt=!0):Math.sign(_t)===Math.sign(yt)&&(Jt=!0),Jt?(Ot=-_t,V=st,ht=Math.sqrt(D)):(Ot=st,V=_t,ht=Math.sqrt(D/2))}return new pt(Ot/ht,V/ht)}let J=[];for(let ot=0,St=B.length,gt=St-1,Ot=ot+1;ot<St;ot++,gt++,Ot++)gt===St&&(gt=0),Ot===St&&(Ot=0),J[ot]=rt(B[ot],B[gt],B[Ot]);let lt=[],vt,Nt=J.concat();for(let ot=0,St=G;ot<St;ot++){let gt=k[ot];vt=[];for(let Ot=0,V=gt.length,ht=V-1,st=Ot+1;Ot<V;Ot++,ht++,st++)ht===V&&(ht=0),st===V&&(st=0),vt[Ot]=rt(gt[Ot],gt[ht],gt[st]);lt.push(vt),Nt=Nt.concat(vt)}let ne;if(g===0)ne=ti.triangulateShape(B,k);else{let ot=[],St=[];for(let gt=0;gt<g;gt++){let Ot=gt/g,V=d*Math.cos(Ot*Math.PI/2),ht=p*Math.sin(Ot*Math.PI/2)+v;for(let st=0,_t=B.length;st<_t;st++){let mt=Q(B[st],J[st],ht);Qt(mt.x,mt.y,-V),Ot===0&&ot.push(mt)}for(let st=0,_t=G;st<_t;st++){let mt=k[st];vt=lt[st];let yt=[];for(let D=0,ae=mt.length;D<ae;D++){let Jt=Q(mt[D],vt[D],ht);Qt(Jt.x,Jt.y,-V),Ot===0&&yt.push(Jt)}Ot===0&&St.push(yt)}}ne=ti.triangulateShape(ot,St)}let K=ne.length,At=p+v;for(let ot=0;ot<Y;ot++){let St=f?Q(I[ot],Nt[ot],At):I[ot];b?(x.copy(C.normals[0]).multiplyScalar(St.x),E.copy(C.binormals[0]).multiplyScalar(St.y),w.copy(T[0]).add(x).add(E),Qt(w.x,w.y,w.z)):Qt(St.x,St.y,0)}for(let ot=1;ot<=u;ot++)for(let St=0;St<Y;St++){let gt=f?Q(I[St],Nt[St],At):I[St];b?(x.copy(C.normals[ot]).multiplyScalar(gt.x),E.copy(C.binormals[ot]).multiplyScalar(gt.y),w.copy(T[ot]).add(x).add(E),Qt(w.x,w.y,w.z)):Qt(gt.x,gt.y,h/u*ot)}for(let ot=g-1;ot>=0;ot--){let St=ot/g,gt=d*Math.cos(St*Math.PI/2),Ot=p*Math.sin(St*Math.PI/2)+v;for(let V=0,ht=B.length;V<ht;V++){let st=Q(B[V],J[V],Ot);Qt(st.x,st.y,h+gt)}for(let V=0,ht=k.length;V<ht;V++){let st=k[V];vt=lt[V];for(let _t=0,mt=st.length;_t<mt;_t++){let yt=Q(st[_t],vt[_t],Ot);b?Qt(yt.x,yt.y+T[u-1].y,T[u-1].x+gt):Qt(yt.x,yt.y,h+gt)}}}kt(),Zt();function kt(){let ot=s.length/3;if(f){let St=0,gt=Y*St;for(let Ot=0;Ot<K;Ot++){let V=ne[Ot];Le(V[2]+gt,V[1]+gt,V[0]+gt)}St=u+g*2,gt=Y*St;for(let Ot=0;Ot<K;Ot++){let V=ne[Ot];Le(V[0]+gt,V[1]+gt,V[2]+gt)}}else{for(let St=0;St<K;St++){let gt=ne[St];Le(gt[2],gt[1],gt[0])}for(let St=0;St<K;St++){let gt=ne[St];Le(gt[0]+Y*u,gt[1]+Y*u,gt[2]+Y*u)}}n.addGroup(ot,s.length/3-ot,0)}function Zt(){let ot=s.length/3,St=0;wt(B,St),St+=B.length;for(let gt=0,Ot=k.length;gt<Ot;gt++){let V=k[gt];wt(V,St),St+=V.length}n.addGroup(ot,s.length/3-ot,1)}function wt(ot,St){let gt=ot.length;for(;--gt>=0;){let Ot=gt,V=gt-1;V<0&&(V=ot.length-1);for(let ht=0,st=u+g*2;ht<st;ht++){let _t=Y*ht,mt=Y*(ht+1),yt=St+Ot+_t,D=St+V+_t,ae=St+V+mt,Jt=St+Ot+mt;jt(yt,D,ae,Jt)}}}function Qt(ot,St,gt){l.push(ot),l.push(St),l.push(gt)}function Le(ot,St,gt){de(ot),de(St),de(gt);let Ot=s.length/3,V=_.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);ce(V[0]),ce(V[1]),ce(V[2])}function jt(ot,St,gt,Ot){de(ot),de(St),de(Ot),de(St),de(gt),de(Ot);let V=s.length/3,ht=_.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);ce(ht[0]),ce(ht[1]),ce(ht[3]),ce(ht[1]),ce(ht[2]),ce(ht[3])}function de(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ce(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return x0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lc[s.type]().fromJSON(s)),new i(n,t.options)}},g0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-h),new pt(f,1-p),new pt(v,1-m)]:[new pt(o,1-l),new pt(u,1-h),new pt(d,1-p),new pt(g,1-m)]}};function x0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class i extends Co{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ln=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-_,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,b=_+c*(m+1),C=_+1+c*(m+1),E=_+1+c*m;d.push(T,b,E),d.push(b,C,E)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ra=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new U,p=new pt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,T=_,b=_+n+1,C=_+n+2,E=_+1;o.push(T,b,E),o.push(b,C,E)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},aa=class i extends Ge{constructor(t=new Fi([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(a,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;ti.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];ti.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=ti.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],T=_[0]+h,b=_[1]+h,C=_[2]+h;n.push(T,b,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function _0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Oi=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],T=m/n,b=a+T*o,C=t*Math.cos(b),E=Math.sqrt(t*t-C*C),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let N=w/e,I=s+N*r;h.x=-E*Math.cos(I),h.y=C,h.z=E*Math.sin(I),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(N+x,1-T),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let T=u[m][_+1],b=u[m][_],C=u[m+1][_],E=u[m+1][_+1];(m!==0||a>0)&&d.push(T,b,E),(m!==n-1||l<Math.PI)&&d.push(b,C,E)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bi=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new U,d=new U,p=new U;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,b=(s+1)*v+g;l.push(m,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var bf={clone:ds,merge:dn},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bn=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fo=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*g+(1.5+d)*v+.5*p,b=d*g-d*v;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+_*a[c+C]+T*a[l+C]+b*a[h+C];return r}},ko=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},zo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*f+p*2,_=h[m],T=h[m+1],b=t*f+p*2,C=u[b],E=u[b+1],x=S0(n,e,_,C,s);r[p]=Sf(x,v,T,E,g)}return r}};function Sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function b0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function S0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=b0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ed(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=So;var zi=class extends Dn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Br;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Vo=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="number";var Wo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Br;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Eu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Eu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Eu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new qo,ir=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,Yo=class extends ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=po.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Ns.get(a);h===void 0&&(h=[],Ns.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=zs("img");function l(){u(),e&&e(this);let h=Ns.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ns.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),po.remove(`image:${t}`);let f=Ns.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),po.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var la=class extends ir{constructor(t){super(t)}load(t,e,n,s){let r=new un,a=new Yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ca=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sr=class extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new Te,wu=new U,Tu=new U,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new U,co=new hn,Kn=new U,ha=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lo,co,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new U,Au=new pt,Ru=new pt,ln=class extends ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ua=class extends ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends $o{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,ar=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new ln(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new ln(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new ln(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",E0=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",w0="[^"+dh.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",ph),A0=/(WCOD+)?/.source.replace("WCOD",w0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),I0=new RegExp("^"+T0+A0+R0+C0+"$"),P0=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Oc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(e.objectIndex)||ho.includes(s)||ho.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Oc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G2=new Float32Array(1);var Cu=new Te,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Wr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(Iu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bc(t[s],this,n,e);return n.sort(Iu),n}};function Iu(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bc(r[a],t,e,!0)}}var yh=class yh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yh.prototype.isMatrix2=!0;var kc=yh;function mh(i,t,e,n){let s=L0(n);switch(e){case sh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case al:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case va:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(i){switch(i){case Sn:case th:return{byteLength:1,components:1};case hr:case eh:case Wn:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Vn:case Qo:case vn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H0(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ANISOTROPY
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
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
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:G0,alphahash_pars_fragment:V0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:Y0,aomap_fragment:$0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:K0,begin_vertex:j0,beginnormal_vertex:Q0,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:Ep,fog_pars_vertex:wp,fog_fragment:Tp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:kp,lights_fragment_begin:zp,lights_fragment_maps:Hp,lights_fragment_end:Gp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:$p,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:Kp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:xm,project_vertex:_m,dithering_fragment:vm,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:Em,shadowmap_vertex:wm,shadowmask_pars_fragment:Tm,skinbase_vertex:Am,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Im,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:km,worldpos_vertex:zm,background_vert:Hm,background_frag:Gm,backgroundCube_vert:Vm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:$m,distance_vert:Zm,distance_frag:Jm,equirect_vert:Km,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:a1,meshnormal_vert:o1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:_1,sprite_vert:v1,sprite_frag:y1},Sa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:cs});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=xn),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Oe(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(i,t,e){return new Sa(i,{minFilter:us,generateMipmaps:t,type:Wn,colorSpace:kr,depthBuffer:e})}function fr(i,t,e){return new Gn({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:fn,blending:cs,depthTest:!1,depthWrite:!1})}function wf(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M1=256,Af=256,b1=512,Sh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ol(6/r),16),M1),o=Math.min(2*a,Af),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gl(a,!1,!1),n.texture.minFilter=xn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=S1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),Af),b1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function S1(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},oi={basic:{uniforms:dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:dn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:dn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:dn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:dn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:dn([Ft.points,Ft.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:dn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:dn([Ft.common,Ft.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:dn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:dn([Ft.sprite,Ft.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:dn([Ft.common,Ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:dn([Ft.lights,Ft.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};oi.physical={uniforms:dn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var kl={r:0,b:0,g:0},E1=new Te,Yf=new ue;Yf.set(-1,0,0,0,1,0,0,0,1);function w1(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Mi||x===Vi||x===da||x===pa)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(C):E=t.get(E)}return E}function g(C){let E=C.background,x=d.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(C,x));let w=C.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==w){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Sh(i)),x.renderTarget=p.fromTexture(E,w,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(C){let E=!1,x=v(C);x===null?T(a,o):x&&x.isColor&&(T(x,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,E){let x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new In(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ds(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yf),c.material.toneMapped=be.getTransfer(x.colorSpace)!==De,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new Ln(2,2),new Gn({name:"BackgroundMaterial",uniforms:ds(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=be.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,E){C.getRGB(kl,fh(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:m,addToRenderList:_,dispose:b}}function T1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(k,W,O,G,B){let Q=!1,Y=h(k,G,O,W);r!==Y&&(r=Y,c(r.object)),Q=d(k,G,O,B),Q&&p(k,G,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(k,W,O,G),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function h(k,W,O,G){let B=G.wireframe===!0,Q=n[W.id];Q===void 0&&(Q={},n[W.id]=Q);let Y=k.isInstancedMesh===!0?k.id:0,rt=Q[Y];rt===void 0&&(rt={},Q[Y]=rt);let J=rt[O.id];J===void 0&&(J={},rt[O.id]=J);let lt=J[B];return lt===void 0&&(lt=f(l()),J[B]=lt),lt}function f(k){let W=[],O=[],G=[];for(let B=0;B<e;B++)W[B]=0,O[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:G,object:k,attributes:{},index:null}}function d(k,W,O,G){let B=r.attributes,Q=W.attributes,Y=0,rt=O.getAttributes();for(let J in rt)if(rt[J].location>=0){let vt=B[J],Nt=Q[J];if(Nt===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Nt=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Nt=k.instanceColor)),vt===void 0||vt.attribute!==Nt||Nt&&vt.data!==Nt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function p(k,W,O,G){let B={},Q=W.attributes,Y=0,rt=O.getAttributes();for(let J in rt)if(rt[J].location>=0){let vt=Q[J];vt===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(vt=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(vt=k.instanceColor));let Nt={};Nt.attribute=vt,vt&&vt.data&&(Nt.data=vt.data),B[J]=Nt,Y++}r.attributes=B,r.attributesNum=Y,r.index=G}function v(){let k=r.newAttributes;for(let W=0,O=k.length;W<O;W++)k[W]=0}function g(k){m(k,0)}function m(k,W){let O=r.newAttributes,G=r.enabledAttributes,B=r.attributeDivisors;O[k]=1,G[k]===0&&(i.enableVertexAttribArray(k),G[k]=1),B[k]!==W&&(i.vertexAttribDivisor(k,W),B[k]=W)}function _(){let k=r.newAttributes,W=r.enabledAttributes;for(let O=0,G=W.length;O<G;O++)W[O]!==k[O]&&(i.disableVertexAttribArray(O),W[O]=0)}function T(k,W,O,G,B,Q,Y){Y===!0?i.vertexAttribIPointer(k,W,O,B,Q):i.vertexAttribPointer(k,W,O,G,B,Q)}function b(k,W,O,G){v();let B=G.attributes,Q=O.getAttributes(),Y=W.defaultAttributeValues;for(let rt in Q){let J=Q[rt];if(J.location>=0){let lt=B[rt];if(lt===void 0&&(rt==="instanceMatrix"&&k.instanceMatrix&&(lt=k.instanceMatrix),rt==="instanceColor"&&k.instanceColor&&(lt=k.instanceColor)),lt!==void 0){let vt=lt.normalized,Nt=lt.itemSize,ne=t.get(lt);if(ne===void 0)continue;let K=ne.buffer,At=ne.type,kt=ne.bytesPerElement,Zt=At===i.INT||At===i.UNSIGNED_INT||lt.gpuType===Qo;if(lt.isInterleavedBufferAttribute){let wt=lt.data,Qt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Le=lt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let jt=0;jt<J.locationSize;jt++)m(J.location+jt,wt.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let jt=0;jt<J.locationSize;jt++)g(J.location+jt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let jt=0;jt<J.locationSize;jt++)T(J.location+jt,Nt/J.locationSize,At,vt,Qt*kt,(Le+Nt/J.locationSize*jt)*kt,Zt)}else{if(lt.isInstancedBufferAttribute){for(let wt=0;wt<J.locationSize;wt++)m(J.location+wt,lt.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<J.locationSize;wt++)g(J.location+wt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let wt=0;wt<J.locationSize;wt++)T(J.location+wt,Nt/J.locationSize,At,vt,Nt*kt,Nt/J.locationSize*wt*kt,Zt)}}else if(Y!==void 0){let vt=Y[rt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(J.location,vt);break;case 3:i.vertexAttrib3fv(J.location,vt);break;case 4:i.vertexAttrib4fv(J.location,vt);break;default:i.vertexAttrib1fv(J.location,vt)}}}}_()}function C(){N();for(let k in n){let W=n[k];for(let O in W){let G=W[O];for(let B in G){let Q=G[B];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete G[B]}}delete n[k]}}function E(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let O in W){let G=W[O];for(let B in G){let Q=G[B];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete G[B]}}delete n[k.id]}function x(k){for(let W in n){let O=n[W];for(let G in O){let B=O[G];if(B[k.id]===void 0)continue;let Q=B[k.id];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete B[k.id]}}}function w(k){for(let W in n){let O=n[W],G=k.isInstancedMesh===!0?k.id:0,B=O[G];if(B!==void 0){for(let Q in B){let Y=B[Q];for(let rt in Y)u(Y[rt].object),delete Y[rt];delete B[Q]}delete O[G],Object.keys(O).length===0&&delete n[W]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function A1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==vn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:C,samples:E}}function C1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,T=_*4,b=m.clippingState||null;l.value=b,b=u(p,f,T,d);for(let C=0;C!==T;++C)b[C]=e[C];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=d;T!==v;++T,b+=4)a.copy(h[T]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Rf=256,I1=3,P1=20,$f=256,Zf=16,L1=3,D1=new U,N1=new fe,Vl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=D1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(N1));let g=new ar(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,Ol(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Vi?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-I1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=F1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U1(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function F1(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function O1(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P1}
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
	`)}function B1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===da||d===pa)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Sa(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===da||d===pa,v=d===Mi||d===Vi;if(p||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Vl(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Vl(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===da?f.mapping=Mi:d===pa&&(f.mapping=Vi),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function k1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function z1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,T=g.count>=65535?$s:Ys,b=new T(Math.ceil(_/3)*6,1),C=b.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,N=0;w<_;w+=3){let I=x[w+0],k=x[w+1],W=x[w+2];C[N++]=I,C[N++]=k,C[N++]=k,C[N++]=W,C[N++]=W,C[N++]=I}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let N=x+0,I=x+1,k=x+2;C[w++]=N,C[w++]=I,C[w++]=I,C[w++]=k,C[w++]=k,C[w++]=N}}b.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,b)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function H1(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function G1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V1(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*C*4*h),x=new Gr(E,b,C,h);x.type=vn,x.needsUpdate=!0;let w=T*4;for(let I=0;I<h;I++){let k=g[I],W=m[I],O=_[I],G=b*C*4*I;for(let B=0;B<k.count;B++){let Q=B*w;d===!0&&(s.fromBufferAttribute(k,B),E[G+Q+0]=s.x,E[G+Q+1]=s.y,E[G+Q+2]=s.z,E[G+Q+3]=0),p===!0&&(s.fromBufferAttribute(W,B),E[G+Q+4]=s.x,E[G+Q+5]=s.y,E[G+Q+6]=s.z,E[G+Q+7]=0),v===!0&&(s.fromBufferAttribute(O,B),E[G+Q+8]=s.x,E[G+Q+9]=s.y,E[G+Q+10]=s.z,E[G+Q+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new pt(b,C)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function W1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var X1={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function q1(i,t,e,n,s,r){let a=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ge;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let h=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Oe(u,h),d=new ua(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,T=[],b=!1,C=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let w=0;w<T.length;w++){let N=T[w];N.setSize&&N.setSize(E,x)}},this.setEffects=function(E){T=E,b=T.length>0&&T[0].isRenderPass===!0;let x=a.width,w=a.height;T.length>0&&o===null&&(o=new Rn(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(x,w,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new yi(x,w),r===!0&&(c.format=ri,c.type=fs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<T.length;I++){let k=T[I];k.setSize&&k.setSize(x,w),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===si&&T.length===0)return!1;if(_=x,x!==null){let w=x.width,N=x.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return b===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=si,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),w=(x-C)/1e3;C=x;let N=a,I=o;for(let k=0;k<T.length;k++){let W=T[k];W.enabled!==!1&&(W.render(E,I,N,w),W.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,h.defines={},be.getTransfer(p)===De&&(h.defines.SRGB_TRANSFER="");let k=X1[v];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(_),E.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Jf=new un,Kf=new yi(1,1),jf=new Yr(1),Qf=new Gr,td=new Ao,ed=new qr,Cf=[],If=[],Pf=new Float32Array(16),Lf=new Float32Array(9),Df=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Df.set(n),i.uniformMatrix2fv(this.addr,!1,Df),Qe(e,n)}}function j1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Qe(e,n)}}function Q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),Qe(e,n)}}function tg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Xl(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(Kf):r=Jf,e.setTexture2D(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(jf):r=ed,e.setTextureCube(t||r,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function fg(i){switch(i){case 5126:return Y1;case 35664:return $1;case 35665:return Z1;case 35666:return J1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _g(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function bg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Tg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Rg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(Kf):a=Jf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||td,r[a])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(jf):a=ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qf,r[a])}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),a=Mh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nf(e,c===void 0?new Eh(o,i,t):new wh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Th(o),Nf(e,h)),e=h}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ng=37297,Ug=0;function Fg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ff=new ue;function Og(i){be._getMatrix(Ff,be.workingColorSpace,i);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Of(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(t),o)}else return r}function Bg(i,t){let e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[$c]:"ACESFilmic",[Jc]:"AgX",[Kc]:"Neutral",[Zc]:"Custom"};function zg(i,t){let e=kg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new U;function Hg(){be.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ba(i){return i!==""}function Bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Xg,qg)}function qg(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(Yg,$g)}function $g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Zg={[ls]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kg={[Vi]:"ENVMAP_MODE_REFRACTION"};function jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qg={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function t2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function e2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=jg(e),h=t2(e),f=Gg(e),d=Vg(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(v=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),g=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?_e.tonemapping_pars_fragment:"",e.toneMapping!==si?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=Ah(a),a=Bf(a,e),a=kf(a,e),o=Ah(o),o=Bf(o,e),o=kf(o,e),a=zf(a),o=zf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,T=m+g+o,b=Uf(s,s.VERTEX_SHADER,_),C=Uf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(C)||"",G=k.trim(),B=W.trim(),Q=O.trim(),Y=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,C);else{let J=Of(s,b,"vertex"),lt=Of(s,C,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+J+`
`+lt)}else G!==""?oe("WebGLProgram: Program Info Log:",G):(B===""||Q==="")&&(rt=!1);rt&&(I.diagnostics={runnable:Y,programLog:G,vertexShader:{log:B,prefix:v},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(b),s.deleteShader(C),x=new ur(s,p),w=Wg(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Ng)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=C,this}var n2=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=n2++,this.code=t,this.usedTimes=0}};function i2(i){return i===Wi||i===va||i===ya}function s2(i,t,e,n,s,r){let a=new Vs,o=new Rh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,N,I,k,W){let O=I.fog,G=k.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||B,Q),rt=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=lt!==void 0?lt.length:0,Nt=0;G.morphAttributes.position!==void 0&&(Nt=1),G.morphAttributes.normal!==void 0&&(Nt=2),G.morphAttributes.color!==void 0&&(Nt=3);let ne,K,At,kt;if(rt){let Ct=oi[rt];ne=Ct.vertexShader,K=Ct.fragmentShader}else{ne=x.vertexShader,K=x.fragmentShader;let Ct=o.getVertexShaderStage(x),he=o.getFragmentShaderStage(x);o.update(x,Ct,he),At=Ct.id,kt=he.id}let Zt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Qt=k.isInstancedMesh===!0,Le=k.isBatchedMesh===!0,jt=!!x.map,de=!!x.matcap,ce=!!Y,ot=ce&&Y.isPMREMTexture===!0,St=!!x.aoMap,gt=!!x.lightMap,Ot=!!x.bumpMap&&x.wireframe===!1,V=!!x.normalMap,ht=!!x.displacementMap,st=!!x.emissiveMap,_t=!!x.metalnessMap,mt=!!x.roughnessMap,yt=x.anisotropy>0,D=x.clearcoat>0,ae=x.diffuseRoughness>0,Jt=x.dispersion>0,ee=x.retroreflectivity>0,ct=x.iridescence>0,ge=x.sheen>0,Xt=x.transmission>0,Gt=yt&&!!x.anisotropyMap,R=D&&!!x.clearcoatMap,y=D&&!!x.clearcoatNormalMap,q=D&&!!x.clearcoatRoughnessMap,ut=ae&&!!x.diffuseRoughnessMap,at=ct&&!!x.iridescenceMap,bt=ct&&!!x.iridescenceThicknessMap,Et=ge&&!!x.sheenColorMap,tt=ge&&!!x.sheenRoughnessMap,et=!!x.specularMap,Tt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,L=Xt&&!!x.transmissionMap,j=Xt&&!!x.thicknessMap,ft=!!x.gradientMap,Mt=!!x.alphaMap,Rt=x.alphaTest>0,Lt=!!x.alphaHash,Kt=!!x.extensions,dt=si;x.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(dt=i.toneMapping);let pe=ot?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,$t={shaderID:rt,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:K,defines:x.defines,customVertexShaderID:At,customFragmentShaderID:kt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Le,batchingColor:Le&&k._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&k.instanceColor!==null,instancingMorph:Qt&&k.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:jt,matcap:de,envMap:ce,envMapMode:ce&&Y.mapping,envMapPMREM:ot,envMapMaxLod:ot?pe.length-1:null,envMapSize:ot?pe[0].width:null,aoMap:St,lightMap:gt,bumpMap:Ot,normalMap:V,displacementMap:ht,emissiveMap:st,normalMapObjectSpace:V&&x.normalMapType===nf,normalMapTangentSpace:V&&x.normalMapType===Fl,packedNormalMap:V&&x.normalMapType===Fl&&i2(x.normalMap.format),metalnessMap:_t,roughnessMap:mt,anisotropy:yt,anisotropyMap:Gt,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:ae,diffuseRoughnessMap:ut,dispersion:Jt,retroreflection:ee,iridescence:ct,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:ge,sheenColorMap:Et,sheenRoughnessMap:tt,specularMap:et,specularColorMap:Tt,specularIntensityMap:Bt,transmission:Xt,transmissionMap:L,thicknessMap:j,gradientMap:ft,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Rt,alphaHash:Lt,combine:x.combine,mapUv:jt&&d(x.map.channel),aoMapUv:St&&d(x.aoMap.channel),lightMapUv:gt&&d(x.lightMap.channel),bumpMapUv:Ot&&d(x.bumpMap.channel),normalMapUv:V&&d(x.normalMap.channel),displacementMapUv:ht&&d(x.displacementMap.channel),emissiveMapUv:st&&d(x.emissiveMap.channel),metalnessMapUv:_t&&d(x.metalnessMap.channel),roughnessMapUv:mt&&d(x.roughnessMap.channel),anisotropyMapUv:Gt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:Bt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:Mt&&d(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(V||yt),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(jt||Mt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&V===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:jt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],N;if(w){let I=oi[w];N=bf.clone(I.uniforms)}else N=x.uniforms;return N}function T(x,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new e2(i,w,x,s),c.push(N),u.set(w,N)),N}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:E}}function r2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,g,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(f,d,p,v,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,g,m){let _=o(f,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||a2),n.length>1&&n.sort(d||Gf),s.length>1&&s.sort(d||Gf)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function o2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vf,i.set(n,[a])):s>=r.length?(a=new Vf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new fe};break;case"SpotLight":e={position:new U,direction:new U,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function c2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h2=0;function u2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f2(i){let t=new l2,e=c2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Te,a=new Te;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,g=0,m=0,_=0,T=0,b=0,C=0,E=0,x=0,w=0,N=0;c.sort(u2);for(let k=0,W=c.length;k<W;k++){let O=c[k],G=O.color,B=O.intensity,Q=O.distance,Y=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Wi?Y=O.shadow.map.texture:Y=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=G.r*B,h+=G.g*B,f+=G.b*B;else if(O.isSunLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,lt=e.get(O);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=lt,n.sunShadowMap[p]=Y;let vt=J.getViewportCount();for(let Nt=0;Nt<vt;Nt++)n.sunShadowMatrix[v+Nt]=J.getMatrix(Nt),n.sunShadowCascade[v+Nt]=J._cascadeData[Nt];v+=vt,p++}n.sun[d]=rt,d++}else if(O.isDirectionalLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,lt=e.get(O);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=Y,n.directionalShadowMatrix[g]=O.shadow.matrix,C++}n.directional[g]=rt,g++}else if(O.isSpotLight){let rt=t.get(O);rt.position.setFromMatrixPosition(O.matrixWorld),rt.color.copy(G).multiplyScalar(B),rt.distance=Q,rt.coneCos=Math.cos(O.angle),rt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),rt.decay=O.decay,n.spot[_]=rt;let J=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,J.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[_]=J.matrix,O.castShadow){let lt=e.get(O);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.spotShadow[_]=lt,n.spotShadowMap[_]=Y,x++}_++}else if(O.isRectAreaLight){let rt=t.get(O);rt.color.copy(G).multiplyScalar(B),rt.halfWidth.set(O.width*.5,0,0),rt.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=rt,T++}else if(O.isPointLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),rt.distance=O.distance,rt.decay=O.decay,O.castShadow){let J=O.shadow,lt=e.get(O);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,lt.shadowCameraNear=J.camera.near,lt.shadowCameraFar=J.camera.far,n.pointShadow[m]=lt,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=O.shadow.matrix,E++}n.point[m]=rt,m++}else if(O.isHemisphereLight){let rt=t.get(O);rt.skyColor.copy(O.color).multiplyScalar(B),rt.groundColor.copy(O.groundColor).multiplyScalar(B),n.hemi[b]=rt,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==T||I.hemiLength!==b||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==E||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=T,I.hemiLength=b,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=E,I.numSpotShadows=x,I.numSpotMaps=w,n.version=h2++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(b.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Wf(i){let t=new f2(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wf(i),t.set(s,[o])):r>=a.length?(o=new Wf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var p2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m2=`uniform sampler2D shadow_pass;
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
}`,g2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],x2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xf=new Te,Ma=new U,bh=new U;function _2(i,t,e){let n=new Ni,s=new pt,r=new pt,a=new Fe,o=new Fo,l=new Oo,c={},u=e.maxTextureSize,h={[Gi]:fn,[fn]:Gi,[_n]:_n},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:p2,fragmentShader:m2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Du&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending(cs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(B=>B.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,B=E.length;G<B;G++){let Q=E[G],Y=Q.shadow;if(Y===void 0){oe("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let rt=Y.getFrameExtents();s.multiply(rt),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,Y.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||O===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===or){if(Q.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Rn(s.x,s.y,{format:Wi,type:Wn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new yi(s.x,s.y,vn),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=ei,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=He,Y.map.depthTexture.magFilter=He}else Q.isPointLight?(Y.map=new Sa(s.x),Y.map.depthTexture=new Yr(s.x,Vn)):(Y.map=new Rn(s.x,s.y),Y.map.depthTexture=new yi(s.x,s.y,Vn)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=ei,this.type===ls?(Y.map.depthTexture.compareFunction=J?oh:ah,Y.map.depthTexture.minFilter=xn,Y.map.depthTexture.magFilter=xn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=He,Y.map.depthTexture.magFilter=He);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Q.isPointLight!==!0&&Y.updateMatrices(Q,w);let vt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:w.layers;for(let Nt=0;Nt<lt;Nt++){let ne=Y.getCamera(Nt);if(Q.isPointLight){let K=Y.camera,At=Y.matrix,kt=Q.distance||K.far;kt!==K.far&&(K.far=kt,K.updateProjectionMatrix()),Ma.setFromMatrixPosition(Q.matrixWorld),K.position.copy(Ma),bh.copy(K.position),bh.add(g2[Nt]),K.up.copy(x2[Nt]),K.lookAt(bh),K.updateMatrixWorld(),At.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Xf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Xf,K.coordinateSystem,K.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(Y.map),i.clear());let K=Y.getViewport(Nt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),W.viewport(a)}n=Y.getFrustum(Nt),b(x,w,ne,Q,vt,this.type)}Y.isPointLightShadow!==!0&&this.type===or&&_(Y,w),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,I,k)};function _(E,x){let w=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:Wi,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function T(E,x,w,N){let I=null,k=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)I=k;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=I.uuid,O=x.uuid,G=c[W];G===void 0&&(G={},c[W]=G);let B=G[O];B===void 0&&(B=I.clone(),G[O]=B,x.addEventListener("dispose",C)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,N===or?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:h[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=w}return I}function b(E,x,w,N,I,k){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===or)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let G=t.update(E),B=E.material;if(Array.isArray(B)){let Q=G.groups;for(let Y=0,rt=Q.length;Y<rt;Y++){let J=Q[Y],lt=B[J.materialIndex];if(lt&&lt.visible){let vt=T(E,lt,N,k);E.onBeforeShadow(i,E,x,w,G,vt,J),i.renderBufferDirect(w,null,G,vt,E,J),E.onAfterShadow(i,E,x,w,G,vt,J)}}}else if(B.visible){let Q=T(E,B,N,k);E.onBeforeShadow(i,E,x,w,G,Q,null),i.renderBufferDirect(w,null,G,Q,E,null),E.onAfterShadow(i,E,x,w,G,Q,null)}}let O=E.children;for(let G=0,B=O.length;G<B;G++)b(O[G],x,w,N,I,k)}function C(E){E.target.removeEventListener("dispose",C);for(let w in c){let N=c[w],I=E.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function v2(i,t){function e(){let L=!1,j=new Fe,ft=null,Mt=new Fe(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!L&&(i.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){L=Rt},setClear:function(Rt,Lt,Kt,dt,pe){pe===!0&&(Rt*=dt,Lt*=dt,Kt*=dt),j.set(Rt,Lt,Kt,dt),Mt.equals(j)===!1&&(i.clearColor(Rt,Lt,Kt,dt),Mt.copy(j))},reset:function(){L=!1,ft=null,Mt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,ft=null,Mt=null,Rt=null;return{setReversed:function(Lt){if(j!==Lt){let Kt=t.get("EXT_clip_control");Lt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),j=Lt;let dt=Rt;Rt=null,this.setClear(dt)}},getReversed:function(){return j},setTest:function(Lt){Lt?wt(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(Lt){ft!==Lt&&!L&&(i.depthMask(Lt),ft=Lt)},setFunc:function(Lt){if(j&&(Lt=df[Lt]),Mt!==Lt){switch(Lt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Lt}},setLocked:function(Lt){L=Lt},setClear:function(Lt){Rt!==Lt&&(Rt=Lt,j&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){L=!1,ft=null,Mt=null,Rt=null,j=!1}}}function s(){let L=!1,j=null,ft=null,Mt=null,Rt=null,Lt=null,Kt=null,dt=null,pe=null;return{setTest:function($t){L||($t?wt(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function($t){j!==$t&&!L&&(i.stencilMask($t),j=$t)},setFunc:function($t,Ct,he){(ft!==$t||Mt!==Ct||Rt!==he)&&(i.stencilFunc($t,Ct,he),ft=$t,Mt=Ct,Rt=he)},setOp:function($t,Ct,he){(Lt!==$t||Kt!==Ct||dt!==he)&&(i.stencilOp($t,Ct,he),Lt=$t,Kt=Ct,dt=he)},setLocked:function($t){L=$t},setClear:function($t){pe!==$t&&(i.clearStencil($t),pe=$t)},reset:function(){L=!1,j=null,ft=null,Mt=null,Rt=null,Lt=null,Kt=null,dt=null,pe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,T=null,b=null,C=null,E=null,x=null,w=new fe(0,0,0),N=0,I=!1,k=null,W=null,O=null,G=null,B=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,rt=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=rt>=1):J.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=rt>=2);let lt=null,vt={},Nt=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),K=new Fe().fromArray(Nt),At=new Fe().fromArray(ne);function kt(L,j,ft,Mt){let Rt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(L,Lt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ft;Kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(j+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Lt}let Zt={};Zt[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(Bs),V(!1),ht(zc),wt(i.CULL_FACE),gt(cs);function wt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Qt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Le(L,j){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[L]===j?!1:(i.bindFramebuffer(L,j),f[L]=j,!0)}function jt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function de(L,j){let ft=p,Mt=!1;if(L){ft=d.get(j),ft===void 0&&(ft=[],d.set(j,ft));let Rt=L.textures;if(ft.length!==Rt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Kt=Rt.length;Lt<Kt;Lt++)ft[Lt]=i.COLOR_ATTACHMENT0+Lt;ft.length=Rt.length,Mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ft)}function ce(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let ot={[hs]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};ot[Ou]=i.MIN,ot[Bu]=i.MAX;let St={[ku]:i.ZERO,[zu]:i.ONE,[Hu]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(L,j,ft,Mt,Rt,Lt,Kt,dt,pe,$t){if(L===cs){g===!0&&(Qt(i.BLEND),g=!1);return}if(g===!1&&(wt(i.BLEND),g=!0),L!==Nu){if(L!==m||$t!==I){if((_!==hs||C!==hs)&&(i.blendEquation(i.FUNC_ADD),_=hs,C=hs),$t)switch(L){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",L);break}else switch(L){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",L);break}T=null,b=null,E=null,x=null,w.set(0,0,0),N=0,m=L,I=$t}return}Rt=Rt||j,Lt=Lt||ft,Kt=Kt||Mt,(j!==_||Rt!==C)&&(i.blendEquationSeparate(ot[j],ot[Rt]),_=j,C=Rt),(ft!==T||Mt!==b||Lt!==E||Kt!==x)&&(i.blendFuncSeparate(St[ft],St[Mt],St[Lt],St[Kt]),T=ft,b=Mt,E=Lt,x=Kt),(dt.equals(w)===!1||pe!==N)&&(i.blendColor(dt.r,dt.g,dt.b,pe),w.copy(dt),N=pe),m=L,I=!1}function Ot(L,j){L.side===_n?Qt(i.CULL_FACE):wt(i.CULL_FACE);let ft=L.side===fn;j&&(ft=!ft),V(ft),L.blending===lr&&L.transparent===!1?gt(cs):gt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Mt=L.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_t(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function ht(L){L!==Pu?(wt(i.CULL_FACE),L!==W&&(L===zc?i.cullFace(i.BACK):L===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),W=L}function st(L){L!==O&&(Y&&i.lineWidth(L),O=L)}function _t(L,j,ft){L?(wt(i.POLYGON_OFFSET_FILL),(G!==j||B!==ft)&&(G=j,B=ft,a.getReversed()&&(j=-j,ft=-ft),i.polygonOffset(j,ft))):Qt(i.POLYGON_OFFSET_FILL)}function mt(L){L?wt(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function yt(L){L===void 0&&(L=i.TEXTURE0+Q-1),lt!==L&&(i.activeTexture(L),lt=L)}function D(L,j,ft){ft===void 0&&(lt===null?ft=i.TEXTURE0+Q-1:ft=lt);let Mt=vt[ft];Mt===void 0&&(Mt={type:void 0,texture:void 0},vt[ft]=Mt),(Mt.type!==L||Mt.texture!==j)&&(lt!==ft&&(i.activeTexture(ft),lt=ft),i.bindTexture(L,j||Zt[L]),Mt.type=L,Mt.texture=j)}function ae(){let L=vt[lt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(L){re("WebGLState:",L)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(L){re("WebGLState:",L)}}function ct(){try{i.texSubImage2D(...arguments)}catch(L){re("WebGLState:",L)}}function ge(){try{i.texSubImage3D(...arguments)}catch(L){re("WebGLState:",L)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){re("WebGLState:",L)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){re("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){re("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){re("WebGLState:",L)}}function q(){try{i.texImage2D(...arguments)}catch(L){re("WebGLState:",L)}}function ut(){try{i.texImage3D(...arguments)}catch(L){re("WebGLState:",L)}}function at(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function bt(L,j){h[L]!==j&&(i.pixelStorei(L,j),h[L]=j)}function Et(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function tt(L){At.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),At.copy(L))}function et(L,j){let ft=c.get(j);ft===void 0&&(ft=new WeakMap,c.set(j,ft));let Mt=ft.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,Mt,Mt),ft.set(L,Mt))}function Tt(L,j,ft){let Rt=c.get(j).get(L);l[Rt]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ft),l[Rt]=ft)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},lt=null,vt={},f={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,T=null,b=null,C=null,E=null,x=null,w=new fe(0,0,0),N=0,I=!1,k=null,W=null,O=null,G=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Qt,bindFramebuffer:Le,getBoundFramebuffer:jt,drawBuffers:de,useProgram:ce,setBlending:gt,setMaterial:Ot,setFlipSided:V,setCullFace:ht,setLineWidth:st,setPolygonOffset:_t,setScissorTest:mt,activeTexture:yt,bindTexture:D,unbindTexture:ae,compressedTexImage2D:Jt,compressedTexImage3D:ee,texImage2D:q,texImage3D:ut,pixelStorei:bt,getParameter:at,updateUBOMapping:et,uniformBlockBinding:Tt,texStorage2D:R,texStorage3D:y,texSubImage2D:ct,texSubImage3D:ge,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Gt,scissor:Et,viewport:tt,reset:Bt}}function y2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return g?new OffscreenCanvas(R,y):zs("canvas")}function _(R,y,q){let ut=1,at=Gt(R);if((at.width>q||at.height>q)&&(ut=q/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(ut*at.width),Et=Math.floor(ut*at.height);f===void 0&&(f=m(bt,Et));let tt=y?m(bt,Et):f;return tt.width=bt,tt.height=Et,tt.getContext("2d").drawImage(R,0,0,bt,Et),oe("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+bt+"x"+Et+")."),tt}else return"data"in R&&oe("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function T(R){return R.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,y,q,ut,at,bt=!1){if(R!==null){if(i[R]!==void 0)return i[R];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Et;ut&&(Et=t.get("EXT_texture_norm16"),Et||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&Et&&(tt=Et.R16_EXT),q===i.SHORT&&Et&&(tt=Et.R16_SNORM_EXT)),y===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),y===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&Et&&(tt=Et.RG16_EXT),q===i.SHORT&&Et&&(tt=Et.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&(q===i.UNSIGNED_SHORT&&Et&&(tt=Et.RGB16_EXT),q===i.SHORT&&Et&&(tt=Et.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),y===i.RGBA){let et=bt?zr:be.getTransfer(at);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=et===De?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Et&&(tt=Et.RGBA16_EXT),q===i.SHORT&&Et&&(tt=Et.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,y){let q;return R?y===null||y===Vn||y===fs?q=i.DEPTH24_STENCIL8:y===vn?q=i.DEPTH32F_STENCIL8:y===hr&&(q=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vn||y===fs?q=i.DEPTH_COMPONENT24:y===vn?q=i.DEPTH_COMPONENT32F:y===hr&&(q=i.DEPTH_COMPONENT16),q}function w(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function N(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),v.register(R,y,y)}function I(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function k(R){O(R.target)}function W(R){G(R.target)}function O(R){R.removeEventListener("dispose",k),I(R),Q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function G(R){R.removeEventListener("dispose",W),I(R),rt(R)}function B(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):O(y))}p.clear(),h.clear()}function Q(R){let y=n.get(R);if(y.__webglInit===void 0)return;let q=R.source,ut=d.get(q);if(ut){let at=ut[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&Y(R),Object.keys(ut).length===0&&d.delete(q)}n.remove(R)}function Y(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let q=R.source,ut=d.get(q);delete ut[y.__cacheKey],a.memory.textures--}function rt(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&O(q),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let bt=0;bt<y.__webglFramebuffer[at].length;bt++)i.deleteFramebuffer(y.__webglFramebuffer[at][bt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ut=R.textures;for(let at=0,bt=ut.length;at<bt;at++){let Et=n.get(ut[at]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(ut[at])}n.remove(R)}let J=0;function lt(){J=0}function vt(){return J}function Nt(R){J=R}function ne(){let R=J;return R>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function K(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function At(R,y){let q=n.get(R);if(R.isVideoTexture&&ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ut=R.image;if(ut===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(q,R,y);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+y)}function kt(R,y){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){gt(q,R,y);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+y)}function Zt(R,y){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){gt(q,R,y);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+y)}function wt(R,y){let q=n.get(R);if(R.version>0&&q.__version!==R.version){Ot(q,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+y)}let Qt={[ss]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Le={[He]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[Qc]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[tf]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},jt={[rf]:i.NEVER,[lh]:i.ALWAYS,[af]:i.LESS,[ah]:i.LEQUAL,[of]:i.EQUAL,[oh]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function de(R,y){let q=y.magFilter,ut=y.minFilter;if(y.type===vn&&y.format!==ei&&y.format!==ri&&t.has("OES_texture_float_linear")===!1&&((q!==He||ut!==He&&ut!==jo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=He,ut=ut!==He&&ut!==xn&&y.mipmaps.length>0?jo:He),i.texParameteri(R,i.TEXTURE_WRAP_S,Qt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Qt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Qt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Le[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Le[ut]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,jt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===He||y.minFilter!==Qc&&y.minFilter!==us||y.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ce(R,y){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",k),N(y));let ut=y.source,at=d.get(ut);at===void 0&&(at={},d.set(ut,at));let bt=K(y);if(bt!==R.__cacheKey){at[bt]===void 0&&(at[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[bt].usedTimes++;let Et=at[R.__cacheKey];Et!==void 0&&(at[R.__cacheKey].usedTimes--,Et.usedTimes===0&&Y(y)),R.__cacheKey=bt,R.__webglTexture=at[bt].texture}return q}function ot(R,y,q){return Math.floor(Math.floor(R/q)/y)}function St(R,y,q,ut){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,q,ut,y.data);else{bt.sort((Bt,L)=>Bt.start-L.start);let Et=0;for(let Bt=1;Bt<bt.length;Bt++){let L=bt[Et],j=bt[Bt],ft=L.start+L.count,Mt=ot(j.start,y.width,4),Rt=ot(L.start,y.width,4);j.start<=ft+1&&Mt===Rt&&ot(j.start+j.count-1,y.width,4)===Mt?L.count=Math.max(L.count,j.start+j.count-L.start):(++Et,bt[Et]=j)}bt.length=Et+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Bt=0,L=bt.length;Bt<L;Bt++){let j=bt[Bt],ft=Math.floor(j.start/4),Mt=Math.ceil(j.count/4),Rt=ft%y.width,Lt=Math.floor(ft/y.width),Kt=Mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Lt,Kt,dt,q,ut,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function gt(R,y,q){let ut=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ut=i.TEXTURE_3D);let at=ce(R,y),bt=y.source;e.bindTexture(ut,R.__webglTexture,i.TEXTURE0+q);let Et=n.get(bt);if(bt.version!==Et.__version||at===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let dt=be.getPrimaries(be.workingColorSpace),pe=y.colorSpace===bi?null:be.getPrimaries(y.colorSpace),$t=y.colorSpace===bi||dt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let et=_(y.image,!1,s.maxTextureSize);et=Xt(y,et);let Tt=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type),L=E(y.internalFormat,Tt,Bt,y.normalized,y.colorSpace,y.isVideoTexture);de(ut,y);let j,ft=y.mipmaps,Mt=y.isVideoTexture!==!0,Rt=Et.__version===void 0||at===!0,Lt=bt.dataReady,Kt=w(y,et);if(y.isDepthTexture)L=x(y.format===ri,y.type),Rt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,Tt,Bt,null));else if(y.isDataTexture)if(ft.length>0){Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,ft[0].width,ft[0].height);for(let dt=0,pe=ft.length;dt<pe;dt++)j=ft[dt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Tt,Bt,j.data):e.texImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,Tt,Bt,j.data);y.generateMipmaps=!1}else Mt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,et.width,et.height),Lt&&St(y,et,Tt,Bt)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,Tt,Bt,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Mt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,L,ft[0].width,ft[0].height,et.depth);for(let dt=0,pe=ft.length;dt<pe;dt++)if(j=ft[dt],y.format!==Xn)if(Tt!==null)if(Mt){if(Lt)if(y.layerUpdates.size>0){let $t=mh(j.width,j.height,y.format,y.type);for(let Ct of y.layerUpdates){let he=j.data.subarray(Ct*$t/j.data.BYTES_PER_ELEMENT,(Ct+1)*$t/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ct,j.width,j.height,1,Tt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,et.depth,Tt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,L,j.width,j.height,et.depth,0,j.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,et.depth,Tt,Bt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,L,j.width,j.height,et.depth,0,Tt,Bt,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Mt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,L,ft[0].width,ft[0].height);for(let dt=0,pe=ft.length;dt<pe;dt++)j=ft[dt],y.format!==Xn?Tt!==null?Mt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Tt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,j.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,Tt,Bt,j.data):e.texImage2D(i.TEXTURE_2D,dt,L,j.width,j.height,0,Tt,Bt,j.data)}else if(y.isDataArrayTexture)if(Mt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,L,et.width,et.height,et.depth),Lt)if(y.layerUpdates.size>0){let dt=mh(et.width,et.height,y.format,y.type);for(let pe of y.layerUpdates){let $t=et.data.subarray(pe*dt/et.data.BYTES_PER_ELEMENT,(pe+1)*dt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,et.width,et.height,1,Tt,Bt,$t)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Tt,Bt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,Tt,Bt,et.data);else if(y.isData3DTexture)Mt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Kt,L,et.width,et.height,et.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Tt,Bt,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,Tt,Bt,et.data);else if(y.isFramebufferTexture){if(Rt)if(Mt)e.texStorage2D(i.TEXTURE_2D,Kt,L,et.width,et.height);else{let dt=et.width,pe=et.height;for(let $t=0;$t<Kt;$t++)e.texImage2D(i.TEXTURE_2D,$t,L,dt,pe,0,Tt,Bt,null),dt>>=1,pe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==dt){dt.appendChild(et),h.add(y),dt.onpaint=he=>{let Ue=he.changedElements;for(let rn of h)Ue.includes(rn.image)&&(rn.needsUpdate=!0)},dt.requestPaint();return}let pe;try{pe=dt.getElementImageDefaultSize(et)}catch(he){if(he.name!=="InvalidStateError")throw he;dt.requestPaint();return}let $t=Math.ceil(pe.width),Ct=Math.ceil(pe.height);if($t===0||Ct===0)return;(Rt||R.__width!==$t||R.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=$t,R.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:$t,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(Mt&&Rt){let dt=Gt(ft[0]);e.texStorage2D(i.TEXTURE_2D,Kt,L,dt.width,dt.height)}for(let dt=0,pe=ft.length;dt<pe;dt++)j=ft[dt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Tt,Bt,j):e.texImage2D(i.TEXTURE_2D,dt,L,Tt,Bt,j);y.generateMipmaps=!1}else if(Mt){if(Rt){let dt=Gt(et);e.texStorage2D(i.TEXTURE_2D,Kt,L,dt.width,dt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Bt,et)}else e.texImage2D(i.TEXTURE_2D,0,L,Tt,Bt,et);T(y)&&y.mipmapsAutoUpdate===!0&&b(ut),Et.__version=bt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ot(R,y,q){if(y.image.length!==6)return;let ut=ce(R,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let bt=n.get(at);if(at.version!==bt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let Et=be.getPrimaries(be.workingColorSpace),tt=y.colorSpace===bi?null:be.getPrimaries(y.colorSpace),et=y.colorSpace===bi||Et===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ct=0;Ct<6;Ct++)!Tt&&!Bt?L[Ct]=_(y.image[Ct],!0,s.maxCubemapSize):L[Ct]=Bt?y.image[Ct].image:y.image[Ct],L[Ct]=Xt(y,L[Ct]);let j=L[0],ft=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),Rt=E(y.internalFormat,ft,Mt,y.normalized,y.colorSpace),Lt=y.isVideoTexture!==!0,Kt=bt.__version===void 0||ut===!0,dt=at.dataReady,pe=w(y,j);de(i.TEXTURE_CUBE_MAP,y);let $t;if(y.isDepthTexture){if(Rt=x(y.format===ri,y.type),Kt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,j.width,j.height,0,ft,Mt,null)}else if(Tt){Lt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Rt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){$t=L[Ct].mipmaps;for(let he=0;he<$t.length;he++){let Ue=$t[he];y.format!==Xn?ft!==null?Lt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ue.width,Ue.height,ft,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Rt,Ue.width,Ue.height,0,Ue.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,0,0,Ue.width,Ue.height,ft,Mt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he,Rt,Ue.width,Ue.height,0,ft,Mt,Ue.data)}}}else{if($t=y.mipmaps,Lt&&Kt){$t.length>0&&pe++;let Ct=Gt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Rt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Bt){Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,L[Ct].width,L[Ct].height,ft,Mt,L[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,L[Ct].width,L[Ct].height,0,ft,Mt,L[Ct].data);for(let he=0;he<$t.length;he++){let rn=$t[he].image[Ct].image;Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,rn.width,rn.height,ft,Mt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Rt,rn.width,rn.height,0,ft,Mt,rn.data)}}else{Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ft,Mt,L[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Rt,ft,Mt,L[Ct]);for(let he=0;he<$t.length;he++){let Ue=$t[he];Lt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,0,0,ft,Mt,Ue.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,he+1,Rt,ft,Mt,Ue.image[Ct])}}}T(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),bt.__version=at.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function V(R,y,q,ut,at,bt){let Et=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=E(q.internalFormat,Et,tt,q.normalized,q.colorSpace),Tt=n.get(y),Bt=n.get(q);if(Bt.__renderTarget=y,!Tt.__hasExternalTextures){let L=Math.max(1,y.width>>bt),j=Math.max(1,y.height>>bt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,bt,et,L,j,y.depth,0,Et,tt,null):e.texImage2D(at,bt,et,L,j,0,Et,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,at,Bt.__webglTexture,0,ee(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,at,Bt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(R,y,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ut=y.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,bt=x(y.stencilBuffer,at),Et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(y),bt,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(y),bt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,bt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let ut=y.textures;for(let at=0;at<ut.length;at++){let bt=ut[at],Et=r.convert(bt.format,bt.colorSpace),tt=r.convert(bt.type),et=E(bt.internalFormat,Et,tt,bt.normalized,bt.colorSpace);ct(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(y),et,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(y),et,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,et,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(R,y,q){let ut=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(y.depthTexture);at.__renderTarget=y;let bt=ut?y.depthTexture.image[0]:y.depthTexture.image;(!at.__webglTexture||bt.width!==y.width||bt.height!==y.height)&&(bt.width=y.width,bt.height=y.height,y.depthTexture.needsUpdate=!0),ut?wt(y.depthTexture,0):At(y.depthTexture,0);let Et=at.__webglTexture,tt=ee(y),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Tt=y.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,et,Et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,et,Et,0);else if(y.depthTexture.format===ri)ct(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,et,Et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,et,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(R){let y=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ut){let at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=ut}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let ut=0;ut<6;ut++)st(y.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?st(y.__webglFramebuffer[0],R,0):st(y.__webglFramebuffer,R,0);else if(q){y.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ut]),y.__webglDepthbuffer[ut]===void 0)y.__webglDepthbuffer[ut]=i.createRenderbuffer(),ht(y.__webglDepthbuffer[ut],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=y.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ht(y.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(R,y,q){let ut=n.get(R);y!==void 0&&V(ut.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&_t(R)}function yt(R){let y=R.texture,q=n.get(R),ut=n.get(y);R.addEventListener("dispose",W),N(R);let at=R.textures,bt=R.isWebGLCubeRenderTarget===!0,Et=at.length>1;if(Et||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=y.version,a.memory.textures++),bt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<y.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Et)for(let tt=0,et=at.length;tt<et;tt++){let Tt=n.get(at[tt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){let et=at[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let Tt=r.convert(et.format,et.colorSpace),Bt=r.convert(et.type),L=E(et.internalFormat,Tt,Bt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),j=ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),de(i.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)V(q.__webglFramebuffer[tt][et],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else V(q.__webglFramebuffer[tt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let tt=0,et=at.length;tt<et;tt++){let Tt=at[tt],Bt=n.get(Tt),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Bt.__webglTexture),de(L,Tt),V(q.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+tt,L,0),T(Tt)&&b(L)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),de(tt,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)V(q.__webglFramebuffer[et],R,y,i.COLOR_ATTACHMENT0,tt,et);else V(q.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,tt,0);T(y)?b(tt):y.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&_t(R)}function D(R){let y=R.textures;for(let q=0,ut=y.length;q<ut;q++){let at=y[q];if(T(at)&&at.mipmapsAutoUpdate===!0){let bt=C(R),Et=n.get(at).__webglTexture;e.bindTexture(bt,Et),b(bt),e.unbindTexture()}}}let ae=[];function Jt(R){if(R.samples>0){if(ct(R)===!1){let y=R.textures,q=R.width,ut=R.height,at=i.COLOR_BUFFER_BIT,bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),tt=y.length>1;if(tt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let Bt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,q,ut,0,0,q,ut,at,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ae.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let Bt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ee(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ge(R){let y=a.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Xt(R,y){let q=R.colorSpace,ut=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==kr&&q!==bi&&(be.getTransfer(q)===De?(ut!==Xn||at!==Sn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",q)),y}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=lt,this.getTextureUnits=vt,this.setTextureUnits=Nt,this.setTexture2D=At,this.setTexture2DArray=kt,this.setTexture3D=Zt,this.setTextureCube=wt,this.rebindTextures=mt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ct,this.dispose=B}function M2(i,t){function e(n,s=bi){let r,a=be.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===Xn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===_a)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===va||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===ya||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var b2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S2=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:b2,fragmentShader:S2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Ih,m={},_=e.getContextAttributes(),T=null,b=null,C=[],E=[],x=new pt,w=null,N=null,I=new ln;I.viewport=new Fe;let k=new ln;k.viewport=new Fe;let W=[I,k],O=new Zo,G=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let At=C[K];return At===void 0&&(At=new Ws,C[K]=At),At.getTargetRaySpace()},this.getControllerGrip=function(K){let At=C[K];return At===void 0&&(At=new Ws,C[K]=At),At.getGripSpace()},this.getHand=function(K){let At=C[K];return At===void 0&&(At=new Ws,C[K]=At),At.getHandSpace()};function Q(K){let At=E.indexOf(K.inputSource);if(At===-1)return;let kt=C[At];kt!==void 0&&(kt.update(K.inputSource,K.frame,c||a),kt.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",rt);for(let K=0;K<C.length;K++){let At=E[K];At!==null&&(E[K]=null,C[K].disconnect(At))}G=null,B=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,b=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",rt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Zt=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=_.stencil?ri:ei,Zt=_.stencil?fs:Vn);let Qt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Rn(f.textureWidth,f.textureHeight,{format:Xn,type:Sn,depthTexture:new yi(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let kt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function rt(K){for(let At=0;At<K.removed.length;At++){let kt=K.removed[At],Zt=E.indexOf(kt);Zt>=0&&(E[Zt]=null,C[Zt].disconnect(kt))}for(let At=0;At<K.added.length;At++){let kt=K.added[At],Zt=E.indexOf(kt);if(Zt===-1){for(let Qt=0;Qt<C.length;Qt++)if(Qt>=E.length){E.push(kt),Zt=Qt;break}else if(E[Qt]===null){E[Qt]=kt,Zt=Qt;break}if(Zt===-1)break}let wt=C[Zt];wt&&wt.connect(kt)}}function J(K,At){At===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(At.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let At=K.near,kt=K.far;g.texture!==null&&(g.depthNear>0&&(At=g.depthNear),g.depthFar>0&&(kt=g.depthFar)),O.near=k.near=I.near=At,O.far=k.far=I.far=kt,(G!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),G=O.near,B=O.far),O.layers.mask=K.layers.mask|6,I.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let Zt=K.parent,wt=O.cameras;J(O,Zt);for(let Qt=0;Qt<wt.length;Qt++)J(wt[Qt],Zt);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),lt(K,O,Zt)};function lt(K,At,kt){kt===null?K.matrix.copy(At.matrixWorld):(K.matrix.copy(kt.matrixWorld),K.matrix.invert(),K.matrix.multiply(At.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(At.projectionMatrix),K.projectionMatrixInverse.copy(At.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Eo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(K){return m[K]};let vt=null;function Nt(K,At){if(u=At.getViewerPose(c||a),p=At,u!==null){let kt=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Zt=!1;kt.length!==O.cameras.length&&(O.cameras.length=0,Zt=!0);for(let jt=0;jt<kt.length;jt++){let de=kt[jt],ce=null;if(d!==null)ce=d.getViewport(de);else{let St=h.getViewSubImage(f,de);ce=St.viewport,jt===0&&(t.setRenderTargetTextures(b,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(b))}let ot=W[jt];ot===void 0&&(ot=new ln,ot.layers.enable(jt),ot.viewport=new Fe,W[jt]=ot),ot.matrix.fromArray(de.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(de.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ce.x,ce.y,ce.width,ce.height),jt===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Zt===!0&&O.cameras.push(ot)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let jt=h.getDepthInformation(kt[0]);jt&&jt.isValid&&jt.texture&&g.init(jt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let jt=0;jt<kt.length;jt++){let de=kt[jt].camera;if(de){let ce=m[de];ce||(ce=new $r,m[de]=ce);let ot=h.getCameraImage(de);ce.sourceTexture=ot}}}}for(let kt=0;kt<C.length;kt++){let Zt=E[kt],wt=C[kt];Zt!==null&&wt!==void 0&&wt.update(Zt,At,c||a)}vt&&vt(K,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),p=null}let ne=new qf;ne.setAnimationLoop(Nt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}},E2=new Te,nd=new ue;nd.set(-1,0,0,0,1,0,0,0,1);function w2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,fh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,b=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T2(i,t,e,n){let s={},r={};function a(_,T){let b=T.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let C=T.program;n.updateUBOMapping(_,C);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=i.createBuffer(),b=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],b=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=b.length;E<x;E++){let w=b[E];if(Array.isArray(w))for(let N=0,I=w.length;N<I;N++)u(w[N],E,N,C);else u(w,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,b,C){if(f(_,T,b,C)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let I=x[N],k=v(I,!0);h(I,_.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function h(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function f(_,T,b,C){let E=_.value,x=T+"_"+b;if(Array.isArray(E)){C[x]===void 0&&(C[x]=[]);let w=C[x],N=!1;for(let I=0;I<E.length;I++)d(E[I],w,I)===!0&&(N=!0);return N}return d(E,C,x)}function d(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let C=T[b];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let T=_.uniforms,b=0,C=16;for(let x=0,w=T.length;x<w;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let I=0,k=N.length;I<k;I++){let W=N[I],O=Array.isArray(W.value)?W.value:[W.value],G=Array.isArray(T[x])||Array.isArray(W.value),B=b;for(let Y=0,rt=O.length;Y<rt;Y++){let J=O[Y],lt=v(J,G),vt=b%C,Nt=vt%lt.boundary,ne=vt+Nt;b+=Nt,ne!==0&&C-ne<lt.storage&&(b+=C-ne),Y===0&&(B=b),b+=lt.storage}let Q=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Q((b-B)/Float32Array.BYTES_PER_ELEMENT),W.__offset=B}}let E=b%C;return E>0&&(b+=C-E),_.__size=b,_.__cache={},this}function v(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let T=_.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var A2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function R2(){return ai===null&&(ai=new Xr(A2,16,16,Wi,Wn),ai.name="DFG_LUT",ai.minFilter=xn,ai.magFilter=xn,ai.wrapS=jn,ai.wrapT=jn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Ea=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([rl,sl,il]),m=new Set([Sn,Vn,hr,fs,tl,el]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,W=null,O=null,G=null,B=null;this._outputColorSpace=nn;let Q=0,Y=0,rt=null,J=-1,lt=null,vt=new Fe,Nt=new Fe,ne=null,K=new fe(0),At=0,kt=e.width,Zt=e.height,wt=1,Qt=null,Le=null,jt=new Fe(0,0,kt,Zt),de=new Fe(0,0,kt,Zt),ce=!1,ot=new Ni,St=new Ro,gt=!1,Ot=!1,V=new Te,ht=new U,st=new Fe,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function yt(){return rt===null?wt:1}let D=n;function ae(M,F){return e.getContext(M,F)}let Jt,ee,ct,ge,Xt,Gt,R,y,q,ut,at,bt,Et,tt,et,Tt,Bt,L,j,ft,Mt,Rt,Lt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let F="webgl2";if(D=ae(F,M),D===null)throw ae(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(M){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),re("WebGLRenderer: "+M.message),M}function Kt(){Jt=new k1(D),Jt.init(),Mt=new M2(D,Jt),ee=new R1(D,Jt,t,Mt),ct=new v2(D,Jt),ee.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),O=D.createFramebuffer(),G=D.createFramebuffer(),B=D.createFramebuffer(),ge=new G1(D),Xt=new r2,Gt=new y2(D,Jt,ct,Xt,ee,Mt,ge),R=new B1(I),y=new H0(D),Rt=new T1(D,y),q=new z1(D,y,ge,Rt),ut=new W1(D,q,y,Rt,ge),L=new V1(D,ee,Gt),et=new C1(Xt),at=new s2(I,R,Jt,ee,Rt,et),bt=new w2(I,Xt),Et=new o2,tt=new d2(Jt),Bt=new w1(I,R,ct,ut,p,l),Tt=new _2(I,ut,ee),Lt=new T2(D,ge,ee,ct),j=new A1(D,Jt,ge),ft=new H1(D,Jt,ge),ge.programs=at.programs,I.capabilities=ee,I.extensions=Jt,I.properties=Xt,I.renderLists=Et,I.shadowMap=Tt,I.state=ct,I.info=ge}v!==Sn&&(N=new q1(v,e.width,e.height,o,s,r));let dt=new Ph(I,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(M){M===void 0||M===wt||(wt=M,this.setSize(kt,Zt,!1))},this.getSize=function(M){return M.set(kt,Zt)},this.setSize=function(M,F,Z=!0){if(dt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=M,Zt=F,e.width=Math.floor(M*wt),e.height=Math.floor(F*wt),Z===!0&&(e.style.width=M+"px",e.style.height=F+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(kt*wt,Zt*wt).floor()},this.setDrawingBufferSize=function(M,F,Z){kt=M,Zt=F,wt=Z,e.width=Math.floor(M*Z),e.height=Math.floor(F*Z),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(v===Sn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(vt)},this.getViewport=function(M){return M.copy(jt)},this.setViewport=function(M,F,Z,$){M.isVector4?jt.set(M.x,M.y,M.z,M.w):jt.set(M,F,Z,$),ct.viewport(vt.copy(jt).multiplyScalar(yt()).round())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,F,Z,$){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,F,Z,$),ct.scissor(Nt.copy(de).multiplyScalar(yt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(M){ct.setScissorTest(ce=M)},this.setOpaqueSort=function(M){Qt=M},this.setTransparentSort=function(M){Le=M},this.getClearColor=function(M){return M.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Z=!0){let $=0;if(M){let X=!1;if(rt!==null){let Pt=rt.texture.format;X=g.has(Pt)}if(X){let Pt=rt.texture.type,Vt=m.has(Pt),It=Bt.getClearColor(),Ut=Bt.getClearAlpha(),te=It.r,ie=It.g,xe=It.b;Vt?(_[0]=te,_[1]=ie,_[2]=xe,_[3]=Ut,D.clearBufferuiv(D.COLOR,0,_)):(T[0]=te,T[1]=ie,T[2]=xe,T[3]=Ut,D.clearBufferiv(D.COLOR,0,T))}else $|=D.COLOR_BUFFER_BIT}F&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),W=M},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N!==null&&N.dispose(),Bt.dispose(),Et.dispose(),tt.dispose(),Gt.dispose(),Xt.dispose(),R.dispose(),ut.dispose(),q.dispose(),Rt.dispose(),Lt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",br),dt.removeEventListener("sessionend",Sr),Fn.stop()};function pe(M){M.preventDefault(),Hr("WebGLRenderer: Context Lost."),k=!0}function $t(){Hr("WebGLRenderer: Context Restored."),k=!1;let M=ge.autoReset,F=Tt.enabled,Z=Tt.autoUpdate,$=Tt.needsUpdate,X=Tt.type;Kt(),ge.autoReset=M,Tt.enabled=F,Tt.autoUpdate=Z,Tt.needsUpdate=$,Tt.type=X}function Ct(M){re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function he(M){let F=M.target;F.removeEventListener("dispose",he),Ue(F)}function Ue(M){rn(M),Xt.remove(M)}function rn(M){let F=Xt.get(M).programs;F!==void 0&&(F.forEach(function(Z){at.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&at.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Z,$,X,Pt){F===null&&(F=_t);let Vt=X.isMesh&&X.matrixWorld.determinantAffine()<0,It=Ai(M,F,Z,$,X);ct.setMaterial($,Vt);let Ut=Z.index,te=1;if($.wireframe===!0){if(Ut=q.getWireframeAttribute(Z),Ut===void 0)return;te=2}let ie=Z.drawRange,xe=Z.attributes.position,Ht=ie.start*te,le=(ie.start+ie.count)*te;Pt!==null&&(Ht=Math.max(Ht,Pt.start*te),le=Math.min(le,(Pt.start+Pt.count)*te)),Ut!==null?(Ht=Math.max(Ht,0),le=Math.min(le,Ut.count)):xe!=null&&(Ht=Math.max(Ht,0),le=Math.min(le,xe.count));let Pe=le-Ht;if(Pe<0||Pe===1/0)return;Rt.setup(X,$,It,Z,Ut);let Me,Re=j;if(Ut!==null&&(Me=y.get(Ut),Re=ft,Re.setIndex(Me)),X.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*yt()),Re.setMode(D.LINES)):Re.setMode(D.TRIANGLES);else if(X.isLine){let We=$.linewidth;We===void 0&&(We=1),ct.setLineWidth(We*yt()),X.isLineSegments?Re.setMode(D.LINES):X.isLineLoop?Re.setMode(D.LINE_LOOP):Re.setMode(D.LINE_STRIP)}else X.isPoints?Re.setMode(D.POINTS):X.isSprite&&Re.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Wt=X._multiDrawCounts,Ve=X._multiDrawCount,Ce=Ut?y.get(Ut).bytesPerElement:1,$n=Xt.get($).currentProgram.getUniforms();for(let Xe=0;Xe<Ve;Xe++)$n.setValue(D,"_gl_DrawID",Xe),Re.render(We[Xe]/Ce,Wt[Xe])}else if(X.isInstancedMesh)Re.renderInstances(Ht,Pe,X.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Wt=Math.min(Z.instanceCount,We);Re.renderInstances(Ht,Pe,Wt)}else Re.render(Ht,Pe)};function ci(M,F,Z,$){W!==null&&M.isNodeMaterial&&W.setObject($,M),gt===!0&&et.setState(M,Z,!1),M.transparent===!0&&M.side===_n&&M.forceSinglePass===!1?(M.side=fn,M.needsUpdate=!0,Ti(M,F,$),M.side=Gi,M.needsUpdate=!0,Ti(M,F,$),M.side=_n):Ti(M,F,$)}this.compile=function(M,F,Z=null){Z===null&&(Z=M),W!==null&&W.renderStart(M,F,Z),E=tt.get(Z),E.init(F),w.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),M!==Z&&M.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),W!==null&&W.updateLights(E.state.lightsArray),Ot=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Ot),gt===!0&&et.setGlobalState(this.clippingPlanes,F),W!==null&&Tt.render(E.state.shadowsArray,Z,F);let $=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pt=X.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let It=Pt[Vt];ci(It,Z,F,X),$.add(It)}else ci(Pt,Z,F,X),$.add(Pt)}),E=w.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(M,F,Z=null){let $=this.compile(M,F,Z);return new Promise(X=>{function Pt(){if($.forEach(function(Vt){let Ut=Xt.get(Vt).currentProgram;(Ut===void 0||Ut.isReady())&&$.delete(Vt)}),$.size===0){X(M);return}setTimeout(Pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ji=null;function Ra(M){Ji&&Ji(M)}function br(){Fn.stop()}function Sr(){Fn.start()}let Fn=new qf;Fn.setAnimationLoop(Ra),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(M){Ji=M,dt.setAnimationLoop(M),M===null?Fn.stop():Fn.start()},dt.addEventListener("sessionstart",br),dt.addEventListener("sessionend",Sr),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(M,F);let Z=dt.enabled===!0&&dt.isPresenting===!0,$=N!==null&&(rt===null||Z)&&N.begin(I,rt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,F,rt),E=tt.get(M,w.length),E.init(F),E.state.textureUnits=Gt.getTextureUnits(),w.push(E),V.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):ot.setFromProjectionMatrix(V,Un,F.reversedDepth),Ot=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Ot),C=Et.get(M,x.length),C.init(),x.push(C),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Vt=I.xr.getDepthSensingMesh();Vt!==null&&hi(Vt,F,-1/0,I.sortObjects)}hi(M,F,0,I.sortObjects),C.finish(),W!==null&&W.updateLights(E.state.lightsArray),I.sortObjects===!0&&C.sort(Qt,Le),mt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,mt&&Bt.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),gt===!0&&et.beginShadows();let X=E.state.shadowsArray;if(Tt.render(X,M,F),gt===!0&&et.endShadows(),($&&N.hasRenderPass())===!1){let Vt=C.opaque,It=C.transmissive;if(E.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(It.length>0)for(let te=0,ie=Ut.length;te<ie;te++){let xe=Ut[te];wi(Vt,It,M,xe)}mt&&Bt.render(M);for(let te=0,ie=Ut.length;te<ie;te++){let xe=Ut[te];Kl(C,M,xe,xe.viewport)}}else It.length>0&&wi(Vt,It,M,F),mt&&Bt.render(M),Kl(C,M,F)}rt!==null&&Y===0&&(Gt.updateMultisampleRenderTarget(rt),Gt.updateRenderTargetMipmap(rt)),$&&N.end(I),M.isScene===!0&&M.onAfterRender(I,M,F),Rt.resetDefaultState(),J=-1,lt=null,w.pop(),w.length>0?(E=w[w.length-1],Gt.setTextureUnits(E.state.textureUnits),gt===!0&&et.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,W!==null&&W.renderEnd()};function hi(M,F,Z,$){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Vt=F.isArrayCamera?St:ot;if(!M.frustumCulled||M.intersectsFrustum(Vt)){$&&st.setFromMatrixPosition(M.matrixWorld).applyMatrix4(V);let It=ut.update(M),Ut=M.material;Ut.visible&&C.push(M,It,Ut,Z,st.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Vt=F.isArrayCamera?St:ot;if(!M.frustumCulled||M.intersectsFrustum(Vt)){let It=ut.update(M),Ut=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),st.copy(M.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),st.copy(It.boundingSphere.center)),st.applyMatrix4(M.matrixWorld).applyMatrix4(V)),Array.isArray(Ut)){let te=It.groups;for(let ie=0,xe=te.length;ie<xe;ie++){let Ht=te[ie],le=Ut[Ht.materialIndex];le&&le.visible&&C.push(M,It,le,Z,st.z,Ht,F)}}else Ut.visible&&C.push(M,It,Ut,Z,st.z,null,F)}}}let Pt=M.children;for(let Vt=0,It=Pt.length;Vt<It;Vt++)hi(Pt[Vt],F,Z,$)}function Kl(M,F,Z,$){let{opaque:X,transmissive:Pt,transparent:Vt}=M;E.setupLightsView(Z),gt===!0&&et.setGlobalState(I.clippingPlanes,Z),$&&ct.viewport(vt.copy($)),X.length>0&&Yn(X,F,Z),Pt.length>0&&Yn(Pt,F,Z),Vt.length>0&&Yn(Vt,F,Z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function wi(M,F,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Ht=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Rn(1,1,{generateMipmaps:!0,type:Ht?Wn:Sn,minFilter:us,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[$.id],Vt=$.viewport||vt;Pt.setSize(Vt.z*I.transmissionResolutionScale,Vt.w*I.transmissionResolutionScale);let It=I.getRenderTarget(),Ut=I.getActiveCubeFace(),te=I.getActiveMipmapLevel();I.setRenderTarget(Pt),I.getClearColor(K),At=I.getClearAlpha(),At<1&&I.setClearColor(16777215,.5),I.clear(),mt&&Bt.render(Z);let ie=I.toneMapping;I.toneMapping=si;let xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),gt===!0&&et.setGlobalState(I.clippingPlanes,$),Yn(M,Z,$),Gt.updateMultisampleRenderTarget(Pt),Gt.updateRenderTargetMipmap(Pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let le=0,Pe=F.length;le<Pe;le++){let Me=F[le],{object:Re,geometry:We,material:Wt,group:Ve}=Me;if(Wt.side===_n&&Re.layers.test($.layers)){let Ce=Wt.side;Wt.side=fn,Wt.needsUpdate=!0,gs(Re,Z,$,We,Wt,Ve),Wt.side=Ce,Wt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Gt.updateMultisampleRenderTarget(Pt),Gt.updateRenderTargetMipmap(Pt))}I.setRenderTarget(It,Ut,te),I.setClearColor(K,At),xe!==void 0&&($.viewport=xe),I.toneMapping=ie}function Yn(M,F,Z){let $=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Pt=M.length;X<Pt;X++){let Vt=M[X],{object:It,geometry:Ut,group:te}=Vt,ie=Vt.material;ie.allowOverride===!0&&$!==null&&(ie=$),It.layers.test(Z.layers)&&gs(It,F,Z,Ut,ie,te)}}function gs(M,F,Z,$,X,Pt){W!==null&&X.isNodeMaterial&&W.setObject(M,X),M.onBeforeRender(I,F,Z,$,X,Pt),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(I,F,Z,$,M,Pt),X.transparent===!0&&X.side===_n&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,I.renderBufferDirect(Z,F,$,X,M,Pt),X.side=Gi,X.needsUpdate=!0,I.renderBufferDirect(Z,F,$,X,M,Pt),X.side=_n):I.renderBufferDirect(Z,F,$,X,M,Pt),M.onAfterRender(I,F,Z,$,X,Pt)}function Ca(M){let F=0;for(let Z of M)Z.texture!==null&&F++;return F}function Ti(M,F,Z){F.isScene!==!0&&(F=_t);let $=Xt.get(M),X=E.state.lights,Pt=E.state.shadowsArray,Vt=X.state.version,It=at.getParameters(M,X.state,Pt,F,Z,E.state.lightProbeGridArray),Ut=at.getProgramCacheKey(It),te=$.programs;$.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;let ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;$.envMap=R.get(M.envMap||$.environment,ie),$.envMapRotation=$.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,te===void 0&&(M.addEventListener("dispose",he),te=new Map,$.programs=te,$.programVariants=new Map);let xe=te.get(Ut);if(xe!==void 0){if($.currentProgram===xe&&$.lightsStateVersion===Vt)return Ia(M,It),xe}else It.uniforms=at.getUniforms(M),W!==null&&M.isNodeMaterial&&W.build(M,Z,It),M.onBeforeCompile(It,I),xe=at.acquireProgram(It,Ut),te.set(Ut,xe),$.uniforms=It.uniforms;let Ht=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ht.clippingPlanes=et.uniform),Ia(M,It),$.needsLights=jl(M),$.lightsStateVersion=Vt,$.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.sunLights.value=X.state.sun,Ht.sunLightShadows.value=X.state.sunShadow,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.sunShadowMatrix.value=X.state.sunShadowMatrix,Ht.sunShadowCascade.value=X.state.sunShadowCascade,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),$.numLightProbeGrids=Ca(E.state.lightProbeGridArray),$.currentProgram=xe,$.uniformsList=null,xe}function Er(M,F,Z,$,X){let Pt=Xt.get(M),Vt=Pt.currentProgram.id+","+$+","+X,It=Pt.programVariants.get(Vt);return It===void 0?(It=Ti(M,F,Z),Pt.programVariants.set(Vt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=$,Pt.toneMapping=X),It}function xs(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=ur.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Ia(M,F){let Z=Xt.get(M);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Ai(M,F,Z,$,X){F.isScene!==!0&&(F=_t),Gt.resetTextureUnits();let Pt=F.fog,Vt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,It=rt===null?I.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:be.workingColorSpace,Ut=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,te=R.get($.envMap||Vt,Ut),ie=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,xe=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,Me=si;$.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Me=I.toneMapping);let Re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,We=Re!==void 0?Re.length:0,Wt=Xt.get($),Ve=E.state.lights;if(gt===!0&&(Ot===!0||M!==lt)){let S=M===lt&&$.id===J;et.setState($,M,S)}let Ce=!1,$n=!1;$.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Ve.state.version||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==te||$.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==et.numPlanes||Wt.numIntersection!==et.numIntersection)||Wt.vertexAlphas!==ie||Wt.vertexTangents!==xe||Wt.morphTargets!==Ht||Wt.morphNormals!==le||Wt.morphColors!==Pe||Wt.morphTargetsCount!==We||Wt.numLightProbeGrids!==Ca(E.state.lightProbeGridArray)?Ce=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Me)&&($n=!0):(Ce=!0,Wt.__version=$.version);let Xe=Wt.currentProgram;(Ce===!0||$n===!0)&&(Xe=$n===!0?Er($,F,X,It,Me):Ti($,F,X),W&&$.isNodeMaterial&&W.onUpdateProgram($,Xe,Wt));let Ki=!1,mn=!1,On=!1,we=Xe.getUniforms(),qe=Wt.uniforms;if(ct.useProgram(Xe.program)&&(Ki=!0,mn=!0,On=!0),$.id!==J&&(J=$.id,mn=!0),Ki||lt!==M){ct.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",M.projectionMatrix),we.setValue(D,"viewMatrix",M.matrixWorldInverse);let A=we.map.cameraPosition;A!==void 0&&A.setValue(D,ht.setFromMatrixPosition(M.matrixWorld)),ee.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&we.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),lt!==M&&(lt=M,mn=!0,On=!0)}if(Wt.needsLights&&(Ve.state.sunShadowMap.length>0&&we.setValue(D,"sunShadowMap",Ve.state.sunShadowMap,Gt),Ve.state.directionalShadowMap.length>0&&we.setValue(D,"directionalShadowMap",Ve.state.directionalShadowMap,Gt),Ve.state.spotShadowMap.length>0&&we.setValue(D,"spotShadowMap",Ve.state.spotShadowMap,Gt),Ve.state.pointShadowMap.length>0&&we.setValue(D,"pointShadowMap",Ve.state.pointShadowMap,Gt)),X.isSkinnedMesh){we.setOptional(D,X,"bindMatrix"),we.setOptional(D,X,"bindMatrixInverse");let S=X.skeleton;S&&(S.boneTexture===null&&S.computeBoneTexture(),we.setValue(D,"boneTexture",S.boneTexture,Gt))}X.isBatchedMesh&&(we.setOptional(D,X,"batchingTexture"),we.setValue(D,"batchingTexture",X._matricesTexture,Gt),we.setOptional(D,X,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",X._indirectTexture,Gt),we.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",X._colorsTexture,Gt));let Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&L.update(X,Z,Xe),(mn||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,we.setValue(D,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(qe.envMapIntensity.value=F.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=R2()),mn){if(we.setValue(D,"toneMappingExposure",I.toneMappingExposure),Wt.needsLights&&Pa(qe,On),Pt&&$.fog===!0&&bt.refreshFogUniforms(qe,Pt),bt.refreshMaterialUniforms(qe,$,wt,Zt,E.state.transmissionRenderTarget[M.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let S=b,A=0;for(let P of E.state.lightProbeGridArray)P.texture!==null&&(S.textures[A]=P.texture,S.min[A]=P.boundingBox.min,S.max[A]=P.boundingBox.max,S.resolution[A]=P.resolution,S.intensity[A]=P.intensity,A++);for(let P in S)S[P].length=A;qe.probesSH.value=S.textures,qe.probesMin.value=S.min,qe.probesMax.value=S.max,qe.probesResolution.value=S.resolution,qe.probesIntensity.value=S.intensity}ur.upload(D,xs(Wt),qe,Gt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ur.upload(D,xs(Wt),qe,Gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&we.setValue(D,"center",X.center),we.setValue(D,"modelViewMatrix",X.modelViewMatrix),we.setValue(D,"normalMatrix",X.normalMatrix),we.setValue(D,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let S=$.uniformsGroups;for(let A=0,P=S.length;A<P;A++){let H=S[A];Lt.update(H,Xe),Lt.bind(H,Xe)}}return Xe}function Pa(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function jl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(M,F,Z){let $=Xt.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Xt.get(M.texture).__webglTexture=F,Xt.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Z=Xt.get(M);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Z=0){rt=M,Q=F,Y=Z;let $=null,X=!1,Pt=!1;if(M){let It=Xt.get(M);if(It.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(D.FRAMEBUFFER,It.__webglFramebuffer),vt.copy(M.viewport),Nt.copy(M.scissor),ne=M.scissorTest,ct.viewport(vt),ct.scissor(Nt),ct.setScissorTest(ne),J=-1;return}else if(It.__webglFramebuffer===void 0)Gt.setupRenderTarget(M);else if(It.__hasExternalTextures)Gt.rebindTextures(M,Xt.get(M.texture).__webglTexture,Xt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ie=M.depthTexture;if(It.__boundDepthTexture!==ie){if(ie!==null&&Xt.has(ie)&&(M.width!==ie.image.width||M.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(M)}}let Ut=M.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let te=Xt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(te[F])?$=te[F][Z]:$=te[F],X=!0):M.samples>0&&Gt.useMultisampledRTT(M)===!1?$=Xt.get(M).__webglMultisampledFramebuffer:Array.isArray(te)?$=te[Z]:$=te,vt.copy(M.viewport),Nt.copy(M.scissor),ne=M.scissorTest}else vt.copy(jt).multiplyScalar(wt).round(),Nt.copy(de).multiplyScalar(wt).round(),ne=ce;if(Z!==0&&($=O),ct.bindFramebuffer(D.FRAMEBUFFER,$)&&ct.drawBuffers(M,$),ct.viewport(vt),ct.scissor(Nt),ct.setScissorTest(ne),X){let It=Xt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,It.__webglTexture,Z)}else if(Pt){let It=F;for(let Ut=0;Ut<M.textures.length;Ut++){let te=Xt.get(M.textures[Ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ut,te.__webglTexture,Z,It)}}else if(M!==null&&Z!==0){let It=Xt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,Z)}J=-1};function ui(M){let F=Xt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=ee.textureFormatReadable(M.format),F.__typeReadable=ee.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Z,$,X,Pt,Vt,It=0){if(!(M&&M.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let te=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,Ut);try{let ie=M.textures[It],xe=ie.format,Ht=ie.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let le=ui(ie);if(le.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-$&&Z>=0&&Z<=M.height-X&&D.readPixels(F,Z,$,X,Mt.convert(xe),Mt.convert(Ht),Pt)}finally{ct.bindFramebuffer(D.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(M,F,Z,$,X,Pt,Vt,It=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=M.width-$&&Z>=0&&Z<=M.height-X){let te=ct.getBoundFramebuffer(D.READ_FRAMEBUFFER);ct.bindFramebuffer(D.READ_FRAMEBUFFER,Ut);let ie=M.textures[It],xe=ie.format,Ht=ie.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let le=ui(ie);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.bufferData(D.PIXEL_PACK_BUFFER,Pt.byteLength,D.STREAM_READ),D.readPixels(F,Z,$,X,Mt.convert(xe),Mt.convert(Ht),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(D.READ_FRAMEBUFFER,te);let Me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ff(D,Me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Pe),D.deleteSync(Me),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Z=0){let $=Math.pow(2,-Z),X=Math.floor(M.image.width*$),Pt=Math.floor(M.image.height*$),Vt=F!==null?F.x:0,It=F!==null?F.y:0;Gt.setTexture2D(M,0),ct.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Vt,It,X,Pt),ct.unbindTexture()},this.copyTextureToTexture=function(M,F,Z=null,$=null,X=0,Pt=0){let Vt,It,Ut,te,ie,xe,Ht,le,Pe,Me=M.isCompressedTexture?M.mipmaps[Pt]:M.image;if(Z!==null)Vt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Ut=Z.isBox3?Z.max.z-Z.min.z:1,te=Z.min.x,ie=Z.min.y,xe=Z.isBox3?Z.min.z:0;else{let we=Math.pow(2,-X);Vt=Math.floor(M.width*we),It=Math.floor(M.height*we),M.isDataArrayTexture?Ut=Me.depth:M.isData3DTexture?Ut=Math.floor(Me.depth*we):Ut=1,te=0,ie=0,xe=0}$!==null?(Ht=$.x,le=$.y,Pe=$.z):(Ht=0,le=0,Pe=0);let Re=Mt.convert(F.format),We=Mt.convert(F.type),Wt;F.isData3DTexture?(Gt.setTexture3D(F,0),Wt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Wt=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Wt=D.TEXTURE_2D),ct.activeTexture(D.TEXTURE0),ct.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Ve=ct.getParameter(D.UNPACK_ROW_LENGTH),Ce=ct.getParameter(D.UNPACK_IMAGE_HEIGHT),$n=ct.getParameter(D.UNPACK_SKIP_PIXELS),Xe=ct.getParameter(D.UNPACK_SKIP_ROWS),Ki=ct.getParameter(D.UNPACK_SKIP_IMAGES);ct.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,te),ct.pixelStorei(D.UNPACK_SKIP_ROWS,ie),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,xe);let mn=M.isDataArrayTexture||M.isData3DTexture,On=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let we=Xt.get(M),qe=Xt.get(F),Mn=Xt.get(we.__renderTarget),S=Xt.get(qe.__renderTarget);ct.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let A=0;A<Ut;A++)mn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.get(M).__webglTexture,X,xe+A),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.get(F).__webglTexture,Pt,Pe+A)),D.blitFramebuffer(te,ie,te+Vt,ie+It,Ht,le,Ht+Vt,le+It,D.DEPTH_BUFFER_BIT,D.NEAREST);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Xt.has(M)){let we=Xt.get(M),qe=Xt.get(F);ct.bindFramebuffer(D.READ_FRAMEBUFFER,G),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let Mn=0;Mn<Ut;Mn++)mn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.__webglTexture,X,xe+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,X),On?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,Pt,Pe+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qe.__webglTexture,Pt),X!==0?D.blitFramebuffer(te,ie,te+Vt,ie+It,Ht,le,Ht+Vt,le+It,D.COLOR_BUFFER_BIT,D.NEAREST):On?D.copyTexSubImage3D(Wt,Pt,Ht,le,Pe+Mn,te,ie,Vt,It):D.copyTexSubImage2D(Wt,Pt,Ht,le,te,ie,Vt,It);ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else On?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Wt,Pt,Ht,le,Pe,Vt,It,Ut,Re,We,Me.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Wt,Pt,Ht,le,Pe,Me.width,Me.height,Ut,Re,Me.data):D.texSubImage3D(Wt,Pt,Ht,le,Pe,Vt,It,Ut,Re,We,Me):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pt,Ht,le,Vt,It,Re,We,Me.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pt,Ht,le,Me.width,Me.height,Re,Me.data):D.texSubImage2D(D.TEXTURE_2D,Pt,Ht,le,Vt,It,Re,We,Me);ct.pixelStorei(D.UNPACK_ROW_LENGTH,Ve),ct.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce),ct.pixelStorei(D.UNPACK_SKIP_PIXELS,$n),ct.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),ct.pixelStorei(D.UNPACK_SKIP_IMAGES,Ki),Pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Wt),ct.unbindTexture()},this.initRenderTarget=function(M){Xt.get(M).__webglFramebuffer===void 0&&Gt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Gt.setTextureCube(M,0):M.isData3DTexture?Gt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Gt.setTexture2DArray(M,0):Gt.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){Q=0,Y=0,rt=null,ct.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var pr=[{n:"setia",path:[[-.7,8.11],[1.31,9.23],[3.29,9.81],[5.6,9.99],[8.08,10.17],[11.21,10.37],[12.7,10.58],[13.77,11.16],[14.35,10.22],[14.68,9.23],[14.68,7.91],[14.31,5.93],[13.98,4.65],[11.38,5.14],[8.57,5.69],[5.6,6.25],[5.27,5.19],[4.86,3.38],[6.43,3.05],[7.09,4.25],[8.98,3.85]],base:[9.92,2.34],block:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],b:[[1.42,-.46,.13,.13,-79,.52,0],[1.56,-.45,.12,.12,-90,.52,0],[1.69,-.44,.14,.12,-90,.52,0],[1.83,-.43,.16,.12,-90,.52,0],[1.96,-.43,.16,.12,-90,.52,0],[2.11,-.43,.17,.14,-90,.52,0],[2.4,-.41,.25,.13,-69,.52,0],[2.53,-.39,.3,.13,-72,.52,0],[2.67,-.37,.34,.13,-72,.52,0],[2.8,-.34,.38,.13,-72,.52,0],[2.93,-.3,.4,.13,-72,.52,0],[3.06,-.26,.4,.13,-72,.52,0],[3.22,-.21,.4,.19,-72,.52,0],[14.04,-.25,.42,.17,-90,.52,0],[14.22,-.24,.43,.17,-85,.52,0],[14.15,.36,.62,.19,-90,.52,0],[14.37,.38,.24,.57,-3,.52,0],[14.82,.39,.52,.21,-90,.52,0],[14.63,.45,.4,.16,-90,.52,0],[14.52,-.27,.41,.17,-84,.52,0],[14.7,-.17,.34,.2,-84,.52,0],[14.99,-.21,.47,.2,-86,.52,0],[15.17,-.19,.32,.16,-90,.52,0],[-.43,.12,.43,.15,-90,.52,0],[-.22,.11,.39,.13,-84,.52,0],[-.08,.13,.4,.13,-85,.52,0],[.05,.14,.39,.13,-86,.52,0],[.18,.15,.4,.13,-86,.52,0],[.32,.16,.39,.13,-86,.52,0],[.45,.17,.39,.13,-86,.52,0],[.58,.18,.39,.13,-84,.52,0],[.77,.2,.4,.23,-84,.52,0],[1.43,.22,.4,.27,-85,.52,0],[1.63,.24,.39,.13,-86,.52,0],[1.77,.26,.39,.13,-86,.52,0],[1.91,.26,.4,.15,-86,.52,0],[2.26,.34,.4,.13,-72,.52,0],[2.39,.39,.42,.13,-72,.52,0],[2.52,.43,.4,.13,-72,.52,0],[2.65,.47,.4,.13,-72,.52,0],[2.78,.51,.4,.13,-72,.52,0],[2.9,.55,.4,.13,-72,.52,0],[3.03,.6,.4,.13,-72,.52,0],[3.16,.64,.4,.13,-72,.52,0],[15.47,.42,.46,.05,-90,.52,0],[15.29,.42,.39,.22,-90,.52,0],[15.08,.44,.16,.39,-3,.52,0],[-.47,.66,.4,.08,-90,.52,0],[-.26,.66,.39,.13,-84,.52,0],[-.12,.67,.4,.13,-85,.52,0],[.01,.68,.39,.13,-84,.52,0],[.15,.69,.39,.14,-85,.52,0],[.28,.7,.39,.13,-86,.52,0],[.41,.71,.4,.13,-86,.52,0],[.55,.72,.39,.13,-86,.52,0],[.72,.74,.4,.21,-85,.52,0],[1.45,.78,.4,.18,-85,.52,0],[1.61,.79,.39,.13,-85,.52,0],[1.74,.8,.39,.14,-85,.52,0],[1.89,.81,.39,.15,-85,.52,0],[2.18,.88,.4,.13,-72,.52,0],[2.31,.93,.4,.13,-72,.52,0],[2.44,.97,.4,.13,-72,.52,0],[2.57,1.02,.4,.13,-72,.52,0],[2.7,1.06,.4,.13,-72,.52,0],[2.82,1.1,.4,.13,-72,.52,0],[2.95,1.14,.4,.13,-72,.52,0],[3.08,1.18,.4,.13,-72,.52,0],[3.21,1.23,.4,.13,-72,.52,0],[3.33,1.27,.4,.13,-72,.52,0],[14.86,1.31,.39,.19,-90,.52,0],[15.05,1.31,.39,.17,-90,.52,0],[15.33,1.31,.39,.17,-90,.52,0],[15.46,1.31,.39,.07,-90,.52,0],[14.38,1.33,.39,.19,-90,.52,0],[14.57,1.33,.39,.17,-90,.52,0],[-.45,1.45,.39,.12,-90,.52,0],[-.32,1.46,.39,.13,-86,.52,0],[-.19,1.47,.39,.13,-85,.52,0],[-.05,1.48,.4,.13,-85,.52,0],[.08,1.49,.4,.13,-87,.52,0],[.21,1.5,.39,.13,-87,.52,0],[.35,1.51,.39,.13,-86,.52,0],[.48,1.52,.39,.13,-86,.52,0],[.63,1.53,.4,.15,-85,.52,0],[1.39,1.58,.39,.13,-86,.52,0],[1.53,1.58,.39,.13,-85,.52,0],[1.67,1.6,.39,.15,-86,.52,0],[2.01,1.7,.4,.13,-72,.52,0],[2.14,1.75,.4,.13,-72,.52,0],[2.27,1.79,.4,.13,-72,.52,0],[2.4,1.83,.4,.13,-72,.52,0],[2.52,1.87,.4,.13,-72,.52,0],[2.65,1.92,.4,.13,-72,.52,0],[2.78,1.96,.4,.13,-72,.52,0],[2.9,2,.4,.13,-72,.52,0],[3.03,2.05,.4,.13,-72,.52,0],[3.16,2.09,.4,.13,-72,.52,0],[3.29,2.13,.4,.13,-72,.52,0],[3.43,2.18,.4,.15,-72,.52,0],[15.43,1.89,.48,.13,-90,.52,0],[15.2,1.93,.19,.48,-13,.52,0],[15.02,1.97,.19,.49,-12,.52,0],[14.74,2.03,.19,.49,-11,.52,0],[14.51,2.07,.28,.51,-12,.52,0],[-.47,1.97,.39,.09,-90,.52,0],[-.35,1.99,.39,.12,-90,.52,0],[-.21,1.99,.39,.13,-86,.52,0],[.06,2.01,.39,.13,-87,.52,0],[-.08,2.02,.38,.13,-86,.52,0],[.32,2.03,.4,.13,-85,.52,0],[.19,2.03,.38,.13,-87,.52,0],[.46,2.04,.4,.13,-85,.52,0],[.6,2.06,.4,.15,-86,.52,0],[1.49,2.12,.42,.13,-85,.52,0],[1.35,2.12,.4,.13,-85,.52,0],[1.62,2.13,.41,.13,-85,.52,0],[1.94,2.24,.4,.13,-72,.52,0],[2.06,2.28,.4,.13,-71,.52,0],[2.19,2.33,.4,.13,-72,.52,0],[2.32,2.37,.4,.13,-72,.52,0],[2.45,2.41,.4,.13,-72,.52,0],[2.58,2.46,.4,.13,-72,.52,0],[2.7,2.5,.4,.13,-72,.52,0],[2.83,2.54,.39,.13,-72,.52,0],[2.96,2.59,.4,.13,-72,.52,0],[3.09,2.62,.41,.13,-72,.52,0],[3.22,2.67,.41,.13,-72,.52,0],[3.34,2.71,.41,.13,-72,.52,0],[3.48,2.75,.41,.15,-72,.52,0],[3.64,2.81,.4,.18,-72,.52,0],[15.39,2.83,.19,.49,-10,.52,0],[15.2,2.86,.19,.49,-11,.52,0],[15.43,3.33,.49,.14,-90,.52,0],[15.28,3.36,.19,.51,-11,.52,0],[-.28,2.82,.39,.13,-86,.52,0],[-.14,2.83,.39,.13,-86,.52,0],[-.01,2.84,.4,.12,-90,.52,0],[.12,2.85,.4,.13,-85,.52,0],[.26,2.86,.39,.13,-85,.52,0],[.4,2.87,.39,.13,-85,.52,0],[.54,2.88,.39,.15,-86,.52,0],[14.94,2.93,.24,.49,-11,.52,0],[14.68,2.97,.27,.49,-10,.52,0],[15.02,3.43,.19,.49,-11,.52,0],[14.83,3.47,.19,.49,-10,.52,0],[1.3,2.94,.4,.13,-84,.52,0],[1.43,2.95,.4,.13,-85,.52,0],[1.57,2.96,.4,.13,-85,.52,0],[1.84,3.06,.4,.13,-72,.52,0],[1.97,3.11,.4,.13,-71,.52,0],[2.09,3.15,.4,.13,-72,.52,0],[2.22,3.2,.4,.13,-72,.52,0],[2.35,3.25,.4,.13,-72,.52,0],[2.48,3.29,.4,.13,-70,.52,0],[2.6,3.33,.4,.13,-71,.52,0],[2.73,3.38,.4,.13,-72,.52,0],[-.04,3.37,.4,.13,-85,.52,0],[.16,3.38,.41,.26,-85,.52,0],[.36,3.4,.4,.13,-85,.52,0],[.51,3.41,.39,.15,-86,.52,0],[-.42,3.48,.44,.19,-90,.52,0],[-.5,3.72,.12,.12,-45,.52,0],[2.97,3.46,.4,.14,-70,.52,0],[3.1,3.5,.4,.13,-70,.52,0],[3.23,3.54,.4,.13,-72,.52,0],[3.36,3.59,.4,.13,-72,.52,0],[3.48,3.63,.4,.13,-72,.52,0],[3.61,3.67,.4,.13,-72,.52,0],[3.76,3.72,.4,.17,-72,.52,0],[1.28,3.48,.35,.23,-72,.52,0],[1.46,3.51,.4,.13,-72,.52,0],[1.59,3.56,.4,.13,-72,.52,0],[1.72,3.6,.4,.13,-72,.52,0],[1.85,3.64,.4,.13,-72,.52,0],[1.98,3.69,.4,.13,-72,.52,0],[2.1,3.73,.4,.13,-72,.52,0],[2.23,3.77,.4,.13,-71,.52,0],[2.36,3.82,.4,.13,-72,.52,0],[2.49,3.86,.4,.13,-70,.52,0],[2.73,3.94,.4,.14,-72,.52,0],[2.87,3.98,.4,.13,-72,.52,0],[3,4.02,.4,.13,-72,.52,0],[3.12,4.07,.4,.13,-72,.52,0],[3.25,4.11,.4,.13,-72,.52,0],[3.38,4.15,.4,.13,-72,.52,0],[3.51,4.2,.4,.13,-71,.52,0],[3.63,4.24,.4,.13,-72,.52,0],[3.76,4.28,.4,.13,-72,.52,0],[3.89,4.33,.4,.13,-72,.52,0],[4.02,4.37,.4,.13,-72,.52,0],[14.92,4.45,.44,.57,-9,.52,0],[15.07,5.04,.34,.63,-9,.52,0],[1.23,4.37,.38,.41,-69,.52,0],[1.5,4.47,.37,.15,-70,.52,0],[1.64,4.52,.37,.14,-70,.52,0],[1.77,4.57,.37,.15,-70,.52,0],[1.91,4.62,.37,.14,-70,.52,0],[2.05,4.67,.37,.15,-71,.52,0],[2.19,4.72,.37,.14,-72,.52,0],[2.33,4.77,.37,.14,-70,.52,0],[2.47,4.82,.37,.15,-70,.52,0],[2.61,4.87,.38,.15,-70,.52,0],[2.75,4.92,.38,.14,-70,.52,0],[2.89,4.97,.38,.15,-70,.52,0],[1.28,4.94,.33,.25,-72,.52,0],[1.48,5.01,.33,.14,-72,.52,0],[1.62,5.05,.33,.14,-72,.52,0],[1.76,5.1,.34,.14,-70,.52,0],[1.89,5.15,.33,.15,-70,.52,0],[2.04,5.2,.33,.14,-72,.52,0],[2.18,5.25,.34,.14,-70,.52,0],[2.31,5.29,.34,.14,-72,.52,0],[2.45,5.34,.33,.14,-72,.52,0],[2.59,5.39,.33,.14,-70,.52,0],[2.74,5.43,.35,.15,-70,.52,0],[15.43,5,.4,.13,-90,.52,0],[3.14,5.06,.33,.15,-72,.52,0],[3.28,5.11,.33,.14,-72,.52,0],[3.42,5.15,.33,.14,-72,.52,0],[3.57,5.2,.33,.14,-72,.52,0],[3.7,5.25,.33,.14,-72,.52,0],[3.84,5.3,.34,.14,-72,.52,0],[3.98,5.34,.34,.14,-72,.52,0],[4.13,5.39,.33,.14,-72,.52,0],[2.98,5.54,.34,.16,-72,.52,0],[3.12,5.58,.34,.14,-73,.52,0],[3.27,5.63,.33,.14,-72,.52,0],[3.41,5.67,.34,.14,-72,.52,0],[3.55,5.72,.33,.14,-72,.52,0],[3.69,5.76,.34,.14,-73,.52,0],[3.83,5.8,.34,.14,-72,.52,0],[3.97,5.85,.34,.14,-72,.52,0],[4.11,5.89,.33,.14,-72,.52,0],[4.25,5.94,.34,.14,-72,.52,0],[.91,5.87,.33,.14,-63,.52,0],[1.04,5.93,.33,.14,-63,.52,0],[1.17,6,.33,.14,-63,.52,0],[1.3,6.07,.33,.14,-63,.52,0],[1.44,6.13,.33,.14,-63,.52,0],[1.57,6.2,.33,.14,-63,.52,0],[1.7,6.26,.33,.14,-63,.52,0],[1.83,6.33,.33,.14,-63,.52,0],[1.96,6.4,.33,.14,-63,.52,0],[2.1,6.46,.33,.14,-63,.52,0],[2.23,6.53,.33,.14,-63,.52,0],[15.44,6.16,.53,.1,-90,.52,0],[.51,6.36,.52,.25,-63,.52,0],[.73,6.37,.33,.14,-63,.52,0],[.87,6.43,.33,.14,-63,.52,0],[1,6.5,.33,.14,-63,.52,0],[1.13,6.56,.33,.14,-63,.52,0],[1.26,6.63,.33,.14,-63,.52,0],[1.4,6.69,.33,.14,-63,.52,0],[1.53,6.76,.33,.14,-63,.52,0],[1.66,6.82,.33,.14,-63,.52,0],[1.8,6.89,.33,.14,-65,.52,0],[1.93,6.95,.34,.14,-65,.52,0],[2.06,7.02,.33,.14,-63,.52,0],[15.1,6.38,.18,.26,-90,.52,0],[-.47,6.58,.17,.09,-90,.52,0],[-.44,6.73,.32,.13,-53,.52,0],[-.35,6.82,.34,.13,-52,.52,0],[-.21,6.94,.34,.23,-52,.52,0],[2.64,6.66,.34,.14,-74,.52,0],[2.79,6.7,.34,.14,-75,.52,0],[2.93,6.73,.34,.14,-74,.52,0],[3.07,6.77,.34,.14,-75,.52,0],[3.21,6.81,.33,.14,-76,.52,0],[3.36,6.85,.34,.14,-75,.52,0],[3.5,6.89,.34,.14,-74,.52,0],[3.64,6.93,.33,.14,-75,.52,0],[3.78,6.97,.34,.15,-75,.52,0],[3.92,7.01,.34,.15,-75,.52,0],[4.07,7.05,.34,.14,-74,.52,0],[.16,7.12,.36,.14,-63,.52,0],[.28,7.18,.36,.13,-63,.52,0],[.4,7.24,.36,.14,-63,.52,0],[.52,7.3,.36,.13,-63,.52,0],[.65,7.36,.36,.13,-63,.52,0],[.77,7.42,.35,.13,-63,.52,0],[.89,7.49,.35,.14,-63,.52,0],[1.01,7.55,.35,.13,-63,.52,0],[1.14,7.61,.35,.13,-63,.52,0],[1.26,7.67,.35,.13,-63,.52,0],[1.38,7.73,.35,.14,-63,.52,0],[1.5,7.79,.36,.13,-63,.52,0],[1.62,7.85,.35,.14,-63,.52,0],[1.74,7.92,.36,.13,-63,.52,0],[2.55,7.18,.33,.14,-76,.52,0],[2.69,7.22,.34,.14,-76,.52,0],[2.83,7.26,.33,.14,-76,.52,0],[2.98,7.3,.34,.14,-75,.52,0],[3.12,7.34,.33,.15,-75,.52,0],[3.27,7.37,.35,.14,-76,.52,0],[3.41,7.41,.35,.14,-76,.52,0],[3.55,7.44,.35,.14,-75,.52,0],[3.69,7.49,.33,.14,-75,.52,0],[3.84,7.52,.34,.14,-75,.52,0],[3.98,7.56,.34,.14,-76,.52,0],[-.1,7.53,.31,.13,-63,.52,0],[.02,7.58,.31,.13,-63,.52,0],[.14,7.65,.31,.13,-63,.52,0],[.26,7.7,.31,.13,-63,.52,0],[.39,7.77,.31,.13,-63,.52,0],[.51,7.83,.31,.13,-63,.52,0],[.63,7.89,.31,.13,-63,.52,0],[.75,7.95,.31,.13,-63,.52,0],[.88,8.01,.31,.13,-63,.52,0],[1,8.07,.31,.13,-63,.52,0],[1.12,8.14,.31,.13,-63,.52,0],[1.24,8.19,.31,.13,-63,.52,0],[1.37,8.26,.31,.13,-63,.52,0],[1.49,8.31,.31,.13,-63,.52,0],[1.61,8.37,.31,.14,-63,.52,0],[2.17,8.06,.34,.14,-75,.52,0],[2.3,8.1,.33,.13,-76,.52,0],[2.43,8.13,.34,.14,-73,.52,0],[2.57,8.17,.34,.14,-74,.52,0],[2.7,8.2,.34,.13,-76,.52,0],[2.83,8.24,.34,.14,-74,.52,0],[2.96,8.27,.34,.13,-76,.52,0],[3.09,8.31,.34,.13,-76,.52,0],[3.23,8.34,.33,.13,-75,.52,0],[3.36,8.38,.34,.13,-76,.52,0],[3.49,8.41,.33,.13,-76,.52,0],[3.62,8.45,.34,.13,-76,.52,0],[3.82,8.5,.34,.27,-75,.52,0],[2.02,8.53,.31,.14,-74,.52,0],[2.15,8.56,.31,.13,-76,.52,0],[2.28,8.6,.3,.13,-76,.52,0],[2.42,8.63,.31,.13,-76,.52,0],[2.55,8.67,.31,.14,-75,.52,0],[2.68,8.7,.31,.13,-75,.52,0],[2.81,8.73,.31,.14,-75,.52,0],[2.94,8.77,.31,.13,-74,.52,0],[3.08,8.8,.31,.13,-76,.52,0],[3.21,8.84,.31,.13,-76,.52,0],[3.34,8.87,.31,.13,-74,.52,0],[3.47,8.91,.31,.14,-74,.52,0],[3.66,8.96,.31,.26,-73,.52,0],[-.16,10.72,1.39,.44,-46,1.6,2],[14.95,11.39,.12,.11,-90,.52,0],[15.08,11.39,.12,.11,-90,.52,0],[15.19,11.39,.12,.11,-90,.52,0],[15.32,11.39,.12,.09,-90,.52,0],[15.44,11.39,.12,.11,-90,.52,0],[5.22,1.59,2.76,.56,79,.95,1],[5.97,1.46,2.92,.56,80,.95,1],[5.8,4.32,1.78,.49,77,.95,1],[6.5,4.2,1.93,.53,78,.95,1],[6.34,5.53,1.37,.46,-12,.95,1],[7.45,.08,2.19,.45,-11,.95,1],[9.56,-.36,1.92,.45,-11,.95,1],[7.54,.9,1.94,.49,-12,.95,1],[9.71,.45,2.12,.49,-11,.95,1],[7.21,2.77,2.14,.46,79,.95,1],[7.95,2.72,2.25,.46,79,.95,1],[11.43,.68,2.23,.56,80,.95,1],[12.18,.61,2.27,.53,78,.95,1],[11.94,3.09,1.93,.46,79,.95,1],[12.7,2.95,2.01,.53,76,.95,1],[8.24,4.37,1.95,.49,-12,.95,1],[10.42,3.91,2.02,.53,-12,.95,1],[8.42,5.17,2.1,.53,-10,.95,1],[10.61,4.74,2.07,.53,-11,.95,1],[12.56,4.28,1.23,.53,-11,.95,1],[2.14,10.49,1.11,.4,-10,.95,1]],p:[[.52,2,.06,-.5,.9,-.45,.9,-.5],[.52,2,15.22,4.17,15.35,4.6,15.48,4.58,15.48,4.22,15.38,4.15],[.52,2,-.5,7.1,-.5,7.52,-.38,7.55,-.25,7.25],[1.6,2,-.5,9.03,-.48,9.45,.28,9.84,.57,9.92,.65,9.63,.26,9.63,.19,9.35],[1.25,1,8.65,1.31,10.19,1.12,10.88,1.35,11.08,3.05,10.39,3.38,9.23,3.54]],t:[6.53,7.48,10.45,9.55,7.88,8.44,10.14,9.15,13.95,9.83,9.61,6.38,7.93,8.13,13.78,8.82,11.41,7.81,8.47,8.9,11.89,9.64,11.62,7.99,9.51,7.76,13.16,9.73,.29,4.1,2.42,3.56,11.56,7.53,7.5,8.54,5.55,8.14,9.26,8.32,11,9.43,14.89,5.83,5.31,7.63,7.88,7.37,12.14,8.49,7.07,7.38,10.02,7.7,12.22,9.81,8.65,9.07,9,8.08,11.67,6.25,5.65,6.58,3.18,10.65,8.44,7.19,14.39,9.17,8.09,7.32,12.65,9.64,5.65,7.52,10.96,8.03,12.22,8.06,8.94,5.9,14.05,9.53,5.82,7.27,9.38,8.56,6.23,7.53,12.22,7.01,.65,4.28,2.39,2.14,-.14,9.05,12.2,9.2,6.69,7.83,13.12,7.83,-.02,5.87,7.5,8.87,10.34,8.92,8.34,7.88,10.3,6.39,6.11,9.17,10.32,7.98,10.17,5.7,12.96,7.37,11.01,5.97,.49,5.14,11.36,5.44,10.67,9.28,8.23,9.13,3.74,10.3,11.03,9.91,6.21,6.53,13.88,5.88,5.06,9.55,14,10.19,13.29,8.41,10.11,5.9,7.17,8.37,11.11,8.56,11.39,8.57,7.27,7.53,11.81,5.82,7.19,6.26,8.26,7.66,12.28,6.33,8.77,8.09,4.46,10.52,9.07,7.9,12.43,7.02,14.84,4.93,7.91,6.03,15.24,2.52,12.7,6.26,6.92,9.26,9.36,9,8.16,8.42,8.47,7.62,13.19,7.25,5.57,6.94,13.55,5.11,13.31,6.63,12.73,8.98,8.74,6.91,12.93,7.85,8.46,6.99,8.16,6.51,-.29,5.29,10.35,9.89,10.8,5.64,5.67,7.85,12.14,6.71,10.54,6.39,11.69,8.59,13.64,9.18,.09,6.91,5.01,9.2,13.83,8.59,11.87,8.44,6.06,7.37,11.56,5.29,12.91,8.87,13.45,-.19,13.06,7.57,12.86,8.61,12.55,7.43,10.04,8.09,5.93,8.87,7.53,7.86,7.63,9.59,6.48,8.39,12.7,6.68,12.78,8.41,9.61,8.29,12.55,5.22,13.52,9.58,14.1,1.22,13.65,4.86,11.28,5.65,5.78,9.12,10.09,6.21,12.1,5.78,13.77,5.06,-.42,5.55,10.73,9.84,13.78,9.64,11.36,6.28,9.79,7.73,15.35,-.27,13.75,7.9,6.63,9.51,5.88,9.45,6.72,8.62,13.09,5.62,10.96,9]},{n:"seri",path:[[11.41,-.7],[13.36,.49],[14.54,1.23],[14.54,2.47],[14.1,3.46],[13.19,5.19],[12.78,7.25],[12.5,9.4],[12.27,10.91],[11.05,11.05],[8.74,10.77],[6.26,10.63],[3.33,10.47],[3.36,8.9],[3.46,7.58],[3.49,6.59],[3.82,6.26],[4.86,6.23],[4.86,5.01],[3.29,4.89],[2.8,5.14],[2.16,5.93],[2.02,7.91],[1.97,10.06],[1.48,10.55]],base:[.41,10.06],block:[[10,1],[0,9],[1,9],[0,10]],b:[[13.03,-.47,.09,.14,-90,.52,0],[13.17,-.46,.18,.14,-63,.52,0],[13.31,-.42,.25,.14,-63,.52,0],[13.44,-.39,.33,.13,-61,.52,0],[13.56,-.33,.33,.13,-61,.52,0],[13.68,-.26,.33,.13,-63,.52,0],[13.8,-.2,.33,.13,-60,.52,0],[14.22,-.46,.17,.13,-63,.52,0],[14.35,-.42,.25,.13,-60,.52,0],[14.49,-.39,.32,.13,-61,.52,0],[14.61,-.33,.33,.13,-62,.52,0],[14.73,-.27,.33,.13,-61,.52,0],[14.85,-.2,.33,.13,-61,.52,0],[14.97,-.14,.33,.13,-63,.52,0],[14.02,-.07,.33,.13,-63,.52,0],[14.14,-.01,.33,.13,-61,.52,0],[14.26,.05,.33,.13,-62,.52,0],[14.37,.12,.33,.13,-62,.52,0],[14.49,.18,.33,.13,-61,.52,0],[14.61,.25,.33,.13,-61,.52,0],[14.73,.31,.33,.13,-61,.52,0],[9.09,2.44,.39,.13,-63,.52,0],[9.21,2.51,.39,.13,-63,.52,0],[9.33,2.57,.39,.13,-62,.52,0],[9.45,2.63,.4,.13,-62,.52,0],[9.56,2.69,.39,.13,-62,.52,0],[9.68,2.75,.39,.13,-63,.52,0],[9.8,2.82,.39,.13,-63,.52,0],[9.92,2.88,.39,.13,-63,.52,0],[10.04,2.94,.39,.13,-63,.52,0],[10.16,3,.39,.13,-62,.52,0],[10.72,2.72,.39,.2,-62,.52,0],[10.87,2.81,.39,.13,-63,.52,0],[10.98,2.87,.41,.13,-63,.52,0],[11.1,2.93,.39,.13,-62,.52,0],[11.22,2.99,.4,.13,-62,.52,0],[11.34,3.05,.39,.13,-62,.52,0],[11.46,3.12,.39,.13,-63,.52,0],[11.58,3.18,.39,.13,-63,.52,0],[11.74,3.26,.4,.22,-62,.52,0],[10.51,3.2,.39,.13,-62,.52,0],[10.63,3.26,.39,.13,-63,.52,0],[10.75,3.32,.4,.13,-62,.52,0],[10.87,3.39,.39,.13,-63,.52,0],[10.99,3.45,.39,.13,-63,.52,0],[11.1,3.51,.39,.13,-63,.52,0],[11.22,3.57,.39,.13,-62,.52,0],[11.34,3.64,.39,.13,-62,.52,0],[11.5,3.72,.39,.22,-63,.52,0],[9.18,3.4,.24,.39,-81,.52,0],[9.15,3.59,.13,.39,-82,.52,0],[9.14,3.72,.13,.4,-82,.52,0],[9.12,3.85,.13,.4,-82,.52,0],[9.1,3.99,.13,.4,-81,.52,0],[9.08,4.12,.13,.39,-82,.52,0],[9.06,4.26,.13,.4,-81,.52,0],[9.04,4.39,.13,.39,-81,.52,0],[9.02,4.52,.13,.39,-81,.52,0],[9,4.65,.13,.39,-82,.52,0],[8.98,4.81,.18,.4,-81,.52,0],[12.4,3.51,.22,.39,-63,.52,0],[12.31,3.67,.13,.39,-62,.52,0],[12.25,3.79,.13,.4,-62,.52,0],[12.19,3.91,.13,.39,-62,.52,0],[12.12,4.03,.13,.39,-63,.52,0],[12.06,4.15,.13,.39,-63,.52,0],[12,4.26,.13,.39,-63,.52,0],[11.94,4.38,.13,.39,-62,.52,0],[15.15,3.76,.38,.13,-72,.52,0],[15.28,3.8,.39,.13,-73,.52,0],[15.41,3.83,.37,.13,-73,.52,0],[15.46,3.95,.21,.07,-90,.52,0],[9.64,3.72,.25,.39,-82,.52,0],[9.62,3.91,.13,.39,-82,.52,0],[9.6,4.05,.13,.39,-82,.52,0],[9.58,4.18,.13,.39,-82,.52,0],[9.57,4.32,.13,.38,-82,.52,0],[9.55,4.45,.13,.39,-82,.52,0],[9.53,4.58,.13,.39,-82,.52,0],[9.51,4.71,.13,.39,-83,.52,0],[9.5,4.85,.13,.39,-83,.52,0],[12.91,3.79,.26,.4,-63,.52,0],[12.82,3.96,.13,.4,-62,.52,0],[12.76,4.08,.13,.4,-62,.52,0],[12.69,4.2,.14,.4,-63,.52,0],[12.63,4.32,.13,.4,-61,.52,0],[12.57,4.44,.13,.4,-62,.52,0],[12.5,4.55,.13,.4,-62,.52,0],[12.44,4.67,.13,.4,-62,.52,0],[14.86,4.26,.38,.13,-73,.52,0],[14.99,4.29,.38,.13,-73,.52,0],[15.12,4.34,.37,.13,-72,.52,0],[15.25,4.38,.37,.13,-72,.52,0],[15.38,4.42,.38,.13,-73,.52,0],[15.45,4.49,.31,.09,-90,.52,0],[11.86,4.64,.18,.39,-80,.52,0],[11.82,4.86,.25,.39,-81,.52,0],[14.41,4.92,.38,.33,-73,.52,0],[14.64,4.99,.38,.13,-73,.52,0],[14.77,5.03,.38,.13,-72,.52,0],[14.89,5.07,.38,.13,-73,.52,0],[15.02,5.11,.38,.13,-73,.52,0],[15.15,5.15,.38,.13,-73,.52,0],[15.28,5.18,.37,.13,-72,.52,0],[15.4,5.23,.37,.13,-73,.52,0],[15.47,5.34,.19,.06,-90,.52,0],[3.48,5.31,.38,.13,-87,.52,0],[3.62,5.32,.39,.12,-90,.52,0],[3.76,5.32,.39,.12,-90,.52,0],[3.89,5.32,.39,.12,-90,.52,0],[4.02,5.33,.39,.12,-85,.52,0],[4.15,5.34,.39,.12,-90,.52,0],[4.28,5.34,.39,.12,-90,.52,0],[4.42,5.34,.39,.11,-90,.52,0],[4.56,5.34,.39,.12,-90,.52,0],[4.69,5.35,.38,.13,-87,.52,0],[4.98,5.36,.37,.12,-90,.52,0],[5.11,5.36,.37,.12,-90,.52,0],[5.21,5.38,.42,.19,-85,.52,0],[5.37,5.37,.39,.12,-90,.52,0],[5.5,5.38,.37,.12,-90,.52,0],[5.64,5.38,.37,.12,-90,.52,0],[5.77,5.39,.41,.13,-87,.52,0],[5.91,5.4,.41,.13,-87,.52,0],[6.05,5.39,.39,.12,-90,.52,0],[6.18,5.4,.37,.12,-90,.52,0],[6.31,5.41,.39,.12,-90,.52,0],[6.44,5.41,.4,.12,-90,.52,0],[6.58,5.41,.4,.12,-90,.52,0],[14.23,5.45,.37,.13,-72,.52,0],[14.35,5.49,.37,.13,-73,.52,0],[14.48,5.53,.38,.13,-73,.52,0],[14.61,5.57,.38,.13,-73,.52,0],[14.74,5.61,.38,.13,-73,.52,0],[14.87,5.65,.38,.13,-73,.52,0],[15,5.69,.38,.13,-73,.52,0],[15.12,5.73,.38,.13,-73,.52,0],[15.25,5.77,.37,.13,-72,.52,0],[15.38,5.81,.37,.13,-73,.52,0],[8.59,5.48,.37,.19,-90,.52,0],[8.75,5.49,.39,.12,-90,.52,0],[8.89,5.49,.39,.12,-90,.52,0],[9.03,5.49,.39,.12,-90,.52,0],[9.17,5.5,.37,.12,-90,.52,0],[9.3,5.5,.39,.12,-90,.52,0],[9.43,5.5,.39,.12,-90,.52,0],[9.56,5.5,.35,.12,-90,.52,0],[9.82,5.51,.38,.13,-87,.52,0],[9.96,5.51,.37,.12,-90,.52,0],[10.09,5.53,.4,.12,-90,.52,0],[10.22,5.52,.39,.12,-90,.52,0],[10.35,5.52,.39,.12,-90,.52,0],[10.49,5.54,.39,.12,-90,.52,0],[10.62,5.54,.39,.12,-90,.52,0],[10.77,5.54,.39,.12,-90,.52,0],[10.94,5.55,.37,.21,-90,.52,0],[3.13,5.46,.13,.39,-45,.52,0],[3.03,5.55,.13,.4,-43,.52,0],[2.93,5.64,.13,.39,-45,.52,0],[2.84,5.74,.13,.39,-43,.52,0],[2.73,5.83,.13,.39,-45,.52,0],[7.31,5.37,.12,.37,-90,.52,0],[7.3,5.5,.12,.39,-90,.52,0],[7.3,5.64,.12,.39,-90,.52,0],[7.3,5.77,.13,.39,-87,.52,0],[7.4,5.92,.12,.16,-90,.52,0],[7.29,6.05,.12,.37,-90,.52,0],[7.42,6.18,.12,.12,-90,.52,0],[7.29,6.3,.14,.39,-90,.52,0],[7.29,6.44,.12,.39,-90,.52,0],[7.28,6.58,.12,.37,-90,.52,0],[7.28,6.71,.12,.37,-90,.52,0],[7.27,6.85,.11,.39,-90,.52,0],[7.27,6.99,.12,.39,-90,.52,0],[7.27,7.12,.12,.39,-90,.52,0],[7.85,5.39,.12,.37,-90,.52,0],[7.85,5.52,.12,.39,-90,.52,0],[7.85,5.65,.12,.39,-90,.52,0],[7.85,5.79,.12,.39,-87,.52,0],[7.85,5.92,.11,.39,-90,.52,0],[7.83,6.06,.12,.39,-90,.52,0],[7.83,6.2,.12,.39,-90,.52,0],[7.83,6.33,.12,.39,-90,.52,0],[7.83,6.46,.12,.39,-90,.52,0],[7.82,6.59,.12,.37,-90,.52,0],[7.81,6.72,.12,.39,-90,.52,0],[7.82,6.86,.13,.39,-87,.52,0],[7.81,7,.13,.39,-87,.52,0],[7.81,7.14,.12,.39,-90,.52,0],[11.68,5.6,.22,.4,-77,.52,0],[11.64,5.77,.13,.39,-78,.52,0],[11.62,5.9,.13,.4,-77,.52,0],[11.59,6.03,.13,.39,-76,.52,0],[11.56,6.16,.13,.4,-79,.52,0],[11.53,6.29,.13,.39,-77,.52,0],[11.5,6.43,.13,.39,-79,.52,0],[12.21,5.59,.16,.4,-80,.52,0],[12.18,5.74,.13,.4,-79,.52,0],[12.15,5.87,.13,.39,-79,.52,0],[12.13,6,.13,.4,-79,.52,0],[12.1,6.13,.13,.39,-79,.52,0],[12.08,6.26,.13,.39,-78,.52,0],[12.05,6.39,.13,.4,-79,.52,0],[12.02,6.53,.13,.39,-79,.52,0],[3.73,5.85,.39,.13,-87,.52,0],[3.86,5.85,.39,.13,-87,.52,0],[4,5.85,.39,.12,-90,.52,0],[4.14,5.85,.39,.12,-90,.52,0],[4.27,5.86,.37,.12,-90,.52,0],[4.4,5.86,.37,.12,-90,.52,0],[4.53,5.87,.39,.12,-90,.52,0],[4.67,5.87,.39,.11,-90,.52,0],[4.94,5.88,.39,.12,-90,.52,0],[5.08,5.89,.37,.12,-90,.52,0],[5.21,5.89,.38,.13,-87,.52,0],[5.36,5.9,.39,.12,-90,.52,0],[5.49,5.9,.39,.12,-90,.52,0],[5.62,5.9,.39,.12,-90,.52,0],[5.75,5.9,.39,.12,-86,.52,0],[5.88,5.92,.39,.12,-90,.52,0],[6.02,5.92,.39,.12,-90,.52,0],[6.15,5.92,.39,.12,-90,.52,0],[6.29,5.92,.38,.13,-87,.52,0],[6.42,5.92,.38,.13,-87,.52,0],[6.56,5.81,.14,.12,-90,.52,0],[6.56,6.07,.14,.16,-90,.52,0],[8.58,5.97,.34,.2,-87,.52,0],[8.74,6,.39,.12,-90,.52,0],[8.87,6,.39,.12,-90,.52,0],[9,6.01,.37,.12,-90,.52,0],[9.15,6.02,.39,.12,-90,.52,0],[9.28,6.02,.39,.12,-90,.52,0],[9.41,6.02,.37,.12,-90,.52,0],[9.55,6.02,.37,.12,-90,.52,0],[9.83,6.03,.39,.12,-90,.52,0],[9.96,6.03,.39,.12,-90,.52,0],[10.09,6.05,.39,.12,-90,.52,0],[10.22,6.05,.39,.12,-90,.52,0],[10.35,6.05,.39,.12,-90,.52,0],[10.5,6.06,.37,.12,-90,.52,0],[10.63,6.06,.37,.12,-90,.52,0],[10.82,6.06,.39,.22,-90,.52,0],[3.32,6,.13,.39,-43,.52,0],[3.22,6.09,.13,.4,-45,.52,0],[14.01,6.22,.38,.13,-73,.52,0],[14.14,6.26,.37,.13,-73,.52,0],[14.27,6.3,.38,.13,-73,.52,0],[14.4,6.34,.38,.13,-73,.52,0],[14.52,6.38,.38,.13,-73,.52,0],[14.65,6.42,.38,.13,-73,.52,0],[14.78,6.45,.37,.13,-73,.52,0],[14.91,6.5,.38,.13,-73,.52,0],[15.04,6.53,.38,.14,-73,.52,0],[15.17,6.58,.38,.14,-73,.52,0],[2.54,6.22,.13,.39,-87,.52,0],[2.54,6.36,.12,.39,-90,.52,0],[2.54,6.49,.12,.39,-90,.52,0],[2.53,6.63,.12,.37,-90,.52,0],[2.53,6.76,.12,.37,-90,.52,0],[2.52,6.89,.12,.39,-90,.52,0],[2.52,7.02,.12,.39,-90,.52,0],[2.52,7.16,.11,.39,-90,.52,0],[2.53,7.29,.11,.4,-90,.52,0],[2.5,7.43,.12,.39,-90,.52,0],[2.5,7.57,.12,.39,-90,.52,0],[2.51,7.7,.12,.4,-90,.52,0],[2.49,7.83,.12,.37,-90,.52,0],[3.05,6.51,.12,.39,-90,.52,0],[3.05,6.63,.11,.39,-90,.52,0],[3.05,6.77,.12,.39,-90,.52,0],[3.05,6.91,.12,.39,-90,.52,0],[3.04,7.04,.12,.37,-90,.52,0],[3.03,7.17,.12,.39,-90,.52,0],[3.03,7.31,.11,.39,-90,.52,0],[3.03,7.44,.13,.39,-87,.52,0],[3.03,7.58,.13,.39,-87,.52,0],[3.01,7.71,.12,.39,-90,.52,0],[3.01,7.85,.12,.39,-90,.52,0],[15.41,6.65,.37,.14,-73,.52,0],[15.47,6.77,.19,.06,-90,.52,0],[3.84,6.68,.39,.12,-90,.52,0],[3.97,6.68,.39,.12,-90,.52,0],[4.1,6.68,.39,.12,-90,.52,0],[4.24,6.69,.39,.13,-87,.52,0],[4.38,6.69,.39,.13,-87,.52,0],[4.51,6.69,.39,.12,-90,.52,0],[4.65,6.69,.39,.12,-90,.52,0],[4.78,6.7,.37,.12,-90,.52,0],[4.91,6.7,.37,.12,-90,.52,0],[5.04,6.71,.39,.12,-90,.52,0],[5.34,6.72,.37,.12,-90,.52,0],[5.47,6.72,.37,.12,-90,.52,0],[5.6,6.72,.39,.12,-90,.52,0],[5.74,6.72,.39,.12,-90,.52,0],[5.88,6.72,.39,.11,-90,.52,0],[6.02,6.73,.37,.12,-90,.52,0],[6.15,6.74,.39,.12,-90,.52,0],[6.28,6.74,.39,.12,-90,.52,0],[6.41,6.74,.39,.12,-90,.52,0],[6.54,6.74,.39,.12,-90,.52,0],[13.98,6.77,.37,.13,-72,.52,0],[14.11,6.8,.38,.13,-73,.52,0],[14.24,6.85,.37,.13,-73,.52,0],[14.37,6.88,.37,.13,-72,.52,0],[14.5,6.92,.37,.13,-72,.52,0],[14.62,6.97,.38,.13,-73,.52,0],[14.75,7,.38,.13,-73,.52,0],[14.88,7.04,.37,.13,-72,.52,0],[15.01,7.08,.37,.13,-72,.52,0],[8.56,6.81,.39,.19,-90,.52,0],[8.72,6.82,.39,.12,-90,.52,0],[8.85,6.82,.39,.12,-90,.52,0],[8.99,6.82,.39,.13,-87,.52,0],[9.13,6.83,.39,.13,-86,.52,0],[9.26,6.83,.37,.12,-90,.52,0],[9.4,6.84,.39,.12,-90,.52,0],[9.53,6.84,.39,.12,-90,.52,0],[11.46,6.7,.13,.39,-77,.52,0],[11.43,6.83,.13,.4,-77,.52,0],[11.4,6.96,.13,.39,-79,.52,0],[11.37,7.09,.13,.4,-78,.52,0],[11.34,7.22,.13,.39,-77,.52,0],[11.29,7.47,.37,.4,-77,.52,0],[9.79,6.86,.39,.12,-90,.52,0],[9.92,6.86,.39,.12,-90,.52,0],[10.06,6.86,.39,.12,-90,.52,0],[10.19,6.86,.39,.12,-90,.52,0],[10.32,6.86,.37,.12,-90,.52,0],[10.45,6.87,.39,.12,-90,.52,0],[10.63,6.87,.39,.22,-90,.52,0],[11.95,6.81,.13,.39,-79,.52,0],[11.93,6.94,.13,.4,-79,.52,0],[11.9,7.07,.13,.39,-77,.52,0],[11.87,7.2,.13,.4,-77,.52,0],[11.84,7.33,.13,.41,-77,.52,0],[11.81,7.5,.21,.39,-78,.52,0],[15.26,7.16,.37,.13,-73,.52,0],[15.38,7.19,.38,.13,-73,.52,0],[15.45,7.28,.27,.09,-90,.52,0],[3.82,7.2,.39,.12,-90,.52,0],[3.95,7.2,.39,.12,-90,.52,0],[4.09,7.21,.37,.11,-90,.52,0],[4.23,7.21,.37,.12,-90,.52,0],[4.37,7.22,.39,.12,-90,.52,0],[4.5,7.22,.39,.12,-90,.52,0],[4.63,7.23,.37,.12,-90,.52,0],[4.76,7.23,.37,.12,-90,.52,0],[4.89,7.23,.37,.12,-90,.52,0],[5.03,7.24,.39,.12,-90,.52,0],[5.32,7.24,.37,.12,-90,.52,0],[5.45,7.24,.37,.12,-90,.52,0],[5.59,7.25,.39,.12,-90,.52,0],[5.72,7.25,.39,.12,-90,.52,0],[5.85,7.25,.39,.12,-90,.52,0],[5.98,7.25,.39,.12,-90,.52,0],[6.13,7.27,.39,.12,-90,.52,0],[6.26,7.27,.39,.12,-90,.52,0],[6.39,7.27,.39,.12,-90,.52,0],[6.53,7.27,.39,.12,-90,.52,0],[8.54,7.34,.37,.19,-90,.52,0],[8.72,7.35,.39,.12,-90,.52,0],[8.85,7.35,.39,.12,-90,.52,0],[8.98,7.36,.37,.12,-90,.52,0],[9.12,7.36,.37,.12,-90,.52,0],[9.25,7.37,.39,.12,-90,.52,0],[9.38,7.37,.39,.12,-90,.52,0],[9.51,7.37,.39,.12,-90,.52,0],[9.78,7.37,.39,.12,-90,.52,0],[9.91,7.38,.37,.12,-90,.52,0],[10.04,7.38,.39,.12,-90,.52,0],[10.17,7.38,.39,.12,-90,.52,0],[10.31,7.39,.39,.12,-87,.52,0],[10.49,7.39,.37,.21,-90,.52,0],[7.29,7.42,.19,.42,-86,.52,0],[7.28,7.52,.12,.38,-87,.52,0],[7.28,7.66,.11,.37,-90,.52,0],[7.29,7.8,.12,.39,-90,.52,0],[7.27,7.93,.12,.39,-90,.52,0],[7.28,8.06,.12,.41,-86,.52,0],[7.27,8.19,.12,.39,-90,.52,0],[7.27,8.32,.12,.39,-90,.52,0],[7.25,8.46,.12,.39,-90,.52,0],[7.26,8.6,.14,.41,-86,.52,0],[7.25,8.74,.12,.39,-90,.52,0],[7.25,8.94,.26,.39,-90,.52,0],[7.8,7.4,.12,.39,-90,.52,0],[7.8,7.53,.12,.39,-90,.52,0],[7.8,7.66,.12,.39,-90,.52,0],[7.79,7.81,.11,.37,-90,.52,0],[7.78,7.95,.12,.39,-90,.52,0],[7.78,8.08,.12,.39,-90,.52,0],[7.78,8.21,.12,.39,-90,.52,0],[7.78,8.34,.12,.39,-90,.52,0],[7.78,8.47,.12,.39,-90,.52,0],[7.76,8.61,.12,.39,-90,.52,0],[7.76,8.74,.12,.39,-90,.52,0],[7.76,8.88,.11,.39,-90,.52,0],[7.76,9.02,.12,.39,-90,.52,0],[13.86,7.56,.38,.14,-73,.52,0],[13.99,7.6,.38,.14,-73,.52,0],[14.13,7.64,.38,.13,-73,.52,0],[14.25,7.68,.37,.13,-73,.52,0],[14.38,7.72,.38,.13,-73,.52,0],[14.51,7.76,.38,.13,-73,.52,0],[14.64,7.8,.38,.13,-72,.52,0],[14.76,7.84,.38,.13,-73,.52,0],[14.89,7.88,.38,.13,-73,.52,0],[15.02,7.92,.38,.13,-72,.52,0],[15.15,7.96,.37,.13,-72,.52,0],[15.28,8,.38,.13,-73,.52,0],[5.31,8.06,.39,.11,-90,.52,0],[5.45,8.07,.37,.12,-90,.52,0],[5.59,8.07,.37,.12,-90,.52,0],[5.72,8.08,.39,.12,-90,.52,0],[5.85,8.08,.39,.12,-90,.52,0],[5.98,8.08,.39,.12,-90,.52,0],[6.11,8.08,.39,.12,-90,.52,0],[6.25,8.09,.37,.12,-90,.52,0],[6.38,8.09,.39,.12,-90,.52,0],[6.52,8.09,.39,.11,-90,.52,0],[13.7,8.07,.37,.14,-73,.52,0],[13.83,8.11,.39,.14,-73,.52,0],[13.96,8.16,.38,.13,-73,.52,0],[14.09,8.19,.38,.13,-73,.52,0],[14.22,8.23,.38,.13,-73,.52,0],[14.35,8.27,.38,.13,-73,.52,0],[14.47,8.31,.38,.13,-73,.52,0],[14.6,8.35,.38,.13,-73,.52,0],[14.73,8.39,.38,.13,-73,.52,0],[14.86,8.43,.38,.13,-73,.52,0],[14.99,8.47,.38,.13,-73,.52,0],[15.12,8.51,.38,.13,-73,.52,0],[2.45,8.16,.12,.39,-90,.52,0],[2.45,8.31,.12,.39,-90,.52,0],[2.44,8.44,.12,.39,-90,.52,0],[2.44,8.57,.12,.39,-90,.52,0],[2.44,8.7,.12,.39,-90,.52,0],[2.44,8.84,.12,.39,-90,.52,0],[2.43,8.97,.12,.37,-90,.52,0],[2.43,9.1,.12,.37,-90,.52,0],[2.43,9.24,.13,.38,-87,.52,0],[2.42,9.38,.13,.39,-87,.52,0],[2.42,9.51,.12,.39,-90,.52,0],[2.41,9.64,.12,.37,-90,.52,0],[2.41,9.78,.12,.37,-90,.52,0],[2.4,9.91,.12,.39,-90,.52,0],[3,8.18,.12,.39,-90,.52,0],[2.99,8.31,.12,.37,-90,.52,0],[2.99,8.45,.11,.37,-90,.52,0],[2.98,8.58,.11,.39,-90,.52,0],[2.98,8.72,.12,.39,-90,.52,0],[2.98,8.85,.12,.39,-90,.52,0],[2.97,8.98,.12,.37,-90,.52,0],[2.97,9.12,.12,.37,-90,.52,0],[2.97,9.25,.12,.37,-90,.52,0],[2.97,9.38,.12,.37,-90,.52,0],[2.97,9.51,.12,.37,-90,.52,0],[2.96,9.64,.12,.39,-90,.52,0],[2.96,9.79,.12,.37,-90,.52,0],[2.96,9.92,.12,.37,-90,.52,0],[11.48,8.38,.07,.23,-90,.95,1],[5.32,8.58,.37,.12,-90,.52,0],[5.44,8.59,.39,.09,-90,.52,0],[5.55,8.59,.39,.12,-90,.52,0],[5.69,8.59,.39,.12,-90,.52,0],[5.82,8.61,.39,.12,-90,.52,0],[5.95,8.61,.39,.12,-90,.52,0],[6.09,8.61,.39,.13,-87,.52,0],[6.23,8.62,.39,.12,-90,.52,0],[6.36,8.62,.39,.13,-87,.52,0],[6.57,8.62,.39,.27,-90,.52,0],[15.36,8.58,.38,.13,-73,.52,0],[15.44,8.64,.35,.11,-90,.52,0],[.18,8.78,.21,1.17,-88,3.1,0],[13.59,8.89,.37,.14,-73,.52,0],[13.72,8.93,.38,.14,-73,.52,0],[13.85,8.97,.38,.13,-73,.52,0],[13.98,9.01,.37,.13,-72,.52,0],[14.11,9.04,.38,.13,-73,.52,0],[14.23,9.09,.37,.13,-73,.52,0],[14.36,9.13,.37,.13,-72,.52,0],[14.49,9.16,.37,.13,-72,.52,0],[14.62,9.2,.37,.13,-73,.52,0],[14.75,9.24,.38,.13,-73,.52,0],[14.88,9.28,.37,.13,-72,.52,0],[1.37,9.33,1.02,.21,-88,3.1,0],[1.7,9.39,.99,.15,-89,3.1,2],[.17,9.11,.18,1.16,-88,3.1,2],[7.04,9.2,.13,.39,-43,.52,0],[6.95,9.3,.13,.39,-45,.52,0],[3.73,9.37,.4,.14,-90,.52,0],[3.87,9.36,.39,.12,-90,.52,0],[4,9.36,.39,.12,-90,.52,0],[4.14,9.37,.37,.12,-90,.52,0],[4.28,9.38,.39,.11,-90,.52,0],[4.41,9.38,.39,.11,-90,.52,0],[4.55,9.38,.39,.12,-90,.52,0],[4.68,9.38,.39,.12,-90,.52,0],[4.81,9.39,.37,.12,-90,.52,0],[4.94,9.4,.39,.12,-90,.52,0],[5.08,9.4,.39,.12,-90,.52,0],[5.21,9.4,.39,.13,-87,.52,0],[5.35,9.41,.37,.11,-90,.52,0],[5.49,9.41,.37,.12,-90,.52,0],[15.12,9.36,.38,.13,-73,.52,0],[15.25,9.4,.37,.13,-73,.52,0],[15.38,9.44,.38,.13,-73,.52,0],[15.45,9.51,.29,.09,-90,.52,0],[5.75,9.42,.37,.12,-90,.52,0],[5.88,9.42,.37,.12,-90,.52,0],[6.02,9.43,.39,.12,-90,.52,0],[6.15,9.43,.39,.12,-90,.52,0],[6.28,9.43,.39,.12,-90,.52,0],[6.41,9.43,.39,.12,-90,.52,0],[6.62,9.45,.39,.27,-90,.52,0],[7.65,9.37,.13,.39,-43,.52,0],[7.55,9.45,.13,.39,-45,.52,0],[7.45,9.55,.13,.39,-43,.52,0],[7.36,9.64,.13,.39,-45,.52,0],[7.25,9.73,.13,.4,-43,.52,0],[7.16,9.82,.13,.4,-45,.52,0],[13.58,9.45,.38,.14,-73,.52,0],[13.71,9.48,.38,.13,-73,.52,0],[13.83,9.52,.38,.13,-73,.52,0],[13.96,9.56,.38,.13,-73,.52,0],[14.09,9.6,.38,.13,-73,.52,0],[14.22,9.64,.38,.13,-73,.52,0],[14.34,9.68,.38,.13,-73,.52,0],[14.47,9.72,.38,.13,-73,.52,0],[14.6,9.76,.38,.13,-73,.52,0],[14.73,9.8,.38,.13,-73,.52,0],[-.48,9.74,.16,.07,-90,3.1,2],[3.71,9.9,.37,.12,-90,.52,0],[3.85,9.9,.37,.11,-90,.52,0],[3.99,9.91,.39,.12,-90,.52,0],[4.11,9.91,.39,.13,-87,.52,0],[4.25,9.92,.37,.12,-90,.52,0],[4.38,9.92,.37,.12,-90,.52,0],[4.51,9.92,.37,.12,-90,.52,0],[4.65,9.92,.39,.12,-90,.52,0],[4.78,9.92,.39,.12,-90,.52,0],[4.91,9.93,.37,.12,-90,.52,0],[5.04,9.93,.37,.12,-90,.52,0],[5.18,9.94,.39,.11,-90,.52,0],[5.32,9.94,.39,.12,-90,.52,0],[5.45,9.94,.39,.12,-90,.52,0],[14.97,9.88,.38,.13,-73,.52,0],[15.1,9.92,.38,.13,-73,.52,0],[15.23,9.96,.38,.13,-73,.52,0],[15.36,9.99,.38,.13,-73,.52,0],[15.44,10.04,.35,.11,-90,.52,0],[5.72,9.94,.39,.12,-90,.52,0],[5.85,9.94,.39,.12,-90,.52,0],[5.98,9.96,.39,.12,-90,.52,0],[6.11,9.96,.39,.12,-90,.52,0],[6.25,9.96,.39,.11,-90,.52,0],[6.39,9.96,.39,.12,-90,.52,0],[6.53,9.97,.37,.12,-90,.52,0],[6.66,9.97,.37,.12,-90,.52,0],[6.79,9.97,.39,.12,-90,.52,0],[.37,10.24,.32,.52,-90,3.1,0],[.36,10.56,.31,.82,-90,3.1,0],[.23,11.08,.75,.29,-90,3.1,0],[13.47,10.28,.38,.13,-73,.52,0],[13.59,10.32,.37,.13,-73,.52,0],[13.72,10.36,.37,.13,-73,.52,0],[13.85,10.39,.38,.13,-73,.52,0],[13.98,10.43,.37,.13,-73,.52,0],[14.11,10.48,.38,.13,-73,.52,0],[14.24,10.51,.38,.13,-73,.52,0],[14.36,10.55,.37,.13,-73,.52,0],[14.49,10.59,.38,.13,-73,.52,0],[.88,10.57,.31,.1,-90,3.1,2],[14.74,10.67,.38,.13,-73,.52,0],[14.87,10.71,.38,.13,-73,.52,0],[15,10.75,.38,.13,-73,.52,0],[15.12,10.79,.38,.13,-73,.52,0],[15.25,10.83,.38,.13,-73,.52,0],[15.38,10.87,.38,.13,-73,.52,0],[15.45,10.95,.29,.09,-90,.52,0],[13.34,10.79,.38,.13,-73,.52,0],[13.47,10.83,.39,.13,-73,.52,0],[13.59,10.87,.39,.13,-73,.52,0],[13.72,10.91,.38,.13,-73,.52,0],[13.85,10.95,.38,.13,-73,.52,0],[13.98,10.99,.38,.13,-73,.52,0],[14.11,11.03,.38,.13,-73,.52,0],[14.23,11.07,.38,.13,-73,.52,0],[14.36,11.11,.38,.13,-74,.52,0],[14.61,11.19,.38,.13,-73,.52,0],[14.74,11.22,.38,.13,-73,.52,0],[14.87,11.27,.37,.13,-73,.52,0],[15,11.3,.36,.13,-72,.52,0],[15.13,11.31,.32,.13,-72,.52,0],[15.27,11.34,.28,.13,-72,.52,0],[15.4,11.35,.24,.13,-72,.52,0],[2.64,11.36,.26,.11,-90,.52,0],[2.76,11.36,.26,.11,-90,.52,0],[2.87,11.36,.26,.11,-90,.52,0],[3.01,11.37,.24,.11,-90,.52,0],[3.12,11.37,.24,.11,-90,.52,0],[3.24,11.37,.24,.09,-90,.52,0],[3.37,11.37,.24,.11,-90,.52,0],[3.48,11.37,.24,.11,-90,.52,0],[3.6,11.38,.23,.11,-85,.52,0],[3.73,11.38,.22,.11,-90,.52,0],[3.85,11.38,.22,.11,-90,.52,0],[3.97,11.38,.22,.09,-90,.52,0],[4.09,11.38,.22,.11,-90,.52,0],[4.21,11.38,.21,.11,-90,.52,0],[4.33,11.38,.21,.09,-90,.52,0],[4.46,11.38,.21,.12,-90,.52,0],[1.86,11.38,.2,.21,-90,3.1,2],[4.72,11.39,.19,.11,-90,.52,0],[4.84,11.39,.19,.11,-90,.52,0],[4.97,11.39,.19,.11,-90,.52,0],[5.08,11.4,.17,.11,-90,.52,0],[5.2,11.4,.17,.11,-90,.52,0],[5.31,11.4,.17,.11,-90,.52,0],[5.45,11.4,.17,.11,-90,.52,0],[5.56,11.4,.17,.11,-90,.52,0],[5.69,11.41,.16,.09,-90,.52,0],[5.81,11.41,.16,.11,-90,.52,0],[5.92,11.41,.16,.11,-90,.52,0],[6.06,11.41,.16,.11,-90,.52,0],[6.17,11.41,.16,.11,-90,.52,0],[6.29,11.42,.14,.11,-90,.52,0],[6.4,11.42,.14,.11,-90,.52,0],[1.3,11.43,.12,.21,-90,3.1,2],[7.62,11.43,.1,.3,-90,.52,0],[7.18,11.44,.08,.33,-90,.52,0],[11.35,1.13,1.36,.49,27,.95,1],[12.94,1.97,1.6,.49,28,.95,1],[11.1,1.7,1.31,.46,28,.95,1],[12.59,2.49,1.45,.46,29,.95,1]],p:[[.95,1,10.12,2.14,10.04,2.14,10.02,2.22,9.84,2.17,9.99,2.29,9.94,2.54,10.06,2.42],[3.1,2,.13,8.11,.13,8.21,.47,8.18,.79,8.23,.79,8.01,.49,8.01,.44,7.95,.21,8.01,.21,8.09],[.52,2,9.97,8.09,9.96,8.85,10.16,8.87,10.17,9.03,10.62,9.05,10.58,8.95,10.68,8.92,10.72,8.16,10.6,8.16,10.57,8.08],[3.1,2,-.25,8.46,-.25,8.52,.8,8.56,.77,8.37,.36,8.32,-.14,8.36,-.19,8.46],[.95,1,11.59,8.49,11.38,8.49,11.38,8.57,11.26,8.61,11.26,9.28,11.49,9.28,11.49,8.97,11.69,8.95,11.67,8.69,11.51,8.67],[3.1,2,1.12,8.84,.94,8.84,.92,10.14,1.02,10.14,.98,9.86,1.13,9.76],[3.1,2,.69,9.38,.49,9.36,.47,9.3,.18,9.33,.23,9.51,.11,9.59,.03,9.51,.09,9.46,.09,9.33,-.4,9.35,-.4,9.5,-.29,9.5,-.25,9.64,-.04,9.68,-.05,9.74,-.4,9.78,-.4,9.88,-.02,9.99,.65,9.94,.64,9.79,.51,9.74,.51,9.55,.56,9.48,.69,9.48],[3.1,2,.89,11,.87,11.48,1.03,11.48,1.05,11.33,.95,11.23,.97,11.03],[3.1,2,1.61,11.24,1.58,11.48,1.69,11.48,1.68,11.28]],t:[11.34,10.8,10.45,9.55,10.49,3.82,5.09,2.47,8.47,8.9,2.6,2.29,8.56,1.43,-.42,1.5,7.95,-.4,2.14,.16,7.76,4.14,9.88,9.73,4.43,4.27,-.29,.11,6.89,4.7,3.97,3.06,.29,4.1,11.74,10.77,2.5,.14,2.42,3.56,.42,3.81,11.56,7.53,-.07,7.42,.56,1.76,7.95,-.01,6.3,2.01,.59,2.4,10.62,10.4,5.7,.09,5.19,4.63,1.05,2.98,6.74,-.22,4.46,-.22,-.24,5.62,3.08,3.19,11.1,9.41,2.02,2.24,4.14,1.12,8.69,11.29,10.37,4.15,6.79,-.01,4.22,3.84,7.7,-.34,10.44,4.78,11.82,9.81,8.65,9.07,3.33,1.63,8.59,.84,6.58,3.18,4.55,8.79,3.66,.8,6.46,.19,.39,2.65,4.09,2.72,6.1,4.07,8.13,.79,1.88,2.8,4.6,3.85,12.22,8.06,4.1,7.75,2.32,1.18,1.12,4.81,5.26,-.05,6.2,2.9,1.02,5.31,9.38,8.56,3.99,1.28,8.39,3.94,.92,6.36,.74,1.43,7.04,.65,2.14,4.63,3.23,4.15,3.28,3.76,5.04,.29,3.59,2.22,.04,2.44,6.76,.34,-.02,5.87,1.38,.11,3.69,.37,-.19,.87,4.68,2.22,-.3,4.05,11.1,4.61,.23,4.63,6.08,1.69,4.25,4.61,7.48,4.04,15.05,2.86,11.62,10.96,7.58,3.06,6.25,-.09,3.54,8.21,7.81,2.06,1.55,.65,9.99,10.58,.49,5.14,5.69,.49,5.59,3.41,9.78,8.32,6.03,2.55,9.61,10.29,3.06,2.19,2.55,4.6,6.53,4.42,3.87,-.24,6.36,3.36,8.11,4.68,.29,2.25,1.3,.79,7.14,4.14,7.95,3.48,15.37,1.43,1.78,2.02,3.72,5.62,6.21,.69,10.5,4.55,7.05,1.25,9.81,9.3,.19,6.08,7.15,3.59,2.73,9.86,8.34,1.51,8.28,.21,.42,1.23,-.43,.42,3.76,3.23,.14,2.78,7.2,1.84,.47,1.45,2.39,2.29,.67,5.41,-.27,.61,9.18,-.04,15.14,1.63,-.19,1.22,11.23,10.12,4.1,-.2,6.11,2.32,3.26,1.1,9,8.16,4.48,.46,1.3,-.4,8.24,4.07,10.19,4.7,-.3,1.68,4.12,9.64,5.47,4.73,10.22,10.68,3.56,2.73]},{n:"mount",path:[[15.7,8.41],[14.26,5.69],[13.19,3.54],[12.28,2.27],[11.29,2.96],[8.82,4.23],[6.18,5.55],[3.38,7.04],[.65,8.51],[.28,8.41],[1.4,7.85],[3.38,6.86],[5.03,5.95],[4.79,5.36],[3.95,3.79],[3.57,3],[3.64,3.43]],base:[2.55,4.45],block:[[2,4],[3,4],[0,5],[3,5],[4,5],[2,6],[3,6],[1,7],[13,9],[13,10]],b:[[15.45,2.51,.13,.34,-27,.52,0],[15.34,2.57,.13,.36,-27,.52,0],[15.21,2.63,.14,.36,-27,.52,0],[15.09,2.7,.13,.36,-28,.52,0],[14.97,2.76,.13,.36,-28,.52,0],[14.86,2.82,.12,.36,-27,.52,0],[14.74,2.88,.13,.36,-27,.52,0],[14.62,2.94,.13,.36,-27,.52,0],[14.51,3,.13,.36,-27,.52,0],[14.39,3.06,.13,.36,-27,.52,0],[14.27,3.13,.13,.36,-27,.52,0],[14.15,3.19,.13,.36,-27,.52,0],[3.17,2.95,.13,.25,-27,.52,0],[15.43,3.05,.14,.37,-27,.52,0],[15.32,3.13,.13,.36,-27,.52,0],[15.2,3.18,.13,.36,-27,.52,0],[15.08,3.24,.13,.36,-27,.52,0],[14.96,3.31,.13,.36,-27,.52,0],[14.85,3.37,.13,.36,-27,.52,0],[14.73,3.43,.13,.36,-27,.52,0],[14.61,3.49,.13,.36,-27,.52,0],[14.49,3.55,.13,.36,-28,.52,0],[14.38,3.61,.13,.36,-28,.52,0],[3.34,3.29,.13,.25,-21,.52,0],[15.47,4,.13,.28,-27,.52,0],[15.37,4.09,.12,.36,-27,.52,0],[15.25,4.15,.12,.36,-27,.52,0],[15.13,4.21,.13,.36,-27,.52,0],[15.01,4.28,.12,.36,-27,.52,0],[14.9,4.33,.13,.36,-28,.52,0],[14.78,4.39,.13,.36,-27,.52,0],[15.46,4.58,.13,.31,-28,.52,0],[15.35,4.66,.13,.36,-28,.52,0],[15.24,4.72,.12,.35,-27,.52,0],[15.12,4.78,.13,.36,-27,.52,0],[15,4.84,.13,.36,-27,.52,0],[8.69,5.36,.3,.27,-29,.52,0],[8.4,5.48,.25,.36,-27,.52,0],[8.9,5.7,.37,.36,-27,.52,0],[8.6,5.87,.27,.35,-29,.52,0],[15.44,5.47,.22,.11,-90,.52,0],[15.4,5.59,.13,.35,-28,.52,0],[8.06,5.66,.3,.37,-27,.52,0],[7.81,5.8,.28,.36,-27,.52,0],[8.28,6.06,.31,.43,-27,.52,0],[8.01,6.21,.3,.43,-29,.52,0],[7.47,5.98,.31,.36,-27,.52,0],[7.16,6.14,.39,.36,-27,.52,0],[7.67,6.35,.28,.36,-29,.52,0],[7.36,6.51,.4,.36,-27,.52,0],[12,6.35,.16,.12,-27,.95,1],[6.5,6.5,.33,.34,-27,.52,0],[6.19,6.65,.32,.35,-27,.52,0],[6.69,6.86,.33,.36,-27,.52,0],[5.84,6.84,.33,.35,-27,.52,0],[5.54,6.99,.33,.38,-27,.52,0],[6.39,7.01,.3,.31,-27,.52,0],[6.04,7.21,.34,.31,-29,.52,0],[5.75,7.36,.31,.31,-27,.52,0],[9.33,6.48,.33,.29,-27,.52,0],[9,6.64,.25,.33,-27,.52,0],[9.5,6.82,.47,.32,-13,.52,0],[9.18,6.99,.27,.33,-29,.52,0],[8.65,6.81,.3,.36,-27,.52,0],[8.41,6.95,.26,.33,-27,.52,0],[8.84,7.17,.29,.33,-27,.52,0],[8.59,7.31,.26,.35,-29,.52,0],[8.07,7.12,.28,.33,-27,.52,0],[7.8,7.27,.33,.31,-27,.52,0],[5.22,7.2,.3,.37,-24,.52,0],[4.88,7.35,.25,.34,-27,.52,0],[4.57,7.52,.31,.36,-29,.52,0],[5.06,7.71,.25,.36,-27,.52,0],[4.74,7.89,.25,.38,-27,.52,0],[8.25,7.49,.29,.31,-27,.52,0],[7.97,7.63,.33,.31,-27,.52,0],[5.4,7.56,.27,.41,-27,.52,0],[9.9,7.59,.36,.31,-27,.52,0],[9.55,7.74,.28,.36,-27,.52,0],[10.09,7.93,.35,.32,-27,.52,0],[9.75,8.09,.26,.34,-27,.52,0],[7.1,7.64,.34,.34,-27,.52,0],[6.79,7.79,.31,.36,-27,.52,0],[7.28,8.01,.35,.33,-27,.52,0],[6.98,8.15,.31,.31,-27,.52,0],[4.23,7.67,.23,.42,-27,.52,0],[4.46,8.04,.28,.39,-27,.52,0],[4.16,8.2,.27,.37,-27,.52,0],[3.86,8.35,.28,.37,-27,.52,0],[3.95,7.83,.27,.41,-27,.52,0],[-.07,7.79,.23,.18,-90,.95,1],[9.23,7.92,.29,.34,-27,.52,0],[8.97,8.05,.29,.34,-29,.52,0],[9.42,8.27,.29,.33,-27,.52,0],[9.16,8.4,.29,.34,-29,.52,0],[6.43,7.98,.31,.37,-27,.52,0],[6.15,8.14,.31,.33,-27,.52,0],[6.62,8.35,.3,.31,-27,.52,0],[6.34,8.49,.31,.32,-27,.52,0],[12.49,8.58,1.32,.81,-27,.52,0],[8.63,8.2,.29,.33,-27,.52,0],[8.36,8.35,.32,.33,-28,.52,0],[5.8,8.31,.27,.36,-27,.52,0],[5.99,8.68,.24,.38,-27,.52,0],[2.69,8.5,.21,.32,-27,.52,0],[2.88,8.84,.25,.41,-27,.52,0],[5.47,8.48,.25,.35,-27,.52,0],[5.15,8.65,.25,.35,-27,.52,0],[5.66,8.84,.26,.38,-27,.52,0],[4.85,8.81,.27,.33,-27,.52,0],[5.35,9,.31,.38,-27,.52,0],[5.05,9.17,.28,.38,-27,.52,0],[8.85,8.63,.3,.42,-30,.52,0],[8.54,8.72,.31,.31,-27,.52,0],[10.47,8.66,.39,.39,-27,.52,0],[2.36,8.7,.26,.34,-27,.52,0],[2.12,8.83,.27,.33,-27,.52,0],[2.52,9.01,.26,.34,-27,.52,0],[2.28,9.14,.27,.33,-27,.52,0],[7.66,8.73,.33,.32,-27,.52,0],[7.36,8.87,.31,.34,-27,.52,0],[10.14,8.84,.28,.34,-27,.52,0],[10.62,9.05,.36,.33,-27,.52,0],[10.32,9.18,.28,.33,-27,.52,0],[13.04,9.68,1.41,1.5,-28,1.2,2],[4.55,8.96,.26,.32,-27,.52,0],[4.25,9.09,.27,.39,-27,.52,0],[1.78,9,.26,.34,-27,.52,0],[1.54,9.13,.27,.33,-27,.52,0],[1.93,9.31,.26,.33,-27,.52,0],[1.69,9.43,.27,.33,-27,.52,0],[9.8,9.01,.28,.32,-27,.52,0],[9.55,9.15,.28,.32,-27,.52,0],[9.98,9.36,.28,.32,-27,.52,0],[9.73,9.49,.28,.31,-27,.52,0],[7,9.07,.33,.31,-27,.52,0],[6.7,9.21,.31,.34,-27,.52,0],[7.83,9.1,.31,.31,-27,.52,0],[7.55,9.24,.31,.3,-27,.52,0],[1.15,9.21,.28,.55,-27,.52,0],[1.38,9.65,.27,.42,-27,.52,0],[3.93,9.28,.34,.41,-31,.52,0],[4.74,9.35,.27,.41,-27,.52,0],[9.21,9.33,.3,.33,-27,.52,0],[8.92,9.45,.33,.32,-27,.52,0],[9.39,9.67,.27,.33,-28,.52,0],[9.11,9.82,.35,.33,-27,.52,0],[7.18,9.44,.31,.32,-29,.52,0],[6.89,9.58,.31,.29,-27,.52,0],[6.37,9.41,.25,.34,-27,.52,0],[6.55,9.76,.25,.38,-27,.52,0],[4.45,9.51,.27,.44,-20,.52,0],[6.03,9.58,.25,.34,-27,.52,0],[6.22,9.93,.25,.38,-27,.52,0],[4.14,9.64,.3,.4,-27,.52,0],[3.27,9.67,.26,.34,-28,.52,0],[3.03,9.79,.26,.34,-27,.52,0],[3.43,9.97,.26,.33,-27,.52,0],[3.18,10.09,.27,.33,-27,.52,0],[5.71,9.74,.25,.34,-27,.52,0],[5.9,10.1,.25,.38,-27,.52,0],[8.22,9.8,.31,.36,-27,.52,0],[7.92,9.97,.31,.36,-27,.52,0],[11.01,9.83,.22,.3,-27,.52,0],[11.2,10.15,.28,.33,-27,.52,0],[5.42,9.88,.3,.42,-27,.52,0],[.37,9.92,.22,.39,-27,.52,0],[.21,10,.14,.4,-27,.52,0],[.6,10.26,.27,.42,-27,.52,0],[.4,10.36,.17,.41,-27,.52,0],[2.66,9.98,.26,.34,-27,.52,0],[2.42,10.11,.28,.33,-27,.52,0],[2.82,10.29,.26,.33,-27,.52,0],[2.57,10.41,.27,.33,-27,.52,0],[-.04,10.06,.17,.5,-27,.52,0],[-.21,10.14,.17,.5,-27,.52,0],[-.42,10.22,.19,.56,-27,.52,0],[.18,10.5,.15,.44,-27,.52,0],[-.46,10.45,.26,.11,-90,.52,0],[.04,10.57,.14,.44,-27,.52,0],[-.17,10.73,.17,.52,-27,.52,0],[-.32,10.81,.17,.51,-27,.52,0],[-.45,11.05,.27,.12,-90,.52,0],[10.71,9.99,.23,.31,-29,.52,0],[10.89,10.33,.24,.39,-28,.52,0],[5.11,10.02,.28,.4,-28,.52,0],[5.31,10.41,.28,.38,-27,.52,0],[10.4,10.15,.22,.31,-27,.52,0],[10.58,10.49,.24,.37,-27,.52,0],[4.79,10.19,.22,.39,-27,.52,0],[4.5,10.38,.29,.33,-27,.52,0],[5.01,10.57,.28,.38,-27,.52,0],[4.68,10.73,.31,.38,-27,.52,0],[7.57,10.16,.31,.33,-27,.52,0],[7.3,10.31,.31,.33,-27,.52,0],[7.76,10.52,.33,.32,-28,.52,0],[7.47,10.67,.31,.31,-27,.52,0],[8.42,10.19,.31,.31,-27,.52,0],[8.11,10.33,.3,.3,-27,.52,0],[5.61,10.26,.29,.4,-24,.52,0],[10.12,10.29,.23,.32,-28,.52,0],[10.29,10.64,.22,.37,-27,.52,0],[2.07,10.3,.26,.34,-27,.52,0],[1.83,10.42,.27,.33,-27,.52,0],[2.23,10.61,.25,.33,-27,.52,0],[1.99,10.73,.27,.34,-27,.52,0],[9.81,10.44,.23,.31,-28,.52,0],[9.47,10.62,.42,.29,-27,.52,0],[9.99,10.79,.22,.37,-28,.52,0],[9.66,10.95,.32,.38,-27,.52,0],[1.24,10.38,.13,.1,-90,.52,0],[6.94,10.49,.25,.34,-27,.52,0],[7.13,10.84,.25,.39,-27,.52,0],[6.6,10.65,.25,.34,-27,.52,0],[6.79,11.02,.25,.38,-27,.52,0],[3.84,10.77,.26,.33,-27,.52,0],[3.6,10.89,.27,.33,-27,.52,0],[3.99,11.07,.26,.34,-27,.52,0],[3.75,11.2,.27,.33,-27,.52,0],[6.28,10.81,.25,.34,-27,.52,0],[6.47,11.18,.26,.37,-27,.52,0],[11.58,10.9,.29,.37,-27,.52,0],[11.79,11.25,.33,.34,-27,.52,0],[5.98,10.99,.26,.34,-27,.52,0],[6.16,11.34,.25,.38,-27,.52,0],[8.8,10.96,.22,.31,-27,.52,0],[8.97,11.3,.22,.37,-27,.52,0],[11.26,11.04,.22,.4,-27,.52,0],[11.44,11.37,.23,.27,-27,.52,0],[1.02,11.08,.23,.39,-27,.52,0],[.84,11.17,.16,.39,-27,.52,0],[1.18,11.39,.22,.31,-27,.52,0],[.98,11.43,.16,.19,-27,.52,0],[3.23,11.07,.26,.34,-27,.52,0],[2.99,11.2,.27,.33,-27,.52,0],[3.38,11.37,.26,.32,-27,.52,0],[3.12,11.44,.27,.21,-27,.52,0],[8.51,11.1,.23,.32,-28,.52,0],[8.21,11.26,.25,.31,-27,.52,0],[8.66,11.4,.24,.28,-27,.52,0],[8.37,11.44,.09,.24,-90,.52,0],[5.67,11.15,.25,.34,-27,.52,0],[5.39,11.3,.25,.34,-27,.52,0],[5.07,11.38,.21,.34,-90,.52,0],[5.82,11.43,.25,.23,-27,.52,0],[10.96,11.19,.22,.4,-27,.52,0],[11.13,11.43,.12,.29,-90,.52,0],[.6,11.3,.16,.39,-27,.52,0],[.44,11.35,.16,.33,-27,.52,0],[2.63,11.39,.26,.33,-27,.52,0],[2.39,11.42,.14,.26,-90,.52,0],[7.96,11.37,.23,.31,-90,.52,0],[.18,11.43,.16,.2,-27,.52,0],[.01,11.43,.11,.16,-90,.52,0],[7.6,11.45,.07,.25,-90,.52,0],[5.62,2.45,2.52,.49,-26,.95,1],[7.91,2.51,2.32,.63,73,.95,1],[4.72,4.12,2.1,.53,65,.95,1],[6.43,2.25,1.79,.46,-28,.95,1],[5.64,4.84,.75,.43,-29,.95,1],[8.31,.57,2.2,.53,64,.95,1],[9.7,.37,1.94,.53,63,.95,1],[10.62,.18,1.76,.53,61,.95,1],[9.92,1.72,2.15,.46,-26,.95,1],[10.24,2.41,2.22,.49,-25,.95,1],[10.61,4.34,2.24,.46,-25,.95,1],[11.02,5.15,2.31,.73,-25,.95,1],[11.52,6.33,2.03,.63,-23,.95,1],[12.41,4.1,1.41,.53,66,.95,1],[13.3,5.93,1.65,.53,64,.95,1],[14.18,7.77,1.61,.53,63,.95,1],[14.99,9.38,1.22,.53,63,.95,1]],p:[[.95,1,11.77,6.48,11.38,6.72,11.72,6.58],[.52,2,-.4,7.76,-.5,7.76,-.5,8.29,-.5,8.04,-.32,8.03,-.3,7.98],[.52,2,3.52,7.85,3.52,7.99,3.62,8.19,3.76,8.16,3.82,8.09,3.81,7.93,3.64,7.83],[.52,2,3.43,8.01,3.21,8.06,3.29,8.26,3.24,8.39,3.51,8.29],[.52,2,3.38,8.41,3.39,8.59,3.54,8.69,3.72,8.69,3.61,8.34],[.95,1,15.04,10.77,15.01,10.91,15.19,11.21,15.17,11.31,15.29,11.46,15.48,11.46],[.52,2,10.63,11.15,10.55,11.28,10.57,11.44,10.88,11.48,10.72,11.16],[.52,2,10.34,11.23,10.34,11.33,10.24,11.34,10.25,11.48,10.5,11.48,10.4,11.23],[1.35,2,1.68,3.57,2.85,3.03,4.45,5.44,.52,7.58,.04,6.76,2.47,5.6]],t:[14.69,1.53,2.47,-.1,2.6,2.29,11.89,9.64,13.21,2.57,.42,3.81,12.53,-.4,11.56,7.53,14.49,-.01,1.76,3.06,.59,2.4,5.7,.09,14.89,5.83,1.05,2.98,12.17,-.15,3.08,3.19,13.04,.75,12.35,10.62,13.49,-.34,.26,3.33,1.63,5.65,12.98,10.65,3,6.89,.95,1.38,1.88,2.8,12.22,8.06,1.12,4.81,1.02,5.31,12.78,-.19,2.39,2.14,5.04,.29,.04,2.44,5.21,-.19,15.01,.87,5.9,-.3,4.61,.23,13.26,2.02,14.94,.19,14.84,.65,15.4,-.15,1.91,5.17,.28,2.62,6.25,-.09,1.55,.65,13.54,2.22,5.69,.49,12.51,.37,3.06,2.19,3.87,-.24,2.25,1.3,12.25,.47,15.24,.92,12.04,7.53,12.98,7.83,14.49,.42,1.81,2.49,.42,1.23,4.6,5.21,13.12,1.69,3.23,2.44,1.81,4.93,.14,2.78,.47,1.45,.67,5.41,2.12,-.02,15.14,1.63,13.54,1.71,-.19,1.22,4.1,-.2,1.35,2.68,4.48,.46,12.75,10.68,2.73,1.86,12.07,9.28,.84,1.12,14.86,1.91,1.51,4.09,3.24,.42,5.49,.14,13.97,-.19,4.23,1.17,2.07,2.12,14.84,-.19,.56,2.86,13.11,1.08,.67,1.43,-.27,5.45,4.76,.56,14.1,1.22,2.14,4.96,3.16,2.7,3.99,4.45,13.36,.74,1.05,.26,5.52,-.12,1.05,5.06,.82,4.78,13.26,.09,12.83,10.93,13.92,2.06,.89,3.24,14.39,1.08,1.59,4.7,13.17,.49,1.2,4.04,1.51,5.39,3.82,1.63,4.02,.44,13.83,2.44,1.83,1.25,12.15,.26,14.05,1.46,.18,4.35,4.63,.79,12.5,7.71,12.1,9.94,1.81,3.57,10.78,7.55,3.16,.75,.16,1.88,13.55,-.09,4.18,4.68,.61,3.57,14,.87,.16,4.04,1.53,2.95,-.19,2.45,13.78,1.23,.32,2.86,1.17,5.72,2.93,2.02,2.25,2.37,2.93,2.85,4.35,-.05,1.53,5.19,13.59,.9,14.53,.89,3.38,-.42,-.12,2.88,1.99,5.42,1.79,1.81,.29,2.06,12.27,.95,15.09,1.94,3.31,1.81,4.5,1.07,.69,2.7,.49,1.73,14.16,.13,14.33,1.26,14.38,.24]}];var Je=16,Ke=12,qi=20,Nh=20,mr=[{h:.62,v:.94,m:320,win:500},{h:1,v:1,m:240,win:750},{h:1.38,v:1.06,m:220,win:1e3}],C2=pr.map(i=>i.path),Ie=[{c:[50,55,95],r:[2.8,3.1,3.5],d:[6,12,23],t:[8,7,6]},{c:[70,70,110],r:[2.5,2.8,3.1],d:[5,11,20],t:[24,22,20],sp:1.05,slow:[.55,.47,.4]},{c:[120,120,190],r:[3.9,4.3,4.8],d:[26,54,108],t:[46,43,40],sp:1.2},{c:[150,140,220],r:[1.75,1.95,2.2],d:[17,35,68],t:[28,26,23],kn:.38},{c:[100,90,140],r:[2.3,2.6,3],d:[0,0,0],t:[90,80,70],up:[.77,.68,.6]},{c:[110,100,160],r:[2.1,2.4,2.7],d:[10,21,43],t:[10,10,10],shop:500},{c:[170,160,240],r:[3.2,3.6,4],d:[19,38,76],t:[20,19,18],ch:[4,5,6],shop:1e3},{c:[240,220,330],r:[4.6,5.2,5.8],d:[85,175,360],t:[60,56,52],shop:2e3},{c:[340,300,450],r:[5,5.6,6.4],d:[66,137,282],t:[56,52,48],sp:1.9,shop:3500}],Si=[{hp:30,v:.95,m:6,l:1,a:0,z:1},{hp:17,v:1.85,m:5,l:1,a:0,z:.74},{hp:62,v:.8,m:11,l:1,a:4,z:1.1},{hp:80,v:.85,m:12,l:2,a:0,z:1.15},{hp:950,v:.5,m:140,l:6,a:3,z:2.2}],Dh=i=>{i.r=i.r+1831565813|0;let t=Math.imul(i.r^i.r>>>15,1|i.r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function I2(i){let t=C2[i],e=[],n=0;for(let r=0;r<t.length-1;r++){let a=t[r+1][0]-t[r][0],o=t[r+1][1]-t[r][1],l=Math.sqrt(a*a+o*o);e.push({x:t[r][0],y:t[r][1],dx:a/l,dy:o/l,l,s:n}),n+=l}let s=new Set(pr[i].block.map(r=>r[0]+","+r[1]));for(let r=0;r<Ke;r++)for(let a=0;a<Je;a++)for(let o of e){let l=Math.max(0,Math.min(o.l,(a-o.x)*o.dx+(r-o.y)*o.dy)),c=o.x+o.dx*l-a,u=o.y+o.dy*l-r;if(c*c+u*u<.36){s.add(a+","+r);break}}return{seg:e,L:n,set:s,end:pr[i].base}}var gr=(i,t)=>{for(let e of i.seg)if(t<=e.s+e.l||e===i.seg[i.seg.length-1]){let n=t-e.s;return[e.x+e.dx*n,e.y+e.dy*n,e.dx,e.dy]}};function Uh(i,t,e=1){let n=I2(t);return{r:i|0,map:t,df:e,P:n,tick:0,pl:new Map,z:[],t:[],p:[],q:[],lives:20,wave:0,st:"prep",tm:25*qi,id:1,ev:[],kills:0,occ:new Map,sq:0}}var xr=(i,t,e)=>t>=0&&e>=0&&t<Je&&e<Ke&&!i.P.set.has(t+","+e)&&!i.occ.has(t+","+e)&&!(Math.abs(t-i.P.end[0])<1&&Math.abs(e-i.P.end[1])<1),sd=i=>{let t=0;for(let e of i.pl.values())e.off||t++;return Math.max(1,t)};function ql(i,t,e){let n=i.pl.get(t);if(e[0]==="j"){n?(n.off=0,n.n=e[1]):i.pl.set(t,{id:t,n:e[1],m:mr[i.df].m+i.wave*70,off:0,bt:0,k:0,jw:i.wave,ix:i.pl.size%4}),i.ev.push(["j",e[1]]);return}if(n){if(e[0]==="l"){n.off=1,i.ev.push(["l",n.n]);return}if(!(i.st==="over"||i.st==="win")){if(e[0]==="b"){let s=e[1],r=e[2],a=e[3];if(!Ie[s]||!Number.isInteger(r)||!Number.isInteger(a)||!xr(i,r,a)||n.m<Ie[s].c[0])return;n.m-=Ie[s].c[0];let o={id:i.id++,k:s,x:r,y:a,lv:0,cd:6,o:t,sp:Ie[s].c[0],tx:r,ty:a};i.t.push(o),i.occ.set(r+","+a,o),i.ev.push(["b",o])}else if(e[0]==="u"){let s=i.t.find(r=>r.id===e[1]);if(!s||s.o!==t||s.lv>1||n.m<Ie[s.k].c[s.lv+1])return;s.lv++,n.m-=Ie[s.k].c[s.lv],s.sp+=Ie[s.k].c[s.lv],i.ev.push(["u",s])}else if(e[0]==="s"){let s=i.t.findIndex(a=>a.id===e[1]);if(s<0||i.t[s].o!==t)return;let r=i.t[s];n.m+=Math.floor(r.sp*.7),i.t.splice(s,1),i.occ.delete(r.x+","+r.y),i.ev.push(["s",r])}else if(e[0]==="n"){if(i.st==="prep"&&i.tm>10){let s=Math.floor(i.tm/qi*1.5);for(let r of i.pl.values())r.off||(r.m+=s);i.tm=1}}else if(e[0]==="h"){let s=i.z.find(o=>o.id===e[1]);if(!s||i.tick<n.bt)return;n.bt=i.tick+5;let[r,a]=gr(i.P,s.d);i.p.push({k:5,x:r+(Dh(i)-.5)*3,y:a+4,z:s.id,tx:r,ty:a,a:0,n:7,d:5+i.wave*1.6,o:t})}}}}function P2(i){let t=++i.wave,e=[],n=(s,r,a,o)=>{for(let l=0;l<r;l++)e.push([Math.round(o+l*a),s])};n(0,5+Math.floor(t*1.6),Math.max(9,26-t),0),t>1&&n(1,t%3===2?6+t*2:2+t,t%3===2?7:16,60),t>3&&n(2,Math.floor(t*.8),26,90),t>5&&n(3,Math.floor((t-3)*.6),34,120),t%5===0&&n(4,t===20?3:t>9?2:1,110,70),e.sort((s,r)=>s[0]-r[0]||s[1]-r[1]),i.q=e,i.wt=0,i.st="wave",i.ev.push(["w",t])}function id(i,t,e=0,n){let s=i.wave-1,r=sd(i),a=(n||Si[t].hp)*mr[i.df].h*(1+.17*s+.035*s*s)*(1+.52*(r-1));i.z.push({id:i.id++,k:t,d:e,pd:e,hp:a,mx:a,slow:0,sf:1,stun:0,v:Si[t].v*mr[i.df].v*(.93+Dh(i)*.14),o:(Dh(i)-.5)*.5,hit:0})}function ps(i,t,e,n,s=1){if(t.hp<=0)return;let r=Si[t.k].a;if(s&&r&&(e=Math.max(e*.35,e-r)),t.hp-=e,t.hit=3,t.hp<=0){i.kills++;let a=sd(i),o=Si[t.k].m*(.5+.5/a);for(let c of i.pl.values())c.off||(c.m+=o);let l=i.pl.get(n);l&&l.k++,i.ev.push(["k",t])}}function rd(i){if(i.tick++,i.st==="over"||i.st==="win")return;if(i.st==="prep")--i.tm<=0&&P2(i);else{for(i.wt++;i.q.length&&i.q[0][0]<=i.wt;)id(i,i.q.shift()[1]);if(!i.q.length&&!i.z.length){if(i.wave>=Nh){i.st="win",i.ev.push(["win"]);return}i.st="prep",i.tm=12*qi;for(let n of i.pl.values())n.off||(n.m+=28+i.wave*6);i.ev.push(["c",i.wave])}}for(let n of i.z){if(n.pd=n.d,n.hit&&n.hit--,n.stun>0){n.stun--;continue}let s=n.v/qi;n.slow>0&&(n.slow--,s*=n.k===4?(1+n.sf)/2:n.sf),n.d+=s,n.d>=i.P.L-.15&&(n.hp=-1,n.out=1,i.lives-=Si[n.k].l,i.ev.push(["x",n]),i.lives<=0&&(i.lives=0,i.st="over",i.ev.push(["over"])))}let t=[];for(let n of i.z)if(n.hp>0){let s=gr(i.P,n.d);n.x=s[0],n.y=s[1],t.push(n)}let e=i.t.filter(n=>n.k===4);for(let n of i.t){n.an&&n.an--;let s=Ie[n.k],r=n.lv,a=s.r[r];if(n.cd>0){let h=1;if(n.k!==4)for(let f of e){let d=Ie[4].r[f.lv]+.3,p=f.x-n.x,v=f.y-n.y;p*p+v*v<=d*d&&(h=Math.min(h,Ie[4].up[f.lv]))}n.bo=h<1,n.cd-=1/h;continue}let o=null;if(n.k===3||n.k===4||n.k===5){let h=t.filter(f=>{let d=f.x-n.x,p=f.y-n.y;return d*d+p*p<=a*a&&f.hp>0});if(!h.length)continue;if(n.k===3)for(let f of h)ps(i,f,s.d[r],n.o,0),f.k!==4?f.d=Math.max(0,f.d-s.kn):f.d-=.04;else if(n.k===5)for(let f of h)ps(i,f,s.d[r],n.o,0);else for(let f of h)f.k!==4&&(f.stun=Math.max(f.stun,10+r*5));n.cd=s.t[r],n.an=12,i.ev.push(["f",n]);continue}if(n.k===6||n.k===7){for(let d of t){if(d.hp<=0)continue;let p=d.x-n.x,v=d.y-n.y;p*p+v*v<=a*a&&(!o||(n.k===7?d.hp>o.hp:d.d>o.d))&&(o=d)}if(!o)continue;let h=[[o.x,o.y]],f=new Set([o.id]);if(n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,ps(i,o,s.d[r],n.o,0),n.k===6)for(let d=1,p=o;d<s.ch[r];d++){let v=null,g=3.2;for(let m of t){if(m.hp<=0||f.has(m.id))continue;let _=m.x-p.x,T=m.y-p.y,b=_*_+T*T;b<g&&(g=b,v=m)}if(!v)break;f.add(v.id),h.push([v.x,v.y]),ps(i,v,s.d[r],n.o,0),p=v}else for(let d of t){let p=d.x-o.x,v=d.y-o.y;d!==o&&d.hp>0&&p*p+v*v<1.3&&(ps(i,d,s.d[r]*.25,n.o,0),d.k!==4&&(d.stun=Math.max(d.stun,12)))}i.ev.push(["f",n]),i.ev.push(["z",n,h]);continue}for(let h of t){if(h.hp<=0)continue;let f=h.x-n.x,d=h.y-n.y;f*f+d*d<=a*a&&(!o||(n.k===1?(h.slow>0?0:1e3)+h.d>(o.slow>0?0:1e3)+o.d:h.d>o.d))&&(o=h)}if(!o)continue;let l=o.x-n.x,c=o.y-n.y,u=Math.sqrt(l*l+c*c);n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,i.p.push({k:n.k,x:n.x,y:n.y,z:o.id,tx:o.x,ty:o.y,a:0,n:Math.max(2,Math.round(u*(n.k===0?1.3:n.k===1?2.6:5))),d:s.d[r],o:n.o,l:r}),i.ev.push(["f",n])}for(let n of i.p){n.a++;let s=i.z.find(r=>r.id===n.z&&r.hp>0);if(s&&s.x!==void 0&&(n.tx=s.x,n.ty=s.y),n.a>=n.n){n.done=1;let r=Ie[n.k];if(r&&r.sp){for(let a of t){let o=a.x-n.tx,l=a.y-n.ty;o*o+l*l<=r.sp*r.sp&&(ps(i,a,n.d,n.o,n.k===1),n.k===1&&(a.slow=44,a.sf=r.slow[n.l]))}i.ev.push(["h",n])}else s&&ps(i,s,n.d,n.o,n.k===0),i.ev.push(["h",n])}}i.p=i.p.filter(n=>!n.done);for(let n of i.z)if(n.hp<=0&&!n.out&&n.k===3)for(let s=0;s<2;s++)id(i,1,Math.max(0,n.d-s*.5));i.z=i.z.filter(n=>n.hp>0)}function od(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ad(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let p=ad(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function ad(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?vn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new cn(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let v=u.getComponent(f,p);o.setComponent(f+h,p,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var L2=new Float64Array(1),G3=new Int32Array(L2.buffer);var Fh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var D2=Te;function z(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=1,u=1){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new D2().compose(new U(e,n,s),new hn().setFromEuler(new Cn(r,a,o)),new U(l,c,u)));let h=i.attributes.position.count,f=new Float32Array(h*3),d=new fe(t);for(let p=0;p<h;p++)d.toArray(f,p*3);return i.setAttribute("color",new cn(f,3)),i.deleteAttribute("uv"),i}var Ae=i=>od(i);var li=(i={})=>new bn({vertexColors:!0,...i}),wa=(i={})=>new bn({vertexColors:!0,flatShading:!0,...i});var Yt=(i,t,e)=>new In(i,t,e),zt=(i,t,e,n=8)=>new as(i,t,e,n),ye=(i,t=10,e=8)=>new Oi(i,t,e),$i=(i,t=1)=>new nr(i,t),Yi=(i,t,e=8)=>new Qs(i,t,e),vr=(i,t,e=6.283)=>new Bi(i,t,6,14,e),Se=i=>(i-(Je-1)/2)*2,Ee=i=>(i-(Ke-1)/2)*2;function Oh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new js(n);return s.colorSpace=nn,s}var _r="#8fb56a",Bh="#6f9450",Ta=(i,t=1)=>[z(ye(.27*t,10,8),_r,0,i,0,0,0,0,1,1.08,.95),z(ye(.085*t,7,6),"#fffbe0",.11*t,i+.05*t,.22*t),z(ye(.07*t,7,6),"#fffbe0",-.11*t,i+.03*t,.22*t),z(ye(.034*t,5,4),"#b3202c",.12*t,i+.04*t,.295*t),z(ye(.03*t,5,4),"#b3202c",-.1*t,i+.02*t,.28*t),z(Yt(.2*t,.07*t,.06*t),"#3a1f24",.02*t,i-.13*t,.22*t,0,0,.2),z(Yt(.045*t,.05*t,.05*t),"#f2edd8",.06*t,i-.11*t,.25*t),z(ye(.06*t,5,4),Bh,.27*t,i,0),z(ye(.06*t,5,4),Bh,-.27*t,i,0)];var cd=()=>[Ae([z(zt(.22,.26,.58,9),"#e8eef6",0,.86,0),z(Yt(.08,.4,.03),"#c5283d",0,.9,.235,-.05),z(zt(.27,.27,.07,9),"#2a3348",0,.58,0),...Ta(1.38),z(ye(.285,9,6),"#2b211c",0,1.47,-.05,0,0,0,1,.7,1),z(Yt(.34,.26,.1),"#6b4226",-.34,.5,.22),z(Yt(.12,.06,.05),"#3a2415",-.34,.66,.22)]),Ae([z(zt(.2,.24,.56,9),"#14b07a",0,.86,0),z(zt(.246,.246,.06,9),"#f5f27a",0,.84,0),...Ta(1.36),z(new Oi(.33,12,7,0,6.283,0,1.75),"#14b07a",0,1.42,-.03),z(Yt(.4,.05,.2),"#0c7a54",0,1.53,.27),z(Yt(.56,.56,.46),"#14b07a",0,1,-.42),z(Yt(.58,.1,.48),"#0c7a54",0,1.24,-.42),z(Yt(.3,.2,.02),"#fff",0,1,-.66)]),Ae([z(ye(.42,11,8),_r,0,1.02,0,0,0,0,1.18,.72,.8),z(zt(.3,.24,.5,9),"#1f1f2b",0,.82,0),z(Yt(.1,.34,.3),"#1f1f2b",.22,1.1,.02),z(Yt(.1,.34,.3),"#1f1f2b",-.22,1.1,.02),z(ye(.2,8,6),_r,.48,1.1,0),z(ye(.2,8,6),_r,-.48,1.1,0),z(zt(.27,.27,.12,9),"#d42a48",0,.56,0),...Ta(1.5,.92),z(zt(.262,.262,.07,12),"#d42a48",0,1.6,0)]),Ae([z(Yi(.42,.95,10),"#c04be0",0,.72,0),z(zt(.22,.26,.4,9),"#ff7ab0",0,1.04,0),...Ta(1.42),z(ye(.3,10,7),"#8a4b8f",0,1.52,-.04,0,0,0,1,.8,1),...[0,1,2,3,4,5].map(i=>z(zt(.075,.075,.2,7),i%2?"#ffd23f":"#5fe0ff",Math.cos(i*1.05)*.24,1.68+i%3*.03,Math.sin(i*1.05)*.2-.04,0,i,1.57)),z(Yt(.34,.28,.12),"#ffd23f",.44,.66,.16),z(vr(.13,.02),"#8a5a34",.44,.86,.16)]),Ae([z(ye(.47,13,10),_r,0,.9,.04,0,0,0,1,.98,.95),z(new Oi(.485,13,8,0,6.283,.75,1.1),"#f4f1e6",0,.92,.04,0,0,0,1,1,.96),z(zt(.43,.4,.42,12),"#3a5fb0",0,.5,0),z(zt(.44,.44,.05,12),"#ffd23f",0,.66,0),...Ta(1.52,1.12),z(ye(.3,9,6),"#4a4038",0,1.56,-.1,0,0,0,1.02,.55,.95),z(Yt(.3,.06,.06),"#2b211c",.02,1.47,.3),z(vr(.25,.035),"#ffd23f",0,1.27,.1,1.25),z(zt(.11,.11,.03,12),"#ffd23f",0,1.1,.5,1.57),z(Yt(.62,.8,.03),"#fffdf2",.52,1.1,.5,-.25,.35,.08),z(Yt(.44,.14,.03),"#d42a48",.53,1.32,.52,-.25,.35,.08),...[0,1,2].map(i=>z(Yt(.42,.04,.03),"#8a93a0",.53,1.14-i*.1,.55+i*.02,-.25,.35,.08)),z(vr(.12,.02),"#c6d0d8",-.44,.66,.28)])],hd=()=>Ae([z(Yt(.15,.46,.17),"#33405c",0,-.22,0),z(Yt(.17,.12,.28),"#2a1f1a",0,-.46,.05)]),ud=()=>Ae([z(zt(.065,.06,.5,6),_r,0,-.25,0),z(ye(.085,6,5),Bh,0,-.53,0),z(zt(.085,.08,.18,6),"#c9c2ae",0,-.06,0)]),Zl=["#ff7420","#2b7de0","#36b37e","#c04be0"],Yl,Aa=(i,t="#d39a66")=>[z(ye(.23,10,8),t,0,i,0),z(ye(.032,5,4),"#111",.085,i+.03,.205),z(ye(.032,5,4),"#111",-.085,i+.03,.205),z(ye(.03,5,4),"#b9805a",0,i-.02,.23)],kh=(i="#2b7de0")=>[z(zt(.15,.15,.06,12),i,0,0,.14),z(Yt(.27,.06,.34),i,0,0,0),z(zt(.14,.14,.06,12),i,0,0,-.17),z(Yt(.04,.07,.2),"#fff",.06,.05,.1,0,.5),z(Yt(.04,.07,.2),"#fff",-.06,.05,.1,0,-.5)];function Jl(i,t=0,e=0){Yl=Yl||{m:li(),f:wa()};let n=new $e,s=new $e,r=(u,h)=>{let f=new Oe(u,h?Yl.f:Yl.m);return f.castShadow=f.receiveShadow=!0,f},a=Zl[e],o=t>1,l="#ffd23f",c=[z(zt(.84,.9,.14,20),"#cfd3d6",0,.07,0),z(zt(.86,.86,.06,20),a,0,.13,0),z(zt(.74,.74,.05,20),"#e9e4d8",0,.155,0)];for(let u=0;u<=t;u++)c.push(z(ye(.1,7,5),o?l:"#fff",-.14*t+u*.28,.2,.82));if(n.add(r(Ae(c)),s),s.position.y=.18,n.turn=s,i===0){s.add(r(Ae([z(Yi(.44,1.1,12),"#e0457b",0,.52,0),z(zt(.2,.27,.42,10),"#e0457b",0,.95,0),...[0,1,2,3,4,5,6].map(h=>z(ye(.05,5,4),h%2?"#fff":l,Math.cos(h*.9)*(.38-h*.02),.2+h*.11,Math.sin(h*.9)*(.38-h*.02))),...Aa(1.34),z(ye(.285,11,8),o?l:"#7a3fa0",0,1.38,-.06,0,0,0,1,1.05,.95),z(Yi(.3,.34,11),o?l:"#7a3fa0",0,1.12,-.02),z(zt(.07,.07,.4,6),"#d39a66",-.3,.9,.12,.5,0,-.6),z(Yt(.56,.3,.4),"#a06b3e",-.5,.17,-.2,0,.4),...[0,1,2].map(h=>z(Yt(.12,.05,.34),["#2b7de0","#ff7420","#36c275"][h],-.5+(h-1)*.13,.36,-.2,.5,.4))])));let u=new $e;if(u.position.set(.27,1.06,0),u.add(r(Ae([z(zt(.065,.065,.5,6),"#d39a66",0,.24,0),...kh(o?l:"#2b7de0").map(h=>(h.applyMatrix4(new Te().makeRotationX(.4).setPosition(0,.58,.02)),h))]))),t){let h=r(Ae(kh("#ff7420")));h.position.set(0,.74,-.02),h.rotation.x=.4,u.add(h)}s.add(u),n.swing=u}else if(i===1){s.add(r(Ae([z(Yt(1.05,.5,.66),"#e8413c",0,.38,0),z(Yt(1.12,.07,.74),"#f4f1e6",0,.66,0),z(zt(.17,.17,.07,10),"#1b2028",.56,.17,0,0,0,1.57),z(zt(.17,.17,.07,10),"#1b2028",-.56,.17,0,0,0,1.57),...[0,1,2].map(h=>z(zt(.085,.065,.2,9),"#c9823f",-.36+h*.2,.79,-.2)),...[0,1,2].map(h=>z(zt(.088,.088,.05,9),"#fff3dc",-.36+h*.2,.91,-.2)),z(zt(.03,.03,1.5,5),"#c6d0d8",0,1.2,-.3),z(Yi(.86,.36,8),o?l:a,0,1.95,-.3),...[0,1,2,3].map(h=>z(Yi(.868,.362,8,1),"#fff",0,1.949,-.3,0,0,0,.001,1,.001))])));let u=new $e;u.position.set(.1,1,.12),u.add(r(Ae([z(zt(.27,.33,.5,12),"#dfe6ea",0,0,0),z(zt(.1,.27,.12,12),"#c6d0d8",0,.3,0),z(ye(.06,6,5),"#1b2028",0,.39,0),z(zt(.05,.085,.62,8),"#dfe6ea",0,.12,.42,1.15),z(vr(.2,.035,3.14),"#1b2028",0,.02,-.3,0,1.57,1.57)]))),t&&u.scale.setScalar(1+t*.15),s.add(u),n.drum=u}else if(i===2){s.add(r(Ae([...[-1,1].flatMap(f=>[z(Yt(.14,.14,1.4),"#8a5a34",f*.42,.12,0),z(Yt(.12,1,.14),"#a06b3e",f*.42,.55,.1,-.2),z(Yt(.12,.9,.12),"#7a4f2c",f*.42,.5,-.25,.5)]),z(zt(.08,.08,1,7),o?l:a,0,1,0,0,0,1.57),...[.5,-.5].flatMap(f=>[.56,-.56].map(d=>z(zt(.18,.18,.1,10),"#5d3820",d,.18,f,0,0,1.57)))])));let u=new $e;u.position.y=1,u.add(r(Ae([z(Yt(.12,.12,1.5),"#c08a50",0,0,-.45),z(zt(.28,.16,.16,9),"#8a5a34",0,.08,-1.15),z(Yt(.34,.34,.3),"#6b4a30",0,-.02,.36)])));let h=r($l(),1);h.scale.setScalar(.62+t*.08),h.position.set(0,.3,-1.15),u.add(h),s.add(u),n.arm=u,n.ammo=h}else if(i===3){s.add(r(Ae([z(zt(.4,.46,.3,10),"#39424e",0,.15,0),z(zt(.43,.43,.05,12),"#c6d0d8",0,.31,0),z(Yt(.17,.34,.18),"#24384f",.11,.5,0),z(Yt(.17,.34,.18),"#24384f",-.11,.5,0),z(zt(.22,.27,.5,10),"#fff",0,.9,0),z(Yt(.3,.36,.03),o?l:a,0,.84,.25),...Aa(1.34,"#a9683c"),z(zt(.19,.22,.17,12),"#1f1f2b",0,1.56,0),z(Yt(.2,.05,.05),"#1b1210",0,1.28,.22),z(zt(.06,.06,.66,6),"#a9683c",.26,1.36,0,0,0,-.35),z(zt(.06,.06,.66,6),"#a9683c",-.26,1.36,0,0,0,.35)])));let u=new $e;u.position.y=1.86;let h=[z(zt(.62,.56,.05,22),o?"#ffd98a":"#f2d9a2",0,0,0)];for(let f=0;f<9;f++)h.push(z(zt(.07,.07,.02,7),"#c98a4a",Math.cos(f*2.4)*(.12+f*.05),.03,Math.sin(f*2.4)*(.12+f*.05)));u.add(r(Ae(h))),u.scale.setScalar(1+t*.12),s.add(u),n.roti=u}else if(i===4){s.add(r(Ae([z(Yt(.66,.16,1.5),"#39424e",0,.3,0),z(Yt(.64,.56,.46),o?l:a,0,.64,.5),z(Yt(.56,.24,.04),"#bfe9ff",0,.76,.74),z(Yt(.05,.26,.34),"#bfe9ff",.33,.76,.5),z(Yt(.05,.26,.34),"#bfe9ff",-.33,.76,.5),z(ye(.06,6,5),"#fff6cc",.22,.48,.74),z(ye(.06,6,5),"#fff6cc",-.22,.48,.74),z(Yt(.72,.3,.05),"#8a5a34",0,.52,-.74),z(Yt(.05,.3,.94),"#8a5a34",.35,.52,-.26),z(Yt(.05,.3,.94),"#8a5a34",-.35,.52,-.26),...[[.3,-.5],[-.3,-.5],[.3,.5],[-.3,.5]].map(([h,f])=>z(zt(.18,.18,.12,11),"#1b2028",h,.2,f,0,0,1.57)),...[0,1,2,3,4,5].map(h=>z(Yt(.28,.12,.36),h%2?"#e6e2d4":"#fffdf2",h%2?.16:-.16,.5+Math.floor(h/2)*.13,-.44+h%3*.2,0,h*.2)),...[0,1,2].map(h=>z(Yt(.3,.03,.04),"#8a93a0",-.16,.58+h*.13,-.24))])));let u=r(Ae([z(Yi(.24+t*.06,.46,12,1),o?"#ff7420":"#e8413c",0,0,.24,-1.57),z(zt(.06,.06,.14,7),"#fff",0,0,0,1.57),z(zt(.03,.03,.2,5),"#39424e",0,-.14,0)]));u.position.set(0,1.1,.5),s.add(u),n.horn=u}else if(i===5){s.add(r(Ae([z(Yt(1.15,.26,.44),o?l:"#39424e",.05,.62,.3),z(Yt(1.05,.06,.34),"#ff6a1f",.05,.75,.3),...[[-.42,.14],[.52,.14],[-.42,.46],[.52,.46]].map(([h,f])=>z(zt(.03,.03,.5,5),"#1b2028",h,.26,f)),...[0,1,2,3,4,5,6].flatMap(h=>[z(zt(.012,.012,.66,4),"#e9c98a",-.38+h*.145,.82,.36,1.57),z(Yt(.075,.07,.3),h%2?"#8a4a22":"#a85a2a",-.38+h*.145,.83,.26)]),z(zt(.22,.3,.66,10),"#f4f1e6",0,.52,-.3),z(Yt(.34,.42,.03),a,0,.56,-.03),...Aa(1.1,"#a9683c").map(h=>h.translate(0,0,-.3)),z(zt(.235,.245,.09,12),"#e8413c",0,1.24,-.3)])));let u=new $e;u.position.set(.32,.86,-.2),u.add(r(Ae([z(zt(.05,.05,.42,6),"#a9683c",0,.16,.1,.6),z(zt(.02,.02,.2,4),"#8a5a34",0,.38,.26,.6),z(zt(.2,.2,.03,14),o?"#ff7420":"#e9c98a",0,.58,.38,2.1)]))),s.add(u),n.fan=u}else if(i===6){s.add(r(Ae([z(Yt(.17,.44,.2),"#3a5fb0",.12,.26,0),z(Yt(.17,.44,.2),"#3a5fb0",-.12,.26,0),z(zt(.24,.28,.56,10),"#fff",0,.74,0),z(Yt(.3,.03,.03),a,0,.9,.25),...Aa(1.22),z(ye(.235,9,5),"#dfe3e8",0,1.3,-.07,0,0,0,1,.6,.9),z(vr(.07,.015),"#111",.085,1.25,.21),z(vr(.07,.015),"#111",-.085,1.25,.21),z(zt(.055,.055,.4,6),"#d39a66",-.3,.78,.08,.4,0,-.5)])));let u=new $e;u.position.set(.3,.98,0);let h=[z(zt(.055,.055,.4,6),"#d39a66",0,.18,0),z(zt(.05,.05,.42,7),o?l:"#ff7ab0",0,.52,.02),z(new Bi(.27,.04,7,18),o?l:"#ff7ab0",0,1,.02)];for(let f=-3;f<4;f++){let d=2*Math.sqrt(.07-(f*.07)**2);h.push(z(Yt(.014,d,.014),"#8ff0ff",f*.07,1,.02),z(Yt(d,.014,.014),"#8ff0ff",0,1+f*.07,.02))}u.add(r(Ae(h))),s.add(u),n.swing=u}else if(i===7){s.add(r(Ae([z(zt(.5,.56,.1,10),"#8a5a34",0,.06,0),z(Yi(.4,.9,10),o?"#e9b82a":"#2a7a72",0,.5,0),z(zt(.2,.26,.3,9),o?"#e9b82a":"#2a7a72",0,.86,0),z(Yt(.12,.6,.03),a,0,.6,.27,-.3),...Aa(1.18,"#b87743"),z(ye(.14,7,6),"#f4f1e6",0,1.02,.15,0,0,0,1,1.3,.6),z(zt(.2,.235,.13,12),"#14263a",0,1.36,0),z(zt(.05,.05,.5,6),"#b87743",.3,1.1,.06,.3,0,-.5),z(zt(.05,.05,.5,6),"#b87743",-.3,1.1,.06,.3,0,.5)])));let u=new $e;u.position.y=2.15,u.add(r(Ae([z($i(.42),"#6f7d9a",0,0,0,0,0,0,1.2,.6,1),z($i(.32),"#8796b5",.4,.05,.08,0,1,0,1.1,.6,1),z($i(.32),"#5c6987",-.4,-.02,-.05,0,2,0,1.1,.6,1),z($i(.26),"#9aa8c4",.05,.22,.05),...[0,1,2,3,4,5,6].map(h=>z(zt(.012,.012,.18,4),"#8fdcff",-.42+h*.14,-.36-h%3*.07,h%2*.16-.08))]),1)),u.scale.setScalar(1+t*.14),s.add(u),n.cloud=u}else if(i===8){s.add(r(Ae([z(Yt(.9,.2,1.1),"#6b4226",0,.34,-.05),...[-1,1].flatMap(f=>[z(zt(.34,.34,.12,14),"#3a2415",f*.52,.34,.12,0,0,1.57),z(zt(.12,.12,.15,10),l,f*.52,.34,.12,0,0,1.57),z(Yt(.12,.5,.5),"#8a5a34",f*.34,.62,.05)])])));let u=new $e;u.position.set(0,.86,.05),u.rotation.x=-.5,u.add(r(Ae([z(zt(.42,.5,1.25,16),o?"#ff7420":"#e9b82a",0,0,.3,1.57),z(zt(.5,.5,.14,16),"#b8860f",0,0,.9,1.57),z(ye(.49,12,9),o?"#ff7420":"#e9b82a",0,0,-.34),z(zt(.44,.44,.1,16),a,0,0,.15,1.57),z(zt(.04,.04,.3,5),"#c98a4a",0,.5,-.4)])));let h=r($l(),1);h.scale.setScalar(.88+t*.06),h.position.set(0,0,1.02),u.add(h),s.add(u),n.gun=u,n.ammo=h}return n.scale.setScalar(.92),s.scale.setScalar(1+t*.07),n}function $l(){let i=[z(ye(.4,10,8),"#8fa32e",0,0,0,0,0,0,1,1.12,1),z(zt(.05,.06,.22,5),"#6b4a22",0,.52,0)];for(let t=0;t<40;t++){let e=1-2*(t+.5)/40,n=Math.sqrt(1-e*e),s=t*2.4,r=new U(Math.cos(s)*n,e,Math.sin(s)*n),a=new hn().setFromUnitVectors(new U(0,1,0),r),o=new Cn().setFromQuaternion(a);i.push(z(Yi(.075,.18,4),t%3?"#a9bd3a":"#74871f",r.x*.43,r.y*.48,r.z*.43,o.x,o.y,o.z))}return Ae(i)}var fd=()=>[Ae(kh()),z($i(.24),"#c9823f"),$l(),z(ye(.01,4,3),"#000"),z(ye(.01,4,3),"#000"),Ae([z(ye(.3,10,8),"#7a5230"),z(ye(.05,5,4),"#3a2415",.08,.08,.27),z(ye(.05,5,4),"#3a2415",-.08,.08,.27),z(ye(.05,5,4),"#3a2415",0,-.05,.29)]),z(ye(.01,4,3),"#000"),z(ye(.01,4,3),"#000"),$l()],N2=[{bg:"#8fd0ea",hs:"#eaf6ff",hg:"#8f8f7a",hi:1.9,sc:"#fff0d0",si:2.5,d:[-26,26,14]},{bg:"#101a40",hs:"#b9c8ff",hg:"#4a5678",hi:2.2,sc:"#d4e0ff",si:2.1,d:[16,34,14],night:1},{bg:"#f2a272",hs:"#ffe6d8",hg:"#8a7c78",hi:1.8,sc:"#ffd0a0",si:2.6,d:[24,28,16],night:0}],U2=["#f6ead2","#f3dcc0","#e9eef0","#fbe3a8","#dfe9dc","#f4cfc0"],F2=["#b5533a","#a3482f","#8a5a44","#6f6a72","#c0683f"],O2=["#f6dcb4","#cfe2e6","#f3cdc4","#dfe6c8","#f1e6d4","#dcd6ea"],B2=["#e8413c","#2b7de0","#ffd23f","#36b37e","#ff7ab0","#ff7420","#12b5a6"];function ld(i,t,e){return Oh(128,128,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=s/e,c=r/t,u=i&&(a*7+o*5+a*o)%3;n.fillStyle=u?"#ffe08a":i?"#4a5578":"#7fb4c8",n.fillRect(o*l+l*.22,a*c+c*.24,l*.56,c*.5)}})}function dd(i,t){let e=N2[i.map],n=pr[i.map],s=new $e,r=Fh(i.map*17+5),a=i.P,o=[],l=(...V)=>o.push(z(...V)),c=new Ze,u=new fe,h=V=>V[Math.floor(r()*V.length)],f=new la().load("/zmap"+i.map+".jpg");f.colorSpace=nn,f.anisotropy=8;let d=new Oe(new Ln(Je*2,Ke*2).rotateX(-Math.PI/2),new bn({map:f}));d.receiveShadow=!0,s.add(d),l(Yt(Je*2+.5,1.1,Ke*2+.5),"#7a5a42",0,-.58,0),l(Yt(Je*2+.9,.34,Ke*2+.9),"#4b3a2a",0,-1.2,0);let p=[],v=[],g=(V,ht,st,_t)=>{for(let mt of a.seg){let D=-mt.dy*st,ae=mt.dx*st,Jt=[mt.x-mt.dx*0,mt.y-mt.dy*0],ee=[mt.x+mt.dx*(mt.l+0),mt.y+mt.dy*(mt.l+0)],ct=(ge,Xt)=>p.push(Se(ge[0]+D*Xt),ht,Ee(ge[1]+ae*Xt));ct(Jt,1),ct(ee,1),ct(Jt,-1),ct(Jt,-1),ct(ee,1),ct(ee,-1),u.set(_t);for(let ge=0;ge<6;ge++)u.toArray(v,v.length);for(let ge=0;ge<10;ge++){let Xt=ge/10*6.283,Gt=(ge+1)/10*6.283;p.push(Se(ee[0]),ht,Ee(ee[1]),Se(ee[0]+Math.cos(Gt)*st),ht,Ee(ee[1]+Math.sin(Gt)*st),Se(ee[0]+Math.cos(Xt)*st),ht,Ee(ee[1]+Math.sin(Xt)*st));for(let R=0;R<3;R++)u.toArray(v,v.length)}}};g(0,.02,.34,"#e9c46a"),g(0,.03,.3,e.night?"#5d6480":"#6d7280");let m=new Ge;m.setAttribute("position",new me(p,3)),m.setAttribute("color",new me(v,3)),m.setAttribute("normal",new me(p.map((V,ht)=>ht%3===1?1:0),3));let _=new Oe(m,li({side:_n}));_.receiveShadow=!0,s.add(_);let T=new en(new aa(new Fi([[-.16,-.14],[0,.02],[.16,-.14],[.16,-.02],[0,.16],[-.16,-.02]].map(V=>new pt(...V)))).rotateX(-Math.PI/2),new tn({color:"#ffe9b0",side:_n,transparent:!0,opacity:.8}),Math.floor(a.L/1.1));s.add(T);let b=[],C=[],E=(V,ht)=>Math.round(V)+","+Math.round(ht),x=new Map,w=[],N=[],I=[],k=[],W=(V,ht,st,_t,mt,yt,D,ae,Jt)=>{V.push({x:ht,y:st,w:_t,h:mt,d:yt,rot:D,c:ae,...Jt})};for(let[V,ht,st,_t,mt,yt,D]of n.b){let ae=-mt*Math.PI/180;if(D===1){let Jt=Math.max(1,Math.round(st/.13)),ee=st/Jt;for(let ct=0;ct<Jt;ct++){let ge=(ct+.5)*ee-st/2,Xt=Math.cos(-ae),Gt=Math.sin(-ae);W(I,V+Xt*ge,ht+Gt*ge,ee*2*.98,yt*(.94+r()*.12)*1.05,_t*2*.94,ae,h(O2)),W(k,V+Xt*ge,ht+Gt*ge,ee*2*.96,.15,_t*2+.06,ae,h(B2),{yy:.34})}}else if(yt>1){if(Math.abs(V-7.5)+Math.max(st,_t)/2>8.7||Math.abs(ht-5.5)+Math.max(st,_t)/2>6.7)continue;W(I,V,ht,st*2,yt,_t*2,ae,"#f3e6cf",{tall:1})}else{let Jt=h(U2);W(w,V,ht,st*2*.94,yt*.68,_t*2*.9,ae,Jt);let ee=st<_t;W(N,V,ht,(ee?st:_t)*2*(st/_t>.6&&st/_t<1.6?1:1.02),yt*.52,(ee?_t:st)*2*.97,ae+(ee?0:Math.PI/2),h(F2),{yy:yt*.68})}}let O=V=>{let ht=Yt(1,1,1).translate(0,.5,0);return new en(ht,new bn({map:V}),1)},G=(V,ht,st,_t=!0)=>{let mt=new en(ht,st,Math.max(1,V.length));return mt.count=V.length,V.forEach((yt,D)=>{c.position.set(Se(yt.x),yt.yy||0,Ee(yt.y)),c.rotation.set(0,yt.rot,0),c.scale.set(yt.w,yt.h,yt.d),c.updateMatrix(),mt.setMatrixAt(D,c.matrix),mt.setColorAt(D,u.set(yt.c));let ae=E(yt.x,yt.y);x.has(ae)||x.set(ae,[]),x.get(ae).push([mt,D,c.matrix.clone()])}),mt.castShadow=_t,mt.receiveShadow=!0,s.add(mt),mt},B=()=>{let V=Yt(1,1,1).translate(0,.5,0),ht=V.attributes.uv;for(let st=8;st<16;st++)ht.setXY(st,.02,.02);return V},Q=(()=>{let V=new Ge,ht=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,0],[.5,1,0]],st=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]];return V.setAttribute("position",new me(st.flat().flatMap(_t=>ht[_t]),3)),V.computeVertexNormals(),V})(),Y=(V,ht)=>new bn({map:ld(e.night,V,ht),...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}});G(w,B(),Y(2,2)),G(N,Q,new bn({})),G(I.filter(V=>!V.tall),B(),Y(3,2)),G(k,B(),new bn({...e.night&&{emissive:"#555",emissiveIntensity:.6}}),!1);let rt=ld(e.night,4,4);rt.wrapS=rt.wrapT=ss;let J=new bn({map:rt,color:"#f6ead8",...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}}),lt=new bn({color:"#b7a894"}),vt=V=>{let ht=new In(V.w,V.h,V.d).translate(0,V.h/2,0),st=ht.attributes.uv;for(let mt=0;mt<24;mt++){let yt=Math.floor(mt/4),D=yt<2?V.d:V.w;yt===2||yt===3||st.setXY(mt,st.getX(mt)*Math.max(1,Math.round(D/1.1)),st.getY(mt)*Math.max(.5,V.h/.95))}let _t=new Oe(ht,[J,J,lt,lt,J,J]);_t.position.set(Se(V.x),0,Ee(V.y)),_t.rotation.y=V.rot,_t.castShadow=_t.receiveShadow=!0,s.add(_t)};I.filter(V=>V.tall).forEach(vt);for(let V of n.p){let ht=new Fi;for(let mt=2;mt<V.length;mt+=2)ht[mt===2?"moveTo":"lineTo"](Se(V[mt]),-Ee(V[mt+1]));let st=new sa(ht,{depth:V[0],bevelEnabled:!1}).rotateX(-Math.PI/2);{let mt=st.attributes.uv,yt=st.attributes.position,D=st.attributes.normal;for(let ae=0;ae<mt.count;ae++)Math.abs(D.getY(ae))<.5&&mt.setXY(ae,(Math.abs(D.getX(ae))>Math.abs(D.getZ(ae))?yt.getZ(ae):yt.getX(ae))/1.1,yt.getY(ae)/.95)}let _t=new Oe(st,[lt,J]);_t.castShadow=_t.receiveShadow=!0,s.add(_t)}let Nt=[];for(let V=0;V<n.t.length;V+=4)Nt.push({x:n.t[V],y:n.t[V+1],w:.45+r()*.35,rot:r()*6.3,c:h(["#ffffff","#e6ffd8","#fff6cc"])});Nt.forEach(V=>{V.h=V.d=V.w}),G(Nt,Ae([z(zt(.07,.11,.5,5),"#6b4a30",0,.25,0),z($i(.52),"#3f9a3f",0,.86,0,0,0,0,1,.85,1),z($i(.34),"#57b348",.3,.72,.14),z($i(.32),"#348a3c",-.28,.74,-.12)]),wa());let ne=[],K=[];for(let V=1.5,ht=0;V<a.L-1;V+=1.7,ht++){let st=a.seg.find(yt=>V<=yt.s+yt.l)||a.seg[0],_t=V-st.s,mt=ht%2?1:-1;ne.push([st.x+st.dx*_t-st.dy*mt*.42,st.y+st.dy*_t+st.dx*mt*.42]),ht%3===1&&K.push({x:st.x+st.dx*_t+st.dy*mt*.4,y:st.y+st.dy*_t-st.dx*mt*.4,w:1,h:1,d:1,rot:Math.atan2(st.dx,st.dy),c:h(["#e8413c","#2b7de0","#ffffff","#ffd23f","#c6d0d8"])})}G(K,Ae([z(Yt(.2,.1,.42),"#fff",0,.1,0),z(Yt(.17,.09,.2),"#fff",0,.19,-.02),z(Yt(.174,.05,.16),"#33475c",0,.2,-.02),...[[.09,.13],[-.09,.13],[.09,-.13],[-.09,-.13]].map(([V,ht])=>z(zt(.045,.045,.04,7),"#111",V,.05,ht,0,0,1.57))]),li());for(let[V,ht]of ne)l(zt(.03,.04,1.05,5),"#dfe5e8",Se(V),.52,Ee(ht)),l(ye(.075,6,5),e.night?"#fff0b0":"#fff",Se(V),1.08,Ee(ht));if(e.night){let V=new en(new Ln(2.6,2.6).rotateX(-Math.PI/2),new tn({color:"#ffb95e",map:Oh(64,64,ht=>{let st=ht.createRadialGradient(32,32,0,32,32,32);st.addColorStop(0,"#fff"),st.addColorStop(1,"#000"),ht.fillStyle=st,ht.fillRect(0,0,64,64)}),transparent:!0,opacity:.5,depthWrite:!1,blending:cr}),ne.length);ne.forEach(([ht,st],_t)=>{c.position.set(Se(ht),.045,Ee(st)),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),V.setMatrixAt(_t,c.matrix)}),s.add(V)}let At=a.seg[0],kt=Math.max(-Je-.2,Math.min(Je+.2,Se(At.x))),Zt=Math.max(-Ke-.2,Math.min(Ke+.2,Ee(At.y))),wt=new Oe(new Bi(.95,.16,8,24),new tn({color:"#7dff6a"}));wt.position.set(kt,.9,Zt),wt.rotation.y=Math.atan2(At.dx,At.dy);let Qt=new Oe(new Ui(.9,24),new tn({color:"#1f5a2a",side:_n,transparent:!0,opacity:.85}));wt.add(Qt),s.add(wt);let jt=((V,ht,st)=>{let _t=Oh(512,128,(yt,D,ae)=>{yt.font='400 54px "Bowlby One","Noto Sans SC",Impact,sans-serif';let Jt=Math.min(490,yt.measureText(V).width+56);yt.fillStyle=ht,yt.beginPath(),yt.roundRect(D/2-Jt/2,10,Jt,94,24),yt.fill(),yt.beginPath(),yt.moveTo(D/2-16,102),yt.lineTo(D/2+16,102),yt.lineTo(D/2,126),yt.fill(),yt.fillStyle=st,yt.textAlign="center",yt.fillText(V,D/2,77,450)}),mt=new Js(new rs({map:_t,depthTest:!1}));return mt.scale.set(5.6,1.4,1),mt.renderOrder=9,mt})(t,"#ffd23f","#14263a"),de=i.map===1?4.3:2.6;jt.position.set(Se(a.end[0]),de,Ee(a.end[1])),s.add(jt);let ce=a.seg[a.seg.length-1],ot=new Oe(new ra(.55,.75,28).rotateX(-Math.PI/2),new tn({color:"#ffd23f",transparent:!0,opacity:.9}));ot.position.set(Se(ce.x+ce.dx*ce.l),.06,Ee(ce.y+ce.dy*ce.l)),s.add(ot);let St=new Oe(Ae(o),li());return St.receiveShadow=!0,s.add(St),{G:s,K:e,tick:V=>{wt.scale.setScalar(1+Math.sin(V*4)*.06),Qt.rotation.z=V,ot.scale.setScalar(1+Math.sin(V*3)*.14),jt.position.y=de+Math.sin(V*2)*.12;for(let ht=0;ht<T.count;ht++){let st=(ht/T.count*a.L+V*.55)%a.L,_t=a.seg.find(yt=>st<=yt.s+yt.l)||a.seg[0],mt=st-_t.s;c.position.set(Se(_t.x+_t.dx*mt),.05,Ee(_t.y+_t.dy*mt)),c.rotation.set(0,Math.atan2(-_t.dx,-_t.dy),0),c.scale.setScalar(.9),c.updateMatrix(),T.setMatrixAt(ht,c.matrix)}T.instanceMatrix.needsUpdate=!0},cover:(V,ht,st)=>{for(let[_t,mt,yt]of x.get(V+","+ht)||[])st?(c.scale.setScalar(0),c.position.set(0,-9,0),c.updateMatrix(),_t.setMatrixAt(mt,c.matrix)):_t.setMatrixAt(mt,yt),_t.instanceMatrix.needsUpdate=!0},sign:jt,dispose(){s.traverse(V=>{V.geometry&&V.geometry.dispose();for(let ht of[].concat(V.material||[]))ht.map&&ht.map.dispose(),ht.dispose()})}}}var En=i=>document.getElementById(i),k2={en:{on:"# online",rd:"# playing",ch:"Chat",say:"Say something...",send:"Send",hide:"Hide this person",hid:"Messages from # are hidden.",none:"No messages yet. Say hi!",slow:"Slow down a little, please.",bad:"Not sent. No links, phone numbers or bad words, please.",off:"Connecting..."},zh:{on:"# \u4EBA\u5728\u7EBF",rd:"# \u4EBA\u5728\u73A9",ch:"\u804A\u5929",say:"\u8BF4\u70B9\u4EC0\u4E48\u2026\u2026",send:"\u53D1\u9001",hide:"\u9690\u85CF\u8FD9\u4E2A\u4EBA",hid:"\u5DF2\u9690\u85CF # \u7684\u8BAF\u606F\u3002",none:"\u8FD8\u6CA1\u6709\u8BAF\u606F\uFF0C\u6253\u4E2A\u62DB\u547C\u5427\uFF01",slow:"\u6162\u4E00\u70B9\uFF0C\u4F11\u606F\u4E00\u4E0B\u518D\u53D1\u3002",bad:"\u6CA1\u6709\u53D1\u51FA\uFF1A\u8BF7\u4E0D\u8981\u53D1\u94FE\u63A5\u3001\u7535\u8BDD\u53F7\u7801\u6216\u7C97\u8BDD\u3002",off:"\u8FDE\u7EBF\u4E2D\u2026\u2026"},ms:{on:"# dalam talian",rd:"# sedang bermain",ch:"Sembang",say:"Tulis sesuatu...",send:"Hantar",hide:"Sembunyikan orang ini",hid:"Mesej daripada # disembunyikan.",none:"Belum ada mesej. Katakan hai!",slow:"Perlahan sikit ya.",bad:"Tak dihantar. Jangan hantar pautan, nombor telefon atau kata kesat.",off:"Menyambung..."}},z2=`.onl{font-weight:800;color:#1c7a44;font-size:15px}.onl::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:#2fbf71;margin-right:7px}.onl.no{color:#6b5a44}.onl.no::before{background:#c9a15a}
#chat{position:fixed;right:16px;bottom:16px;width:330px;height:min(430px,calc(100% - 32px));background:#fff8ea;border-radius:18px;box-shadow:0 8px 0 #0003;display:flex;flex-direction:column;overflow:hidden;z-index:3}
#ct{box-shadow:none;border-radius:0;background:#14263a;color:#fff;display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:8px 14px;min-height:50px;flex:none}#ct:active{transform:none}#ct>span:first-child{flex:1}#ct .onl{color:#8df0b4;font-size:13px;display:block}#ct .onl.no{color:#ffd98a}#cu{background:#e8413c;border-radius:12px;padding:2px 9px;font-size:13px}#ct svg{width:16px;flex:none}#chat.open #ct svg{transform:rotate(180deg)}
#cl{flex:1;overflow-y:auto;padding:10px 14px;touch-action:pan-y;user-select:text;-webkit-user-select:text;font-size:15px}#cl div{margin-bottom:7px;overflow-wrap:anywhere;position:relative;padding-right:26px}#cl button{position:absolute;right:-6px;top:-6px;min-height:34px;width:34px;padding:0;background:none;box-shadow:none;color:#8a7c66;font-size:17px}
#cn{font-size:13px;font-weight:800;color:#b3202c;padding:0 14px}#cf{display:flex;gap:6px;padding:8px 10px 10px;flex:none}#cf input{font-size:16px;min-height:44px;padding:6px 11px;border-width:2px}#cf button{white-space:nowrap;flex:none;min-height:44px;padding:6px 14px;background:#ffd23f;box-shadow:none}
#chat:not(.open){height:auto}#chat:not(.open)>:not(#ct){display:none}
@media(max-width:1180px),(max-height:480px){#chat{left:12px;right:12px;bottom:max(10px,env(safe-area-inset-bottom));width:auto}#chat.open{height:38%}.co #start{max-height:calc(62% - 30px - env(safe-area-inset-top));margin-top:calc(env(safe-area-inset-top)/2);top:calc(31% - 3px);padding:12px 16px}.co #start h1{font-size:24px;line-height:1.5;margin:0}.co #start form .row{position:sticky;bottom:-12px;background:#fff8ea;margin-top:8px;padding:6px 0 12px;z-index:1}.co #start .go{font-size:17px;padding:10px 16px}.co #start form .lb{margin:8px 0 4px}.co #start .trk button{min-height:38px;padding:4px 10px;font-size:14px}.co #start .onl{margin:2px 0}.co #start nav{float:right;margin:0}.co #start nav button{min-height:36px;padding:4px 8px;font-size:13px}.co #start form label{margin-top:8px}.co #start .sub{display:none}#start{max-height:calc(100% - 84px);top:calc(50% - 32px)}#chat.w{top:126px;bottom:auto;height:calc(100% - 510px);min-height:200px}}
@media(max-height:480px){#chat.w{left:auto;right:12px;top:12px;height:calc(100% - 24px);width:44%;min-height:0}#wait{left:12px;transform:none;width:50%}#chat.open:not(.w){height:calc(100% - 20px);left:61%;right:8px}.co #start{columns:auto;padding:10px 16px;width:calc(61% - 20px);left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 16px)}}
@media(min-width:1181px) and (min-height:481px){#start{left:calc(50% - 190px)}}`;function pd({lang:i,tell:t,name:e,ping:n}){let s=document.createElement("style");s.textContent=z2,document.head.append(s);let r=document.createElement("section");r.id="chat",r.hidden=!0,r.setAttribute("aria-label","Chat"),r.innerHTML='<button id="ct"><span><span id="ctt"></span><span class="onl no"></span></span><span id="cu" hidden></span><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 9l7-7 7 7" fill="none" stroke="#fff" stroke-width="3"/></svg></button><div id="cl" role="log"></div><div id="cn" role="status"></div><form id="cf"><input id="ci" maxlength="80" autocomplete="off" aria-label="Message"><button id="cs"></button></form>',document.body.append(r);let a=[],o=0,l=!0,c=0,u=null,h=0,f=new Set,d=()=>k2[i()],p=_=>{En("cn").textContent=_,clearTimeout(h),h=setTimeout(()=>En("cn").textContent="",4e3)};function v(){let _=d(),T=u?_.on.replace("#",u[0]):_.off;document.querySelectorAll(".onl").forEach(b=>{b.textContent=T+(u&&u[1]?", "+_.rd.replace("#",u[1]):""),b.classList.toggle("no",!u)}),En("cu").textContent=o||"",En("cu").hidden=!o||l,r.classList.toggle("open",l),document.documentElement.classList.toggle("co",l&&!r.hidden),En("ct").setAttribute("aria-expanded",l),En("ctt").textContent=_.ch,En("ci").placeholder=_.say,En("cs").textContent=_.send}function g(){let _=En("cl"),T=d();_.textContent="";let b=a.filter(C=>!f.has(C.i));if(!b.length){let C=document.createElement("p");C.textContent=T.none,_.append(C)}for(let C of b){let E=document.createElement("div"),x=document.createElement("b"),w=document.createElement("span");if(x.textContent=C.n,x.style.color=C.i===c?"#c02a26":["#1d5fb0","#1c7a50","#a8560a","#7a35c0","#b03078","#0c7486"][C.i%6],w.textContent=" "+C.m,E.append(x,w),C.i!==c){let N=document.createElement("button");N.textContent="\xD7",N.title=T.hide,N.setAttribute("aria-label",T.hide+": "+C.n),N.onclick=()=>{f.add(C.i),p(T.hid.replace("#",C.n)),g()},E.append(N)}_.append(E)}_.scrollTop=_.scrollHeight}let m=window.visualViewport;return m&&m.addEventListener("resize",()=>{let _=Math.max(0,innerHeight-m.height-m.offsetTop);r.style.bottom=_>120&&!r.classList.contains("w")?_+6+"px":""}),En("ct").onclick=()=>{l=!l,o=0,v(),g()},En("cf").onsubmit=_=>{_.preventDefault();let T=En("ci").value.trim();if(T){if(!u)return p(d().off);t({t:"c",n:e(),m:T}),En("ci").value=""}},{got(_){if(_.t==="hi")c=_.id,g();else if(_.t==="on")u=[_.n,_.r],v();else if(_.t==="h")a=_.l,g();else if(_.t==="c"&&_.m!==void 0)a.push(_),a.length>60&&a.shift(),g(),r.hidden||(_.i!==c&&n(),l||(o++,v()));else if(_.t==="no")p(_.w==="slow"?d().slow:d().bad);else return!1;return!0},lost(){u=null,v()},show(_,T){r.hidden=!_,r.classList.toggle("w",!!T),T&&!l&&(l=!0,o=0),_?(v(),g()):(En("ci").blur(),document.documentElement.classList.remove("co"))},get id(){return c},refresh(){v(),g()}}}var Dt=i=>document.getElementById(i),zh=matchMedia("(prefers-reduced-motion:reduce)").matches,Hh=matchMedia("(pointer:coarse)").matches,_d={en:{dl:"Choose a level",dn:["Easy","Medium","Hard"],dw:"win RM #",spd:"Speed",vts:"@ voted for #. Most votes wins.",sh:"Shop",lk:"#: buy it in the shop for @",sh1:"Win a game: Easy RM 500, Medium RM 750, Hard RM 1,000. If you lose, you still get RM 20 for every wave you cleared. Helpers you buy are yours for every game.",buy:"Buy",own:"Yours",need:"# more",got:"You earned RM #",back:"Back",bought:"# has joined your team!",dev:"Your money and helpers are saved on this phone or computer only.",ig:"In the game it costs RM # to place.",sub:"Zombies are walking down the real streets of Johor Bahru. Stop them with slippers and durians.",nm:"Your nickname",ph:"e.g. Uncle Parking",co:"Defend with everyone",solo:"Play alone",mp:"Choose a neighbourhood",how:"1. Tap a helper at the bottom. 2. Tap a house or grass beside the road. 3. Tap zombies to throw coconuts at them.",info:"Up to 4 people defend together, each with their own money. Other players see your nickname, what you build and what you type in the chat. Please don\u2019t share your real name or phone number. Streets and buildings follow the real map, but the heights are made up.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Save the market!","Save the apartments!","Save the water park!"],life:"lives",wave:"Wave",next:"Start now",son:"Sound on",soff:"Sound off",quit:"Leave",up:"Upgrade",sell:"Sell",max:"Top level",tw:["Mak Cik Slippers","Teh Tarik Hose","Durian Catapult","Roti Canai Spinner","Old Paper Lorry","Satay Grill","Mosquito Racket Uncle","Rain Uncle","Musang King Cannon"],td:["Throws slippers fast. Never misses.","Sticky tea slows zombies down.","Slow, but hits a whole crowd.","Whacks everyone nearby and pushes them back.","Its loudspeaker makes nearby helpers faster and confuses zombies.","Burns everyone close by, non-stop.","Electric zap jumps from zombie to zombie.","Calls lightning on the strongest zombie. Great against the Landlord.","Giant durian. Giant boom."],t0:"Tap a helper below, then tap beside the road",t1:"Tap a house or grass to put it there",other:"This belongs to ",poor:"Not enough money",bad:"Not there, please",w:["They\u2019re coming!","More of them!","Food riders! Fast ones!","Gym bros! Tough ones!","THE LANDLORD WANTS RENT!"],lose:["They ate the char kuey teow!","My parking spot!","Not the wifi!"],clr:"Wave cleared!",join:"# came to help",left:"# left",win:"The neighbourhood is safe!",win2:"Everyone go and makan. You earned it.",over:"The zombies got in",over2:"Now they\u2019re queueing for bubble tea.",st:"Waves: @. Zombies sent home: #.",best:"Your best: wave #",again:"Play again",menu:"Menu",share:"Share",copied:"Copied",msg:"I defended # until wave @ with slippers and durians \u{1F602} Can you save it?",lost:"Connection lost. You can still play alone.",nogl:"This browser cannot show 3D. Please try Chrome or Safari.",look:"Look closer",cam:["Zoom in","Zoom out","Turn the map","Change the angle","Show the whole map","Full screen"],fs1:"How to use the whole screen",fs2:"Safari cannot hide its bars for a website. Tap the Share button, choose \u201CAdd to Home Screen\u201D, then open the game from that icon. Your shop money may start again from RM 0 there.",fs3:"This browser cannot hide its bars. The map now fills the page.",g1:"Pinch to zoom. Twist to turn. Slide two fingers up or down to tilt.",g2:"Scroll to zoom. Right-drag to turn and tilt. Drag to move.",catch:"Joining a game in progress...",here:"# here",empty:"empty"},zh:{dl:"\u9009\u62E9\u96BE\u5EA6",dn:["\u7B80\u5355","\u4E2D\u7B49","\u56F0\u96BE"],dw:"\u8D62 RM #",spd:"\u901F\u5EA6",vts:"@ \u4EBA\u9009 #\uFF0C\u7968\u591A\u7684\u8D62\u3002",sh:"\u5546\u5E97",lk:"#\uFF1A\u5728\u5546\u5E97\u7528 @ \u5C31\u80FD\u4E70",sh1:"\u8D62\u4E00\u573A\uFF1A\u7B80\u5355 RM 500\uFF0C\u4E2D\u7B49 RM 750\uFF0C\u56F0\u96BE RM 1,000\u3002\u8F93\u4E86\uFF0C\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u4E5F\u6709 RM 20\u3002\u4E70\u4E86\u7684\u5E2E\u624B\uFF0C\u4EE5\u540E\u6BCF\u573A\u90FD\u80FD\u7528\u3002",buy:"\u4E70",own:"\u5DF2\u62E5\u6709",need:"\u8FD8\u5DEE #",got:"\u4F60\u8D5A\u4E86 RM #",back:"\u8FD4\u56DE",bought:"# \u52A0\u5165\u4F60\u7684\u961F\u4F0D\u4E86\uFF01",dev:"\u94B1\u548C\u5E2E\u624B\u53EA\u5B58\u5728\u8FD9\u53F0\u624B\u673A\u6216\u7535\u8111\u91CC\u3002",ig:"\u6E38\u620F\u91CC\u653E\u4E00\u4E2A\u8981 RM #\u3002",sub:"\u50F5\u5C38\u6CBF\u7740\u65B0\u5C71\u771F\u5B9E\u7684\u9A6C\u8DEF\u8D70\u6765\u4E86\uFF0C\u7528\u62D6\u978B\u548C\u69B4\u83B2\u6321\u4F4F\u4ED6\u4EEC\u3002",nm:"\u4F60\u7684\u82B1\u540D",ph:"\u4F8B\u5982\uFF1A\u505C\u8F66\u963F\u4F2F",co:"\u8DDF\u5927\u5BB6\u4E00\u8D77\u5B88",solo:"\u81EA\u5DF1\u73A9",mp:"\u9009\u62E9\u5730\u533A",how:"1. \u70B9\u4E0B\u9762\u7684\u5E2E\u624B\u30022. \u70B9\u9A6C\u8DEF\u65C1\u8FB9\u7684\u623F\u5B50\u6216\u8349\u5730\u30023. \u70B9\u50F5\u5C38\u53EF\u4EE5\u4E22\u6930\u5B50\u3002",info:"\u6700\u591A 4 \u4E2A\u4EBA\u4E00\u8D77\u5B88\uFF0C\u6BCF\u4E2A\u4EBA\u6709\u81EA\u5DF1\u7684\u94B1\u3002\u522B\u4EBA\u4F1A\u770B\u5230\u4F60\u7684\u82B1\u540D\u3001\u4F60\u653E\u7684\u5E2E\u624B\u548C\u4F60\u6253\u7684\u5B57\uFF0C\u8BF7\u4E0D\u8981\u5199\u771F\u540D\u6216\u7535\u8BDD\u53F7\u7801\u3002\u9A6C\u8DEF\u548C\u5EFA\u7B51\u7167\u771F\u5B9E\u5730\u56FE\u505A\uFF0C\u697C\u7684\u9AD8\u5EA6\u662F\u4F30\u8BA1\u7684\u3002",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["\u5B88\u4F4F\u5DF4\u5239\uFF01","\u5B88\u4F4F\u516C\u5BD3\uFF01","\u5B88\u4F4F\u6C34\u4E0A\u4E50\u56ED\uFF01"],life:"\u6761\u547D",wave:"\u7B2C",next:"\u73B0\u5728\u5F00\u59CB",son:"\u58F0\u97F3 \u5F00",soff:"\u58F0\u97F3 \u5173",quit:"\u79BB\u5F00",up:"\u5347\u7EA7",sell:"\u5356\u6389",max:"\u6700\u9AD8\u7EA7",tw:["\u62D6\u978B Mak Cik","\u62C9\u8336\u6C34\u67AA","\u69B4\u83B2\u6295\u77F3\u673A","\u7529\u5370\u5EA6\u714E\u997C","\u6536\u65E7\u62A5\u7EB8\u7F57\u91CC","\u6C99\u7239\u70AD\u7089","\u7535\u868A\u62CD\u963F\u4F2F","\u6C42\u96E8\u963F\u4F2F","\u732B\u5C71\u738B\u5927\u70AE"],td:["\u4E22\u62D6\u978B\u5F88\u5FEB\uFF0C\u4ECE\u6765\u4E0D\u4F1A\u4E22\u4E0D\u4E2D\u3002","\u9ECF\u9ECF\u7684\u62C9\u8336\uFF0C\u8BA9\u50F5\u5C38\u8D70\u6162\u3002","\u6BD4\u8F83\u6162\uFF0C\u4F46\u4E00\u6B21\u6253\u4E00\u5927\u7FA4\u3002","\u6253\u5230\u65C1\u8FB9\u5168\u90E8\u50F5\u5C38\uFF0C\u8FD8\u4F1A\u63A8\u56DE\u53BB\u3002","\u5587\u53ED\u4E00\u54CD\uFF0C\u65C1\u8FB9\u7684\u5E2E\u624B\u66F4\u5FEB\uFF0C\u50F5\u5C38\u4F1A\u5446\u4F4F\u3002","\u4E0D\u505C\u70E7\u65C1\u8FB9\u7684\u5168\u90E8\u50F5\u5C38\u3002","\u7535\u4F1A\u4ECE\u4E00\u53EA\u8DF3\u5230\u53E6\u4E00\u53EA\u3002","\u53EB\u95EA\u7535\u5288\u6700\u5F3A\u7684\u50F5\u5C38\uFF0C\u4E13\u6253\u623F\u4E1C\u3002","\u8D85\u5927\u69B4\u83B2\uFF0C\u8D85\u5927\u7206\u70B8\u3002"],t0:"\u5148\u70B9\u4E0B\u9762\u7684\u5E2E\u624B\uFF0C\u518D\u70B9\u9A6C\u8DEF\u65C1\u8FB9",t1:"\u70B9\u623F\u5B50\u6216\u8349\u5730\uFF0C\u653E\u5728\u90A3\u91CC",other:"\u8FD9\u662F\u522B\u4EBA\u7684\uFF1A",poor:"\u94B1\u4E0D\u591F",bad:"\u8FD9\u91CC\u4E0D\u80FD\u653E",w:["\u6765\u4E86\u6765\u4E86\uFF01","\u8D8A\u6765\u8D8A\u591A\uFF01","\u5916\u5356\u50F5\u5C38\uFF01\u8DD1\u5F88\u5FEB\uFF01","\u5065\u8EAB\u50F5\u5C38\uFF01\u5F88\u786C\uFF01","\u623F\u4E1C\u6765\u6536\u79DF\u4E86\uFF01"],lose:["\u4ED6\u4EEC\u5403\u6389\u4E86\u7092\u7CBF\u6761\uFF01","\u6211\u7684\u505C\u8F66\u4F4D\uFF01","\u4E0D\u8981\u52A8\u6211\u7684 wifi\uFF01"],clr:"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86\uFF01",join:"# \u6765\u5E2E\u5FD9\u4E86",left:"# \u79BB\u5F00\u4E86",win:"\u6574\u4E2A\u82B1\u56ED\u90FD\u5B89\u5168\u4E86\uFF01",win2:"\u5927\u5BB6\u53BB\u5403\u996D\u5427\uFF0C\u4F60\u4EEC\u5E94\u5F97\u7684\u3002",over:"\u50F5\u5C38\u8FDB\u6765\u4E86",over2:"\u73B0\u5728\u4ED6\u4EEC\u5728\u6392\u961F\u4E70\u73CD\u73E0\u5976\u8336\u3002",st:"\u5B88\u5230\u7B2C @ \u6CE2\uFF0C\u9001\u8D70 # \u53EA\u50F5\u5C38\u3002",best:"\u4F60\u7684\u6700\u4F73\uFF1A\u7B2C # \u6CE2",again:"\u518D\u73A9\u4E00\u6B21",menu:"\u4E3B\u9875",share:"\u5206\u4EAB",copied:"\u5DF2\u590D\u5236",msg:"\u6211\u7528\u62D6\u978B\u548C\u69B4\u83B2\u5B88 #\uFF0C\u5B88\u5230\u7B2C @ \u6CE2 \u{1F602} \u4F60\u5B88\u5F97\u4F4F\u5417\uFF1F",lost:"\u65AD\u7EBF\u4E86\uFF0C\u8FD8\u662F\u53EF\u4EE5\u81EA\u5DF1\u73A9\u3002",nogl:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u663E\u793A 3D\uFF0C\u8BF7\u7528 Chrome \u6216 Safari\u3002",look:"\u8FD1\u4E00\u70B9\u770B",cam:["\u653E\u5927","\u7F29\u5C0F","\u8F6C\u5730\u56FE","\u6362\u89D2\u5EA6","\u770B\u6574\u5F20\u5730\u56FE","\u5168\u5C4F"],fs1:"\u600E\u4E48\u7528\u6574\u4E2A\u753B\u9762",fs2:"Safari \u4E0D\u8BA9\u7F51\u9875\u81EA\u5DF1\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\u3002\u8BF7\u6309\u201C\u5206\u4EAB\u201D\uFF0C\u9009\u201C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u201D\uFF0C\u518D\u4ECE\u90A3\u4E2A\u56FE\u6807\u6253\u5F00\u6E38\u620F\u3002\u6CE8\u610F\uFF1A\u90A3\u91CC\u7684\u5546\u5E97\u94B1\u53EF\u80FD\u4F1A\u4ECE RM 0 \u91CD\u65B0\u5F00\u59CB\u3002",fs3:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u6536\u8D77\u4E0A\u4E0B\u7684\u680F\uFF0C\u5730\u56FE\u5DF2\u7ECF\u653E\u5927\u5230\u586B\u6EE1\u9875\u9762\u3002",g1:"\u4E24\u6307\u62C9\u5F00\u653E\u5927\uFF0C\u8F6C\u52A8\u4E24\u6307\u8F6C\u5730\u56FE\uFF0C\u4E24\u6307\u4E00\u8D77\u4E0A\u4E0B\u6ED1\u53EF\u4EE5\u6362\u89D2\u5EA6\u3002",g2:"\u6EDA\u8F6E\u653E\u5927\uFF0C\u6309\u53F3\u952E\u62D6\u53EF\u4EE5\u8F6C\u5730\u56FE\u548C\u6362\u89D2\u5EA6\uFF0C\u5DE6\u952E\u62D6\u53EF\u4EE5\u79FB\u52A8\u3002",catch:"\u6B63\u5728\u52A0\u5165\u8FDB\u884C\u4E2D\u7684\u6E38\u620F\u2026\u2026",here:"# \u4EBA\u5728\u91CC\u9762",empty:"\u6CA1\u6709\u4EBA"},ms:{dl:"Pilih tahap",dn:["Mudah","Sederhana","Susah"],dw:"menang RM #",spd:"Kelajuan",vts:"@ undi untuk #. Undi terbanyak menang.",sh:"Kedai",lk:"#: beli di kedai dengan harga @",sh1:"Menang satu permainan: Mudah RM 500, Sederhana RM 750, Susah RM 1,000. Kalau kalah, tetap dapat RM 20 bagi setiap gelombang yang selesai. Pembantu yang dibeli boleh guna setiap kali main.",buy:"Beli",own:"Milik anda",need:"Kurang #",got:"Anda dapat RM #",back:"Kembali",bought:"# dah sertai pasukan anda!",dev:"Duit dan pembantu disimpan dalam telefon atau komputer ini sahaja.",ig:"Dalam permainan, RM # untuk letak.",sub:"Zombi berjalan di jalan sebenar Johor Bahru. Halang mereka dengan selipar dan durian.",nm:"Nama samaran",ph:"cth. Pakcik Parking",co:"Bertahan bersama semua",solo:"Main sendiri",mp:"Pilih kawasan",how:"1. Tekan pembantu di bawah. 2. Tekan rumah atau rumput tepi jalan. 3. Tekan zombi untuk baling kelapa.",info:"Sampai 4 orang boleh bertahan bersama, masing-masing ada duit sendiri. Pemain lain nampak nama samaran, apa yang anda letak dan apa yang anda taip. Jangan kongsi nama sebenar atau nombor telefon. Jalan dan bangunan ikut peta sebenar, tapi ketinggian bangunan cuma anggaran.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Selamatkan pasar!","Selamatkan pangsapuri!","Selamatkan taman air!"],life:"nyawa",wave:"Gelombang",next:"Mula sekarang",son:"Bunyi on",soff:"Bunyi off",quit:"Keluar",up:"Naik taraf",sell:"Jual",max:"Tahap tertinggi",tw:["Mak Cik Selipar","Hos Teh Tarik","Lastik Durian","Pusing Roti Canai","Lori Surat Khabar Lama","Pemanggang Satay","Pakcik Raket Nyamuk","Pakcik Panggil Hujan","Meriam Musang King"],td:["Baling selipar laju. Tak pernah tersasar.","Teh melekit buat zombi perlahan.","Perlahan, tapi kena ramai sekali gus.","Pukul semua yang dekat dan tolak ke belakang.","Pembesar suara buat pembantu dekat jadi laju dan zombi keliru.","Bakar semua yang dekat tanpa henti.","Kuasa elektrik melompat dari zombi ke zombi.","Panggil kilat pada zombi paling kuat. Bagus lawan Tuan Rumah.","Durian gergasi. Letupan gergasi."],t0:"Tekan pembantu di bawah, kemudian tekan tepi jalan",t1:"Tekan rumah atau rumput untuk letak",other:"Ini milik ",poor:"Duit tak cukup",bad:"Tak boleh letak sini",w:["Mereka dah datang!","Makin ramai!","Zombi penghantar makanan! Laju!","Zombi gim! Kebal!","TUAN RUMAH MINTA SEWA!"],lose:["Mereka makan char kuey teow!","Parking saya!","Jangan kacau wifi!"],clr:"Gelombang selesai!",join:"# datang tolong",left:"# dah keluar",win:"Taman kita selamat!",win2:"Jom semua pergi makan.",over:"Zombi dah masuk",over2:"Sekarang mereka beratur beli bubble tea.",st:"Gelombang: @. Zombi dihantar balik: #.",best:"Terbaik anda: gelombang #",again:"Main lagi",menu:"Menu",share:"Kongsi",copied:"Disalin",msg:"Saya pertahankan # sampai gelombang @ guna selipar dan durian \u{1F602} Boleh lawan?",lost:"Sambungan terputus. Anda masih boleh main sendiri.",nogl:"Pelayar ini tak boleh papar 3D. Cuba Chrome atau Safari.",look:"Tengok dekat",cam:["Besarkan","Kecilkan","Pusing peta","Tukar sudut","Tunjuk seluruh peta","Skrin penuh"],fs1:"Cara guna seluruh skrin",fs2:"Safari tak benarkan laman web sorok bar. Tekan Kongsi, pilih \u201CTambah ke Skrin Utama\u201D, kemudian buka permainan dari ikon itu. Duit kedai mungkin bermula semula dari RM 0 di situ.",fs3:"Pelayar ini tak boleh sorok bar. Peta kini memenuhi halaman.",g1:"Cubit untuk zum. Pusing dua jari untuk putar. Gerak dua jari naik turun untuk condongkan.",g2:"Skrol untuk zum. Seret klik kanan untuk putar dan condongkan. Seret untuk gerak.",catch:"Menyertai permainan yang sedang berjalan...",here:"# orang",empty:"kosong"}},qn="en",pn="",ms=!1,Ei=2,Mr=0,yn=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}};{let i=yn("qs-lang"),t=navigator.languages||[navigator.language];qn=_d[i]?i:t.some(n=>/^zh/i.test(n))?"zh":/^(ms|id)/i.test(t[0])?"ms":"en",pn=yn("qs-nick")||"",ms=yn("siap-mute")==="1";let e=yn("zombi-level");(e==="1"||e==="2")&&(Mr=+e)}var Ne=()=>_d[qn],md=i=>i[Math.floor(Math.random()*i.length)],Gh=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),sn={c:0,o:[]};try{let i=JSON.parse(yn("zombi-bag")||"");i&&i.c>=0&&Array.isArray(i.o)&&(sn={c:Math.floor(i.c),o:i.o.filter(t=>Ie[t]&&Ie[t].shop)})}catch{}var gd=()=>yn("zombi-bag",JSON.stringify(sn)),xd=()=>Ie.map((i,t)=>t).filter(i=>!Ie[i].shop||sn.o.includes(i)),yr=i=>"RM "+i.toLocaleString("en-MY"),Zi;try{Zi=new Ea({canvas:Dt("c"),antialias:!0,powerPreference:"high-performance"})}catch{}Zi?H2():Dt("start").innerHTML=`<h1>Zombi, Boss!</h1><p>${Ne().nogl}</p>`;function H2(){let i=new Xs,t=new ln(38,1,1,400),e=new sr,n=new rr;i.add(e,n,n.target),Zi.shadowMap.enabled=!0,Zi.shadowMap.type=ls,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:110}),n.shadow.bias=-.0015,n.shadow.normalBias=.04;let s={x:0,z:0,d:50,a:0,e:.9,p:null},r={x:0,z:0,d:50,a:0,e:.9},a=null,o=!1,l=!1,c=0,u=Math.min(1.75,devicePixelRatio||1),h=null,f=null,d=0,p="menu",v=!1,g=null,m=-1,_=null,T=1,b=0,C=0,E=0,x=null,w=0,N=0,I=0,k=-1,W=-1,O=[],G=new U,B=new Ze,Q=new fe;function Y(){let S=innerWidth,A=innerHeight;Zi.setPixelRatio(u),Zi.setSize(S,A,!1),t.aspect=S/A;let P=S<A*.95,H=p==="menu"?.04:(A<480?98:Hh||S<620?124:130)/A*2,it=p==="menu"?.04:((S<620?104:58)+(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--st"))||0))/A*2,nt=P?1.12:.9;t.updateProjectionMatrix();let xt=0;for(let qt=24;qt<130&&!xt;qt+=1)for(let se=-9;se<=9;se+=1){Object.assign(s,{x:P?se:0,z:P?0:se,d:qt,a:P?Math.PI/2:0,e:nt}),rt(s);let ke=!0;for(let ji of[-1,1])for(let Ri of[-1,1])for(let fi of[0,1.2])G.set(ji*(Je+.4),fi,Ri*(Ke+.4)).project(t),(Math.abs(G.x)>.99||G.y>1-it||G.y<-1+H)&&(ke=!1);if(ke){xt=1;break}}(!o||P!==s.p)&&J(!0),s.p=P,rt(r)}function rt(S){let A=Math.cos(S.e)*S.d;t.position.set(S.x+Math.sin(S.a)*A,Math.sin(S.e)*S.d,S.z+Math.cos(S.a)*A),t.up.set(0,1,0),t.lookAt(S.x,0,S.z),t.updateMatrixWorld()}function J(S){let{x:A,z:P,d:H,a:it,e:nt}=s;o=l=!1,c=0,S?(Object.assign(r,{x:A,z:P,d:H,a:it,e:nt}),a=null):a={x:A,z:P,d:H,a:it+Math.round((r.a-it)/(Math.PI*2))*Math.PI*2,e:nt}}let lt=S=>(S.d=Math.max(6.5,Math.min(s.d*1.15,S.d)),S.e=Math.max(.24,Math.min(1.45,S.e)),S.x=Math.max(-Je,Math.min(Je,S.x)),S.z=Math.max(-Ke,Math.min(Ke,S.z)),S),vt=!1,Nt=document.documentElement,ne=Nt.requestFullscreen||Nt.webkitRequestFullscreen,K=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),At=()=>K()||navigator.standalone===!0||matchMedia("(display-mode:fullscreen),(display-mode:standalone)").matches;function kt(){let S={...r},A={...s},P=innerWidth,H=innerHeight,it=(xt,qt)=>{let se=Ve(xt,qt);return se&&se[0]>=-.6&&se[1]>=-.6&&se[0]<=Je-.4&&se[1]<=Ke-.4};A.e=Math.max(s.e,1.1);let nt=!1;for(let xt=s.d;xt>12&&!nt;xt-=1)for(let qt=-10;qt<=10&&!nt;qt+=1)A.d=xt,s.p?A.x=qt:A.z=qt,s.p?A.z=0:A.x=0,rt(A),it(2,2)&&it(P-2,2)&&it(2,H-2)&&it(P-2,H-2)&&(nt=!0);rt(S),nt&&(l=!0,o=!0,c=0,a={...A})}function Zt(S){vt=S,S?kt():J(),Dt("cam").querySelector('[data-c="f"]').setAttribute("aria-pressed",S)}function wt(){if(X(),vt){Zt(!1),K()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(Zt(!0),!At())if(ne&&document.fullscreenEnabled!==!1)try{let S=ne.call(Nt);S&&S.catch&&S.catch(()=>Le())}catch{Le()}else Le()}let Qt=/iPhone|iPod/.test(navigator.userAgent);function Le(){if(yn("zombi-fs")==="1")return;let S=Ne();Dt("fsb").innerHTML=`<b>${S.fs1}</b><p>${Qt?S.fs2:S.fs3}</p><button>OK</button>`,Dt("fsb").hidden=!1,Dt("fsb").querySelector("button").onclick=()=>{Dt("fsb").hidden=!0,yn("zombi-fs","1")}}for(let S of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(S,()=>{!K()&&vt&&navigator.standalone!==!0&&Zt(!1),setTimeout(()=>{Y(),vt&&kt()},250)});let jt=S=>{if(!l){let A=Math.max(0,Math.min(1,(S.d/s.d-.22)/.6));S.e=.5+(s.e-.5)*A}},de=S=>{c=0;let A={...a||r};S(A),jt(A),a=lt(A),o=!0,X()};addEventListener("resize",()=>{Y(),X(),vt&&p==="play"&&kt()});function ce(S){if(f&&f.m===S&&f.l===qn)return;f&&(i.remove(f.G),f.dispose()),f=dd(Uh(1,S),Ne().base[S]),f.m=S,f.l=qn,i.add(f.G);let A=f.K;i.background=new fe(A.bg),e.color.set(A.hs),e.groundColor.set(A.hg),e.intensity=A.hi,n.color.set(A.sc),n.intensity=A.si,n.position.set(...A.d)}let ot=260,St=li(),gt=cd().map(S=>new en(S,St,ot)),Ot=new en(hd(),li(),ot*2),V=new en(ud(),li(),ot*2),ht=new en(new Ln(1,1),new tn({depthTest:!1,transparent:!0}),ot*2);for(let S of[...gt,Ot,V])S.castShadow=!0,S.frustumCulled=!1,S.count=0,i.add(S);ht.frustumCulled=!1,ht.count=0,ht.renderOrder=8,i.add(ht);let st=new fe("#fff");for(let S of[...gt,ht])for(let A=0;A<S.instanceMatrix.count;A++)S.setColorAt(A,st);let _t=fd().map((S,A)=>{let P=new en(S,A===2||A===8?wa():li(),60);return P.frustumCulled=!1,P.count=0,P.castShadow=!0,i.add(P),P}),mt=260,yt=new en(new In(.13,.13,.13),new tn,mt),D=[];yt.frustumCulled=!1,i.add(yt);for(let S=0;S<mt;S++)yt.setColorAt(S,st);let ae=0,Jt=(S,A,P,H,it,nt=3,xt=4,qt=1)=>{for(let se=0;se<H;se++){let ke=ae++%mt;D[ke]={x:S,y:A,z:P,vx:(Math.random()-.5)*nt,vy:Math.random()*xt+1,vz:(Math.random()-.5)*nt,a:.5+Math.random()*.5,s:qt*(.6+Math.random()*.8)},yt.setColorAt(ke,Q.set(md(it)))}yt.instanceColor.needsUpdate=!0},ee,ct=(S,A=.12,P="triangle",H=S,it=.1,nt=0)=>{if(ms||!ee)return;let xt=ee.createOscillator(),qt=ee.createGain(),se=ee.currentTime+nt;xt.type=P,xt.frequency.setValueAtTime(S,se),xt.frequency.exponentialRampToValueAtTime(Math.max(20,H),se+A),qt.gain.setValueAtTime(it,se),qt.gain.exponentialRampToValueAtTime(.001,se+A),xt.connect(qt).connect(ee.destination),xt.start(se),xt.stop(se+A)},ge=()=>{try{ee=ee||new(window.AudioContext||window.webkitAudioContext),ee.state==="suspended"&&ee.resume()}catch{}};addEventListener("pointerdown",ge),addEventListener("keydown",ge);let Xt=0,Gt=new Oe(new Ui(1,48).rotateX(-Math.PI/2),new tn({color:"#fff",transparent:!0,opacity:.22,depthWrite:!1})),R=new Oe(new Ln(1.9,1.9).rotateX(-Math.PI/2),new tn({color:"#5dff7a",transparent:!0,opacity:.5,depthWrite:!1}));Gt.renderOrder=3,Gt.visible=R.visible=!1,i.add(Gt,R);let y=new en(new Ln(1.84,1.84).rotateX(-Math.PI/2),new tn({color:"#aaffb0",transparent:!0,opacity:.2,depthWrite:!1}),Je*Ke);y.visible=!1,y.frustumCulled=!1,i.add(y);let q=Ie.map((S,A)=>{let P=Jl(A,0,0);return P.visible=!1,i.add(P),P}),ut=S=>{let A=Dt("say");A.textContent=S,A.classList.remove("on"),A.offsetWidth,A.classList.add("on")},at=[],bt=new en(new In(1,1,1),new tn({color:"#c8f6ff"}),160);bt.frustumCulled=!1,bt.count=0,i.add(bt);let Et=0,tt=new U,et=new U;function Tt(S){let A=0;for(let P of at)if(P.t-=S,!(P.t<=0)){tt.set(...P.a);for(let H=1;H<=6&&A<160;H++){let it=H/6,nt=H<6?.28*P.w:0;et.set(P.a[0]+(P.b[0]-P.a[0])*it+(Math.random()-.5)*nt,P.a[1]+(P.b[1]-P.a[1])*it+(Math.random()-.5)*nt,P.a[2]+(P.b[2]-P.a[2])*it+(Math.random()-.5)*nt),B.position.copy(tt).add(et).multiplyScalar(.5),B.scale.set(.055*P.w,.055*P.w,tt.distanceTo(et)+.03),B.lookAt(et),B.updateMatrix(),bt.setMatrixAt(A++,B.matrix),tt.copy(et)}}for(;at.length&&at[0].t<=0;)at.shift();bt.count=A,bt.instanceMatrix.needsUpdate=!0}let Bt=new Map,L=S=>{let A=h&&h.pl.get(S);return A?A.ix:0};function j(S){let A=Jl(S.k,S.lv,L(S.o));return A.position.set(Se(S.x),0,Ee(S.y)),A.born=E,i.add(A),Bt.set(S.id,A),f.cover(S.x,S.y,!0),A}let ft=S=>{let A=Bt.get(S);A&&(i.remove(A),A.traverse(P=>P.geometry&&P.geometry.dispose()),Bt.delete(S))};function Mt(){for(let S of[...Bt.keys()])ft(S);for(let S of[...gt,Ot,V,ht,..._t])S.count=0;at.length=0,m=-1,O=[],X(),Kt()}function Rt(S){let A=Ne();for(let P of h.ev){let H=P[1];if(P[0]==="b")j(H),S||(Jt(Se(H.x),.3,Ee(H.y),12,["#e9e4d8","#b5533a","#fff"],4,4),ct(300,.12,"square",200,.08)),Kt();else if(P[0]==="u"){let it=Bt.get(H.id)?.turn.rotation.y||0;ft(H.id);let nt=j(H);nt.turn.rotation.y=it,S||(Jt(Se(H.x),.6,Ee(H.y),18,["#ffd23f","#fff"],4,6),[523,784].forEach((xt,qt)=>ct(xt,.14,"triangle",xt,.1,qt*.08)))}else if(P[0]==="s")ft(H.id),f.cover(H.x,H.y,!1),S||Jt(Se(H.x),.3,Ee(H.y),10,["#ffd23f"],3,5),Kt();else{if(S)continue;if(P[0]==="f"){let it=Bt.get(H.id);it&&(it.shot=E),E-Xt>.07&&(Xt=E,[()=>ct(620,.06,"triangle",420,.035),()=>ct(260,.14,"sine",140,.05),()=>ct(170,.2,"square",90,.04),()=>ct(210,.16,"triangle",480,.05),()=>{ct(740,.1,"sawtooth",740,.03),ct(590,.16,"sawtooth",590,.03,.12)},()=>ct(120+Math.random()*60,.1,"triangle",70,.02),()=>ct(1400,.12,"sawtooth",300,.05),()=>{ct(90,.6,"sawtooth",30,.1),ct(1800,.08,"square",200,.04)},()=>ct(110,.35,"square",35,.07)][H.k]())}else if(P[0]==="h"){let it=[["#2b7de0","#fff"],["#c9823f","#fff3dc"],["#8fa32e","#ffe08a","#a9bd3a"],0,0,["#7a5230","#fff"],0,0,["#ffd23f","#ffe08a","#8fa32e","#fff"]][H.k];it&&Jt(Se(H.tx),.5,Ee(H.ty),H.k===8?34:H.k===2?16:H.k===1?8:3,it,H.k===8?8:H.k===2?5:2.5,H.k===8?7:H.k===2?5:3,H.k===2?1.3:.8),H.k===8&&(Et=.5),(H.k===2||H.k===8)&&ct(90,.22,"square",40,.09)}else if(P[0]==="z"){let it=[Se(H.x),H.k===7?2.3:1.6,Ee(H.y)];H.k===7&&(it=[Se(P[2][0][0])+.6,9,Ee(P[2][0][1])-.6]);for(let[nt,xt]of P[2]){let qt=[Se(nt),.9,Ee(xt)];at.push({a:it,b:qt,t:H.k===7?.32:.2,w:H.k===7?2.4:1}),Jt(qt[0],.9,qt[2],H.k===7?22:5,["#bff4ff","#fff","#8ff0ff"],H.k===7?6:3,H.k===7?6:3,.8),it=qt}H.k===7&&(Et=.35)}else if(P[0]==="k"){let[it,nt]=gr(h.P,H.d);Jt(Se(it),.7,Ee(nt),H.k===4?50:10,["#8fb56a","#6f9450","#fffdf2","#d42a48"],H.k===4?8:3.5,H.k===4?9:5,H.k===4?1.8:1),E-Xt>.05&&(Xt=E,ct(160+Math.random()*60,.16,"sawtooth",60,.05))}else P[0]==="x"?(ut(md(A.lose)),ct(200,.5,"sawtooth",60,.13)):P[0]==="w"?(ut(`${Lt(h.wave)} ${h.wave%5===0?A.w[4]:h.wave%3===2?A.w[2]:h.wave===4?A.w[3]:h.wave===1?A.w[0]:h.wave===3?A.w[1]:""}`),[196,185,175].forEach((it,nt)=>ct(it,.3,"sawtooth",it*.9,.08,nt*.2))):P[0]==="c"?(ut(A.clr),[523,659,784].forEach((it,nt)=>ct(it,.18,"triangle",it,.1,nt*.08))):P[0]==="j"&&v&&H!==pn?ut(A.join.replace("#",H)):P[0]==="l"&&v&&ut(A.left.replace("#",H))}}h.ev.length=0}let Lt=S=>qn==="zh"?`\u7B2C ${S} \u6CE2`:`${Ne().wave} ${S}`;function Kt(){let S=0;if(h&&m>=0)for(let A=0;A<Ke;A++)for(let P=0;P<Je;P++)xr(h,P,A)&&(B.position.set(Se(P),.07,Ee(A)),B.rotation.set(0,0,0),B.scale.setScalar(1),B.updateMatrix(),y.setMatrixAt(S++,B.matrix));y.count=S,y.visible=S>0,y.instanceMatrix.needsUpdate=!0,q.forEach((A,P)=>A.visible=!1),Gt.visible=R.visible=!1,x=null}function dt(S,A,P){o=!1,Mt(),ce(A);for(let H=0;H<Ke;H++)for(let it=0;it<Je;it++)f.cover(it,H,!1);h=Uh(S,A,P),C=0,b=0,k=-1,W=-1,p="play",vt&&setTimeout(()=>vt&&p==="play"&&kt(),60),T=v?1:F,ui=T,M=0,Yn(),Y(),jl()}function pe(){v=!1,$t(),d=1,dt(1+Math.floor(Math.random()*1e9),Ei,Mr),ql(h,1,["j",pn]),Rt()}let $t=()=>Ct({t:"out"}),Ct=S=>{g&&g.readyState===1&&g.send(JSON.stringify(S))},he=S=>{h&&(v?Ct({t:"c",c:S}):(ql(h,d,S),Rt()))},Ue=!1,rn=1500,ci=null,Ji=null,Ra=()=>Ct({t:"in",n:pn,map:Ei,df:Mr});function br(){let S;try{if(location.protocol==="file:")throw 0;S=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/zombi-ws")}catch{return}g=S,S.onopen=()=>{rn=1500,Ue&&(Ue=!1,Ra())},S.onclose=()=>{g===S&&(g=null,ci=null,hi.lost(),Fn(),v&&p==="play"&&(ut(Ne().lost),setTimeout(()=>{v&&p==="play"&&wi(Ne().lost)},1800)),setTimeout(br,rn),rn=Math.min(2e4,rn*1.7))},S.onmessage=A=>{let P;try{P=JSON.parse(A.data)}catch{return}if(g===S&&(P.t==="on"&&(ci=P.q,Ji=P.l,Fn()),!(hi.got(P)||!v)))if(P.t==="start"){d=P.id,pn=P.n,dt(P.seed,P.map,P.df),P.tick>200&&ut(Ne().catch);for(let[H,it]of P.log)O.push([H,it]);b=P.tick}else if(P.t==="sp"){let H=T;T=P.v,!M&&H!==T&&ui===H&&(ui=T),p==="play"&&(H!==T?ut(Ne().spd+" x"+T):M&&M!==T&&ut(Ne().vts.replace("#","x"+M).replace("@",P.c[M-1]))),M=0,Z()}else P.t==="k"&&h&&p!=="menu"&&(P.c&&O.push([b,P.c]),b=P.k)}}function Sr(){v=!0,g&&g.readyState===1?Ra():(Ue=!0,mn(Ne().catch),setTimeout(()=>{Ue&&(Ue=!1,wi(Ne().lost))},7e4))}function Fn(){document.querySelectorAll("#start .lvl button").forEach((S,A)=>{let P=S.querySelector("em"),H=ci&&Ji?Ji[Ei][A]:0;P.textContent=H?Ne().here.replace("#",H):"",P.hidden=!H}),document.querySelectorAll("#start .maps button").forEach((S,A)=>{let P=S.querySelector("small"),H=ci?ci[A][0]:0;P.textContent=ci?H?Ne().here.replace("#",H):Ne().empty:"",P.className=H?"yes":""})}let hi=pd({lang:()=>qn,tell:S=>Ct({...S,t:"say"}),ping:()=>ct(900,.06,"sine",1200,.04),name(){return Dt("nick")&&p==="menu"&&(pn=Dt("nick").value.trim(),pn||(pn="Jiran"+Math.floor(10+Math.random()*90),Dt("nick").value=pn),yn("qs-nick",pn)),pn}}),Kl=()=>wi(Ne().lost);function wi(S){p==="play"&&Ti(),v=!1,Ue=!1,$t(),h=null,o=!1,Mt();for(let A=0;A<Ke;A++)for(let P=0;P<Je;P++)f.cover(P,A,!1);p="menu",Dt("pl").innerHTML=Dt("pl")._h="",ce(Ei),mn(typeof S=="string"?S:""),Yn(),Y()}function Yn(){Dt("store").hidden=!0,hi.show(p==="menu"),document.body.className=p,Dt("fsb").hidden=!0,Dt("start").hidden=p!=="menu",Dt("end").hidden=p!=="end";for(let S of["top","shop","tip","cam"])Dt(S).hidden=p!=="play"}function gs(S,A){for(let P=0;P<S;P++){for(;O.length&&O[0][0]<=h.tick;)for(let[H,it]of O.shift()[1])ql(h,H,it);if(rd(h),A||Rt(),h.st==="win"||h.st==="over")break}A&&Rt(!0)}function Ca(S){if(v){let A=b-h.tick;if(A>30*T){gs(Math.min(A-2,900),!0),C=0;return}C+=S*qi*T*(A>5*T?1.25:A<2*T?.8:1);let P=Math.min(Math.floor(C),A);P>0&&(C-=P,gs(P)),C>1&&(C=1)}else{C+=Math.min(S,.25)*qi*T;let A=Math.floor(C);C-=A,gs(A)}v&&h.wave!==W&&(W=h.wave,Ct({t:"w",w:h.wave}))}function Ti(){if(!h||h.paid)return 0;let S=h.pl.get(d);if(!S)return 0;let A=h.st==="win"?mr[h.df].win:Math.max(0,h.wave-(h.st==="prep"?0:1)-S.jw)*20;return h.paid=1,A&&(sn.c+=A,gd()),A}let Er="menu";function xs(){let S=Ne();Ai||Pa(),Er=p==="end"?"end":"menu",Dt("store").innerHTML=`<h2>${S.sh}</h2><p class="wal">${yr(sn.c)}</p><p id="sn" role="status"></p><p class="sm">${S.sh1}</p><div id="sl">${Ie.map((A,P)=>A.shop?`<div class="it"><img src="${Ai[P]}" alt=""><div><b>${S.tw[P]}</b><p>${S.td[P]} ${S.ig.replace("#",A.c[0])}</p></div>${sn.o.includes(P)?`<span class="own">${S.own}</span>`:`<button data-b="${P}" ${sn.c<A.shop?"disabled":""}>${yr(A.shop)}<small>${sn.c<A.shop?S.need.replace("#",(A.shop-sn.c).toLocaleString("en-MY")):S.buy}</small></button>`}</div>`:"").join("")}</div><p class="sm">${S.dev}</p><div class="row"><button id="bk">${S.back}</button></div>`,Dt("store").hidden=!1,Dt("start").hidden=Dt("end").hidden=!0,hi.show(!1),Dt("bk").onclick=()=>{Dt("store").hidden=!0,Er==="menu"&&mn(),Yn(),Er==="end"&&Dt("ew")&&(Dt("ew").textContent=`${S.sh}: ${yr(sn.c)}`)},Dt("sl").onclick=A=>{let P=A.target.closest("[data-b]");if(!P)return;let H=+P.dataset.b;sn.c<Ie[H].shop||sn.o.includes(H)||(sn.c-=Ie[H].shop,sn.o.push(H),gd(),xs(),Dt("sn").textContent=S.bought.replace("#",S.tw[H]),Dt("store").scrollTop=0,[523,659,784,1047].forEach((it,nt)=>ct(it,.2,"triangle",it,.12,nt*.08)))}}function Ia(){if(p==="end")return;let S=Ti();p="end",m=-1,Kt(),X();let A=Ne(),P=h.st==="win",H=+yn("zombi-best-"+h.map+h.df)||0;h.wave>H&&yn("zombi-best-"+h.map+h.df,h.wave),v&&Ct({t:"w",w:h.wave,over:1}),Dt("end").innerHTML=`<h2 style="${P?"":"color:var(--r)"}">${P?A.win:A.over}</h2><p><b>${P?A.win2:A.over2}</b></p><p>${A.map[h.map]}, ${A.dn[h.df]}. ${A.st.replace("@",h.wave).replace("#",h.kills)}</p>${h.pl.size>1?`<p>${[...h.pl.values()].sort((se,ke)=>ke.k-se.k).map(se=>`<b style="color:${Zl[se.ix]}">${Gh(se.n)}</b> ${se.k}`).join(" &nbsp; ")}</p>`:""}${S?`<p class="wal">${A.got.replace("#",S)}</p>`:""}<p class="sm">${A.best.replace("#",Math.max(H,h.wave))}</p><div class="row"><button class="go" id="ag">${A.again}</button><button id="sh">${A.share}</button><button id="ew">${A.sh}: ${yr(sn.c)}</button><button id="mu">${A.menu}</button></div>`,Dt("ew").onclick=xs;let it=v,nt=h.map,xt=h.wave,qt=h.df;Dt("ag").onclick=()=>it?Sr():pe(),Dt("mu").onclick=()=>wi(),Dt("sh").onclick=async()=>{let se=A.msg.replace("#",A.map[nt]+" ("+A.dn[qt]+")").replace("@",xt)+" "+location.origin+"/zombi";try{navigator.share?await navigator.share({text:se}):(await navigator.clipboard.writeText(se),Dt("sh").textContent=A.copied)}catch(ke){ke.name!=="AbortError"&&open("https://wa.me/?text="+encodeURIComponent(se),"_blank","noopener")}},(P?[523,659,784,1047]:[300,260,220,160]).forEach((se,ke)=>ct(se,.35,P?"triangle":"sawtooth",se,.12,ke*.16)),Yn(),Y()}let Ai=null;function Pa(){let S=new Xs,A=new ln(30,58/54,.1,30),P=new sr("#fff","#998",2.2),H=new rr("#fff",2.2);H.position.set(3,5,4),S.add(P,H);let it=new Ea({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});it.setSize(116,108),Ai=Ie.map((nt,xt)=>{let qt=Jl(xt,0,0);return qt.turn.rotation.y=xt===2?2.3:xt===8?.9:.5,S.add(qt),A.position.set(2.1,2.9,4.6),A.lookAt(0,xt===1||xt===3?1.02:xt===7?1.15:xt===6?1:.82,0),it.render(S,A),S.remove(qt),it.domElement.toDataURL()}),it.dispose(),it.forceContextLoss&&it.forceContextLoss()}function jl(){let S=Ne();Ai||Pa(),Dt("shop").innerHTML=xd().map(A=>`<button data-k="${A}"><img src="${Ai[A]}" alt=""><b>${S.tw[A]}</b><i>RM ${Ie[A].c[0]}</i></button>`).join("")+Ie.map((A,P)=>A.shop&&!sn.o.includes(P)?`<button class="lock" data-l="${P}"><img src="${Ai[P]}" alt=""><b>${S.tw[P]}</b><i><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/><rect x="1.5" y="7" width="11" height="8" rx="2" fill="#fff"/></svg>${S.sh}</i></button>`:"").join(""),Dt("shop").classList.add("many"),Dt("quit").textContent=S.quit,Dt("mute").textContent=ms?S.soff:S.son,Dt("nx").textContent=S.next,[...Dt("cam").children].forEach((A,P)=>{A.title=S.cam[P],A.setAttribute("aria-label",S.cam[P])}),Z()}let ui=1,M=0,F=1;function Z(){for(let S of Dt("spd").children){let A=+S.dataset.v;S.setAttribute("aria-pressed",A===T),S.classList.toggle("mine",v&&A===ui&&ui!==T),S.title=Ne().spd+" x"+A}}Dt("shop").onclick=S=>{let A=S.target.closest("button");if(!A||!h)return;if(A.dataset.l){let H=+A.dataset.l;ut(Ne().lk.replace("#",Ne().tw[H]).replace("@",yr(Ie[H].shop))),A.blur();return}let P=+A.dataset.k;X(),m=m===P?-1:P,Kt(),A.blur()};function $(){let S=Ne(),A=h.pl.get(d),P=A?Math.floor(A.m):0;Dt("lv").innerHTML=`<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 17L2 9a5 5 0 1 1 8-6 5 5 0 1 1 8 6z" fill="#ff5f6a"/></svg>${h.lives}`,Dt("lv").title=S.life,Dt("mn").textContent="RM "+P;let H=h.st==="prep",it=Math.ceil(h.tm/qi);Dt("wv").innerHTML=`${Lt(H?h.wave+1:h.wave)}<small>/${Nh}</small>`,Dt("nx").hidden=!H,H&&(Dt("nx").textContent=`${S.next} (${it})`);for(let qt of Dt("shop").children){if(qt.dataset.l)continue;let se=+qt.dataset.k;qt.className=(m===se?"on ":"")+(P<Ie[se].c[0]?"no":"")}let nt=m>=0?`${S.tw[m]}: ${S.td[m]} ${S.t1}`:h.t.length?!o&&h.wave<2?Hh?S.g1:S.g2:"":S.t0;Dt("tip").hidden=p!=="play"||!nt,Dt("tip").textContent!==nt&&(Dt("tip").textContent=nt);let xt=`<span style="border-color:${["#5dea6a","#ffd23f","#ff5050"][h.df]}">${S.dn[h.df]}</span>`+(v?[...h.pl.values()].filter(qt=>!qt.off).map(qt=>`<span style="border-color:${Zl[qt.ix]}">${Gh(qt.n)}</span>`).join(""):"");if(Dt("pl")._h!==xt&&(Dt("pl")._h=xt,Dt("pl").innerHTML=xt),_){let qt=h.t.find(se=>se.id===_);if(!qt)X();else if(Dt("pu")){let se=Ie[qt.k].c[qt.lv+1];Dt("pu").disabled=qt.lv>1||P<se}}}function X(){_=null,Dt("pan").hidden=!0,m<0&&(Gt.visible=!1)}function Pt(S){Bt.get(S.id)&&(X(),l=!0,o=!0,a=lt({x:Se(S.x),z:Ee(S.y),d:t.aspect<1?11:7.5,a:r.a,e:.42}),c=1)}function Vt(S){let A=Ne(),P=Dt("pan"),H=S.o===d,it=Ie[S.k].c[S.lv+1];_=S.id,P.innerHTML=`<b>${A.tw[S.k]}</b><p>${H?A.td[S.k]:A.other+Gh(h.pl.get(S.o)?.n||"")}</p>${H?`<div class="row"><button id="pu">${S.lv>1?A.max:`${A.up}<br>RM ${it}`}</button><button id="ps">${A.sell}<br>RM ${Math.floor(S.sp*.7)}</button></div>`:""}<button id="pk">${A.look}</button>`,P.hidden=!1,Dt("pk").onclick=()=>Pt(S),G.set(Se(S.x),1.6,Ee(S.y)).project(t);let nt=(G.x+1)/2*innerWidth,xt=(1-G.y)/2*innerHeight;P.style.left=Math.max(6,Math.min(innerWidth-226,nt-110))+"px",P.style.top=(xt>220?Math.max(6,xt-P.offsetHeight-24):Math.min(innerHeight-P.offsetHeight-8,xt+50))+"px",Gt.position.set(Se(S.x),.09,Ee(S.y)),Gt.scale.setScalar(Ie[S.k].r[S.lv]*2),Gt.visible=!0,H&&(Dt("pu").onclick=()=>{he(["u",S.id]),X()},Dt("ps").onclick=()=>{he(["s",S.id]),X()})}let It=new fa,Ut=new An(new U(0,1,0),0),te=new pt,ie=(S,A=0)=>{te.set(S.clientX/innerWidth*2-1,1-S.clientY/innerHeight*2),It.setFromCamera(te,t),Ut.constant=-A;let P=It.ray.intersectPlane(Ut,new U);return P?[P.x/2+(Je-1)/2,P.z/2+(Ke-1)/2]:null};function xe(S){if(!h||m<0)return;let A=ie(S);if(q.forEach((nt,xt)=>nt.visible=!1),!A||A[0]<-.5||A[1]<-.5||A[0]>Je-.5||A[1]>Ke-.5){Gt.visible=R.visible=!1,x=null;return}let P=Math.round(A[0]),H=Math.round(A[1]);if(!xr(h,P,H)){let nt=9;for(let xt=-1;xt<2;xt++)for(let qt=-1;qt<2;qt++)if(xr(h,P+xt,H+qt)){let se=(P+xt-A[0])**2+(H+qt-A[1])**2;se<nt&&se<.95&&(nt=se,x=[P+xt,H+qt])}nt<9&&([P,H]=x)}let it=xr(h,P,H);x=it?[P,H]:null,R.material.color.set(it?"#5dff7a":"#ff4d4d"),R.position.set(Se(P),.1,Ee(H)),R.visible=!0,Gt.visible=it,it&&(Gt.position.set(Se(P),.09,Ee(H)),Gt.scale.setScalar(Ie[m].r[0]*2),q[m].position.set(Se(P),0,Ee(H)),q[m].visible=!0)}let Ht=Dt("c"),le=0,Pe=new Map,Me=null,Re=!1,We=0,Wt=()=>{let[S,A]=[...Pe.values()];return{x:(S.x+A.x)/2,y:(S.y+A.y)/2,d:Math.max(20,Math.hypot(S.x-A.x,S.y-A.y)),r:Math.atan2(A.y-S.y,A.x-S.x)}},Ve=(S,A)=>ie({clientX:S,clientY:A}),Ce=(S,A,P,H)=>{let it=Ve(S,A),nt=Ve(P,H);it&&nt&&(r.x+=Math.max(-4,Math.min(4,(it[0]-nt[0])*2)),r.z+=Math.max(-4,Math.min(4,(it[1]-nt[1])*2)))},$n=(S,A,P)=>{let H=Ve(A,P);r.d*=S,jt(r),lt(r),rt(r);let it=Ve(A,P);H&&it&&(r.x+=(H[0]-it[0])*2,r.z+=(H[1]-it[1])*2)},Xe=()=>{lt(r),rt(r),o=!0,a=null};Ht.addEventListener("pointerdown",S=>{if(!(p!=="play"||!h)){S.preventDefault();try{Ht.setPointerCapture(S.pointerId)}catch{}if(Pe.set(S.pointerId,{x:S.clientX,y:S.clientY}),c=0,X(),Pe.size>1){Re=!0,le=0,Me=Wt(),m>=0&&Kt();return}Re=!1,We=S.button,le=We===0?1:0,Me={x:S.clientX,y:S.clientY,go:!1},m>=0&&le&&xe(S)}}),Ht.addEventListener("pointermove",S=>{if(p!=="play")return;let A=Pe.get(S.pointerId);if(!A){m>=0&&S.pointerType==="mouse"&&xe(S);return}let P=A.x,H=A.y;if(A.x=S.clientX,A.y=S.clientY,Pe.size===2){let it=Wt(),nt=Me;if(Me=it,!nt||nt.r===void 0)return;$n(nt.d/it.d,it.x,it.y);let xt=it.r-nt.r;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let qt=Ve(it.x,it.y);if(r.a+=xt,qt){let ke=Se(qt[0]),ji=Ee(qt[1]),Ri=Math.cos(xt),fi=Math.sin(xt),La=r.x-ke,wr=r.z-ji;r.x=ke+La*Ri+wr*fi,r.z=ji-La*fi+wr*Ri}let se=it.y-nt.y;Math.abs(se)>.4&&(l=!0,r.e+=se*.0075),Xe();return}if(!Re){if(We===2||We===1){r.a-=(S.clientX-P)*.008,r.e+=(S.clientY-H)*.006,l=!0,Xe();return}if(m>=0){xe(S);return}!Me.go&&Math.hypot(S.clientX-Me.x,S.clientY-Me.y)>(S.pointerType==="mouse"?6:12)&&(Me.go=!0,le=0),Me.go&&(Ce(P,H,S.clientX,S.clientY),Xe())}});let Ki=S=>{Pe.delete(S.pointerId),Pe.size<2&&(Me=Pe.size?{go:!0}:null)};Ht.addEventListener("wheel",S=>{p==="play"&&(S.preventDefault(),X(),$n(Math.exp(Math.max(-60,Math.min(60,S.deltaY))*.0022),S.clientX,S.clientY),Xe())},{passive:!1}),Ht.addEventListener("contextmenu",S=>S.preventDefault());for(let S of["gesturestart","gesturechange"])addEventListener(S,A=>A.preventDefault());addEventListener("pointercancel",S=>{Ki(S),le=0}),addEventListener("pointerup",S=>{if(Ki(S),Re){Pe.size||(Re=!1),le=0;return}if(!le||S.target!==Ht){le=0;return}if(le=0,p!=="play"||!h)return;{let xt=m>=0&&ie(S,.5),qt=xt&&h.occ.get(Math.round(xt[0])+","+Math.round(xt[1]));if(qt){m=-1,Kt(),Vt(qt);return}}if(m>=0){if(xe(S),!x){ut(Ne().bad);return}let xt=h.pl.get(d);if(!xt||xt.m<Ie[m].c[0]){ut(Ne().poor),ct(140,.15,"square",100,.08);return}he(["b",m,...x]),v?xt.m<Ie[m].c[0]*2&&(m=-1):xt.m<Ie[m].c[0]&&(m=-1),Kt();return}let A=null,P=34**2,H=Hh?44**2:30**2;for(let xt of h.z){let[qt,se]=gr(h.P,xt.d);G.set(Se(qt),.8*Si[xt.k].z,Ee(se)).project(t);let ke=((G.x+1)/2*innerWidth-S.clientX)**2+((1-G.y)/2*innerHeight-S.clientY)**2;ke<H&&(!A||ke<P)&&(P=ke,A=xt)}let it=ie(S,.5),nt=it&&h.occ.get(Math.round(it[0])+","+Math.round(it[1]));if(nt&&(!A||P>18**2)){Vt(nt);return}A&&(he(["h",A.id]),ct(330,.08,"triangle",200,.06))}),Dt("cam").onclick=S=>{let A=S.target.closest("button");if(!A)return;let P=A.dataset.c;P==="f"?wt():P==="h"?vt?Zt(!1):J():de(H=>{P==="+"&&(H.d*=.72),P==="-"&&(H.d*=1.38),P==="r"&&(H.a+=Math.PI/4),P==="t"&&(l=!0,H.e=H.e>1.05?.8:H.e>.6?.38:1.27)}),A.blur()},addEventListener("keydown",S=>{if(S.target.tagName==="INPUT"||p!=="play")return;let A={q:it=>it.a+=.4,e:it=>it.a-=.4,"+":it=>it.d*=.8,"=":it=>it.d*=.8,"-":it=>it.d*=1.25,t:it=>{l=!0,it.e=it.e>1.05?.8:it.e>.6?.38:1.27}}[S.key.toLowerCase()];if(A)return de(A);if(S.key==="0")return J();let P=+S.key,H=xd();P>=1&&P<=H.length?(m=m===H[P-1]?-1:H[P-1],X(),Kt()):S.key==="Escape"?(m=-1,X(),Kt()):S.key===" "&&S.target.tagName!=="BUTTON"&&(S.preventDefault(),he(["n"]))}),Dt("nx").onclick=S=>{he(["n"]),S.currentTarget.blur()},Dt("spd").onclick=S=>{let A=S.target.closest("button");if(!A)return;let P=+A.dataset.v;A.blur(),v?(ui=P,Ct({t:"sp",v:P}),P!==T&&(M=P)):T=F=P,Z()},Dt("quit").onclick=()=>wi(),Dt("mute").onclick=S=>{ms=!ms,yn("siap-mute",ms?"1":"0"),S.currentTarget.textContent=ms?Ne().soff:Ne().son,S.currentTarget.blur()};function mn(S){let A=Ne();document.documentElement.lang=qn==="zh"?"zh-Hans":qn,Dt("start").innerHTML=`<nav aria-label="Language">${[["zh","\u4E2D\u6587"],["en","English"],["ms","Melayu"]].map(([it,nt])=>`<button data-l="${it}" aria-pressed="${it===qn}">${nt}</button>`).join("")}</nav><h1>Zombi, Boss!</h1><div class="ln"><p class="onl"></p><button type="button" id="wb">${A.sh}: ${yr(sn.c)}</button></div><p class="sub"><b>${A.sub}</b></p>${S?`<p role="alert"><b>${S}</b></p>`:""}<form id="f"><label for="nick">${A.nm}</label><input id="nick" maxlength="10" autocomplete="off" placeholder="${A.ph}"><span class="lb">${A.mp}</span><div class="trk maps">${A.map.map((it,nt)=>`<button type="button" data-n="${nt}" aria-pressed="${nt===Ei}">${it}<small></small></button>`).join("")}</div><span class="lb">${A.dl}</span><div class="trk lvl">${A.dn.map((it,nt)=>`<button type="button" data-d="${nt}" aria-pressed="${nt===Mr}">${it}<small>${A.dw.replace("#",mr[nt].win.toLocaleString("en-MY"))}</small><em hidden></em></button>`).join("")}</div><div class="row"><button class="go">${A.co}</button><button type="button" id="so">${A.solo}</button></div></form><p class="sm"><b>${A.how}</b></p><p class="sm">${A.info}</p>`,Dt("nick").value=pn,Dt("wb").onclick=()=>{P(),xs()},Dt("start").querySelector(".lvl").onclick=it=>{let nt=it.target.closest("button");nt&&(Mr=+nt.dataset.d,yn("zombi-level",Mr),nt.parentNode.querySelectorAll("button").forEach(xt=>xt.setAttribute("aria-pressed",xt===nt)))},hi.refresh(),Fn();let P=()=>{pn=Dt("nick").value.trim(),yn("qs-nick",pn)},H=()=>{P(),pn||(pn="Jiran"+Math.floor(10+Math.random()*90))};Dt("start").querySelector("nav").onclick=it=>{let nt=it.target.closest("button");nt&&(P(),qn=nt.dataset.l,yn("qs-lang",qn),ce(Ei),mn())},Dt("start").querySelector(".maps").onclick=it=>{let nt=it.target.closest("button");nt&&(P(),Ei=+nt.dataset.n,ce(Ei),mn())},Dt("f").onsubmit=it=>{it.preventDefault(),H(),Dt("nick").blur(),Sr()},Dt("so").onclick=()=>{H(),pe()}}let On=new hn;function we(S){let A=[0,0,0,0,0],P=0,H=0;On.copy(t.quaternion);for(let nt of h.z){if(P>=ot*2-2)break;let xt=nt.pd+(nt.d-nt.pd)*S,[qt,se,ke,ji]=gr(h.P,Math.max(0,xt)),Ri=Si[nt.k].z*(nt.k===4?.86:.98),fi=xt*(nt.k===1?9:7)/Si[nt.k].z+nt.id,La=nt.stun>0,wr=Se(qt-ji*nt.o*.5),Vh=Ee(se+ke*nt.o*.5),vd=Math.atan2(ke,ji),yd=Math.abs(Math.sin(fi))*.07*Ri,Md=La?Math.sin(E*30)*.12:Math.sin(fi)*.09;B.position.set(wr,yd,Vh),B.rotation.set(.1,vd,Md,"YXZ"),B.scale.setScalar(Ri),B.updateMatrix(),gt[nt.k].setMatrixAt(A[nt.k],B.matrix),gt[nt.k].setColorAt(A[nt.k]++,Q.set(nt.hit?"#ff7a7a":nt.slow?"#e0b27a":"#ffffff"));let Wh=B.matrix.clone();for(let Zn of[-1,1])B.position.set(Zn*.13,.56,0),B.rotation.set(Math.sin(fi)*.7*Zn,0,0),B.scale.setScalar(1),B.updateMatrix(),Ot.setMatrixAt(P,B.matrix.premultiply(Wh)),B.position.set(Zn*(nt.k===2?.44:nt.k===4?.4:.28),1.08,.04),B.rotation.set(-1.45+Math.sin(fi*.7+Zn)*.22,0,Zn*.12),B.scale.setScalar(nt.k===2?1.5:1),B.updateMatrix(),V.setMatrixAt(P++,B.matrix.premultiply(Wh));if(nt.hp<nt.mx||nt.k===4){let Zn=Math.max(0,nt.hp/nt.mx),Ql=nt.k===4?1.9:.9;for(let Da of[0,1])B.position.set(wr,Ri*2.05+.12,Vh),B.quaternion.copy(On),B.scale.set(Da?Ql*Zn:Ql+.08,Da?.1:.18,1),Da&&(G.set(-(Ql*(1-Zn))/2,0,.01).applyQuaternion(On),B.position.add(G)),B.updateMatrix(),ht.setMatrixAt(H,B.matrix),ht.setColorAt(H++,Q.set(Da?Zn>.5?"#5dea6a":Zn>.25?"#ffd23f":"#ff5050":"#14263a"))}}gt.forEach((nt,xt)=>{nt.count=A[xt],nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0}),Ot.count=V.count=P,Ot.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=!0,ht.count=H,ht.instanceMatrix.needsUpdate=ht.instanceColor.needsUpdate=!0;let it=[0,0,0,0,0,0,0,0,0];for(let nt of h.p){let xt=nt.k;if(it[xt]>=60)continue;let qt=Math.min(1,(nt.a+S)/nt.n),se=xt===2?3.2:xt===8?3.6:xt===5?0:.5,ke=xt===5?5:1.15;B.position.set(Se(nt.x+(nt.tx-nt.x)*qt),ke+(.6-ke)*qt+Math.sin(qt*Math.PI)*se,Ee(nt.y+(nt.ty-nt.y)*qt)),B.rotation.set(E*(xt===0?16:6),E*9,0),B.scale.setScalar(xt===2?.75+nt.l*.15:xt===8?1.5+nt.l*.25:xt===5?1.1:xt===1?.9:1.15),B.updateMatrix(),_t[xt].setMatrixAt(it[xt]++,B.matrix)}_t.forEach((nt,xt)=>{nt.count=it[xt],nt.instanceMatrix.needsUpdate=!0})}function qe(S){for(let A of h.t){let P=Bt.get(A.id);if(!P)continue;let H=E-(P.shot??-9),it=Math.min(1,(E-P.born)*5);if(P.scale.setScalar(.92*(it<1?.4+it*.75-Math.max(0,it-.8)*.75:1)),(A.k<3||A.k===6||A.k===8)&&A.tx!==void 0){let xt=Math.atan2(A.tx-A.x,A.ty-A.y)-P.turn.rotation.y;xt=Math.atan2(Math.sin(xt),Math.cos(xt)),P.turn.rotation.y+=xt*Math.min(1,S*12)}if(P.swing&&(P.swing.rotation.x=H<.25?-.9+H*9:-.9+Math.max(0,1.35-(H-.25)*4)),P.drum&&(P.drum.rotation.x=H<.3?.25-H*.8:Math.sin(E*2+A.id)*.05),P.arm&&(P.arm.rotation.x=H<.18?-H*9:-Math.max(0,1.6-(H-.18)*2.2),P.ammo.visible=H>.9),P.roti){P.roti.rotation.y+=S*(H<.6?22:5);let nt=H<.5?Math.sin(H/.5*Math.PI):0;P.roti.scale.setScalar((1+A.lv*.12)*(1+nt*(Ie[3].r[A.lv]*2/.62-1)*.9)),P.roti.position.y=1.86-nt*1.1}P.fan&&(P.fan.rotation.x=Math.sin(E*14)*.35,!zh&&Math.random()<S*5&&Jt(Se(A.x)+(Math.random()-.5)*.8,1,Ee(A.y)+.3,1,["#ffb04a","#ff6a1f","#c9ccd0"],.6,1.6,.7)),P.cloud&&(P.cloud.position.y=2.15+Math.sin(E*2+A.id)*.08-(H<.3?.18:0)),P.gun&&(P.gun.position.z=.05-(H<.4?(.4-H)*.9:0),P.ammo.visible=H>.8),P.horn&&(P.horn.scale.setScalar(1+(H<.5?Math.abs(Math.sin(H*24))*.4:0)),P.turn.rotation.y=Math.sin(E*.6+A.id)*.5)}}function Mn(S){requestAnimationFrame(Mn);let A=Math.min(.5,(S-w)/1e3||.016);w=S,E+=A,document.hidden||(N+=A,++I===80&&(N/80>.03&&u>.8&&(u=Math.max(.8,u*.8),Y(),u<1.1&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&n.shadow.map.dispose(),n.shadow.map=null)),N=I=0)),h&&p==="play"&&(h.st==="win"||h.st==="over"?(h.fin=(h.fin||0)+A)>1.1&&Ia():Ca(A),$()),h&&(we(Math.min(1,C)),qe(A));for(let P=0;P<mt;P++){let H=D[P];H&&H.a>0?(H.a-=A,H.vy-=12*A,H.x+=H.vx*A,H.y=Math.max(.06,H.y+H.vy*A),H.z+=H.vz*A,B.position.set(H.x,H.y,H.z),B.rotation.set(H.a*9,H.a*7,0),B.scale.setScalar(Math.max(.01,Math.min(1,H.a*3)*H.s))):B.scale.setScalar(0),B.updateMatrix(),yt.setMatrixAt(P,B.matrix)}if(yt.instanceMatrix.needsUpdate=!0,c&&!zh){let P=A*.55;r.a+=P,a?a.a+=P:rt(r)}if(a){let P=1-Math.exp(-A*9),H=0;for(let it of["x","z","d","a","e"]){let nt=(a[it]-r[it])*P;r[it]+=nt,H+=Math.abs(nt)}rt(r),H<.002&&(a=null)}if(f.sign.scale.set(5.6,1.4,1).multiplyScalar(Math.max(.34,Math.min(1,r.d/s.d))),f.tick(E),Tt(A),Et*=Math.exp(-A*7),Et>.01&&!zh){let P=t.position.clone();t.position.x+=(Math.random()-.5)*Et*.5,t.position.y+=(Math.random()-.5)*Et*.5,Zi.render(i,t),t.position.copy(P)}else Zi.render(i,t)}ce(Ei),mn(),Yn(),Y(),br(),requestAnimationFrame(Mn)}})();
