(()=>{var _u=0,Ac=1,vu=2;var Ji=1,yu=2,Ks=3,Ii=0,ln=1,gn=2,Ki=0,js=1,Qs=2,Rc=3,Cc=4,Mu=5;var ji=100,Su=101,bu=102,Eu=103,wu=104,Tu=200,Au=201,Ru=202,Cu=203,Ic=204,Pc=205,Iu=206,Pu=207,Lu=208,Du=209,Nu=210,Uu=211,Fu=212,Ou=213,Bu=214,io=0,so=1,ro=2,Rs=3,ao=4,oo=5,lo=6,co=7,zo=0,ku=1,zu=2,Qn=0,Lc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7;var kc=300,di=301,Pi=302,ta=303,ea=304,qi=1e3,Yn=1001,ho=1002,ze=1003,Ho=1004;var zc=1005;var mn=1006,Hu=1007;var Qi=1008;var yn=1009,Hc=1010,Gc=1011,tr=1012,Go=1013,kn=1014,xn=1015,zn=1016,Vo=1017,Wo=1018,ts=1020,Vc=35902,Wc=35899,Xc=1021,qc=1022,Hn=1023,Jn=1026,ti=1027,Xo=1028,qo=1029,Li=1030,Yo=1031;var Zo=1033,na=33776,ia=33777,sa=33778,ra=33779,$o=35840,Jo=35841,Ko=35842,jo=35843,Qo=36196,tl=37492,el=37496,nl=37488,il=37489,aa=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,oa=36285,El=36286;var wr=2300,uo=2301,to=2302,mc=2303,gc=2400,xc=2401,_c=2402;var Gu=3200;var wl=0,Vu=1,pi="",Qe="srgb",Tr="srgb-linear",Ar="linear",Re="srgb";var eo=7680;var Wu=519,Xu=512,qu=513,Yu=514,Yc=515,Zu=516,$u=517,Zc=518,$c=519,Jc=35044;var Kc="300 es",Dn=2e3,Cs=2001;function cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hd.Float16Array=Float16Array);function ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=Is("canvas");return i.style.display="block",i}var Lh={},Ps=null;function Rr(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function Ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ku(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Ku(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in Lh||(Lh[t]=!0,oe(...i))}function ju(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qu={[io]:io,[ro]:lo,[ao]:ao,[Rs]:oo,[so]:so,[lo]:ro,[co]:co,[oo]:Rs},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,fo=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function Gl(i,t,e){return(1-e)*i+e*t}function Tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Al(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ih=class ih{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var gt=ih,an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var F=sh,Vl=new F,Dh=new an,rh=class rh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],T=s[4],b=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*v+o*_+l*R,r[3]=a*g+o*T+l*E,r[6]=a*m+o*b+l*x,r[1]=c*v+u*_+h*R,r[4]=c*g+u*T+h*E,r[7]=c*m+u*b+h*x,r[2]=f*v+d*_+p*R,r[5]=f*g+d*T+p*E,r[8]=f*m+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var he=rh,Wl=new he,Nh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Nh,fromXYZ:Uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Me=dd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Is("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var md=0,ql=new F,on=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=mn,a=Qi,o=Hn,l=yn,c=i.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Di(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=kc;on.DEFAULT_ANISOTROPY=1;var ah=class ah{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(d+1)/2,R=(m+1)/2,E=(u+f)/4,x=(h+v)/4,w=(p+g)/4;return T>b&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;var De=ah,mo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ko=class ko{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ko().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),xi.crossVectors(n,bn),xi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),xi.crossVectors(n,bn)),xi.normalize(),ba.crossVectors(bn,xi),s[0]=xi.x,s[4]=ba.x,s[8]=bn.x,s[1]=xi.y,s[5]=ba.y,s[9]=bn.y,s[2]=xi.z,s[6]=ba.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],T=n[7],b=n[11],R=n[15],E=s[0],x=s[4],w=s[8],N=s[12],P=s[1],k=s[5],W=s[9],O=s[13],V=s[2],B=s[6],tt=s[10],Z=s[14],st=s[3],J=s[7],ot=s[11],wt=s[15];return r[0]=a*E+o*P+l*V+c*st,r[4]=a*x+o*k+l*B+c*J,r[8]=a*w+o*W+l*tt+c*ot,r[12]=a*N+o*O+l*Z+c*wt,r[1]=u*E+h*P+f*V+d*st,r[5]=u*x+h*k+f*B+d*J,r[9]=u*w+h*W+f*tt+d*ot,r[13]=u*N+h*O+f*Z+d*wt,r[2]=p*E+v*P+g*V+m*st,r[6]=p*x+v*k+g*B+m*J,r[10]=p*w+v*W+g*tt+m*ot,r[14]=p*N+v*O+g*Z+m*wt,r[3]=_*E+T*P+b*V+R*st,r[7]=_*x+T*k+b*B+R*J,r[11]=_*w+T*W+b*tt+R*ot,r[15]=_*N+T*O+b*Z+R*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*f,T=o*d-c*h,b=o*f-l*h,R=a*d-c*u,E=a*f-l*u,x=a*h-o*u;return e*(v*_-g*T+m*b)-n*(p*_-g*R+m*E)+s*(p*T-v*R+m*x)-r*(p*b-v*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,T=e*l-s*a,b=e*c-r*a,R=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=u*v-h*p,N=u*g-f*p,P=u*m-d*p,k=h*g-f*v,W=h*m-d*v,O=f*m-d*g,V=_*O-T*W+b*k+R*P-E*N+x*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/V;return t[0]=(o*O-l*W+c*k)*B,t[1]=(s*W-n*O-r*k)*B,t[2]=(v*x-g*E+m*R)*B,t[3]=(f*E-h*x-d*R)*B,t[4]=(l*P-a*O-c*N)*B,t[5]=(e*O-s*P+r*N)*B,t[6]=(g*b-p*x-m*T)*B,t[7]=(u*x-f*b+d*T)*B,t[8]=(a*W-o*P+c*w)*B,t[9]=(n*P-e*W-r*w)*B,t[10]=(p*E-v*b+m*_)*B,t[11]=(h*b-u*E-d*_)*B,t[12]=(o*N-a*k-l*w)*B,t[13]=(e*k-n*N+s*w)*B,t[14]=(v*T-p*R-g*_)*B,t[15]=(u*R-h*T+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,v=a*u,g=a*h,m=o*h,_=l*c,T=l*u,b=l*h,R=n.x,E=n.y,x=n.z;return s[0]=(1-(v+m))*R,s[1]=(d+b)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+T)*x,s[9]=(g-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,u=1/o,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Dn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Cs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Dn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Cs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ko.prototype.isMatrix4=!0;var we=ko,cs=new F,Nn=new we,gd=new F(0,0,0),xd=new F(1,1,1),xi=new F,ba=new F,bn=new F,Fh=new we,Oh=new an,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,Bh=new F,hs=new an,ri=new we,Ea=new F,dr=new F,vd=new F,yd=new an,kh=new F(1,0,0),zh=new F(0,1,0),Hh=new F(0,0,1),Gh={type:"added"},Md={type:"removed"},us={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,$l=!0,We=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new an,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new he}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(dr,Ea,this.up):ri.lookAt(Ea,dr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ri),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),us.child=t,this.dispatchEvent(us),us.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=t}};We.DEFAULT_UP=new F(0,1,0);var Ve=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=fd(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Me.workingToColorSpace(nn.copy(this),t),Math.round(_e(nn.r*255,0,255))*65536+Math.round(_e(nn.g*255,0,255))*256+Math.round(_e(nn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Qe){Me.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Hi),Un.s===0&&(Un.h=Hi.h),Hi.s===0&&(Hi.h=Un.h);let n=Gl(Un.h,Hi.h,e),s=Gl(Un.s,Hi.s,e),r=Gl(Un.l,Hi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ue;ue.NAMES=nf;var Us=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new F,ai=new F,Kl=new F,oi=new F,fs=new F,ds=new F,Vh=new F,jl=new F,Ql=new F,tc=new F,ec=new De,nc=new De,ic=new De,Fs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ai.subVectors(n,e),Kl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ai),l=Fn.dot(Kl),c=ai.dot(ai),u=ai.dot(Kl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ai.subVectors(t,e),Fn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ds.subVectors(r,n),jl.subVectors(t,n);let l=fs.dot(jl),c=ds.dot(jl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let u=fs.dot(Ql),h=ds.dot(Ql);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(fs,a);tc.subVectors(t,r);let d=fs.dot(tc),p=ds.dot(tc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ds,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Vh.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Vh,o);let m=1/(g+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(fs,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pr),Ta.subVectors(this.max,pr),ps.subVectors(t.a,pr),ms.subVectors(t.b,pr),gs.subVectors(t.c,pr),!sc(bd,ps,ms,gs,Ta)))return!1;_i.subVectors(ms,ps),vi.subVectors(gs,ms),Gi.subVectors(ps,gs);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Gi.z,Gi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Gi.z,0,-Gi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Gi.y,Gi.x,0];return sc(e,ps,ms,gs,Ta)?(Aa.crossVectors(_i,vi),e=[Aa.x,Aa.y,Aa.z],sc(e,ps,ms,gs,Ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,wa=new jn,ps=new F,ms=new F,gs=new F,_i=new F,vi=new F,Gi=new F,pr=new F,Ta=new F,Aa=new F,Vi=new F,bd=[1,0,0,0,1,0,0,0,1];function sc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ge=new F,Ra=new gt,Ed=0,rn=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Al(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var Os=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bs=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=new jn,mr=new F,rc=new F,Mi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(rc)),this.expandByPoint(mr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,Ln=new we,ac=new We,xs=new F,En=new jn,gr=new jn,Xn=new F,Ca=new F,Ia=new F,He=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?Bs:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,En.min),Ia.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(En.min,gr.min),Ia.addVectors(En.max,gr.max),En.expandByPoint(Ca),En.expandByPoint(Ia)):(En.expandByPoint(gr.min),En.expandByPoint(gr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xn.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Xn.add(xs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let u=new F,h=new F,f=new F,d=new gt,p=new gt,v=new gt,g=new F,m=new F;function _(N,P,k){c[N]=c[P]=c[k]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,k),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,k),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let W=1/(p.x*v.y-v.x*p.y);isFinite(W)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(W),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(W),o[N].add(g),o[P].add(g),o[k].add(g),l[N].add(m),l[P].add(m),l[k].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,P=T.length;N<P;++N){let k=T[N],W=k.start,O=k.count;for(let V=W,B=Math.min(t.count,W+O);V<B;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new F,R=new F,E=new F,x=new F;function w(N){E.fromBufferAttribute(s,N),x.copy(E);let P=o[N];b.copy(P),b.sub(E.multiplyScalar(E.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),R.crossVectors(x,P);let W=R.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,W)}for(let N=0,P=n.count;N<P;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new rn(f,u,h)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new F,ks=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Al(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.data.array)}},oc=new F,Ad=new F,Rd=new he,wn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cd=0,ui=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=js,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Pc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yi=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,xr=new F,vs=new F,ys=new F,Ms=new gt,_r=new gt,sf=new we,Pa=new F,vr=new F,La=new F,Xh=new gt,lc=new gt,qh=new gt,zs=class extends We{constructor(t=new Yi){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ir(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new ks(n,3,0,!1)),_s.setAttribute("uv",new ks(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Da(Pa.set(-.5,-.5,0),ys,a,vs,s,r),Da(vr.set(.5,-.5,0),ys,a,vs,s,r),Da(La.set(.5,.5,0),ys,a,vs,s,r),Xh.set(0,0),lc.set(1,0),qh.set(1,1);let o=t.ray.intersectTriangle(Pa,vr,La,!1,xr);if(o===null&&(Da(vr.set(-.5,.5,0),ys,a,vs,s,r),lc.set(0,1),o=t.ray.intersectTriangle(Pa,La,vr,!1,xr),o===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:Fs.getInterpolation(xr,Pa,vr,La,Xh,lc,qh,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Da(i,t,e,n,s,r){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Ms.x-s*Ms.y,_r.y=s*Ms.x+r*Ms.y):_r.copy(Ms),i.copy(t),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(sf)}var ci=new F,cc=new F,Na=new F,Ua=new F,Pr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cc).addScaledVector(Na,f),d}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,T=n.z-a.z,b=Math.abs(l),R=Math.abs(c),E=Math.abs(u),x,w,N,P,k,W,O,V,B,tt,Z,st;if(b>=R&&b>=E?(N=l,W=h,B=p,st=m,l>=0?(x=c,w=u,P=f,k=d,O=v,V=g,tt=_,Z=T):(x=u,w=c,P=d,k=f,O=g,V=v,tt=T,Z=_)):R>=E?(N=c,W=f,B=v,st=_,c>=0?(x=u,w=l,P=d,k=h,O=g,V=p,tt=T,Z=m):(x=l,w=u,P=h,k=d,O=p,V=g,tt=m,Z=T)):(N=u,W=d,B=g,st=T,u>=0?(x=l,w=c,P=h,k=f,O=p,V=v,tt=m,Z=_):(x=c,w=l,P=f,k=h,O=v,V=p,tt=_,Z=m)),N===0)return null;let J=x/N,ot=w/N,wt=1/N,Ft=P-J*W,Qt=k-ot*W,Q=O-J*B,Rt=V-ot*B,Bt=tt-J*st,$t=Z-ot*st,Mt=Bt*Rt-$t*Q,Gt=Ft*$t-Qt*Bt,Ce=Q*Qt-Rt*Ft;if(s){if(Mt<0||Gt<0||Ce<0)return null}else if((Mt<0||Gt<0||Ce<0)&&(Mt>0||Gt>0||Ce>0))return null;let Jt=Mt+Gt+Ce;if(Jt===0)return null;let le=wt*(Mt*W+Gt*B+Ce*st);return(Jt>0?le<0:le>0)?null:this.at(le/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yh=new we,Wi=new Pr,Fa=new Mi,Zh=new F,Oa=new F,Ba=new F,ka=new F,$h=new F,Jh=new F,Kh=new F,za=new gt,Ha=new gt,Ga=new gt,hc=new De,Va=new De,jh=new F,Wa=new F,Oe=class extends We{constructor(t=new He,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Va.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(hc.fromBufferAttribute(a[c],e),o?Va.addScaledVector(hc,h):Va.addScaledVector(hc.sub(n),h))}n.add(Va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Fa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Fa,Zh)===null||Wi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),T=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,R=T;b<R;b+=3){let E=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=Xa(this,m,t,n,c,u,h,E,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=Xa(this,a,t,n,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,R=T;b<R;b+=3){let E=b,x=b+1,w=b+2;s=Xa(this,m,t,n,c,u,h,E,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,T=g+1,b=g+2;s=Xa(this,a,t,n,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Id(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Oa),i.getVertexAttribute("position",l,Ba),i.getVertexAttribute("position",c,ka);let u=Id(i,t,e,n,Oa,Ba,ka,jh);if(u){let h=new F;Fs.getBarycoord(jh,Oa,Ba,ka,h),s&&(i.getVertexAttribute("uv",o,za),i.getVertexAttribute("uv",l,Ha),i.getVertexAttribute("uv",c,Ga),u.uv=new gt().addScaledVector(za,h.x).addScaledVector(Ha,h.y).addScaledVector(Ga,h.z)),r&&(i.getVertexAttribute("uv1",o,za),i.getVertexAttribute("uv1",l,Ha),i.getVertexAttribute("uv1",c,Ga),u.uv1=new gt().addScaledVector(za,h.x).addScaledVector(Ha,h.y).addScaledVector(Ga,h.z)),a&&(i.getVertexAttribute("normal",o,$h),i.getVertexAttribute("normal",l,Jh),i.getVertexAttribute("normal",c,Kh),u.normal=new F().addScaledVector($h,h.x).addScaledVector(Jh,h.y).addScaledVector(Kh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Fs.getNormal(Oa,Ba,ka,f.normal),u.face=f,u.barycoord=h}return u}var Lr=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ze,u=ze,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new we,Qh=new we,qa=[],tu=new jn,Pd=new we,yr=new Oe,Mr=new Mi,je=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),tu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Mr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Qh.multiplyMatrices(n,Ss),yr.matrixWorld=Qh,yr.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=r,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Xo,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new Mi,Ld=new gt(.5,.5),Ya=new F,Si=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-u,m-p,R-_).normalize(),s[1].setComponents(c+a,d+u,m+p,R+_).normalize(),s[2].setComponents(c+o,d+h,m+v,R+T).normalize(),s[3].setComponents(c-o,d-h,m-v,R-T).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,d-f,m-g,R-b).normalize();else if(s[4].setComponents(c-l,d-f,m-g,R-b).normalize(),e===Dn)s[5].setComponents(c+l,d+f,m+g,R+b).normalize();else if(e===Cs)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Ld.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new we,xo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Si),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends on{constructor(t=[],e=di,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gs=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends on{constructor(t,e,n=kn,s,r,a,o=ze,l=ze,c,u=Jn,h=1){if(u!==Jn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends fi{constructor(t,e=kn,n=di,s,r,a=ze,o=ze,l,c=Jn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2));function p(v,g,m,_,T,b,R,E,x,w,N){let P=b/x,k=R/w,W=b/2,O=R/2,V=E/2,B=x+1,tt=w+1,Z=0,st=0,J=new F;for(let ot=0;ot<tt;ot++){let wt=ot*k-O;for(let Ft=0;Ft<B;Ft++){let Qt=Ft*P-W;J[v]=Qt*_,J[g]=wt*T,J[m]=V,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=E>0?1:-1,u.push(J.x,J.y,J.z),h.push(Ft/x),h.push(1-ot/w),Z+=1}}for(let ot=0;ot<w;ot++)for(let wt=0;wt<x;wt++){let Ft=f+wt+B*ot,Qt=f+wt+B*(ot+1),Q=f+(wt+1)+B*(ot+1),Rt=f+(wt+1)+B*ot;l.push(Ft,Qt,Rt),l.push(Qt,Q,Rt),st+=6}o.addGroup(d,st,N),d+=st,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bi=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,u=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function _(){let b=new F,R=new F,E=0,x=(e-t)/n;for(let w=0;w<=r;w++){let N=[],P=w/r,k=P*(e-t)+t;for(let W=0;W<=s;W++){let O=W/s,V=O*l+o,B=Math.sin(V),tt=Math.cos(V);R.x=k*B,R.y=-P*n+g,R.z=k*tt,h.push(R.x,R.y,R.z),b.set(B,x,tt).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-P),N.push(p++)}v.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let P=v[N][w],k=v[N+1][w],W=v[N+1][w+1],O=v[N][w+1];(t>0||N!==0)&&(u.push(P,k,O),E+=3),(e>0||N!==r-1)&&(u.push(k,W,O),E+=3)}c.addGroup(m,E,0),m+=E}function T(b){let R=p,E=new gt,x=new F,w=0,N=b===!0?t:e,P=b===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let k=p;for(let W=0;W<=s;W++){let V=W/s*l+o,B=Math.cos(V),tt=Math.sin(V);x.x=N*tt,x.y=g*P,x.z=N*B,h.push(x.x,x.y,x.z),f.push(0,P,0),E.x=B*.5+.5,E.y=tt*.5*P+.5,d.push(E.x,E.y),p++}for(let W=0;W<s;W++){let O=R+W,V=k+W;b===!0?u.push(V,V+1,O):u.push(V+1,V,O),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class i extends Zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new F,b=new F,R=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],T),d(e[E+1],b),d(e[E+2],R),l(T,b,R,_)}function l(_,T,b,R){let E=R+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let N=_.clone().lerp(b,w/E),P=T.clone().lerp(b,w/E),k=E-w;for(let W=0;W<=k;W++)W===0&&w===E?x[w][W]=N:x[w][W]=N.clone().lerp(P,W/k)}for(let w=0;w<E;w++)for(let N=0;N<2*(E-w)-1;N++){let P=Math.floor(N/2);N%2===0?(f(x[w][P+1]),f(x[w+1][P]),f(x[w][P])):(f(x[w][P+1]),f(x[w+1][P+1]),f(x[w+1][P]))}}function c(_){let T=new F;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let _=new F;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=g(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;a.push(b,1-R)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],R=a[_+4],E=Math.max(T,b,R),x=Math.min(T,b,R);E>.9&&x<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let b=_*3;T.x=t[b+0],T.y=t[b+1],T.z=t[b+2]}function p(){let _=new F,T=new F,b=new F,R=new F,E=new gt,x=new gt,w=new gt;for(let N=0,P=0;N<r.length;N+=9,P+=6){_.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),E.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),w.set(a[P+4],a[P+5]),R.copy(_).add(T).add(b).divideScalar(3);let k=g(R);v(E,P+0,_,k),v(x,P+2,T,k),v(w,P+4,b,k)}}function v(_,T,b,R){R<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new we;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(_e(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vo=class extends Ws{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nu=new F,iu=new F,uc=new jc,fc=new jc,dc=new jc,Fr=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(iu.subVectors(s[0],s[1]).add(s[0]),c=iu);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),uc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,g),fc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,g),dc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),fc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),dc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function su(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Dd(i,t){let e=1-i;return e*e*t}function Nd(i,t){return 2*(1-i)*i*t}function Ud(i,t){return i*i*t}function br(i,t,e,n){return Dd(i,t)+Nd(i,e)+Ud(i,n)}function Fd(i,t){let e=1-i;return e*e*e*t}function Od(i,t){let e=1-i;return 3*e*e*i*t}function Bd(i,t){return 3*(1-i)*i*i*t}function kd(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Fd(i,t)+Od(i,e)+Bd(i,n)+kd(i,s)}var Or=class extends Cn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Cn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y),Er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Cn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Cn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Cn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Cn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(br(t,s.x,r.x,a.x),br(t,s.y,r.y,a.y),br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(su(o,l.x,c.x,u.x,h.x),su(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:Fr,CubicBezierCurve:Or,CubicBezierCurve3:yo,EllipseCurve:Ws,LineCurve:Br,LineCurve3:Mo,QuadraticBezierCurve:kr,QuadraticBezierCurve3:So,SplineCurve:zr}),bo=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends bo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new kr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Or(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ws(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ei=class extends Hr{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}};function zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Gr(r,a,e,o,l,c,0),a}function rf(i,t,e,n,s){let r;if(s===n0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ru(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ru(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(Wr(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||ke(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Jd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):Hd(i)){t.push(l.i,i.i,c.i),Wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vd($i(i),t),Gr(i,t,e,n,s,r,2)):a===2&&Wd(i,t,e,n,s,r):Gr($i(i),t,e,n,s,r,1);break}}}function Hd(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Sr(s,o,r,l,a,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=yc(d,p,t,e,n),_=yc(v,g,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=_;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Sr(o,u,l,h,c,f,T.x,T.y)&&ke(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Sr(o,u,l,h,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Sr(o,u,l,h,c,f,T.x,T.y)&&ke(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Sr(o,u,l,h,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xs(n,s)&&of(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function Wd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qd(a,o)){let l=lf(a,o);a=$i(a,a.next),l=$i(l,l.next),Gr(a,t,e,n,s,r,0),Gr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jd(c))}s.sort(qd);for(let r=0;r<s.length;r++)e=Yd(s[r],e);return e}function qd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Yd(i,t){let e=Zd(i,t);if(!e)return t;let n=lf(e,i);return $i(n,n.next),$i(e,e.next)}function Zd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&af(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&$d(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function $d(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Jd(i,t,e,n){let s=i;do s.z===0&&(s.z=yc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function af(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&af(i,t,e,n,s,r,a,o)}function Qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!t0(i,t)&&(Vr(i,t)&&Vr(t,i)&&e0(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Xs(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=$a(ke(i,t,e)),r=$a(ke(i,t,n)),a=$a(ke(e,n,i)),o=$a(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&Za(i,e,t)||r===0&&Za(i,n,t)||a===0&&Za(e,i,n)||o===0&&Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $a(i){return i>0?1:i<0?-1:0}function t0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function e0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lf(i,t){let e=Mc(i.i,i.x,i.y),n=Mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ru(i,t,e,n){let s=Mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sc=class{static triangulate(t,e,n=2){return zd(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];au(t),ou(n,t);let a=t.length;e.forEach(au);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ou(n,e[l]);let o=Sc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ou(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class i extends He{constructor(t=new Ei([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:i0,T,b=!1,R,E,x,w;if(m){T=m.getSpacedPoints(u),b=!0,f=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(u,lt),E=new F,x=new F,w=new F}f||(g=0,d=0,p=0,v=0);let N=o.extractPoints(c),P=N.shape,k=N.holes;!$n.isClockWise(P)&&(P=P.reverse());for(let lt=0,bt=k.length;lt<bt;lt++){let xt=k[lt];$n.isClockWise(xt)&&(k[lt]=xt.reverse())}function O(lt){let xt=10000000000000001e-36,Dt=lt[0];for(let z=1;z<=lt.length;z++){let ct=z%lt.length,nt=lt[ct],dt=nt.x-Dt.x,mt=nt.y-Dt.y,yt=dt*dt+mt*mt,D=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Dt.x),Math.abs(Dt.y)),Kt=xt*D*D;if(yt<=Kt){lt.splice(ct,1),z--;continue}Dt=nt}}O(P),k.forEach(O);let V=k.length,B=P;for(let lt=0;lt<V;lt++){let bt=k[lt];P=P.concat(bt)}function tt(lt,bt,xt){return bt||se("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(bt,xt)}let Z=P.length;function st(lt,bt,xt){let Dt,z,ct,nt=lt.x-bt.x,dt=lt.y-bt.y,mt=xt.x-lt.x,yt=xt.y-lt.y,D=nt*nt+dt*dt,Kt=nt*yt-dt*mt;if(Math.abs(Kt)>Number.EPSILON){let jt=Math.sqrt(D),ne=Math.sqrt(mt*mt+yt*yt),pt=bt.x-dt/jt,pe=bt.y+nt/jt,Xt=xt.x-yt/ne,ee=xt.y+mt/ne,A=((Xt-pt)*yt-(ee-pe)*mt)/(nt*yt-dt*mt);Dt=pt+nt*A-lt.x,z=pe+dt*A-lt.y;let y=Dt*Dt+z*z;if(y<=2)return new gt(Dt,z);ct=Math.sqrt(y/2)}else{let jt=!1;nt>Number.EPSILON?mt>Number.EPSILON&&(jt=!0):nt<-Number.EPSILON?mt<-Number.EPSILON&&(jt=!0):Math.sign(dt)===Math.sign(yt)&&(jt=!0),jt?(Dt=-dt,z=nt,ct=Math.sqrt(D)):(Dt=nt,z=dt,ct=Math.sqrt(D/2))}return new gt(Dt/ct,z/ct)}let J=[];for(let lt=0,bt=B.length,xt=bt-1,Dt=lt+1;lt<bt;lt++,xt++,Dt++)xt===bt&&(xt=0),Dt===bt&&(Dt=0),J[lt]=st(B[lt],B[xt],B[Dt]);let ot=[],wt,Ft=J.concat();for(let lt=0,bt=V;lt<bt;lt++){let xt=k[lt];wt=[];for(let Dt=0,z=xt.length,ct=z-1,nt=Dt+1;Dt<z;Dt++,ct++,nt++)ct===z&&(ct=0),nt===z&&(nt=0),wt[Dt]=st(xt[Dt],xt[ct],xt[nt]);ot.push(wt),Ft=Ft.concat(wt)}let Qt;if(g===0)Qt=$n.triangulateShape(B,k);else{let lt=[],bt=[];for(let xt=0;xt<g;xt++){let Dt=xt/g,z=d*Math.cos(Dt*Math.PI/2),ct=p*Math.sin(Dt*Math.PI/2)+v;for(let nt=0,dt=B.length;nt<dt;nt++){let mt=tt(B[nt],J[nt],ct);Gt(mt.x,mt.y,-z),Dt===0&&lt.push(mt)}for(let nt=0,dt=V;nt<dt;nt++){let mt=k[nt];wt=ot[nt];let yt=[];for(let D=0,Kt=mt.length;D<Kt;D++){let jt=tt(mt[D],wt[D],ct);Gt(jt.x,jt.y,-z),Dt===0&&yt.push(jt)}Dt===0&&bt.push(yt)}}Qt=$n.triangulateShape(lt,bt)}let Q=Qt.length,Rt=p+v;for(let lt=0;lt<Z;lt++){let bt=f?tt(P[lt],Ft[lt],Rt):P[lt];b?(x.copy(R.normals[0]).multiplyScalar(bt.x),E.copy(R.binormals[0]).multiplyScalar(bt.y),w.copy(T[0]).add(x).add(E),Gt(w.x,w.y,w.z)):Gt(bt.x,bt.y,0)}for(let lt=1;lt<=u;lt++)for(let bt=0;bt<Z;bt++){let xt=f?tt(P[bt],Ft[bt],Rt):P[bt];b?(x.copy(R.normals[lt]).multiplyScalar(xt.x),E.copy(R.binormals[lt]).multiplyScalar(xt.y),w.copy(T[lt]).add(x).add(E),Gt(w.x,w.y,w.z)):Gt(xt.x,xt.y,h/u*lt)}for(let lt=g-1;lt>=0;lt--){let bt=lt/g,xt=d*Math.cos(bt*Math.PI/2),Dt=p*Math.sin(bt*Math.PI/2)+v;for(let z=0,ct=B.length;z<ct;z++){let nt=tt(B[z],J[z],Dt);Gt(nt.x,nt.y,h+xt)}for(let z=0,ct=k.length;z<ct;z++){let nt=k[z];wt=ot[z];for(let dt=0,mt=nt.length;dt<mt;dt++){let yt=tt(nt[dt],wt[dt],Dt);b?Gt(yt.x,yt.y+T[u-1].y,T[u-1].x+xt):Gt(yt.x,yt.y,h+xt)}}}Bt(),$t();function Bt(){let lt=s.length/3;if(f){let bt=0,xt=Z*bt;for(let Dt=0;Dt<Q;Dt++){let z=Qt[Dt];Ce(z[2]+xt,z[1]+xt,z[0]+xt)}bt=u+g*2,xt=Z*bt;for(let Dt=0;Dt<Q;Dt++){let z=Qt[Dt];Ce(z[0]+xt,z[1]+xt,z[2]+xt)}}else{for(let bt=0;bt<Q;bt++){let xt=Qt[bt];Ce(xt[2],xt[1],xt[0])}for(let bt=0;bt<Q;bt++){let xt=Qt[bt];Ce(xt[0]+Z*u,xt[1]+Z*u,xt[2]+Z*u)}}n.addGroup(lt,s.length/3-lt,0)}function $t(){let lt=s.length/3,bt=0;Mt(B,bt),bt+=B.length;for(let xt=0,Dt=k.length;xt<Dt;xt++){let z=k[xt];Mt(z,bt),bt+=z.length}n.addGroup(lt,s.length/3-lt,1)}function Mt(lt,bt){let xt=lt.length;for(;--xt>=0;){let Dt=xt,z=xt-1;z<0&&(z=lt.length-1);for(let ct=0,nt=u+g*2;ct<nt;ct++){let dt=Z*ct,mt=Z*(ct+1),yt=bt+Dt+dt,D=bt+z+dt,Kt=bt+z+mt,jt=bt+Dt+mt;Jt(yt,D,Kt,jt)}}}function Gt(lt,bt,xt){l.push(lt),l.push(bt),l.push(xt)}function Ce(lt,bt,xt){le(lt),le(bt),le(xt);let Dt=s.length/3,z=_.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);ae(z[0]),ae(z[1]),ae(z[2])}function Jt(lt,bt,xt,Dt){le(lt),le(bt),le(Dt),le(bt),le(xt),le(Dt);let z=s.length/3,ct=_.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);ae(ct[0]),ae(ct[1]),ae(ct[3]),ae(ct[1]),ae(ct[2]),ae(ct[3])}function le(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function ae(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return s0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vc[s.type]().fromJSON(s)),new i(n,t.options)}},i0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-h),new gt(f,1-p),new gt(v,1-m)]:[new gt(o,1-l),new gt(u,1-h),new gt(d,1-p),new gt(g,1-m)]}};function s0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qs=class i extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var In=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let T=0;T<c;T++){let b=T*h-r;p.push(b,-_,0),v.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,b=_+c*(m+1),R=_+1+c*(m+1),E=_+1+c*m;d.push(T,b,E),d.push(b,R,E)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qr=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new F,p=new gt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,T=_,b=_+n+1,R=_+n+2,E=_+1;o.push(T,b,E),o.push(b,R,E)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Yr=class i extends He{constructor(t=new Ei([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(a,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];$n.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=$n.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],T=_[0]+h,b=_[1]+h,R=_[2]+h;n.push(T,b,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return r0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function r0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var wi=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new F,f=new F,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],T=m/n,b=a+T*o,R=t*Math.cos(b),E=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let N=w/e,P=s+N*r;h.x=-E*Math.cos(P),h.y=R,h.z=E*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(N+x,1-T),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let T=u[m][_+1],b=u[m][_],R=u[m+1][_],E=u[m+1][_+1];(m!==0||a>0)&&d.push(T,b,E),(m!==n-1||l<Math.PI)&&d.push(b,R,E)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ti=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new F,d=new F,p=new F;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,b=(s+1)*v+g;l.push(m,_,b),l.push(_,T,b)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var cf={clone:es,merge:cn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=a0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vn=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},To=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ao=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*g+(1.5+d)*v+.5*p,b=d*g-d*v;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+_*a[c+R]+T*a[l+R]+b*a[h+R];return r}},Ro=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Co=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*f+p*2,_=h[m],T=h[m+1],b=t*f+p*2,R=u[b],E=u[b+1],x=h0(n,e,_,R,s);r[p]=hf(x,v,T,E,g)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function c0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function h0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=c0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ja(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case uo:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ja(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ja(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ud(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=uo;var Ri=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=wr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="color";var Lo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="number";var Do=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=wr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="vector";var no={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(uu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!uu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function uu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Uo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Uo,Ys=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=new WeakMap,Fo=class extends Ys{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=no.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Es.get(a);h===void 0&&(h=[],Es.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Is("img");function l(){u(),e&&e(this);let h=Es.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Es.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),no.remove(`image:${t}`);let f=Es.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var $r=class extends Ys{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new Fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Jr=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zs=class extends Jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new we,fu=new F,du=new F,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(fu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new F,ja=new an,qn=new F,Kr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,ja,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,ja,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new F,pu=new gt,mu=new gt,sn=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,pu,mu),e.subVectors(mu,pu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jr=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bc=class extends Oo{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new bc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Ts=1,Js=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new sn(ws,Ts,t,e);r.layers=this.layers,this.add(r);let a=new sn(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new sn(ws,Ts,t,e);o.layers=this.layers,this.add(o);let l=new sn(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new sn(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",u0=new RegExp("["+th+"]","g"),eh="[^"+th+"]",f0="[^"+th.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",eh),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),x0=new RegExp("^"+d0+p0+m0+g0+"$"),_0=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Ec=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(e.objectIndex)||Qa.includes(s)||Qa.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ec;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C2=new Float32Array(1);var gu=new we,Qr=class{constructor(t,e,n=0,s=1/0){this.ray=new Pr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(t,e=!0,n=[]){return wc(t,this,n,e),n.sort(xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wc(t[s],this,n,e);return n.sort(xu),n}};function xu(i,t){return i.distance-t.distance}function wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wc(r[a],t,e,!0)}}var oh=class oh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};oh.prototype.isMatrix2=!0;var Tc=oh;function nh(i,t,e,n){let s=v0(n);switch(e){case Xc:return i*t;case Xo:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case Yo:return i*t*2/s.components*s.byteLength;case qc:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Zo:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case jo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case Qo:case tl:case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case aa:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v0(i){switch(i){case yn:case Hc:return{byteLength:1,components:1};case tr:case Gc:case zn:return{byteLength:2,components:1};case Vo:case Wo:return{byteLength:2,components:4};case kn:case Go:case xn:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Df(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,V0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ANISOTROPY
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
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
}`,Ap=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,e1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,a1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:C0,alphahash_pars_fragment:I0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:F0,batching_pars_vertex:O0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:z0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:$0,color_pars_vertex:J0,color_vertex:K0,common:j0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:tp,displacementmap_vertex:ep,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:fp,fog_fragment:dp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:zp,morphinstance_vertex:Hp,morphcolor_vertex:Gp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:Jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Tm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Im,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Dm,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Om,equirect_vert:Bm,equirect_frag:km,linedashed_vert:zm,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:$m,meshphong_vert:Jm,meshphong_frag:Km,meshphysical_vert:jm,meshphysical_frag:Qm,meshtoon_vert:t1,meshtoon_frag:e1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:a1,sprite_frag:o1},ha=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=mn),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Oe(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===di||t.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(i,t,e){return new ha(i,{minFilter:Qi,generateMipmaps:t,type:zn,colorSpace:Tr,depthBuffer:e})}function nr(i,t,e){return new Bn({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:ln,blending:Ki,depthTest:!1,depthWrite:!1})}function ff(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l1=256,pf=256,c1=512,hh=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tl(6/r),16),l1),o=Math.min(2*a,pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pl(a,!1,!1),n.texture.minFilter=mn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=h1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===di||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tl(s),pf),c1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function h1(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ni={basic:{uniforms:cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:cn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:cn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:cn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:cn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:cn([Ot.points,Ot.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:cn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:cn([Ot.common,Ot.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:cn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:cn([Ot.sprite,Ot.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:cn([Ot.common,Ot.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:cn([Ot.lights,Ot.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ni.physical={uniforms:cn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Rl={r:0,b:0,g:0},u1=new we,Nf=new he;Nf.set(-1,0,0,0,1,0,0,0,1);function f1(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let x=E.mapping;(x===di||x===Pi||x===ta||x===ea)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=t.get(E)}return E}function g(R){let E=R.background,x=d.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(R,x));let w=R.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==w){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new hh(i)),x.renderTarget=p.fromTexture(E,w,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(R){let E=!1,x=v(R);x===null?T(a,o):x&&x.isColor&&(T(x,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,E){let x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new Rn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:es(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new In(2,2),new Bn({name:"BackgroundMaterial",uniforms:es(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,E){R.getRGB(Rl,Qc(i)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:_,dispose:b}}function d1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(k,W,O,V,B){let tt=!1,Z=h(k,V,O,W);r!==Z&&(r=Z,c(r.object)),tt=d(k,V,O,B),tt&&p(k,V,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,b(k,W,O,V),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function h(k,W,O,V){let B=V.wireframe===!0,tt=n[W.id];tt===void 0&&(tt={},n[W.id]=tt);let Z=k.isInstancedMesh===!0?k.id:0,st=tt[Z];st===void 0&&(st={},tt[Z]=st);let J=st[O.id];J===void 0&&(J={},st[O.id]=J);let ot=J[B];return ot===void 0&&(ot=f(l()),J[B]=ot),ot}function f(k){let W=[],O=[],V=[];for(let B=0;B<e;B++)W[B]=0,O[B]=0,V[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:V,object:k,attributes:{},index:null}}function d(k,W,O,V){let B=r.attributes,tt=W.attributes,Z=0,st=O.getAttributes();for(let J in st)if(st[J].location>=0){let wt=B[J],Ft=tt[J];if(Ft===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Ft=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Ft=k.instanceColor)),wt===void 0||wt.attribute!==Ft||Ft&&wt.data!==Ft.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function p(k,W,O,V){let B={},tt=W.attributes,Z=0,st=O.getAttributes();for(let J in st)if(st[J].location>=0){let wt=tt[J];wt===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(wt=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(wt=k.instanceColor));let Ft={};Ft.attribute=wt,wt&&wt.data&&(Ft.data=wt.data),B[J]=Ft,Z++}r.attributes=B,r.attributesNum=Z,r.index=V}function v(){let k=r.newAttributes;for(let W=0,O=k.length;W<O;W++)k[W]=0}function g(k){m(k,0)}function m(k,W){let O=r.newAttributes,V=r.enabledAttributes,B=r.attributeDivisors;O[k]=1,V[k]===0&&(i.enableVertexAttribArray(k),V[k]=1),B[k]!==W&&(i.vertexAttribDivisor(k,W),B[k]=W)}function _(){let k=r.newAttributes,W=r.enabledAttributes;for(let O=0,V=W.length;O<V;O++)W[O]!==k[O]&&(i.disableVertexAttribArray(O),W[O]=0)}function T(k,W,O,V,B,tt,Z){Z===!0?i.vertexAttribIPointer(k,W,O,B,tt):i.vertexAttribPointer(k,W,O,V,B,tt)}function b(k,W,O,V){v();let B=V.attributes,tt=O.getAttributes(),Z=W.defaultAttributeValues;for(let st in tt){let J=tt[st];if(J.location>=0){let ot=B[st];if(ot===void 0&&(st==="instanceMatrix"&&k.instanceMatrix&&(ot=k.instanceMatrix),st==="instanceColor"&&k.instanceColor&&(ot=k.instanceColor)),ot!==void 0){let wt=ot.normalized,Ft=ot.itemSize,Qt=t.get(ot);if(Qt===void 0)continue;let Q=Qt.buffer,Rt=Qt.type,Bt=Qt.bytesPerElement,$t=Rt===i.INT||Rt===i.UNSIGNED_INT||ot.gpuType===Go;if(ot.isInterleavedBufferAttribute){let Mt=ot.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=ot.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Jt=0;Jt<J.locationSize;Jt++)m(J.location+Jt,Mt.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Jt=0;Jt<J.locationSize;Jt++)g(J.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Jt=0;Jt<J.locationSize;Jt++)T(J.location+Jt,Ft/J.locationSize,Rt,wt,Gt*Bt,(Ce+Ft/J.locationSize*Jt)*Bt,$t)}else{if(ot.isInstancedBufferAttribute){for(let Mt=0;Mt<J.locationSize;Mt++)m(J.location+Mt,ot.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<J.locationSize;Mt++)g(J.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Mt=0;Mt<J.locationSize;Mt++)T(J.location+Mt,Ft/J.locationSize,Rt,wt,Ft*Bt,Ft/J.locationSize*Mt*Bt,$t)}}else if(Z!==void 0){let wt=Z[st];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(J.location,wt);break;case 3:i.vertexAttrib3fv(J.location,wt);break;case 4:i.vertexAttrib4fv(J.location,wt);break;default:i.vertexAttrib1fv(J.location,wt)}}}}_()}function R(){N();for(let k in n){let W=n[k];for(let O in W){let V=W[O];for(let B in V){let tt=V[B];for(let Z in tt)u(tt[Z].object),delete tt[Z];delete V[B]}}delete n[k]}}function E(k){if(n[k.id]===void 0)return;let W=n[k.id];for(let O in W){let V=W[O];for(let B in V){let tt=V[B];for(let Z in tt)u(tt[Z].object),delete tt[Z];delete V[B]}}delete n[k.id]}function x(k){for(let W in n){let O=n[W];for(let V in O){let B=O[V];if(B[k.id]===void 0)continue;let tt=B[k.id];for(let Z in tt)u(tt[Z].object),delete tt[Z];delete B[k.id]}}}function w(k){for(let W in n){let O=n[W],V=k.isInstancedMesh===!0?k.id:0,B=O[V];if(B!==void 0){for(let tt in B){let Z=B[tt];for(let st in Z)u(Z[st].object),delete Z[st];delete B[tt]}delete O[V],Object.keys(O).length===0&&delete n[W]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function p1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Hn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==xn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:E}}function g1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wn,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,T=_*4,b=m.clippingState||null;l.value=b,b=u(p,f,T,d);for(let R=0;R!==T;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=d;T!==v;++T,b+=4)a.copy(h[T]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var mf=256,x1=3,_1=20,Uf=256,Ff=16,v1=3,y1=new F,M1=new ue,Ll=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=y1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(M1));let g=new Js(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mf,Tl(t))}_fromTexture(t,e){t.mapping===di||t.mapping===Pi?this._setSize(t.image.length===0?mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pl(t,!1,!1),n=Math.log2(t)-x1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=S1(),this._integrationMaterial=b1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-v1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function S1(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function b1(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function E1(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_1}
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
	`)}function w1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ta||d===ea)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new ha(p.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ta||d===ea,v=d===di||d===Pi;if(p||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ll(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ll(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===ta?f.mapping=di:d===ea&&(f.mapping=Pi),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function T1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,T=g.count>=65535?Bs:Os,b=new T(Math.ceil(_/3)*6,1),R=b.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,N=0;w<_;w+=3){let P=x[w+0],k=x[w+1],W=x[w+2];R[N++]=P,R[N++]=k,R[N++]=k,R[N++]=W,R[N++]=W,R[N++]=P}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let N=x+0,P=x+1,k=x+2;R[w++]=N,R[w++]=P,R[w++]=P,R[w++]=k,R[w++]=k,R[w++]=N}}b.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,b)}function f(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function R1(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function C1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,t,e){let n=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*R*4*h),x=new Cr(E,b,R,h);x.type=xn,x.needsUpdate=!0;let w=T*4;for(let P=0;P<h;P++){let k=g[P],W=m[P],O=_[P],V=b*R*4*P;for(let B=0;B<k.count;B++){let tt=B*w;d===!0&&(s.fromBufferAttribute(k,B),E[V+tt+0]=s.x,E[V+tt+1]=s.y,E[V+tt+2]=s.z,E[V+tt+3]=0),p===!0&&(s.fromBufferAttribute(W,B),E[V+tt+4]=s.x,E[V+tt+5]=s.y,E[V+tt+6]=s.z,E[V+tt+7]=0),v===!0&&(s.fromBufferAttribute(O,B),E[V+tt+8]=s.x,E[V+tt+9]=s.y,E[V+tt+10]=s.z,E[V+tt+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new gt(b,R)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var L1={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function D1(i,t,e,n,s,r){let a=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new He;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let h=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Oe(u,h),d=new jr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,T=[],b=!1,R=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let w=0;w<T.length;w++){let N=T[w];N.setSize&&N.setSize(E,x)}},this.setEffects=function(E){T=E,b=T.length>0&&T[0].isRenderPass===!0;let x=a.width,w=a.height;T.length>0&&o===null&&(o=new Tn(x,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(x,w,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new fi(x,w),r===!0&&(c.format=ti,c.type=ts)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<T.length;P++){let k=T[P];k.setSize&&k.setSize(x,w),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===Qn&&T.length===0)return!1;if(_=x,x!==null){let w=x.width,N=x.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return b===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Qn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),w=(x-R)/1e3;R=x;let N=a,P=o;for(let k=0;k<T.length;k++){let W=T[k];W.enabled!==!1&&(W.render(E,P,N,w),W.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,h.defines={},Me.getTransfer(p)===Re&&(h.defines.SRGB_TRANSFER="");let k=L1[v];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(_),E.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Of=new on,Bf=new fi(1,1),kf=new Nr(1),zf=new Cr,Hf=new go,Gf=new Dr,gf=[],xf=[],_f=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dl(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Ze(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Ze(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),Ze(e,n)}}function H1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Nl(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(Bf):r=Of,e.setTexture2D(t||r,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(kf):r=Gf,e.setTextureCube(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zf,s)}function Q1(i){switch(i){case 5126:return N1;case 35664:return U1;case 35665:return F1;case 35666:return O1;case 35674:return B1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return V1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}function tg(i,t){i.uniform1fv(this.addr,t)}function eg(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function ng(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function ig(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function lg(i,t){i.uniform2iv(this.addr,t)}function cg(i,t){i.uniform3iv(this.addr,t)}function hg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function dg(i,t){i.uniform3uiv(this.addr,t)}function pg(i,t){i.uniform4uiv(this.addr,t)}function mg(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(Bf):a=Of;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hf,r[a])}function xg(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(kf):a=Gf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _g(i,t,e){let n=this.cache,s=t.length,r=Dl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zf,r[a])}function vg(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}var uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function yg(i,t,e){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),a=lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mf(e,c===void 0?new uh(o,i,t):new fh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new dh(o),Mf(e,h)),e=h}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);yg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mg=37297,Sg=0;function bg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bf=new he;function Eg(i){Me._getMatrix(bf,Me.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bg(i.getShaderSource(t),o)}else return r}function wg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tg={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function Ag(i,t){let e=Tg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new F;function Rg(){Me.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(Lg,Dg)}function Dg(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ph(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(Ng,Ug)}function Ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Fg={[Ji]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Og(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bg={[Pi]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zg={[zo]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function Hg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zg[i.combine]||"ENVMAP_BLENDING_NONE"}function Gg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Og(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kg(e),h=Hg(e),f=Cg(e),d=Ig(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(v=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?xe.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=ph(a),a=wf(a,e),a=Tf(a,e),o=ph(o),o=wf(o,e),o=Tf(o,e),a=Af(a),o=Af(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,T=m+g+o,b=Sf(s,s.VERTEX_SHADER,_),R=Sf(s,s.FRAGMENT_SHADER,T);s.attachShader(p,b),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(R)||"",V=k.trim(),B=W.trim(),tt=O.trim(),Z=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,R);else{let J=Ef(s,b,"vertex"),ot=Ef(s,R,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+J+`
`+ot)}else V!==""?oe("WebGLProgram: Program Info Log:",V):(B===""||tt==="")&&(st=!1);st&&(P.diagnostics={runnable:Z,programLog:V,vertexShader:{log:B,prefix:v},fragmentShader:{log:tt,prefix:g}})}s.deleteShader(b),s.deleteShader(R),x=new er(s,p),w=Pg(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Mg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var Vg=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gh(t),e.set(t,n)),n}},gh=class{constructor(t){this.id=Vg++,this.code=t,this.usedTimes=0}};function Wg(i){return i===Li||i===aa||i===oa}function Xg(i,t,e,n,s,r){let a=new Ds,o=new mh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,N,P,k,W){let O=P.fog,V=k.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||B,tt),st=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wt=ot!==void 0?ot.length:0,Ft=0;V.morphAttributes.position!==void 0&&(Ft=1),V.morphAttributes.normal!==void 0&&(Ft=2),V.morphAttributes.color!==void 0&&(Ft=3);let Qt,Q,Rt,Bt;if(st){let Nt=ni[st];Qt=Nt.vertexShader,Q=Nt.fragmentShader}else{Qt=x.vertexShader,Q=x.fragmentShader;let Nt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Nt,ce),Rt=Nt.id,Bt=ce.id}let $t=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Gt=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Jt=!!x.map,le=!!x.matcap,ae=!!Z,lt=ae&&Z.isPMREMTexture===!0,bt=!!x.aoMap,xt=!!x.lightMap,Dt=!!x.bumpMap&&x.wireframe===!1,z=!!x.normalMap,ct=!!x.displacementMap,nt=!!x.emissiveMap,dt=!!x.metalnessMap,mt=!!x.roughnessMap,yt=x.anisotropy>0,D=x.clearcoat>0,Kt=x.diffuseRoughness>0,jt=x.dispersion>0,ne=x.retroreflectivity>0,pt=x.iridescence>0,pe=x.sheen>0,Xt=x.transmission>0,ee=yt&&!!x.anisotropyMap,A=D&&!!x.clearcoatMap,y=D&&!!x.clearcoatNormalMap,Y=D&&!!x.clearcoatRoughnessMap,ut=Kt&&!!x.diffuseRoughnessMap,rt=pt&&!!x.iridescenceMap,St=pt&&!!x.iridescenceThicknessMap,Ct=pe&&!!x.sheenColorMap,K=pe&&!!x.sheenRoughnessMap,it=!!x.specularMap,Tt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,L=Xt&&!!x.transmissionMap,j=Xt&&!!x.thicknessMap,ht=!!x.gradientMap,vt=!!x.alphaMap,At=x.alphaTest>0,Pt=!!x.alphaHash,ie=!!x.extensions,ft=Qn;x.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(ft=i.toneMapping);let fe=lt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,qt={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:Qt,fragmentShader:Q,defines:x.defines,customVertexShaderID:Rt,customFragmentShaderID:Bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&k.instanceColor!==null,instancingMorph:Gt&&k.morphTexture!==null,outputColorSpace:$t===null?i.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Jt,matcap:le,envMap:ae,envMapMode:ae&&Z.mapping,envMapPMREM:lt,envMapMaxLod:lt?fe.length-1:null,envMapSize:lt?fe[0].width:null,aoMap:bt,lightMap:xt,bumpMap:Dt,normalMap:z,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:z&&x.normalMapType===Vu,normalMapTangentSpace:z&&x.normalMapType===wl,packedNormalMap:z&&x.normalMapType===wl&&Wg(x.normalMap.format),metalnessMap:dt,roughnessMap:mt,anisotropy:yt,anisotropyMap:ee,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:Kt,diffuseRoughnessMap:ut,dispersion:jt,retroreflection:ne,iridescence:pt,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:pe,sheenColorMap:Ct,sheenRoughnessMap:K,specularMap:it,specularColorMap:Tt,specularIntensityMap:Wt,transmission:Xt,transmissionMap:L,thicknessMap:j,gradientMap:ht,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:At,alphaHash:Pt,combine:x.combine,mapUv:Jt&&d(x.map.channel),aoMapUv:bt&&d(x.aoMap.channel),lightMapUv:xt&&d(x.lightMap.channel),bumpMapUv:Dt&&d(x.bumpMap.channel),normalMapUv:z&&d(x.normalMap.channel),displacementMapUv:ct&&d(x.displacementMap.channel),emissiveMapUv:nt&&d(x.emissiveMap.channel),metalnessMapUv:dt&&d(x.metalnessMap.channel),roughnessMapUv:mt&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:it&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:Wt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:vt&&d(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(z||yt),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(Jt||vt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&z===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ft,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Jt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:nt&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],N;if(w){let P=ni[w];N=cf.clone(P.uniforms)}else N=x.uniforms;return N}function T(x,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new Gg(i,w,x,s),c.push(N),u.set(w,N)),N}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:E}}function qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function If(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,g,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let T=o(f,d,p,v,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,g,m){let _=o(f,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||Yg),n.length>1&&n.sort(d||Cf),s.length>1&&s.sort(d||Cf)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ue};break;case"SpotLight":e={position:new F,direction:new F,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qg(i){let t=new $g,e=Jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new we,a=new we;function o(c){let u=0,h=0,f=0,d=0,p=0,v=0,g=0,m=0,_=0,T=0,b=0,R=0,E=0,x=0,w=0,N=0;c.sort(jg);for(let k=0,W=c.length;k<W;k++){let O=c[k],V=O.color,B=O.intensity,tt=O.distance,Z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Li?Z=O.shadow.map.texture:Z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=V.r*B,h+=V.g*B,f+=V.b*B;else if(O.isSunLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=ot,n.sunShadowMap[p]=Z;let wt=J.getViewportCount();for(let Ft=0;Ft<wt;Ft++)n.sunShadowMatrix[v+Ft]=J.getMatrix(Ft),n.sunShadowCascade[v+Ft]=J._cascadeData[Ft];v+=wt,p++}n.sun[d]=st,d++}else if(O.isDirectionalLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,n.directionalShadow[g]=ot,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=O.shadow.matrix,R++}n.directional[g]=st,g++}else if(O.isSpotLight){let st=t.get(O);st.position.setFromMatrixPosition(O.matrixWorld),st.color.copy(V).multiplyScalar(B),st.distance=tt,st.coneCos=Math.cos(O.angle),st.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),st.decay=O.decay,n.spot[_]=st;let J=O.shadow;if(O.map&&(n.spotLightMap[w]=O.map,w++,J.updateMatrices(O),O.castShadow&&N++),n.spotLightMatrix[_]=J.matrix,O.castShadow){let ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,n.spotShadow[_]=ot,n.spotShadowMap[_]=Z,x++}_++}else if(O.isRectAreaLight){let st=t.get(O);st.color.copy(V).multiplyScalar(B),st.halfWidth.set(O.width*.5,0,0),st.halfHeight.set(0,O.height*.5,0),n.rectArea[T]=st,T++}else if(O.isPointLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),st.distance=O.distance,st.decay=O.decay,O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,ot.shadowCameraNear=J.camera.near,ot.shadowCameraFar=J.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=O.shadow.matrix,E++}n.point[m]=st,m++}else if(O.isHemisphereLight){let st=t.get(O);st.skyColor.copy(O.color).multiplyScalar(B),st.groundColor.copy(O.groundColor).multiplyScalar(B),n.hemi[b]=st,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==T||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,P.sunLength=d,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=T,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=w,n.version=Kg++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(b.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let t=new Qg(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function t2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(i),t.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],s2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Lf=new we,la=new F,ch=new F;function r2(i,t,e){let n=new Si,s=new gt,r=new gt,a=new De,o=new wo,l=new To,c={},u=e.maxTextureSize,h={[Ii]:ln,[ln]:Ii,[gn]:gn},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:e2,fragmentShader:n2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let m=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===yu&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ki),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(B=>B.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,B=E.length;V<B;V++){let tt=E[V],Z=tt.shadow;if(Z===void 0){oe("WebGLShadowMap:",tt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let st=Z.getFrameExtents();s.multiply(st),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,Z.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=J,Z.map===null||O===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ks){if(tt.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Tn(s.x,s.y,{format:Li,type:zn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Z.map.texture.name=tt.name+".shadowMap",Z.map.depthTexture=new fi(s.x,s.y,xn),Z.map.depthTexture.name=tt.name+".shadowMapDepth",Z.map.depthTexture.format=Jn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ze,Z.map.depthTexture.magFilter=ze}else tt.isPointLight?(Z.map=new ha(s.x),Z.map.depthTexture=new Nr(s.x,kn)):(Z.map=new Tn(s.x,s.y),Z.map.depthTexture=new fi(s.x,s.y,kn)),Z.map.depthTexture.name=tt.name+".shadowMap",Z.map.depthTexture.format=Jn,this.type===Ji?(Z.map.depthTexture.compareFunction=J?Zc:Yc,Z.map.depthTexture.minFilter=mn,Z.map.depthTexture.magFilter=mn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=ze,Z.map.depthTexture.magFilter=ze);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ot=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();tt.isPointLight!==!0&&Z.updateMatrices(tt,w);let wt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let Ft=0;Ft<ot;Ft++){let Qt=Z.getCamera(Ft);if(tt.isPointLight){let Q=Z.camera,Rt=Z.matrix,Bt=tt.distance||Q.far;Bt!==Q.far&&(Q.far=Bt,Q.updateProjectionMatrix()),la.setFromMatrixPosition(tt.matrixWorld),Q.position.copy(la),ch.copy(Q.position),ch.add(i2[Ft]),Q.up.copy(s2[Ft]),Q.lookAt(ch),Q.updateMatrixWorld(),Rt.makeTranslation(-la.x,-la.y,-la.z),Lf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Lf,Q.coordinateSystem,Q.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ft),i.clear();else{Ft===0&&(i.setRenderTarget(Z.map),i.clear());let Q=Z.getViewport(Ft);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),W.viewport(a)}n=Z.getFrustum(Ft),b(x,w,Qt,tt,wt,this.type)}Z.isPointLightShadow!==!0&&this.type===Ks&&_(Z,w),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,P,k)};function _(E,x){let w=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Tn(s.x,s.y,{format:Li,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function T(E,x,w,N){let P=null,k=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)P=k;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=P.uuid,O=x.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let B=V[O];B===void 0&&(B=P.clone(),V[O]=B,x.addEventListener("dispose",R)),P=B}if(P.visible=x.visible,P.wireframe=x.wireframe,N===Ks?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let W=i.properties.get(P);W.light=w}return P}function b(E,x,w,N,P,k){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let V=t.update(E),B=E.material;if(Array.isArray(B)){let tt=V.groups;for(let Z=0,st=tt.length;Z<st;Z++){let J=tt[Z],ot=B[J.materialIndex];if(ot&&ot.visible){let wt=T(E,ot,N,k);E.onBeforeShadow(i,E,x,w,V,wt,J),i.renderBufferDirect(w,null,V,wt,E,J),E.onAfterShadow(i,E,x,w,V,wt,J)}}}else if(B.visible){let tt=T(E,B,N,k);E.onBeforeShadow(i,E,x,w,V,tt,null),i.renderBufferDirect(w,null,V,tt,E,null),E.onAfterShadow(i,E,x,w,V,tt,null)}}let O=E.children;for(let V=0,B=O.length;V<B;V++)b(O[V],x,w,N,P,k)}function R(E){E.target.removeEventListener("dispose",R);for(let w in c){let N=c[w],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function a2(i,t){function e(){let L=!1,j=new De,ht=null,vt=new De(0,0,0,0);return{setMask:function(At){ht!==At&&!L&&(i.colorMask(At,At,At,At),ht=At)},setLocked:function(At){L=At},setClear:function(At,Pt,ie,ft,fe){fe===!0&&(At*=ft,Pt*=ft,ie*=ft),j.set(At,Pt,ie,ft),vt.equals(j)===!1&&(i.clearColor(At,Pt,ie,ft),vt.copy(j))},reset:function(){L=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,ht=null,vt=null,At=null;return{setReversed:function(Pt){if(j!==Pt){let ie=t.get("EXT_clip_control");Pt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),j=Pt;let ft=At;At=null,this.setClear(ft)}},getReversed:function(){return j},setTest:function(Pt){Pt?Mt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Pt){ht!==Pt&&!L&&(i.depthMask(Pt),ht=Pt)},setFunc:function(Pt){if(j&&(Pt=Qu[Pt]),vt!==Pt){switch(Pt){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){At!==Pt&&(At=Pt,j&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){L=!1,ht=null,vt=null,At=null,j=!1}}}function s(){let L=!1,j=null,ht=null,vt=null,At=null,Pt=null,ie=null,ft=null,fe=null;return{setTest:function(qt){L||(qt?Mt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(qt){j!==qt&&!L&&(i.stencilMask(qt),j=qt)},setFunc:function(qt,Nt,ce){(ht!==qt||vt!==Nt||At!==ce)&&(i.stencilFunc(qt,Nt,ce),ht=qt,vt=Nt,At=ce)},setOp:function(qt,Nt,ce){(Pt!==qt||ie!==Nt||ft!==ce)&&(i.stencilOp(qt,Nt,ce),Pt=qt,ie=Nt,ft=ce)},setLocked:function(qt){L=qt},setClear:function(qt){fe!==qt&&(i.clearStencil(qt),fe=qt)},reset:function(){L=!1,j=null,ht=null,vt=null,At=null,Pt=null,ie=null,ft=null,fe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,T=null,b=null,R=null,E=null,x=null,w=new ue(0,0,0),N=0,P=!1,k=null,W=null,O=null,V=null,B=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,st=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),Z=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Z=st>=2);let ot=null,wt={},Ft=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),Q=new De().fromArray(Ft),Rt=new De().fromArray(Qt);function Bt(L,j,ht,vt){let At=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(L,Pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ht;ie++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(j+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Pt}let $t={};$t[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),$t[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$t[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Rs),z(!1),ct(Ac),Mt(i.CULL_FACE),xt(Ki);function Mt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Gt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Ce(L,j){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[L]===j?!1:(i.bindFramebuffer(L,j),f[L]=j,!0)}function Jt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function le(L,j){let ht=p,vt=!1;if(L){ht=d.get(j),ht===void 0&&(ht=[],d.set(j,ht));let At=L.textures;if(ht.length!==At.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ie=At.length;Pt<ie;Pt++)ht[Pt]=i.COLOR_ATTACHMENT0+Pt;ht.length=At.length,vt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ht)}function ae(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let lt={[ji]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};lt[Eu]=i.MIN,lt[wu]=i.MAX;let bt={[Tu]:i.ZERO,[Au]:i.ONE,[Ru]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(L,j,ht,vt,At,Pt,ie,ft,fe,qt){if(L===Ki){g===!0&&(Gt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),L!==Mu){if(L!==m||qt!==P){if((_!==ji||R!==ji)&&(i.blendEquation(i.FUNC_ADD),_=ji,R=ji),qt)switch(L){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",L);break}else switch(L){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",L);break}T=null,b=null,E=null,x=null,w.set(0,0,0),N=0,m=L,P=qt}return}At=At||j,Pt=Pt||ht,ie=ie||vt,(j!==_||At!==R)&&(i.blendEquationSeparate(lt[j],lt[At]),_=j,R=At),(ht!==T||vt!==b||Pt!==E||ie!==x)&&(i.blendFuncSeparate(bt[ht],bt[vt],bt[Pt],bt[ie]),T=ht,b=vt,E=Pt,x=ie),(ft.equals(w)===!1||fe!==N)&&(i.blendColor(ft.r,ft.g,ft.b,fe),w.copy(ft),N=fe),m=L,P=!1}function Dt(L,j){L.side===gn?Gt(i.CULL_FACE):Mt(i.CULL_FACE);let ht=L.side===ln;j&&(ht=!ht),z(ht),L.blending===js&&L.transparent===!1?xt(Ki):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let vt=L.stencilWrite;o.setTest(vt),vt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function ct(L){L!==_u?(Mt(i.CULL_FACE),L!==W&&(L===Ac?i.cullFace(i.BACK):L===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),W=L}function nt(L){L!==O&&(Z&&i.lineWidth(L),O=L)}function dt(L,j,ht){L?(Mt(i.POLYGON_OFFSET_FILL),(V!==j||B!==ht)&&(V=j,B=ht,a.getReversed()&&(j=-j,ht=-ht),i.polygonOffset(j,ht))):Gt(i.POLYGON_OFFSET_FILL)}function mt(L){L?Mt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function yt(L){L===void 0&&(L=i.TEXTURE0+tt-1),ot!==L&&(i.activeTexture(L),ot=L)}function D(L,j,ht){ht===void 0&&(ot===null?ht=i.TEXTURE0+tt-1:ht=ot);let vt=wt[ht];vt===void 0&&(vt={type:void 0,texture:void 0},wt[ht]=vt),(vt.type!==L||vt.texture!==j)&&(ot!==ht&&(i.activeTexture(ht),ot=ht),i.bindTexture(L,j||$t[L]),vt.type=L,vt.texture=j)}function Kt(){let L=wt[ot];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(L){se("WebGLState:",L)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(L){se("WebGLState:",L)}}function pt(){try{i.texSubImage2D(...arguments)}catch(L){se("WebGLState:",L)}}function pe(){try{i.texSubImage3D(...arguments)}catch(L){se("WebGLState:",L)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){se("WebGLState:",L)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){se("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){se("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){se("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){se("WebGLState:",L)}}function ut(){try{i.texImage3D(...arguments)}catch(L){se("WebGLState:",L)}}function rt(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function St(L,j){h[L]!==j&&(i.pixelStorei(L,j),h[L]=j)}function Ct(L){Q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function K(L){Rt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Rt.copy(L))}function it(L,j){let ht=c.get(j);ht===void 0&&(ht=new WeakMap,c.set(j,ht));let vt=ht.get(L);vt===void 0&&(vt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,vt,vt),ht.set(L,vt))}function Tt(L,j,ht){let At=c.get(j).get(L);l[At]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ht),l[At]=ht)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ot=null,wt={},f={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,T=null,b=null,R=null,E=null,x=null,w=new ue(0,0,0),N=0,P=!1,k=null,W=null,O=null,V=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Gt,bindFramebuffer:Ce,getBoundFramebuffer:Jt,drawBuffers:le,useProgram:ae,setBlending:xt,setMaterial:Dt,setFlipSided:z,setCullFace:ct,setLineWidth:nt,setPolygonOffset:dt,setScissorTest:mt,activeTexture:yt,bindTexture:D,unbindTexture:Kt,compressedTexImage2D:jt,compressedTexImage3D:ne,texImage2D:Y,texImage3D:ut,pixelStorei:St,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:Tt,texStorage2D:A,texStorage3D:y,texSubImage2D:pt,texSubImage3D:pe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:ee,scissor:Ct,viewport:K,reset:Wt}}function o2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Is("canvas")}function _(A,y,Y){let ut=1,rt=ee(A);if((rt.width>Y||rt.height>Y)&&(ut=Y/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let St=Math.floor(ut*rt.width),Ct=Math.floor(ut*rt.height);f===void 0&&(f=m(St,Ct));let K=y?m(St,Ct):f;return K.width=St,K.height=Ct,K.getContext("2d").drawImage(A,0,0,St,Ct),oe("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+St+"x"+Ct+")."),K}else return"data"in A&&oe("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function T(A){return A.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,Y,ut,rt,St=!1){if(A!==null){if(i[A]!==void 0)return i[A];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ct;ut&&(Ct=t.get("EXT_texture_norm16"),Ct||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===i.RED&&(Y===i.FLOAT&&(K=i.R32F),Y===i.HALF_FLOAT&&(K=i.R16F),Y===i.UNSIGNED_BYTE&&(K=i.R8),Y===i.UNSIGNED_SHORT&&Ct&&(K=Ct.R16_EXT),Y===i.SHORT&&Ct&&(K=Ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.R8UI),Y===i.UNSIGNED_SHORT&&(K=i.R16UI),Y===i.UNSIGNED_INT&&(K=i.R32UI),Y===i.BYTE&&(K=i.R8I),Y===i.SHORT&&(K=i.R16I),Y===i.INT&&(K=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(K=i.RG32F),Y===i.HALF_FLOAT&&(K=i.RG16F),Y===i.UNSIGNED_BYTE&&(K=i.RG8),Y===i.UNSIGNED_SHORT&&Ct&&(K=Ct.RG16_EXT),Y===i.SHORT&&Ct&&(K=Ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RG8UI),Y===i.UNSIGNED_SHORT&&(K=i.RG16UI),Y===i.UNSIGNED_INT&&(K=i.RG32UI),Y===i.BYTE&&(K=i.RG8I),Y===i.SHORT&&(K=i.RG16I),Y===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGB16UI),Y===i.UNSIGNED_INT&&(K=i.RGB32UI),Y===i.BYTE&&(K=i.RGB8I),Y===i.SHORT&&(K=i.RGB16I),Y===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),Y===i.UNSIGNED_INT&&(K=i.RGBA32UI),Y===i.BYTE&&(K=i.RGBA8I),Y===i.SHORT&&(K=i.RGBA16I),Y===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ct&&(K=Ct.RGB16_EXT),Y===i.SHORT&&Ct&&(K=Ct.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let it=St?Ar:Me.getTransfer(rt);Y===i.FLOAT&&(K=i.RGBA32F),Y===i.HALF_FLOAT&&(K=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(K=it===Re?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ct&&(K=Ct.RGBA16_EXT),Y===i.SHORT&&Ct&&(K=Ct.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,y){let Y;return A?y===null||y===kn||y===ts?Y=i.DEPTH24_STENCIL8:y===xn?Y=i.DEPTH32F_STENCIL8:y===tr&&(Y=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ts?Y=i.DEPTH_COMPONENT24:y===xn?Y=i.DEPTH_COMPONENT32F:y===tr&&(Y=i.DEPTH_COMPONENT16),Y}function w(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==ze&&A.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),v.register(A,y,y)}function P(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function k(A){O(A.target)}function W(A){V(A.target)}function O(A){A.removeEventListener("dispose",k),P(A),tt(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function V(A){A.removeEventListener("dispose",W),P(A),st(A)}function B(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):O(y))}p.clear(),h.clear()}function tt(A){let y=n.get(A);if(y.__webglInit===void 0)return;let Y=A.source,ut=d.get(Y);if(ut){let rt=ut[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Z(A),Object.keys(ut).length===0&&d.delete(Y)}n.remove(A)}function Z(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let Y=A.source,ut=d.get(Y);delete ut[y.__cacheKey],a.memory.textures--}function st(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=A.depthTexture;if(Y&&Y.renderTarget===A&&O(Y),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(y.__webglFramebuffer[rt]))for(let St=0;St<y.__webglFramebuffer[rt].length;St++)i.deleteFramebuffer(y.__webglFramebuffer[rt][St]);else i.deleteFramebuffer(y.__webglFramebuffer[rt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[rt])}else{if(Array.isArray(y.__webglFramebuffer))for(let rt=0;rt<y.__webglFramebuffer.length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[rt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let rt=0;rt<y.__webglColorRenderbuffer.length;rt++)y.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[rt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ut=A.textures;for(let rt=0,St=ut.length;rt<St;rt++){let Ct=n.get(ut[rt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(ut[rt])}n.remove(A)}let J=0;function ot(){J=0}function wt(){return J}function Ft(A){J=A}function Qt(){let A=J;return A>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,A}function Q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Rt(A,y){let Y=n.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){let ut=A.image;if(ut===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Y,A,y);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function Bt(A,y){let Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){xt(Y,A,y);return}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function $t(A,y){let Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){xt(Y,A,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function Mt(A,y){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){Dt(Y,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let Gt={[qi]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},Ce={[ze]:i.NEAREST,[Ho]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Hu]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Jt={[Xu]:i.NEVER,[$c]:i.ALWAYS,[qu]:i.LESS,[Yc]:i.LEQUAL,[Yu]:i.EQUAL,[Zc]:i.GEQUAL,[Zu]:i.GREATER,[$u]:i.NOTEQUAL};function le(A,y){let Y=y.magFilter,ut=y.minFilter;if(y.type===xn&&y.format!==Jn&&y.format!==ti&&t.has("OES_texture_float_linear")===!1&&((Y!==ze||ut!==ze&&ut!==Ho)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=ze,ut=ut!==ze&&ut!==mn&&y.mipmaps.length>0?Ho:ze),i.texParameteri(A,i.TEXTURE_WRAP_S,Gt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Gt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Gt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ce[Y]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ce[ut]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Jt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ze||y.minFilter!==zc&&y.minFilter!==Qi||y.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ae(A,y){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",k),N(y));let ut=y.source,rt=d.get(ut);rt===void 0&&(rt={},d.set(ut,rt));let St=Q(y);if(St!==A.__cacheKey){rt[St]===void 0&&(rt[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),rt[St].usedTimes++;let Ct=rt[A.__cacheKey];Ct!==void 0&&(rt[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&Z(y)),A.__cacheKey=St,A.__webglTexture=rt[St].texture}return Y}function lt(A,y,Y){return Math.floor(Math.floor(A/Y)/y)}function bt(A,y,Y,ut){let St=A.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,ut,y.data);else{St.sort((Wt,L)=>Wt.start-L.start);let Ct=0;for(let Wt=1;Wt<St.length;Wt++){let L=St[Ct],j=St[Wt],ht=L.start+L.count,vt=lt(j.start,y.width,4),At=lt(L.start,y.width,4);j.start<=ht+1&&vt===At&&lt(j.start+j.count-1,y.width,4)===vt?L.count=Math.max(L.count,j.start+j.count-L.start):(++Ct,St[Ct]=j)}St.length=Ct+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Wt=0,L=St.length;Wt<L;Wt++){let j=St[Wt],ht=Math.floor(j.start/4),vt=Math.ceil(j.count/4),At=ht%y.width,Pt=Math.floor(ht/y.width),ie=vt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,At,Pt,ie,ft,Y,ut,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function xt(A,y,Y){let ut=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ut=i.TEXTURE_3D);let rt=ae(A,y),St=y.source;e.bindTexture(ut,A.__webglTexture,i.TEXTURE0+Y);let Ct=n.get(St);if(St.version!==Ct.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ft=Me.getPrimaries(Me.workingColorSpace),fe=y.colorSpace===pi?null:Me.getPrimaries(y.colorSpace),qt=y.colorSpace===pi||ft===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let it=_(y.image,!1,s.maxTextureSize);it=Xt(y,it);let Tt=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type),L=E(y.internalFormat,Tt,Wt,y.normalized,y.colorSpace,y.isVideoTexture);le(ut,y);let j,ht=y.mipmaps,vt=y.isVideoTexture!==!0,At=Ct.__version===void 0||rt===!0,Pt=St.dataReady,ie=w(y,it);if(y.isDepthTexture)L=x(y.format===ti,y.type),At&&(vt?e.texStorage2D(i.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Tt,Wt,null));else if(y.isDataTexture)if(ht.length>0){vt&&At&&e.texStorage2D(i.TEXTURE_2D,ie,L,ht[0].width,ht[0].height);for(let ft=0,fe=ht.length;ft<fe;ft++)j=ht[ft],vt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,Tt,Wt,j.data):e.texImage2D(i.TEXTURE_2D,ft,L,j.width,j.height,0,Tt,Wt,j.data);y.generateMipmaps=!1}else vt?(At&&e.texStorage2D(i.TEXTURE_2D,ie,L,it.width,it.height),Pt&&bt(y,it,Tt,Wt)):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Tt,Wt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){vt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,L,ht[0].width,ht[0].height,it.depth);for(let ft=0,fe=ht.length;ft<fe;ft++)if(j=ht[ft],y.format!==Hn)if(Tt!==null)if(vt){if(Pt)if(y.layerUpdates.size>0){let qt=nh(j.width,j.height,y.format,y.type);for(let Nt of y.layerUpdates){let ce=j.data.subarray(Nt*qt/j.data.BYTES_PER_ELEMENT,(Nt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Nt,j.width,j.height,1,Tt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,Tt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,L,j.width,j.height,it.depth,0,j.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,Tt,Wt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,L,j.width,j.height,it.depth,0,Tt,Wt,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{vt&&At&&e.texStorage2D(i.TEXTURE_2D,ie,L,ht[0].width,ht[0].height);for(let ft=0,fe=ht.length;ft<fe;ft++)j=ht[ft],y.format!==Hn?Tt!==null?vt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,Tt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,L,j.width,j.height,0,j.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,Tt,Wt,j.data):e.texImage2D(i.TEXTURE_2D,ft,L,j.width,j.height,0,Tt,Wt,j.data)}else if(y.isDataArrayTexture)if(vt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,L,it.width,it.height,it.depth),Pt)if(y.layerUpdates.size>0){let ft=nh(it.width,it.height,y.format,y.type);for(let fe of y.layerUpdates){let qt=it.data.subarray(fe*ft/it.data.BYTES_PER_ELEMENT,(fe+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,it.width,it.height,1,Tt,Wt,qt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Tt,Wt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,Tt,Wt,it.data);else if(y.isData3DTexture)vt?(At&&e.texStorage3D(i.TEXTURE_3D,ie,L,it.width,it.height,it.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Tt,Wt,it.data)):e.texImage3D(i.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,Tt,Wt,it.data);else if(y.isFramebufferTexture){if(At)if(vt)e.texStorage2D(i.TEXTURE_2D,ie,L,it.width,it.height);else{let ft=it.width,fe=it.height;for(let qt=0;qt<ie;qt++)e.texImage2D(i.TEXTURE_2D,qt,L,ft,fe,0,Tt,Wt,null),ft>>=1,fe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ft){ft.appendChild(it),h.add(y),ft.onpaint=ce=>{let Ue=ce.changedElements;for(let un of h)Ue.includes(un.image)&&(un.needsUpdate=!0)},ft.requestPaint();return}let fe;try{fe=ft.getElementImageDefaultSize(it)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ft.requestPaint();return}let qt=Math.ceil(fe.width),Nt=Math.ceil(fe.height);if(qt===0||Nt===0)return;(At||A.__width!==qt||A.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=qt,A.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:qt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(vt&&At){let ft=ee(ht[0]);e.texStorage2D(i.TEXTURE_2D,ie,L,ft.width,ft.height)}for(let ft=0,fe=ht.length;ft<fe;ft++)j=ht[ft],vt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Tt,Wt,j):e.texImage2D(i.TEXTURE_2D,ft,L,Tt,Wt,j);y.generateMipmaps=!1}else if(vt){if(At){let ft=ee(it);e.texStorage2D(i.TEXTURE_2D,ie,L,ft.width,ft.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Wt,it)}else e.texImage2D(i.TEXTURE_2D,0,L,Tt,Wt,it);T(y)&&y.mipmapsAutoUpdate===!0&&b(ut),Ct.__version=St.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Dt(A,y,Y){if(y.image.length!==6)return;let ut=ae(A,y),rt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);let St=n.get(rt);if(rt.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);let Ct=Me.getPrimaries(Me.workingColorSpace),K=y.colorSpace===pi?null:Me.getPrimaries(y.colorSpace),it=y.colorSpace===pi||Ct===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,Wt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Nt=0;Nt<6;Nt++)!Tt&&!Wt?L[Nt]=_(y.image[Nt],!0,s.maxCubemapSize):L[Nt]=Wt?y.image[Nt].image:y.image[Nt],L[Nt]=Xt(y,L[Nt]);let j=L[0],ht=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),At=E(y.internalFormat,ht,vt,y.normalized,y.colorSpace),Pt=y.isVideoTexture!==!0,ie=St.__version===void 0||ut===!0,ft=rt.dataReady,fe=w(y,j);le(i.TEXTURE_CUBE_MAP,y);let qt;if(y.isDepthTexture){if(At=x(y.format===ti,y.type),ie)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,j.width,j.height,0,ht,vt,null)}else if(Tt){Pt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,At,j.width,j.height);for(let Nt=0;Nt<6;Nt++){qt=L[Nt].mipmaps;for(let ce=0;ce<qt.length;ce++){let Ue=qt[ce];y.format!==Hn?ht!==null?Pt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Ue.width,Ue.height,ht,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,At,Ue.width,Ue.height,0,Ue.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Ue.width,Ue.height,ht,vt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,At,Ue.width,Ue.height,0,ht,vt,Ue.data)}}}else{if(qt=y.mipmaps,Pt&&ie){qt.length>0&&fe++;let Nt=ee(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,At,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Wt){Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,L[Nt].width,L[Nt].height,ht,vt,L[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,L[Nt].width,L[Nt].height,0,ht,vt,L[Nt].data);for(let ce=0;ce<qt.length;ce++){let un=qt[ce].image[Nt].image;Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,un.width,un.height,ht,vt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,At,un.width,un.height,0,ht,vt,un.data)}}else{Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ht,vt,L[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,At,ht,vt,L[Nt]);for(let ce=0;ce<qt.length;ce++){let Ue=qt[ce];Pt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,ht,vt,Ue.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,At,ht,vt,Ue.image[Nt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),St.__version=rt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function z(A,y,Y,ut,rt,St){let Ct=r.convert(Y.format,Y.colorSpace),K=r.convert(Y.type),it=E(Y.internalFormat,Ct,K,Y.normalized,Y.colorSpace),Tt=n.get(y),Wt=n.get(Y);if(Wt.__renderTarget=y,!Tt.__hasExternalTextures){let L=Math.max(1,y.width>>St),j=Math.max(1,y.height>>St);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,St,it,L,j,y.depth,0,Ct,K,null):e.texImage2D(rt,St,it,L,j,0,Ct,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,rt,Wt.__webglTexture,0,ne(y)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,rt,Wt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let ut=y.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,St=x(y.stencilBuffer,rt),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(y),St,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(y),St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,A)}else{let ut=y.textures;for(let rt=0;rt<ut.length;rt++){let St=ut[rt],Ct=r.convert(St.format,St.colorSpace),K=r.convert(St.type),it=E(St.internalFormat,Ct,K,St.normalized,St.colorSpace);pt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(y),it,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(y),it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(A,y,Y){let ut=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(y.depthTexture);rt.__renderTarget=y;let St=ut?y.depthTexture.image[0]:y.depthTexture.image;(!rt.__webglTexture||St.width!==y.width||St.height!==y.height)&&(St.width=y.width,St.height=y.height,y.depthTexture.needsUpdate=!0),ut?Mt(y.depthTexture,0):Rt(y.depthTexture,0);let Ct=rt.__webglTexture,K=ne(y),it=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Tt=y.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Jn)pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,it,Ct,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,it,Ct,0);else if(y.depthTexture.format===ti)pt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,it,Ct,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,it,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(A){let y=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ut=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ut){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=ut}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)nt(y.__webglFramebuffer[ut],A,ut);else A.texture.mipmaps.length>0?nt(y.__webglFramebuffer[0],A,0):nt(y.__webglFramebuffer,A,0);else if(Y){y.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ut]),y.__webglDepthbuffer[ut]===void 0)y.__webglDepthbuffer[ut]=i.createRenderbuffer(),ct(y.__webglDepthbuffer[ut],A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ct(y.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,y,Y){let ut=n.get(A);y!==void 0&&z(ut.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&dt(A)}function yt(A){let y=A.texture,Y=n.get(A),ut=n.get(y);A.addEventListener("dispose",W),N(A);let rt=A.textures,St=A.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=y.version,a.memory.textures++),St){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let it=0;it<y.mipmaps.length;it++)Y.__webglFramebuffer[K][it]=i.createFramebuffer()}else Y.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)Y.__webglFramebuffer[K]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let K=0,it=rt.length;K<it;K++){let Tt=n.get(rt[K]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let K=0;K<rt.length;K++){let it=rt[K];Y.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[K]);let Tt=r.convert(it.format,it.colorSpace),Wt=r.convert(it.type),L=E(it.internalFormat,Tt,Wt,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),j=ne(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Y.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)z(Y.__webglFramebuffer[K][it],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,it);else z(Y.__webglFramebuffer[K],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let K=0,it=rt.length;K<it;K++){let Tt=rt[K],Wt=n.get(Tt),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Wt.__webglTexture),le(L,Tt),z(Y.__webglFramebuffer,A,Tt,i.COLOR_ATTACHMENT0+K,L,0),T(Tt)&&b(L)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,ut.__webglTexture),le(K,y),y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)z(Y.__webglFramebuffer[it],A,y,i.COLOR_ATTACHMENT0,K,it);else z(Y.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,K,0);T(y)?b(K):y.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&dt(A)}function D(A){let y=A.textures;for(let Y=0,ut=y.length;Y<ut;Y++){let rt=y[Y];if(T(rt)&&rt.mipmapsAutoUpdate===!0){let St=R(A),Ct=n.get(rt).__webglTexture;e.bindTexture(St,Ct),b(St),e.unbindTexture()}}}let Kt=[];function jt(A){if(A.samples>0){if(pt(A)===!1){let y=A.textures,Y=A.width,ut=A.height,rt=i.COLOR_BUFFER_BIT,St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(A),K=y.length>1;if(K)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Wt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,rt,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Tt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Kt.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let Wt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ne(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pe(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Xt(A,y){let Y=A.colorSpace,ut=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Tr&&Y!==pi&&(Me.getTransfer(Y)===Re?(ut!==Hn||rt!==yn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Y)),y}function ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=ot,this.getTextureUnits=wt,this.setTextureUnits=Ft,this.setTexture2D=Rt,this.setTexture2DArray=Bt,this.setTexture3D=$t,this.setTextureCube=Mt,this.rebindTextures=mt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=z,this.useMultisampledRTT=pt,this.dispose=B}function l2(i,t){function e(n,s=pi){let r,a=Me.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Hn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Xo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===tl||n===el||n===nl||n===il||n===aa||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===tl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return r.COMPRESSED_R11_EAC;if(n===il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===oa||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new xh,m={},_=e.getContextAttributes(),T=null,b=null,R=[],E=[],x=new gt,w=null,N=null,P=new sn;P.viewport=new De;let k=new sn;k.viewport=new De;let W=[P,k],O=new Bo,V=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Rt=R[Q];return Rt===void 0&&(Rt=new Ns,R[Q]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Rt=R[Q];return Rt===void 0&&(Rt=new Ns,R[Q]=Rt),Rt.getGripSpace()},this.getHand=function(Q){let Rt=R[Q];return Rt===void 0&&(Rt=new Ns,R[Q]=Rt),Rt.getHandSpace()};function tt(Q){let Rt=E.indexOf(Q.inputSource);if(Rt===-1)return;let Bt=R[Rt];Bt!==void 0&&(Bt.update(Q.inputSource,Q.frame,c||a),Bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Z(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<R.length;Q++){let Rt=E[Q];Rt!==null&&(E[Q]=null,R[Q].disconnect(Rt))}V=null,B=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(T),d=null,f=null,h=null,s=null,b=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,$t=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=_.stencil?ti:Jn,$t=_.stencil?ts:kn);let Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Tn(f.textureWidth,f.textureHeight,{format:Hn,type:yn,depthTexture:new fi(f.textureWidth,f.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Bt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(Q){for(let Rt=0;Rt<Q.removed.length;Rt++){let Bt=Q.removed[Rt],$t=E.indexOf(Bt);$t>=0&&(E[$t]=null,R[$t].disconnect(Bt))}for(let Rt=0;Rt<Q.added.length;Rt++){let Bt=Q.added[Rt],$t=E.indexOf(Bt);if($t===-1){for(let Gt=0;Gt<R.length;Gt++)if(Gt>=E.length){E.push(Bt),$t=Gt;break}else if(E[Gt]===null){E[Gt]=Bt,$t=Gt;break}if($t===-1)break}let Mt=R[$t];Mt&&Mt.connect(Bt)}}function J(Q,Rt){Rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Rt=Q.near,Bt=Q.far;g.texture!==null&&(g.depthNear>0&&(Rt=g.depthNear),g.depthFar>0&&(Bt=g.depthFar)),O.near=k.near=P.near=Rt,O.far=k.far=P.far=Bt,(V!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,B=O.far),O.layers.mask=Q.layers.mask|6,P.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let $t=Q.parent,Mt=O.cameras;J(O,$t);for(let Gt=0;Gt<Mt.length;Gt++)J(Mt[Gt],$t);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),ot(Q,O,$t)};function ot(Q,Rt,Bt){Bt===null?Q.matrix.copy(Rt.matrixWorld):(Q.matrix.copy(Bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Rt.projectionMatrix),Q.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Q){return m[Q]};let wt=null;function Ft(Q,Rt){if(u=Rt.getViewerPose(c||a),p=Rt,u!==null){let Bt=u.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let $t=!1;Bt.length!==O.cameras.length&&(O.cameras.length=0,$t=!0);for(let Jt=0;Jt<Bt.length;Jt++){let le=Bt[Jt],ae=null;if(d!==null)ae=d.getViewport(le);else{let bt=h.getViewSubImage(f,le);ae=bt.viewport,Jt===0&&(t.setRenderTargetTextures(b,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(b))}let lt=W[Jt];lt===void 0&&(lt=new sn,lt.layers.enable(Jt),lt.viewport=new De,W[Jt]=lt),lt.matrix.fromArray(le.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(le.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ae.x,ae.y,ae.width,ae.height),Jt===0&&(O.matrix.copy(lt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),$t===!0&&O.cameras.push(lt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Jt=h.getDepthInformation(Bt[0]);Jt&&Jt.isValid&&Jt.texture&&g.init(Jt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let Jt=0;Jt<Bt.length;Jt++){let le=Bt[Jt].camera;if(le){let ae=m[le];ae||(ae=new Ur,m[le]=ae);let lt=h.getCameraImage(le);ae.sourceTexture=lt}}}}for(let Bt=0;Bt<R.length;Bt++){let $t=E[Bt],Mt=R[Bt];$t!==null&&Mt!==void 0&&Mt.update($t,Rt,c||a)}wt&&wt(Q,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),p=null}let Qt=new Df;Qt.setAnimationLoop(Ft),this.setAnimationLoop=function(Q){wt=Q},this.dispose=function(){}}},u2=new we,Vf=new he;Vf.set(-1,0,0,0,1,0,0,0,1);function f2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Qc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,b=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d2(i,t,e,n){let s={},r={};function a(_,T){let b=T.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(_,R);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let T=i.createBuffer(),b=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],b=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=b.length;E<x;E++){let w=b[E];if(Array.isArray(w))for(let N=0,P=w.length;N<P;N++)u(w[N],E,N,R);else u(w,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,T,b,R){if(f(_,T,b,R)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let P=x[N],k=v(P,!0);h(P,_.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function h(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function f(_,T,b,R){let E=_.value,x=T+"_"+b;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let w=R[x],N=!1;for(let P=0;P<E.length;P++)d(E[P],w,P)===!0&&(N=!0);return N}return d(E,R,x)}function d(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let R=T[b];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let T=_.uniforms,b=0,R=16;for(let x=0,w=T.length;x<w;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,k=N.length;P<k;P++){let W=N[P],O=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(T[x])||Array.isArray(W.value),B=b;for(let Z=0,st=O.length;Z<st;Z++){let J=O[Z],ot=v(J,V),wt=b%R,Ft=wt%ot.boundary,Qt=wt+Ft;b+=Ft,Qt!==0&&R-Qt<ot.storage&&(b+=R-Qt),Z===0&&(B=b),b+=ot.storage}let tt=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new tt((b-B)/Float32Array.BYTES_PER_ELEMENT),W.__offset=B}}let E=b%R;return E>0&&(b+=R-E),_.__size=b,_.__cache={},this}function v(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let T=_.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function m2(){return ei===null&&(ei=new Lr(p2,16,16,Li,zn),ei.name="DFG_LUT",ei.minFilter=mn,ei.magFilter=mn,ei.wrapS=Yn,ei.wrapT=Yn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var ua=class{constructor(t={}){let{canvas:e=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Zo,Yo,qo]),m=new Set([yn,kn,tr,ts,Vo,Wo]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,W=null,O=null,V=null,B=null;this._outputColorSpace=Qe;let tt=0,Z=0,st=null,J=-1,ot=null,wt=new De,Ft=new De,Qt=null,Q=new ue(0),Rt=0,Bt=e.width,$t=e.height,Mt=1,Gt=null,Ce=null,Jt=new De(0,0,Bt,$t),le=new De(0,0,Bt,$t),ae=!1,lt=new Si,bt=new xo,xt=!1,Dt=!1,z=new we,ct=new F,nt=new De,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function yt(){return st===null?Mt:1}let D=n;function Kt(M,U){return e.getContext(M,U)}let jt,ne,pt,pe,Xt,ee,A,y,Y,ut,rt,St,Ct,K,it,Tt,Wt,L,j,ht,vt,At,Pt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),D===null){let U="webgl2";if(D=Kt(U,M),D===null)throw Kt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(M){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),se("WebGLRenderer: "+M.message),M}function ie(){jt=new T1(D),jt.init(),vt=new l2(D,jt),ne=new m1(D,jt,t,vt),pt=new a2(D,jt),ne.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),O=D.createFramebuffer(),V=D.createFramebuffer(),B=D.createFramebuffer(),pe=new C1(D),Xt=new qg,ee=new o2(D,jt,pt,Xt,ne,vt,pe),A=new w1(P),y=new R0(D),At=new d1(D,y),Y=new A1(D,y,pe,At),ut=new P1(D,Y,y,At,pe),L=new I1(D,ne,ee),it=new g1(Xt),rt=new Xg(P,A,jt,ne,At,it),St=new f2(P,Xt),Ct=new Zg,K=new t2(jt),Wt=new f1(P,A,pt,ut,p,l),Tt=new r2(P,ut,ne),Pt=new d2(D,pe,ne,pt),j=new p1(D,jt,pe),ht=new R1(D,jt,pe),pe.programs=rt.programs,P.capabilities=ne,P.extensions=jt,P.properties=Xt,P.renderLists=Ct,P.shadowMap=Tt,P.state=pt,P.info=pe}v!==yn&&(N=new D1(v,e.width,e.height,o,s,r));let ft=new _h(P,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M===void 0||M===Mt||(Mt=M,this.setSize(Bt,$t,!1))},this.getSize=function(M){return M.set(Bt,$t)},this.setSize=function(M,U,$=!0){if(ft.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=M,$t=U,e.width=Math.floor(M*Mt),e.height=Math.floor(U*Mt),$===!0&&(e.style.width=M+"px",e.style.height=U+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Bt*Mt,$t*Mt).floor()},this.setDrawingBufferSize=function(M,U,$){Bt=M,$t=U,Mt=$,e.width=Math.floor(M*$),e.height=Math.floor(U*$),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===yn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(wt)},this.getViewport=function(M){return M.copy(Jt)},this.setViewport=function(M,U,$,X){M.isVector4?Jt.set(M.x,M.y,M.z,M.w):Jt.set(M,U,$,X),pt.viewport(wt.copy(Jt).multiplyScalar(yt()).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,U,$,X){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,U,$,X),pt.scissor(Ft.copy(le).multiplyScalar(yt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(M){pt.setScissorTest(ae=M)},this.setOpaqueSort=function(M){Gt=M},this.setTransparentSort=function(M){Ce=M},this.getClearColor=function(M){return M.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,$=!0){let X=0;if(M){let q=!1;if(st!==null){let Et=st.texture.format;q=g.has(Et)}if(q){let Et=st.texture.type,Vt=m.has(Et),It=Wt.getClearColor(),Lt=Wt.getClearAlpha(),te=It.r,re=It.g,ge=It.b;Vt?(_[0]=te,_[1]=re,_[2]=ge,_[3]=Lt,D.clearBufferuiv(D.COLOR,0,_)):(T[0]=te,T[1]=re,T[2]=ge,T[3]=Lt,D.clearBufferiv(D.COLOR,0,T))}else X|=D.COLOR_BUFFER_BIT}U&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),W=M},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),N!==null&&N.dispose(),Wt.dispose(),Ct.dispose(),K.dispose(),ee.dispose(),Xt.dispose(),A.dispose(),ut.dispose(),Y.dispose(),At.dispose(),Pt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",rs),ft.removeEventListener("sessionend",ga),_n.stop()};function fe(M){M.preventDefault(),Rr("WebGLRenderer: Context Lost."),k=!0}function qt(){Rr("WebGLRenderer: Context Restored."),k=!1;let M=pe.autoReset,U=Tt.enabled,$=Tt.autoUpdate,X=Tt.needsUpdate,q=Tt.type;ie(),pe.autoReset=M,Tt.enabled=U,Tt.autoUpdate=$,Tt.needsUpdate=X,Tt.type=q}function Nt(M){se("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let U=M.target;U.removeEventListener("dispose",ce),Ue(U)}function Ue(M){un(M),Xt.remove(M)}function un(M){let U=Xt.get(M).programs;U!==void 0&&(U.forEach(function($){rt.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,$,X,q,Et){U===null&&(U=dt);let Vt=q.isMesh&&q.matrixWorld.determinantAffine()<0,It=va(M,U,$,X,q);pt.setMaterial(X,Vt);let Lt=$.index,te=1;if(X.wireframe===!0){if(Lt=Y.getWireframeAttribute($),Lt===void 0)return;te=2}let re=$.drawRange,ge=$.attributes.position,Yt=re.start*te,de=(re.start+re.count)*te;Et!==null&&(Yt=Math.max(Yt,Et.start*te),de=Math.min(de,(Et.start+Et.count)*te)),Lt!==null?(Yt=Math.max(Yt,0),de=Math.min(de,Lt.count)):ge!=null&&(Yt=Math.max(Yt,0),de=Math.min(de,ge.count));let Fe=de-Yt;if(Fe<0||Fe===1/0)return;At.setup(q,X,It,$,Lt);let Le,Ie=j;if(Lt!==null&&(Le=y.get(Lt),Ie=ht,Ie.setIndex(Le)),q.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*yt()),Ie.setMode(D.LINES)):Ie.setMode(D.TRIANGLES);else if(q.isLine){let Xe=X.linewidth;Xe===void 0&&(Xe=1),pt.setLineWidth(Xe*yt()),q.isLineSegments?Ie.setMode(D.LINES):q.isLineLoop?Ie.setMode(D.LINE_LOOP):Ie.setMode(D.LINE_STRIP)}else q.isPoints?Ie.setMode(D.POINTS):q.isSprite&&Ie.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Xe=q._multiDrawStarts,S=q._multiDrawCounts,C=q._multiDrawCount,I=Lt?y.get(Lt).bytesPerElement:1,G=Xt.get(X).currentProgram.getUniforms();for(let et=0;et<C;et++)G.setValue(D,"_gl_DrawID",et),Ie.render(Xe[et]/I,S[et])}else if(q.isInstancedMesh)Ie.renderInstances(Yt,Fe,q.count);else if($.isInstancedBufferGeometry){let Xe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,S=Math.min($.instanceCount,Xe);Ie.renderInstances(Yt,Fe,S)}else Ie.render(Yt,Fe)};function ma(M,U,$,X){W!==null&&M.isNodeMaterial&&W.setObject(X,M),xt===!0&&it.setState(M,$,!1),M.transparent===!0&&M.side===gn&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,ki(M,U,X),M.side=Ii,M.needsUpdate=!0,ki(M,U,X),M.side=gn):ki(M,U,X)}this.compile=function(M,U,$=null){$===null&&($=M),W!==null&&W.renderStart(M,U,$),E=K.get($),E.init(U),w.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),M!==$&&M.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),W!==null&&W.updateLights(E.state.lightsArray),Dt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Dt),xt===!0&&it.setGlobalState(this.clippingPlanes,U),W!==null&&Tt.render(E.state.shadowsArray,$,U);let X=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Vt=0;Vt<Et.length;Vt++){let It=Et[Vt];ma(It,$,U,q),X.add(It)}else ma(Et,$,U,q),X.add(Et)}),E=w.pop(),W!==null&&W.renderEnd(),X},this.compileAsync=function(M,U,$=null){let X=this.compile(M,U,$);return new Promise(q=>{function Et(){if(X.forEach(function(Vt){let Lt=Xt.get(Vt).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(Vt)}),X.size===0){q(M);return}setTimeout(Et,10)}jt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ss=null;function hr(M){ss&&ss(M)}function rs(){_n.stop()}function ga(){_n.start()}let _n=new Df;_n.setAnimationLoop(hr),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(M){ss=M,ft.setAnimationLoop(M),M===null?_n.stop():_n.start()},ft.addEventListener("sessionstart",rs),ft.addEventListener("sessionend",ga),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;W!==null&&W.renderStart(M,U);let $=ft.enabled===!0&&ft.isPresenting===!0,X=N!==null&&(st===null||$)&&N.begin(P,st);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,st),E=K.get(M,w.length),E.init(U),E.state.textureUnits=ee.getTextureUnits(),w.push(E),z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?bt.setFromArrayCamera(U):lt.setFromProjectionMatrix(z,Dn,U.reversedDepth),Dt=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Dt),R=Ct.get(M,x.length),R.init(),x.push(R),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Vt=P.xr.getDepthSensingMesh();Vt!==null&&as(Vt,U,-1/0,P.sortObjects)}as(M,U,0,P.sortObjects),R.finish(),W!==null&&W.updateLights(E.state.lightsArray),P.sortObjects===!0&&R.sort(Gt,Ce),mt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,mt&&Wt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let q=E.state.shadowsArray;if(Tt.render(q,M,U),xt===!0&&it.endShadows(),(X&&N.hasRenderPass())===!1){let Vt=R.opaque,It=R.transmissive;if(E.setupLights(),U.isArrayCamera){let Lt=U.cameras;if(It.length>0)for(let te=0,re=Lt.length;te<re;te++){let ge=Lt[te];si(Vt,It,M,ge)}mt&&Wt.render(M);for(let te=0,re=Lt.length;te<re;te++){let ge=Lt[te];xa(R,M,ge,ge.viewport)}}else It.length>0&&si(Vt,It,M,U),mt&&Wt.render(M),xa(R,M,U)}st!==null&&Z===0&&(ee.updateMultisampleRenderTarget(st),ee.updateRenderTargetMipmap(st)),X&&N.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),At.resetDefaultState(),J=-1,ot=null,w.pop(),w.length>0?(E=w[w.length-1],ee.setTextureUnits(E.state.textureUnits),xt===!0&&it.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,W!==null&&W.renderEnd()};function as(M,U,$,X){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Vt=U.isArrayCamera?bt:lt;if(!M.frustumCulled||M.intersectsFrustum(Vt)){X&&nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(z);let It=ut.update(M),Lt=M.material;Lt.visible&&R.push(M,It,Lt,$,nt.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Vt=U.isArrayCamera?bt:lt;if(!M.frustumCulled||M.intersectsFrustum(Vt)){let It=ut.update(M),Lt=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),nt.copy(M.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),nt.copy(It.boundingSphere.center)),nt.applyMatrix4(M.matrixWorld).applyMatrix4(z)),Array.isArray(Lt)){let te=It.groups;for(let re=0,ge=te.length;re<ge;re++){let Yt=te[re],de=Lt[Yt.materialIndex];de&&de.visible&&R.push(M,It,de,$,nt.z,Yt,U)}}else Lt.visible&&R.push(M,It,Lt,$,nt.z,null,U)}}}let Et=M.children;for(let Vt=0,It=Et.length;Vt<It;Vt++)as(Et[Vt],U,$,X)}function xa(M,U,$,X){let{opaque:q,transmissive:Et,transparent:Vt}=M;E.setupLightsView($),xt===!0&&it.setGlobalState(P.clippingPlanes,$),X&&pt.viewport(wt.copy(X)),q.length>0&&Sn(q,U,$),Et.length>0&&Sn(Et,U,$),Vt.length>0&&Sn(Vt,U,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function si(M,U,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Yt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Tn(1,1,{generateMipmaps:!0,type:Yt?zn:yn,minFilter:Qi,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Et=E.state.transmissionRenderTarget[X.id],Vt=X.viewport||wt;Et.setSize(Vt.z*P.transmissionResolutionScale,Vt.w*P.transmissionResolutionScale);let It=P.getRenderTarget(),Lt=P.getActiveCubeFace(),te=P.getActiveMipmapLevel();P.setRenderTarget(Et),P.getClearColor(Q),Rt=P.getClearAlpha(),Rt<1&&P.setClearColor(16777215,.5),P.clear(),mt&&Wt.render($);let re=P.toneMapping;P.toneMapping=Qn;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),xt===!0&&it.setGlobalState(P.clippingPlanes,X),Sn(M,$,X),ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let de=0,Fe=U.length;de<Fe;de++){let Le=U[de],{object:Ie,geometry:Xe,material:S,group:C}=Le;if(S.side===gn&&Ie.layers.test(X.layers)){let I=S.side;S.side=ln,S.needsUpdate=!0,ur(Ie,$,X,Xe,S,C),S.side=I,S.needsUpdate=!0,Yt=!0}}Yt===!0&&(ee.updateMultisampleRenderTarget(Et),ee.updateRenderTargetMipmap(Et))}P.setRenderTarget(It,Lt,te),P.setClearColor(Q,Rt),ge!==void 0&&(X.viewport=ge),P.toneMapping=re}function Sn(M,U,$){let X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Et=M.length;q<Et;q++){let Vt=M[q],{object:It,geometry:Lt,group:te}=Vt,re=Vt.material;re.allowOverride===!0&&X!==null&&(re=X),It.layers.test($.layers)&&ur(It,U,$,Lt,re,te)}}function ur(M,U,$,X,q,Et){W!==null&&q.isNodeMaterial&&W.setObject(M,q),M.onBeforeRender(P,U,$,X,q,Et),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(P,U,$,X,M,Et),q.transparent===!0&&q.side===gn&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,P.renderBufferDirect($,U,X,q,M,Et),q.side=Ii,q.needsUpdate=!0,P.renderBufferDirect($,U,X,q,M,Et),q.side=gn):P.renderBufferDirect($,U,X,q,M,Et),M.onAfterRender(P,U,$,X,q,Et)}function os(M){let U=0;for(let $ of M)$.texture!==null&&U++;return U}function ki(M,U,$){U.isScene!==!0&&(U=dt);let X=Xt.get(M),q=E.state.lights,Et=E.state.shadowsArray,Vt=q.state.version,It=rt.getParameters(M,q.state,Et,U,$,E.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(It),te=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let re=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=A.get(M.envMap||X.environment,re),X.envMapRotation=X.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,te===void 0&&(M.addEventListener("dispose",ce),te=new Map,X.programs=te,X.programVariants=new Map);let ge=te.get(Lt);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===Vt)return fr(M,It),ge}else It.uniforms=rt.getUniforms(M),W!==null&&M.isNodeMaterial&&W.build(M,$,It),M.onBeforeCompile(It,P),ge=rt.acquireProgram(It,Lt),te.set(Lt,ge),X.uniforms=It.uniforms;let Yt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Yt.clippingPlanes=it.uniform),fr(M,It),X.needsLights=Ma(M),X.lightsStateVersion=Vt,X.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.sunLights.value=q.state.sun,Yt.sunLightShadows.value=q.state.sunShadow,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.sunShadowMatrix.value=q.state.sunShadowMatrix,Yt.sunShadowCascade.value=q.state.sunShadowCascade,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=os(E.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function fn(M,U,$,X,q){let Et=Xt.get(M),Vt=Et.currentProgram.id+","+X+","+q,It=Et.programVariants.get(Vt);return It===void 0?(It=ki(M,U,$),Et.programVariants.set(Vt,It)):(Et.currentProgram=It,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=q),It}function _a(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=er.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function fr(M,U){let $=Xt.get(M);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function va(M,U,$,X,q){U.isScene!==!0&&(U=dt),ee.resetTextureUnits();let Et=U.fog,Vt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,It=st===null?P.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Me.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,te=A.get(X.envMap||Vt,Lt),re=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ge=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Yt=!!$.morphAttributes.position,de=!!$.morphAttributes.normal,Fe=!!$.morphAttributes.color,Le=Qn;X.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Le=P.toneMapping);let Ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Xe=Ie!==void 0?Ie.length:0,S=Xt.get(X),C=E.state.lights;if(xt===!0&&(Dt===!0||M!==ot)){let Ee=M===ot&&X.id===J;it.setState(X,M,Ee)}let I=!1,G=!1;X.version===S.__version?S.needsLights&&S.lightsStateVersion!==C.state.version||q.isBatchedMesh&&S.batching===!1||!q.isBatchedMesh&&S.batching===!0||q.isBatchedMesh&&S.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&S.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&S.instancing===!1||!q.isInstancedMesh&&S.instancing===!0||q.isSkinnedMesh&&S.skinning===!1||!q.isSkinnedMesh&&S.skinning===!0||q.isInstancedMesh&&S.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&S.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&S.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&S.instancingMorph===!1&&q.morphTexture!==null||S.envMap!==te||X.fog===!0&&S.fog!==Et||S.numClippingPlanes!==void 0&&(S.numClippingPlanes!==it.numPlanes||S.numIntersection!==it.numIntersection)||S.vertexAlphas!==re||S.vertexTangents!==ge||S.morphTargets!==Yt||S.morphNormals!==de||S.morphColors!==Fe||S.morphTargetsCount!==Xe||S.numLightProbeGrids!==os(E.state.lightProbeGridArray)?I=!0:(S.outputColorSpace!==It||S.toneMapping!==Le)&&(G=!0):(I=!0,S.__version=X.version);let et=S.currentProgram;(I===!0||G===!0)&&(et=G===!0?fn(X,U,q,It,Le):ki(X,U,q),W&&X.isNodeMaterial&&W.onUpdateProgram(X,et,S));let at=!1,_t=!1,Ut=!1,kt=et.getUniforms(),ye=S.uniforms;if(pt.useProgram(et.program)&&(at=!0,_t=!0,Ut=!0),X.id!==J&&(J=X.id,_t=!0),at||ot!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),kt.setValue(D,"projectionMatrix",M.projectionMatrix),kt.setValue(D,"viewMatrix",M.matrixWorldInverse);let Pe=kt.map.cameraPosition;Pe!==void 0&&Pe.setValue(D,ct.setFromMatrixPosition(M.matrixWorld)),ne.logarithmicDepthBuffer&&kt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&kt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),ot!==M&&(ot=M,_t=!0,Ut=!0)}if(S.needsLights&&(C.state.sunShadowMap.length>0&&kt.setValue(D,"sunShadowMap",C.state.sunShadowMap,ee),C.state.directionalShadowMap.length>0&&kt.setValue(D,"directionalShadowMap",C.state.directionalShadowMap,ee),C.state.spotShadowMap.length>0&&kt.setValue(D,"spotShadowMap",C.state.spotShadowMap,ee),C.state.pointShadowMap.length>0&&kt.setValue(D,"pointShadowMap",C.state.pointShadowMap,ee)),q.isSkinnedMesh){kt.setOptional(D,q,"bindMatrix"),kt.setOptional(D,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),kt.setValue(D,"boneTexture",Ee.boneTexture,ee))}q.isBatchedMesh&&(kt.setOptional(D,q,"batchingTexture"),kt.setValue(D,"batchingTexture",q._matricesTexture,ee),kt.setOptional(D,q,"batchingIdTexture"),kt.setValue(D,"batchingIdTexture",q._indirectTexture,ee),kt.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(D,"batchingColorTexture",q._colorsTexture,ee));let qe=$.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&L.update(q,$,et),(_t||S.receiveShadow!==q.receiveShadow)&&(S.receiveShadow=q.receiveShadow,kt.setValue(D,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(ye.envMapIntensity.value=U.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=m2()),_t){if(kt.setValue(D,"toneMappingExposure",P.toneMappingExposure),S.needsLights&&ya(ye,Ut),Et&&X.fog===!0&&St.refreshFogUniforms(ye,Et),St.refreshMaterialUniforms(ye,X,Mt,$t,E.state.transmissionRenderTarget[M.id]),S.needsLights&&S.numLightProbeGrids>0){let Ee=b,Pe=0;for(let dn of E.state.lightProbeGridArray)dn.texture!==null&&(Ee.textures[Pe]=dn.texture,Ee.min[Pe]=dn.boundingBox.min,Ee.max[Pe]=dn.boundingBox.max,Ee.resolution[Pe]=dn.resolution,Ee.intensity[Pe]=dn.intensity,Pe++);for(let dn in Ee)Ee[dn].length=Pe;ye.probesSH.value=Ee.textures,ye.probesMin.value=Ee.min,ye.probesMax.value=Ee.max,ye.probesResolution.value=Ee.resolution,ye.probesIntensity.value=Ee.intensity}er.upload(D,_a(S),ye,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(er.upload(D,_a(S),ye,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&kt.setValue(D,"center",q.center),kt.setValue(D,"modelViewMatrix",q.modelViewMatrix),kt.setValue(D,"normalMatrix",q.normalMatrix),kt.setValue(D,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ee=X.uniformsGroups;for(let Pe=0,dn=Ee.length;Pe<dn;Pe++){let gi=Ee[Pe];Pt.update(gi,et),Pt.bind(gi,et)}}return et}function ya(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ma(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(M,U,$){let X=Xt.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(M.texture).__webglTexture=U,Xt.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let $=Xt.get(M);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,$=0){st=M,tt=U,Z=$;let X=null,q=!1,Et=!1;if(M){let It=Xt.get(M);if(It.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(D.FRAMEBUFFER,It.__webglFramebuffer),wt.copy(M.viewport),Ft.copy(M.scissor),Qt=M.scissorTest,pt.viewport(wt),pt.scissor(Ft),pt.setScissorTest(Qt),J=-1;return}else if(It.__webglFramebuffer===void 0)ee.setupRenderTarget(M);else if(It.__hasExternalTextures)ee.rebindTextures(M,Xt.get(M.texture).__webglTexture,Xt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let re=M.depthTexture;if(It.__boundDepthTexture!==re){if(re!==null&&Xt.has(re)&&(M.width!==re.image.width||M.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(M)}}let Lt=M.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let te=Xt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(te[U])?X=te[U][$]:X=te[U],q=!0):M.samples>0&&ee.useMultisampledRTT(M)===!1?X=Xt.get(M).__webglMultisampledFramebuffer:Array.isArray(te)?X=te[$]:X=te,wt.copy(M.viewport),Ft.copy(M.scissor),Qt=M.scissorTest}else wt.copy(Jt).multiplyScalar(Mt).round(),Ft.copy(le).multiplyScalar(Mt).round(),Qt=ae;if($!==0&&(X=O),pt.bindFramebuffer(D.FRAMEBUFFER,X)&&pt.drawBuffers(M,X),pt.viewport(wt),pt.scissor(Ft),pt.setScissorTest(Qt),q){let It=Xt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,It.__webglTexture,$)}else if(Et){let It=U;for(let Lt=0;Lt<M.textures.length;Lt++){let te=Xt.get(M.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,te.__webglTexture,$,It)}}else if(M!==null&&$!==0){let It=Xt.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,$)}J=-1};function zi(M){let U=Xt.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=ne.textureFormatReadable(M.format),U.__typeReadable=ne.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,$,X,q,Et,Vt,It=0){if(!(M&&M.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Vt!==void 0&&(Lt=Lt[Vt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let te=pt.getBoundFramebuffer(D.READ_FRAMEBUFFER);pt.bindFramebuffer(D.READ_FRAMEBUFFER,Lt);try{let re=M.textures[It],ge=re.format,Yt=re.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let de=zi(re);if(de.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-X&&$>=0&&$<=M.height-q&&D.readPixels(U,$,X,q,vt.convert(ge),vt.convert(Yt),Et)}finally{pt.bindFramebuffer(D.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(M,U,$,X,q,Et,Vt,It=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Vt!==void 0&&(Lt=Lt[Vt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(U>=0&&U<=M.width-X&&$>=0&&$<=M.height-q){let te=pt.getBoundFramebuffer(D.READ_FRAMEBUFFER);pt.bindFramebuffer(D.READ_FRAMEBUFFER,Lt);let re=M.textures[It],ge=re.format,Yt=re.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let de=zi(re);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.bufferData(D.PIXEL_PACK_BUFFER,Et.byteLength,D.STREAM_READ),D.readPixels(U,$,X,q,vt.convert(ge),vt.convert(Yt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(D.READ_FRAMEBUFFER,te);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ju(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Et),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Fe),D.deleteSync(Le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,$=0){let X=Math.pow(2,-$),q=Math.floor(M.image.width*X),Et=Math.floor(M.image.height*X),Vt=U!==null?U.x:0,It=U!==null?U.y:0;ee.setTexture2D(M,0),pt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Vt,It,q,Et),pt.unbindTexture()},this.copyTextureToTexture=function(M,U,$=null,X=null,q=0,Et=0){let Vt,It,Lt,te,re,ge,Yt,de,Fe,Le=M.isCompressedTexture?M.mipmaps[Et]:M.image;if($!==null)Vt=$.max.x-$.min.x,It=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,te=$.min.x,re=$.min.y,ge=$.isBox3?$.min.z:0;else{let kt=Math.pow(2,-q);Vt=Math.floor(M.width*kt),It=Math.floor(M.height*kt),M.isDataArrayTexture?Lt=Le.depth:M.isData3DTexture?Lt=Math.floor(Le.depth*kt):Lt=1,te=0,re=0,ge=0}X!==null?(Yt=X.x,de=X.y,Fe=X.z):(Yt=0,de=0,Fe=0);let Ie=vt.convert(U.format),Xe=vt.convert(U.type),S;U.isData3DTexture?(ee.setTexture3D(U,0),S=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ee.setTexture2DArray(U,0),S=D.TEXTURE_2D_ARRAY):(ee.setTexture2D(U,0),S=D.TEXTURE_2D),pt.activeTexture(D.TEXTURE0),pt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let C=pt.getParameter(D.UNPACK_ROW_LENGTH),I=pt.getParameter(D.UNPACK_IMAGE_HEIGHT),G=pt.getParameter(D.UNPACK_SKIP_PIXELS),et=pt.getParameter(D.UNPACK_SKIP_ROWS),at=pt.getParameter(D.UNPACK_SKIP_IMAGES);pt.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,te),pt.pixelStorei(D.UNPACK_SKIP_ROWS,re),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,ge);let _t=M.isDataArrayTexture||M.isData3DTexture,Ut=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let kt=Xt.get(M),ye=Xt.get(U),qe=Xt.get(kt.__renderTarget),Ee=Xt.get(ye.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,qe.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Pe=0;Pe<Lt;Pe++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.get(M).__webglTexture,q,ge+Pe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.get(U).__webglTexture,Et,Fe+Pe)),D.blitFramebuffer(te,re,te+Vt,re+It,Yt,de,Yt+Vt,de+It,D.DEPTH_BUFFER_BIT,D.NEAREST);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Xt.has(M)){let kt=Xt.get(M),ye=Xt.get(U);pt.bindFramebuffer(D.READ_FRAMEBUFFER,V),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let qe=0;qe<Lt;qe++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,q,ge+qe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,q),Ut?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,Et,Fe+qe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,Et),q!==0?D.blitFramebuffer(te,re,te+Vt,re+It,Yt,de,Yt+Vt,de+It,D.COLOR_BUFFER_BIT,D.NEAREST):Ut?D.copyTexSubImage3D(S,Et,Yt,de,Fe+qe,te,re,Vt,It):D.copyTexSubImage2D(S,Et,Yt,de,te,re,Vt,It);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ut?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(S,Et,Yt,de,Fe,Vt,It,Lt,Ie,Xe,Le.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(S,Et,Yt,de,Fe,Le.width,Le.height,Lt,Ie,Le.data):D.texSubImage3D(S,Et,Yt,de,Fe,Vt,It,Lt,Ie,Xe,Le):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Et,Yt,de,Vt,It,Ie,Xe,Le.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Et,Yt,de,Le.width,Le.height,Ie,Le.data):D.texSubImage2D(D.TEXTURE_2D,Et,Yt,de,Vt,It,Ie,Xe,Le);pt.pixelStorei(D.UNPACK_ROW_LENGTH,C),pt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,I),pt.pixelStorei(D.UNPACK_SKIP_PIXELS,G),pt.pixelStorei(D.UNPACK_SKIP_ROWS,et),pt.pixelStorei(D.UNPACK_SKIP_IMAGES,at),Et===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(S),pt.unbindTexture()},this.initRenderTarget=function(M){Xt.get(M).__webglFramebuffer===void 0&&ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ee.setTextureCube(M,0):M.isData3DTexture?ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ee.setTexture2DArray(M,0):ee.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){tt=0,Z=0,st=null,pt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var sr=[{n:"setia",path:[[-.7,8.11],[1.31,9.23],[3.29,9.81],[5.6,9.99],[8.08,10.17],[11.21,10.37],[12.7,10.58],[13.77,11.16],[14.35,10.22],[14.68,9.23],[14.68,7.91],[14.31,5.93],[13.98,4.65],[11.38,5.14],[8.57,5.69],[5.6,6.25],[5.27,5.19],[4.86,3.38],[6.43,3.05],[7.09,4.25],[8.98,3.85]],base:[9.92,2.34],block:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],b:[[1.42,-.46,.13,.13,-79,.52,0],[1.56,-.45,.12,.12,-90,.52,0],[1.69,-.44,.14,.12,-90,.52,0],[1.83,-.43,.16,.12,-90,.52,0],[1.96,-.43,.16,.12,-90,.52,0],[2.11,-.43,.17,.14,-90,.52,0],[2.4,-.41,.25,.13,-69,.52,0],[2.53,-.39,.3,.13,-72,.52,0],[2.67,-.37,.34,.13,-72,.52,0],[2.8,-.34,.38,.13,-72,.52,0],[2.93,-.3,.4,.13,-72,.52,0],[3.06,-.26,.4,.13,-72,.52,0],[3.22,-.21,.4,.19,-72,.52,0],[14.04,-.25,.42,.17,-90,.52,0],[14.22,-.24,.43,.17,-85,.52,0],[14.15,.36,.62,.19,-90,.52,0],[14.37,.38,.24,.57,-3,.52,0],[14.82,.39,.52,.21,-90,.52,0],[14.63,.45,.4,.16,-90,.52,0],[14.52,-.27,.41,.17,-84,.52,0],[14.7,-.17,.34,.2,-84,.52,0],[14.99,-.21,.47,.2,-86,.52,0],[15.17,-.19,.32,.16,-90,.52,0],[-.43,.12,.43,.15,-90,.52,0],[-.22,.11,.39,.13,-84,.52,0],[-.08,.13,.4,.13,-85,.52,0],[.05,.14,.39,.13,-86,.52,0],[.18,.15,.4,.13,-86,.52,0],[.32,.16,.39,.13,-86,.52,0],[.45,.17,.39,.13,-86,.52,0],[.58,.18,.39,.13,-84,.52,0],[.77,.2,.4,.23,-84,.52,0],[1.43,.22,.4,.27,-85,.52,0],[1.63,.24,.39,.13,-86,.52,0],[1.77,.26,.39,.13,-86,.52,0],[1.91,.26,.4,.15,-86,.52,0],[2.26,.34,.4,.13,-72,.52,0],[2.39,.39,.42,.13,-72,.52,0],[2.52,.43,.4,.13,-72,.52,0],[2.65,.47,.4,.13,-72,.52,0],[2.78,.51,.4,.13,-72,.52,0],[2.9,.55,.4,.13,-72,.52,0],[3.03,.6,.4,.13,-72,.52,0],[3.16,.64,.4,.13,-72,.52,0],[15.47,.42,.46,.05,-90,.52,0],[15.29,.42,.39,.22,-90,.52,0],[15.08,.44,.16,.39,-3,.52,0],[-.47,.66,.4,.08,-90,.52,0],[-.26,.66,.39,.13,-84,.52,0],[-.12,.67,.4,.13,-85,.52,0],[.01,.68,.39,.13,-84,.52,0],[.15,.69,.39,.14,-85,.52,0],[.28,.7,.39,.13,-86,.52,0],[.41,.71,.4,.13,-86,.52,0],[.55,.72,.39,.13,-86,.52,0],[.72,.74,.4,.21,-85,.52,0],[1.45,.78,.4,.18,-85,.52,0],[1.61,.79,.39,.13,-85,.52,0],[1.74,.8,.39,.14,-85,.52,0],[1.89,.81,.39,.15,-85,.52,0],[2.18,.88,.4,.13,-72,.52,0],[2.31,.93,.4,.13,-72,.52,0],[2.44,.97,.4,.13,-72,.52,0],[2.57,1.02,.4,.13,-72,.52,0],[2.7,1.06,.4,.13,-72,.52,0],[2.82,1.1,.4,.13,-72,.52,0],[2.95,1.14,.4,.13,-72,.52,0],[3.08,1.18,.4,.13,-72,.52,0],[3.21,1.23,.4,.13,-72,.52,0],[3.33,1.27,.4,.13,-72,.52,0],[14.86,1.31,.39,.19,-90,.52,0],[15.05,1.31,.39,.17,-90,.52,0],[15.33,1.31,.39,.17,-90,.52,0],[15.46,1.31,.39,.07,-90,.52,0],[14.38,1.33,.39,.19,-90,.52,0],[14.57,1.33,.39,.17,-90,.52,0],[-.45,1.45,.39,.12,-90,.52,0],[-.32,1.46,.39,.13,-86,.52,0],[-.19,1.47,.39,.13,-85,.52,0],[-.05,1.48,.4,.13,-85,.52,0],[.08,1.49,.4,.13,-87,.52,0],[.21,1.5,.39,.13,-87,.52,0],[.35,1.51,.39,.13,-86,.52,0],[.48,1.52,.39,.13,-86,.52,0],[.63,1.53,.4,.15,-85,.52,0],[1.39,1.58,.39,.13,-86,.52,0],[1.53,1.58,.39,.13,-85,.52,0],[1.67,1.6,.39,.15,-86,.52,0],[2.01,1.7,.4,.13,-72,.52,0],[2.14,1.75,.4,.13,-72,.52,0],[2.27,1.79,.4,.13,-72,.52,0],[2.4,1.83,.4,.13,-72,.52,0],[2.52,1.87,.4,.13,-72,.52,0],[2.65,1.92,.4,.13,-72,.52,0],[2.78,1.96,.4,.13,-72,.52,0],[2.9,2,.4,.13,-72,.52,0],[3.03,2.05,.4,.13,-72,.52,0],[3.16,2.09,.4,.13,-72,.52,0],[3.29,2.13,.4,.13,-72,.52,0],[3.43,2.18,.4,.15,-72,.52,0],[15.43,1.89,.48,.13,-90,.52,0],[15.2,1.93,.19,.48,-13,.52,0],[15.02,1.97,.19,.49,-12,.52,0],[14.74,2.03,.19,.49,-11,.52,0],[14.51,2.07,.28,.51,-12,.52,0],[-.47,1.97,.39,.09,-90,.52,0],[-.35,1.99,.39,.12,-90,.52,0],[-.21,1.99,.39,.13,-86,.52,0],[.06,2.01,.39,.13,-87,.52,0],[-.08,2.02,.38,.13,-86,.52,0],[.32,2.03,.4,.13,-85,.52,0],[.19,2.03,.38,.13,-87,.52,0],[.46,2.04,.4,.13,-85,.52,0],[.6,2.06,.4,.15,-86,.52,0],[1.49,2.12,.42,.13,-85,.52,0],[1.35,2.12,.4,.13,-85,.52,0],[1.62,2.13,.41,.13,-85,.52,0],[1.94,2.24,.4,.13,-72,.52,0],[2.06,2.28,.4,.13,-71,.52,0],[2.19,2.33,.4,.13,-72,.52,0],[2.32,2.37,.4,.13,-72,.52,0],[2.45,2.41,.4,.13,-72,.52,0],[2.58,2.46,.4,.13,-72,.52,0],[2.7,2.5,.4,.13,-72,.52,0],[2.83,2.54,.39,.13,-72,.52,0],[2.96,2.59,.4,.13,-72,.52,0],[3.09,2.62,.41,.13,-72,.52,0],[3.22,2.67,.41,.13,-72,.52,0],[3.34,2.71,.41,.13,-72,.52,0],[3.48,2.75,.41,.15,-72,.52,0],[3.64,2.81,.4,.18,-72,.52,0],[15.39,2.83,.19,.49,-10,.52,0],[15.2,2.86,.19,.49,-11,.52,0],[15.43,3.33,.49,.14,-90,.52,0],[15.28,3.36,.19,.51,-11,.52,0],[-.28,2.82,.39,.13,-86,.52,0],[-.14,2.83,.39,.13,-86,.52,0],[-.01,2.84,.4,.12,-90,.52,0],[.12,2.85,.4,.13,-85,.52,0],[.26,2.86,.39,.13,-85,.52,0],[.4,2.87,.39,.13,-85,.52,0],[.54,2.88,.39,.15,-86,.52,0],[14.94,2.93,.24,.49,-11,.52,0],[14.68,2.97,.27,.49,-10,.52,0],[15.02,3.43,.19,.49,-11,.52,0],[14.83,3.47,.19,.49,-10,.52,0],[1.3,2.94,.4,.13,-84,.52,0],[1.43,2.95,.4,.13,-85,.52,0],[1.57,2.96,.4,.13,-85,.52,0],[1.84,3.06,.4,.13,-72,.52,0],[1.97,3.11,.4,.13,-71,.52,0],[2.09,3.15,.4,.13,-72,.52,0],[2.22,3.2,.4,.13,-72,.52,0],[2.35,3.25,.4,.13,-72,.52,0],[2.48,3.29,.4,.13,-70,.52,0],[2.6,3.33,.4,.13,-71,.52,0],[2.73,3.38,.4,.13,-72,.52,0],[-.04,3.37,.4,.13,-85,.52,0],[.16,3.38,.41,.26,-85,.52,0],[.36,3.4,.4,.13,-85,.52,0],[.51,3.41,.39,.15,-86,.52,0],[-.42,3.48,.44,.19,-90,.52,0],[-.5,3.72,.12,.12,-45,.52,0],[2.97,3.46,.4,.14,-70,.52,0],[3.1,3.5,.4,.13,-70,.52,0],[3.23,3.54,.4,.13,-72,.52,0],[3.36,3.59,.4,.13,-72,.52,0],[3.48,3.63,.4,.13,-72,.52,0],[3.61,3.67,.4,.13,-72,.52,0],[3.76,3.72,.4,.17,-72,.52,0],[1.28,3.48,.35,.23,-72,.52,0],[1.46,3.51,.4,.13,-72,.52,0],[1.59,3.56,.4,.13,-72,.52,0],[1.72,3.6,.4,.13,-72,.52,0],[1.85,3.64,.4,.13,-72,.52,0],[1.98,3.69,.4,.13,-72,.52,0],[2.1,3.73,.4,.13,-72,.52,0],[2.23,3.77,.4,.13,-71,.52,0],[2.36,3.82,.4,.13,-72,.52,0],[2.49,3.86,.4,.13,-70,.52,0],[2.73,3.94,.4,.14,-72,.52,0],[2.87,3.98,.4,.13,-72,.52,0],[3,4.02,.4,.13,-72,.52,0],[3.12,4.07,.4,.13,-72,.52,0],[3.25,4.11,.4,.13,-72,.52,0],[3.38,4.15,.4,.13,-72,.52,0],[3.51,4.2,.4,.13,-71,.52,0],[3.63,4.24,.4,.13,-72,.52,0],[3.76,4.28,.4,.13,-72,.52,0],[3.89,4.33,.4,.13,-72,.52,0],[4.02,4.37,.4,.13,-72,.52,0],[14.92,4.45,.44,.57,-9,.52,0],[15.07,5.04,.34,.63,-9,.52,0],[1.23,4.37,.38,.41,-69,.52,0],[1.5,4.47,.37,.15,-70,.52,0],[1.64,4.52,.37,.14,-70,.52,0],[1.77,4.57,.37,.15,-70,.52,0],[1.91,4.62,.37,.14,-70,.52,0],[2.05,4.67,.37,.15,-71,.52,0],[2.19,4.72,.37,.14,-72,.52,0],[2.33,4.77,.37,.14,-70,.52,0],[2.47,4.82,.37,.15,-70,.52,0],[2.61,4.87,.38,.15,-70,.52,0],[2.75,4.92,.38,.14,-70,.52,0],[2.89,4.97,.38,.15,-70,.52,0],[1.28,4.94,.33,.25,-72,.52,0],[1.48,5.01,.33,.14,-72,.52,0],[1.62,5.05,.33,.14,-72,.52,0],[1.76,5.1,.34,.14,-70,.52,0],[1.89,5.15,.33,.15,-70,.52,0],[2.04,5.2,.33,.14,-72,.52,0],[2.18,5.25,.34,.14,-70,.52,0],[2.31,5.29,.34,.14,-72,.52,0],[2.45,5.34,.33,.14,-72,.52,0],[2.59,5.39,.33,.14,-70,.52,0],[2.74,5.43,.35,.15,-70,.52,0],[15.43,5,.4,.13,-90,.52,0],[3.14,5.06,.33,.15,-72,.52,0],[3.28,5.11,.33,.14,-72,.52,0],[3.42,5.15,.33,.14,-72,.52,0],[3.57,5.2,.33,.14,-72,.52,0],[3.7,5.25,.33,.14,-72,.52,0],[3.84,5.3,.34,.14,-72,.52,0],[3.98,5.34,.34,.14,-72,.52,0],[4.13,5.39,.33,.14,-72,.52,0],[2.98,5.54,.34,.16,-72,.52,0],[3.12,5.58,.34,.14,-73,.52,0],[3.27,5.63,.33,.14,-72,.52,0],[3.41,5.67,.34,.14,-72,.52,0],[3.55,5.72,.33,.14,-72,.52,0],[3.69,5.76,.34,.14,-73,.52,0],[3.83,5.8,.34,.14,-72,.52,0],[3.97,5.85,.34,.14,-72,.52,0],[4.11,5.89,.33,.14,-72,.52,0],[4.25,5.94,.34,.14,-72,.52,0],[.91,5.87,.33,.14,-63,.52,0],[1.04,5.93,.33,.14,-63,.52,0],[1.17,6,.33,.14,-63,.52,0],[1.3,6.07,.33,.14,-63,.52,0],[1.44,6.13,.33,.14,-63,.52,0],[1.57,6.2,.33,.14,-63,.52,0],[1.7,6.26,.33,.14,-63,.52,0],[1.83,6.33,.33,.14,-63,.52,0],[1.96,6.4,.33,.14,-63,.52,0],[2.1,6.46,.33,.14,-63,.52,0],[2.23,6.53,.33,.14,-63,.52,0],[15.44,6.16,.53,.1,-90,.52,0],[.51,6.36,.52,.25,-63,.52,0],[.73,6.37,.33,.14,-63,.52,0],[.87,6.43,.33,.14,-63,.52,0],[1,6.5,.33,.14,-63,.52,0],[1.13,6.56,.33,.14,-63,.52,0],[1.26,6.63,.33,.14,-63,.52,0],[1.4,6.69,.33,.14,-63,.52,0],[1.53,6.76,.33,.14,-63,.52,0],[1.66,6.82,.33,.14,-63,.52,0],[1.8,6.89,.33,.14,-65,.52,0],[1.93,6.95,.34,.14,-65,.52,0],[2.06,7.02,.33,.14,-63,.52,0],[15.1,6.38,.18,.26,-90,.52,0],[-.47,6.58,.17,.09,-90,.52,0],[-.44,6.73,.32,.13,-53,.52,0],[-.35,6.82,.34,.13,-52,.52,0],[-.21,6.94,.34,.23,-52,.52,0],[2.64,6.66,.34,.14,-74,.52,0],[2.79,6.7,.34,.14,-75,.52,0],[2.93,6.73,.34,.14,-74,.52,0],[3.07,6.77,.34,.14,-75,.52,0],[3.21,6.81,.33,.14,-76,.52,0],[3.36,6.85,.34,.14,-75,.52,0],[3.5,6.89,.34,.14,-74,.52,0],[3.64,6.93,.33,.14,-75,.52,0],[3.78,6.97,.34,.15,-75,.52,0],[3.92,7.01,.34,.15,-75,.52,0],[4.07,7.05,.34,.14,-74,.52,0],[.16,7.12,.36,.14,-63,.52,0],[.28,7.18,.36,.13,-63,.52,0],[.4,7.24,.36,.14,-63,.52,0],[.52,7.3,.36,.13,-63,.52,0],[.65,7.36,.36,.13,-63,.52,0],[.77,7.42,.35,.13,-63,.52,0],[.89,7.49,.35,.14,-63,.52,0],[1.01,7.55,.35,.13,-63,.52,0],[1.14,7.61,.35,.13,-63,.52,0],[1.26,7.67,.35,.13,-63,.52,0],[1.38,7.73,.35,.14,-63,.52,0],[1.5,7.79,.36,.13,-63,.52,0],[1.62,7.85,.35,.14,-63,.52,0],[1.74,7.92,.36,.13,-63,.52,0],[2.55,7.18,.33,.14,-76,.52,0],[2.69,7.22,.34,.14,-76,.52,0],[2.83,7.26,.33,.14,-76,.52,0],[2.98,7.3,.34,.14,-75,.52,0],[3.12,7.34,.33,.15,-75,.52,0],[3.27,7.37,.35,.14,-76,.52,0],[3.41,7.41,.35,.14,-76,.52,0],[3.55,7.44,.35,.14,-75,.52,0],[3.69,7.49,.33,.14,-75,.52,0],[3.84,7.52,.34,.14,-75,.52,0],[3.98,7.56,.34,.14,-76,.52,0],[-.1,7.53,.31,.13,-63,.52,0],[.02,7.58,.31,.13,-63,.52,0],[.14,7.65,.31,.13,-63,.52,0],[.26,7.7,.31,.13,-63,.52,0],[.39,7.77,.31,.13,-63,.52,0],[.51,7.83,.31,.13,-63,.52,0],[.63,7.89,.31,.13,-63,.52,0],[.75,7.95,.31,.13,-63,.52,0],[.88,8.01,.31,.13,-63,.52,0],[1,8.07,.31,.13,-63,.52,0],[1.12,8.14,.31,.13,-63,.52,0],[1.24,8.19,.31,.13,-63,.52,0],[1.37,8.26,.31,.13,-63,.52,0],[1.49,8.31,.31,.13,-63,.52,0],[1.61,8.37,.31,.14,-63,.52,0],[2.17,8.06,.34,.14,-75,.52,0],[2.3,8.1,.33,.13,-76,.52,0],[2.43,8.13,.34,.14,-73,.52,0],[2.57,8.17,.34,.14,-74,.52,0],[2.7,8.2,.34,.13,-76,.52,0],[2.83,8.24,.34,.14,-74,.52,0],[2.96,8.27,.34,.13,-76,.52,0],[3.09,8.31,.34,.13,-76,.52,0],[3.23,8.34,.33,.13,-75,.52,0],[3.36,8.38,.34,.13,-76,.52,0],[3.49,8.41,.33,.13,-76,.52,0],[3.62,8.45,.34,.13,-76,.52,0],[3.82,8.5,.34,.27,-75,.52,0],[2.02,8.53,.31,.14,-74,.52,0],[2.15,8.56,.31,.13,-76,.52,0],[2.28,8.6,.3,.13,-76,.52,0],[2.42,8.63,.31,.13,-76,.52,0],[2.55,8.67,.31,.14,-75,.52,0],[2.68,8.7,.31,.13,-75,.52,0],[2.81,8.73,.31,.14,-75,.52,0],[2.94,8.77,.31,.13,-74,.52,0],[3.08,8.8,.31,.13,-76,.52,0],[3.21,8.84,.31,.13,-76,.52,0],[3.34,8.87,.31,.13,-74,.52,0],[3.47,8.91,.31,.14,-74,.52,0],[3.66,8.96,.31,.26,-73,.52,0],[-.16,10.72,1.39,.44,-46,1.6,2],[14.95,11.39,.12,.11,-90,.52,0],[15.08,11.39,.12,.11,-90,.52,0],[15.19,11.39,.12,.11,-90,.52,0],[15.32,11.39,.12,.09,-90,.52,0],[15.44,11.39,.12,.11,-90,.52,0],[5.22,1.59,2.76,.56,79,.95,1],[5.97,1.46,2.92,.56,80,.95,1],[5.8,4.32,1.78,.49,77,.95,1],[6.5,4.2,1.93,.53,78,.95,1],[6.34,5.53,1.37,.46,-12,.95,1],[7.45,.08,2.19,.45,-11,.95,1],[9.56,-.36,1.92,.45,-11,.95,1],[7.54,.9,1.94,.49,-12,.95,1],[9.71,.45,2.12,.49,-11,.95,1],[7.21,2.77,2.14,.46,79,.95,1],[7.95,2.72,2.25,.46,79,.95,1],[11.43,.68,2.23,.56,80,.95,1],[12.18,.61,2.27,.53,78,.95,1],[11.94,3.09,1.93,.46,79,.95,1],[12.7,2.95,2.01,.53,76,.95,1],[8.24,4.37,1.95,.49,-12,.95,1],[10.42,3.91,2.02,.53,-12,.95,1],[8.42,5.17,2.1,.53,-10,.95,1],[10.61,4.74,2.07,.53,-11,.95,1],[12.56,4.28,1.23,.53,-11,.95,1],[2.14,10.49,1.11,.4,-10,.95,1]],p:[[.52,2,.06,-.5,.9,-.45,.9,-.5],[.52,2,15.22,4.17,15.35,4.6,15.48,4.58,15.48,4.22,15.38,4.15],[.52,2,-.5,7.1,-.5,7.52,-.38,7.55,-.25,7.25],[1.6,2,-.5,9.03,-.48,9.45,.28,9.84,.57,9.92,.65,9.63,.26,9.63,.19,9.35],[1.25,1,8.65,1.31,10.19,1.12,10.88,1.35,11.08,3.05,10.39,3.38,9.23,3.54]],t:[6.53,7.48,10.45,9.55,7.88,8.44,10.14,9.15,13.95,9.83,9.61,6.38,7.93,8.13,13.78,8.82,11.41,7.81,8.47,8.9,11.89,9.64,11.62,7.99,9.51,7.76,13.16,9.73,.29,4.1,2.42,3.56,11.56,7.53,7.5,8.54,5.55,8.14,9.26,8.32,11,9.43,14.89,5.83,5.31,7.63,7.88,7.37,12.14,8.49,7.07,7.38,10.02,7.7,12.22,9.81,8.65,9.07,9,8.08,11.67,6.25,5.65,6.58,3.18,10.65,8.44,7.19,14.39,9.17,8.09,7.32,12.65,9.64,5.65,7.52,10.96,8.03,12.22,8.06,8.94,5.9,14.05,9.53,5.82,7.27,9.38,8.56,6.23,7.53,12.22,7.01,.65,4.28,2.39,2.14,-.14,9.05,12.2,9.2,6.69,7.83,13.12,7.83,-.02,5.87,7.5,8.87,10.34,8.92,8.34,7.88,10.3,6.39,6.11,9.17,10.32,7.98,10.17,5.7,12.96,7.37,11.01,5.97,.49,5.14,11.36,5.44,10.67,9.28,8.23,9.13,3.74,10.3,11.03,9.91,6.21,6.53,13.88,5.88,5.06,9.55,14,10.19,13.29,8.41,10.11,5.9,7.17,8.37,11.11,8.56,11.39,8.57,7.27,7.53,11.81,5.82,7.19,6.26,8.26,7.66,12.28,6.33,8.77,8.09,4.46,10.52,9.07,7.9,12.43,7.02,14.84,4.93,7.91,6.03,15.24,2.52,12.7,6.26,6.92,9.26,9.36,9,8.16,8.42,8.47,7.62,13.19,7.25,5.57,6.94,13.55,5.11,13.31,6.63,12.73,8.98,8.74,6.91,12.93,7.85,8.46,6.99,8.16,6.51,-.29,5.29,10.35,9.89,10.8,5.64,5.67,7.85,12.14,6.71,10.54,6.39,11.69,8.59,13.64,9.18,.09,6.91,5.01,9.2,13.83,8.59,11.87,8.44,6.06,7.37,11.56,5.29,12.91,8.87,13.45,-.19,13.06,7.57,12.86,8.61,12.55,7.43,10.04,8.09,5.93,8.87,7.53,7.86,7.63,9.59,6.48,8.39,12.7,6.68,12.78,8.41,9.61,8.29,12.55,5.22,13.52,9.58,14.1,1.22,13.65,4.86,11.28,5.65,5.78,9.12,10.09,6.21,12.1,5.78,13.77,5.06,-.42,5.55,10.73,9.84,13.78,9.64,11.36,6.28,9.79,7.73,15.35,-.27,13.75,7.9,6.63,9.51,5.88,9.45,6.72,8.62,13.09,5.62,10.96,9]},{n:"seri",path:[[11.41,-.7],[13.36,.49],[14.54,1.23],[14.54,2.47],[14.1,3.46],[13.19,5.19],[12.78,7.25],[12.5,9.4],[12.27,10.91],[11.05,11.05],[8.74,10.77],[6.26,10.63],[3.33,10.47],[3.36,8.9],[3.46,7.58],[3.49,6.59],[3.82,6.26],[4.86,6.23],[4.86,5.01],[3.29,4.89],[2.8,5.14],[2.16,5.93],[2.02,7.91],[1.97,10.06],[1.48,10.55]],base:[.41,10.06],block:[[10,1],[0,9],[1,9],[0,10]],b:[[13.03,-.47,.09,.14,-90,.52,0],[13.17,-.46,.18,.14,-63,.52,0],[13.31,-.42,.25,.14,-63,.52,0],[13.44,-.39,.33,.13,-61,.52,0],[13.56,-.33,.33,.13,-61,.52,0],[13.68,-.26,.33,.13,-63,.52,0],[13.8,-.2,.33,.13,-60,.52,0],[14.22,-.46,.17,.13,-63,.52,0],[14.35,-.42,.25,.13,-60,.52,0],[14.49,-.39,.32,.13,-61,.52,0],[14.61,-.33,.33,.13,-62,.52,0],[14.73,-.27,.33,.13,-61,.52,0],[14.85,-.2,.33,.13,-61,.52,0],[14.97,-.14,.33,.13,-63,.52,0],[14.02,-.07,.33,.13,-63,.52,0],[14.14,-.01,.33,.13,-61,.52,0],[14.26,.05,.33,.13,-62,.52,0],[14.37,.12,.33,.13,-62,.52,0],[14.49,.18,.33,.13,-61,.52,0],[14.61,.25,.33,.13,-61,.52,0],[14.73,.31,.33,.13,-61,.52,0],[9.09,2.44,.39,.13,-63,.52,0],[9.21,2.51,.39,.13,-63,.52,0],[9.33,2.57,.39,.13,-62,.52,0],[9.45,2.63,.4,.13,-62,.52,0],[9.56,2.69,.39,.13,-62,.52,0],[9.68,2.75,.39,.13,-63,.52,0],[9.8,2.82,.39,.13,-63,.52,0],[9.92,2.88,.39,.13,-63,.52,0],[10.04,2.94,.39,.13,-63,.52,0],[10.16,3,.39,.13,-62,.52,0],[10.72,2.72,.39,.2,-62,.52,0],[10.87,2.81,.39,.13,-63,.52,0],[10.98,2.87,.41,.13,-63,.52,0],[11.1,2.93,.39,.13,-62,.52,0],[11.22,2.99,.4,.13,-62,.52,0],[11.34,3.05,.39,.13,-62,.52,0],[11.46,3.12,.39,.13,-63,.52,0],[11.58,3.18,.39,.13,-63,.52,0],[11.74,3.26,.4,.22,-62,.52,0],[10.51,3.2,.39,.13,-62,.52,0],[10.63,3.26,.39,.13,-63,.52,0],[10.75,3.32,.4,.13,-62,.52,0],[10.87,3.39,.39,.13,-63,.52,0],[10.99,3.45,.39,.13,-63,.52,0],[11.1,3.51,.39,.13,-63,.52,0],[11.22,3.57,.39,.13,-62,.52,0],[11.34,3.64,.39,.13,-62,.52,0],[11.5,3.72,.39,.22,-63,.52,0],[9.18,3.4,.24,.39,-81,.52,0],[9.15,3.59,.13,.39,-82,.52,0],[9.14,3.72,.13,.4,-82,.52,0],[9.12,3.85,.13,.4,-82,.52,0],[9.1,3.99,.13,.4,-81,.52,0],[9.08,4.12,.13,.39,-82,.52,0],[9.06,4.26,.13,.4,-81,.52,0],[9.04,4.39,.13,.39,-81,.52,0],[9.02,4.52,.13,.39,-81,.52,0],[9,4.65,.13,.39,-82,.52,0],[8.98,4.81,.18,.4,-81,.52,0],[12.4,3.51,.22,.39,-63,.52,0],[12.31,3.67,.13,.39,-62,.52,0],[12.25,3.79,.13,.4,-62,.52,0],[12.19,3.91,.13,.39,-62,.52,0],[12.12,4.03,.13,.39,-63,.52,0],[12.06,4.15,.13,.39,-63,.52,0],[12,4.26,.13,.39,-63,.52,0],[11.94,4.38,.13,.39,-62,.52,0],[15.15,3.76,.38,.13,-72,.52,0],[15.28,3.8,.39,.13,-73,.52,0],[15.41,3.83,.37,.13,-73,.52,0],[15.46,3.95,.21,.07,-90,.52,0],[9.64,3.72,.25,.39,-82,.52,0],[9.62,3.91,.13,.39,-82,.52,0],[9.6,4.05,.13,.39,-82,.52,0],[9.58,4.18,.13,.39,-82,.52,0],[9.57,4.32,.13,.38,-82,.52,0],[9.55,4.45,.13,.39,-82,.52,0],[9.53,4.58,.13,.39,-82,.52,0],[9.51,4.71,.13,.39,-83,.52,0],[9.5,4.85,.13,.39,-83,.52,0],[12.91,3.79,.26,.4,-63,.52,0],[12.82,3.96,.13,.4,-62,.52,0],[12.76,4.08,.13,.4,-62,.52,0],[12.69,4.2,.14,.4,-63,.52,0],[12.63,4.32,.13,.4,-61,.52,0],[12.57,4.44,.13,.4,-62,.52,0],[12.5,4.55,.13,.4,-62,.52,0],[12.44,4.67,.13,.4,-62,.52,0],[14.86,4.26,.38,.13,-73,.52,0],[14.99,4.29,.38,.13,-73,.52,0],[15.12,4.34,.37,.13,-72,.52,0],[15.25,4.38,.37,.13,-72,.52,0],[15.38,4.42,.38,.13,-73,.52,0],[15.45,4.49,.31,.09,-90,.52,0],[11.86,4.64,.18,.39,-80,.52,0],[11.82,4.86,.25,.39,-81,.52,0],[14.41,4.92,.38,.33,-73,.52,0],[14.64,4.99,.38,.13,-73,.52,0],[14.77,5.03,.38,.13,-72,.52,0],[14.89,5.07,.38,.13,-73,.52,0],[15.02,5.11,.38,.13,-73,.52,0],[15.15,5.15,.38,.13,-73,.52,0],[15.28,5.18,.37,.13,-72,.52,0],[15.4,5.23,.37,.13,-73,.52,0],[15.47,5.34,.19,.06,-90,.52,0],[3.48,5.31,.38,.13,-87,.52,0],[3.62,5.32,.39,.12,-90,.52,0],[3.76,5.32,.39,.12,-90,.52,0],[3.89,5.32,.39,.12,-90,.52,0],[4.02,5.33,.39,.12,-85,.52,0],[4.15,5.34,.39,.12,-90,.52,0],[4.28,5.34,.39,.12,-90,.52,0],[4.42,5.34,.39,.11,-90,.52,0],[4.56,5.34,.39,.12,-90,.52,0],[4.69,5.35,.38,.13,-87,.52,0],[4.98,5.36,.37,.12,-90,.52,0],[5.11,5.36,.37,.12,-90,.52,0],[5.21,5.38,.42,.19,-85,.52,0],[5.37,5.37,.39,.12,-90,.52,0],[5.5,5.38,.37,.12,-90,.52,0],[5.64,5.38,.37,.12,-90,.52,0],[5.77,5.39,.41,.13,-87,.52,0],[5.91,5.4,.41,.13,-87,.52,0],[6.05,5.39,.39,.12,-90,.52,0],[6.18,5.4,.37,.12,-90,.52,0],[6.31,5.41,.39,.12,-90,.52,0],[6.44,5.41,.4,.12,-90,.52,0],[6.58,5.41,.4,.12,-90,.52,0],[14.23,5.45,.37,.13,-72,.52,0],[14.35,5.49,.37,.13,-73,.52,0],[14.48,5.53,.38,.13,-73,.52,0],[14.61,5.57,.38,.13,-73,.52,0],[14.74,5.61,.38,.13,-73,.52,0],[14.87,5.65,.38,.13,-73,.52,0],[15,5.69,.38,.13,-73,.52,0],[15.12,5.73,.38,.13,-73,.52,0],[15.25,5.77,.37,.13,-72,.52,0],[15.38,5.81,.37,.13,-73,.52,0],[8.59,5.48,.37,.19,-90,.52,0],[8.75,5.49,.39,.12,-90,.52,0],[8.89,5.49,.39,.12,-90,.52,0],[9.03,5.49,.39,.12,-90,.52,0],[9.17,5.5,.37,.12,-90,.52,0],[9.3,5.5,.39,.12,-90,.52,0],[9.43,5.5,.39,.12,-90,.52,0],[9.56,5.5,.35,.12,-90,.52,0],[9.82,5.51,.38,.13,-87,.52,0],[9.96,5.51,.37,.12,-90,.52,0],[10.09,5.53,.4,.12,-90,.52,0],[10.22,5.52,.39,.12,-90,.52,0],[10.35,5.52,.39,.12,-90,.52,0],[10.49,5.54,.39,.12,-90,.52,0],[10.62,5.54,.39,.12,-90,.52,0],[10.77,5.54,.39,.12,-90,.52,0],[10.94,5.55,.37,.21,-90,.52,0],[3.13,5.46,.13,.39,-45,.52,0],[3.03,5.55,.13,.4,-43,.52,0],[2.93,5.64,.13,.39,-45,.52,0],[2.84,5.74,.13,.39,-43,.52,0],[2.73,5.83,.13,.39,-45,.52,0],[7.31,5.37,.12,.37,-90,.52,0],[7.3,5.5,.12,.39,-90,.52,0],[7.3,5.64,.12,.39,-90,.52,0],[7.3,5.77,.13,.39,-87,.52,0],[7.4,5.92,.12,.16,-90,.52,0],[7.29,6.05,.12,.37,-90,.52,0],[7.42,6.18,.12,.12,-90,.52,0],[7.29,6.3,.14,.39,-90,.52,0],[7.29,6.44,.12,.39,-90,.52,0],[7.28,6.58,.12,.37,-90,.52,0],[7.28,6.71,.12,.37,-90,.52,0],[7.27,6.85,.11,.39,-90,.52,0],[7.27,6.99,.12,.39,-90,.52,0],[7.27,7.12,.12,.39,-90,.52,0],[7.85,5.39,.12,.37,-90,.52,0],[7.85,5.52,.12,.39,-90,.52,0],[7.85,5.65,.12,.39,-90,.52,0],[7.85,5.79,.12,.39,-87,.52,0],[7.85,5.92,.11,.39,-90,.52,0],[7.83,6.06,.12,.39,-90,.52,0],[7.83,6.2,.12,.39,-90,.52,0],[7.83,6.33,.12,.39,-90,.52,0],[7.83,6.46,.12,.39,-90,.52,0],[7.82,6.59,.12,.37,-90,.52,0],[7.81,6.72,.12,.39,-90,.52,0],[7.82,6.86,.13,.39,-87,.52,0],[7.81,7,.13,.39,-87,.52,0],[7.81,7.14,.12,.39,-90,.52,0],[11.68,5.6,.22,.4,-77,.52,0],[11.64,5.77,.13,.39,-78,.52,0],[11.62,5.9,.13,.4,-77,.52,0],[11.59,6.03,.13,.39,-76,.52,0],[11.56,6.16,.13,.4,-79,.52,0],[11.53,6.29,.13,.39,-77,.52,0],[11.5,6.43,.13,.39,-79,.52,0],[12.21,5.59,.16,.4,-80,.52,0],[12.18,5.74,.13,.4,-79,.52,0],[12.15,5.87,.13,.39,-79,.52,0],[12.13,6,.13,.4,-79,.52,0],[12.1,6.13,.13,.39,-79,.52,0],[12.08,6.26,.13,.39,-78,.52,0],[12.05,6.39,.13,.4,-79,.52,0],[12.02,6.53,.13,.39,-79,.52,0],[3.73,5.85,.39,.13,-87,.52,0],[3.86,5.85,.39,.13,-87,.52,0],[4,5.85,.39,.12,-90,.52,0],[4.14,5.85,.39,.12,-90,.52,0],[4.27,5.86,.37,.12,-90,.52,0],[4.4,5.86,.37,.12,-90,.52,0],[4.53,5.87,.39,.12,-90,.52,0],[4.67,5.87,.39,.11,-90,.52,0],[4.94,5.88,.39,.12,-90,.52,0],[5.08,5.89,.37,.12,-90,.52,0],[5.21,5.89,.38,.13,-87,.52,0],[5.36,5.9,.39,.12,-90,.52,0],[5.49,5.9,.39,.12,-90,.52,0],[5.62,5.9,.39,.12,-90,.52,0],[5.75,5.9,.39,.12,-86,.52,0],[5.88,5.92,.39,.12,-90,.52,0],[6.02,5.92,.39,.12,-90,.52,0],[6.15,5.92,.39,.12,-90,.52,0],[6.29,5.92,.38,.13,-87,.52,0],[6.42,5.92,.38,.13,-87,.52,0],[6.56,5.81,.14,.12,-90,.52,0],[6.56,6.07,.14,.16,-90,.52,0],[8.58,5.97,.34,.2,-87,.52,0],[8.74,6,.39,.12,-90,.52,0],[8.87,6,.39,.12,-90,.52,0],[9,6.01,.37,.12,-90,.52,0],[9.15,6.02,.39,.12,-90,.52,0],[9.28,6.02,.39,.12,-90,.52,0],[9.41,6.02,.37,.12,-90,.52,0],[9.55,6.02,.37,.12,-90,.52,0],[9.83,6.03,.39,.12,-90,.52,0],[9.96,6.03,.39,.12,-90,.52,0],[10.09,6.05,.39,.12,-90,.52,0],[10.22,6.05,.39,.12,-90,.52,0],[10.35,6.05,.39,.12,-90,.52,0],[10.5,6.06,.37,.12,-90,.52,0],[10.63,6.06,.37,.12,-90,.52,0],[10.82,6.06,.39,.22,-90,.52,0],[3.32,6,.13,.39,-43,.52,0],[3.22,6.09,.13,.4,-45,.52,0],[14.01,6.22,.38,.13,-73,.52,0],[14.14,6.26,.37,.13,-73,.52,0],[14.27,6.3,.38,.13,-73,.52,0],[14.4,6.34,.38,.13,-73,.52,0],[14.52,6.38,.38,.13,-73,.52,0],[14.65,6.42,.38,.13,-73,.52,0],[14.78,6.45,.37,.13,-73,.52,0],[14.91,6.5,.38,.13,-73,.52,0],[15.04,6.53,.38,.14,-73,.52,0],[15.17,6.58,.38,.14,-73,.52,0],[2.54,6.22,.13,.39,-87,.52,0],[2.54,6.36,.12,.39,-90,.52,0],[2.54,6.49,.12,.39,-90,.52,0],[2.53,6.63,.12,.37,-90,.52,0],[2.53,6.76,.12,.37,-90,.52,0],[2.52,6.89,.12,.39,-90,.52,0],[2.52,7.02,.12,.39,-90,.52,0],[2.52,7.16,.11,.39,-90,.52,0],[2.53,7.29,.11,.4,-90,.52,0],[2.5,7.43,.12,.39,-90,.52,0],[2.5,7.57,.12,.39,-90,.52,0],[2.51,7.7,.12,.4,-90,.52,0],[2.49,7.83,.12,.37,-90,.52,0],[3.05,6.51,.12,.39,-90,.52,0],[3.05,6.63,.11,.39,-90,.52,0],[3.05,6.77,.12,.39,-90,.52,0],[3.05,6.91,.12,.39,-90,.52,0],[3.04,7.04,.12,.37,-90,.52,0],[3.03,7.17,.12,.39,-90,.52,0],[3.03,7.31,.11,.39,-90,.52,0],[3.03,7.44,.13,.39,-87,.52,0],[3.03,7.58,.13,.39,-87,.52,0],[3.01,7.71,.12,.39,-90,.52,0],[3.01,7.85,.12,.39,-90,.52,0],[15.41,6.65,.37,.14,-73,.52,0],[15.47,6.77,.19,.06,-90,.52,0],[3.84,6.68,.39,.12,-90,.52,0],[3.97,6.68,.39,.12,-90,.52,0],[4.1,6.68,.39,.12,-90,.52,0],[4.24,6.69,.39,.13,-87,.52,0],[4.38,6.69,.39,.13,-87,.52,0],[4.51,6.69,.39,.12,-90,.52,0],[4.65,6.69,.39,.12,-90,.52,0],[4.78,6.7,.37,.12,-90,.52,0],[4.91,6.7,.37,.12,-90,.52,0],[5.04,6.71,.39,.12,-90,.52,0],[5.34,6.72,.37,.12,-90,.52,0],[5.47,6.72,.37,.12,-90,.52,0],[5.6,6.72,.39,.12,-90,.52,0],[5.74,6.72,.39,.12,-90,.52,0],[5.88,6.72,.39,.11,-90,.52,0],[6.02,6.73,.37,.12,-90,.52,0],[6.15,6.74,.39,.12,-90,.52,0],[6.28,6.74,.39,.12,-90,.52,0],[6.41,6.74,.39,.12,-90,.52,0],[6.54,6.74,.39,.12,-90,.52,0],[13.98,6.77,.37,.13,-72,.52,0],[14.11,6.8,.38,.13,-73,.52,0],[14.24,6.85,.37,.13,-73,.52,0],[14.37,6.88,.37,.13,-72,.52,0],[14.5,6.92,.37,.13,-72,.52,0],[14.62,6.97,.38,.13,-73,.52,0],[14.75,7,.38,.13,-73,.52,0],[14.88,7.04,.37,.13,-72,.52,0],[15.01,7.08,.37,.13,-72,.52,0],[8.56,6.81,.39,.19,-90,.52,0],[8.72,6.82,.39,.12,-90,.52,0],[8.85,6.82,.39,.12,-90,.52,0],[8.99,6.82,.39,.13,-87,.52,0],[9.13,6.83,.39,.13,-86,.52,0],[9.26,6.83,.37,.12,-90,.52,0],[9.4,6.84,.39,.12,-90,.52,0],[9.53,6.84,.39,.12,-90,.52,0],[11.46,6.7,.13,.39,-77,.52,0],[11.43,6.83,.13,.4,-77,.52,0],[11.4,6.96,.13,.39,-79,.52,0],[11.37,7.09,.13,.4,-78,.52,0],[11.34,7.22,.13,.39,-77,.52,0],[11.29,7.47,.37,.4,-77,.52,0],[9.79,6.86,.39,.12,-90,.52,0],[9.92,6.86,.39,.12,-90,.52,0],[10.06,6.86,.39,.12,-90,.52,0],[10.19,6.86,.39,.12,-90,.52,0],[10.32,6.86,.37,.12,-90,.52,0],[10.45,6.87,.39,.12,-90,.52,0],[10.63,6.87,.39,.22,-90,.52,0],[11.95,6.81,.13,.39,-79,.52,0],[11.93,6.94,.13,.4,-79,.52,0],[11.9,7.07,.13,.39,-77,.52,0],[11.87,7.2,.13,.4,-77,.52,0],[11.84,7.33,.13,.41,-77,.52,0],[11.81,7.5,.21,.39,-78,.52,0],[15.26,7.16,.37,.13,-73,.52,0],[15.38,7.19,.38,.13,-73,.52,0],[15.45,7.28,.27,.09,-90,.52,0],[3.82,7.2,.39,.12,-90,.52,0],[3.95,7.2,.39,.12,-90,.52,0],[4.09,7.21,.37,.11,-90,.52,0],[4.23,7.21,.37,.12,-90,.52,0],[4.37,7.22,.39,.12,-90,.52,0],[4.5,7.22,.39,.12,-90,.52,0],[4.63,7.23,.37,.12,-90,.52,0],[4.76,7.23,.37,.12,-90,.52,0],[4.89,7.23,.37,.12,-90,.52,0],[5.03,7.24,.39,.12,-90,.52,0],[5.32,7.24,.37,.12,-90,.52,0],[5.45,7.24,.37,.12,-90,.52,0],[5.59,7.25,.39,.12,-90,.52,0],[5.72,7.25,.39,.12,-90,.52,0],[5.85,7.25,.39,.12,-90,.52,0],[5.98,7.25,.39,.12,-90,.52,0],[6.13,7.27,.39,.12,-90,.52,0],[6.26,7.27,.39,.12,-90,.52,0],[6.39,7.27,.39,.12,-90,.52,0],[6.53,7.27,.39,.12,-90,.52,0],[8.54,7.34,.37,.19,-90,.52,0],[8.72,7.35,.39,.12,-90,.52,0],[8.85,7.35,.39,.12,-90,.52,0],[8.98,7.36,.37,.12,-90,.52,0],[9.12,7.36,.37,.12,-90,.52,0],[9.25,7.37,.39,.12,-90,.52,0],[9.38,7.37,.39,.12,-90,.52,0],[9.51,7.37,.39,.12,-90,.52,0],[9.78,7.37,.39,.12,-90,.52,0],[9.91,7.38,.37,.12,-90,.52,0],[10.04,7.38,.39,.12,-90,.52,0],[10.17,7.38,.39,.12,-90,.52,0],[10.31,7.39,.39,.12,-87,.52,0],[10.49,7.39,.37,.21,-90,.52,0],[7.29,7.42,.19,.42,-86,.52,0],[7.28,7.52,.12,.38,-87,.52,0],[7.28,7.66,.11,.37,-90,.52,0],[7.29,7.8,.12,.39,-90,.52,0],[7.27,7.93,.12,.39,-90,.52,0],[7.28,8.06,.12,.41,-86,.52,0],[7.27,8.19,.12,.39,-90,.52,0],[7.27,8.32,.12,.39,-90,.52,0],[7.25,8.46,.12,.39,-90,.52,0],[7.26,8.6,.14,.41,-86,.52,0],[7.25,8.74,.12,.39,-90,.52,0],[7.25,8.94,.26,.39,-90,.52,0],[7.8,7.4,.12,.39,-90,.52,0],[7.8,7.53,.12,.39,-90,.52,0],[7.8,7.66,.12,.39,-90,.52,0],[7.79,7.81,.11,.37,-90,.52,0],[7.78,7.95,.12,.39,-90,.52,0],[7.78,8.08,.12,.39,-90,.52,0],[7.78,8.21,.12,.39,-90,.52,0],[7.78,8.34,.12,.39,-90,.52,0],[7.78,8.47,.12,.39,-90,.52,0],[7.76,8.61,.12,.39,-90,.52,0],[7.76,8.74,.12,.39,-90,.52,0],[7.76,8.88,.11,.39,-90,.52,0],[7.76,9.02,.12,.39,-90,.52,0],[13.86,7.56,.38,.14,-73,.52,0],[13.99,7.6,.38,.14,-73,.52,0],[14.13,7.64,.38,.13,-73,.52,0],[14.25,7.68,.37,.13,-73,.52,0],[14.38,7.72,.38,.13,-73,.52,0],[14.51,7.76,.38,.13,-73,.52,0],[14.64,7.8,.38,.13,-72,.52,0],[14.76,7.84,.38,.13,-73,.52,0],[14.89,7.88,.38,.13,-73,.52,0],[15.02,7.92,.38,.13,-72,.52,0],[15.15,7.96,.37,.13,-72,.52,0],[15.28,8,.38,.13,-73,.52,0],[5.31,8.06,.39,.11,-90,.52,0],[5.45,8.07,.37,.12,-90,.52,0],[5.59,8.07,.37,.12,-90,.52,0],[5.72,8.08,.39,.12,-90,.52,0],[5.85,8.08,.39,.12,-90,.52,0],[5.98,8.08,.39,.12,-90,.52,0],[6.11,8.08,.39,.12,-90,.52,0],[6.25,8.09,.37,.12,-90,.52,0],[6.38,8.09,.39,.12,-90,.52,0],[6.52,8.09,.39,.11,-90,.52,0],[13.7,8.07,.37,.14,-73,.52,0],[13.83,8.11,.39,.14,-73,.52,0],[13.96,8.16,.38,.13,-73,.52,0],[14.09,8.19,.38,.13,-73,.52,0],[14.22,8.23,.38,.13,-73,.52,0],[14.35,8.27,.38,.13,-73,.52,0],[14.47,8.31,.38,.13,-73,.52,0],[14.6,8.35,.38,.13,-73,.52,0],[14.73,8.39,.38,.13,-73,.52,0],[14.86,8.43,.38,.13,-73,.52,0],[14.99,8.47,.38,.13,-73,.52,0],[15.12,8.51,.38,.13,-73,.52,0],[2.45,8.16,.12,.39,-90,.52,0],[2.45,8.31,.12,.39,-90,.52,0],[2.44,8.44,.12,.39,-90,.52,0],[2.44,8.57,.12,.39,-90,.52,0],[2.44,8.7,.12,.39,-90,.52,0],[2.44,8.84,.12,.39,-90,.52,0],[2.43,8.97,.12,.37,-90,.52,0],[2.43,9.1,.12,.37,-90,.52,0],[2.43,9.24,.13,.38,-87,.52,0],[2.42,9.38,.13,.39,-87,.52,0],[2.42,9.51,.12,.39,-90,.52,0],[2.41,9.64,.12,.37,-90,.52,0],[2.41,9.78,.12,.37,-90,.52,0],[2.4,9.91,.12,.39,-90,.52,0],[3,8.18,.12,.39,-90,.52,0],[2.99,8.31,.12,.37,-90,.52,0],[2.99,8.45,.11,.37,-90,.52,0],[2.98,8.58,.11,.39,-90,.52,0],[2.98,8.72,.12,.39,-90,.52,0],[2.98,8.85,.12,.39,-90,.52,0],[2.97,8.98,.12,.37,-90,.52,0],[2.97,9.12,.12,.37,-90,.52,0],[2.97,9.25,.12,.37,-90,.52,0],[2.97,9.38,.12,.37,-90,.52,0],[2.97,9.51,.12,.37,-90,.52,0],[2.96,9.64,.12,.39,-90,.52,0],[2.96,9.79,.12,.37,-90,.52,0],[2.96,9.92,.12,.37,-90,.52,0],[11.48,8.38,.07,.23,-90,.95,1],[5.32,8.58,.37,.12,-90,.52,0],[5.44,8.59,.39,.09,-90,.52,0],[5.55,8.59,.39,.12,-90,.52,0],[5.69,8.59,.39,.12,-90,.52,0],[5.82,8.61,.39,.12,-90,.52,0],[5.95,8.61,.39,.12,-90,.52,0],[6.09,8.61,.39,.13,-87,.52,0],[6.23,8.62,.39,.12,-90,.52,0],[6.36,8.62,.39,.13,-87,.52,0],[6.57,8.62,.39,.27,-90,.52,0],[15.36,8.58,.38,.13,-73,.52,0],[15.44,8.64,.35,.11,-90,.52,0],[.18,8.78,.21,1.17,-88,3.1,0],[13.59,8.89,.37,.14,-73,.52,0],[13.72,8.93,.38,.14,-73,.52,0],[13.85,8.97,.38,.13,-73,.52,0],[13.98,9.01,.37,.13,-72,.52,0],[14.11,9.04,.38,.13,-73,.52,0],[14.23,9.09,.37,.13,-73,.52,0],[14.36,9.13,.37,.13,-72,.52,0],[14.49,9.16,.37,.13,-72,.52,0],[14.62,9.2,.37,.13,-73,.52,0],[14.75,9.24,.38,.13,-73,.52,0],[14.88,9.28,.37,.13,-72,.52,0],[1.37,9.33,1.02,.21,-88,3.1,0],[1.7,9.39,.99,.15,-89,3.1,2],[.17,9.11,.18,1.16,-88,3.1,2],[7.04,9.2,.13,.39,-43,.52,0],[6.95,9.3,.13,.39,-45,.52,0],[3.73,9.37,.4,.14,-90,.52,0],[3.87,9.36,.39,.12,-90,.52,0],[4,9.36,.39,.12,-90,.52,0],[4.14,9.37,.37,.12,-90,.52,0],[4.28,9.38,.39,.11,-90,.52,0],[4.41,9.38,.39,.11,-90,.52,0],[4.55,9.38,.39,.12,-90,.52,0],[4.68,9.38,.39,.12,-90,.52,0],[4.81,9.39,.37,.12,-90,.52,0],[4.94,9.4,.39,.12,-90,.52,0],[5.08,9.4,.39,.12,-90,.52,0],[5.21,9.4,.39,.13,-87,.52,0],[5.35,9.41,.37,.11,-90,.52,0],[5.49,9.41,.37,.12,-90,.52,0],[15.12,9.36,.38,.13,-73,.52,0],[15.25,9.4,.37,.13,-73,.52,0],[15.38,9.44,.38,.13,-73,.52,0],[15.45,9.51,.29,.09,-90,.52,0],[5.75,9.42,.37,.12,-90,.52,0],[5.88,9.42,.37,.12,-90,.52,0],[6.02,9.43,.39,.12,-90,.52,0],[6.15,9.43,.39,.12,-90,.52,0],[6.28,9.43,.39,.12,-90,.52,0],[6.41,9.43,.39,.12,-90,.52,0],[6.62,9.45,.39,.27,-90,.52,0],[7.65,9.37,.13,.39,-43,.52,0],[7.55,9.45,.13,.39,-45,.52,0],[7.45,9.55,.13,.39,-43,.52,0],[7.36,9.64,.13,.39,-45,.52,0],[7.25,9.73,.13,.4,-43,.52,0],[7.16,9.82,.13,.4,-45,.52,0],[13.58,9.45,.38,.14,-73,.52,0],[13.71,9.48,.38,.13,-73,.52,0],[13.83,9.52,.38,.13,-73,.52,0],[13.96,9.56,.38,.13,-73,.52,0],[14.09,9.6,.38,.13,-73,.52,0],[14.22,9.64,.38,.13,-73,.52,0],[14.34,9.68,.38,.13,-73,.52,0],[14.47,9.72,.38,.13,-73,.52,0],[14.6,9.76,.38,.13,-73,.52,0],[14.73,9.8,.38,.13,-73,.52,0],[-.48,9.74,.16,.07,-90,3.1,2],[3.71,9.9,.37,.12,-90,.52,0],[3.85,9.9,.37,.11,-90,.52,0],[3.99,9.91,.39,.12,-90,.52,0],[4.11,9.91,.39,.13,-87,.52,0],[4.25,9.92,.37,.12,-90,.52,0],[4.38,9.92,.37,.12,-90,.52,0],[4.51,9.92,.37,.12,-90,.52,0],[4.65,9.92,.39,.12,-90,.52,0],[4.78,9.92,.39,.12,-90,.52,0],[4.91,9.93,.37,.12,-90,.52,0],[5.04,9.93,.37,.12,-90,.52,0],[5.18,9.94,.39,.11,-90,.52,0],[5.32,9.94,.39,.12,-90,.52,0],[5.45,9.94,.39,.12,-90,.52,0],[14.97,9.88,.38,.13,-73,.52,0],[15.1,9.92,.38,.13,-73,.52,0],[15.23,9.96,.38,.13,-73,.52,0],[15.36,9.99,.38,.13,-73,.52,0],[15.44,10.04,.35,.11,-90,.52,0],[5.72,9.94,.39,.12,-90,.52,0],[5.85,9.94,.39,.12,-90,.52,0],[5.98,9.96,.39,.12,-90,.52,0],[6.11,9.96,.39,.12,-90,.52,0],[6.25,9.96,.39,.11,-90,.52,0],[6.39,9.96,.39,.12,-90,.52,0],[6.53,9.97,.37,.12,-90,.52,0],[6.66,9.97,.37,.12,-90,.52,0],[6.79,9.97,.39,.12,-90,.52,0],[.37,10.24,.32,.52,-90,3.1,0],[.36,10.56,.31,.82,-90,3.1,0],[.23,11.08,.75,.29,-90,3.1,0],[13.47,10.28,.38,.13,-73,.52,0],[13.59,10.32,.37,.13,-73,.52,0],[13.72,10.36,.37,.13,-73,.52,0],[13.85,10.39,.38,.13,-73,.52,0],[13.98,10.43,.37,.13,-73,.52,0],[14.11,10.48,.38,.13,-73,.52,0],[14.24,10.51,.38,.13,-73,.52,0],[14.36,10.55,.37,.13,-73,.52,0],[14.49,10.59,.38,.13,-73,.52,0],[.88,10.57,.31,.1,-90,3.1,2],[14.74,10.67,.38,.13,-73,.52,0],[14.87,10.71,.38,.13,-73,.52,0],[15,10.75,.38,.13,-73,.52,0],[15.12,10.79,.38,.13,-73,.52,0],[15.25,10.83,.38,.13,-73,.52,0],[15.38,10.87,.38,.13,-73,.52,0],[15.45,10.95,.29,.09,-90,.52,0],[13.34,10.79,.38,.13,-73,.52,0],[13.47,10.83,.39,.13,-73,.52,0],[13.59,10.87,.39,.13,-73,.52,0],[13.72,10.91,.38,.13,-73,.52,0],[13.85,10.95,.38,.13,-73,.52,0],[13.98,10.99,.38,.13,-73,.52,0],[14.11,11.03,.38,.13,-73,.52,0],[14.23,11.07,.38,.13,-73,.52,0],[14.36,11.11,.38,.13,-74,.52,0],[14.61,11.19,.38,.13,-73,.52,0],[14.74,11.22,.38,.13,-73,.52,0],[14.87,11.27,.37,.13,-73,.52,0],[15,11.3,.36,.13,-72,.52,0],[15.13,11.31,.32,.13,-72,.52,0],[15.27,11.34,.28,.13,-72,.52,0],[15.4,11.35,.24,.13,-72,.52,0],[2.64,11.36,.26,.11,-90,.52,0],[2.76,11.36,.26,.11,-90,.52,0],[2.87,11.36,.26,.11,-90,.52,0],[3.01,11.37,.24,.11,-90,.52,0],[3.12,11.37,.24,.11,-90,.52,0],[3.24,11.37,.24,.09,-90,.52,0],[3.37,11.37,.24,.11,-90,.52,0],[3.48,11.37,.24,.11,-90,.52,0],[3.6,11.38,.23,.11,-85,.52,0],[3.73,11.38,.22,.11,-90,.52,0],[3.85,11.38,.22,.11,-90,.52,0],[3.97,11.38,.22,.09,-90,.52,0],[4.09,11.38,.22,.11,-90,.52,0],[4.21,11.38,.21,.11,-90,.52,0],[4.33,11.38,.21,.09,-90,.52,0],[4.46,11.38,.21,.12,-90,.52,0],[1.86,11.38,.2,.21,-90,3.1,2],[4.72,11.39,.19,.11,-90,.52,0],[4.84,11.39,.19,.11,-90,.52,0],[4.97,11.39,.19,.11,-90,.52,0],[5.08,11.4,.17,.11,-90,.52,0],[5.2,11.4,.17,.11,-90,.52,0],[5.31,11.4,.17,.11,-90,.52,0],[5.45,11.4,.17,.11,-90,.52,0],[5.56,11.4,.17,.11,-90,.52,0],[5.69,11.41,.16,.09,-90,.52,0],[5.81,11.41,.16,.11,-90,.52,0],[5.92,11.41,.16,.11,-90,.52,0],[6.06,11.41,.16,.11,-90,.52,0],[6.17,11.41,.16,.11,-90,.52,0],[6.29,11.42,.14,.11,-90,.52,0],[6.4,11.42,.14,.11,-90,.52,0],[1.3,11.43,.12,.21,-90,3.1,2],[7.62,11.43,.1,.3,-90,.52,0],[7.18,11.44,.08,.33,-90,.52,0],[11.35,1.13,1.36,.49,27,.95,1],[12.94,1.97,1.6,.49,28,.95,1],[11.1,1.7,1.31,.46,28,.95,1],[12.59,2.49,1.45,.46,29,.95,1]],p:[[.95,1,10.12,2.14,10.04,2.14,10.02,2.22,9.84,2.17,9.99,2.29,9.94,2.54,10.06,2.42],[3.1,2,.13,8.11,.13,8.21,.47,8.18,.79,8.23,.79,8.01,.49,8.01,.44,7.95,.21,8.01,.21,8.09],[.52,2,9.97,8.09,9.96,8.85,10.16,8.87,10.17,9.03,10.62,9.05,10.58,8.95,10.68,8.92,10.72,8.16,10.6,8.16,10.57,8.08],[3.1,2,-.25,8.46,-.25,8.52,.8,8.56,.77,8.37,.36,8.32,-.14,8.36,-.19,8.46],[.95,1,11.59,8.49,11.38,8.49,11.38,8.57,11.26,8.61,11.26,9.28,11.49,9.28,11.49,8.97,11.69,8.95,11.67,8.69,11.51,8.67],[3.1,2,1.12,8.84,.94,8.84,.92,10.14,1.02,10.14,.98,9.86,1.13,9.76],[3.1,2,.69,9.38,.49,9.36,.47,9.3,.18,9.33,.23,9.51,.11,9.59,.03,9.51,.09,9.46,.09,9.33,-.4,9.35,-.4,9.5,-.29,9.5,-.25,9.64,-.04,9.68,-.05,9.74,-.4,9.78,-.4,9.88,-.02,9.99,.65,9.94,.64,9.79,.51,9.74,.51,9.55,.56,9.48,.69,9.48],[3.1,2,.89,11,.87,11.48,1.03,11.48,1.05,11.33,.95,11.23,.97,11.03],[3.1,2,1.61,11.24,1.58,11.48,1.69,11.48,1.68,11.28]],t:[11.34,10.8,10.45,9.55,10.49,3.82,5.09,2.47,8.47,8.9,2.6,2.29,8.56,1.43,-.42,1.5,7.95,-.4,2.14,.16,7.76,4.14,9.88,9.73,4.43,4.27,-.29,.11,6.89,4.7,3.97,3.06,.29,4.1,11.74,10.77,2.5,.14,2.42,3.56,.42,3.81,11.56,7.53,-.07,7.42,.56,1.76,7.95,-.01,6.3,2.01,.59,2.4,10.62,10.4,5.7,.09,5.19,4.63,1.05,2.98,6.74,-.22,4.46,-.22,-.24,5.62,3.08,3.19,11.1,9.41,2.02,2.24,4.14,1.12,8.69,11.29,10.37,4.15,6.79,-.01,4.22,3.84,7.7,-.34,10.44,4.78,11.82,9.81,8.65,9.07,3.33,1.63,8.59,.84,6.58,3.18,4.55,8.79,3.66,.8,6.46,.19,.39,2.65,4.09,2.72,6.1,4.07,8.13,.79,1.88,2.8,4.6,3.85,12.22,8.06,4.1,7.75,2.32,1.18,1.12,4.81,5.26,-.05,6.2,2.9,1.02,5.31,9.38,8.56,3.99,1.28,8.39,3.94,.92,6.36,.74,1.43,7.04,.65,2.14,4.63,3.23,4.15,3.28,3.76,5.04,.29,3.59,2.22,.04,2.44,6.76,.34,-.02,5.87,1.38,.11,3.69,.37,-.19,.87,4.68,2.22,-.3,4.05,11.1,4.61,.23,4.63,6.08,1.69,4.25,4.61,7.48,4.04,15.05,2.86,11.62,10.96,7.58,3.06,6.25,-.09,3.54,8.21,7.81,2.06,1.55,.65,9.99,10.58,.49,5.14,5.69,.49,5.59,3.41,9.78,8.32,6.03,2.55,9.61,10.29,3.06,2.19,2.55,4.6,6.53,4.42,3.87,-.24,6.36,3.36,8.11,4.68,.29,2.25,1.3,.79,7.14,4.14,7.95,3.48,15.37,1.43,1.78,2.02,3.72,5.62,6.21,.69,10.5,4.55,7.05,1.25,9.81,9.3,.19,6.08,7.15,3.59,2.73,9.86,8.34,1.51,8.28,.21,.42,1.23,-.43,.42,3.76,3.23,.14,2.78,7.2,1.84,.47,1.45,2.39,2.29,.67,5.41,-.27,.61,9.18,-.04,15.14,1.63,-.19,1.22,11.23,10.12,4.1,-.2,6.11,2.32,3.26,1.1,9,8.16,4.48,.46,1.3,-.4,8.24,4.07,10.19,4.7,-.3,1.68,4.12,9.64,5.47,4.73,10.22,10.68,3.56,2.73]},{n:"mount",path:[[15.7,8.41],[14.26,5.69],[13.19,3.54],[12.28,2.27],[11.29,2.96],[8.82,4.23],[6.18,5.55],[3.38,7.04],[.65,8.51],[.28,8.41],[1.4,7.85],[3.38,6.86],[5.03,5.95],[4.79,5.36],[3.95,3.79],[3.57,3],[3.64,3.43]],base:[2.55,4.45],block:[[2,4],[3,4],[0,5],[3,5],[4,5],[2,6],[3,6],[1,7],[13,9],[13,10]],b:[[15.45,2.51,.13,.34,-27,.52,0],[15.34,2.57,.13,.36,-27,.52,0],[15.21,2.63,.14,.36,-27,.52,0],[15.09,2.7,.13,.36,-28,.52,0],[14.97,2.76,.13,.36,-28,.52,0],[14.86,2.82,.12,.36,-27,.52,0],[14.74,2.88,.13,.36,-27,.52,0],[14.62,2.94,.13,.36,-27,.52,0],[14.51,3,.13,.36,-27,.52,0],[14.39,3.06,.13,.36,-27,.52,0],[14.27,3.13,.13,.36,-27,.52,0],[14.15,3.19,.13,.36,-27,.52,0],[3.17,2.95,.13,.25,-27,.52,0],[15.43,3.05,.14,.37,-27,.52,0],[15.32,3.13,.13,.36,-27,.52,0],[15.2,3.18,.13,.36,-27,.52,0],[15.08,3.24,.13,.36,-27,.52,0],[14.96,3.31,.13,.36,-27,.52,0],[14.85,3.37,.13,.36,-27,.52,0],[14.73,3.43,.13,.36,-27,.52,0],[14.61,3.49,.13,.36,-27,.52,0],[14.49,3.55,.13,.36,-28,.52,0],[14.38,3.61,.13,.36,-28,.52,0],[3.34,3.29,.13,.25,-21,.52,0],[15.47,4,.13,.28,-27,.52,0],[15.37,4.09,.12,.36,-27,.52,0],[15.25,4.15,.12,.36,-27,.52,0],[15.13,4.21,.13,.36,-27,.52,0],[15.01,4.28,.12,.36,-27,.52,0],[14.9,4.33,.13,.36,-28,.52,0],[14.78,4.39,.13,.36,-27,.52,0],[15.46,4.58,.13,.31,-28,.52,0],[15.35,4.66,.13,.36,-28,.52,0],[15.24,4.72,.12,.35,-27,.52,0],[15.12,4.78,.13,.36,-27,.52,0],[15,4.84,.13,.36,-27,.52,0],[8.69,5.36,.3,.27,-29,.52,0],[8.4,5.48,.25,.36,-27,.52,0],[8.9,5.7,.37,.36,-27,.52,0],[8.6,5.87,.27,.35,-29,.52,0],[15.44,5.47,.22,.11,-90,.52,0],[15.4,5.59,.13,.35,-28,.52,0],[8.06,5.66,.3,.37,-27,.52,0],[7.81,5.8,.28,.36,-27,.52,0],[8.28,6.06,.31,.43,-27,.52,0],[8.01,6.21,.3,.43,-29,.52,0],[7.47,5.98,.31,.36,-27,.52,0],[7.16,6.14,.39,.36,-27,.52,0],[7.67,6.35,.28,.36,-29,.52,0],[7.36,6.51,.4,.36,-27,.52,0],[12,6.35,.16,.12,-27,.95,1],[6.5,6.5,.33,.34,-27,.52,0],[6.19,6.65,.32,.35,-27,.52,0],[6.69,6.86,.33,.36,-27,.52,0],[5.84,6.84,.33,.35,-27,.52,0],[5.54,6.99,.33,.38,-27,.52,0],[6.39,7.01,.3,.31,-27,.52,0],[6.04,7.21,.34,.31,-29,.52,0],[5.75,7.36,.31,.31,-27,.52,0],[9.33,6.48,.33,.29,-27,.52,0],[9,6.64,.25,.33,-27,.52,0],[9.5,6.82,.47,.32,-13,.52,0],[9.18,6.99,.27,.33,-29,.52,0],[8.65,6.81,.3,.36,-27,.52,0],[8.41,6.95,.26,.33,-27,.52,0],[8.84,7.17,.29,.33,-27,.52,0],[8.59,7.31,.26,.35,-29,.52,0],[8.07,7.12,.28,.33,-27,.52,0],[7.8,7.27,.33,.31,-27,.52,0],[5.22,7.2,.3,.37,-24,.52,0],[4.88,7.35,.25,.34,-27,.52,0],[4.57,7.52,.31,.36,-29,.52,0],[5.06,7.71,.25,.36,-27,.52,0],[4.74,7.89,.25,.38,-27,.52,0],[8.25,7.49,.29,.31,-27,.52,0],[7.97,7.63,.33,.31,-27,.52,0],[5.4,7.56,.27,.41,-27,.52,0],[9.9,7.59,.36,.31,-27,.52,0],[9.55,7.74,.28,.36,-27,.52,0],[10.09,7.93,.35,.32,-27,.52,0],[9.75,8.09,.26,.34,-27,.52,0],[7.1,7.64,.34,.34,-27,.52,0],[6.79,7.79,.31,.36,-27,.52,0],[7.28,8.01,.35,.33,-27,.52,0],[6.98,8.15,.31,.31,-27,.52,0],[4.23,7.67,.23,.42,-27,.52,0],[4.46,8.04,.28,.39,-27,.52,0],[4.16,8.2,.27,.37,-27,.52,0],[3.86,8.35,.28,.37,-27,.52,0],[3.95,7.83,.27,.41,-27,.52,0],[-.07,7.79,.23,.18,-90,.95,1],[9.23,7.92,.29,.34,-27,.52,0],[8.97,8.05,.29,.34,-29,.52,0],[9.42,8.27,.29,.33,-27,.52,0],[9.16,8.4,.29,.34,-29,.52,0],[6.43,7.98,.31,.37,-27,.52,0],[6.15,8.14,.31,.33,-27,.52,0],[6.62,8.35,.3,.31,-27,.52,0],[6.34,8.49,.31,.32,-27,.52,0],[12.49,8.58,1.32,.81,-27,.52,0],[8.63,8.2,.29,.33,-27,.52,0],[8.36,8.35,.32,.33,-28,.52,0],[5.8,8.31,.27,.36,-27,.52,0],[5.99,8.68,.24,.38,-27,.52,0],[2.69,8.5,.21,.32,-27,.52,0],[2.88,8.84,.25,.41,-27,.52,0],[5.47,8.48,.25,.35,-27,.52,0],[5.15,8.65,.25,.35,-27,.52,0],[5.66,8.84,.26,.38,-27,.52,0],[4.85,8.81,.27,.33,-27,.52,0],[5.35,9,.31,.38,-27,.52,0],[5.05,9.17,.28,.38,-27,.52,0],[8.85,8.63,.3,.42,-30,.52,0],[8.54,8.72,.31,.31,-27,.52,0],[10.47,8.66,.39,.39,-27,.52,0],[2.36,8.7,.26,.34,-27,.52,0],[2.12,8.83,.27,.33,-27,.52,0],[2.52,9.01,.26,.34,-27,.52,0],[2.28,9.14,.27,.33,-27,.52,0],[7.66,8.73,.33,.32,-27,.52,0],[7.36,8.87,.31,.34,-27,.52,0],[10.14,8.84,.28,.34,-27,.52,0],[10.62,9.05,.36,.33,-27,.52,0],[10.32,9.18,.28,.33,-27,.52,0],[13.04,9.68,1.41,1.5,-28,1.2,2],[4.55,8.96,.26,.32,-27,.52,0],[4.25,9.09,.27,.39,-27,.52,0],[1.78,9,.26,.34,-27,.52,0],[1.54,9.13,.27,.33,-27,.52,0],[1.93,9.31,.26,.33,-27,.52,0],[1.69,9.43,.27,.33,-27,.52,0],[9.8,9.01,.28,.32,-27,.52,0],[9.55,9.15,.28,.32,-27,.52,0],[9.98,9.36,.28,.32,-27,.52,0],[9.73,9.49,.28,.31,-27,.52,0],[7,9.07,.33,.31,-27,.52,0],[6.7,9.21,.31,.34,-27,.52,0],[7.83,9.1,.31,.31,-27,.52,0],[7.55,9.24,.31,.3,-27,.52,0],[1.15,9.21,.28,.55,-27,.52,0],[1.38,9.65,.27,.42,-27,.52,0],[3.93,9.28,.34,.41,-31,.52,0],[4.74,9.35,.27,.41,-27,.52,0],[9.21,9.33,.3,.33,-27,.52,0],[8.92,9.45,.33,.32,-27,.52,0],[9.39,9.67,.27,.33,-28,.52,0],[9.11,9.82,.35,.33,-27,.52,0],[7.18,9.44,.31,.32,-29,.52,0],[6.89,9.58,.31,.29,-27,.52,0],[6.37,9.41,.25,.34,-27,.52,0],[6.55,9.76,.25,.38,-27,.52,0],[4.45,9.51,.27,.44,-20,.52,0],[6.03,9.58,.25,.34,-27,.52,0],[6.22,9.93,.25,.38,-27,.52,0],[4.14,9.64,.3,.4,-27,.52,0],[3.27,9.67,.26,.34,-28,.52,0],[3.03,9.79,.26,.34,-27,.52,0],[3.43,9.97,.26,.33,-27,.52,0],[3.18,10.09,.27,.33,-27,.52,0],[5.71,9.74,.25,.34,-27,.52,0],[5.9,10.1,.25,.38,-27,.52,0],[8.22,9.8,.31,.36,-27,.52,0],[7.92,9.97,.31,.36,-27,.52,0],[11.01,9.83,.22,.3,-27,.52,0],[11.2,10.15,.28,.33,-27,.52,0],[5.42,9.88,.3,.42,-27,.52,0],[.37,9.92,.22,.39,-27,.52,0],[.21,10,.14,.4,-27,.52,0],[.6,10.26,.27,.42,-27,.52,0],[.4,10.36,.17,.41,-27,.52,0],[2.66,9.98,.26,.34,-27,.52,0],[2.42,10.11,.28,.33,-27,.52,0],[2.82,10.29,.26,.33,-27,.52,0],[2.57,10.41,.27,.33,-27,.52,0],[-.04,10.06,.17,.5,-27,.52,0],[-.21,10.14,.17,.5,-27,.52,0],[-.42,10.22,.19,.56,-27,.52,0],[.18,10.5,.15,.44,-27,.52,0],[-.46,10.45,.26,.11,-90,.52,0],[.04,10.57,.14,.44,-27,.52,0],[-.17,10.73,.17,.52,-27,.52,0],[-.32,10.81,.17,.51,-27,.52,0],[-.45,11.05,.27,.12,-90,.52,0],[10.71,9.99,.23,.31,-29,.52,0],[10.89,10.33,.24,.39,-28,.52,0],[5.11,10.02,.28,.4,-28,.52,0],[5.31,10.41,.28,.38,-27,.52,0],[10.4,10.15,.22,.31,-27,.52,0],[10.58,10.49,.24,.37,-27,.52,0],[4.79,10.19,.22,.39,-27,.52,0],[4.5,10.38,.29,.33,-27,.52,0],[5.01,10.57,.28,.38,-27,.52,0],[4.68,10.73,.31,.38,-27,.52,0],[7.57,10.16,.31,.33,-27,.52,0],[7.3,10.31,.31,.33,-27,.52,0],[7.76,10.52,.33,.32,-28,.52,0],[7.47,10.67,.31,.31,-27,.52,0],[8.42,10.19,.31,.31,-27,.52,0],[8.11,10.33,.3,.3,-27,.52,0],[5.61,10.26,.29,.4,-24,.52,0],[10.12,10.29,.23,.32,-28,.52,0],[10.29,10.64,.22,.37,-27,.52,0],[2.07,10.3,.26,.34,-27,.52,0],[1.83,10.42,.27,.33,-27,.52,0],[2.23,10.61,.25,.33,-27,.52,0],[1.99,10.73,.27,.34,-27,.52,0],[9.81,10.44,.23,.31,-28,.52,0],[9.47,10.62,.42,.29,-27,.52,0],[9.99,10.79,.22,.37,-28,.52,0],[9.66,10.95,.32,.38,-27,.52,0],[1.24,10.38,.13,.1,-90,.52,0],[6.94,10.49,.25,.34,-27,.52,0],[7.13,10.84,.25,.39,-27,.52,0],[6.6,10.65,.25,.34,-27,.52,0],[6.79,11.02,.25,.38,-27,.52,0],[3.84,10.77,.26,.33,-27,.52,0],[3.6,10.89,.27,.33,-27,.52,0],[3.99,11.07,.26,.34,-27,.52,0],[3.75,11.2,.27,.33,-27,.52,0],[6.28,10.81,.25,.34,-27,.52,0],[6.47,11.18,.26,.37,-27,.52,0],[11.58,10.9,.29,.37,-27,.52,0],[11.79,11.25,.33,.34,-27,.52,0],[5.98,10.99,.26,.34,-27,.52,0],[6.16,11.34,.25,.38,-27,.52,0],[8.8,10.96,.22,.31,-27,.52,0],[8.97,11.3,.22,.37,-27,.52,0],[11.26,11.04,.22,.4,-27,.52,0],[11.44,11.37,.23,.27,-27,.52,0],[1.02,11.08,.23,.39,-27,.52,0],[.84,11.17,.16,.39,-27,.52,0],[1.18,11.39,.22,.31,-27,.52,0],[.98,11.43,.16,.19,-27,.52,0],[3.23,11.07,.26,.34,-27,.52,0],[2.99,11.2,.27,.33,-27,.52,0],[3.38,11.37,.26,.32,-27,.52,0],[3.12,11.44,.27,.21,-27,.52,0],[8.51,11.1,.23,.32,-28,.52,0],[8.21,11.26,.25,.31,-27,.52,0],[8.66,11.4,.24,.28,-27,.52,0],[8.37,11.44,.09,.24,-90,.52,0],[5.67,11.15,.25,.34,-27,.52,0],[5.39,11.3,.25,.34,-27,.52,0],[5.07,11.38,.21,.34,-90,.52,0],[5.82,11.43,.25,.23,-27,.52,0],[10.96,11.19,.22,.4,-27,.52,0],[11.13,11.43,.12,.29,-90,.52,0],[.6,11.3,.16,.39,-27,.52,0],[.44,11.35,.16,.33,-27,.52,0],[2.63,11.39,.26,.33,-27,.52,0],[2.39,11.42,.14,.26,-90,.52,0],[7.96,11.37,.23,.31,-90,.52,0],[.18,11.43,.16,.2,-27,.52,0],[.01,11.43,.11,.16,-90,.52,0],[7.6,11.45,.07,.25,-90,.52,0],[5.62,2.45,2.52,.49,-26,.95,1],[7.91,2.51,2.32,.63,73,.95,1],[4.72,4.12,2.1,.53,65,.95,1],[6.43,2.25,1.79,.46,-28,.95,1],[5.64,4.84,.75,.43,-29,.95,1],[8.31,.57,2.2,.53,64,.95,1],[9.7,.37,1.94,.53,63,.95,1],[10.62,.18,1.76,.53,61,.95,1],[9.92,1.72,2.15,.46,-26,.95,1],[10.24,2.41,2.22,.49,-25,.95,1],[10.61,4.34,2.24,.46,-25,.95,1],[11.02,5.15,2.31,.73,-25,.95,1],[11.52,6.33,2.03,.63,-23,.95,1],[12.41,4.1,1.41,.53,66,.95,1],[13.3,5.93,1.65,.53,64,.95,1],[14.18,7.77,1.61,.53,63,.95,1],[14.99,9.38,1.22,.53,63,.95,1]],p:[[.95,1,11.77,6.48,11.38,6.72,11.72,6.58],[.52,2,-.4,7.76,-.5,7.76,-.5,8.29,-.5,8.04,-.32,8.03,-.3,7.98],[.52,2,3.52,7.85,3.52,7.99,3.62,8.19,3.76,8.16,3.82,8.09,3.81,7.93,3.64,7.83],[.52,2,3.43,8.01,3.21,8.06,3.29,8.26,3.24,8.39,3.51,8.29],[.52,2,3.38,8.41,3.39,8.59,3.54,8.69,3.72,8.69,3.61,8.34],[.95,1,15.04,10.77,15.01,10.91,15.19,11.21,15.17,11.31,15.29,11.46,15.48,11.46],[.52,2,10.63,11.15,10.55,11.28,10.57,11.44,10.88,11.48,10.72,11.16],[.52,2,10.34,11.23,10.34,11.33,10.24,11.34,10.25,11.48,10.5,11.48,10.4,11.23],[1.35,2,1.68,3.57,2.85,3.03,4.45,5.44,.52,7.58,.04,6.76,2.47,5.6]],t:[14.69,1.53,2.47,-.1,2.6,2.29,11.89,9.64,13.21,2.57,.42,3.81,12.53,-.4,11.56,7.53,14.49,-.01,1.76,3.06,.59,2.4,5.7,.09,14.89,5.83,1.05,2.98,12.17,-.15,3.08,3.19,13.04,.75,12.35,10.62,13.49,-.34,.26,3.33,1.63,5.65,12.98,10.65,3,6.89,.95,1.38,1.88,2.8,12.22,8.06,1.12,4.81,1.02,5.31,12.78,-.19,2.39,2.14,5.04,.29,.04,2.44,5.21,-.19,15.01,.87,5.9,-.3,4.61,.23,13.26,2.02,14.94,.19,14.84,.65,15.4,-.15,1.91,5.17,.28,2.62,6.25,-.09,1.55,.65,13.54,2.22,5.69,.49,12.51,.37,3.06,2.19,3.87,-.24,2.25,1.3,12.25,.47,15.24,.92,12.04,7.53,12.98,7.83,14.49,.42,1.81,2.49,.42,1.23,4.6,5.21,13.12,1.69,3.23,2.44,1.81,4.93,.14,2.78,.47,1.45,.67,5.41,2.12,-.02,15.14,1.63,13.54,1.71,-.19,1.22,4.1,-.2,1.35,2.68,4.48,.46,12.75,10.68,2.73,1.86,12.07,9.28,.84,1.12,14.86,1.91,1.51,4.09,3.24,.42,5.49,.14,13.97,-.19,4.23,1.17,2.07,2.12,14.84,-.19,.56,2.86,13.11,1.08,.67,1.43,-.27,5.45,4.76,.56,14.1,1.22,2.14,4.96,3.16,2.7,3.99,4.45,13.36,.74,1.05,.26,5.52,-.12,1.05,5.06,.82,4.78,13.26,.09,12.83,10.93,13.92,2.06,.89,3.24,14.39,1.08,1.59,4.7,13.17,.49,1.2,4.04,1.51,5.39,3.82,1.63,4.02,.44,13.83,2.44,1.83,1.25,12.15,.26,14.05,1.46,.18,4.35,4.63,.79,12.5,7.71,12.1,9.94,1.81,3.57,10.78,7.55,3.16,.75,.16,1.88,13.55,-.09,4.18,4.68,.61,3.57,14,.87,.16,4.04,1.53,2.95,-.19,2.45,13.78,1.23,.32,2.86,1.17,5.72,2.93,2.02,2.25,2.37,2.93,2.85,4.35,-.05,1.53,5.19,13.59,.9,14.53,.89,3.38,-.42,-.12,2.88,1.99,5.42,1.79,1.81,.29,2.06,12.27,.95,15.09,1.94,3.31,1.81,4.5,1.07,.69,2.7,.49,1.73,14.16,.13,14.33,1.26,14.38,.24]}];var $e=16,Je=12,Ni=20,Mh=15,g2=sr.map(i=>i.path),Ae=[{c:[50,55,95],r:[2.8,3.1,3.5],d:[6,12,23],t:[8,7,6]},{c:[70,70,110],r:[2.5,2.8,3.1],d:[5,11,20],t:[24,22,20],sp:1.05,slow:[.55,.47,.4]},{c:[120,120,190],r:[3.9,4.3,4.8],d:[26,54,108],t:[46,43,40],sp:1.2},{c:[150,140,220],r:[1.75,1.95,2.2],d:[17,35,68],t:[28,26,23],kn:.38},{c:[100,90,140],r:[2.3,2.6,3],d:[0,0,0],t:[90,80,70],up:[.77,.68,.6]},{c:[110,100,160],r:[2.1,2.4,2.7],d:[10,21,43],t:[10,10,10],shop:500},{c:[170,160,240],r:[3.2,3.6,4],d:[19,38,76],t:[20,19,18],ch:[4,5,6],shop:1e3},{c:[240,220,330],r:[4.6,5.2,5.8],d:[85,175,360],t:[60,56,52],shop:2e3},{c:[340,300,450],r:[5,5.6,6.4],d:[66,137,282],t:[56,52,48],sp:1.9,shop:3500}],mi=[{hp:30,v:.95,m:6,l:1,a:0,z:1},{hp:17,v:1.85,m:5,l:1,a:0,z:.74},{hp:62,v:.8,m:11,l:1,a:4,z:1.1},{hp:80,v:.85,m:12,l:2,a:0,z:1.15},{hp:950,v:.5,m:140,l:6,a:3,z:2.2}],yh=i=>{i.r=i.r+1831565813|0;let t=Math.imul(i.r^i.r>>>15,1|i.r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function x2(i){let t=g2[i],e=[],n=0;for(let r=0;r<t.length-1;r++){let a=t[r+1][0]-t[r][0],o=t[r+1][1]-t[r][1],l=Math.sqrt(a*a+o*o);e.push({x:t[r][0],y:t[r][1],dx:a/l,dy:o/l,l,s:n}),n+=l}let s=new Set(sr[i].block.map(r=>r[0]+","+r[1]));for(let r=0;r<Je;r++)for(let a=0;a<$e;a++)for(let o of e){let l=Math.max(0,Math.min(o.l,(a-o.x)*o.dx+(r-o.y)*o.dy)),c=o.x+o.dx*l-a,u=o.y+o.dy*l-r;if(c*c+u*u<.36){s.add(a+","+r);break}}return{seg:e,L:n,set:s,end:sr[i].base}}var rr=(i,t)=>{for(let e of i.seg)if(t<=e.s+e.l||e===i.seg[i.seg.length-1]){let n=t-e.s;return[e.x+e.dx*n,e.y+e.dy*n,e.dx,e.dy]}};function Sh(i,t){let e=x2(t);return{r:i|0,map:t,P:e,tick:0,pl:new Map,z:[],t:[],p:[],q:[],lives:20,wave:0,st:"prep",tm:25*Ni,id:1,ev:[],kills:0,occ:new Map,sq:0}}var ar=(i,t,e)=>t>=0&&e>=0&&t<$e&&e<Je&&!i.P.set.has(t+","+e)&&!i.occ.has(t+","+e)&&!(Math.abs(t-i.P.end[0])<1&&Math.abs(e-i.P.end[1])<1),Xf=i=>{let t=0;for(let e of i.pl.values())e.off||t++;return Math.max(1,t)};function Ul(i,t,e){let n=i.pl.get(t);if(e[0]==="j"){n?(n.off=0,n.n=e[1]):i.pl.set(t,{id:t,n:e[1],m:240+i.wave*70,off:0,bt:0,k:0,jw:i.wave,ix:i.pl.size%4}),i.ev.push(["j",e[1]]);return}if(n){if(e[0]==="l"){n.off=1,i.ev.push(["l",n.n]);return}if(!(i.st==="over"||i.st==="win")){if(e[0]==="b"){let s=e[1],r=e[2],a=e[3];if(!Ae[s]||!Number.isInteger(r)||!Number.isInteger(a)||!ar(i,r,a)||n.m<Ae[s].c[0])return;n.m-=Ae[s].c[0];let o={id:i.id++,k:s,x:r,y:a,lv:0,cd:6,o:t,sp:Ae[s].c[0],tx:r,ty:a};i.t.push(o),i.occ.set(r+","+a,o),i.ev.push(["b",o])}else if(e[0]==="u"){let s=i.t.find(r=>r.id===e[1]);if(!s||s.o!==t||s.lv>1||n.m<Ae[s.k].c[s.lv+1])return;s.lv++,n.m-=Ae[s.k].c[s.lv],s.sp+=Ae[s.k].c[s.lv],i.ev.push(["u",s])}else if(e[0]==="s"){let s=i.t.findIndex(a=>a.id===e[1]);if(s<0||i.t[s].o!==t)return;let r=i.t[s];n.m+=Math.floor(r.sp*.7),i.t.splice(s,1),i.occ.delete(r.x+","+r.y),i.ev.push(["s",r])}else if(e[0]==="n"){if(i.st==="prep"&&i.tm>10){let s=Math.floor(i.tm/Ni*1.5);for(let r of i.pl.values())r.off||(r.m+=s);i.tm=1}}else if(e[0]==="h"){let s=i.z.find(o=>o.id===e[1]);if(!s||i.tick<n.bt)return;n.bt=i.tick+5;let[r,a]=rr(i.P,s.d);i.p.push({k:5,x:r+(yh(i)-.5)*3,y:a+4,z:s.id,tx:r,ty:a,a:0,n:7,d:5+i.wave*1.6,o:t})}}}}function _2(i){let t=++i.wave,e=[],n=(s,r,a,o)=>{for(let l=0;l<r;l++)e.push([Math.round(o+l*a),s])};n(0,5+Math.floor(t*1.6),Math.max(9,26-t),0),t>1&&n(1,t%3===2?6+t*2:2+t,t%3===2?7:16,60),t>3&&n(2,Math.floor(t*.8),26,90),t>5&&n(3,Math.floor((t-3)*.6),34,120),t%5===0&&n(4,t===15?3:t===10?2:1,110,70),e.sort((s,r)=>s[0]-r[0]||s[1]-r[1]),i.q=e,i.wt=0,i.st="wave",i.ev.push(["w",t])}function Wf(i,t,e=0,n){let s=i.wave-1,r=Xf(i),a=(n||mi[t].hp)*(1+.17*s+.035*s*s)*(1+.62*(r-1));i.z.push({id:i.id++,k:t,d:e,pd:e,hp:a,mx:a,slow:0,sf:1,stun:0,v:mi[t].v*(.93+yh(i)*.14),o:(yh(i)-.5)*.5,hit:0})}function ns(i,t,e,n,s=1){if(t.hp<=0)return;let r=mi[t.k].a;if(s&&r&&(e=Math.max(e*.35,e-r)),t.hp-=e,t.hit=3,t.hp<=0){i.kills++;let a=Xf(i),o=mi[t.k].m*(.5+.5/a);for(let c of i.pl.values())c.off||(c.m+=o);let l=i.pl.get(n);l&&l.k++,i.ev.push(["k",t])}}function qf(i){if(i.tick++,i.st==="over"||i.st==="win")return;if(i.st==="prep")--i.tm<=0&&_2(i);else{for(i.wt++;i.q.length&&i.q[0][0]<=i.wt;)Wf(i,i.q.shift()[1]);if(!i.q.length&&!i.z.length){if(i.wave>=Mh){i.st="win",i.ev.push(["win"]);return}i.st="prep",i.tm=12*Ni;for(let n of i.pl.values())n.off||(n.m+=28+i.wave*6);i.ev.push(["c",i.wave])}}for(let n of i.z){if(n.pd=n.d,n.hit&&n.hit--,n.stun>0){n.stun--;continue}let s=n.v/Ni;n.slow>0&&(n.slow--,s*=n.k===4?(1+n.sf)/2:n.sf),n.d+=s,n.d>=i.P.L-.15&&(n.hp=-1,n.out=1,i.lives-=mi[n.k].l,i.ev.push(["x",n]),i.lives<=0&&(i.lives=0,i.st="over",i.ev.push(["over"])))}let t=[];for(let n of i.z)if(n.hp>0){let s=rr(i.P,n.d);n.x=s[0],n.y=s[1],t.push(n)}let e=i.t.filter(n=>n.k===4);for(let n of i.t){n.an&&n.an--;let s=Ae[n.k],r=n.lv,a=s.r[r];if(n.cd>0){let h=1;if(n.k!==4)for(let f of e){let d=Ae[4].r[f.lv]+.3,p=f.x-n.x,v=f.y-n.y;p*p+v*v<=d*d&&(h=Math.min(h,Ae[4].up[f.lv]))}n.bo=h<1,n.cd-=1/h;continue}let o=null;if(n.k===3||n.k===4||n.k===5){let h=t.filter(f=>{let d=f.x-n.x,p=f.y-n.y;return d*d+p*p<=a*a&&f.hp>0});if(!h.length)continue;if(n.k===3)for(let f of h)ns(i,f,s.d[r],n.o,0),f.k!==4?f.d=Math.max(0,f.d-s.kn):f.d-=.04;else if(n.k===5)for(let f of h)ns(i,f,s.d[r],n.o,0);else for(let f of h)f.k!==4&&(f.stun=Math.max(f.stun,10+r*5));n.cd=s.t[r],n.an=12,i.ev.push(["f",n]);continue}if(n.k===6||n.k===7){for(let d of t){if(d.hp<=0)continue;let p=d.x-n.x,v=d.y-n.y;p*p+v*v<=a*a&&(!o||(n.k===7?d.hp>o.hp:d.d>o.d))&&(o=d)}if(!o)continue;let h=[[o.x,o.y]],f=new Set([o.id]);if(n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,ns(i,o,s.d[r],n.o,0),n.k===6)for(let d=1,p=o;d<s.ch[r];d++){let v=null,g=3.2;for(let m of t){if(m.hp<=0||f.has(m.id))continue;let _=m.x-p.x,T=m.y-p.y,b=_*_+T*T;b<g&&(g=b,v=m)}if(!v)break;f.add(v.id),h.push([v.x,v.y]),ns(i,v,s.d[r],n.o,0),p=v}else for(let d of t){let p=d.x-o.x,v=d.y-o.y;d!==o&&d.hp>0&&p*p+v*v<1.3&&(ns(i,d,s.d[r]*.25,n.o,0),d.k!==4&&(d.stun=Math.max(d.stun,12)))}i.ev.push(["f",n]),i.ev.push(["z",n,h]);continue}for(let h of t){if(h.hp<=0)continue;let f=h.x-n.x,d=h.y-n.y;f*f+d*d<=a*a&&(!o||(n.k===1?(h.slow>0?0:1e3)+h.d>(o.slow>0?0:1e3)+o.d:h.d>o.d))&&(o=h)}if(!o)continue;let l=o.x-n.x,c=o.y-n.y,u=Math.sqrt(l*l+c*c);n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,i.p.push({k:n.k,x:n.x,y:n.y,z:o.id,tx:o.x,ty:o.y,a:0,n:Math.max(2,Math.round(u*(n.k===0?1.3:n.k===1?2.6:5))),d:s.d[r],o:n.o,l:r}),i.ev.push(["f",n])}for(let n of i.p){n.a++;let s=i.z.find(r=>r.id===n.z&&r.hp>0);if(s&&s.x!==void 0&&(n.tx=s.x,n.ty=s.y),n.a>=n.n){n.done=1;let r=Ae[n.k];if(r&&r.sp){for(let a of t){let o=a.x-n.tx,l=a.y-n.ty;o*o+l*l<=r.sp*r.sp&&(ns(i,a,n.d,n.o,n.k===1),n.k===1&&(a.slow=44,a.sf=r.slow[n.l]))}i.ev.push(["h",n])}else s&&ns(i,s,n.d,n.o,n.k===0),i.ev.push(["h",n])}}i.p=i.p.filter(n=>!n.done);for(let n of i.z)if(n.hp<=0&&!n.out&&n.k===3)for(let s=0;s<2;s++)Wf(i,1,Math.max(0,n.d-s*.5));i.z=i.z.filter(n=>n.hp>0)}function Zf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new He;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Yf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let p=Yf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Yf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?xn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new rn(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let v=u.getComponent(f,p);o.setComponent(f+h,p,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var v2=new Float64Array(1),C3=new Int32Array(v2.buffer);var bh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var y2=we;function H(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=1,u=1){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new y2().compose(new F(e,n,s),new an().setFromEuler(new An(r,a,o)),new F(l,c,u)));let h=i.attributes.position.count,f=new Float32Array(h*3),d=new ue(t);for(let p=0;p<h;p++)d.toArray(f,p*3);return i.setAttribute("color",new rn(f,3)),i.deleteAttribute("uv"),i}var Te=i=>Zf(i);var ii=(i={})=>new vn({vertexColors:!0,...i}),fa=(i={})=>new vn({vertexColors:!0,flatShading:!0,...i});var Zt=(i,t,e)=>new Rn(i,t,e),zt=(i,t,e,n=8)=>new Zi(i,t,e,n),ve=(i,t=10,e=8)=>new wi(i,t,e),Fi=(i,t=1)=>new qs(i,t),Ui=(i,t,e=8)=>new Vs(i,t,e),lr=(i,t,e=6.283)=>new Ti(i,t,6,14,e),Se=i=>(i-($e-1)/2)*2,be=i=>(i-(Je-1)/2)*2;function Eh(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Gs(n);return s.colorSpace=Qe,s}var or="#8fb56a",wh="#6f9450",da=(i,t=1)=>[H(ve(.27*t,10,8),or,0,i,0,0,0,0,1,1.08,.95),H(ve(.085*t,7,6),"#fffbe0",.11*t,i+.05*t,.22*t),H(ve(.07*t,7,6),"#fffbe0",-.11*t,i+.03*t,.22*t),H(ve(.034*t,5,4),"#b3202c",.12*t,i+.04*t,.295*t),H(ve(.03*t,5,4),"#b3202c",-.1*t,i+.02*t,.28*t),H(Zt(.2*t,.07*t,.06*t),"#3a1f24",.02*t,i-.13*t,.22*t,0,0,.2),H(Zt(.045*t,.05*t,.05*t),"#f2edd8",.06*t,i-.11*t,.25*t),H(ve(.06*t,5,4),wh,.27*t,i,0),H(ve(.06*t,5,4),wh,-.27*t,i,0)];var Jf=()=>[Te([H(zt(.22,.26,.58,9),"#e8eef6",0,.86,0),H(Zt(.08,.4,.03),"#c5283d",0,.9,.235,-.05),H(zt(.27,.27,.07,9),"#2a3348",0,.58,0),...da(1.38),H(ve(.285,9,6),"#2b211c",0,1.47,-.05,0,0,0,1,.7,1),H(Zt(.34,.26,.1),"#6b4226",-.34,.5,.22),H(Zt(.12,.06,.05),"#3a2415",-.34,.66,.22)]),Te([H(zt(.2,.24,.56,9),"#14b07a",0,.86,0),H(zt(.246,.246,.06,9),"#f5f27a",0,.84,0),...da(1.36),H(new wi(.33,12,7,0,6.283,0,1.75),"#14b07a",0,1.42,-.03),H(Zt(.4,.05,.2),"#0c7a54",0,1.53,.27),H(Zt(.56,.56,.46),"#14b07a",0,1,-.42),H(Zt(.58,.1,.48),"#0c7a54",0,1.24,-.42),H(Zt(.3,.2,.02),"#fff",0,1,-.66)]),Te([H(ve(.42,11,8),or,0,1.02,0,0,0,0,1.18,.72,.8),H(zt(.3,.24,.5,9),"#1f1f2b",0,.82,0),H(Zt(.1,.34,.3),"#1f1f2b",.22,1.1,.02),H(Zt(.1,.34,.3),"#1f1f2b",-.22,1.1,.02),H(ve(.2,8,6),or,.48,1.1,0),H(ve(.2,8,6),or,-.48,1.1,0),H(zt(.27,.27,.12,9),"#d42a48",0,.56,0),...da(1.5,.92),H(zt(.262,.262,.07,12),"#d42a48",0,1.6,0)]),Te([H(Ui(.42,.95,10),"#c04be0",0,.72,0),H(zt(.22,.26,.4,9),"#ff7ab0",0,1.04,0),...da(1.42),H(ve(.3,10,7),"#8a4b8f",0,1.52,-.04,0,0,0,1,.8,1),...[0,1,2,3,4,5].map(i=>H(zt(.075,.075,.2,7),i%2?"#ffd23f":"#5fe0ff",Math.cos(i*1.05)*.24,1.68+i%3*.03,Math.sin(i*1.05)*.2-.04,0,i,1.57)),H(Zt(.34,.28,.12),"#ffd23f",.44,.66,.16),H(lr(.13,.02),"#8a5a34",.44,.86,.16)]),Te([H(ve(.47,13,10),or,0,.9,.04,0,0,0,1,.98,.95),H(new wi(.485,13,8,0,6.283,.75,1.1),"#f4f1e6",0,.92,.04,0,0,0,1,1,.96),H(zt(.43,.4,.42,12),"#3a5fb0",0,.5,0),H(zt(.44,.44,.05,12),"#ffd23f",0,.66,0),...da(1.52,1.12),H(ve(.3,9,6),"#4a4038",0,1.56,-.1,0,0,0,1.02,.55,.95),H(Zt(.3,.06,.06),"#2b211c",.02,1.47,.3),H(lr(.25,.035),"#ffd23f",0,1.27,.1,1.25),H(zt(.11,.11,.03,12),"#ffd23f",0,1.1,.5,1.57),H(Zt(.62,.8,.03),"#fffdf2",.52,1.1,.5,-.25,.35,.08),H(Zt(.44,.14,.03),"#d42a48",.53,1.32,.52,-.25,.35,.08),...[0,1,2].map(i=>H(Zt(.42,.04,.03),"#8a93a0",.53,1.14-i*.1,.55+i*.02,-.25,.35,.08)),H(lr(.12,.02),"#c6d0d8",-.44,.66,.28)])],Kf=()=>Te([H(Zt(.15,.46,.17),"#33405c",0,-.22,0),H(Zt(.17,.12,.28),"#2a1f1a",0,-.46,.05)]),jf=()=>Te([H(zt(.065,.06,.5,6),or,0,-.25,0),H(ve(.085,6,5),wh,0,-.53,0),H(zt(.085,.08,.18,6),"#c9c2ae",0,-.06,0)]),Bl=["#ff7420","#2b7de0","#36b37e","#c04be0"],Fl,pa=(i,t="#d39a66")=>[H(ve(.23,10,8),t,0,i,0),H(ve(.032,5,4),"#111",.085,i+.03,.205),H(ve(.032,5,4),"#111",-.085,i+.03,.205),H(ve(.03,5,4),"#b9805a",0,i-.02,.23)],Th=(i="#2b7de0")=>[H(zt(.15,.15,.06,12),i,0,0,.14),H(Zt(.27,.06,.34),i,0,0,0),H(zt(.14,.14,.06,12),i,0,0,-.17),H(Zt(.04,.07,.2),"#fff",.06,.05,.1,0,.5),H(Zt(.04,.07,.2),"#fff",-.06,.05,.1,0,-.5)];function kl(i,t=0,e=0){Fl=Fl||{m:ii(),f:fa()};let n=new Ve,s=new Ve,r=(u,h)=>{let f=new Oe(u,h?Fl.f:Fl.m);return f.castShadow=f.receiveShadow=!0,f},a=Bl[e],o=t>1,l="#ffd23f",c=[H(zt(.84,.9,.14,20),"#cfd3d6",0,.07,0),H(zt(.86,.86,.06,20),a,0,.13,0),H(zt(.74,.74,.05,20),"#e9e4d8",0,.155,0)];for(let u=0;u<=t;u++)c.push(H(ve(.1,7,5),o?l:"#fff",-.14*t+u*.28,.2,.82));if(n.add(r(Te(c)),s),s.position.y=.18,n.turn=s,i===0){s.add(r(Te([H(Ui(.44,1.1,12),"#e0457b",0,.52,0),H(zt(.2,.27,.42,10),"#e0457b",0,.95,0),...[0,1,2,3,4,5,6].map(h=>H(ve(.05,5,4),h%2?"#fff":l,Math.cos(h*.9)*(.38-h*.02),.2+h*.11,Math.sin(h*.9)*(.38-h*.02))),...pa(1.34),H(ve(.285,11,8),o?l:"#7a3fa0",0,1.38,-.06,0,0,0,1,1.05,.95),H(Ui(.3,.34,11),o?l:"#7a3fa0",0,1.12,-.02),H(zt(.07,.07,.4,6),"#d39a66",-.3,.9,.12,.5,0,-.6),H(Zt(.56,.3,.4),"#a06b3e",-.5,.17,-.2,0,.4),...[0,1,2].map(h=>H(Zt(.12,.05,.34),["#2b7de0","#ff7420","#36c275"][h],-.5+(h-1)*.13,.36,-.2,.5,.4))])));let u=new Ve;if(u.position.set(.27,1.06,0),u.add(r(Te([H(zt(.065,.065,.5,6),"#d39a66",0,.24,0),...Th(o?l:"#2b7de0").map(h=>(h.applyMatrix4(new we().makeRotationX(.4).setPosition(0,.58,.02)),h))]))),t){let h=r(Te(Th("#ff7420")));h.position.set(0,.74,-.02),h.rotation.x=.4,u.add(h)}s.add(u),n.swing=u}else if(i===1){s.add(r(Te([H(Zt(1.05,.5,.66),"#e8413c",0,.38,0),H(Zt(1.12,.07,.74),"#f4f1e6",0,.66,0),H(zt(.17,.17,.07,10),"#1b2028",.56,.17,0,0,0,1.57),H(zt(.17,.17,.07,10),"#1b2028",-.56,.17,0,0,0,1.57),...[0,1,2].map(h=>H(zt(.085,.065,.2,9),"#c9823f",-.36+h*.2,.79,-.2)),...[0,1,2].map(h=>H(zt(.088,.088,.05,9),"#fff3dc",-.36+h*.2,.91,-.2)),H(zt(.03,.03,1.5,5),"#c6d0d8",0,1.2,-.3),H(Ui(.86,.36,8),o?l:a,0,1.95,-.3),...[0,1,2,3].map(h=>H(Ui(.868,.362,8,1),"#fff",0,1.949,-.3,0,0,0,.001,1,.001))])));let u=new Ve;u.position.set(.1,1,.12),u.add(r(Te([H(zt(.27,.33,.5,12),"#dfe6ea",0,0,0),H(zt(.1,.27,.12,12),"#c6d0d8",0,.3,0),H(ve(.06,6,5),"#1b2028",0,.39,0),H(zt(.05,.085,.62,8),"#dfe6ea",0,.12,.42,1.15),H(lr(.2,.035,3.14),"#1b2028",0,.02,-.3,0,1.57,1.57)]))),t&&u.scale.setScalar(1+t*.15),s.add(u),n.drum=u}else if(i===2){s.add(r(Te([...[-1,1].flatMap(f=>[H(Zt(.14,.14,1.4),"#8a5a34",f*.42,.12,0),H(Zt(.12,1,.14),"#a06b3e",f*.42,.55,.1,-.2),H(Zt(.12,.9,.12),"#7a4f2c",f*.42,.5,-.25,.5)]),H(zt(.08,.08,1,7),o?l:a,0,1,0,0,0,1.57),...[.5,-.5].flatMap(f=>[.56,-.56].map(d=>H(zt(.18,.18,.1,10),"#5d3820",d,.18,f,0,0,1.57)))])));let u=new Ve;u.position.y=1,u.add(r(Te([H(Zt(.12,.12,1.5),"#c08a50",0,0,-.45),H(zt(.28,.16,.16,9),"#8a5a34",0,.08,-1.15),H(Zt(.34,.34,.3),"#6b4a30",0,-.02,.36)])));let h=r(Ol(),1);h.scale.setScalar(.62+t*.08),h.position.set(0,.3,-1.15),u.add(h),s.add(u),n.arm=u,n.ammo=h}else if(i===3){s.add(r(Te([H(zt(.4,.46,.3,10),"#39424e",0,.15,0),H(zt(.43,.43,.05,12),"#c6d0d8",0,.31,0),H(Zt(.17,.34,.18),"#24384f",.11,.5,0),H(Zt(.17,.34,.18),"#24384f",-.11,.5,0),H(zt(.22,.27,.5,10),"#fff",0,.9,0),H(Zt(.3,.36,.03),o?l:a,0,.84,.25),...pa(1.34,"#a9683c"),H(zt(.19,.22,.17,12),"#1f1f2b",0,1.56,0),H(Zt(.2,.05,.05),"#1b1210",0,1.28,.22),H(zt(.06,.06,.66,6),"#a9683c",.26,1.36,0,0,0,-.35),H(zt(.06,.06,.66,6),"#a9683c",-.26,1.36,0,0,0,.35)])));let u=new Ve;u.position.y=1.86;let h=[H(zt(.62,.56,.05,22),o?"#ffd98a":"#f2d9a2",0,0,0)];for(let f=0;f<9;f++)h.push(H(zt(.07,.07,.02,7),"#c98a4a",Math.cos(f*2.4)*(.12+f*.05),.03,Math.sin(f*2.4)*(.12+f*.05)));u.add(r(Te(h))),u.scale.setScalar(1+t*.12),s.add(u),n.roti=u}else if(i===4){s.add(r(Te([H(Zt(.66,.16,1.5),"#39424e",0,.3,0),H(Zt(.64,.56,.46),o?l:a,0,.64,.5),H(Zt(.56,.24,.04),"#bfe9ff",0,.76,.74),H(Zt(.05,.26,.34),"#bfe9ff",.33,.76,.5),H(Zt(.05,.26,.34),"#bfe9ff",-.33,.76,.5),H(ve(.06,6,5),"#fff6cc",.22,.48,.74),H(ve(.06,6,5),"#fff6cc",-.22,.48,.74),H(Zt(.72,.3,.05),"#8a5a34",0,.52,-.74),H(Zt(.05,.3,.94),"#8a5a34",.35,.52,-.26),H(Zt(.05,.3,.94),"#8a5a34",-.35,.52,-.26),...[[.3,-.5],[-.3,-.5],[.3,.5],[-.3,.5]].map(([h,f])=>H(zt(.18,.18,.12,11),"#1b2028",h,.2,f,0,0,1.57)),...[0,1,2,3,4,5].map(h=>H(Zt(.28,.12,.36),h%2?"#e6e2d4":"#fffdf2",h%2?.16:-.16,.5+Math.floor(h/2)*.13,-.44+h%3*.2,0,h*.2)),...[0,1,2].map(h=>H(Zt(.3,.03,.04),"#8a93a0",-.16,.58+h*.13,-.24))])));let u=r(Te([H(Ui(.24+t*.06,.46,12,1),o?"#ff7420":"#e8413c",0,0,.24,-1.57),H(zt(.06,.06,.14,7),"#fff",0,0,0,1.57),H(zt(.03,.03,.2,5),"#39424e",0,-.14,0)]));u.position.set(0,1.1,.5),s.add(u),n.horn=u}else if(i===5){s.add(r(Te([H(Zt(1.15,.26,.44),o?l:"#39424e",.05,.62,.3),H(Zt(1.05,.06,.34),"#ff6a1f",.05,.75,.3),...[[-.42,.14],[.52,.14],[-.42,.46],[.52,.46]].map(([h,f])=>H(zt(.03,.03,.5,5),"#1b2028",h,.26,f)),...[0,1,2,3,4,5,6].flatMap(h=>[H(zt(.012,.012,.66,4),"#e9c98a",-.38+h*.145,.82,.36,1.57),H(Zt(.075,.07,.3),h%2?"#8a4a22":"#a85a2a",-.38+h*.145,.83,.26)]),H(zt(.22,.3,.66,10),"#f4f1e6",0,.52,-.3),H(Zt(.34,.42,.03),a,0,.56,-.03),...pa(1.1,"#a9683c").map(h=>h.translate(0,0,-.3)),H(zt(.235,.245,.09,12),"#e8413c",0,1.24,-.3)])));let u=new Ve;u.position.set(.32,.86,-.2),u.add(r(Te([H(zt(.05,.05,.42,6),"#a9683c",0,.16,.1,.6),H(zt(.02,.02,.2,4),"#8a5a34",0,.38,.26,.6),H(zt(.2,.2,.03,14),o?"#ff7420":"#e9c98a",0,.58,.38,2.1)]))),s.add(u),n.fan=u}else if(i===6){s.add(r(Te([H(Zt(.17,.44,.2),"#3a5fb0",.12,.26,0),H(Zt(.17,.44,.2),"#3a5fb0",-.12,.26,0),H(zt(.24,.28,.56,10),"#fff",0,.74,0),H(Zt(.3,.03,.03),a,0,.9,.25),...pa(1.22),H(ve(.235,9,5),"#dfe3e8",0,1.3,-.07,0,0,0,1,.6,.9),H(lr(.07,.015),"#111",.085,1.25,.21),H(lr(.07,.015),"#111",-.085,1.25,.21),H(zt(.055,.055,.4,6),"#d39a66",-.3,.78,.08,.4,0,-.5)])));let u=new Ve;u.position.set(.3,.98,0);let h=[H(zt(.055,.055,.4,6),"#d39a66",0,.18,0),H(zt(.05,.05,.42,7),o?l:"#ff7ab0",0,.52,.02),H(new Ti(.27,.04,7,18),o?l:"#ff7ab0",0,1,.02)];for(let f=-3;f<4;f++){let d=2*Math.sqrt(.07-(f*.07)**2);h.push(H(Zt(.014,d,.014),"#8ff0ff",f*.07,1,.02),H(Zt(d,.014,.014),"#8ff0ff",0,1+f*.07,.02))}u.add(r(Te(h))),s.add(u),n.swing=u}else if(i===7){s.add(r(Te([H(zt(.5,.56,.1,10),"#8a5a34",0,.06,0),H(Ui(.4,.9,10),o?"#e9b82a":"#2a7a72",0,.5,0),H(zt(.2,.26,.3,9),o?"#e9b82a":"#2a7a72",0,.86,0),H(Zt(.12,.6,.03),a,0,.6,.27,-.3),...pa(1.18,"#b87743"),H(ve(.14,7,6),"#f4f1e6",0,1.02,.15,0,0,0,1,1.3,.6),H(zt(.2,.235,.13,12),"#14263a",0,1.36,0),H(zt(.05,.05,.5,6),"#b87743",.3,1.1,.06,.3,0,-.5),H(zt(.05,.05,.5,6),"#b87743",-.3,1.1,.06,.3,0,.5)])));let u=new Ve;u.position.y=2.15,u.add(r(Te([H(Fi(.42),"#6f7d9a",0,0,0,0,0,0,1.2,.6,1),H(Fi(.32),"#8796b5",.4,.05,.08,0,1,0,1.1,.6,1),H(Fi(.32),"#5c6987",-.4,-.02,-.05,0,2,0,1.1,.6,1),H(Fi(.26),"#9aa8c4",.05,.22,.05),...[0,1,2,3,4,5,6].map(h=>H(zt(.012,.012,.18,4),"#8fdcff",-.42+h*.14,-.36-h%3*.07,h%2*.16-.08))]),1)),u.scale.setScalar(1+t*.14),s.add(u),n.cloud=u}else if(i===8){s.add(r(Te([H(Zt(.9,.2,1.1),"#6b4226",0,.34,-.05),...[-1,1].flatMap(f=>[H(zt(.34,.34,.12,14),"#3a2415",f*.52,.34,.12,0,0,1.57),H(zt(.12,.12,.15,10),l,f*.52,.34,.12,0,0,1.57),H(Zt(.12,.5,.5),"#8a5a34",f*.34,.62,.05)])])));let u=new Ve;u.position.set(0,.86,.05),u.rotation.x=-.5,u.add(r(Te([H(zt(.42,.5,1.25,16),o?"#ff7420":"#e9b82a",0,0,.3,1.57),H(zt(.5,.5,.14,16),"#b8860f",0,0,.9,1.57),H(ve(.49,12,9),o?"#ff7420":"#e9b82a",0,0,-.34),H(zt(.44,.44,.1,16),a,0,0,.15,1.57),H(zt(.04,.04,.3,5),"#c98a4a",0,.5,-.4)])));let h=r(Ol(),1);h.scale.setScalar(.88+t*.06),h.position.set(0,0,1.02),u.add(h),s.add(u),n.gun=u,n.ammo=h}return n.scale.setScalar(.92),s.scale.setScalar(1+t*.07),n}function Ol(){let i=[H(ve(.4,10,8),"#8fa32e",0,0,0,0,0,0,1,1.12,1),H(zt(.05,.06,.22,5),"#6b4a22",0,.52,0)];for(let t=0;t<40;t++){let e=1-2*(t+.5)/40,n=Math.sqrt(1-e*e),s=t*2.4,r=new F(Math.cos(s)*n,e,Math.sin(s)*n),a=new an().setFromUnitVectors(new F(0,1,0),r),o=new An().setFromQuaternion(a);i.push(H(Ui(.075,.18,4),t%3?"#a9bd3a":"#74871f",r.x*.43,r.y*.48,r.z*.43,o.x,o.y,o.z))}return Te(i)}var Qf=()=>[Te(Th()),H(Fi(.24),"#c9823f"),Ol(),H(ve(.01,4,3),"#000"),H(ve(.01,4,3),"#000"),Te([H(ve(.3,10,8),"#7a5230"),H(ve(.05,5,4),"#3a2415",.08,.08,.27),H(ve(.05,5,4),"#3a2415",-.08,.08,.27),H(ve(.05,5,4),"#3a2415",0,-.05,.29)]),H(ve(.01,4,3),"#000"),H(ve(.01,4,3),"#000"),Ol()],M2=[{bg:"#8fd0ea",hs:"#eaf6ff",hg:"#8f8f7a",hi:1.9,sc:"#fff0d0",si:2.5,d:[-26,26,14]},{bg:"#101a40",hs:"#b9c8ff",hg:"#4a5678",hi:2.2,sc:"#d4e0ff",si:2.1,d:[16,34,14],night:1},{bg:"#f2a272",hs:"#ffe6d8",hg:"#8a7c78",hi:1.8,sc:"#ffd0a0",si:2.6,d:[24,28,16],night:0}],S2=["#f6ead2","#f3dcc0","#e9eef0","#fbe3a8","#dfe9dc","#f4cfc0"],b2=["#b5533a","#a3482f","#8a5a44","#6f6a72","#c0683f"],E2=["#f6dcb4","#cfe2e6","#f3cdc4","#dfe6c8","#f1e6d4","#dcd6ea"],w2=["#e8413c","#2b7de0","#ffd23f","#36b37e","#ff7ab0","#ff7420","#12b5a6"];function $f(i,t,e){return Eh(128,128,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=s/e,c=r/t,u=i&&(a*7+o*5+a*o)%3;n.fillStyle=u?"#ffe08a":i?"#4a5578":"#7fb4c8",n.fillRect(o*l+l*.22,a*c+c*.24,l*.56,c*.5)}})}function td(i,t){let e=M2[i.map],n=sr[i.map],s=new Ve,r=bh(i.map*17+5),a=i.P,o=[],l=(...z)=>o.push(H(...z)),c=new We,u=new ue,h=z=>z[Math.floor(r()*z.length)],f=new $r().load("/zmap"+i.map+".jpg");f.colorSpace=Qe,f.anisotropy=8;let d=new Oe(new In($e*2,Je*2).rotateX(-Math.PI/2),new vn({map:f}));d.receiveShadow=!0,s.add(d),l(Zt($e*2+.5,1.1,Je*2+.5),"#7a5a42",0,-.58,0),l(Zt($e*2+.9,.34,Je*2+.9),"#4b3a2a",0,-1.2,0);let p=[],v=[],g=(z,ct,nt,dt)=>{for(let mt of a.seg){let D=-mt.dy*nt,Kt=mt.dx*nt,jt=[mt.x-mt.dx*0,mt.y-mt.dy*0],ne=[mt.x+mt.dx*(mt.l+0),mt.y+mt.dy*(mt.l+0)],pt=(pe,Xt)=>p.push(Se(pe[0]+D*Xt),ct,be(pe[1]+Kt*Xt));pt(jt,1),pt(ne,1),pt(jt,-1),pt(jt,-1),pt(ne,1),pt(ne,-1),u.set(dt);for(let pe=0;pe<6;pe++)u.toArray(v,v.length);for(let pe=0;pe<10;pe++){let Xt=pe/10*6.283,ee=(pe+1)/10*6.283;p.push(Se(ne[0]),ct,be(ne[1]),Se(ne[0]+Math.cos(ee)*nt),ct,be(ne[1]+Math.sin(ee)*nt),Se(ne[0]+Math.cos(Xt)*nt),ct,be(ne[1]+Math.sin(Xt)*nt));for(let A=0;A<3;A++)u.toArray(v,v.length)}}};g(0,.02,.34,"#e9c46a"),g(0,.03,.3,e.night?"#5d6480":"#6d7280");let m=new He;m.setAttribute("position",new me(p,3)),m.setAttribute("color",new me(v,3)),m.setAttribute("normal",new me(p.map((z,ct)=>ct%3===1?1:0),3));let _=new Oe(m,ii({side:gn}));_.receiveShadow=!0,s.add(_);let T=new je(new Yr(new Ei([[-.16,-.14],[0,.02],[.16,-.14],[.16,-.02],[0,.16],[-.16,-.02]].map(z=>new gt(...z)))).rotateX(-Math.PI/2),new Ke({color:"#ffe9b0",side:gn,transparent:!0,opacity:.8}),Math.floor(a.L/1.1));s.add(T);let b=[],R=[],E=(z,ct)=>Math.round(z)+","+Math.round(ct),x=new Map,w=[],N=[],P=[],k=[],W=(z,ct,nt,dt,mt,yt,D,Kt,jt)=>{z.push({x:ct,y:nt,w:dt,h:mt,d:yt,rot:D,c:Kt,...jt})};for(let[z,ct,nt,dt,mt,yt,D]of n.b){let Kt=-mt*Math.PI/180;if(D===1){let jt=Math.max(1,Math.round(nt/.13)),ne=nt/jt;for(let pt=0;pt<jt;pt++){let pe=(pt+.5)*ne-nt/2,Xt=Math.cos(-Kt),ee=Math.sin(-Kt);W(P,z+Xt*pe,ct+ee*pe,ne*2*.98,yt*(.94+r()*.12)*1.05,dt*2*.94,Kt,h(E2)),W(k,z+Xt*pe,ct+ee*pe,ne*2*.96,.15,dt*2+.06,Kt,h(w2),{yy:.34})}}else if(yt>1){if(Math.abs(z-7.5)+Math.max(nt,dt)/2>8.7||Math.abs(ct-5.5)+Math.max(nt,dt)/2>6.7)continue;W(P,z,ct,nt*2,yt,dt*2,Kt,"#f3e6cf",{tall:1})}else{let jt=h(S2);W(w,z,ct,nt*2*.94,yt*.68,dt*2*.9,Kt,jt);let ne=nt<dt;W(N,z,ct,(ne?nt:dt)*2*(nt/dt>.6&&nt/dt<1.6?1:1.02),yt*.52,(ne?dt:nt)*2*.97,Kt+(ne?0:Math.PI/2),h(b2),{yy:yt*.68})}}let O=z=>{let ct=Zt(1,1,1).translate(0,.5,0);return new je(ct,new vn({map:z}),1)},V=(z,ct,nt,dt=!0)=>{let mt=new je(ct,nt,Math.max(1,z.length));return mt.count=z.length,z.forEach((yt,D)=>{c.position.set(Se(yt.x),yt.yy||0,be(yt.y)),c.rotation.set(0,yt.rot,0),c.scale.set(yt.w,yt.h,yt.d),c.updateMatrix(),mt.setMatrixAt(D,c.matrix),mt.setColorAt(D,u.set(yt.c));let Kt=E(yt.x,yt.y);x.has(Kt)||x.set(Kt,[]),x.get(Kt).push([mt,D,c.matrix.clone()])}),mt.castShadow=dt,mt.receiveShadow=!0,s.add(mt),mt},B=()=>{let z=Zt(1,1,1).translate(0,.5,0),ct=z.attributes.uv;for(let nt=8;nt<16;nt++)ct.setXY(nt,.02,.02);return z},tt=(()=>{let z=new He,ct=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,0],[.5,1,0]],nt=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]];return z.setAttribute("position",new me(nt.flat().flatMap(dt=>ct[dt]),3)),z.computeVertexNormals(),z})(),Z=(z,ct)=>new vn({map:$f(e.night,z,ct),...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}});V(w,B(),Z(2,2)),V(N,tt,new vn({})),V(P.filter(z=>!z.tall),B(),Z(3,2)),V(k,B(),new vn({...e.night&&{emissive:"#555",emissiveIntensity:.6}}),!1);let st=$f(e.night,4,4);st.wrapS=st.wrapT=qi;let J=new vn({map:st,color:"#f6ead8",...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}}),ot=new vn({color:"#b7a894"}),wt=z=>{let ct=new Rn(z.w,z.h,z.d).translate(0,z.h/2,0),nt=ct.attributes.uv;for(let mt=0;mt<24;mt++){let yt=Math.floor(mt/4),D=yt<2?z.d:z.w;yt===2||yt===3||nt.setXY(mt,nt.getX(mt)*Math.max(1,Math.round(D/1.1)),nt.getY(mt)*Math.max(.5,z.h/.95))}let dt=new Oe(ct,[J,J,ot,ot,J,J]);dt.position.set(Se(z.x),0,be(z.y)),dt.rotation.y=z.rot,dt.castShadow=dt.receiveShadow=!0,s.add(dt)};P.filter(z=>z.tall).forEach(wt);for(let z of n.p){let ct=new Ei;for(let mt=2;mt<z.length;mt+=2)ct[mt===2?"moveTo":"lineTo"](Se(z[mt]),-be(z[mt+1]));let nt=new Xr(ct,{depth:z[0],bevelEnabled:!1}).rotateX(-Math.PI/2);{let mt=nt.attributes.uv,yt=nt.attributes.position,D=nt.attributes.normal;for(let Kt=0;Kt<mt.count;Kt++)Math.abs(D.getY(Kt))<.5&&mt.setXY(Kt,(Math.abs(D.getX(Kt))>Math.abs(D.getZ(Kt))?yt.getZ(Kt):yt.getX(Kt))/1.1,yt.getY(Kt)/.95)}let dt=new Oe(nt,[ot,J]);dt.castShadow=dt.receiveShadow=!0,s.add(dt)}let Ft=[];for(let z=0;z<n.t.length;z+=4)Ft.push({x:n.t[z],y:n.t[z+1],w:.45+r()*.35,rot:r()*6.3,c:h(["#ffffff","#e6ffd8","#fff6cc"])});Ft.forEach(z=>{z.h=z.d=z.w}),V(Ft,Te([H(zt(.07,.11,.5,5),"#6b4a30",0,.25,0),H(Fi(.52),"#3f9a3f",0,.86,0,0,0,0,1,.85,1),H(Fi(.34),"#57b348",.3,.72,.14),H(Fi(.32),"#348a3c",-.28,.74,-.12)]),fa());let Qt=[],Q=[];for(let z=1.5,ct=0;z<a.L-1;z+=1.7,ct++){let nt=a.seg.find(yt=>z<=yt.s+yt.l)||a.seg[0],dt=z-nt.s,mt=ct%2?1:-1;Qt.push([nt.x+nt.dx*dt-nt.dy*mt*.42,nt.y+nt.dy*dt+nt.dx*mt*.42]),ct%3===1&&Q.push({x:nt.x+nt.dx*dt+nt.dy*mt*.4,y:nt.y+nt.dy*dt-nt.dx*mt*.4,w:1,h:1,d:1,rot:Math.atan2(nt.dx,nt.dy),c:h(["#e8413c","#2b7de0","#ffffff","#ffd23f","#c6d0d8"])})}V(Q,Te([H(Zt(.2,.1,.42),"#fff",0,.1,0),H(Zt(.17,.09,.2),"#fff",0,.19,-.02),H(Zt(.174,.05,.16),"#33475c",0,.2,-.02),...[[.09,.13],[-.09,.13],[.09,-.13],[-.09,-.13]].map(([z,ct])=>H(zt(.045,.045,.04,7),"#111",z,.05,ct,0,0,1.57))]),ii());for(let[z,ct]of Qt)l(zt(.03,.04,1.05,5),"#dfe5e8",Se(z),.52,be(ct)),l(ve(.075,6,5),e.night?"#fff0b0":"#fff",Se(z),1.08,be(ct));if(e.night){let z=new je(new In(2.6,2.6).rotateX(-Math.PI/2),new Ke({color:"#ffb95e",map:Eh(64,64,ct=>{let nt=ct.createRadialGradient(32,32,0,32,32,32);nt.addColorStop(0,"#fff"),nt.addColorStop(1,"#000"),ct.fillStyle=nt,ct.fillRect(0,0,64,64)}),transparent:!0,opacity:.5,depthWrite:!1,blending:Qs}),Qt.length);Qt.forEach(([ct,nt],dt)=>{c.position.set(Se(ct),.045,be(nt)),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),z.setMatrixAt(dt,c.matrix)}),s.add(z)}let Rt=a.seg[0],Bt=Math.max(-$e-.2,Math.min($e+.2,Se(Rt.x))),$t=Math.max(-Je-.2,Math.min(Je+.2,be(Rt.y))),Mt=new Oe(new Ti(.95,.16,8,24),new Ke({color:"#7dff6a"}));Mt.position.set(Bt,.9,$t),Mt.rotation.y=Math.atan2(Rt.dx,Rt.dy);let Gt=new Oe(new bi(.9,24),new Ke({color:"#1f5a2a",side:gn,transparent:!0,opacity:.85}));Mt.add(Gt),s.add(Mt);let Jt=((z,ct,nt)=>{let dt=Eh(512,128,(yt,D,Kt)=>{yt.font='400 54px "Bowlby One","Noto Sans SC",Impact,sans-serif';let jt=Math.min(490,yt.measureText(z).width+56);yt.fillStyle=ct,yt.beginPath(),yt.roundRect(D/2-jt/2,10,jt,94,24),yt.fill(),yt.beginPath(),yt.moveTo(D/2-16,102),yt.lineTo(D/2+16,102),yt.lineTo(D/2,126),yt.fill(),yt.fillStyle=nt,yt.textAlign="center",yt.fillText(z,D/2,77,450)}),mt=new zs(new Yi({map:dt,depthTest:!1}));return mt.scale.set(5.6,1.4,1),mt.renderOrder=9,mt})(t,"#ffd23f","#14263a"),le=i.map===1?4.3:2.6;Jt.position.set(Se(a.end[0]),le,be(a.end[1])),s.add(Jt);let ae=a.seg[a.seg.length-1],lt=new Oe(new qr(.55,.75,28).rotateX(-Math.PI/2),new Ke({color:"#ffd23f",transparent:!0,opacity:.9}));lt.position.set(Se(ae.x+ae.dx*ae.l),.06,be(ae.y+ae.dy*ae.l)),s.add(lt);let bt=new Oe(Te(o),ii());return bt.receiveShadow=!0,s.add(bt),{G:s,K:e,tick:z=>{Mt.scale.setScalar(1+Math.sin(z*4)*.06),Gt.rotation.z=z,lt.scale.setScalar(1+Math.sin(z*3)*.14),Jt.position.y=le+Math.sin(z*2)*.12;for(let ct=0;ct<T.count;ct++){let nt=(ct/T.count*a.L+z*.55)%a.L,dt=a.seg.find(yt=>nt<=yt.s+yt.l)||a.seg[0],mt=nt-dt.s;c.position.set(Se(dt.x+dt.dx*mt),.05,be(dt.y+dt.dy*mt)),c.rotation.set(0,Math.atan2(-dt.dx,-dt.dy),0),c.scale.setScalar(.9),c.updateMatrix(),T.setMatrixAt(ct,c.matrix)}T.instanceMatrix.needsUpdate=!0},cover:(z,ct,nt)=>{for(let[dt,mt,yt]of x.get(z+","+ct)||[])nt?(c.scale.setScalar(0),c.position.set(0,-9,0),c.updateMatrix(),dt.setMatrixAt(mt,c.matrix)):dt.setMatrixAt(mt,yt),dt.instanceMatrix.needsUpdate=!0},sign:Jt,dispose(){s.traverse(z=>{z.geometry&&z.geometry.dispose();for(let ct of[].concat(z.material||[]))ct.map&&ct.map.dispose(),ct.dispose()})}}}var Mn=i=>document.getElementById(i),T2={en:{on:"# online",rd:"# playing",ch:"Chat",say:"Say something...",send:"Send",hide:"Hide this person",hid:"Messages from # are hidden.",none:"No messages yet. Say hi!",slow:"Slow down a little, please.",bad:"Not sent. No links, phone numbers or bad words, please.",off:"Connecting..."},zh:{on:"# \u4EBA\u5728\u7EBF",rd:"# \u4EBA\u5728\u73A9",ch:"\u804A\u5929",say:"\u8BF4\u70B9\u4EC0\u4E48\u2026\u2026",send:"\u53D1\u9001",hide:"\u9690\u85CF\u8FD9\u4E2A\u4EBA",hid:"\u5DF2\u9690\u85CF # \u7684\u8BAF\u606F\u3002",none:"\u8FD8\u6CA1\u6709\u8BAF\u606F\uFF0C\u6253\u4E2A\u62DB\u547C\u5427\uFF01",slow:"\u6162\u4E00\u70B9\uFF0C\u4F11\u606F\u4E00\u4E0B\u518D\u53D1\u3002",bad:"\u6CA1\u6709\u53D1\u51FA\uFF1A\u8BF7\u4E0D\u8981\u53D1\u94FE\u63A5\u3001\u7535\u8BDD\u53F7\u7801\u6216\u7C97\u8BDD\u3002",off:"\u8FDE\u7EBF\u4E2D\u2026\u2026"},ms:{on:"# dalam talian",rd:"# sedang bermain",ch:"Sembang",say:"Tulis sesuatu...",send:"Hantar",hide:"Sembunyikan orang ini",hid:"Mesej daripada # disembunyikan.",none:"Belum ada mesej. Katakan hai!",slow:"Perlahan sikit ya.",bad:"Tak dihantar. Jangan hantar pautan, nombor telefon atau kata kesat.",off:"Menyambung..."}},A2=`.onl{font-weight:800;color:#1c7a44;font-size:15px}.onl::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:#2fbf71;margin-right:7px}.onl.no{color:#6b5a44}.onl.no::before{background:#c9a15a}
#chat{position:fixed;right:16px;bottom:16px;width:330px;height:min(430px,calc(100% - 32px));background:#fff8ea;border-radius:18px;box-shadow:0 8px 0 #0003;display:flex;flex-direction:column;overflow:hidden;z-index:3}
#ct{box-shadow:none;border-radius:0;background:#14263a;color:#fff;display:flex;align-items:center;gap:10px;text-align:left;width:100%;padding:8px 14px;min-height:50px;flex:none}#ct:active{transform:none}#ct>span:first-child{flex:1}#ct .onl{color:#8df0b4;font-size:13px;display:block}#ct .onl.no{color:#ffd98a}#cu{background:#e8413c;border-radius:12px;padding:2px 9px;font-size:13px}#ct svg{width:16px;flex:none}#chat.open #ct svg{transform:rotate(180deg)}
#cl{flex:1;overflow-y:auto;padding:10px 14px;touch-action:pan-y;user-select:text;-webkit-user-select:text;font-size:15px}#cl div{margin-bottom:7px;overflow-wrap:anywhere;position:relative;padding-right:26px}#cl button{position:absolute;right:-6px;top:-6px;min-height:34px;width:34px;padding:0;background:none;box-shadow:none;color:#8a7c66;font-size:17px}
#cn{font-size:13px;font-weight:800;color:#b3202c;padding:0 14px}#cf{display:flex;gap:6px;padding:8px 10px 10px;flex:none}#cf input{font-size:16px;min-height:44px;padding:6px 11px;border-width:2px}#cf button{white-space:nowrap;flex:none;min-height:44px;padding:6px 14px;background:#ffd23f;box-shadow:none}
#chat:not(.open){height:auto}#chat:not(.open)>:not(#ct){display:none}
@media(max-width:1180px),(max-height:480px){#chat{left:12px;right:12px;bottom:10px;width:auto}#chat.open{height:38%}.co #start{max-height:calc(62% - 30px);top:calc(31% - 3px);padding:12px 16px}.co #start h1{font-size:24px;line-height:1.5;margin:0}.co #start form .row{position:sticky;bottom:-12px;background:#fff8ea;margin-top:8px;padding:6px 0 12px;z-index:1}.co #start .go{font-size:17px;padding:10px 16px}.co #start form .lb{margin:8px 0 4px}.co #start .trk button{min-height:38px;padding:4px 10px;font-size:14px}.co #start .onl{margin:2px 0}.co #start nav{float:right;margin:0}.co #start nav button{min-height:36px;padding:4px 8px;font-size:13px}.co #start form label{margin-top:8px}.co #start .sub{display:none}#start{max-height:calc(100% - 84px);top:calc(50% - 32px)}#chat.w{top:126px;bottom:auto;height:calc(100% - 510px);min-height:200px}}
@media(max-height:480px){#chat.w{left:auto;right:12px;top:12px;height:calc(100% - 24px);width:44%;min-height:0}#wait{left:12px;transform:none;width:50%}#chat.open:not(.w){height:calc(100% - 20px);left:61%;right:8px}.co #start{columns:auto;padding:10px 16px;width:calc(61% - 20px);left:8px;top:50%;transform:translateY(-50%);max-height:calc(100% - 16px)}}
@media(min-width:1181px) and (min-height:481px){#start{left:calc(50% - 190px)}}`;function ed({lang:i,tell:t,name:e,ping:n}){let s=document.createElement("style");s.textContent=A2,document.head.append(s);let r=document.createElement("section");r.id="chat",r.hidden=!0,r.setAttribute("aria-label","Chat"),r.innerHTML='<button id="ct"><span><span id="ctt"></span><span class="onl no"></span></span><span id="cu" hidden></span><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 9l7-7 7 7" fill="none" stroke="#fff" stroke-width="3"/></svg></button><div id="cl" role="log"></div><div id="cn" role="status"></div><form id="cf"><input id="ci" maxlength="80" autocomplete="off" aria-label="Message"><button id="cs"></button></form>',document.body.append(r);let a=[],o=0,l=!0,c=0,u=null,h=0,f=new Set,d=()=>T2[i()],p=_=>{Mn("cn").textContent=_,clearTimeout(h),h=setTimeout(()=>Mn("cn").textContent="",4e3)};function v(){let _=d(),T=u?_.on.replace("#",u[0]):_.off;document.querySelectorAll(".onl").forEach(b=>{b.textContent=T+(u&&u[1]?", "+_.rd.replace("#",u[1]):""),b.classList.toggle("no",!u)}),Mn("cu").textContent=o||"",Mn("cu").hidden=!o||l,r.classList.toggle("open",l),document.documentElement.classList.toggle("co",l&&!r.hidden),Mn("ct").setAttribute("aria-expanded",l),Mn("ctt").textContent=_.ch,Mn("ci").placeholder=_.say,Mn("cs").textContent=_.send}function g(){let _=Mn("cl"),T=d();_.textContent="";let b=a.filter(R=>!f.has(R.i));if(!b.length){let R=document.createElement("p");R.textContent=T.none,_.append(R)}for(let R of b){let E=document.createElement("div"),x=document.createElement("b"),w=document.createElement("span");if(x.textContent=R.n,x.style.color=R.i===c?"#c02a26":["#1d5fb0","#1c7a50","#a8560a","#7a35c0","#b03078","#0c7486"][R.i%6],w.textContent=" "+R.m,E.append(x,w),R.i!==c){let N=document.createElement("button");N.textContent="\xD7",N.title=T.hide,N.setAttribute("aria-label",T.hide+": "+R.n),N.onclick=()=>{f.add(R.i),p(T.hid.replace("#",R.n)),g()},E.append(N)}_.append(E)}_.scrollTop=_.scrollHeight}let m=window.visualViewport;return m&&m.addEventListener("resize",()=>{let _=Math.max(0,innerHeight-m.height-m.offsetTop);r.style.bottom=_>120&&!r.classList.contains("w")?_+6+"px":""}),Mn("ct").onclick=()=>{l=!l,o=0,v(),g()},Mn("cf").onsubmit=_=>{_.preventDefault();let T=Mn("ci").value.trim();if(T){if(!u)return p(d().off);t({t:"c",n:e(),m:T}),Mn("ci").value=""}},{got(_){if(_.t==="hi")c=_.id,g();else if(_.t==="on")u=[_.n,_.r],v();else if(_.t==="h")a=_.l,g();else if(_.t==="c"&&_.m!==void 0)a.push(_),a.length>60&&a.shift(),g(),r.hidden||(_.i!==c&&n(),l||(o++,v()));else if(_.t==="no")p(_.w==="slow"?d().slow:d().bad);else return!1;return!0},lost(){u=null,v()},show(_,T){r.hidden=!_,r.classList.toggle("w",!!T),T&&!l&&(l=!0,o=0),_?(v(),g()):(Mn("ci").blur(),document.documentElement.classList.remove("co"))},get id(){return c},refresh(){v(),g()}}}var Ht=i=>document.getElementById(i),Ah=matchMedia("(prefers-reduced-motion:reduce)").matches,Rh=matchMedia("(pointer:coarse)").matches,rd={en:{spd:"Speed",vts:"@ voted for #. Most votes wins.",sh:"Shop",lk:"#: buy it in the shop for @",sh1:"Win a game and get RM 500. If you lose, you still get RM 20 for every wave you cleared. Helpers you buy are yours for every game.",buy:"Buy",own:"Yours",need:"# more",got:"You earned RM #",back:"Back",bought:"# has joined your team!",dev:"Your money and helpers are saved on this phone or computer only.",ig:"In the game it costs RM # to place.",sub:"Zombies are walking down the real streets of Johor Bahru. Stop them with slippers and durians.",nm:"Your nickname",ph:"e.g. Uncle Parking",co:"Defend with everyone",solo:"Play alone",mp:"Choose a neighbourhood",how:"1. Tap a helper at the bottom. 2. Tap a house or grass beside the road. 3. Tap zombies to throw coconuts at them.",info:"Up to 4 people defend together, each with their own money. Other players see your nickname, what you build and what you type in the chat. Please don\u2019t share your real name or phone number. Streets and buildings follow the real map, but the heights are made up.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Save the market!","Save the apartments!","Save the water park!"],life:"lives",wave:"Wave",next:"Start now",son:"Sound on",soff:"Sound off",quit:"Leave",up:"Upgrade",sell:"Sell",max:"Top level",tw:["Mak Cik Slippers","Teh Tarik Hose","Durian Catapult","Roti Canai Spinner","Old Paper Lorry","Satay Grill","Mosquito Racket Uncle","Rain Uncle","Musang King Cannon"],td:["Throws slippers fast. Never misses.","Sticky tea slows zombies down.","Slow, but hits a whole crowd.","Whacks everyone nearby and pushes them back.","Its loudspeaker makes nearby helpers faster and confuses zombies.","Burns everyone close by, non-stop.","Electric zap jumps from zombie to zombie.","Calls lightning on the strongest zombie. Great against the Landlord.","Giant durian. Giant boom."],t0:"Tap a helper below, then tap beside the road",t1:"Tap a house or grass to put it there",other:"This belongs to ",poor:"Not enough money",bad:"Not there, please",w:["They\u2019re coming!","More of them!","Food riders! Fast ones!","Gym bros! Tough ones!","THE LANDLORD WANTS RENT!"],lose:["They ate the char kuey teow!","My parking spot!","Not the wifi!"],clr:"Wave cleared!",join:"# came to help",left:"# left",win:"The neighbourhood is safe!",win2:"Everyone go and makan. You earned it.",over:"The zombies got in",over2:"Now they\u2019re queueing for bubble tea.",st:"Waves: @. Zombies sent home: #.",best:"Your best: wave #",again:"Play again",menu:"Menu",share:"Share",copied:"Copied",msg:"I defended # until wave @ with slippers and durians \u{1F602} Can you save it?",lost:"Connection lost. You can still play alone.",nogl:"This browser cannot show 3D. Please try Chrome or Safari.",look:"Look closer",cam:["Zoom in","Zoom out","Turn the map","Change the angle","Show the whole map"],g1:"Pinch to zoom. Twist to turn. Slide two fingers up or down to tilt.",g2:"Scroll to zoom. Right-drag to turn and tilt. Drag to move.",catch:"Joining a game in progress...",here:"# here",empty:"empty"},zh:{spd:"\u901F\u5EA6",vts:"@ \u4EBA\u9009 #\uFF0C\u7968\u591A\u7684\u8D62\u3002",sh:"\u5546\u5E97",lk:"#\uFF1A\u5728\u5546\u5E97\u7528 @ \u5C31\u80FD\u4E70",sh1:"\u8D62\u4E00\u573A\u9001 RM 500\u3002\u8F93\u4E86\uFF0C\u6BCF\u5B88\u4F4F\u4E00\u6CE2\u4E5F\u6709 RM 20\u3002\u4E70\u4E86\u7684\u5E2E\u624B\uFF0C\u4EE5\u540E\u6BCF\u573A\u90FD\u80FD\u7528\u3002",buy:"\u4E70",own:"\u5DF2\u62E5\u6709",need:"\u8FD8\u5DEE #",got:"\u4F60\u8D5A\u4E86 RM #",back:"\u8FD4\u56DE",bought:"# \u52A0\u5165\u4F60\u7684\u961F\u4F0D\u4E86\uFF01",dev:"\u94B1\u548C\u5E2E\u624B\u53EA\u5B58\u5728\u8FD9\u53F0\u624B\u673A\u6216\u7535\u8111\u91CC\u3002",ig:"\u6E38\u620F\u91CC\u653E\u4E00\u4E2A\u8981 RM #\u3002",sub:"\u50F5\u5C38\u6CBF\u7740\u65B0\u5C71\u771F\u5B9E\u7684\u9A6C\u8DEF\u8D70\u6765\u4E86\uFF0C\u7528\u62D6\u978B\u548C\u69B4\u83B2\u6321\u4F4F\u4ED6\u4EEC\u3002",nm:"\u4F60\u7684\u82B1\u540D",ph:"\u4F8B\u5982\uFF1A\u505C\u8F66\u963F\u4F2F",co:"\u8DDF\u5927\u5BB6\u4E00\u8D77\u5B88",solo:"\u81EA\u5DF1\u73A9",mp:"\u9009\u62E9\u5730\u533A",how:"1. \u70B9\u4E0B\u9762\u7684\u5E2E\u624B\u30022. \u70B9\u9A6C\u8DEF\u65C1\u8FB9\u7684\u623F\u5B50\u6216\u8349\u5730\u30023. \u70B9\u50F5\u5C38\u53EF\u4EE5\u4E22\u6930\u5B50\u3002",info:"\u6700\u591A 4 \u4E2A\u4EBA\u4E00\u8D77\u5B88\uFF0C\u6BCF\u4E2A\u4EBA\u6709\u81EA\u5DF1\u7684\u94B1\u3002\u522B\u4EBA\u4F1A\u770B\u5230\u4F60\u7684\u82B1\u540D\u3001\u4F60\u653E\u7684\u5E2E\u624B\u548C\u4F60\u6253\u7684\u5B57\uFF0C\u8BF7\u4E0D\u8981\u5199\u771F\u540D\u6216\u7535\u8BDD\u53F7\u7801\u3002\u9A6C\u8DEF\u548C\u5EFA\u7B51\u7167\u771F\u5B9E\u5730\u56FE\u505A\uFF0C\u697C\u7684\u9AD8\u5EA6\u662F\u4F30\u8BA1\u7684\u3002",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["\u5B88\u4F4F\u5DF4\u5239\uFF01","\u5B88\u4F4F\u516C\u5BD3\uFF01","\u5B88\u4F4F\u6C34\u4E0A\u4E50\u56ED\uFF01"],life:"\u6761\u547D",wave:"\u7B2C",next:"\u73B0\u5728\u5F00\u59CB",son:"\u58F0\u97F3 \u5F00",soff:"\u58F0\u97F3 \u5173",quit:"\u79BB\u5F00",up:"\u5347\u7EA7",sell:"\u5356\u6389",max:"\u6700\u9AD8\u7EA7",tw:["\u62D6\u978B Mak Cik","\u62C9\u8336\u6C34\u67AA","\u69B4\u83B2\u6295\u77F3\u673A","\u7529\u5370\u5EA6\u714E\u997C","\u6536\u65E7\u62A5\u7EB8\u7F57\u91CC","\u6C99\u7239\u70AD\u7089","\u7535\u868A\u62CD\u963F\u4F2F","\u6C42\u96E8\u963F\u4F2F","\u732B\u5C71\u738B\u5927\u70AE"],td:["\u4E22\u62D6\u978B\u5F88\u5FEB\uFF0C\u4ECE\u6765\u4E0D\u4F1A\u4E22\u4E0D\u4E2D\u3002","\u9ECF\u9ECF\u7684\u62C9\u8336\uFF0C\u8BA9\u50F5\u5C38\u8D70\u6162\u3002","\u6BD4\u8F83\u6162\uFF0C\u4F46\u4E00\u6B21\u6253\u4E00\u5927\u7FA4\u3002","\u6253\u5230\u65C1\u8FB9\u5168\u90E8\u50F5\u5C38\uFF0C\u8FD8\u4F1A\u63A8\u56DE\u53BB\u3002","\u5587\u53ED\u4E00\u54CD\uFF0C\u65C1\u8FB9\u7684\u5E2E\u624B\u66F4\u5FEB\uFF0C\u50F5\u5C38\u4F1A\u5446\u4F4F\u3002","\u4E0D\u505C\u70E7\u65C1\u8FB9\u7684\u5168\u90E8\u50F5\u5C38\u3002","\u7535\u4F1A\u4ECE\u4E00\u53EA\u8DF3\u5230\u53E6\u4E00\u53EA\u3002","\u53EB\u95EA\u7535\u5288\u6700\u5F3A\u7684\u50F5\u5C38\uFF0C\u4E13\u6253\u623F\u4E1C\u3002","\u8D85\u5927\u69B4\u83B2\uFF0C\u8D85\u5927\u7206\u70B8\u3002"],t0:"\u5148\u70B9\u4E0B\u9762\u7684\u5E2E\u624B\uFF0C\u518D\u70B9\u9A6C\u8DEF\u65C1\u8FB9",t1:"\u70B9\u623F\u5B50\u6216\u8349\u5730\uFF0C\u653E\u5728\u90A3\u91CC",other:"\u8FD9\u662F\u522B\u4EBA\u7684\uFF1A",poor:"\u94B1\u4E0D\u591F",bad:"\u8FD9\u91CC\u4E0D\u80FD\u653E",w:["\u6765\u4E86\u6765\u4E86\uFF01","\u8D8A\u6765\u8D8A\u591A\uFF01","\u5916\u5356\u50F5\u5C38\uFF01\u8DD1\u5F88\u5FEB\uFF01","\u5065\u8EAB\u50F5\u5C38\uFF01\u5F88\u786C\uFF01","\u623F\u4E1C\u6765\u6536\u79DF\u4E86\uFF01"],lose:["\u4ED6\u4EEC\u5403\u6389\u4E86\u7092\u7CBF\u6761\uFF01","\u6211\u7684\u505C\u8F66\u4F4D\uFF01","\u4E0D\u8981\u52A8\u6211\u7684 wifi\uFF01"],clr:"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86\uFF01",join:"# \u6765\u5E2E\u5FD9\u4E86",left:"# \u79BB\u5F00\u4E86",win:"\u6574\u4E2A\u82B1\u56ED\u90FD\u5B89\u5168\u4E86\uFF01",win2:"\u5927\u5BB6\u53BB\u5403\u996D\u5427\uFF0C\u4F60\u4EEC\u5E94\u5F97\u7684\u3002",over:"\u50F5\u5C38\u8FDB\u6765\u4E86",over2:"\u73B0\u5728\u4ED6\u4EEC\u5728\u6392\u961F\u4E70\u73CD\u73E0\u5976\u8336\u3002",st:"\u5B88\u5230\u7B2C @ \u6CE2\uFF0C\u9001\u8D70 # \u53EA\u50F5\u5C38\u3002",best:"\u4F60\u7684\u6700\u4F73\uFF1A\u7B2C # \u6CE2",again:"\u518D\u73A9\u4E00\u6B21",menu:"\u4E3B\u9875",share:"\u5206\u4EAB",copied:"\u5DF2\u590D\u5236",msg:"\u6211\u7528\u62D6\u978B\u548C\u69B4\u83B2\u5B88 #\uFF0C\u5B88\u5230\u7B2C @ \u6CE2 \u{1F602} \u4F60\u5B88\u5F97\u4F4F\u5417\uFF1F",lost:"\u65AD\u7EBF\u4E86\uFF0C\u8FD8\u662F\u53EF\u4EE5\u81EA\u5DF1\u73A9\u3002",nogl:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u663E\u793A 3D\uFF0C\u8BF7\u7528 Chrome \u6216 Safari\u3002",look:"\u8FD1\u4E00\u70B9\u770B",cam:["\u653E\u5927","\u7F29\u5C0F","\u8F6C\u5730\u56FE","\u6362\u89D2\u5EA6","\u770B\u6574\u5F20\u5730\u56FE"],g1:"\u4E24\u6307\u62C9\u5F00\u653E\u5927\uFF0C\u8F6C\u52A8\u4E24\u6307\u8F6C\u5730\u56FE\uFF0C\u4E24\u6307\u4E00\u8D77\u4E0A\u4E0B\u6ED1\u53EF\u4EE5\u6362\u89D2\u5EA6\u3002",g2:"\u6EDA\u8F6E\u653E\u5927\uFF0C\u6309\u53F3\u952E\u62D6\u53EF\u4EE5\u8F6C\u5730\u56FE\u548C\u6362\u89D2\u5EA6\uFF0C\u5DE6\u952E\u62D6\u53EF\u4EE5\u79FB\u52A8\u3002",catch:"\u6B63\u5728\u52A0\u5165\u8FDB\u884C\u4E2D\u7684\u6E38\u620F\u2026\u2026",here:"# \u4EBA\u5728\u91CC\u9762",empty:"\u6CA1\u6709\u4EBA"},ms:{spd:"Kelajuan",vts:"@ undi untuk #. Undi terbanyak menang.",sh:"Kedai",lk:"#: beli di kedai dengan harga @",sh1:"Menang satu permainan, dapat RM 500. Kalau kalah, tetap dapat RM 20 bagi setiap gelombang yang selesai. Pembantu yang dibeli boleh guna setiap kali main.",buy:"Beli",own:"Milik anda",need:"Kurang #",got:"Anda dapat RM #",back:"Kembali",bought:"# dah sertai pasukan anda!",dev:"Duit dan pembantu disimpan dalam telefon atau komputer ini sahaja.",ig:"Dalam permainan, RM # untuk letak.",sub:"Zombi berjalan di jalan sebenar Johor Bahru. Halang mereka dengan selipar dan durian.",nm:"Nama samaran",ph:"cth. Pakcik Parking",co:"Bertahan bersama semua",solo:"Main sendiri",mp:"Pilih kawasan",how:"1. Tekan pembantu di bawah. 2. Tekan rumah atau rumput tepi jalan. 3. Tekan zombi untuk baling kelapa.",info:"Sampai 4 orang boleh bertahan bersama, masing-masing ada duit sendiri. Pemain lain nampak nama samaran, apa yang anda letak dan apa yang anda taip. Jangan kongsi nama sebenar atau nombor telefon. Jalan dan bangunan ikut peta sebenar, tapi ketinggian bangunan cuma anggaran.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Selamatkan pasar!","Selamatkan pangsapuri!","Selamatkan taman air!"],life:"nyawa",wave:"Gelombang",next:"Mula sekarang",son:"Bunyi on",soff:"Bunyi off",quit:"Keluar",up:"Naik taraf",sell:"Jual",max:"Tahap tertinggi",tw:["Mak Cik Selipar","Hos Teh Tarik","Lastik Durian","Pusing Roti Canai","Lori Surat Khabar Lama","Pemanggang Satay","Pakcik Raket Nyamuk","Pakcik Panggil Hujan","Meriam Musang King"],td:["Baling selipar laju. Tak pernah tersasar.","Teh melekit buat zombi perlahan.","Perlahan, tapi kena ramai sekali gus.","Pukul semua yang dekat dan tolak ke belakang.","Pembesar suara buat pembantu dekat jadi laju dan zombi keliru.","Bakar semua yang dekat tanpa henti.","Kuasa elektrik melompat dari zombi ke zombi.","Panggil kilat pada zombi paling kuat. Bagus lawan Tuan Rumah.","Durian gergasi. Letupan gergasi."],t0:"Tekan pembantu di bawah, kemudian tekan tepi jalan",t1:"Tekan rumah atau rumput untuk letak",other:"Ini milik ",poor:"Duit tak cukup",bad:"Tak boleh letak sini",w:["Mereka dah datang!","Makin ramai!","Zombi penghantar makanan! Laju!","Zombi gim! Kebal!","TUAN RUMAH MINTA SEWA!"],lose:["Mereka makan char kuey teow!","Parking saya!","Jangan kacau wifi!"],clr:"Gelombang selesai!",join:"# datang tolong",left:"# dah keluar",win:"Taman kita selamat!",win2:"Jom semua pergi makan.",over:"Zombi dah masuk",over2:"Sekarang mereka beratur beli bubble tea.",st:"Gelombang: @. Zombi dihantar balik: #.",best:"Terbaik anda: gelombang #",again:"Main lagi",menu:"Menu",share:"Kongsi",copied:"Disalin",msg:"Saya pertahankan # sampai gelombang @ guna selipar dan durian \u{1F602} Boleh lawan?",lost:"Sambungan terputus. Anda masih boleh main sendiri.",nogl:"Pelayar ini tak boleh papar 3D. Cuba Chrome atau Safari.",look:"Tengok dekat",cam:["Besarkan","Kecilkan","Pusing peta","Tukar sudut","Tunjuk seluruh peta"],g1:"Cubit untuk zum. Pusing dua jari untuk putar. Gerak dua jari naik turun untuk condongkan.",g2:"Skrol untuk zum. Seret klik kanan untuk putar dan condongkan. Seret untuk gerak.",catch:"Menyertai permainan yang sedang berjalan...",here:"# orang",empty:"kosong"}},Gn="en",hn="",is=!1,Oi=2,Vn=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}};{let i=Vn("qs-lang"),t=navigator.languages||[navigator.language];Gn=rd[i]?i:t.some(e=>/^zh/i.test(e))?"zh":/^(ms|id)/i.test(t[0])?"ms":"en",hn=Vn("qs-nick")||"",is=Vn("siap-mute")==="1"}var Ne=()=>rd[Gn],nd=i=>i[Math.floor(Math.random()*i.length)],Ch=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),tn={c:0,o:[]};try{let i=JSON.parse(Vn("zombi-bag")||"");i&&i.c>=0&&Array.isArray(i.o)&&(tn={c:Math.floor(i.c),o:i.o.filter(t=>Ae[t]&&Ae[t].shop)})}catch{}var id=()=>Vn("zombi-bag",JSON.stringify(tn)),sd=()=>Ae.map((i,t)=>t).filter(i=>!Ae[i].shop||tn.o.includes(i)),cr=i=>"RM "+i.toLocaleString("en-MY"),Bi;try{Bi=new ua({canvas:Ht("c"),antialias:!0,powerPreference:"high-performance"})}catch{}Bi?R2():Ht("start").innerHTML=`<h1>Zombi, Boss!</h1><p>${Ne().nogl}</p>`;function R2(){let i=new Us,t=new sn(38,1,1,400),e=new Zs,n=new $s;i.add(e,n,n.target),Bi.shadowMap.enabled=!0,Bi.shadowMap.type=Ji,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:110}),n.shadow.bias=-.0015,n.shadow.normalBias=.04;let s={x:0,z:0,d:50,a:0,e:.9,p:null},r={x:0,z:0,d:50,a:0,e:.9},a=null,o=!1,l=!1,c=0,u=Math.min(1.75,devicePixelRatio||1),h=null,f=null,d=0,p="menu",v=!1,g=null,m=-1,_=null,T=1,b=0,R=0,E=0,x=null,w=0,N=0,P=0,k=-1,W=-1,O=[],V=new F,B=new We,tt=new ue;function Z(){let S=innerWidth,C=innerHeight;Bi.setPixelRatio(u),Bi.setSize(S,C,!1),t.aspect=S/C;let I=S<C*.95,G=p==="menu"?.04:(C<480?98:Rh||S<620?124:130)/C*2,et=p==="menu"?.04:(S<620?104:58)/C*2,at=I?1.12:.9;t.updateProjectionMatrix();let _t=0;for(let Ut=24;Ut<130&&!_t;Ut+=1)for(let kt=-9;kt<=9;kt+=1){Object.assign(s,{x:I?kt:0,z:I?0:kt,d:Ut,a:I?Math.PI/2:0,e:at}),st(s);let ye=!0;for(let qe of[-1,1])for(let Ee of[-1,1])for(let Pe of[0,1.2])V.set(qe*($e+.4),Pe,Ee*(Je+.4)).project(t),(Math.abs(V.x)>.99||V.y>1-et||V.y<-1+G)&&(ye=!1);if(ye){_t=1;break}}(!o||I!==s.p)&&J(!0),s.p=I,st(r)}function st(S){let C=Math.cos(S.e)*S.d;t.position.set(S.x+Math.sin(S.a)*C,Math.sin(S.e)*S.d,S.z+Math.cos(S.a)*C),t.up.set(0,1,0),t.lookAt(S.x,0,S.z),t.updateMatrixWorld()}function J(S){let{x:C,z:I,d:G,a:et,e:at}=s;o=l=!1,c=0,S?(Object.assign(r,{x:C,z:I,d:G,a:et,e:at}),a=null):a={x:C,z:I,d:G,a:et+Math.round((r.a-et)/(Math.PI*2))*Math.PI*2,e:at}}let ot=S=>(S.d=Math.max(6.5,Math.min(s.d*1.15,S.d)),S.e=Math.max(.24,Math.min(1.45,S.e)),S.x=Math.max(-$e,Math.min($e,S.x)),S.z=Math.max(-Je,Math.min(Je,S.z)),S),wt=S=>{if(!l){let C=Math.max(0,Math.min(1,(S.d/s.d-.22)/.6));S.e=.5+(s.e-.5)*C}},Ft=S=>{c=0;let C={...a||r};S(C),wt(C),a=ot(C),o=!0,fn()};addEventListener("resize",()=>{Z(),fn()});function Qt(S){if(f&&f.m===S&&f.l===Gn)return;f&&(i.remove(f.G),f.dispose()),f=td(Sh(1,S),Ne().base[S]),f.m=S,f.l=Gn,i.add(f.G);let C=f.K;i.background=new ue(C.bg),e.color.set(C.hs),e.groundColor.set(C.hg),e.intensity=C.hi,n.color.set(C.sc),n.intensity=C.si,n.position.set(...C.d)}let Q=260,Rt=ii(),Bt=Jf().map(S=>new je(S,Rt,Q)),$t=new je(Kf(),ii(),Q*2),Mt=new je(jf(),ii(),Q*2),Gt=new je(new In(1,1),new Ke({depthTest:!1,transparent:!0}),Q*2);for(let S of[...Bt,$t,Mt])S.castShadow=!0,S.frustumCulled=!1,S.count=0,i.add(S);Gt.frustumCulled=!1,Gt.count=0,Gt.renderOrder=8,i.add(Gt);let Ce=new ue("#fff");for(let S of[...Bt,Gt])for(let C=0;C<S.instanceMatrix.count;C++)S.setColorAt(C,Ce);let Jt=Qf().map((S,C)=>{let I=new je(S,C===2||C===8?fa():ii(),60);return I.frustumCulled=!1,I.count=0,I.castShadow=!0,i.add(I),I}),le=260,ae=new je(new Rn(.13,.13,.13),new Ke,le),lt=[];ae.frustumCulled=!1,i.add(ae);for(let S=0;S<le;S++)ae.setColorAt(S,Ce);let bt=0,xt=(S,C,I,G,et,at=3,_t=4,Ut=1)=>{for(let kt=0;kt<G;kt++){let ye=bt++%le;lt[ye]={x:S,y:C,z:I,vx:(Math.random()-.5)*at,vy:Math.random()*_t+1,vz:(Math.random()-.5)*at,a:.5+Math.random()*.5,s:Ut*(.6+Math.random()*.8)},ae.setColorAt(ye,tt.set(nd(et)))}ae.instanceColor.needsUpdate=!0},Dt,z=(S,C=.12,I="triangle",G=S,et=.1,at=0)=>{if(is||!Dt)return;let _t=Dt.createOscillator(),Ut=Dt.createGain(),kt=Dt.currentTime+at;_t.type=I,_t.frequency.setValueAtTime(S,kt),_t.frequency.exponentialRampToValueAtTime(Math.max(20,G),kt+C),Ut.gain.setValueAtTime(et,kt),Ut.gain.exponentialRampToValueAtTime(.001,kt+C),_t.connect(Ut).connect(Dt.destination),_t.start(kt),_t.stop(kt+C)},ct=()=>{try{Dt=Dt||new(window.AudioContext||window.webkitAudioContext),Dt.state==="suspended"&&Dt.resume()}catch{}};addEventListener("pointerdown",ct),addEventListener("keydown",ct);let nt=0,dt=new Oe(new bi(1,48).rotateX(-Math.PI/2),new Ke({color:"#fff",transparent:!0,opacity:.22,depthWrite:!1})),mt=new Oe(new In(1.9,1.9).rotateX(-Math.PI/2),new Ke({color:"#5dff7a",transparent:!0,opacity:.5,depthWrite:!1}));dt.renderOrder=3,dt.visible=mt.visible=!1,i.add(dt,mt);let yt=new je(new In(1.84,1.84).rotateX(-Math.PI/2),new Ke({color:"#aaffb0",transparent:!0,opacity:.2,depthWrite:!1}),$e*Je);yt.visible=!1,yt.frustumCulled=!1,i.add(yt);let D=Ae.map((S,C)=>{let I=kl(C,0,0);return I.visible=!1,i.add(I),I}),Kt=S=>{let C=Ht("say");C.textContent=S,C.classList.remove("on"),C.offsetWidth,C.classList.add("on")},jt=[],ne=new je(new Rn(1,1,1),new Ke({color:"#c8f6ff"}),160);ne.frustumCulled=!1,ne.count=0,i.add(ne);let pt=0,pe=new F,Xt=new F;function ee(S){let C=0;for(let I of jt)if(I.t-=S,!(I.t<=0)){pe.set(...I.a);for(let G=1;G<=6&&C<160;G++){let et=G/6,at=G<6?.28*I.w:0;Xt.set(I.a[0]+(I.b[0]-I.a[0])*et+(Math.random()-.5)*at,I.a[1]+(I.b[1]-I.a[1])*et+(Math.random()-.5)*at,I.a[2]+(I.b[2]-I.a[2])*et+(Math.random()-.5)*at),B.position.copy(pe).add(Xt).multiplyScalar(.5),B.scale.set(.055*I.w,.055*I.w,pe.distanceTo(Xt)+.03),B.lookAt(Xt),B.updateMatrix(),ne.setMatrixAt(C++,B.matrix),pe.copy(Xt)}}for(;jt.length&&jt[0].t<=0;)jt.shift();ne.count=C,ne.instanceMatrix.needsUpdate=!0}let A=new Map,y=S=>{let C=h&&h.pl.get(S);return C?C.ix:0};function Y(S){let C=kl(S.k,S.lv,y(S.o));return C.position.set(Se(S.x),0,be(S.y)),C.born=E,i.add(C),A.set(S.id,C),f.cover(S.x,S.y,!0),C}let ut=S=>{let C=A.get(S);C&&(i.remove(C),C.traverse(I=>I.geometry&&I.geometry.dispose()),A.delete(S))};function rt(){for(let S of[...A.keys()])ut(S);for(let S of[...Bt,$t,Mt,Gt,...Jt])S.count=0;jt.length=0,m=-1,O=[],fn(),K()}function St(S){let C=Ne();for(let I of h.ev){let G=I[1];if(I[0]==="b")Y(G),S||(xt(Se(G.x),.3,be(G.y),12,["#e9e4d8","#b5533a","#fff"],4,4),z(300,.12,"square",200,.08)),K();else if(I[0]==="u"){let et=A.get(G.id)?.turn.rotation.y||0;ut(G.id);let at=Y(G);at.turn.rotation.y=et,S||(xt(Se(G.x),.6,be(G.y),18,["#ffd23f","#fff"],4,6),[523,784].forEach((_t,Ut)=>z(_t,.14,"triangle",_t,.1,Ut*.08)))}else if(I[0]==="s")ut(G.id),f.cover(G.x,G.y,!1),S||xt(Se(G.x),.3,be(G.y),10,["#ffd23f"],3,5),K();else{if(S)continue;if(I[0]==="f"){let et=A.get(G.id);et&&(et.shot=E),E-nt>.07&&(nt=E,[()=>z(620,.06,"triangle",420,.035),()=>z(260,.14,"sine",140,.05),()=>z(170,.2,"square",90,.04),()=>z(210,.16,"triangle",480,.05),()=>{z(740,.1,"sawtooth",740,.03),z(590,.16,"sawtooth",590,.03,.12)},()=>z(120+Math.random()*60,.1,"triangle",70,.02),()=>z(1400,.12,"sawtooth",300,.05),()=>{z(90,.6,"sawtooth",30,.1),z(1800,.08,"square",200,.04)},()=>z(110,.35,"square",35,.07)][G.k]())}else if(I[0]==="h"){let et=[["#2b7de0","#fff"],["#c9823f","#fff3dc"],["#8fa32e","#ffe08a","#a9bd3a"],0,0,["#7a5230","#fff"],0,0,["#ffd23f","#ffe08a","#8fa32e","#fff"]][G.k];et&&xt(Se(G.tx),.5,be(G.ty),G.k===8?34:G.k===2?16:G.k===1?8:3,et,G.k===8?8:G.k===2?5:2.5,G.k===8?7:G.k===2?5:3,G.k===2?1.3:.8),G.k===8&&(pt=.5),(G.k===2||G.k===8)&&z(90,.22,"square",40,.09)}else if(I[0]==="z"){let et=[Se(G.x),G.k===7?2.3:1.6,be(G.y)];G.k===7&&(et=[Se(I[2][0][0])+.6,9,be(I[2][0][1])-.6]);for(let[at,_t]of I[2]){let Ut=[Se(at),.9,be(_t)];jt.push({a:et,b:Ut,t:G.k===7?.32:.2,w:G.k===7?2.4:1}),xt(Ut[0],.9,Ut[2],G.k===7?22:5,["#bff4ff","#fff","#8ff0ff"],G.k===7?6:3,G.k===7?6:3,.8),et=Ut}G.k===7&&(pt=.35)}else if(I[0]==="k"){let[et,at]=rr(h.P,G.d);xt(Se(et),.7,be(at),G.k===4?50:10,["#8fb56a","#6f9450","#fffdf2","#d42a48"],G.k===4?8:3.5,G.k===4?9:5,G.k===4?1.8:1),E-nt>.05&&(nt=E,z(160+Math.random()*60,.16,"sawtooth",60,.05))}else I[0]==="x"?(Kt(nd(C.lose)),z(200,.5,"sawtooth",60,.13)):I[0]==="w"?(Kt(`${Ct(h.wave)} ${h.wave%5===0?C.w[4]:h.wave%3===2?C.w[2]:h.wave===4?C.w[3]:h.wave===1?C.w[0]:h.wave===3?C.w[1]:""}`),[196,185,175].forEach((et,at)=>z(et,.3,"sawtooth",et*.9,.08,at*.2))):I[0]==="c"?(Kt(C.clr),[523,659,784].forEach((et,at)=>z(et,.18,"triangle",et,.1,at*.08))):I[0]==="j"&&v&&G!==hn?Kt(C.join.replace("#",G)):I[0]==="l"&&v&&Kt(C.left.replace("#",G))}}h.ev.length=0}let Ct=S=>Gn==="zh"?`\u7B2C ${S} \u6CE2`:`${Ne().wave} ${S}`;function K(){let S=0;if(h&&m>=0)for(let C=0;C<Je;C++)for(let I=0;I<$e;I++)ar(h,I,C)&&(B.position.set(Se(I),.07,be(C)),B.rotation.set(0,0,0),B.scale.setScalar(1),B.updateMatrix(),yt.setMatrixAt(S++,B.matrix));yt.count=S,yt.visible=S>0,yt.instanceMatrix.needsUpdate=!0,D.forEach((C,I)=>C.visible=!1),dt.visible=mt.visible=!1,x=null}function it(S,C){o=!1,rt(),Qt(C);for(let I=0;I<Je;I++)for(let G=0;G<$e;G++)f.cover(G,I,!1);h=Sh(S,C),R=0,b=0,k=-1,W=-1,p="play",T=v?1:ur,si=T,Sn=0,Ue(),Z(),xa()}function Tt(){v=!1,Wt(),d=1,it(1+Math.floor(Math.random()*1e9),Oi),Ul(h,1,["j",hn]),St()}let Wt=()=>L({t:"out"}),L=S=>{g&&g.readyState===1&&g.send(JSON.stringify(S))},j=S=>{h&&(v?L({t:"c",c:S}):(Ul(h,d,S),St()))},ht=!1,vt=1500,At=null,Pt=()=>L({t:"in",n:hn,map:Oi});function ie(){let S;try{if(location.protocol==="file:")throw 0;S=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/zombi-ws")}catch{return}g=S,S.onopen=()=>{vt=1500,ht&&(ht=!1,Pt())},S.onclose=()=>{g===S&&(g=null,At=null,qt.lost(),fe(),v&&p==="play"&&(Kt(Ne().lost),setTimeout(()=>{v&&p==="play"&&ce(Ne().lost)},1800)),setTimeout(ie,vt),vt=Math.min(2e4,vt*1.7))},S.onmessage=C=>{let I;try{I=JSON.parse(C.data)}catch{return}if(g===S&&(I.t==="on"&&(At=I.q,fe()),!(qt.got(I)||!v)))if(I.t==="start"){d=I.id,hn=I.n,it(I.seed,I.map),I.tick>200&&Kt(Ne().catch);for(let[G,et]of I.log)O.push([G,et]);b=I.tick}else if(I.t==="sp"){let G=T;T=I.v,!Sn&&G!==T&&si===G&&(si=T),p==="play"&&(G!==T?Kt(Ne().spd+" x"+T):Sn&&Sn!==T&&Kt(Ne().vts.replace("#","x"+Sn).replace("@",I.c[Sn-1]))),Sn=0,os()}else I.t==="k"&&h&&p!=="menu"&&(I.c&&O.push([b,I.c]),b=I.k)}}function ft(){v=!0,g&&g.readyState===1?Pt():(ht=!0,de(Ne().catch),setTimeout(()=>{ht&&(ht=!1,ce(Ne().lost))},7e4))}function fe(){document.querySelectorAll("#start .trk button").forEach((S,C)=>{let I=S.querySelector("small"),G=At?At[C][0]:0;I.textContent=At?G?Ne().here.replace("#",G):Ne().empty:"",I.className=G?"yes":""})}let qt=ed({lang:()=>Gn,tell:S=>L({...S,t:"say"}),ping:()=>z(900,.06,"sine",1200,.04),name(){return Ht("nick")&&p==="menu"&&(hn=Ht("nick").value.trim(),hn||(hn="Jiran"+Math.floor(10+Math.random()*90),Ht("nick").value=hn),Vn("qs-nick",hn)),hn}}),Nt=()=>ce(Ne().lost);function ce(S){p==="play"&&ss(),v=!1,ht=!1,Wt(),h=null,o=!1,rt();for(let C=0;C<Je;C++)for(let I=0;I<$e;I++)f.cover(I,C,!1);p="menu",Ht("pl").innerHTML="",Qt(Oi),de(typeof S=="string"?S:""),Ue(),Z()}function Ue(){Ht("store").hidden=!0,qt.show(p==="menu"),document.body.className=p,Ht("start").hidden=p!=="menu",Ht("end").hidden=p!=="end";for(let S of["top","shop","tip","cam"])Ht(S).hidden=p!=="play"}function un(S,C){for(let I=0;I<S;I++){for(;O.length&&O[0][0]<=h.tick;)for(let[G,et]of O.shift()[1])Ul(h,G,et);if(qf(h),C||St(),h.st==="win"||h.st==="over")break}C&&St(!0)}function ma(S){if(v){let C=b-h.tick;if(C>30*T){un(Math.min(C-2,900),!0),R=0;return}R+=S*Ni*T*(C>5*T?1.25:C<2*T?.8:1);let I=Math.min(Math.floor(R),C);I>0&&(R-=I,un(I)),R>1&&(R=1)}else{R+=Math.min(S,.25)*Ni*T;let C=Math.floor(R);R-=C,un(C)}v&&h.wave!==W&&(W=h.wave,L({t:"w",w:h.wave}))}function ss(){if(!h||h.paid)return 0;let S=h.pl.get(d);if(!S)return 0;let C=h.st==="win"?500:Math.max(0,h.wave-(h.st==="prep"?0:1)-S.jw)*20;return h.paid=1,C&&(tn.c+=C,id()),C}let hr="menu";function rs(){let S=Ne();_n||as(),hr=p==="end"?"end":"menu",Ht("store").innerHTML=`<h2>${S.sh}</h2><p class="wal">${cr(tn.c)}</p><p id="sn" role="status"></p><p class="sm">${S.sh1}</p><div id="sl">${Ae.map((C,I)=>C.shop?`<div class="it"><img src="${_n[I]}" alt=""><div><b>${S.tw[I]}</b><p>${S.td[I]} ${S.ig.replace("#",C.c[0])}</p></div>${tn.o.includes(I)?`<span class="own">${S.own}</span>`:`<button data-b="${I}" ${tn.c<C.shop?"disabled":""}>${cr(C.shop)}<small>${tn.c<C.shop?S.need.replace("#",(C.shop-tn.c).toLocaleString("en-MY")):S.buy}</small></button>`}</div>`:"").join("")}</div><p class="sm">${S.dev}</p><div class="row"><button id="bk">${S.back}</button></div>`,Ht("store").hidden=!1,Ht("start").hidden=Ht("end").hidden=!0,qt.show(!1),Ht("bk").onclick=()=>{Ht("store").hidden=!0,hr==="menu"&&de(),Ue(),hr==="end"&&Ht("ew")&&(Ht("ew").textContent=`${S.sh}: ${cr(tn.c)}`)},Ht("sl").onclick=C=>{let I=C.target.closest("[data-b]");if(!I)return;let G=+I.dataset.b;tn.c<Ae[G].shop||tn.o.includes(G)||(tn.c-=Ae[G].shop,tn.o.push(G),id(),rs(),Ht("sn").textContent=S.bought.replace("#",S.tw[G]),Ht("store").scrollTop=0,[523,659,784,1047].forEach((et,at)=>z(et,.2,"triangle",et,.12,at*.08)))}}function ga(){if(p==="end")return;let S=ss();p="end",m=-1,K(),fn();let C=Ne(),I=h.st==="win",G=+Vn("zombi-best-"+h.map)||0;h.wave>G&&Vn("zombi-best-"+h.map,h.wave),v&&L({t:"w",w:h.wave,over:1}),Ht("end").innerHTML=`<h2 style="${I?"":"color:var(--r)"}">${I?C.win:C.over}</h2><p><b>${I?C.win2:C.over2}</b></p><p>${C.map[h.map]}. ${C.st.replace("@",h.wave).replace("#",h.kills)}</p>${h.pl.size>1?`<p>${[...h.pl.values()].sort((Ut,kt)=>kt.k-Ut.k).map(Ut=>`<b style="color:${Bl[Ut.ix]}">${Ch(Ut.n)}</b> ${Ut.k}`).join(" &nbsp; ")}</p>`:""}${S?`<p class="wal">${C.got.replace("#",S)}</p>`:""}<p class="sm">${C.best.replace("#",Math.max(G,h.wave))}</p><div class="row"><button class="go" id="ag">${C.again}</button><button id="sh">${C.share}</button><button id="ew">${C.sh}: ${cr(tn.c)}</button><button id="mu">${C.menu}</button></div>`,Ht("ew").onclick=rs;let et=v,at=h.map,_t=h.wave;Ht("ag").onclick=()=>et?ft():Tt(),Ht("mu").onclick=()=>ce(),Ht("sh").onclick=async()=>{let Ut=C.msg.replace("#",C.map[at]).replace("@",_t)+" "+location.origin+"/zombi";try{navigator.share?await navigator.share({text:Ut}):(await navigator.clipboard.writeText(Ut),Ht("sh").textContent=C.copied)}catch(kt){kt.name!=="AbortError"&&open("https://wa.me/?text="+encodeURIComponent(Ut),"_blank","noopener")}},(I?[523,659,784,1047]:[300,260,220,160]).forEach((Ut,kt)=>z(Ut,.35,I?"triangle":"sawtooth",Ut,.12,kt*.16)),Ue(),Z()}let _n=null;function as(){let S=new Us,C=new sn(30,58/54,.1,30),I=new Zs("#fff","#998",2.2),G=new $s("#fff",2.2);G.position.set(3,5,4),S.add(I,G);let et=new ua({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});et.setSize(116,108),_n=Ae.map((at,_t)=>{let Ut=kl(_t,0,0);return Ut.turn.rotation.y=_t===2?2.3:_t===8?.9:.5,S.add(Ut),C.position.set(2.1,2.9,4.6),C.lookAt(0,_t===1||_t===3?1.02:_t===7?1.15:_t===6?1:.82,0),et.render(S,C),S.remove(Ut),et.domElement.toDataURL()}),et.dispose(),et.forceContextLoss&&et.forceContextLoss()}function xa(){let S=Ne();_n||as(),Ht("shop").innerHTML=sd().map(C=>`<button data-k="${C}"><img src="${_n[C]}" alt=""><b>${S.tw[C]}</b><i>RM ${Ae[C].c[0]}</i></button>`).join("")+Ae.map((C,I)=>C.shop&&!tn.o.includes(I)?`<button class="lock" data-l="${I}"><img src="${_n[I]}" alt=""><b>${S.tw[I]}</b><i><svg viewBox="0 0 14 16" aria-hidden="true"><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" stroke-width="2"/><rect x="1.5" y="7" width="11" height="8" rx="2" fill="#fff"/></svg>${S.sh}</i></button>`:"").join(""),Ht("shop").classList.add("many"),Ht("quit").textContent=S.quit,Ht("mute").textContent=is?S.soff:S.son,Ht("nx").textContent=S.next,[...Ht("cam").children].forEach((C,I)=>{C.title=S.cam[I],C.setAttribute("aria-label",S.cam[I])}),os()}let si=1,Sn=0,ur=1;function os(){for(let S of Ht("spd").children){let C=+S.dataset.v;S.setAttribute("aria-pressed",C===T),S.classList.toggle("mine",v&&C===si&&si!==T),S.title=Ne().spd+" x"+C}}Ht("shop").onclick=S=>{let C=S.target.closest("button");if(!C||!h)return;if(C.dataset.l){let G=+C.dataset.l;Kt(Ne().lk.replace("#",Ne().tw[G]).replace("@",cr(Ae[G].shop))),C.blur();return}let I=+C.dataset.k;fn(),m=m===I?-1:I,K(),C.blur()};function ki(){let S=Ne(),C=h.pl.get(d),I=C?Math.floor(C.m):0;Ht("lv").innerHTML=`<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 17L2 9a5 5 0 1 1 8-6 5 5 0 1 1 8 6z" fill="#ff5f6a"/></svg>${h.lives}`,Ht("lv").title=S.life,Ht("mn").textContent="RM "+I;let G=h.st==="prep",et=Math.ceil(h.tm/Ni);Ht("wv").innerHTML=`${Ct(G?h.wave+1:h.wave)}<small>/${Mh}</small>`,Ht("nx").hidden=!G,G&&(Ht("nx").textContent=`${S.next} (${et})`);for(let Ut of Ht("shop").children){if(Ut.dataset.l)continue;let kt=+Ut.dataset.k;Ut.className=(m===kt?"on ":"")+(I<Ae[kt].c[0]?"no":"")}let at=m>=0?`${S.tw[m]}: ${S.td[m]} ${S.t1}`:h.t.length?!o&&h.wave<2?Rh?S.g1:S.g2:"":S.t0;Ht("tip").hidden=p!=="play"||!at,Ht("tip").textContent!==at&&(Ht("tip").textContent=at);let _t=v?[...h.pl.values()].filter(Ut=>!Ut.off).map(Ut=>`<span style="border-color:${Bl[Ut.ix]}">${Ch(Ut.n)}</span>`).join(""):"";if(Ht("pl")._h!==_t&&(Ht("pl")._h=_t,Ht("pl").innerHTML=_t),_){let Ut=h.t.find(kt=>kt.id===_);if(!Ut)fn();else if(Ht("pu")){let kt=Ae[Ut.k].c[Ut.lv+1];Ht("pu").disabled=Ut.lv>1||I<kt}}}function fn(){_=null,Ht("pan").hidden=!0,m<0&&(dt.visible=!1)}function _a(S){A.get(S.id)&&(fn(),l=!0,o=!0,a=ot({x:Se(S.x),z:be(S.y),d:t.aspect<1?11:7.5,a:r.a,e:.42}),c=1)}function fr(S){let C=Ne(),I=Ht("pan"),G=S.o===d,et=Ae[S.k].c[S.lv+1];_=S.id,I.innerHTML=`<b>${C.tw[S.k]}</b><p>${G?C.td[S.k]:C.other+Ch(h.pl.get(S.o)?.n||"")}</p>${G?`<div class="row"><button id="pu">${S.lv>1?C.max:`${C.up}<br>RM ${et}`}</button><button id="ps">${C.sell}<br>RM ${Math.floor(S.sp*.7)}</button></div>`:""}<button id="pk">${C.look}</button>`,I.hidden=!1,Ht("pk").onclick=()=>_a(S),V.set(Se(S.x),1.6,be(S.y)).project(t);let at=(V.x+1)/2*innerWidth,_t=(1-V.y)/2*innerHeight;I.style.left=Math.max(6,Math.min(innerWidth-226,at-110))+"px",I.style.top=(_t>220?Math.max(6,_t-I.offsetHeight-24):Math.min(innerHeight-I.offsetHeight-8,_t+50))+"px",dt.position.set(Se(S.x),.09,be(S.y)),dt.scale.setScalar(Ae[S.k].r[S.lv]*2),dt.visible=!0,G&&(Ht("pu").onclick=()=>{j(["u",S.id]),fn()},Ht("ps").onclick=()=>{j(["s",S.id]),fn()})}let va=new Qr,ya=new wn(new F(0,1,0),0),Ma=new gt,zi=(S,C=0)=>{Ma.set(S.clientX/innerWidth*2-1,1-S.clientY/innerHeight*2),va.setFromCamera(Ma,t),ya.constant=-C;let I=va.ray.intersectPlane(ya,new F);return I?[I.x/2+($e-1)/2,I.z/2+(Je-1)/2]:null};function M(S){if(!h||m<0)return;let C=zi(S);if(D.forEach((at,_t)=>at.visible=!1),!C||C[0]<-.5||C[1]<-.5||C[0]>$e-.5||C[1]>Je-.5){dt.visible=mt.visible=!1,x=null;return}let I=Math.round(C[0]),G=Math.round(C[1]);if(!ar(h,I,G)){let at=9;for(let _t=-1;_t<2;_t++)for(let Ut=-1;Ut<2;Ut++)if(ar(h,I+_t,G+Ut)){let kt=(I+_t-C[0])**2+(G+Ut-C[1])**2;kt<at&&kt<.95&&(at=kt,x=[I+_t,G+Ut])}at<9&&([I,G]=x)}let et=ar(h,I,G);x=et?[I,G]:null,mt.material.color.set(et?"#5dff7a":"#ff4d4d"),mt.position.set(Se(I),.1,be(G)),mt.visible=!0,dt.visible=et,et&&(dt.position.set(Se(I),.09,be(G)),dt.scale.setScalar(Ae[m].r[0]*2),D[m].position.set(Se(I),0,be(G)),D[m].visible=!0)}let U=Ht("c"),$=0,X=new Map,q=null,Et=!1,Vt=0,It=()=>{let[S,C]=[...X.values()];return{x:(S.x+C.x)/2,y:(S.y+C.y)/2,d:Math.max(20,Math.hypot(S.x-C.x,S.y-C.y)),r:Math.atan2(C.y-S.y,C.x-S.x)}},Lt=(S,C)=>zi({clientX:S,clientY:C}),te=(S,C,I,G)=>{let et=Lt(S,C),at=Lt(I,G);et&&at&&(r.x+=Math.max(-4,Math.min(4,(et[0]-at[0])*2)),r.z+=Math.max(-4,Math.min(4,(et[1]-at[1])*2)))},re=(S,C,I)=>{let G=Lt(C,I);r.d*=S,wt(r),ot(r),st(r);let et=Lt(C,I);G&&et&&(r.x+=(G[0]-et[0])*2,r.z+=(G[1]-et[1])*2)},ge=()=>{ot(r),st(r),o=!0,a=null};U.addEventListener("pointerdown",S=>{if(!(p!=="play"||!h)){S.preventDefault();try{U.setPointerCapture(S.pointerId)}catch{}if(X.set(S.pointerId,{x:S.clientX,y:S.clientY}),c=0,fn(),X.size>1){Et=!0,$=0,q=It(),m>=0&&K();return}Et=!1,Vt=S.button,$=Vt===0?1:0,q={x:S.clientX,y:S.clientY,go:!1},m>=0&&$&&M(S)}}),U.addEventListener("pointermove",S=>{if(p!=="play")return;let C=X.get(S.pointerId);if(!C){m>=0&&S.pointerType==="mouse"&&M(S);return}let I=C.x,G=C.y;if(C.x=S.clientX,C.y=S.clientY,X.size===2){let et=It(),at=q;if(q=et,!at||at.r===void 0)return;re(at.d/et.d,et.x,et.y);let _t=et.r-at.r;_t=Math.atan2(Math.sin(_t),Math.cos(_t));let Ut=Lt(et.x,et.y);if(r.a+=_t,Ut){let ye=Se(Ut[0]),qe=be(Ut[1]),Ee=Math.cos(_t),Pe=Math.sin(_t),dn=r.x-ye,gi=r.z-qe;r.x=ye+dn*Ee+gi*Pe,r.z=qe-dn*Pe+gi*Ee}let kt=et.y-at.y;Math.abs(kt)>.4&&(l=!0,r.e+=kt*.0075),ge();return}if(!Et){if(Vt===2||Vt===1){r.a-=(S.clientX-I)*.008,r.e+=(S.clientY-G)*.006,l=!0,ge();return}if(m>=0){M(S);return}!q.go&&Math.hypot(S.clientX-q.x,S.clientY-q.y)>(S.pointerType==="mouse"?6:12)&&(q.go=!0,$=0),q.go&&(te(I,G,S.clientX,S.clientY),ge())}});let Yt=S=>{X.delete(S.pointerId),X.size<2&&(q=X.size?{go:!0}:null)};U.addEventListener("wheel",S=>{p==="play"&&(S.preventDefault(),fn(),re(Math.exp(Math.max(-60,Math.min(60,S.deltaY))*.0022),S.clientX,S.clientY),ge())},{passive:!1}),U.addEventListener("contextmenu",S=>S.preventDefault());for(let S of["gesturestart","gesturechange"])addEventListener(S,C=>C.preventDefault());addEventListener("pointercancel",S=>{Yt(S),$=0}),addEventListener("pointerup",S=>{if(Yt(S),Et){X.size||(Et=!1),$=0;return}if(!$||S.target!==U){$=0;return}if($=0,p!=="play"||!h)return;{let _t=m>=0&&zi(S,.5),Ut=_t&&h.occ.get(Math.round(_t[0])+","+Math.round(_t[1]));if(Ut){m=-1,K(),fr(Ut);return}}if(m>=0){if(M(S),!x){Kt(Ne().bad);return}let _t=h.pl.get(d);if(!_t||_t.m<Ae[m].c[0]){Kt(Ne().poor),z(140,.15,"square",100,.08);return}j(["b",m,...x]),v?_t.m<Ae[m].c[0]*2&&(m=-1):_t.m<Ae[m].c[0]&&(m=-1),K();return}let C=null,I=34**2,G=Rh?44**2:30**2;for(let _t of h.z){let[Ut,kt]=rr(h.P,_t.d);V.set(Se(Ut),.8*mi[_t.k].z,be(kt)).project(t);let ye=((V.x+1)/2*innerWidth-S.clientX)**2+((1-V.y)/2*innerHeight-S.clientY)**2;ye<G&&(!C||ye<I)&&(I=ye,C=_t)}let et=zi(S,.5),at=et&&h.occ.get(Math.round(et[0])+","+Math.round(et[1]));if(at&&(!C||I>18**2)){fr(at);return}C&&(j(["h",C.id]),z(330,.08,"triangle",200,.06))}),Ht("cam").onclick=S=>{let C=S.target.closest("button");if(!C)return;let I=C.dataset.c;I==="h"?J():Ft(G=>{I==="+"&&(G.d*=.72),I==="-"&&(G.d*=1.38),I==="r"&&(G.a+=Math.PI/4),I==="t"&&(l=!0,G.e=G.e>1.05?.8:G.e>.6?.38:1.27)}),C.blur()},addEventListener("keydown",S=>{if(S.target.tagName==="INPUT"||p!=="play")return;let C={q:et=>et.a+=.4,e:et=>et.a-=.4,"+":et=>et.d*=.8,"=":et=>et.d*=.8,"-":et=>et.d*=1.25,t:et=>{l=!0,et.e=et.e>1.05?.8:et.e>.6?.38:1.27}}[S.key.toLowerCase()];if(C)return Ft(C);if(S.key==="0")return J();let I=+S.key,G=sd();I>=1&&I<=G.length?(m=m===G[I-1]?-1:G[I-1],fn(),K()):S.key==="Escape"?(m=-1,fn(),K()):S.key===" "&&S.target.tagName!=="BUTTON"&&(S.preventDefault(),j(["n"]))}),Ht("nx").onclick=S=>{j(["n"]),S.currentTarget.blur()},Ht("spd").onclick=S=>{let C=S.target.closest("button");if(!C)return;let I=+C.dataset.v;C.blur(),v?(si=I,L({t:"sp",v:I}),I!==T&&(Sn=I)):T=ur=I,os()},Ht("quit").onclick=()=>ce(),Ht("mute").onclick=S=>{is=!is,Vn("siap-mute",is?"1":"0"),S.currentTarget.textContent=is?Ne().soff:Ne().son,S.currentTarget.blur()};function de(S){let C=Ne();document.documentElement.lang=Gn==="zh"?"zh-Hans":Gn,Ht("start").innerHTML=`<nav aria-label="Language">${[["zh","\u4E2D\u6587"],["en","English"],["ms","Melayu"]].map(([et,at])=>`<button data-l="${et}" aria-pressed="${et===Gn}">${at}</button>`).join("")}</nav><h1>Zombi, Boss!</h1><div class="ln"><p class="onl"></p><button type="button" id="wb">${C.sh}: ${cr(tn.c)}</button></div><p class="sub"><b>${C.sub}</b></p>${S?`<p role="alert"><b>${S}</b></p>`:""}<form id="f"><label for="nick">${C.nm}</label><input id="nick" maxlength="10" autocomplete="off" placeholder="${C.ph}"><span class="lb">${C.mp}</span><div class="trk">${C.map.map((et,at)=>`<button type="button" data-n="${at}" aria-pressed="${at===Oi}">${et}<small></small></button>`).join("")}</div><div class="row"><button class="go">${C.co}</button><button type="button" id="so">${C.solo}</button></div></form><p class="sm"><b>${C.how}</b></p><p class="sm">${C.info}</p>`,Ht("nick").value=hn,Ht("wb").onclick=()=>{I(),rs()},qt.refresh(),fe();let I=()=>{hn=Ht("nick").value.trim(),Vn("qs-nick",hn)},G=()=>{I(),hn||(hn="Jiran"+Math.floor(10+Math.random()*90))};Ht("start").querySelector("nav").onclick=et=>{let at=et.target.closest("button");at&&(I(),Gn=at.dataset.l,Vn("qs-lang",Gn),Qt(Oi),de())},Ht("start").querySelector(".trk").onclick=et=>{let at=et.target.closest("button");at&&(I(),Oi=+at.dataset.n,Qt(Oi),de())},Ht("f").onsubmit=et=>{et.preventDefault(),G(),Ht("nick").blur(),ft()},Ht("so").onclick=()=>{G(),Tt()}}let Fe=new an;function Le(S){let C=[0,0,0,0,0],I=0,G=0;Fe.copy(t.quaternion);for(let at of h.z){if(I>=Q*2-2)break;let _t=at.pd+(at.d-at.pd)*S,[Ut,kt,ye,qe]=rr(h.P,Math.max(0,_t)),Ee=mi[at.k].z*(at.k===4?.86:.98),Pe=_t*(at.k===1?9:7)/mi[at.k].z+at.id,dn=at.stun>0,gi=Se(Ut-qe*at.o*.5),Ih=be(kt+ye*at.o*.5),ad=Math.atan2(ye,qe),od=Math.abs(Math.sin(Pe))*.07*Ee,ld=dn?Math.sin(E*30)*.12:Math.sin(Pe)*.09;B.position.set(gi,od,Ih),B.rotation.set(.1,ad,ld,"YXZ"),B.scale.setScalar(Ee),B.updateMatrix(),Bt[at.k].setMatrixAt(C[at.k],B.matrix),Bt[at.k].setColorAt(C[at.k]++,tt.set(at.hit?"#ff7a7a":at.slow?"#e0b27a":"#ffffff"));let Ph=B.matrix.clone();for(let Wn of[-1,1])B.position.set(Wn*.13,.56,0),B.rotation.set(Math.sin(Pe)*.7*Wn,0,0),B.scale.setScalar(1),B.updateMatrix(),$t.setMatrixAt(I,B.matrix.premultiply(Ph)),B.position.set(Wn*(at.k===2?.44:at.k===4?.4:.28),1.08,.04),B.rotation.set(-1.45+Math.sin(Pe*.7+Wn)*.22,0,Wn*.12),B.scale.setScalar(at.k===2?1.5:1),B.updateMatrix(),Mt.setMatrixAt(I++,B.matrix.premultiply(Ph));if(at.hp<at.mx||at.k===4){let Wn=Math.max(0,at.hp/at.mx),zl=at.k===4?1.9:.9;for(let Sa of[0,1])B.position.set(gi,Ee*2.05+.12,Ih),B.quaternion.copy(Fe),B.scale.set(Sa?zl*Wn:zl+.08,Sa?.1:.18,1),Sa&&(V.set(-(zl*(1-Wn))/2,0,.01).applyQuaternion(Fe),B.position.add(V)),B.updateMatrix(),Gt.setMatrixAt(G,B.matrix),Gt.setColorAt(G++,tt.set(Sa?Wn>.5?"#5dea6a":Wn>.25?"#ffd23f":"#ff5050":"#14263a"))}}Bt.forEach((at,_t)=>{at.count=C[_t],at.instanceMatrix.needsUpdate=!0,at.instanceColor.needsUpdate=!0}),$t.count=Mt.count=I,$t.instanceMatrix.needsUpdate=Mt.instanceMatrix.needsUpdate=!0,Gt.count=G,Gt.instanceMatrix.needsUpdate=Gt.instanceColor.needsUpdate=!0;let et=[0,0,0,0,0,0,0,0,0];for(let at of h.p){let _t=at.k;if(et[_t]>=60)continue;let Ut=Math.min(1,(at.a+S)/at.n),kt=_t===2?3.2:_t===8?3.6:_t===5?0:.5,ye=_t===5?5:1.15;B.position.set(Se(at.x+(at.tx-at.x)*Ut),ye+(.6-ye)*Ut+Math.sin(Ut*Math.PI)*kt,be(at.y+(at.ty-at.y)*Ut)),B.rotation.set(E*(_t===0?16:6),E*9,0),B.scale.setScalar(_t===2?.75+at.l*.15:_t===8?1.5+at.l*.25:_t===5?1.1:_t===1?.9:1.15),B.updateMatrix(),Jt[_t].setMatrixAt(et[_t]++,B.matrix)}Jt.forEach((at,_t)=>{at.count=et[_t],at.instanceMatrix.needsUpdate=!0})}function Ie(S){for(let C of h.t){let I=A.get(C.id);if(!I)continue;let G=E-(I.shot??-9),et=Math.min(1,(E-I.born)*5);if(I.scale.setScalar(.92*(et<1?.4+et*.75-Math.max(0,et-.8)*.75:1)),(C.k<3||C.k===6||C.k===8)&&C.tx!==void 0){let _t=Math.atan2(C.tx-C.x,C.ty-C.y)-I.turn.rotation.y;_t=Math.atan2(Math.sin(_t),Math.cos(_t)),I.turn.rotation.y+=_t*Math.min(1,S*12)}if(I.swing&&(I.swing.rotation.x=G<.25?-.9+G*9:-.9+Math.max(0,1.35-(G-.25)*4)),I.drum&&(I.drum.rotation.x=G<.3?.25-G*.8:Math.sin(E*2+C.id)*.05),I.arm&&(I.arm.rotation.x=G<.18?-G*9:-Math.max(0,1.6-(G-.18)*2.2),I.ammo.visible=G>.9),I.roti){I.roti.rotation.y+=S*(G<.6?22:5);let at=G<.5?Math.sin(G/.5*Math.PI):0;I.roti.scale.setScalar((1+C.lv*.12)*(1+at*(Ae[3].r[C.lv]*2/.62-1)*.9)),I.roti.position.y=1.86-at*1.1}I.fan&&(I.fan.rotation.x=Math.sin(E*14)*.35,!Ah&&Math.random()<S*5&&xt(Se(C.x)+(Math.random()-.5)*.8,1,be(C.y)+.3,1,["#ffb04a","#ff6a1f","#c9ccd0"],.6,1.6,.7)),I.cloud&&(I.cloud.position.y=2.15+Math.sin(E*2+C.id)*.08-(G<.3?.18:0)),I.gun&&(I.gun.position.z=.05-(G<.4?(.4-G)*.9:0),I.ammo.visible=G>.8),I.horn&&(I.horn.scale.setScalar(1+(G<.5?Math.abs(Math.sin(G*24))*.4:0)),I.turn.rotation.y=Math.sin(E*.6+C.id)*.5)}}function Xe(S){requestAnimationFrame(Xe);let C=Math.min(.5,(S-w)/1e3||.016);w=S,E+=C,document.hidden||(N+=C,++P===80&&(N/80>.03&&u>.8&&(u=Math.max(.8,u*.8),Z(),u<1.1&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&n.shadow.map.dispose(),n.shadow.map=null)),N=P=0)),h&&p==="play"&&(h.st==="win"||h.st==="over"?(h.fin=(h.fin||0)+C)>1.1&&ga():ma(C),ki()),h&&(Le(Math.min(1,R)),Ie(C));for(let I=0;I<le;I++){let G=lt[I];G&&G.a>0?(G.a-=C,G.vy-=12*C,G.x+=G.vx*C,G.y=Math.max(.06,G.y+G.vy*C),G.z+=G.vz*C,B.position.set(G.x,G.y,G.z),B.rotation.set(G.a*9,G.a*7,0),B.scale.setScalar(Math.max(.01,Math.min(1,G.a*3)*G.s))):B.scale.setScalar(0),B.updateMatrix(),ae.setMatrixAt(I,B.matrix)}if(ae.instanceMatrix.needsUpdate=!0,c&&!Ah){let I=C*.55;r.a+=I,a?a.a+=I:st(r)}if(a){let I=1-Math.exp(-C*9),G=0;for(let et of["x","z","d","a","e"]){let at=(a[et]-r[et])*I;r[et]+=at,G+=Math.abs(at)}st(r),G<.002&&(a=null)}if(f.sign.scale.set(5.6,1.4,1).multiplyScalar(Math.max(.34,Math.min(1,r.d/s.d))),f.tick(E),ee(C),pt*=Math.exp(-C*7),pt>.01&&!Ah){let I=t.position.clone();t.position.x+=(Math.random()-.5)*pt*.5,t.position.y+=(Math.random()-.5)*pt*.5,Bi.render(i,t),t.position.copy(I)}else Bi.render(i,t)}Qt(Oi),de(),Ue(),Z(),ie(),requestAnimationFrame(Xe)}})();
