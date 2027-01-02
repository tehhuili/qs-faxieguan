(()=>{var au=0,gc=1,ou=2;var Zi=1,lu=2,Zs=3,Ri=0,ln=1,dn=2,$i=0,$s=1,Js=2,_c=3,xc=4,cu=5;var Ji=100,hu=101,uu=102,fu=103,du=104,pu=200,mu=201,gu=202,_u=203,vc=204,yc=205,xu=206,vu=207,yu=208,Mu=209,Su=210,bu=211,Eu=212,wu=213,Tu=214,Xa=0,qa=1,Ya=2,ws=3,Za=4,$a=5,Ja=6,Ka=7,Ro=0,Au=1,Ru=2,Yn=0,Mc=1,Sc=2,bc=3,Ec=4,wc=5,Tc=6,Ac=7;var Rc=300,ui=301,Ci=302,$r=303,Jr=304,Vi=1e3,Hn=1001,Qa=1002,Oe=1003,Co=1004;var Cc=1005;var fn=1006,Cu=1007;var Ki=1008;var gn=1009,Ic=1010,Pc=1011,Ks=1012,Io=1013,Un=1014,pn=1015,Fn=1016,Po=1017,Lo=1018,Qi=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,On=1023,Wn=1026,Zn=1027,Do=1028,No=1029,Ii=1030,Uo=1031;var Fo=1033,Kr=33776,Qr=33777,jr=33778,ta=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,ea=37490,qo=37491,Yo=37808,Zo=37809,$o=37810,Jo=37811,Ko=37812,Qo=37813,jo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,na=36285,fl=36286;var yr=2300,ja=2301,Ga=2302,sc=2303,rc=2400,ac=2401,oc=2402;var Iu=3200;var dl=0,Pu=1,fi="",qe="srgb",Mr="srgb-linear",Sr="linear",Ee="srgb";var Va=7680;var Lu=519,Du=512,Nu=513,Uu=514,Fc=515,Fu=516,Ou=517,Oc=518,Bc=519,zc=35044;var kc="300 es",An=2e3,Ts=2001;function Zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($f.Float16Array=Float16Array);function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=As("canvas");return i.style.display="block",i}var yh={},Rs=null;function br(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=zu(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=zu(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in yh||(yh[t]=!0,se(...i))}function ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hu={[Xa]:Xa,[Ya]:Ja,[Za]:Za,[ws]:$a,[qa]:qa,[Ja]:Ya,[Ka]:Ka,[$a]:ws},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,to=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Kf(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qc=class qc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var dt=qc,an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*y;p<0&&(f=-f,d=-d,m=-m,y=-y,p=-p);let _=1-o;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);_=Math.sin(_*M)/w,o=Math.sin(o*M)/w,l=l*_+f*o,c=c*_+d*o,h=h*_+m*o,u=u*_+y*o}else{l=l*_+f*o,c=c*_+d*o,h=h*_+m*o,u=u*_+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var N=Yc,Ll=new N,Mh=new an,Zc=class Zc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],y=s[0],p=s[3],_=s[6],M=s[1],w=s[4],b=s[7],C=s[2],E=s[5],g=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*p+o*w+l*E,r[6]=a*_+o*b+l*g,r[1]=c*y+h*M+u*C,r[4]=c*p+h*w+u*E,r[7]=c*_+h*b+u*g,r[2]=f*y+d*M+m*C,r[5]=f*p+d*w+m*E,r[8]=f*_+d*b+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;var le=Zc,Dl=new le,Sh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ve=Qf();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=As("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jf=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var td=0,Ul=new N,on=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=fn,a=Ki,o=On,l=gn,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Pi(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Rc;on.DEFAULT_ANISOTROPY=1;var $c=class $c{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],p=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,C=(_+1)/2,E=(h+f)/4,g=(u+y)/4,S=(m+p)/4;return w>b&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=g/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$c.prototype.isVector4=!0;var Re=$c,no=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends no{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,y,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=m,_[11]=y,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,y=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),gi.crossVectors(n,_n),gi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),gi.crossVectors(n,_n)),gi.normalize(),ua.crossVectors(_n,gi),s[0]=gi.x,s[4]=ua.x,s[8]=_n.x,s[1]=gi.y,s[5]=ua.y,s[9]=_n.y,s[2]=gi.z,s[6]=ua.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],y=n[6],p=n[10],_=n[14],M=n[3],w=n[7],b=n[11],C=n[15],E=s[0],g=s[4],S=s[8],I=s[12],R=s[1],F=s[5],B=s[9],O=s[13],k=s[2],W=s[6],Q=s[10],G=s[14],nt=s[3],Y=s[7],at=s[11],vt=s[15];return r[0]=a*E+o*R+l*k+c*nt,r[4]=a*g+o*F+l*W+c*Y,r[8]=a*S+o*B+l*Q+c*at,r[12]=a*I+o*O+l*G+c*vt,r[1]=h*E+u*R+f*k+d*nt,r[5]=h*g+u*F+f*W+d*Y,r[9]=h*S+u*B+f*Q+d*at,r[13]=h*I+u*O+f*G+d*vt,r[2]=m*E+y*R+p*k+_*nt,r[6]=m*g+y*F+p*W+_*Y,r[10]=m*S+y*B+p*Q+_*at,r[14]=m*I+y*O+p*G+_*vt,r[3]=M*E+w*R+b*k+C*nt,r[7]=M*g+w*F+b*W+C*Y,r[11]=M*S+w*B+b*Q+C*at,r[15]=M*I+w*O+b*G+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],p=t[11],_=t[15],M=l*d-c*f,w=o*d-c*u,b=o*f-l*u,C=a*d-c*h,E=a*f-l*h,g=a*u-o*h;return e*(y*M-p*w+_*b)-n*(m*M-p*C+_*E)+s*(m*w-y*C+_*g)-r*(m*b-y*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],p=t[14],_=t[15],M=e*o-n*a,w=e*l-s*a,b=e*c-r*a,C=n*l-s*o,E=n*c-r*o,g=s*c-r*l,S=h*y-u*m,I=h*p-f*m,R=h*_-d*m,F=u*p-f*y,B=u*_-d*y,O=f*_-d*p,k=M*O-w*B+b*F+C*R-E*I+g*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*O-l*B+c*F)*W,t[1]=(s*B-n*O-r*F)*W,t[2]=(y*g-p*E+_*C)*W,t[3]=(f*E-u*g-d*C)*W,t[4]=(l*R-a*O-c*I)*W,t[5]=(e*O-s*R+r*I)*W,t[6]=(p*b-m*g-_*w)*W,t[7]=(h*g-f*b+d*w)*W,t[8]=(a*B-o*R+c*S)*W,t[9]=(n*R-e*B-r*S)*W,t[10]=(m*E-y*b+_*M)*W,t[11]=(u*b-h*E-d*M)*W,t[12]=(o*I-a*F-l*S)*W,t[13]=(e*F-n*I+s*S)*W,t[14]=(y*w-m*C-p*M)*W,t[15]=(h*C-u*w+f*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,y=a*h,p=a*u,_=o*u,M=l*c,w=l*h,b=l*u,C=n.x,E=n.y,g=n.z;return s[0]=(1-(y+_))*C,s[1]=(d+b)*C,s[2]=(m-w)*C,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+_))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(m+w)*g,s[9]=(p-M)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,u=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===An)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ts)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===An)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ts)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ao.prototype.isMatrix4=!0;var ye=Ao,as=new N,In=new ye,ed=new N(0,0,0),nd=new N(1,1,1),gi=new N,ua=new N,_n=new N,Eh=new ye,wh=new an,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},id=0,Th=new N,os=new an,ii=new ye,fa=new N,lr=new N,sd=new N,rd=new an,Ah=new N(1,0,0),Rh=new N(0,1,0),Ch=new N(0,0,1),Ih={type:"added"},ad={type:"removed"},ls={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ol=!0,Bl=!0,He=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Mn,n=new an,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new le}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(lr,fa,this.up):ii.lookAt(fa,lr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ii),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),ls.child=t,this.dispatchEvent(ls),ls.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=t}};He.DEFAULT_UP=new N(0,1,0);var sn=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),_=this._getHandJoint(c,y);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Kf(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ve.workingToColorSpace(en.copy(this),t),Math.round(ge(en.r*255,0,255))*65536+Math.round(ge(en.g*255,0,255))*256+Math.round(ge(en.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=qe){ve.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Bi),Pn.s===0&&(Pn.h=Bi.h),Bi.s===0&&(Bi.h=Pn.h);let n=Pl(Pn.h,Bi.h,e),s=Pl(Pn.s,Bi.s,e),r=Pl(Pn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ce;ce.NAMES=Wu;var Ls=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new N,si=new N,kl=new N,ri=new N,cs=new N,hs=new N,Ph=new N,Hl=new N,Gl=new N,Vl=new N,Wl=new Re,Xl=new Re,ql=new Re,Ds=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),si.subVectors(n,e),kl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(si),l=Ln.dot(kl),c=si.dot(si),h=si.dot(kl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),si.subVectors(t,e),Ln.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),Hl.subVectors(t,n);let l=cs.dot(Hl),c=hs.dot(Hl);if(l<=0&&c<=0)return e.copy(n);Gl.subVectors(t,s);let h=cs.dot(Gl),u=hs.dot(Gl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(cs,a);Vl.subVectors(t,r);let d=cs.dot(Vl),m=hs.dot(Vl);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hs,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Ph.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Ph,o);let _=1/(p+y+f);return a=y*_,o=f*_,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),pa.subVectors(this.max,cr),us.subVectors(t.a,cr),fs.subVectors(t.b,cr),ds.subVectors(t.c,cr),!Yl(ld,us,fs,ds,pa)))return!1;_i.subVectors(fs,us),xi.subVectors(ds,fs),zi.subVectors(us,ds);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-zi.z,zi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,zi.z,0,-zi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-zi.y,zi.x,0];return Yl(e,us,fs,ds,pa)?(ma.crossVectors(_i,xi),e=[ma.x,ma.y,ma.z],Yl(e,us,fs,ds,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],Dn=new N,da=new qn,us=new N,fs=new N,ds=new N,_i=new N,xi=new N,zi=new N,cr=new N,pa=new N,ma=new N,ki=new N,ld=[1,0,0,0,1,0,0,0,1];function Yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new N,ga=new dt,cd=0,rn=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}};var Ns=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=new qn,hr=new N,Zl=new N,yi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(Zl)),this.expandByPoint(hr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ud=0,Tn=new ye,$l=new He,ps=new N,xn=new qn,ur=new qn,zn=new N,_a=new N,xa=new N,Be=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,xn.min),xa.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(_a),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(_a.addVectors(xn.min,ur.min),xa.addVectors(xn.max,ur.max),xn.expandByPoint(_a),xn.expandByPoint(xa)):(xn.expandByPoint(ur.min),xn.expandByPoint(ur.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),zn.add(ps)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,u=new N,f=new N,d=new dt,m=new dt,y=new dt,p=new N,_=new N;function M(I,R,F){c[I]=c[R]=c[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,F),u.sub(h),f.sub(h),m.sub(d),y.sub(d);let B=1/(m.x*y.y-y.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(B),_.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(B),o[I].add(p),o[R].add(p),o[F].add(p),l[I].add(_),l[R].add(_),l[F].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let F=w[I],B=F.start,O=F.count;for(let k=B,W=Math.min(t.count,B+O);k<W;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new N,C=new N,E=new N,g=new N;function S(I){E.fromBufferAttribute(s,I),g.copy(E);let R=o[I];b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),C.crossVectors(g,R);let B=C.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,B)}for(let I=0,R=n.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let _=0;_<h;_++)f[m++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new N,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ml(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.data.array)}},Jl=new N,fd=new N,dd=new le,vn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jl.subVectors(n,e).cross(fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dd.getNormalMatrix(t),s=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pd=0,ci=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=$s,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wi=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ms,fr=new N,gs=new N,_s=new N,xs=new dt,dr=new dt,Xu=new ye,va=new N,pr=new N,ya=new N,Dh=new dt,Kl=new dt,Nh=new dt,Os=class extends He{constructor(t=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wr(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Fs(n,3,0,!1)),ms.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ma(va.set(-.5,-.5,0),_s,a,gs,s,r),Ma(pr.set(.5,-.5,0),_s,a,gs,s,r),Ma(ya.set(.5,.5,0),_s,a,gs,s,r),Dh.set(0,0),Kl.set(1,0),Nh.set(1,1);let o=t.ray.intersectTriangle(va,pr,ya,!1,fr);if(o===null&&(Ma(pr.set(-.5,.5,0),_s,a,gs,s,r),Kl.set(0,1),o=t.ray.intersectTriangle(va,ya,pr,!1,fr),o===null))return;let l=t.ray.origin.distanceTo(fr);l<t.near||l>t.far||e.push({distance:l,point:fr.clone(),uv:Ds.getInterpolation(fr,va,pr,ya,Dh,Kl,Nh,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ma(i,t,e,n,s,r){xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(dr.x=r*xs.x-s*xs.y,dr.y=s*xs.x+r*xs.y):dr.copy(xs),i.copy(t),i.x+=dr.x,i.y+=dr.y,i.applyMatrix4(Xu)}var oi=new N,Ql=new N,Sa=new N,ba=new N,Tr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(Sa,f),d}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,p=e.z-a.z,_=n.x-a.x,M=n.y-a.y,w=n.z-a.z,b=Math.abs(l),C=Math.abs(c),E=Math.abs(h),g,S,I,R,F,B,O,k,W,Q,G,nt;if(b>=C&&b>=E?(I=l,B=u,W=m,nt=_,l>=0?(g=c,S=h,R=f,F=d,O=y,k=p,Q=M,G=w):(g=h,S=c,R=d,F=f,O=p,k=y,Q=w,G=M)):C>=E?(I=c,B=f,W=y,nt=M,c>=0?(g=h,S=l,R=d,F=u,O=p,k=m,Q=w,G=_):(g=l,S=h,R=u,F=d,O=m,k=p,Q=_,G=w)):(I=h,B=d,W=p,nt=w,h>=0?(g=l,S=c,R=u,F=f,O=m,k=y,Q=_,G=M):(g=c,S=l,R=f,F=u,O=y,k=m,Q=M,G=_)),I===0)return null;let Y=g/I,at=S/I,vt=1/I,Rt=R-Y*B,Jt=F-at*B,tt=O-Y*W,yt=k-at*W,Lt=Q-Y*nt,Ut=G-at*nt,St=Lt*yt-Ut*tt,Wt=Rt*Ut-Jt*Lt,pe=tt*Jt-yt*Rt;if(s){if(St<0||Wt<0||pe<0)return null}else if((St<0||Wt<0||pe<0)&&(St>0||Wt>0||pe>0))return null;let kt=St+Wt+pe;if(kt===0)return null;let ne=vt*(St*B+Wt*W+pe*nt);return(kt>0?ne<0:ne>0)?null:this.at(ne/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new ye,Hi=new Tr,Ea=new yi,Fh=new N,wa=new N,Ta=new N,Aa=new N,Oh=new N,Bh=new N,zh=new N,Ra=new dt,Ca=new dt,Ia=new dt,jl=new Re,Pa=new Re,kh=new N,La=new N,Ie=class extends He{constructor(t=new Be,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Pa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(jl.fromBufferAttribute(a[c],e),o?Pa.addScaledVector(jl,u):Pa.addScaledVector(jl.sub(n),u))}n.add(Pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(Ea.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ea,Fh)===null||Hi.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let p=f[m],_=a[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,C=w;b<C;b+=3){let E=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=Da(this,_,t,n,c,h,u,E,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=m,_=y;p<_;p+=3){let M=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=Da(this,a,t,n,c,h,u,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let p=f[m],_=a[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,C=w;b<C;b+=3){let E=b,g=b+1,S=b+2;s=Da(this,_,t,n,c,h,u,E,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,_=y;p<_;p+=3){let M=p,w=p+1,b=p+2;s=Da(this,a,t,n,c,h,u,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function md(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ri,o),l===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wa),i.getVertexAttribute("position",l,Ta),i.getVertexAttribute("position",c,Aa);let h=md(i,t,e,n,wa,Ta,Aa,kh);if(h){let u=new N;Ds.getBarycoord(kh,wa,Ta,Aa,u),s&&(i.getVertexAttribute("uv",o,Ra),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",c,Ia),h.uv=new dt().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Ia,u.z)),r&&(i.getVertexAttribute("uv1",o,Ra),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",c,Ia),h.uv1=new dt().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Ia,u.z)),a&&(i.getVertexAttribute("normal",o,Oh),i.getVertexAttribute("normal",l,Bh),i.getVertexAttribute("normal",c,zh),h.normal=new N().addScaledVector(Oh,u.x).addScaledVector(Bh,u.y).addScaledVector(zh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Ds.getNormal(wa,Ta,Aa,f.normal),h.face=f,h.barycoord=u}return h}var Ar=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new ye,Hh=new ye,Na=[],Gh=new qn,gd=new ye,mr=new Ie,gr=new yi,Ze=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Gh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),gr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Hh.multiplyMatrices(n,vs),mr.matrixWorld=Hh,mr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Do,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new yi,_d=new dt(.5,.5),Ua=new N,Mi=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],p=r[10],_=r[11],M=r[12],w=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,_-m,C-M).normalize(),s[1].setComponents(c+a,d+h,_+m,C+M).normalize(),s[2].setComponents(c+o,d+u,_+y,C+w).normalize(),s[3].setComponents(c-o,d-u,_-y,C-w).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,_-p,C-b).normalize();else if(s[4].setComponents(c-l,d-f,_-p,C-b).normalize(),e===An)s[5].setComponents(c+l,d+f,_+p,C+b).normalize();else if(e===Ts)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=_d.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vh=new ye,so=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rr=class extends on{constructor(t=[],e=ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends on{constructor(t,e,n=Un,s,r,a,o=Oe,l=Oe,c,h=Wn,u=1){if(h!==Wn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends hi{constructor(t,e=Un,n=ui,s,r,a=Oe,o=Oe,l,c=Wn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ir=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(y,p,_,M,w,b,C,E,g,S,I){let R=b/g,F=C/S,B=b/2,O=C/2,k=E/2,W=g+1,Q=S+1,G=0,nt=0,Y=new N;for(let at=0;at<Q;at++){let vt=at*F-O;for(let Rt=0;Rt<W;Rt++){let Jt=Rt*R-B;Y[y]=Jt*M,Y[p]=vt*w,Y[_]=k,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[p]=0,Y[_]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Rt/g),u.push(1-at/S),G+=1}}for(let at=0;at<S;at++)for(let vt=0;vt<g;vt++){let Rt=f+vt+W*at,Jt=f+vt+W*(at+1),tt=f+(vt+1)+W*(at+1),yt=f+(vt+1)+W*at;l.push(Rt,Jt,yt),l.push(Jt,tt,yt),nt+=6}o.addGroup(d,nt,I),d+=nt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Si=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xi=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,y=[],p=n/2,_=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function M(){let b=new N,C=new N,E=0,g=(e-t)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,F=R*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,k=O*l+o,W=Math.sin(k),Q=Math.cos(k);C.x=F*W,C.y=-R*n+p,C.z=F*Q,u.push(C.x,C.y,C.z),b.set(W,g,Q).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-R),I.push(m++)}y.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=y[I][S],F=y[I+1][S],B=y[I+1][S+1],O=y[I][S+1];(t>0||I!==0)&&(h.push(R,F,O),E+=3),(e>0||I!==r-1)&&(h.push(F,B,O),E+=3)}c.addGroup(_,E,0),_+=E}function w(b){let C=m,E=new dt,g=new N,S=0,I=b===!0?t:e,R=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let F=m;for(let B=0;B<=s;B++){let k=B/s*l+o,W=Math.cos(k),Q=Math.sin(k);g.x=I*Q,g.y=p*R,g.z=I*W,u.push(g.x,g.y,g.z),f.push(0,R,0),E.x=W*.5+.5,E.y=Q*.5*R+.5,d.push(E.x,E.y),m++}for(let B=0;B<s;B++){let O=C+B,k=F+B;b===!0?h.push(k,k+1,O):h.push(k+1,k,O),S+=3}c.addGroup(_,S,b===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ks=class i extends Xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ro=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new N,b=new N,C=new N;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],b),d(e[E+2],C),l(w,b,C,M)}function l(M,w,b,C){let E=C+1,g=[];for(let S=0;S<=E;S++){g[S]=[];let I=M.clone().lerp(b,S/E),R=w.clone().lerp(b,S/E),F=E-S;for(let B=0;B<=F;B++)B===0&&S===E?g[S][B]=I:g[S][B]=I.clone().lerp(R,B/F)}for(let S=0;S<E;S++)for(let I=0;I<2*(E-S)-1;I++){let R=Math.floor(I/2);I%2===0?(f(g[S][R+1]),f(g[S+1][R]),f(g[S][R])):(f(g[S][R+1]),f(g[S+1][R+1]),f(g[S+1][R]))}}function c(M){let w=new N;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(M),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let M=new N;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let b=p(M)/2/Math.PI+.5,C=_(M)/Math.PI+.5;a.push(b,1-C)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let w=a[M+0],b=a[M+2],C=a[M+4],E=Math.max(w,b,C),g=Math.min(w,b,C);E>.9&&g<.1&&(w<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,w){let b=M*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let M=new N,w=new N,b=new N,C=new N,E=new dt,g=new dt,S=new dt;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),E.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),C.copy(M).add(w).add(b).divideScalar(3);let F=p(C);y(E,R+0,M,F),y(g,R+2,w,F),y(S,R+4,b,F)}}function y(M,w,b,C){C<0&&M.x===1&&(a[w]=M.x-1),b.x===0&&b.z===0&&(a[w]=C/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ye;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends Hs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wh=new N,Xh=new N,tc=new Hc,ec=new Hc,nc=new Hc,Pr=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xh.subVectors(s[0],s[1]).add(s[0]),c=Xh);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),tc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,y,p),ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,y,p),nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(tc.calc(l),ec.calc(l),nc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function xd(i,t){let e=1-i;return e*e*t}function vd(i,t){return 2*(1-i)*i*t}function yd(i,t){return i*i*t}function xr(i,t,e,n){return xd(i,t)+vd(i,e)+yd(i,n)}function Md(i,t){let e=1-i;return e*e*e*t}function Sd(i,t){let e=1-i;return 3*e*e*i*t}function bd(i,t){return 3*(1-i)*i*i*t}function Ed(i,t){return i*i*i*t}function vr(i,t,e,n,s){return Md(i,t)+Sd(i,e)+bd(i,n)+Ed(i,s)}var Lr=class extends Sn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends Sn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y),vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dr=class extends Sn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Sn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Sn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Sn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qh(o,l.x,c.x,h.x,u.x),qh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:Pr,CubicBezierCurve:Lr,CubicBezierCurve3:oo,EllipseCurve:Hs,LineCurve:Dr,LineCurve3:lo,QuadraticBezierCurve:Nr,QuadraticBezierCurve3:co,SplineCurve:Ur}),ho=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fr=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Dr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Nr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Lr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Hs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends Fr{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fr().fromJSON(s))}return this}};function wd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Id(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Or(r,a,e,o,l,c,0),a}function qu(i,t,e,n,s){let r;if(s===Hd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Yh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Yh(a/n|0,i[a],i[a+1],r);return r&&Gs(r,r.next)&&(zr(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Fe(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ud(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ad(i,n,s,r):Td(i)){t.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rd(qi(i),t),Or(i,t,e,n,s,r,2)):a===2&&Cd(i,t,e,n,s,r):Or(qi(i),t,e,n,s,r,1);break}}}function Td(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&_r(s,o,r,l,a,c,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ad(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Fe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),y=Math.max(o,l,c),p=Math.max(h,u,f),_=cc(d,m,t,e,n),M=cc(y,p,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=_&&b&&b.z<=M;){if(w.x>=d&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&_r(o,h,l,u,c,f,w.x,w.y)&&Fe(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=d&&b.x<=y&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&_r(o,h,l,u,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=_;){if(w.x>=d&&w.x<=y&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&_r(o,h,l,u,c,f,w.x,w.y)&&Fe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=y&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&_r(o,h,l,u,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Rd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&Zu(n,e,e.next,s)&&Br(n,s)&&Br(s,n)&&(t.push(n.i,e.i,s.i),zr(e),zr(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function Cd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bd(a,o)){let l=$u(a,o);a=qi(a,a.next),l=qi(l,l.next),Or(a,t,e,n,s,r,0),Or(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Id(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=qu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Od(c))}s.sort(Pd);for(let r=0;r<s.length;r++)e=Ld(s[r],e);return e}function Pd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ld(i,t){let e=Dd(i,t);if(!e)return t;let n=$u(e,i);return qi(n,n.next),qi(e,e.next)}function Dd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Br(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Nd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Nd(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Ud(i,t,e,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fd(s)}function Fd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Od(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function _r(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Yu(i,t,e,n,s,r,a,o)}function Bd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zd(i,t)&&(Br(i,t)&&Br(t,i)&&kd(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Gs(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function Zu(i,t,e,n){let s=Oa(Fe(i,t,e)),r=Oa(Fe(i,t,n)),a=Oa(Fe(e,n,i)),o=Oa(Fe(e,n,t));return!!(s!==r&&a!==o||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||a===0&&Fa(e,i,n)||o===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function kd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $u(i,t){let e=hc(i.i,i.x,i.y),n=hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yh(i,t,e,n){let s=hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uc=class{static triangulate(t,e,n=2){return wd(t,e,n)}},Vn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zh(t),$h(n,t);let a=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$h(n,e[l]);let o=uc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kr=class i extends Be{constructor(t=new bi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Gd,w,b=!1,C,E,g,S;if(_){w=_.getSpacedPoints(h),b=!0,f=!1;let st=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(h,st),E=new N,g=new N,S=new N}f||(p=0,d=0,m=0,y=0);let I=o.extractPoints(c),R=I.shape,F=I.holes;!Vn.isClockWise(R)&&(R=R.reverse());for(let st=0,mt=F.length;st<mt;st++){let xt=F[st];Vn.isClockWise(xt)&&(F[st]=xt.reverse())}function O(st){let xt=10000000000000001e-36,Ft=st[0];for(let z=1;z<=st.length;z++){let ot=z%st.length,et=st[ot],_t=et.x-Ft.x,ut=et.y-Ft.y,Mt=_t*_t+ut*ut,L=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(Ft.x),Math.abs(Ft.y)),ie=xt*L*L;if(Mt<=ie){st.splice(ot,1),z--;continue}Ft=et}}O(R),F.forEach(O);let k=F.length,W=R;for(let st=0;st<k;st++){let mt=F[st];R=R.concat(mt)}function Q(st,mt,xt){return mt||jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,xt)}let G=R.length;function nt(st,mt,xt){let Ft,z,ot,et=st.x-mt.x,_t=st.y-mt.y,ut=xt.x-st.x,Mt=xt.y-st.y,L=et*et+_t*_t,ie=et*Mt-_t*ut;if(Math.abs(ie)>Number.EPSILON){let qt=Math.sqrt(L),Qt=Math.sqrt(ut*ut+Mt*Mt),pt=mt.x-_t/qt,fe=mt.y+et/qt,zt=xt.x-Mt/Qt,Yt=xt.y+ut/Qt,T=((zt-pt)*Mt-(Yt-fe)*ut)/(et*Mt-_t*ut);Ft=pt+et*T-st.x,z=fe+_t*T-st.y;let x=Ft*Ft+z*z;if(x<=2)return new dt(Ft,z);ot=Math.sqrt(x/2)}else{let qt=!1;et>Number.EPSILON?ut>Number.EPSILON&&(qt=!0):et<-Number.EPSILON?ut<-Number.EPSILON&&(qt=!0):Math.sign(_t)===Math.sign(Mt)&&(qt=!0),qt?(Ft=-_t,z=et,ot=Math.sqrt(L)):(Ft=et,z=_t,ot=Math.sqrt(L/2))}return new dt(Ft/ot,z/ot)}let Y=[];for(let st=0,mt=W.length,xt=mt-1,Ft=st+1;st<mt;st++,xt++,Ft++)xt===mt&&(xt=0),Ft===mt&&(Ft=0),Y[st]=nt(W[st],W[xt],W[Ft]);let at=[],vt,Rt=Y.concat();for(let st=0,mt=k;st<mt;st++){let xt=F[st];vt=[];for(let Ft=0,z=xt.length,ot=z-1,et=Ft+1;Ft<z;Ft++,ot++,et++)ot===z&&(ot=0),et===z&&(et=0),vt[Ft]=nt(xt[Ft],xt[ot],xt[et]);at.push(vt),Rt=Rt.concat(vt)}let Jt;if(p===0)Jt=Vn.triangulateShape(W,F);else{let st=[],mt=[];for(let xt=0;xt<p;xt++){let Ft=xt/p,z=d*Math.cos(Ft*Math.PI/2),ot=m*Math.sin(Ft*Math.PI/2)+y;for(let et=0,_t=W.length;et<_t;et++){let ut=Q(W[et],Y[et],ot);Wt(ut.x,ut.y,-z),Ft===0&&st.push(ut)}for(let et=0,_t=k;et<_t;et++){let ut=F[et];vt=at[et];let Mt=[];for(let L=0,ie=ut.length;L<ie;L++){let qt=Q(ut[L],vt[L],ot);Wt(qt.x,qt.y,-z),Ft===0&&Mt.push(qt)}Ft===0&&mt.push(Mt)}}Jt=Vn.triangulateShape(st,mt)}let tt=Jt.length,yt=m+y;for(let st=0;st<G;st++){let mt=f?Q(R[st],Rt[st],yt):R[st];b?(g.copy(C.normals[0]).multiplyScalar(mt.x),E.copy(C.binormals[0]).multiplyScalar(mt.y),S.copy(w[0]).add(g).add(E),Wt(S.x,S.y,S.z)):Wt(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<G;mt++){let xt=f?Q(R[mt],Rt[mt],yt):R[mt];b?(g.copy(C.normals[st]).multiplyScalar(xt.x),E.copy(C.binormals[st]).multiplyScalar(xt.y),S.copy(w[st]).add(g).add(E),Wt(S.x,S.y,S.z)):Wt(xt.x,xt.y,u/h*st)}for(let st=p-1;st>=0;st--){let mt=st/p,xt=d*Math.cos(mt*Math.PI/2),Ft=m*Math.sin(mt*Math.PI/2)+y;for(let z=0,ot=W.length;z<ot;z++){let et=Q(W[z],Y[z],Ft);Wt(et.x,et.y,u+xt)}for(let z=0,ot=F.length;z<ot;z++){let et=F[z];vt=at[z];for(let _t=0,ut=et.length;_t<ut;_t++){let Mt=Q(et[_t],vt[_t],Ft);b?Wt(Mt.x,Mt.y+w[h-1].y,w[h-1].x+xt):Wt(Mt.x,Mt.y,u+xt)}}}Lt(),Ut();function Lt(){let st=s.length/3;if(f){let mt=0,xt=G*mt;for(let Ft=0;Ft<tt;Ft++){let z=Jt[Ft];pe(z[2]+xt,z[1]+xt,z[0]+xt)}mt=h+p*2,xt=G*mt;for(let Ft=0;Ft<tt;Ft++){let z=Jt[Ft];pe(z[0]+xt,z[1]+xt,z[2]+xt)}}else{for(let mt=0;mt<tt;mt++){let xt=Jt[mt];pe(xt[2],xt[1],xt[0])}for(let mt=0;mt<tt;mt++){let xt=Jt[mt];pe(xt[0]+G*h,xt[1]+G*h,xt[2]+G*h)}}n.addGroup(st,s.length/3-st,0)}function Ut(){let st=s.length/3,mt=0;St(W,mt),mt+=W.length;for(let xt=0,Ft=F.length;xt<Ft;xt++){let z=F[xt];St(z,mt),mt+=z.length}n.addGroup(st,s.length/3-st,1)}function St(st,mt){let xt=st.length;for(;--xt>=0;){let Ft=xt,z=xt-1;z<0&&(z=st.length-1);for(let ot=0,et=h+p*2;ot<et;ot++){let _t=G*ot,ut=G*(ot+1),Mt=mt+Ft+_t,L=mt+z+_t,ie=mt+z+ut,qt=mt+Ft+ut;kt(Mt,L,ie,qt)}}}function Wt(st,mt,xt){l.push(st),l.push(mt),l.push(xt)}function pe(st,mt,xt){ne(st),ne(mt),ne(xt);let Ft=s.length/3,z=M.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);oe(z[0]),oe(z[1]),oe(z[2])}function kt(st,mt,xt,Ft){ne(st),ne(mt),ne(Ft),ne(mt),ne(xt),ne(Ft);let z=s.length/3,ot=M.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);oe(ot[0]),oe(ot[1]),oe(ot[3]),oe(ot[1]),oe(ot[2]),oe(ot[3])}function ne(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function oe(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lc[s.type]().fromJSON(s)),new i(n,t.options)}},Gd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],p=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-u),new dt(f,1-m),new dt(y,1-_)]:[new dt(o,1-l),new dt(h,1-u),new dt(d,1-m),new dt(p,1-_)]}};function Vd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vs=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var bn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],y=[],p=[];for(let _=0;_<h;_++){let M=_*f-a;for(let w=0;w<c;w++){let b=w*u-r;m.push(b,-M,0),y.push(0,0,1),p.push(w/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let w=M+c*_,b=M+c*(_+1),C=M+1+c*(_+1),E=M+1+c*_;d.push(w,b,E),d.push(b,C,E)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hr=class i extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new N,m=new dt;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let _=r+p/n*a;d.x=u*Math.cos(_),d.y=u*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let y=0;y<s;y++){let p=y*(n+1);for(let _=0;_<n;_++){let M=_+p,w=M,b=M+n+1,C=M+n+2,E=M+1;o.push(w,b,E),o.push(b,C,E)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Gr=class i extends Be{constructor(t=new bi([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,_=m.length;p<_;p++){let M=m[p];Vn.isClockWise(M)===!0&&(m[p]=M.reverse())}let y=Vn.triangulateShape(d,m);for(let p=0,_=m.length;p<_;p++){let M=m[p];d=d.concat(M)}for(let p=0,_=d.length;p<_;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,_=y.length;p<_;p++){let M=y[p],w=M[0]+u,b=M[1]+u,C=M[2]+u;n.push(w,b,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Wd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ei=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],y=[],p=[];for(let _=0;_<=n;_++){let M=[],w=_/n,b=a+w*o,C=t*Math.cos(b),E=Math.sqrt(t*t-C*C),g=0;_===0&&a===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let I=S/e,R=s+I*r;u.x=-E*Math.cos(R),u.y=C,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(I+g,1-w),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let w=h[_][M+1],b=h[_][M],C=h[_+1][M],E=h[_+1][M+1];(_!==0||a>0)&&d.push(w,b,E),(_!==n-1||l<Math.PI)&&d.push(b,C,E)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(y,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yi=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new N,d=new N,m=new N;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let _=0;_<=s;_++){let M=_/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let _=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,w=(s+1)*(y-1)+p,b=(s+1)*y+p;l.push(_,M,b),l.push(M,w,b)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jh(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Ju={clone:ji,merge:cn},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mn=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=t,o=2*e-n;break;case oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=t,l=2*n-e;break;case oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,p=y*m,_=-f*p+2*f*y-f*m,M=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*y+.5*m,b=d*p-d*y;for(let C=0;C!==o;++C)r[C]=_*a[h+C]+M*a[c+C]+w*a[l+C]+b*a[u+C];return r}},go=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},_o=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[c+m],p=a[l+m],_=d*f+m*2,M=u[_],w=u[_+1],b=t*f+m*2,C=h[b],E=h[b+1],g=$d(n,e,M,C,s);r[m]=Ku(g,y,w,E,p)}return r}};function Ku(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $d(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(Qh(this.settings.inTangents,t),Qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ja;var Ti=class extends En{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=yr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var yo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends En{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=yr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var Wa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(jh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!jh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new bo,Ws=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=new WeakMap,Eo=class extends Ws{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Wa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ms.get(a);u===void 0&&(u=[],Ms.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=As("img");function l(){h(),e&&e(this);let u=Ms.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Wa.remove(`image:${t}`);let f=Ms.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Wr=class extends Ws{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new Eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Xr=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xs=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ic=new ye,tu=new N,eu=new N,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new N,ka=new an,kn=new N,qr=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,ka,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,ka,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vi=new N,nu=new dt,iu=new dt,nn=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fc=class extends wo{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,bs=1,Ys=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new nn(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new nn(Ss,bs,t,e);o.layers=this.layers,this.add(o);let l=new nn(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new nn(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},To=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",Jd=new RegExp("["+Vc+"]","g"),Wc="[^"+Vc+"]",Kd="[^"+Vc.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Wc),jd=/(WCOD+)?/.source.replace("WCOD",Kd),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),n0=new RegExp("^"+Qd+jd+t0+e0+"$"),i0=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],dc=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(e.objectIndex)||Ha.includes(s)||Ha.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=dc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var su=new ye,Zr=class{constructor(t,e,n=0,s=1/0){this.ray=new Tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pc(t[s],this,n,e);return n.sort(ru),n}};function ru(i,t){return i.distance-t.distance}function pc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)pc(r[a],t,e,!0)}}var Jc=class Jc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Jc.prototype.isMatrix2=!0;var mc=Jc;function Xc(i,t,e,n){let s=s0(n);switch(e){case Nc:return i*t;case Do:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case Uc:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Go:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case ea:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(i){switch(i){case gn:case Ic:return{byteLength:1,components:1};case Ks:case Pc:case Fn:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Un:case Io:case pn:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let y=f[d],p=f[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,y=f.length;m<y;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rp=`#ifdef USE_ANISOTROPY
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`uniform sampler2D dfgLUT;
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform float backgroundBlurriness;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,km=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:E0,beginnormal_vertex:w0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rp,envmap_vertex:$0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,lightprobes_pars_fragment:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:yp,map_pars_fragment:Mp,map_particle_fragment:Sp,map_particle_pars_fragment:bp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Np,normal_vertex:Up,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:kp,opaque_fragment:Hp,packing:Gp,premultiplied_alpha_fragment:Vp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Jp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Qp,skinbase_vertex:jp,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:fm,background_vert:dm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:_m,cube_frag:xm,depth_vert:vm,depth_frag:ym,distance_vert:Mm,distance_frag:Sm,equirect_vert:bm,equirect_frag:Em,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Im,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:zm,meshtoon_frag:km,points_vert:Hm,points_frag:Gm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},ra=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:$i});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=fn),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Ie(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(i,t,e){return new ra(i,{minFilter:Ki,generateMipmaps:t,type:Fn,colorSpace:Mr,depthBuffer:e})}function js(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:ln,blending:$i,depthTest:!1,depthWrite:!1})}function ju(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tf(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ym=256,ef=256,Zm=512,jc=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),Ym),o=Math.min(2*a,ef),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vl(a,!1,!1),n.texture.minFilter=fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$m());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),ef),Zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $m(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:cn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:cn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ce(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:cn([Dt.points,Dt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:cn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:cn([Dt.common,Dt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:cn([Dt.sprite,Dt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:cn([Dt.common,Dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:cn([Dt.lights,Dt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var gl={r:0,b:0,g:0},Jm=new ye,Sf=new le;Sf.set(-1,0,0,0,1,0,0,0,1);function Km(i,t,e,n,s,r){let a=new ce(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function y(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ui||g===Ci||g===$r||g===Jr)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(C):E=t.get(E)}return E}function p(C){let E=C.background,g=d.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(C,g));let S=C.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==S){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new jc(i)),g.renderTarget=m.fromTexture(E,S,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function _(C){let E=!1,g=y(C);g===null?w(a,o):g&&g.isColor&&(w(g,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,E){let g=y(E);g&&g.isCubeTexture?(c===void 0&&(c=new Ie(new Rn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:ji(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sf),c.material.toneMapped=ve.getTransfer(g.colorSpace)!==Ee,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ie(new bn(2,2),new Nn({name:"BackgroundMaterial",uniforms:ji(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ve.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,E){C.getRGB(gl,Gc(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:_,addToRenderList:M,dispose:b}}function Qm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(F,B,O,k,W){let Q=!1,G=u(F,k,O,B);r!==G&&(r=G,c(r.object)),Q=d(F,k,O,W),Q&&m(F,k,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(F,B,O,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,B,O,k){let W=k.wireframe===!0,Q=n[B.id];Q===void 0&&(Q={},n[B.id]=Q);let G=F.isInstancedMesh===!0?F.id:0,nt=Q[G];nt===void 0&&(nt={},Q[G]=nt);let Y=nt[O.id];Y===void 0&&(Y={},nt[O.id]=Y);let at=Y[W];return at===void 0&&(at=f(l()),Y[W]=at),at}function f(F){let B=[],O=[],k=[];for(let W=0;W<e;W++)B[W]=0,O[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:k,object:F,attributes:{},index:null}}function d(F,B,O,k){let W=r.attributes,Q=B.attributes,G=0,nt=O.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let vt=W[Y],Rt=Q[Y];if(Rt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Rt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Rt=F.instanceColor)),vt===void 0||vt.attribute!==Rt||Rt&&vt.data!==Rt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function m(F,B,O,k){let W={},Q=B.attributes,G=0,nt=O.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let vt=Q[Y];vt===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor));let Rt={};Rt.attribute=vt,vt&&vt.data&&(Rt.data=vt.data),W[Y]=Rt,G++}r.attributes=W,r.attributesNum=G,r.index=k}function y(){let F=r.newAttributes;for(let B=0,O=F.length;B<O;B++)F[B]=0}function p(F){_(F,0)}function _(F,B){let O=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;O[F]=1,k[F]===0&&(i.enableVertexAttribArray(F),k[F]=1),W[F]!==B&&(i.vertexAttribDivisor(F,B),W[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let O=0,k=B.length;O<k;O++)B[O]!==F[O]&&(i.disableVertexAttribArray(O),B[O]=0)}function w(F,B,O,k,W,Q,G){G===!0?i.vertexAttribIPointer(F,B,O,W,Q):i.vertexAttribPointer(F,B,O,k,W,Q)}function b(F,B,O,k){y();let W=k.attributes,Q=O.getAttributes(),G=B.defaultAttributeValues;for(let nt in Q){let Y=Q[nt];if(Y.location>=0){let at=W[nt];if(at===void 0&&(nt==="instanceMatrix"&&F.instanceMatrix&&(at=F.instanceMatrix),nt==="instanceColor"&&F.instanceColor&&(at=F.instanceColor)),at!==void 0){let vt=at.normalized,Rt=at.itemSize,Jt=t.get(at);if(Jt===void 0)continue;let tt=Jt.buffer,yt=Jt.type,Lt=Jt.bytesPerElement,Ut=yt===i.INT||yt===i.UNSIGNED_INT||at.gpuType===Io;if(at.isInterleavedBufferAttribute){let St=at.data,Wt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,pe=at.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let kt=0;kt<Y.locationSize;kt++)_(Y.location+kt,St.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let kt=0;kt<Y.locationSize;kt++)p(Y.location+kt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let kt=0;kt<Y.locationSize;kt++)w(Y.location+kt,Rt/Y.locationSize,yt,vt,Wt*Lt,(pe+Rt/Y.locationSize*kt)*Lt,Ut)}else{if(at.isInstancedBufferAttribute){for(let St=0;St<Y.locationSize;St++)_(Y.location+St,at.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let St=0;St<Y.locationSize;St++)p(Y.location+St);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let St=0;St<Y.locationSize;St++)w(Y.location+St,Rt/Y.locationSize,yt,vt,Rt*Lt,Rt/Y.locationSize*St*Lt,Ut)}}else if(G!==void 0){let vt=G[nt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Y.location,vt);break;case 3:i.vertexAttrib3fv(Y.location,vt);break;case 4:i.vertexAttrib4fv(Y.location,vt);break;default:i.vertexAttrib1fv(Y.location,vt)}}}}M()}function C(){I();for(let F in n){let B=n[F];for(let O in B){let k=B[O];for(let W in k){let Q=k[W];for(let G in Q)h(Q[G].object),delete Q[G];delete k[W]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let O in B){let k=B[O];for(let W in k){let Q=k[W];for(let G in Q)h(Q[G].object),delete Q[G];delete k[W]}}delete n[F.id]}function g(F){for(let B in n){let O=n[B];for(let k in O){let W=O[k];if(W[F.id]===void 0)continue;let Q=W[F.id];for(let G in Q)h(Q[G].object),delete Q[G];delete W[F.id]}}}function S(F){for(let B in n){let O=n[B],k=F.isInstancedMesh===!0?F.id:0,W=O[k];if(W!==void 0){for(let Q in W){let G=W[Q];for(let nt in G)h(G[nt].object),delete G[nt];delete W[Q]}delete O[k],Object.keys(O).length===0&&delete n[B]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function jm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==On&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==gn&&g!==pn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,maxSamples:C,samples:E}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,w=M*4,b=_.clippingState||null;l.value=b,b=h(m,f,w,d);for(let C=0;C!==w;++C)b[C]=e[C];_.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let _=d+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<_)&&(p=new Float32Array(_));for(let w=0,b=d;w!==y;++w,b+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var nf=256,n1=3,i1=20,bf=256,Ef=16,s1=3,r1=new N,a1=new ce,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(a1));let p=new Ys(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,pl(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ci?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vl(t,!1,!1),n=Math.log2(t)-n1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=l1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o1(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function l1(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function c1(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`)}function h1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===$r||d===Jr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new ra(m.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===$r||d===Jr,y=d===ui||d===Ci;if(m||y){let p=e.get(f),_=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new yl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new yl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===$r?f.mapping=ui:d===Jr&&(f.mapping=Ci),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function u1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function f1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let M=y!==null?y.count:p.count-1,w=p.count>=65535?Us:Ns,b=new w(Math.ceil(M/3)*6,1),C=b.array;if(y!==null){let g=y.array;_=y.version;for(let S=0,I=0;S<M;S+=3){let R=g[S+0],F=g[S+1],B=g[S+2];C[I++]=R,C[I++]=F,C[I++]=F,C[I++]=B,C[I++]=B,C[I++]=R}}else{_=p.version;for(let g=0,S=0;g<M;g+=3){let I=g+0,R=g+1,F=g+2;C[S++]=I,C[S++]=R,C[S++]=R,C[S++]=F,C[S++]=F,C[S++]=I}}b.version=_;let E=r.get(m);E&&t.remove(E),r.set(m,b)}function f(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function d1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m1(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*C*4*u),g=new Er(E,b,C,u);g.type=pn,g.needsUpdate=!0;let S=w*4;for(let R=0;R<u;R++){let F=p[R],B=_[R],O=M[R],k=b*C*4*R;for(let W=0;W<F.count;W++){let Q=W*S;d===!0&&(s.fromBufferAttribute(F,W),E[k+Q+0]=s.x,E[k+Q+1]=s.y,E[k+Q+2]=s.z,E[k+Q+3]=0),m===!0&&(s.fromBufferAttribute(B,W),E[k+Q+4]=s.x,E[k+Q+5]=s.y,E[k+Q+6]=s.z,E[k+Q+7]=0),y===!0&&(s.fromBufferAttribute(O,W),E[k+Q+8]=s.x,E[k+Q+9]=s.y,E[k+Q+10]=s.z,E[k+Q+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new dt(b,C)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function g1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _1={[Mc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function x1(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let u=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(h,u),d=new Yr(-1,1,1,-1,0,1),m=null,y=null,p=!1,_,M=null,w=[],b=!1,C=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(E,g)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;let g=a.width,S=a.height;w.length>0&&o===null&&(o=new yn(g,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(g,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new hi(g,S),r===!0&&(c.format=Zn,c.type=Qi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(g,S),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===Yn&&w.length===0)return!1;if(M=g,g!==null){let S=g.width,I=g.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return b===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Yn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=_,p=!0;let g=performance.now(),S=(g-C)/1e3;C=g;let I=a,R=o;for(let F=0;F<w.length;F++){let B=w[F];B.enabled!==!1&&(B.render(E,R,I,S),B.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==E.outputColorSpace||y!==E.toneMapping){m=E.outputColorSpace,y=E.toneMapping,u.defines={},ve.getTransfer(m)===Ee&&(u.defines.SRGB_TRANSFER="");let F=_1[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(M),E.render(f,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var wf=new on,Tf=new hi(1,1),Af=new Cr(1),Rf=new Er,Cf=new io,If=new Rr,sf=[],rf=[],af=new Float32Array(16),of=new Float32Array(9),lf=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),We(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),We(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),We(e,n)}}function T1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Tf):r=wf,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cf,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Af):r=If,e.setTextureCube(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rf,s)}function B1(i){switch(i){case 5126:return v1;case 35664:return y1;case 35665:return M1;case 35666:return S1;case 35674:return b1;case 35675:return E1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return I1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(i,t){i.uniform1fv(this.addr,t)}function k1(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function G1(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function Y1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function Q1(i,t){i.uniform3uiv(this.addr,t)}function j1(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(Tf):a=wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cf,r[a])}function ng(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl(Af):a=If;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rf,r[a])}function sg(i){switch(i){case 5126:return z1;case 35664:return k1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function cf(i,t){i.seq.push(t),i.map[t.id]=t}function rg(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cf(e,c===void 0?new th(o,i,t):new eh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nh(o),cf(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ag=37297,og=0;function lg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uf=new le;function cg(i){ve._getMatrix(uf,ve.workingColorSpace,i);let t=`mat3( ${uf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lg(i.getShaderSource(t),o)}else return r}function hg(i,t){let e=cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ug={[Mc]:"Linear",[Sc]:"Reinhard",[bc]:"Cineon",[Ec]:"ACESFilmic",[Tc]:"AgX",[Ac]:"Neutral",[wc]:"Custom"};function fg(i,t){let e=ug[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new N;function dg(){ve.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sa(i){return i!==""}function df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(_g,xg)}function xg(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(i){return i.replace(vg,yg)}function yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mg={[Zi]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Sg(i){return Mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bg={[Ci]:"ENVMAP_MODE_REFRACTION"};function Eg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function Tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ag(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Eg(e),u=Tg(e),f=pg(e),d=mg(r),m=s.createProgram(),y,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sa).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(y=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?de.tonemapping_pars_fragment:"",e.toneMapping!==Yn?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),a=ih(a),a=df(a,e),a=pf(a,e),o=ih(o),o=df(o,e),o=pf(o,e),a=mf(a),o=mf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+y+a,w=_+p+o,b=hf(s,s.VERTEX_SHADER,M),C=hf(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(C)||"",k=F.trim(),W=B.trim(),Q=O.trim(),G=!0,nt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,C);else{let Y=ff(s,b,"vertex"),at=ff(s,C,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Y+`
`+at)}else k!==""?se("WebGLProgram: Program Info Log:",k):(W===""||Q==="")&&(nt=!1);nt&&(R.diagnostics={runnable:G,programLog:k,vertexShader:{log:W,prefix:y},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(C),g=new Qs(s,m),S=gg(s,m)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,ag)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=C,this}var Rg=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(i){return i===Ii||i===ea||i===na}function Ig(i,t,e,n,s,r){let a=new Is,o=new sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,I,R,F,B){let O=R.fog,k=F.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||W,Q),nt=f[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&se("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,vt=at!==void 0?at.length:0,Rt=0;k.morphAttributes.position!==void 0&&(Rt=1),k.morphAttributes.normal!==void 0&&(Rt=2),k.morphAttributes.color!==void 0&&(Rt=3);let Jt,tt,yt,Lt;if(nt){let A=Jn[nt];Jt=A.vertexShader,tt=A.fragmentShader}else{Jt=g.vertexShader,tt=g.fragmentShader;let A=o.getVertexShaderStage(g),D=o.getFragmentShaderStage(g);o.update(g,A,D),yt=A.id,Lt=D.id}let Ut=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Wt=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,kt=!!g.map,ne=!!g.matcap,oe=!!G,st=oe&&G.isPMREMTexture===!0,mt=!!g.aoMap,xt=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,z=!!g.normalMap,ot=!!g.displacementMap,et=!!g.emissiveMap,_t=!!g.metalnessMap,ut=!!g.roughnessMap,Mt=g.anisotropy>0,L=g.clearcoat>0,ie=g.diffuseRoughness>0,qt=g.dispersion>0,Qt=g.retroreflectivity>0,pt=g.iridescence>0,fe=g.sheen>0,zt=g.transmission>0,Yt=Mt&&!!g.anisotropyMap,T=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,H=L&&!!g.clearcoatRoughnessMap,lt=ie&&!!g.diffuseRoughnessMap,rt=pt&&!!g.iridescenceMap,bt=pt&&!!g.iridescenceThicknessMap,At=fe&&!!g.sheenColorMap,J=fe&&!!g.sheenRoughnessMap,it=!!g.specularMap,Et=!!g.specularColorMap,Bt=!!g.specularIntensityMap,P=zt&&!!g.transmissionMap,j=zt&&!!g.thicknessMap,ct=!!g.gradientMap,gt=!!g.alphaMap,wt=g.alphaTest>0,Ct=!!g.alphaHash,Kt=!!g.extensions,ht=Yn;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ht=i.toneMapping);let he=st?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Vt={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:Jt,fragmentShader:tt,defines:g.defines,customVertexShaderID:yt,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&F.instanceColor!==null,instancingMorph:Wt&&F.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:ne,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:st,envMapMaxLod:st?he.length-1:null,envMapSize:st?he[0].width:null,aoMap:mt,lightMap:xt,bumpMap:Ft,normalMap:z,displacementMap:ot,emissiveMap:et,normalMapObjectSpace:z&&g.normalMapType===Pu,normalMapTangentSpace:z&&g.normalMapType===dl,packedNormalMap:z&&g.normalMapType===dl&&Cg(g.normalMap.format),metalnessMap:_t,roughnessMap:ut,anisotropy:Mt,anisotropyMap:Yt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:ie,diffuseRoughnessMap:lt,dispersion:qt,retroreflection:Qt,iridescence:pt,iridescenceMap:rt,iridescenceThicknessMap:bt,sheen:fe,sheenColorMap:At,sheenRoughnessMap:J,specularMap:it,specularColorMap:Et,specularIntensityMap:Bt,transmission:zt,transmissionMap:P,thicknessMap:j,gradientMap:ct,opaque:g.transparent===!1&&g.blending===$s&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Ct,combine:g.combine,mapUv:kt&&d(g.map.channel),aoMapUv:mt&&d(g.aoMap.channel),lightMapUv:xt&&d(g.lightMap.channel),bumpMapUv:Ft&&d(g.bumpMap.channel),normalMapUv:z&&d(g.normalMap.channel),displacementMapUv:ot&&d(g.displacementMap.channel),emissiveMapUv:et&&d(g.emissiveMap.channel),metalnessMapUv:_t&&d(g.metalnessMap.channel),roughnessMapUv:ut&&d(g.roughnessMap.channel),anisotropyMapUv:Yt&&d(g.anisotropyMap.channel),clearcoatMapUv:T&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:it&&d(g.specularMap.channel),specularColorMapUv:Et&&d(g.specularColorMap.channel),specularIntensityMapUv:Bt&&d(g.specularIntensityMap.channel),transmissionMapUv:P&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:gt&&d(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(z||Mt),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(kt||gt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&z===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(A=>A.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&ve.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:et&&g.emissiveMap.isVideoTexture===!0&&ve.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===dn,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(S,g),_(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function _(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=f[g.type],I;if(S){let R=Jn[S];I=Ju.clone(R.uniforms)}else I=g.uniforms;return I}function w(g,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Ag(i,S,g,s),c.push(I),h.set(S,I)),I}function b(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:E}}function Pg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,p,_){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:_},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=p,M.group=_),t++,M}function l(f,d,m,y,p,_,M){M.reversedDepth===!0&&(p=-p);let w=o(f,d,m,y,p,_);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,d,m,y,p,_){let M=o(f,d,m,y,p,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||Lg),n.length>1&&n.sort(d||_f),s.length>1&&s.sort(d||_f)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xf,i.set(n,[a])):s>=r.length?(a=new xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ce};break;case"SpotLight":e={position:new N,direction:new N,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fg=0;function Og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){let t=new Ng,e=Ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ye,a=new ye;function o(c){let h=0,u=0,f=0,d=0,m=0,y=0,p=0,_=0,M=0,w=0,b=0,C=0,E=0,g=0,S=0,I=0;c.sort(Og);for(let F=0,B=c.length;F<B;F++){let O=c[F],k=O.color,W=O.intensity,Q=O.distance,G=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ii?G=O.shadow.map.texture:G=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=k.r*W,u+=k.g*W,f+=k.b*W;else if(O.isSunLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,at=e.get(O);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=G;let vt=Y.getViewportCount();for(let Rt=0;Rt<vt;Rt++)n.sunShadowMatrix[y+Rt]=Y.getMatrix(Rt),n.sunShadowCascade[y+Rt]=Y._cascadeData[Rt];y+=vt,m++}n.sun[d]=nt,d++}else if(O.isDirectionalLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,at=e.get(O);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=O.shadow.matrix,C++}n.directional[p]=nt,p++}else if(O.isSpotLight){let nt=t.get(O);nt.position.setFromMatrixPosition(O.matrixWorld),nt.color.copy(k).multiplyScalar(W),nt.distance=Q,nt.coneCos=Math.cos(O.angle),nt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),nt.decay=O.decay,n.spot[M]=nt;let Y=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,Y.updateMatrices(O),O.castShadow&&I++),n.spotLightMatrix[M]=Y.matrix,O.castShadow){let at=e.get(O);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,n.spotShadow[M]=at,n.spotShadowMap[M]=G,g++}M++}else if(O.isRectAreaLight){let nt=t.get(O);nt.color.copy(k).multiplyScalar(W),nt.halfWidth.set(O.width*.5,0,0),nt.halfHeight.set(0,O.height*.5,0),n.rectArea[w]=nt,w++}else if(O.isPointLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),nt.distance=O.distance,nt.decay=O.decay,O.castShadow){let Y=O.shadow,at=e.get(O);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,at.shadowCameraNear=Y.camera.near,at.shadowCameraFar=Y.camera.far,n.pointShadow[_]=at,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=O.shadow.matrix,E++}n.point[_]=nt,_++}else if(O.isHemisphereLight){let nt=t.get(O);nt.skyColor.copy(O.color).multiplyScalar(W),nt.groundColor.copy(O.groundColor).multiplyScalar(W),n.hemi[b]=nt,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==_||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==C||R.numPointShadows!==E||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=w,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=_,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=C,R.numPointShadows=E,R.numSpotShadows=g,R.numSpotMaps=S,n.version=Fg++)}function l(c,h){let u=0,f=0,d=0,m=0,y=0,p=0,_=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let b=c[M];if(b.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),u++}else if(b.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),f++}else if(b.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let C=n.point[d];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(_),d++}else if(b.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function vf(i){let t=new Bg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vf(i),t.set(s,[o])):r>=a.length?(o=new vf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
}`,Gg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Vg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],yf=new ye,ia=new N,Qc=new N;function Wg(i,t,e){let n=new Mi,s=new dt,r=new dt,a=new Re,o=new fo,l=new po,c={},h=e.maxTextureSize,u={[Ri]:ln,[ln]:Ri,[dn]:dn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kg,fragmentShader:Hg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ie(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let _=this.type;this.render=function(E,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===lu&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending($i),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=_!==this.type;O&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=E.length;k<W;k++){let Q=E[k],G=Q.shadow;if(G===void 0){se("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();s.multiply(nt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Zs){if(Q.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new yn(s.x,s.y,{format:Ii,type:Fn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new hi(s.x,s.y,pn),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=Wn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe}else Q.isPointLight?(G.map=new ra(s.x),G.map.depthTexture=new Cr(s.x,Un)):(G.map=new yn(s.x,s.y),G.map.depthTexture=new hi(s.x,s.y,Un)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=Wn,this.type===Zi?(G.map.depthTexture.compareFunction=Y?Oc:Fc,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let at=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,S);let vt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Rt=0;Rt<at;Rt++){let Jt=G.getCamera(Rt);if(Q.isPointLight){let tt=G.camera,yt=G.matrix,Lt=Q.distance||tt.far;Lt!==tt.far&&(tt.far=Lt,tt.updateProjectionMatrix()),ia.setFromMatrixPosition(Q.matrixWorld),tt.position.copy(ia),Qc.copy(tt.position),Qc.add(Gg[Rt]),tt.up.copy(Vg[Rt]),tt.lookAt(Qc),tt.updateMatrixWorld(),yt.makeTranslation(-ia.x,-ia.y,-ia.z),yf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(yf,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(G.map),i.clear());let tt=G.getViewport(Rt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),B.viewport(a)}n=G.getFrustum(Rt),b(g,S,Jt,Q,vt,this.type)}G.isPointLightShadow!==!0&&this.type===Zs&&M(G,S),G.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,F)};function M(E,g){let S=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(s.x,s.y,{format:Ii,type:Fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,S,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,S,d,y,null)}function w(E,g,S,I){let R=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)R=F;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=R.uuid,O=g.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let W=k[O];W===void 0&&(W=R.clone(),k[O]=W,g.addEventListener("dispose",C)),R=W}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Zs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=S}return R}function b(E,g,S,I,R,F){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let k=t.update(E),W=E.material;if(Array.isArray(W)){let Q=k.groups;for(let G=0,nt=Q.length;G<nt;G++){let Y=Q[G],at=W[Y.materialIndex];if(at&&at.visible){let vt=w(E,at,I,F);E.onBeforeShadow(i,E,g,S,k,vt,Y),i.renderBufferDirect(S,null,k,vt,E,Y),E.onAfterShadow(i,E,g,S,k,vt,Y)}}}else if(W.visible){let Q=w(E,W,I,F);E.onBeforeShadow(i,E,g,S,k,Q,null),i.renderBufferDirect(S,null,k,Q,E,null),E.onAfterShadow(i,E,g,S,k,Q,null)}}let O=E.children;for(let k=0,W=O.length;k<W;k++)b(O[k],g,S,I,R,F)}function C(E){E.target.removeEventListener("dispose",C);for(let S in c){let I=c[S],R=E.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Xg(i,t){function e(){let P=!1,j=new Re,ct=null,gt=new Re(0,0,0,0);return{setMask:function(wt){ct!==wt&&!P&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){P=wt},setClear:function(wt,Ct,Kt,ht,he){he===!0&&(wt*=ht,Ct*=ht,Kt*=ht),j.set(wt,Ct,Kt,ht),gt.equals(j)===!1&&(i.clearColor(wt,Ct,Kt,ht),gt.copy(j))},reset:function(){P=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ct=null,gt=null,wt=null;return{setReversed:function(Ct){if(j!==Ct){let Kt=t.get("EXT_clip_control");Ct?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;let ht=wt;wt=null,this.setClear(ht)}},getReversed:function(){return j},setTest:function(Ct){Ct?St(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(Ct){ct!==Ct&&!P&&(i.depthMask(Ct),ct=Ct)},setFunc:function(Ct){if(j&&(Ct=Hu[Ct]),gt!==Ct){switch(Ct){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ct}},setLocked:function(Ct){P=Ct},setClear:function(Ct){wt!==Ct&&(wt=Ct,j&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){P=!1,ct=null,gt=null,wt=null,j=!1}}}function s(){let P=!1,j=null,ct=null,gt=null,wt=null,Ct=null,Kt=null,ht=null,he=null;return{setTest:function(Vt){P||(Vt?St(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Vt){j!==Vt&&!P&&(i.stencilMask(Vt),j=Vt)},setFunc:function(Vt,A,D){(ct!==Vt||gt!==A||wt!==D)&&(i.stencilFunc(Vt,A,D),ct=Vt,gt=A,wt=D)},setOp:function(Vt,A,D){(Ct!==Vt||Kt!==A||ht!==D)&&(i.stencilOp(Vt,A,D),Ct=Vt,Kt=A,ht=D)},setLocked:function(Vt){P=Vt},setClear:function(Vt){he!==Vt&&(i.clearStencil(Vt),he=Vt)},reset:function(){P=!1,j=null,ct=null,gt=null,wt=null,Ct=null,Kt=null,ht=null,he=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],y=null,p=!1,_=null,M=null,w=null,b=null,C=null,E=null,g=null,S=new ce(0,0,0),I=0,R=!1,F=null,B=null,O=null,k=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=nt>=2);let at=null,vt={},Rt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),tt=new Re().fromArray(Rt),yt=new Re().fromArray(Jt);function Lt(P,j,ct,gt){let wt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(P,Ct),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ct;Kt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(j+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ct}let Ut={};Ut[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(ws),z(!1),ot(gc),St(i.CULL_FACE),xt($i);function St(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Wt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function pe(P,j){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[P]===j?!1:(i.bindFramebuffer(P,j),f[P]=j,!0)}function kt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function ne(P,j){let ct=m,gt=!1;if(P){ct=d.get(j),ct===void 0&&(ct=[],d.set(j,ct));let wt=P.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Kt=wt.length;Ct<Kt;Ct++)ct[Ct]=i.COLOR_ATTACHMENT0+Ct;ct.length=wt.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function oe(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let st={[Ji]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};st[fu]=i.MIN,st[du]=i.MAX;let mt={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(P,j,ct,gt,wt,Ct,Kt,ht,he,Vt){if(P===$i){p===!0&&(Wt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),P!==cu){if(P!==_||Vt!==R){if((M!==Ji||C!==Ji)&&(i.blendEquation(i.FUNC_ADD),M=Ji,C=Ji),Vt)switch(P){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFunc(i.ONE,i.ONE);break;case _c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",P);break}else switch(P){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _c:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",P);break}w=null,b=null,E=null,g=null,S.set(0,0,0),I=0,_=P,R=Vt}return}wt=wt||j,Ct=Ct||ct,Kt=Kt||gt,(j!==M||wt!==C)&&(i.blendEquationSeparate(st[j],st[wt]),M=j,C=wt),(ct!==w||gt!==b||Ct!==E||Kt!==g)&&(i.blendFuncSeparate(mt[ct],mt[gt],mt[Ct],mt[Kt]),w=ct,b=gt,E=Ct,g=Kt),(ht.equals(S)===!1||he!==I)&&(i.blendColor(ht.r,ht.g,ht.b,he),S.copy(ht),I=he),_=P,R=!1}function Ft(P,j){P.side===dn?Wt(i.CULL_FACE):St(i.CULL_FACE);let ct=P.side===ln;j&&(ct=!ct),z(ct),P.blending===$s&&P.transparent===!1?xt($i):xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let gt=P.stencilWrite;o.setTest(gt),gt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function ot(P){P!==au?(St(i.CULL_FACE),P!==B&&(P===gc?i.cullFace(i.BACK):P===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),B=P}function et(P){P!==O&&(G&&i.lineWidth(P),O=P)}function _t(P,j,ct){P?(St(i.POLYGON_OFFSET_FILL),(k!==j||W!==ct)&&(k=j,W=ct,a.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Wt(i.POLYGON_OFFSET_FILL)}function ut(P){P?St(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Mt(P){P===void 0&&(P=i.TEXTURE0+Q-1),at!==P&&(i.activeTexture(P),at=P)}function L(P,j,ct){ct===void 0&&(at===null?ct=i.TEXTURE0+Q-1:ct=at);let gt=vt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},vt[ct]=gt),(gt.type!==P||gt.texture!==j)&&(at!==ct&&(i.activeTexture(ct),at=ct),i.bindTexture(P,j||Ut[P]),gt.type=P,gt.texture=j)}function ie(){let P=vt[at];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(P){jt("WebGLState:",P)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(P){jt("WebGLState:",P)}}function pt(){try{i.texSubImage2D(...arguments)}catch(P){jt("WebGLState:",P)}}function fe(){try{i.texSubImage3D(...arguments)}catch(P){jt("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){jt("WebGLState:",P)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){jt("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){jt("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){jt("WebGLState:",P)}}function H(){try{i.texImage2D(...arguments)}catch(P){jt("WebGLState:",P)}}function lt(){try{i.texImage3D(...arguments)}catch(P){jt("WebGLState:",P)}}function rt(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function bt(P,j){u[P]!==j&&(i.pixelStorei(P,j),u[P]=j)}function At(P){tt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),tt.copy(P))}function J(P){yt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function it(P,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let gt=ct.get(P);gt===void 0&&(gt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,gt,gt),ct.set(P,gt))}function Et(P,j,ct){let wt=c.get(j).get(P);l[wt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ct),l[wt]=ct)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},at=null,vt={},f={},l={},d=new WeakMap,m=[],y=null,p=!1,_=null,M=null,w=null,b=null,C=null,E=null,g=null,S=new ce(0,0,0),I=0,R=!1,F=null,B=null,O=null,k=null,W=null,tt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Wt,bindFramebuffer:pe,getBoundFramebuffer:kt,drawBuffers:ne,useProgram:oe,setBlending:xt,setMaterial:Ft,setFlipSided:z,setCullFace:ot,setLineWidth:et,setPolygonOffset:_t,setScissorTest:ut,activeTexture:Mt,bindTexture:L,unbindTexture:ie,compressedTexImage2D:qt,compressedTexImage3D:Qt,texImage2D:H,texImage3D:lt,pixelStorei:bt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:Et,texStorage2D:T,texStorage3D:x,texSubImage2D:pt,texSubImage3D:fe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:At,viewport:J,reset:Bt}}function qg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,x){return p?new OffscreenCanvas(T,x):As("canvas")}function M(T,x,H){let lt=1,rt=Yt(T);if((rt.width>H||rt.height>H)&&(lt=H/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let bt=Math.floor(lt*rt.width),At=Math.floor(lt*rt.height);f===void 0&&(f=_(bt,At));let J=x?_(bt,At):f;return J.width=bt,J.height=At,J.getContext("2d").drawImage(T,0,0,bt,At),se("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+bt+"x"+At+")."),J}else return"data"in T&&se("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function w(T){return T.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,x,H,lt,rt,bt=!1){if(T!==null){if(i[T]!==void 0)return i[T];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;lt&&(At=t.get("EXT_texture_norm16"),At||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&At&&(J=At.R16_EXT),H===i.SHORT&&At&&(J=At.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),x===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&At&&(J=At.RG16_EXT),H===i.SHORT&&At&&(J=At.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&At&&(J=At.RGB16_EXT),H===i.SHORT&&At&&(J=At.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let it=bt?Sr:ve.getTransfer(rt);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=it===Ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&At&&(J=At.RGBA16_EXT),H===i.SHORT&&At&&(J=At.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(T,x){let H;return T?x===null||x===Un||x===Qi?H=i.DEPTH24_STENCIL8:x===pn?H=i.DEPTH32F_STENCIL8:x===Ks&&(H=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Un||x===Qi?H=i.DEPTH_COMPONENT24:x===pn?H=i.DEPTH_COMPONENT32F:x===Ks&&(H=i.DEPTH_COMPONENT16),H}function S(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Oe&&T.minFilter!==fn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function I(T){let x=new WeakRef(T);n.get(T).__ref=x,m.add(x),y.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(m.delete(x),y.unregister(x))}function F(T){O(T.target)}function B(T){k(T.target)}function O(T){T.removeEventListener("dispose",F),R(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function k(T){T.removeEventListener("dispose",B),R(T),nt(T)}function W(){for(let T of m){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):O(x))}m.clear(),u.clear()}function Q(T){let x=n.get(T);if(x.__webglInit===void 0)return;let H=T.source,lt=d.get(H);if(lt){let rt=lt[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(T),Object.keys(lt).length===0&&d.delete(H)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let H=T.source,lt=d.get(H);delete lt[x.__cacheKey],a.memory.textures--}function nt(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&O(H),T.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(x.__webglFramebuffer[rt]))for(let bt=0;bt<x.__webglFramebuffer[rt].length;bt++)i.deleteFramebuffer(x.__webglFramebuffer[rt][bt]);else i.deleteFramebuffer(x.__webglFramebuffer[rt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[rt])}else{if(Array.isArray(x.__webglFramebuffer))for(let rt=0;rt<x.__webglFramebuffer.length;rt++)i.deleteFramebuffer(x.__webglFramebuffer[rt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let rt=0;rt<x.__webglColorRenderbuffer.length;rt++)x.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[rt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let lt=T.textures;for(let rt=0,bt=lt.length;rt<bt;rt++){let At=n.get(lt[rt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(lt[rt])}n.remove(T)}let Y=0;function at(){Y=0}function vt(){return Y}function Rt(T){Y=T}function Jt(){let T=Y;return T>=s.maxTextures&&se("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,T}function tt(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function yt(T,x){let H=n.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let lt=T.image;if(lt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(H,T,x);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function Lt(T,x){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){xt(H,T,x);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function Ut(T,x){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){xt(H,T,x);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function St(T,x){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Ft(H,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}let Wt={[Vi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},pe={[Oe]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Cc]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Cu]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},kt={[Du]:i.NEVER,[Bc]:i.ALWAYS,[Nu]:i.LESS,[Fc]:i.LEQUAL,[Uu]:i.EQUAL,[Oc]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function ne(T,x){let H=x.magFilter,lt=x.minFilter;if(x.type===pn&&x.format!==Wn&&x.format!==Zn&&t.has("OES_texture_float_linear")===!1&&((H!==Oe||lt!==Oe&&lt!==Co)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Oe,lt=lt!==Oe&&lt!==fn&&x.mipmaps.length>0?Co:Oe),i.texParameteri(T,i.TEXTURE_WRAP_S,Wt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Wt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Wt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pe[H]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pe[lt]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Oe||x.minFilter!==Cc&&x.minFilter!==Ki||x.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(T,x){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",F),I(x));let lt=x.source,rt=d.get(lt);rt===void 0&&(rt={},d.set(lt,rt));let bt=tt(x);if(bt!==T.__cacheKey){rt[bt]===void 0&&(rt[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),rt[bt].usedTimes++;let At=rt[T.__cacheKey];At!==void 0&&(rt[T.__cacheKey].usedTimes--,At.usedTimes===0&&G(x)),T.__cacheKey=bt,T.__webglTexture=rt[bt].texture}return H}function st(T,x,H){return Math.floor(Math.floor(T/H)/x)}function mt(T,x,H,lt){let bt=T.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,lt,x.data);else{bt.sort((Bt,P)=>Bt.start-P.start);let At=0;for(let Bt=1;Bt<bt.length;Bt++){let P=bt[At],j=bt[Bt],ct=P.start+P.count,gt=st(j.start,x.width,4),wt=st(P.start,x.width,4);j.start<=ct+1&&gt===wt&&st(j.start+j.count-1,x.width,4)===gt?P.count=Math.max(P.count,j.start+j.count-P.start):(++At,bt[At]=j)}bt.length=At+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Bt=0,P=bt.length;Bt<P;Bt++){let j=bt[Bt],ct=Math.floor(j.start/4),gt=Math.ceil(j.count/4),wt=ct%x.width,Ct=Math.floor(ct/x.width),Kt=gt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,wt,Ct,Kt,ht,H,lt,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function xt(T,x,H){let lt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(lt=i.TEXTURE_3D);let rt=oe(T,x),bt=x.source;e.bindTexture(lt,T.__webglTexture,i.TEXTURE0+H);let At=n.get(bt);if(bt.version!==At.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ht=ve.getPrimaries(ve.workingColorSpace),he=x.colorSpace===fi?null:ve.getPrimaries(x.colorSpace),Vt=x.colorSpace===fi||ht===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let it=M(x.image,!1,s.maxTextureSize);it=zt(x,it);let Et=r.convert(x.format,x.colorSpace),Bt=r.convert(x.type),P=E(x.internalFormat,Et,Bt,x.normalized,x.colorSpace,x.isVideoTexture);ne(lt,x);let j,ct=x.mipmaps,gt=x.isVideoTexture!==!0,wt=At.__version===void 0||rt===!0,Ct=bt.dataReady,Kt=S(x,it);if(x.isDepthTexture)P=g(x.format===Zn,x.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,P,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,P,it.width,it.height,0,Et,Bt,null));else if(x.isDataTexture)if(ct.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,P,ct[0].width,ct[0].height);for(let ht=0,he=ct.length;ht<he;ht++)j=ct[ht],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,Et,Bt,j.data):e.texImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,Et,Bt,j.data);x.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,Kt,P,it.width,it.height),Ct&&mt(x,it,Et,Bt)):e.texImage2D(i.TEXTURE_2D,0,P,it.width,it.height,0,Et,Bt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,P,ct[0].width,ct[0].height,it.depth);for(let ht=0,he=ct.length;ht<he;ht++)if(j=ct[ht],x.format!==On)if(Et!==null)if(gt){if(Ct)if(x.layerUpdates.size>0){let Vt=Xc(j.width,j.height,x.format,x.type);for(let A of x.layerUpdates){let D=j.data.subarray(A*Vt/j.data.BYTES_PER_ELEMENT,(A+1)*Vt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,A,j.width,j.height,1,Et,D)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,it.depth,Et,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,P,j.width,j.height,it.depth,0,j.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,it.depth,Et,Bt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,P,j.width,j.height,it.depth,0,Et,Bt,j.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,Kt,P,ct[0].width,ct[0].height);for(let ht=0,he=ct.length;ht<he;ht++)j=ct[ht],x.format!==On?Et!==null?gt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,Et,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,j.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,Et,Bt,j.data):e.texImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,Et,Bt,j.data)}else if(x.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,P,it.width,it.height,it.depth),Ct)if(x.layerUpdates.size>0){let ht=Xc(it.width,it.height,x.format,x.type);for(let he of x.layerUpdates){let Vt=it.data.subarray(he*ht/it.data.BYTES_PER_ELEMENT,(he+1)*ht/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,it.width,it.height,1,Et,Bt,Vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,Bt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,it.width,it.height,it.depth,0,Et,Bt,it.data);else if(x.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,Kt,P,it.width,it.height,it.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,Bt,it.data)):e.texImage3D(i.TEXTURE_3D,0,P,it.width,it.height,it.depth,0,Et,Bt,it.data);else if(x.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,Kt,P,it.width,it.height);else{let ht=it.width,he=it.height;for(let Vt=0;Vt<Kt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,P,ht,he,0,Et,Bt,null),ht>>=1,he>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ht){ht.appendChild(it),u.add(x),ht.onpaint=D=>{let q=D.changedElements;for(let K of u)q.includes(K.image)&&(K.needsUpdate=!0)},ht.requestPaint();return}let he;try{he=ht.getElementImageDefaultSize(it)}catch(D){if(D.name!=="InvalidStateError")throw D;ht.requestPaint();return}let Vt=Math.ceil(he.width),A=Math.ceil(he.height);if(Vt===0||A===0)return;(wt||T.__width!==Vt||T.__height!==A)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,A,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Vt,T.__height=A),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Vt,height:A}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(gt&&wt){let ht=Yt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Kt,P,ht.width,ht.height)}for(let ht=0,he=ct.length;ht<he;ht++)j=ct[ht],gt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Et,Bt,j):e.texImage2D(i.TEXTURE_2D,ht,P,Et,Bt,j);x.generateMipmaps=!1}else if(gt){if(wt){let ht=Yt(it);e.texStorage2D(i.TEXTURE_2D,Kt,P,ht.width,ht.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Bt,it)}else e.texImage2D(i.TEXTURE_2D,0,P,Et,Bt,it);w(x)&&x.mipmapsAutoUpdate===!0&&b(lt),At.__version=bt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ft(T,x,H){if(x.image.length!==6)return;let lt=oe(T,x),rt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let bt=n.get(rt);if(rt.version!==bt.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);let At=ve.getPrimaries(ve.workingColorSpace),J=x.colorSpace===fi?null:ve.getPrimaries(x.colorSpace),it=x.colorSpace===fi||At===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Et=x.isCompressedTexture||x.image[0].isCompressedTexture,Bt=x.image[0]&&x.image[0].isDataTexture,P=[];for(let A=0;A<6;A++)!Et&&!Bt?P[A]=M(x.image[A],!0,s.maxCubemapSize):P[A]=Bt?x.image[A].image:x.image[A],P[A]=zt(x,P[A]);let j=P[0],ct=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),wt=E(x.internalFormat,ct,gt,x.normalized,x.colorSpace),Ct=x.isVideoTexture!==!0,Kt=bt.__version===void 0||lt===!0,ht=rt.dataReady,he=S(x,j);ne(i.TEXTURE_CUBE_MAP,x);let Vt;if(x.isDepthTexture){if(wt=g(x.format===Zn,x.type),Kt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,j.width,j.height);else for(let A=0;A<6;A++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,wt,j.width,j.height,0,ct,gt,null)}else if(Et){Ct&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,wt,j.width,j.height);for(let A=0;A<6;A++){Vt=P[A].mipmaps;for(let D=0;D<Vt.length;D++){let q=Vt[D];x.format!==On?ct!==null?Ct?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D,wt,q.width,q.height,0,q.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D,0,0,q.width,q.height,ct,gt,q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D,wt,q.width,q.height,0,ct,gt,q.data)}}}else{if(Vt=x.mipmaps,Ct&&Kt){Vt.length>0&&he++;let A=Yt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,wt,A.width,A.height)}for(let A=0;A<6;A++)if(Bt){Ct?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,P[A].width,P[A].height,ct,gt,P[A].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,wt,P[A].width,P[A].height,0,ct,gt,P[A].data);for(let D=0;D<Vt.length;D++){let K=Vt[D].image[A].image;Ct?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D+1,0,0,K.width,K.height,ct,gt,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D+1,wt,K.width,K.height,0,ct,gt,K.data)}}else{Ct?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,ct,gt,P[A]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,wt,ct,gt,P[A]);for(let D=0;D<Vt.length;D++){let q=Vt[D];Ct?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D+1,0,0,ct,gt,q.image[A]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+A,D+1,wt,ct,gt,q.image[A])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),bt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function z(T,x,H,lt,rt,bt){let At=r.convert(H.format,H.colorSpace),J=r.convert(H.type),it=E(H.internalFormat,At,J,H.normalized,H.colorSpace),Et=n.get(x),Bt=n.get(H);if(Bt.__renderTarget=x,!Et.__hasExternalTextures){let P=Math.max(1,x.width>>bt),j=Math.max(1,x.height>>bt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,bt,it,P,j,x.depth,0,At,J,null):e.texImage2D(rt,bt,it,P,j,0,At,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,Bt.__webglTexture,0,Qt(x)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,Bt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let lt=x.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,bt=g(x.stencilBuffer,rt),At=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(x),bt,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(x),bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{let lt=x.textures;for(let rt=0;rt<lt.length;rt++){let bt=lt[rt],At=r.convert(bt.format,bt.colorSpace),J=r.convert(bt.type),it=E(bt.internalFormat,At,J,bt.normalized,bt.colorSpace);pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(x),it,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(T,x,H){let lt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(x.depthTexture);rt.__renderTarget=x;let bt=lt?x.depthTexture.image[0]:x.depthTexture.image;(!rt.__webglTexture||bt.width!==x.width||bt.height!==x.height)&&(bt.width=x.width,bt.height=x.height,x.depthTexture.needsUpdate=!0),lt?St(x.depthTexture,0):yt(x.depthTexture,0);let At=rt.__webglTexture,J=Qt(x),it=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Et=x.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Wn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,At,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,At,0);else if(x.depthTexture.format===Zn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,it,At,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,Et,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(T){let x=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let lt=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),lt){let rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=lt}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let lt=0;lt<6;lt++)et(x.__webglFramebuffer[lt],T,lt);else T.texture.mipmaps.length>0?et(x.__webglFramebuffer[0],T,0):et(x.__webglFramebuffer,T,0);else if(H){x.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[lt]),x.__webglDepthbuffer[lt]===void 0)x.__webglDepthbuffer[lt]=i.createRenderbuffer(),ot(x.__webglDepthbuffer[lt],T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,bt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ot(x.__webglDepthbuffer,T,!1);else{let rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(T,x,H){let lt=n.get(T);x!==void 0&&z(lt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&_t(T)}function Mt(T){let x=T.texture,H=n.get(T),lt=n.get(x);T.addEventListener("dispose",B),I(T);let rt=T.textures,bt=T.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=x.version,a.memory.textures++),bt){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let it=0;it<x.mipmaps.length;it++)H.__webglFramebuffer[J][it]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(At)for(let J=0,it=rt.length;J<it;J++){let Et=n.get(rt[J]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&pt(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<rt.length;J++){let it=rt[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let Et=r.convert(it.format,it.colorSpace),Bt=r.convert(it.type),P=E(it.internalFormat,Et,Bt,it.normalized,it.colorSpace,T.isXRRenderTarget===!0),j=Qt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)z(H.__webglFramebuffer[J][it],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it);else z(H.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(At){for(let J=0,it=rt.length;J<it;J++){let Et=rt[J],Bt=n.get(Et),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Bt.__webglTexture),ne(P,Et),z(H.__webglFramebuffer,T,Et,i.COLOR_ATTACHMENT0+J,P,0),w(Et)&&b(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),ne(J,x),x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)z(H.__webglFramebuffer[it],T,x,i.COLOR_ATTACHMENT0,J,it);else z(H.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,J,0);w(x)?b(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&_t(T)}function L(T){let x=T.textures;for(let H=0,lt=x.length;H<lt;H++){let rt=x[H];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let bt=C(T),At=n.get(rt).__webglTexture;e.bindTexture(bt,At),b(bt),e.unbindTexture()}}}let ie=[];function qt(T){if(T.samples>0){if(pt(T)===!1){let x=T.textures,H=T.width,lt=T.height,rt=i.COLOR_BUFFER_BIT,bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),J=x.length>1;if(J)for(let Et=0;Et<x.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<x.length;Et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let Bt=n.get(x[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,rt,i.NEAREST),l===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+Et),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ie.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let Et=0;Et<x.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let Bt=n.get(x[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Qt(T){return Math.min(s.maxSamples,T.samples)}function pt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function fe(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function zt(T,x){let H=T.colorSpace,lt=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Mr&&H!==fi&&(ve.getTransfer(H)===Ee?(lt!==On||rt!==gn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",H)),x}function Yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=at,this.getTextureUnits=vt,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=Lt,this.setTexture3D=Ut,this.setTextureCube=St,this.rebindTextures=ut,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=z,this.useMultisampledRTT=pt,this.dispose=W}function Yg(i,t){function e(n,s=fi){let r,a=ve.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Pc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===On)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Kr||n===Qr||n===jr||n===ta)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===ea||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Go)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===na||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:Zg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new ah,_={},M=e.getContextAttributes(),w=null,b=null,C=[],E=[],g=new dt,S=null,I=null,R=new nn;R.viewport=new Re;let F=new nn;F.viewport=new Re;let B=[R,F],O=new To,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let yt=C[tt];return yt===void 0&&(yt=new Ps,C[tt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(tt){let yt=C[tt];return yt===void 0&&(yt=new Ps,C[tt]=yt),yt.getGripSpace()},this.getHand=function(tt){let yt=C[tt];return yt===void 0&&(yt=new Ps,C[tt]=yt),yt.getHandSpace()};function Q(tt){let yt=E.indexOf(tt.inputSource);if(yt===-1)return;let Lt=C[yt];Lt!==void 0&&(Lt.update(tt.inputSource,tt.frame,c||a),Lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let tt=0;tt<C.length;tt++){let yt=E[tt];yt!==null&&(E[tt]=null,C[tt].disconnect(yt))}k=null,W=null,p.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),I!==null){let tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ut=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=M.stencil?Zn:Wn,Ut=M.stencil?Qi:Un);let Wt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new yn(f.textureWidth,f.textureHeight,{format:On,type:gn,depthTexture:new hi(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new yn(d.framebufferWidth,d.framebufferHeight,{format:On,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(tt){for(let yt=0;yt<tt.removed.length;yt++){let Lt=tt.removed[yt],Ut=E.indexOf(Lt);Ut>=0&&(E[Ut]=null,C[Ut].disconnect(Lt))}for(let yt=0;yt<tt.added.length;yt++){let Lt=tt.added[yt],Ut=E.indexOf(Lt);if(Ut===-1){for(let Wt=0;Wt<C.length;Wt++)if(Wt>=E.length){E.push(Lt),Ut=Wt;break}else if(E[Wt]===null){E[Wt]=Lt,Ut=Wt;break}if(Ut===-1)break}let St=C[Ut];St&&St.connect(Lt)}}function Y(tt,yt){yt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(yt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let yt=tt.near,Lt=tt.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),O.near=F.near=R.near=yt,O.far=F.far=R.far=Lt,(k!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,W=O.far),O.layers.mask=tt.layers.mask|6,R.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Ut=tt.parent,St=O.cameras;Y(O,Ut);for(let Wt=0;Wt<St.length;Wt++)Y(St[Wt],Ut);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),at(tt,O,Ut)};function at(tt,yt,Lt){Lt===null?tt.matrix.copy(yt.matrixWorld):(tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(yt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=to*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(tt){return _[tt]};let vt=null;function Rt(tt,yt){if(h=yt.getViewerPose(c||a),m=yt,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ut=!1;Lt.length!==O.cameras.length&&(O.cameras.length=0,Ut=!0);for(let kt=0;kt<Lt.length;kt++){let ne=Lt[kt],oe=null;if(d!==null)oe=d.getViewport(ne);else{let mt=u.getViewSubImage(f,ne);oe=mt.viewport,kt===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let st=B[kt];st===void 0&&(st=new nn,st.layers.enable(kt),st.viewport=new Re,B[kt]=st),st.matrix.fromArray(ne.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ne.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(oe.x,oe.y,oe.width,oe.height),kt===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ut===!0&&O.cameras.push(st)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let kt=u.getDepthInformation(Lt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Lt.length;kt++){let ne=Lt[kt].camera;if(ne){let oe=_[ne];oe||(oe=new Ir,_[ne]=oe);let st=u.getCameraImage(ne);oe.sourceTexture=st}}}}for(let Lt=0;Lt<C.length;Lt++){let Ut=E[Lt],St=C[Lt];Ut!==null&&St!==void 0&&St.update(Ut,yt,c||a)}vt&&vt(tt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),m=null}let Jt=new Mf;Jt.setAnimationLoop(Rt),this.setAnimationLoop=function(tt){vt=tt},this.dispose=function(){}}},Jg=new ye,Pf=new le;Pf.set(-1,0,0,0,1,0,0,0,1);function Kg(i,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Gc(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,M,w,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),f(p,_),_.isMeshPhysicalMaterial&&d(p,_,b)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),y(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,M,w):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===ln&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===ln&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let M=t.get(_),w=M.envMap,b=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pf),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,M,w){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*M,p.scale.value=w*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function f(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,M){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function y(p,_){let M=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={};function a(M,w){let b=w.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,w){let b=s[M.id];b===void 0&&(m(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",p));let C=w.program;n.updateUBOMapping(M,C);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let w=i.createBuffer(),b=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],b=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,g=b.length;E<g;E++){let S=b[E];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],E,I,C);else h(S,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,b,C){if(f(M,w,b,C)===!0){let E=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){let R=g[I],F=y(R,!0);u(R,M.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function u(M,w,b){typeof M=="number"||typeof M=="boolean"?w[b]=M:M.isMatrix3?(w[b]=M.elements[0],w[b+1]=M.elements[1],w[b+2]=M.elements[2],w[b+3]=0,w[b+4]=M.elements[3],w[b+5]=M.elements[4],w[b+6]=M.elements[5],w[b+7]=0,w[b+8]=M.elements[6],w[b+9]=M.elements[7],w[b+10]=M.elements[8],w[b+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-b),b):M.toArray(w,b)}function f(M,w,b,C){let E=M.value,g=w+"_"+b;if(Array.isArray(E)){C[g]===void 0&&(C[g]=[]);let S=C[g],I=!1;for(let R=0;R<E.length;R++)d(E[R],S,R)===!0&&(I=!0);return I}return d(E,C,g)}function d(M,w,b){if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:ArrayBuffer.isView(M)?w[b]=M.slice():w[b]=M.clone(),!0;{let C=w[b];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function m(M){let w=M.uniforms,b=0,C=16;for(let g=0,S=w.length;g<S;g++){let I=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,F=I.length;R<F;R++){let B=I[R],O=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(w[g])||Array.isArray(B.value),W=b;for(let G=0,nt=O.length;G<nt;G++){let Y=O[G],at=y(Y,k),vt=b%C,Rt=vt%at.boundary,Jt=vt+Rt;b+=Rt,Jt!==0&&C-Jt<at.storage&&(b+=C-Jt),G===0&&(W=b),b+=at.storage}let Q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Q((b-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let E=b%C;return E>0&&(b+=C-E),M.__size=b,M.__cache={},this}function y(M,w){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):se("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){let w=M.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function t2(){return $n===null&&($n=new Ar(jg,16,16,Ii,Fn),$n.name="DFG_LUT",$n.minFilter=fn,$n.magFilter=fn,$n.wrapS=Hn,$n.wrapT=Hn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var aa=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=d,p=new Set([Fo,Uo,No]),_=new Set([gn,Un,Ks,Qi,Po,Lo]),M=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,g=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null,O=null,k=null,W=null;this._outputColorSpace=qe;let Q=0,G=0,nt=null,Y=-1,at=null,vt=new Re,Rt=new Re,Jt=null,tt=new ce(0),yt=0,Lt=e.width,Ut=e.height,St=1,Wt=null,pe=null,kt=new Re(0,0,Lt,Ut),ne=new Re(0,0,Lt,Ut),oe=!1,st=new Mi,mt=new so,xt=!1,Ft=!1,z=new ye,ot=new N,et=new Re,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Mt(){return nt===null?St:1}let L=n;function ie(v,U){return e.getContext(v,U)}let qt,Qt,pt,fe,zt,Yt,T,x,H,lt,rt,bt,At,J,it,Et,Bt,P,j,ct,gt,wt,Ct;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",A,!1),L===null){let U="webgl2";if(L=ie(U,v),L===null)throw ie(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(v){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",A,!1),jt("WebGLRenderer: "+v.message),v}function Kt(){qt=new u1(L),qt.init(),gt=new Yg(L,qt),Qt=new t1(L,qt,t,gt),pt=new Xg(L,qt),Qt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),W=L.createFramebuffer(),fe=new p1(L),zt=new Pg,Yt=new qg(L,qt,pt,zt,Qt,gt,fe),T=new h1(R),x=new d0(L),wt=new Qm(L,x),H=new f1(L,x,fe,wt),lt=new g1(L,H,x,wt,fe),P=new m1(L,Qt,Yt),it=new e1(zt),rt=new Ig(R,T,qt,Qt,wt,it),bt=new Kg(R,zt),At=new Dg,J=new zg(qt),Bt=new Km(R,T,pt,lt,m,l),Et=new Wg(R,lt,Qt),Ct=new Qg(L,fe,Qt,pt),j=new jm(L,qt,fe),ct=new d1(L,qt,fe),fe.programs=rt.programs,R.capabilities=Qt,R.extensions=qt,R.properties=zt,R.renderLists=At,R.shadowMap=Et,R.state=pt,R.info=fe}y!==gn&&(I=new x1(y,e.width,e.height,o,s,r));let ht=new oh(R,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=qt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=qt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(v){v===void 0||v===St||(St=v,this.setSize(Lt,Ut,!1))},this.getSize=function(v){return v.set(Lt,Ut)},this.setSize=function(v,U,Z=!0){if(ht.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=v,Ut=U,e.width=Math.floor(v*St),e.height=Math.floor(U*St),Z===!0&&(e.style.width=v+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(Lt*St,Ut*St).floor()},this.setDrawingBufferSize=function(v,U,Z){Lt=v,Ut=U,St=Z,e.width=Math.floor(v*Z),e.height=Math.floor(U*Z),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,U)},this.setEffects=function(v){if(y===gn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let U=0;U<v.length;U++)if(v[U].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(vt)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,U,Z,V){v.isVector4?kt.set(v.x,v.y,v.z,v.w):kt.set(v,U,Z,V),pt.viewport(vt.copy(kt).multiplyScalar(Mt()).round())},this.getScissor=function(v){return v.copy(ne)},this.setScissor=function(v,U,Z,V){v.isVector4?ne.set(v.x,v.y,v.z,v.w):ne.set(v,U,Z,V),pt.scissor(Rt.copy(ne).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(v){pt.setScissorTest(oe=v)},this.setOpaqueSort=function(v){Wt=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,Z=!0){let V=0;if(v){let X=!1;if(nt!==null){let It=nt.texture.format;X=p.has(It)}if(X){let It=nt.texture.type,Ht=_.has(It),Pt=Bt.getClearColor(),Nt=Bt.getClearAlpha(),$t=Pt.r,re=Pt.g,xe=Pt.b;Ht?(M[0]=$t,M[1]=re,M[2]=xe,M[3]=Nt,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=$t,w[1]=re,w[2]=xe,w[3]=Nt,L.clearBufferiv(L.COLOR,0,w))}else V|=L.COLOR_BUFFER_BIT}U&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),B=v},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",A,!1),I!==null&&I.dispose(),Bt.dispose(),At.dispose(),J.dispose(),Yt.dispose(),zt.dispose(),T.dispose(),lt.dispose(),H.dispose(),wt.dispose(),Ct.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Zt),ht.removeEventListener("sessionend",_e),Ue.stop()};function he(v){v.preventDefault(),br("WebGLRenderer: Context Lost."),F=!0}function Vt(){br("WebGLRenderer: Context Restored."),F=!1;let v=fe.autoReset,U=Et.enabled,Z=Et.autoUpdate,V=Et.needsUpdate,X=Et.type;Kt(),fe.autoReset=v,Et.enabled=U,Et.autoUpdate=Z,Et.needsUpdate=V,Et.type=X}function A(v){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function D(v){let U=v.target;U.removeEventListener("dispose",D),q(U)}function q(v){K(v),zt.remove(v)}function K(v){let U=zt.get(v).programs;U!==void 0&&(U.forEach(function(Z){rt.releaseProgram(Z)}),(v.isShaderMaterial||v.isNodeMaterial)&&rt.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,Z,V,X,It){U===null&&(U=_t);let Ht=X.isMesh&&X.matrixWorld.determinantAffine()<0,Pt=wn(v,U,Z,V,X);pt.setMaterial(V,Ht);let Nt=Z.index,$t=1;if(V.wireframe===!0){if(Nt=H.getWireframeAttribute(Z),Nt===void 0)return;$t=2}let re=Z.drawRange,xe=Z.attributes.position,Xt=re.start*$t,me=(re.start+re.count)*$t;It!==null&&(Xt=Math.max(Xt,It.start*$t),me=Math.min(me,(It.start+It.count)*$t)),Nt!==null?(Xt=Math.max(Xt,0),me=Math.min(me,Nt.count)):xe!=null&&(Xt=Math.max(Xt,0),me=Math.min(me,xe.count));let ze=me-Xt;if(ze<0||ze===1/0)return;wt.setup(X,V,Pt,Z,Nt);let Ce,Ae=j;if(Nt!==null&&(Ce=x.get(Nt),Ae=ct,Ae.setIndex(Ce)),X.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*Mt()),Ae.setMode(L.LINES)):Ae.setMode(L.TRIANGLES);else if(X.isLine){let Qe=V.linewidth;Qe===void 0&&(Qe=1),pt.setLineWidth(Qe*Mt()),X.isLineSegments?Ae.setMode(L.LINES):X.isLineLoop?Ae.setMode(L.LINE_LOOP):Ae.setMode(L.LINE_STRIP)}else X.isPoints?Ae.setMode(L.POINTS):X.isSprite&&Ae.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qe=X._multiDrawStarts,Gt=X._multiDrawCounts,hn=X._multiDrawCount,be=Nt?x.get(Nt).bytesPerElement:1,Fi=zt.get(V).currentProgram.getUniforms();for(let je=0;je<hn;je++)Fi.setValue(L,"_gl_DrawID",je),Ae.render(Qe[je]/be,Gt[je])}else if(X.isInstancedMesh)Ae.renderInstances(Xt,ze,X.count);else if(Z.isInstancedBufferGeometry){let Qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Gt=Math.min(Z.instanceCount,Qe);Ae.renderInstances(Xt,ze,Gt)}else Ae.render(Xt,ze)};function Ot(v,U,Z,V){B!==null&&v.isNodeMaterial&&B.setObject(V,v),xt===!0&&it.setState(v,Z,!1),v.transparent===!0&&v.side===dn&&v.forceSinglePass===!1?(v.side=ln,v.needsUpdate=!0,Ui(v,U,V),v.side=Ri,v.needsUpdate=!0,Ui(v,U,V),v.side=dn):Ui(v,U,V)}this.compile=function(v,U,Z=null){Z===null&&(Z=v),B!==null&&B.renderStart(v,U,Z),E=J.get(Z),E.init(U),S.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),v!==Z&&v.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Ft=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Ft),xt===!0&&it.setGlobalState(this.clippingPlanes,U),B!==null&&Et.render(E.state.shadowsArray,Z,U);let V=new Set;return v.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let It=X.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let Pt=It[Ht];Ot(Pt,Z,U,X),V.add(Pt)}else Ot(It,Z,U,X),V.add(It)}),E=S.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(v,U,Z=null){let V=this.compile(v,U,Z);return new Promise(X=>{function It(){if(V.forEach(function(Ht){let Nt=zt.get(Ht).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(Ht)}),V.size===0){X(v);return}setTimeout(It,10)}qt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ft=null;function Tt(v){ft&&ft(v)}function Zt(){Ue.stop()}function _e(){Ue.start()}let Ue=new Mf;Ue.setAnimationLoop(Tt),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(v){ft=v,ht.setAnimationLoop(v),v===null?Ue.stop():Ue.start()},ht.addEventListener("sessionstart",Zt),ht.addEventListener("sessionend",_e),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(v,U);let Z=ht.enabled===!0&&ht.isPresenting===!0,V=I!==null&&(nt===null||Z)&&I.begin(R,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(U),U=ht.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,U,nt),E=J.get(v,S.length),E.init(U),E.state.textureUnits=Yt.getTextureUnits(),S.push(E),z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?mt.setFromArrayCamera(U):st.setFromProjectionMatrix(z,An,U.reversedDepth),Ft=this.localClippingEnabled,xt=it.init(this.clippingPlanes,Ft),C=At.get(v,g.length),C.init(),g.push(C),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ht=R.xr.getDepthSensingMesh();Ht!==null&&ti(Ht,U,-1/0,R.sortObjects)}ti(v,U,0,R.sortObjects),C.finish(),B!==null&&B.updateLights(E.state.lightsArray),R.sortObjects===!0&&C.sort(Wt,pe),ut=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ut&&Bt.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),xt===!0&&it.beginShadows();let X=E.state.shadowsArray;if(Et.render(X,v,U),xt===!0&&it.endShadows(),(V&&I.hasRenderPass())===!1){let Ht=C.opaque,Pt=C.transmissive;if(E.setupLights(),U.isArrayCamera){let Nt=U.cameras;if(Pt.length>0)for(let $t=0,re=Nt.length;$t<re;$t++){let xe=Nt[$t];ni(Ht,Pt,v,xe)}ut&&Bt.render(v);for(let $t=0,re=Nt.length;$t<re;$t++){let xe=Nt[$t];ei(C,v,xe,xe.viewport)}}else Pt.length>0&&ni(Ht,Pt,v,U),ut&&Bt.render(v),ei(C,v,U)}nt!==null&&G===0&&(Yt.updateMultisampleRenderTarget(nt),Yt.updateRenderTargetMipmap(nt)),V&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,U),wt.resetDefaultState(),Y=-1,at=null,S.pop(),S.length>0?(E=S[S.length-1],Yt.setTextureUnits(E.state.textureUnits),xt===!0&&it.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,B!==null&&B.renderEnd()};function ti(v,U,Z,V){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Ht=U.isArrayCamera?mt:st;if(!v.frustumCulled||v.intersectsFrustum(Ht)){V&&et.setFromMatrixPosition(v.matrixWorld).applyMatrix4(z);let Pt=lt.update(v),Nt=v.material;Nt.visible&&C.push(v,Pt,Nt,Z,et.z,null,U)}}else if(v.isMesh||v.isLine||v.isPoints){let Ht=U.isArrayCamera?mt:st;if(!v.frustumCulled||v.intersectsFrustum(Ht)){let Pt=lt.update(v),Nt=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),et.copy(v.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),et.copy(Pt.boundingSphere.center)),et.applyMatrix4(v.matrixWorld).applyMatrix4(z)),Array.isArray(Nt)){let $t=Pt.groups;for(let re=0,xe=$t.length;re<xe;re++){let Xt=$t[re],me=Nt[Xt.materialIndex];me&&me.visible&&C.push(v,Pt,me,Z,et.z,Xt,U)}}else Nt.visible&&C.push(v,Pt,Nt,Z,et.z,null,U)}}}let It=v.children;for(let Ht=0,Pt=It.length;Ht<Pt;Ht++)ti(It[Ht],U,Z,V)}function ei(v,U,Z,V){let{opaque:X,transmissive:It,transparent:Ht}=v;E.setupLightsView(Z),xt===!0&&it.setGlobalState(R.clippingPlanes,Z),V&&pt.viewport(vt.copy(V)),X.length>0&&pi(X,U,Z),It.length>0&&pi(It,U,Z),Ht.length>0&&pi(Ht,U,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ni(v,U,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Xt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new yn(1,1,{generateMipmaps:!0,type:Xt?Fn:gn,minFilter:Ki,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let It=E.state.transmissionRenderTarget[V.id],Ht=V.viewport||vt;It.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);let Pt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(tt),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),ut&&Bt.render(Z);let re=R.toneMapping;R.toneMapping=Yn;let xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),xt===!0&&it.setGlobalState(R.clippingPlanes,V),pi(v,Z,V),Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let me=0,ze=U.length;me<ze;me++){let Ce=U[me],{object:Ae,geometry:Qe,material:Gt,group:hn}=Ce;if(Gt.side===dn&&Ae.layers.test(V.layers)){let be=Gt.side;Gt.side=ln,Gt.needsUpdate=!0,Ni(Ae,Z,V,Qe,Gt,hn),Gt.side=be,Gt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It))}R.setRenderTarget(Pt,Nt,$t),R.setClearColor(tt,yt),xe!==void 0&&(V.viewport=xe),R.toneMapping=re}function pi(v,U,Z){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,It=v.length;X<It;X++){let Ht=v[X],{object:Pt,geometry:Nt,group:$t}=Ht,re=Ht.material;re.allowOverride===!0&&V!==null&&(re=V),Pt.layers.test(Z.layers)&&Ni(Pt,U,Z,Nt,re,$t)}}function Ni(v,U,Z,V,X,It){B!==null&&X.isNodeMaterial&&B.setObject(v,X),v.onBeforeRender(R,U,Z,V,X,It),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),X.onBeforeRender(R,U,Z,V,v,It),X.transparent===!0&&X.side===dn&&X.forceSinglePass===!1?(X.side=ln,X.needsUpdate=!0,R.renderBufferDirect(Z,U,V,X,v,It),X.side=Ri,X.needsUpdate=!0,R.renderBufferDirect(Z,U,V,X,v,It),X.side=dn):R.renderBufferDirect(Z,U,V,X,v,It),v.onAfterRender(R,U,Z,V,X,It)}function rr(v){let U=0;for(let Z of v)Z.texture!==null&&U++;return U}function Ui(v,U,Z){U.isScene!==!0&&(U=_t);let V=zt.get(v),X=E.state.lights,It=E.state.shadowsArray,Ht=X.state.version,Pt=rt.getParameters(v,X.state,It,U,Z,E.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Pt),$t=V.programs;V.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let re=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;V.envMap=T.get(v.envMap||V.environment,re),V.envMapRotation=V.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,$t===void 0&&(v.addEventListener("dispose",D),$t=new Map,V.programs=$t,V.programVariants=new Map);let xe=$t.get(Nt);if(xe!==void 0){if(V.currentProgram===xe&&V.lightsStateVersion===Ht)return ar(v,Pt),xe}else Pt.uniforms=rt.getUniforms(v),B!==null&&v.isNodeMaterial&&B.build(v,Z,Pt),v.onBeforeCompile(Pt,R),xe=rt.acquireProgram(Pt,Nt),$t.set(Nt,xe),V.uniforms=Pt.uniforms;let Xt=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Xt.clippingPlanes=it.uniform),ar(v,Pt),V.needsLights=ss(v),V.lightsStateVersion=Ht,V.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.sunLights.value=X.state.sun,Xt.sunLightShadows.value=X.state.sunShadow,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.sunShadowMatrix.value=X.state.sunShadowMatrix,Xt.sunShadowCascade.value=X.state.sunShadowCascade,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=rr(E.state.lightProbeGridArray),V.currentProgram=xe,V.uniformsList=null,xe}function Cl(v,U,Z,V,X){let It=zt.get(v),Ht=It.currentProgram.id+","+V+","+X,Pt=It.programVariants.get(Ht);return Pt===void 0?(Pt=Ui(v,U,Z),It.programVariants.set(Ht,Pt)):(It.currentProgram=Pt,It.uniformsList=null,It.outputColorSpace=V,It.toneMapping=X),Pt}function ca(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Qs.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function ar(v,U){let Z=zt.get(v);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function wn(v,U,Z,V,X){U.isScene!==!0&&(U=_t),Yt.resetTextureUnits();let It=U.fog,Ht=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Pt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ve.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$t=T.get(V.envMap||Ht,Nt),re=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,xe=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Xt=!!Z.morphAttributes.position,me=!!Z.morphAttributes.normal,ze=!!Z.morphAttributes.color,Ce=Yn;V.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qe=Ae!==void 0?Ae.length:0,Gt=zt.get(V),hn=E.state.lights;if(xt===!0&&(Ft===!0||v!==at)){let Le=v===at&&V.id===Y;it.setState(V,v,Le)}let be=!1,Fi=!1;V.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==hn.state.version||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==$t||V.fog===!0&&Gt.fog!==It||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==it.numPlanes||Gt.numIntersection!==it.numIntersection)||Gt.vertexAlphas!==re||Gt.vertexTangents!==xe||Gt.morphTargets!==Xt||Gt.morphNormals!==me||Gt.morphColors!==ze||Gt.morphTargetsCount!==Qe||Gt.numLightProbeGrids!==rr(E.state.lightProbeGridArray)?be=!0:(Gt.outputColorSpace!==Pt||Gt.toneMapping!==Ce)&&(Fi=!0):(be=!0,Gt.__version=V.version);let je=Gt.currentProgram;(be===!0||Fi===!0)&&(je=Fi===!0?Cl(V,U,X,Pt,Ce):Ui(V,U,X),B&&V.isNodeMaterial&&B.onUpdateProgram(V,je,Gt));let ha=!1,mi=!1,Oi=!1,Me=je.getUniforms(),Xe=Gt.uniforms;if(pt.useProgram(je.program)&&(ha=!0,mi=!0,Oi=!0),V.id!==Y&&(Y=V.id,mi=!0),ha||at!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Me.setValue(L,"projectionMatrix",v.projectionMatrix),Me.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ge=Me.map.cameraPosition;Ge!==void 0&&Ge.setValue(L,ot.setFromMatrixPosition(v.matrixWorld)),Qt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),at!==v&&(at=v,mi=!0,Oi=!0)}if(Gt.needsLights&&(hn.state.sunShadowMap.length>0&&Me.setValue(L,"sunShadowMap",hn.state.sunShadowMap,Yt),hn.state.directionalShadowMap.length>0&&Me.setValue(L,"directionalShadowMap",hn.state.directionalShadowMap,Yt),hn.state.spotShadowMap.length>0&&Me.setValue(L,"spotShadowMap",hn.state.spotShadowMap,Yt),hn.state.pointShadowMap.length>0&&Me.setValue(L,"pointShadowMap",hn.state.pointShadowMap,Yt)),X.isSkinnedMesh){Me.setOptional(L,X,"bindMatrix"),Me.setOptional(L,X,"bindMatrixInverse");let Le=X.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(L,"boneTexture",Le.boneTexture,Yt))}X.isBatchedMesh&&(Me.setOptional(L,X,"batchingTexture"),Me.setValue(L,"batchingTexture",X._matricesTexture,Yt),Me.setOptional(L,X,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",X._indirectTexture,Yt),Me.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",X._colorsTexture,Yt));let Cn=Z.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&P.update(X,Z,je),(mi||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Me.setValue(L,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=t2()),mi){if(Me.setValue(L,"toneMappingExposure",R.toneMappingExposure),Gt.needsLights&&or(Xe,Oi),It&&V.fog===!0&&bt.refreshFogUniforms(Xe,It),bt.refreshMaterialUniforms(Xe,V,St,Ut,E.state.transmissionRenderTarget[v.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Le=b,Ge=0;for(let Bn of E.state.lightProbeGridArray)Bn.texture!==null&&(Le.textures[Ge]=Bn.texture,Le.min[Ge]=Bn.boundingBox.min,Le.max[Ge]=Bn.boundingBox.max,Le.resolution[Ge]=Bn.resolution,Le.intensity[Ge]=Bn.intensity,Ge++);for(let Bn in Le)Le[Bn].length=Ge;Xe.probesSH.value=Le.textures,Xe.probesMin.value=Le.min,Xe.probesMax.value=Le.max,Xe.probesResolution.value=Le.resolution,Xe.probesIntensity.value=Le.intensity}Qs.upload(L,ca(Gt),Xe,Yt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qs.upload(L,ca(Gt),Xe,Yt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(L,"center",X.center),Me.setValue(L,"modelViewMatrix",X.modelViewMatrix),Me.setValue(L,"normalMatrix",X.normalMatrix),Me.setValue(L,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Le=V.uniformsGroups;for(let Ge=0,Bn=Le.length;Ge<Bn;Ge++){let vh=Le[Ge];Ct.update(vh,je),Ct.bind(vh,je)}}return je}function or(v,U){v.ambientLightColor.needsUpdate=U,v.sunLights.needsUpdate=U,v.sunLightShadows.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function ss(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,U,Z){let V=zt.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(v.texture).__webglTexture=U,zt.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let Z=zt.get(v);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(v,U=0,Z=0){nt=v,Q=U,G=Z;let V=null,X=!1,It=!1;if(v){let Pt=zt.get(v);if(Pt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,Pt.__webglFramebuffer),vt.copy(v.viewport),Rt.copy(v.scissor),Jt=v.scissorTest,pt.viewport(vt),pt.scissor(Rt),pt.setScissorTest(Jt),Y=-1;return}else if(Pt.__webglFramebuffer===void 0)Yt.setupRenderTarget(v);else if(Pt.__hasExternalTextures)Yt.rebindTextures(v,zt.get(v.texture).__webglTexture,zt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let re=v.depthTexture;if(Pt.__boundDepthTexture!==re){if(re!==null&&zt.has(re)&&(v.width!==re.image.width||v.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(v)}}let Nt=v.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(It=!0);let $t=zt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray($t[U])?V=$t[U][Z]:V=$t[U],X=!0):v.samples>0&&Yt.useMultisampledRTT(v)===!1?V=zt.get(v).__webglMultisampledFramebuffer:Array.isArray($t)?V=$t[Z]:V=$t,vt.copy(v.viewport),Rt.copy(v.scissor),Jt=v.scissorTest}else vt.copy(kt).multiplyScalar(St).round(),Rt.copy(ne).multiplyScalar(St).round(),Jt=oe;if(Z!==0&&(V=O),pt.bindFramebuffer(L.FRAMEBUFFER,V)&&pt.drawBuffers(v,V),pt.viewport(vt),pt.scissor(Rt),pt.setScissorTest(Jt),X){let Pt=zt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,Z)}else if(It){let Pt=U;for(let Nt=0;Nt<v.textures.length;Nt++){let $t=zt.get(v.textures[Nt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Nt,$t.__webglTexture,Z,Pt)}}else if(v!==null&&Z!==0){let Pt=zt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,Z)}Y=-1};function xh(v){let U=zt.get(v);return(U.__readFormat!==v.format||U.__readType!==v.type)&&(U.__readFormat=v.format,U.__readType=v.type,U.__formatReadable=Qt.textureFormatReadable(v.format),U.__typeReadable=Qt.textureTypeReadable(v.type)),U}this.readRenderTargetPixels=function(v,U,Z,V,X,It,Ht,Pt=0){if(!(v&&v.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let $t=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Nt);try{let re=v.textures[Pt],xe=re.format,Xt=re.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt);let me=xh(re);if(me.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-V&&Z>=0&&Z<=v.height-X&&L.readPixels(U,Z,V,X,gt.convert(xe),gt.convert(Xt),It)}finally{pt.bindFramebuffer(L.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(v,U,Z,V,X,It,Ht,Pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=zt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(U>=0&&U<=v.width-V&&Z>=0&&Z<=v.height-X){let $t=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Nt);let re=v.textures[Pt],xe=re.format,Xt=re.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt);let me=xh(re);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,It.byteLength,L.STREAM_READ),L.readPixels(U,Z,V,X,gt.convert(xe),gt.convert(Xt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(L.READ_FRAMEBUFFER,$t);let Ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ku(L,Ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,It),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ze),L.deleteSync(Ce),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,Z=0){let V=Math.pow(2,-Z),X=Math.floor(v.image.width*V),It=Math.floor(v.image.height*V),Ht=U!==null?U.x:0,Pt=U!==null?U.y:0;Yt.setTexture2D(v,0),pt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ht,Pt,X,It),pt.unbindTexture()},this.copyTextureToTexture=function(v,U,Z=null,V=null,X=0,It=0){let Ht,Pt,Nt,$t,re,xe,Xt,me,ze,Ce=v.isCompressedTexture?v.mipmaps[It]:v.image;if(Z!==null)Ht=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,$t=Z.min.x,re=Z.min.y,xe=Z.isBox3?Z.min.z:0;else{let Me=Math.pow(2,-X);Ht=Math.floor(v.width*Me),Pt=Math.floor(v.height*Me),v.isDataArrayTexture?Nt=Ce.depth:v.isData3DTexture?Nt=Math.floor(Ce.depth*Me):Nt=1,$t=0,re=0,xe=0}V!==null?(Xt=V.x,me=V.y,ze=V.z):(Xt=0,me=0,ze=0);let Ae=gt.convert(U.format),Qe=gt.convert(U.type),Gt;U.isData3DTexture?(Yt.setTexture3D(U,0),Gt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Yt.setTexture2DArray(U,0),Gt=L.TEXTURE_2D_ARRAY):(Yt.setTexture2D(U,0),Gt=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let hn=pt.getParameter(L.UNPACK_ROW_LENGTH),be=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),Fi=pt.getParameter(L.UNPACK_SKIP_PIXELS),je=pt.getParameter(L.UNPACK_SKIP_ROWS),ha=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Ce.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ce.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),pt.pixelStorei(L.UNPACK_SKIP_ROWS,re),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,xe);let mi=v.isDataArrayTexture||v.isData3DTexture,Oi=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let Me=zt.get(v),Xe=zt.get(U),Cn=zt.get(Me.__renderTarget),Le=zt.get(Xe.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<Nt;Ge++)mi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(v).__webglTexture,X,xe+Ge),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(U).__webglTexture,It,ze+Ge)),L.blitFramebuffer($t,re,$t+Ht,re+Pt,Xt,me,Xt+Ht,me+Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||v.isRenderTargetTexture||zt.has(v)){let Me=zt.get(v),Xe=zt.get(U);pt.bindFramebuffer(L.READ_FRAMEBUFFER,k),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let Cn=0;Cn<Nt;Cn++)mi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,X,xe+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,X),Oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,It,ze+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,It),X!==0?L.blitFramebuffer($t,re,$t+Ht,re+Pt,Xt,me,Xt+Ht,me+Pt,L.COLOR_BUFFER_BIT,L.NEAREST):Oi?L.copyTexSubImage3D(Gt,It,Xt,me,ze+Cn,$t,re,Ht,Pt):L.copyTexSubImage2D(Gt,It,Xt,me,$t,re,Ht,Pt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Oi?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Gt,It,Xt,me,ze,Ht,Pt,Nt,Ae,Qe,Ce.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Gt,It,Xt,me,ze,Ce.width,Ce.height,Nt,Ae,Ce.data):L.texSubImage3D(Gt,It,Xt,me,ze,Ht,Pt,Nt,Ae,Qe,Ce):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,It,Xt,me,Ht,Pt,Ae,Qe,Ce.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,It,Xt,me,Ce.width,Ce.height,Ae,Ce.data):L.texSubImage2D(L.TEXTURE_2D,It,Xt,me,Ht,Pt,Ae,Qe,Ce);pt.pixelStorei(L.UNPACK_ROW_LENGTH,hn),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Fi),pt.pixelStorei(L.UNPACK_SKIP_ROWS,je),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,ha),It===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&L.generateMipmap(Gt),pt.unbindTexture()},this.initRenderTarget=function(v){zt.get(v).__webglFramebuffer===void 0&&Yt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Yt.setTextureCube(v,0):v.isData3DTexture?Yt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Yt.setTexture2DArray(v,0):Yt.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){Q=0,G=0,nt=null,pt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var er=[{n:"setia",path:[[-.7,8.11],[1.31,9.23],[3.29,9.81],[5.6,9.99],[8.08,10.17],[11.21,10.37],[12.7,10.58],[13.77,11.16],[14.35,10.22],[14.68,9.23],[14.68,7.91],[14.31,5.93],[13.98,4.65],[11.38,5.14],[8.57,5.69],[5.6,6.25],[5.27,5.19],[4.86,3.38],[6.43,3.05],[7.09,4.25],[8.98,3.85]],base:[9.92,2.34],block:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],b:[[1.42,-.46,.13,.13,-79,.52,0],[1.56,-.45,.12,.12,-90,.52,0],[1.69,-.44,.14,.12,-90,.52,0],[1.83,-.43,.16,.12,-90,.52,0],[1.96,-.43,.16,.12,-90,.52,0],[2.11,-.43,.17,.14,-90,.52,0],[2.4,-.41,.25,.13,-69,.52,0],[2.53,-.39,.3,.13,-72,.52,0],[2.67,-.37,.34,.13,-72,.52,0],[2.8,-.34,.38,.13,-72,.52,0],[2.93,-.3,.4,.13,-72,.52,0],[3.06,-.26,.4,.13,-72,.52,0],[3.22,-.21,.4,.19,-72,.52,0],[14.04,-.25,.42,.17,-90,.52,0],[14.22,-.24,.43,.17,-85,.52,0],[14.15,.36,.62,.19,-90,.52,0],[14.37,.38,.24,.57,-3,.52,0],[14.82,.39,.52,.21,-90,.52,0],[14.63,.45,.4,.16,-90,.52,0],[14.52,-.27,.41,.17,-84,.52,0],[14.7,-.17,.34,.2,-84,.52,0],[14.99,-.21,.47,.2,-86,.52,0],[15.17,-.19,.32,.16,-90,.52,0],[-.43,.12,.43,.15,-90,.52,0],[-.22,.11,.39,.13,-84,.52,0],[-.08,.13,.4,.13,-85,.52,0],[.05,.14,.39,.13,-86,.52,0],[.18,.15,.4,.13,-86,.52,0],[.32,.16,.39,.13,-86,.52,0],[.45,.17,.39,.13,-86,.52,0],[.58,.18,.39,.13,-84,.52,0],[.77,.2,.4,.23,-84,.52,0],[1.43,.22,.4,.27,-85,.52,0],[1.63,.24,.39,.13,-86,.52,0],[1.77,.26,.39,.13,-86,.52,0],[1.91,.26,.4,.15,-86,.52,0],[2.26,.34,.4,.13,-72,.52,0],[2.39,.39,.42,.13,-72,.52,0],[2.52,.43,.4,.13,-72,.52,0],[2.65,.47,.4,.13,-72,.52,0],[2.78,.51,.4,.13,-72,.52,0],[2.9,.55,.4,.13,-72,.52,0],[3.03,.6,.4,.13,-72,.52,0],[3.16,.64,.4,.13,-72,.52,0],[15.47,.42,.46,.05,-90,.52,0],[15.29,.42,.39,.22,-90,.52,0],[15.08,.44,.16,.39,-3,.52,0],[-.47,.66,.4,.08,-90,.52,0],[-.26,.66,.39,.13,-84,.52,0],[-.12,.67,.4,.13,-85,.52,0],[.01,.68,.39,.13,-84,.52,0],[.15,.69,.39,.14,-85,.52,0],[.28,.7,.39,.13,-86,.52,0],[.41,.71,.4,.13,-86,.52,0],[.55,.72,.39,.13,-86,.52,0],[.72,.74,.4,.21,-85,.52,0],[1.45,.78,.4,.18,-85,.52,0],[1.61,.79,.39,.13,-85,.52,0],[1.74,.8,.39,.14,-85,.52,0],[1.89,.81,.39,.15,-85,.52,0],[2.18,.88,.4,.13,-72,.52,0],[2.31,.93,.4,.13,-72,.52,0],[2.44,.97,.4,.13,-72,.52,0],[2.57,1.02,.4,.13,-72,.52,0],[2.7,1.06,.4,.13,-72,.52,0],[2.82,1.1,.4,.13,-72,.52,0],[2.95,1.14,.4,.13,-72,.52,0],[3.08,1.18,.4,.13,-72,.52,0],[3.21,1.23,.4,.13,-72,.52,0],[3.33,1.27,.4,.13,-72,.52,0],[14.86,1.31,.39,.19,-90,.52,0],[15.05,1.31,.39,.17,-90,.52,0],[15.33,1.31,.39,.17,-90,.52,0],[15.46,1.31,.39,.07,-90,.52,0],[14.38,1.33,.39,.19,-90,.52,0],[14.57,1.33,.39,.17,-90,.52,0],[-.45,1.45,.39,.12,-90,.52,0],[-.32,1.46,.39,.13,-86,.52,0],[-.19,1.47,.39,.13,-85,.52,0],[-.05,1.48,.4,.13,-85,.52,0],[.08,1.49,.4,.13,-87,.52,0],[.21,1.5,.39,.13,-87,.52,0],[.35,1.51,.39,.13,-86,.52,0],[.48,1.52,.39,.13,-86,.52,0],[.63,1.53,.4,.15,-85,.52,0],[1.39,1.58,.39,.13,-86,.52,0],[1.53,1.58,.39,.13,-85,.52,0],[1.67,1.6,.39,.15,-86,.52,0],[2.01,1.7,.4,.13,-72,.52,0],[2.14,1.75,.4,.13,-72,.52,0],[2.27,1.79,.4,.13,-72,.52,0],[2.4,1.83,.4,.13,-72,.52,0],[2.52,1.87,.4,.13,-72,.52,0],[2.65,1.92,.4,.13,-72,.52,0],[2.78,1.96,.4,.13,-72,.52,0],[2.9,2,.4,.13,-72,.52,0],[3.03,2.05,.4,.13,-72,.52,0],[3.16,2.09,.4,.13,-72,.52,0],[3.29,2.13,.4,.13,-72,.52,0],[3.43,2.18,.4,.15,-72,.52,0],[15.43,1.89,.48,.13,-90,.52,0],[15.2,1.93,.19,.48,-13,.52,0],[15.02,1.97,.19,.49,-12,.52,0],[14.74,2.03,.19,.49,-11,.52,0],[14.51,2.07,.28,.51,-12,.52,0],[-.47,1.97,.39,.09,-90,.52,0],[-.35,1.99,.39,.12,-90,.52,0],[-.21,1.99,.39,.13,-86,.52,0],[.06,2.01,.39,.13,-87,.52,0],[-.08,2.02,.38,.13,-86,.52,0],[.32,2.03,.4,.13,-85,.52,0],[.19,2.03,.38,.13,-87,.52,0],[.46,2.04,.4,.13,-85,.52,0],[.6,2.06,.4,.15,-86,.52,0],[1.49,2.12,.42,.13,-85,.52,0],[1.35,2.12,.4,.13,-85,.52,0],[1.62,2.13,.41,.13,-85,.52,0],[1.94,2.24,.4,.13,-72,.52,0],[2.06,2.28,.4,.13,-71,.52,0],[2.19,2.33,.4,.13,-72,.52,0],[2.32,2.37,.4,.13,-72,.52,0],[2.45,2.41,.4,.13,-72,.52,0],[2.58,2.46,.4,.13,-72,.52,0],[2.7,2.5,.4,.13,-72,.52,0],[2.83,2.54,.39,.13,-72,.52,0],[2.96,2.59,.4,.13,-72,.52,0],[3.09,2.62,.41,.13,-72,.52,0],[3.22,2.67,.41,.13,-72,.52,0],[3.34,2.71,.41,.13,-72,.52,0],[3.48,2.75,.41,.15,-72,.52,0],[3.64,2.81,.4,.18,-72,.52,0],[15.39,2.83,.19,.49,-10,.52,0],[15.2,2.86,.19,.49,-11,.52,0],[15.43,3.33,.49,.14,-90,.52,0],[15.28,3.36,.19,.51,-11,.52,0],[-.28,2.82,.39,.13,-86,.52,0],[-.14,2.83,.39,.13,-86,.52,0],[-.01,2.84,.4,.12,-90,.52,0],[.12,2.85,.4,.13,-85,.52,0],[.26,2.86,.39,.13,-85,.52,0],[.4,2.87,.39,.13,-85,.52,0],[.54,2.88,.39,.15,-86,.52,0],[14.94,2.93,.24,.49,-11,.52,0],[14.68,2.97,.27,.49,-10,.52,0],[15.02,3.43,.19,.49,-11,.52,0],[14.83,3.47,.19,.49,-10,.52,0],[1.3,2.94,.4,.13,-84,.52,0],[1.43,2.95,.4,.13,-85,.52,0],[1.57,2.96,.4,.13,-85,.52,0],[1.84,3.06,.4,.13,-72,.52,0],[1.97,3.11,.4,.13,-71,.52,0],[2.09,3.15,.4,.13,-72,.52,0],[2.22,3.2,.4,.13,-72,.52,0],[2.35,3.25,.4,.13,-72,.52,0],[2.48,3.29,.4,.13,-70,.52,0],[2.6,3.33,.4,.13,-71,.52,0],[2.73,3.38,.4,.13,-72,.52,0],[-.04,3.37,.4,.13,-85,.52,0],[.16,3.38,.41,.26,-85,.52,0],[.36,3.4,.4,.13,-85,.52,0],[.51,3.41,.39,.15,-86,.52,0],[-.42,3.48,.44,.19,-90,.52,0],[-.5,3.72,.12,.12,-45,.52,0],[2.97,3.46,.4,.14,-70,.52,0],[3.1,3.5,.4,.13,-70,.52,0],[3.23,3.54,.4,.13,-72,.52,0],[3.36,3.59,.4,.13,-72,.52,0],[3.48,3.63,.4,.13,-72,.52,0],[3.61,3.67,.4,.13,-72,.52,0],[3.76,3.72,.4,.17,-72,.52,0],[1.28,3.48,.35,.23,-72,.52,0],[1.46,3.51,.4,.13,-72,.52,0],[1.59,3.56,.4,.13,-72,.52,0],[1.72,3.6,.4,.13,-72,.52,0],[1.85,3.64,.4,.13,-72,.52,0],[1.98,3.69,.4,.13,-72,.52,0],[2.1,3.73,.4,.13,-72,.52,0],[2.23,3.77,.4,.13,-71,.52,0],[2.36,3.82,.4,.13,-72,.52,0],[2.49,3.86,.4,.13,-70,.52,0],[2.73,3.94,.4,.14,-72,.52,0],[2.87,3.98,.4,.13,-72,.52,0],[3,4.02,.4,.13,-72,.52,0],[3.12,4.07,.4,.13,-72,.52,0],[3.25,4.11,.4,.13,-72,.52,0],[3.38,4.15,.4,.13,-72,.52,0],[3.51,4.2,.4,.13,-71,.52,0],[3.63,4.24,.4,.13,-72,.52,0],[3.76,4.28,.4,.13,-72,.52,0],[3.89,4.33,.4,.13,-72,.52,0],[4.02,4.37,.4,.13,-72,.52,0],[14.92,4.45,.44,.57,-9,.52,0],[15.07,5.04,.34,.63,-9,.52,0],[1.23,4.37,.38,.41,-69,.52,0],[1.5,4.47,.37,.15,-70,.52,0],[1.64,4.52,.37,.14,-70,.52,0],[1.77,4.57,.37,.15,-70,.52,0],[1.91,4.62,.37,.14,-70,.52,0],[2.05,4.67,.37,.15,-71,.52,0],[2.19,4.72,.37,.14,-72,.52,0],[2.33,4.77,.37,.14,-70,.52,0],[2.47,4.82,.37,.15,-70,.52,0],[2.61,4.87,.38,.15,-70,.52,0],[2.75,4.92,.38,.14,-70,.52,0],[2.89,4.97,.38,.15,-70,.52,0],[1.28,4.94,.33,.25,-72,.52,0],[1.48,5.01,.33,.14,-72,.52,0],[1.62,5.05,.33,.14,-72,.52,0],[1.76,5.1,.34,.14,-70,.52,0],[1.89,5.15,.33,.15,-70,.52,0],[2.04,5.2,.33,.14,-72,.52,0],[2.18,5.25,.34,.14,-70,.52,0],[2.31,5.29,.34,.14,-72,.52,0],[2.45,5.34,.33,.14,-72,.52,0],[2.59,5.39,.33,.14,-70,.52,0],[2.74,5.43,.35,.15,-70,.52,0],[15.43,5,.4,.13,-90,.52,0],[3.14,5.06,.33,.15,-72,.52,0],[3.28,5.11,.33,.14,-72,.52,0],[3.42,5.15,.33,.14,-72,.52,0],[3.57,5.2,.33,.14,-72,.52,0],[3.7,5.25,.33,.14,-72,.52,0],[3.84,5.3,.34,.14,-72,.52,0],[3.98,5.34,.34,.14,-72,.52,0],[4.13,5.39,.33,.14,-72,.52,0],[2.98,5.54,.34,.16,-72,.52,0],[3.12,5.58,.34,.14,-73,.52,0],[3.27,5.63,.33,.14,-72,.52,0],[3.41,5.67,.34,.14,-72,.52,0],[3.55,5.72,.33,.14,-72,.52,0],[3.69,5.76,.34,.14,-73,.52,0],[3.83,5.8,.34,.14,-72,.52,0],[3.97,5.85,.34,.14,-72,.52,0],[4.11,5.89,.33,.14,-72,.52,0],[4.25,5.94,.34,.14,-72,.52,0],[.91,5.87,.33,.14,-63,.52,0],[1.04,5.93,.33,.14,-63,.52,0],[1.17,6,.33,.14,-63,.52,0],[1.3,6.07,.33,.14,-63,.52,0],[1.44,6.13,.33,.14,-63,.52,0],[1.57,6.2,.33,.14,-63,.52,0],[1.7,6.26,.33,.14,-63,.52,0],[1.83,6.33,.33,.14,-63,.52,0],[1.96,6.4,.33,.14,-63,.52,0],[2.1,6.46,.33,.14,-63,.52,0],[2.23,6.53,.33,.14,-63,.52,0],[15.44,6.16,.53,.1,-90,.52,0],[.51,6.36,.52,.25,-63,.52,0],[.73,6.37,.33,.14,-63,.52,0],[.87,6.43,.33,.14,-63,.52,0],[1,6.5,.33,.14,-63,.52,0],[1.13,6.56,.33,.14,-63,.52,0],[1.26,6.63,.33,.14,-63,.52,0],[1.4,6.69,.33,.14,-63,.52,0],[1.53,6.76,.33,.14,-63,.52,0],[1.66,6.82,.33,.14,-63,.52,0],[1.8,6.89,.33,.14,-65,.52,0],[1.93,6.95,.34,.14,-65,.52,0],[2.06,7.02,.33,.14,-63,.52,0],[15.1,6.38,.18,.26,-90,.52,0],[-.47,6.58,.17,.09,-90,.52,0],[-.44,6.73,.32,.13,-53,.52,0],[-.35,6.82,.34,.13,-52,.52,0],[-.21,6.94,.34,.23,-52,.52,0],[2.64,6.66,.34,.14,-74,.52,0],[2.79,6.7,.34,.14,-75,.52,0],[2.93,6.73,.34,.14,-74,.52,0],[3.07,6.77,.34,.14,-75,.52,0],[3.21,6.81,.33,.14,-76,.52,0],[3.36,6.85,.34,.14,-75,.52,0],[3.5,6.89,.34,.14,-74,.52,0],[3.64,6.93,.33,.14,-75,.52,0],[3.78,6.97,.34,.15,-75,.52,0],[3.92,7.01,.34,.15,-75,.52,0],[4.07,7.05,.34,.14,-74,.52,0],[.16,7.12,.36,.14,-63,.52,0],[.28,7.18,.36,.13,-63,.52,0],[.4,7.24,.36,.14,-63,.52,0],[.52,7.3,.36,.13,-63,.52,0],[.65,7.36,.36,.13,-63,.52,0],[.77,7.42,.35,.13,-63,.52,0],[.89,7.49,.35,.14,-63,.52,0],[1.01,7.55,.35,.13,-63,.52,0],[1.14,7.61,.35,.13,-63,.52,0],[1.26,7.67,.35,.13,-63,.52,0],[1.38,7.73,.35,.14,-63,.52,0],[1.5,7.79,.36,.13,-63,.52,0],[1.62,7.85,.35,.14,-63,.52,0],[1.74,7.92,.36,.13,-63,.52,0],[2.55,7.18,.33,.14,-76,.52,0],[2.69,7.22,.34,.14,-76,.52,0],[2.83,7.26,.33,.14,-76,.52,0],[2.98,7.3,.34,.14,-75,.52,0],[3.12,7.34,.33,.15,-75,.52,0],[3.27,7.37,.35,.14,-76,.52,0],[3.41,7.41,.35,.14,-76,.52,0],[3.55,7.44,.35,.14,-75,.52,0],[3.69,7.49,.33,.14,-75,.52,0],[3.84,7.52,.34,.14,-75,.52,0],[3.98,7.56,.34,.14,-76,.52,0],[-.1,7.53,.31,.13,-63,.52,0],[.02,7.58,.31,.13,-63,.52,0],[.14,7.65,.31,.13,-63,.52,0],[.26,7.7,.31,.13,-63,.52,0],[.39,7.77,.31,.13,-63,.52,0],[.51,7.83,.31,.13,-63,.52,0],[.63,7.89,.31,.13,-63,.52,0],[.75,7.95,.31,.13,-63,.52,0],[.88,8.01,.31,.13,-63,.52,0],[1,8.07,.31,.13,-63,.52,0],[1.12,8.14,.31,.13,-63,.52,0],[1.24,8.19,.31,.13,-63,.52,0],[1.37,8.26,.31,.13,-63,.52,0],[1.49,8.31,.31,.13,-63,.52,0],[1.61,8.37,.31,.14,-63,.52,0],[2.17,8.06,.34,.14,-75,.52,0],[2.3,8.1,.33,.13,-76,.52,0],[2.43,8.13,.34,.14,-73,.52,0],[2.57,8.17,.34,.14,-74,.52,0],[2.7,8.2,.34,.13,-76,.52,0],[2.83,8.24,.34,.14,-74,.52,0],[2.96,8.27,.34,.13,-76,.52,0],[3.09,8.31,.34,.13,-76,.52,0],[3.23,8.34,.33,.13,-75,.52,0],[3.36,8.38,.34,.13,-76,.52,0],[3.49,8.41,.33,.13,-76,.52,0],[3.62,8.45,.34,.13,-76,.52,0],[3.82,8.5,.34,.27,-75,.52,0],[2.02,8.53,.31,.14,-74,.52,0],[2.15,8.56,.31,.13,-76,.52,0],[2.28,8.6,.3,.13,-76,.52,0],[2.42,8.63,.31,.13,-76,.52,0],[2.55,8.67,.31,.14,-75,.52,0],[2.68,8.7,.31,.13,-75,.52,0],[2.81,8.73,.31,.14,-75,.52,0],[2.94,8.77,.31,.13,-74,.52,0],[3.08,8.8,.31,.13,-76,.52,0],[3.21,8.84,.31,.13,-76,.52,0],[3.34,8.87,.31,.13,-74,.52,0],[3.47,8.91,.31,.14,-74,.52,0],[3.66,8.96,.31,.26,-73,.52,0],[-.16,10.72,1.39,.44,-46,1.6,2],[14.95,11.39,.12,.11,-90,.52,0],[15.08,11.39,.12,.11,-90,.52,0],[15.19,11.39,.12,.11,-90,.52,0],[15.32,11.39,.12,.09,-90,.52,0],[15.44,11.39,.12,.11,-90,.52,0],[5.22,1.59,2.76,.56,79,.95,1],[5.97,1.46,2.92,.56,80,.95,1],[5.8,4.32,1.78,.49,77,.95,1],[6.5,4.2,1.93,.53,78,.95,1],[6.34,5.53,1.37,.46,-12,.95,1],[7.45,.08,2.19,.45,-11,.95,1],[9.56,-.36,1.92,.45,-11,.95,1],[7.54,.9,1.94,.49,-12,.95,1],[9.71,.45,2.12,.49,-11,.95,1],[7.21,2.77,2.14,.46,79,.95,1],[7.95,2.72,2.25,.46,79,.95,1],[11.43,.68,2.23,.56,80,.95,1],[12.18,.61,2.27,.53,78,.95,1],[11.94,3.09,1.93,.46,79,.95,1],[12.7,2.95,2.01,.53,76,.95,1],[8.24,4.37,1.95,.49,-12,.95,1],[10.42,3.91,2.02,.53,-12,.95,1],[8.42,5.17,2.1,.53,-10,.95,1],[10.61,4.74,2.07,.53,-11,.95,1],[12.56,4.28,1.23,.53,-11,.95,1],[2.14,10.49,1.11,.4,-10,.95,1]],p:[[.52,2,.06,-.5,.9,-.45,.9,-.5],[.52,2,15.22,4.17,15.35,4.6,15.48,4.58,15.48,4.22,15.38,4.15],[.52,2,-.5,7.1,-.5,7.52,-.38,7.55,-.25,7.25],[1.6,2,-.5,9.03,-.48,9.45,.28,9.84,.57,9.92,.65,9.63,.26,9.63,.19,9.35],[1.25,1,8.65,1.31,10.19,1.12,10.88,1.35,11.08,3.05,10.39,3.38,9.23,3.54]],t:[6.53,7.48,10.45,9.55,7.88,8.44,10.14,9.15,13.95,9.83,9.61,6.38,7.93,8.13,13.78,8.82,11.41,7.81,8.47,8.9,11.89,9.64,11.62,7.99,9.51,7.76,13.16,9.73,.29,4.1,2.42,3.56,11.56,7.53,7.5,8.54,5.55,8.14,9.26,8.32,11,9.43,14.89,5.83,5.31,7.63,7.88,7.37,12.14,8.49,7.07,7.38,10.02,7.7,12.22,9.81,8.65,9.07,9,8.08,11.67,6.25,5.65,6.58,3.18,10.65,8.44,7.19,14.39,9.17,8.09,7.32,12.65,9.64,5.65,7.52,10.96,8.03,12.22,8.06,8.94,5.9,14.05,9.53,5.82,7.27,9.38,8.56,6.23,7.53,12.22,7.01,.65,4.28,2.39,2.14,-.14,9.05,12.2,9.2,6.69,7.83,13.12,7.83,-.02,5.87,7.5,8.87,10.34,8.92,8.34,7.88,10.3,6.39,6.11,9.17,10.32,7.98,10.17,5.7,12.96,7.37,11.01,5.97,.49,5.14,11.36,5.44,10.67,9.28,8.23,9.13,3.74,10.3,11.03,9.91,6.21,6.53,13.88,5.88,5.06,9.55,14,10.19,13.29,8.41,10.11,5.9,7.17,8.37,11.11,8.56,11.39,8.57,7.27,7.53,11.81,5.82,7.19,6.26,8.26,7.66,12.28,6.33,8.77,8.09,4.46,10.52,9.07,7.9,12.43,7.02,14.84,4.93,7.91,6.03,15.24,2.52,12.7,6.26,6.92,9.26,9.36,9,8.16,8.42,8.47,7.62,13.19,7.25,5.57,6.94,13.55,5.11,13.31,6.63,12.73,8.98,8.74,6.91,12.93,7.85,8.46,6.99,8.16,6.51,-.29,5.29,10.35,9.89,10.8,5.64,5.67,7.85,12.14,6.71,10.54,6.39,11.69,8.59,13.64,9.18,.09,6.91,5.01,9.2,13.83,8.59,11.87,8.44,6.06,7.37,11.56,5.29,12.91,8.87,13.45,-.19,13.06,7.57,12.86,8.61,12.55,7.43,10.04,8.09,5.93,8.87,7.53,7.86,7.63,9.59,6.48,8.39,12.7,6.68,12.78,8.41,9.61,8.29,12.55,5.22,13.52,9.58,14.1,1.22,13.65,4.86,11.28,5.65,5.78,9.12,10.09,6.21,12.1,5.78,13.77,5.06,-.42,5.55,10.73,9.84,13.78,9.64,11.36,6.28,9.79,7.73,15.35,-.27,13.75,7.9,6.63,9.51,5.88,9.45,6.72,8.62,13.09,5.62,10.96,9]},{n:"seri",path:[[11.41,-.7],[13.36,.49],[14.54,1.23],[14.54,2.47],[14.1,3.46],[13.19,5.19],[12.78,7.25],[12.5,9.4],[12.27,10.91],[11.05,11.05],[8.74,10.77],[6.26,10.63],[3.33,10.47],[3.36,8.9],[3.46,7.58],[3.49,6.59],[3.82,6.26],[4.86,6.23],[4.86,5.01],[3.29,4.89],[2.8,5.14],[2.16,5.93],[2.02,7.91],[1.97,10.06],[1.48,10.55]],base:[.41,10.06],block:[[10,1],[0,9],[1,9],[0,10]],b:[[13.03,-.47,.09,.14,-90,.52,0],[13.17,-.46,.18,.14,-63,.52,0],[13.31,-.42,.25,.14,-63,.52,0],[13.44,-.39,.33,.13,-61,.52,0],[13.56,-.33,.33,.13,-61,.52,0],[13.68,-.26,.33,.13,-63,.52,0],[13.8,-.2,.33,.13,-60,.52,0],[14.22,-.46,.17,.13,-63,.52,0],[14.35,-.42,.25,.13,-60,.52,0],[14.49,-.39,.32,.13,-61,.52,0],[14.61,-.33,.33,.13,-62,.52,0],[14.73,-.27,.33,.13,-61,.52,0],[14.85,-.2,.33,.13,-61,.52,0],[14.97,-.14,.33,.13,-63,.52,0],[14.02,-.07,.33,.13,-63,.52,0],[14.14,-.01,.33,.13,-61,.52,0],[14.26,.05,.33,.13,-62,.52,0],[14.37,.12,.33,.13,-62,.52,0],[14.49,.18,.33,.13,-61,.52,0],[14.61,.25,.33,.13,-61,.52,0],[14.73,.31,.33,.13,-61,.52,0],[9.09,2.44,.39,.13,-63,.52,0],[9.21,2.51,.39,.13,-63,.52,0],[9.33,2.57,.39,.13,-62,.52,0],[9.45,2.63,.4,.13,-62,.52,0],[9.56,2.69,.39,.13,-62,.52,0],[9.68,2.75,.39,.13,-63,.52,0],[9.8,2.82,.39,.13,-63,.52,0],[9.92,2.88,.39,.13,-63,.52,0],[10.04,2.94,.39,.13,-63,.52,0],[10.16,3,.39,.13,-62,.52,0],[10.72,2.72,.39,.2,-62,.52,0],[10.87,2.81,.39,.13,-63,.52,0],[10.98,2.87,.41,.13,-63,.52,0],[11.1,2.93,.39,.13,-62,.52,0],[11.22,2.99,.4,.13,-62,.52,0],[11.34,3.05,.39,.13,-62,.52,0],[11.46,3.12,.39,.13,-63,.52,0],[11.58,3.18,.39,.13,-63,.52,0],[11.74,3.26,.4,.22,-62,.52,0],[10.51,3.2,.39,.13,-62,.52,0],[10.63,3.26,.39,.13,-63,.52,0],[10.75,3.32,.4,.13,-62,.52,0],[10.87,3.39,.39,.13,-63,.52,0],[10.99,3.45,.39,.13,-63,.52,0],[11.1,3.51,.39,.13,-63,.52,0],[11.22,3.57,.39,.13,-62,.52,0],[11.34,3.64,.39,.13,-62,.52,0],[11.5,3.72,.39,.22,-63,.52,0],[9.18,3.4,.24,.39,-81,.52,0],[9.15,3.59,.13,.39,-82,.52,0],[9.14,3.72,.13,.4,-82,.52,0],[9.12,3.85,.13,.4,-82,.52,0],[9.1,3.99,.13,.4,-81,.52,0],[9.08,4.12,.13,.39,-82,.52,0],[9.06,4.26,.13,.4,-81,.52,0],[9.04,4.39,.13,.39,-81,.52,0],[9.02,4.52,.13,.39,-81,.52,0],[9,4.65,.13,.39,-82,.52,0],[8.98,4.81,.18,.4,-81,.52,0],[12.4,3.51,.22,.39,-63,.52,0],[12.31,3.67,.13,.39,-62,.52,0],[12.25,3.79,.13,.4,-62,.52,0],[12.19,3.91,.13,.39,-62,.52,0],[12.12,4.03,.13,.39,-63,.52,0],[12.06,4.15,.13,.39,-63,.52,0],[12,4.26,.13,.39,-63,.52,0],[11.94,4.38,.13,.39,-62,.52,0],[15.15,3.76,.38,.13,-72,.52,0],[15.28,3.8,.39,.13,-73,.52,0],[15.41,3.83,.37,.13,-73,.52,0],[15.46,3.95,.21,.07,-90,.52,0],[9.64,3.72,.25,.39,-82,.52,0],[9.62,3.91,.13,.39,-82,.52,0],[9.6,4.05,.13,.39,-82,.52,0],[9.58,4.18,.13,.39,-82,.52,0],[9.57,4.32,.13,.38,-82,.52,0],[9.55,4.45,.13,.39,-82,.52,0],[9.53,4.58,.13,.39,-82,.52,0],[9.51,4.71,.13,.39,-83,.52,0],[9.5,4.85,.13,.39,-83,.52,0],[12.91,3.79,.26,.4,-63,.52,0],[12.82,3.96,.13,.4,-62,.52,0],[12.76,4.08,.13,.4,-62,.52,0],[12.69,4.2,.14,.4,-63,.52,0],[12.63,4.32,.13,.4,-61,.52,0],[12.57,4.44,.13,.4,-62,.52,0],[12.5,4.55,.13,.4,-62,.52,0],[12.44,4.67,.13,.4,-62,.52,0],[14.86,4.26,.38,.13,-73,.52,0],[14.99,4.29,.38,.13,-73,.52,0],[15.12,4.34,.37,.13,-72,.52,0],[15.25,4.38,.37,.13,-72,.52,0],[15.38,4.42,.38,.13,-73,.52,0],[15.45,4.49,.31,.09,-90,.52,0],[11.86,4.64,.18,.39,-80,.52,0],[11.82,4.86,.25,.39,-81,.52,0],[14.41,4.92,.38,.33,-73,.52,0],[14.64,4.99,.38,.13,-73,.52,0],[14.77,5.03,.38,.13,-72,.52,0],[14.89,5.07,.38,.13,-73,.52,0],[15.02,5.11,.38,.13,-73,.52,0],[15.15,5.15,.38,.13,-73,.52,0],[15.28,5.18,.37,.13,-72,.52,0],[15.4,5.23,.37,.13,-73,.52,0],[15.47,5.34,.19,.06,-90,.52,0],[3.48,5.31,.38,.13,-87,.52,0],[3.62,5.32,.39,.12,-90,.52,0],[3.76,5.32,.39,.12,-90,.52,0],[3.89,5.32,.39,.12,-90,.52,0],[4.02,5.33,.39,.12,-85,.52,0],[4.15,5.34,.39,.12,-90,.52,0],[4.28,5.34,.39,.12,-90,.52,0],[4.42,5.34,.39,.11,-90,.52,0],[4.56,5.34,.39,.12,-90,.52,0],[4.69,5.35,.38,.13,-87,.52,0],[4.98,5.36,.37,.12,-90,.52,0],[5.11,5.36,.37,.12,-90,.52,0],[5.21,5.38,.42,.19,-85,.52,0],[5.37,5.37,.39,.12,-90,.52,0],[5.5,5.38,.37,.12,-90,.52,0],[5.64,5.38,.37,.12,-90,.52,0],[5.77,5.39,.41,.13,-87,.52,0],[5.91,5.4,.41,.13,-87,.52,0],[6.05,5.39,.39,.12,-90,.52,0],[6.18,5.4,.37,.12,-90,.52,0],[6.31,5.41,.39,.12,-90,.52,0],[6.44,5.41,.4,.12,-90,.52,0],[6.58,5.41,.4,.12,-90,.52,0],[14.23,5.45,.37,.13,-72,.52,0],[14.35,5.49,.37,.13,-73,.52,0],[14.48,5.53,.38,.13,-73,.52,0],[14.61,5.57,.38,.13,-73,.52,0],[14.74,5.61,.38,.13,-73,.52,0],[14.87,5.65,.38,.13,-73,.52,0],[15,5.69,.38,.13,-73,.52,0],[15.12,5.73,.38,.13,-73,.52,0],[15.25,5.77,.37,.13,-72,.52,0],[15.38,5.81,.37,.13,-73,.52,0],[8.59,5.48,.37,.19,-90,.52,0],[8.75,5.49,.39,.12,-90,.52,0],[8.89,5.49,.39,.12,-90,.52,0],[9.03,5.49,.39,.12,-90,.52,0],[9.17,5.5,.37,.12,-90,.52,0],[9.3,5.5,.39,.12,-90,.52,0],[9.43,5.5,.39,.12,-90,.52,0],[9.56,5.5,.35,.12,-90,.52,0],[9.82,5.51,.38,.13,-87,.52,0],[9.96,5.51,.37,.12,-90,.52,0],[10.09,5.53,.4,.12,-90,.52,0],[10.22,5.52,.39,.12,-90,.52,0],[10.35,5.52,.39,.12,-90,.52,0],[10.49,5.54,.39,.12,-90,.52,0],[10.62,5.54,.39,.12,-90,.52,0],[10.77,5.54,.39,.12,-90,.52,0],[10.94,5.55,.37,.21,-90,.52,0],[3.13,5.46,.13,.39,-45,.52,0],[3.03,5.55,.13,.4,-43,.52,0],[2.93,5.64,.13,.39,-45,.52,0],[2.84,5.74,.13,.39,-43,.52,0],[2.73,5.83,.13,.39,-45,.52,0],[7.31,5.37,.12,.37,-90,.52,0],[7.3,5.5,.12,.39,-90,.52,0],[7.3,5.64,.12,.39,-90,.52,0],[7.3,5.77,.13,.39,-87,.52,0],[7.4,5.92,.12,.16,-90,.52,0],[7.29,6.05,.12,.37,-90,.52,0],[7.42,6.18,.12,.12,-90,.52,0],[7.29,6.3,.14,.39,-90,.52,0],[7.29,6.44,.12,.39,-90,.52,0],[7.28,6.58,.12,.37,-90,.52,0],[7.28,6.71,.12,.37,-90,.52,0],[7.27,6.85,.11,.39,-90,.52,0],[7.27,6.99,.12,.39,-90,.52,0],[7.27,7.12,.12,.39,-90,.52,0],[7.85,5.39,.12,.37,-90,.52,0],[7.85,5.52,.12,.39,-90,.52,0],[7.85,5.65,.12,.39,-90,.52,0],[7.85,5.79,.12,.39,-87,.52,0],[7.85,5.92,.11,.39,-90,.52,0],[7.83,6.06,.12,.39,-90,.52,0],[7.83,6.2,.12,.39,-90,.52,0],[7.83,6.33,.12,.39,-90,.52,0],[7.83,6.46,.12,.39,-90,.52,0],[7.82,6.59,.12,.37,-90,.52,0],[7.81,6.72,.12,.39,-90,.52,0],[7.82,6.86,.13,.39,-87,.52,0],[7.81,7,.13,.39,-87,.52,0],[7.81,7.14,.12,.39,-90,.52,0],[11.68,5.6,.22,.4,-77,.52,0],[11.64,5.77,.13,.39,-78,.52,0],[11.62,5.9,.13,.4,-77,.52,0],[11.59,6.03,.13,.39,-76,.52,0],[11.56,6.16,.13,.4,-79,.52,0],[11.53,6.29,.13,.39,-77,.52,0],[11.5,6.43,.13,.39,-79,.52,0],[12.21,5.59,.16,.4,-80,.52,0],[12.18,5.74,.13,.4,-79,.52,0],[12.15,5.87,.13,.39,-79,.52,0],[12.13,6,.13,.4,-79,.52,0],[12.1,6.13,.13,.39,-79,.52,0],[12.08,6.26,.13,.39,-78,.52,0],[12.05,6.39,.13,.4,-79,.52,0],[12.02,6.53,.13,.39,-79,.52,0],[3.73,5.85,.39,.13,-87,.52,0],[3.86,5.85,.39,.13,-87,.52,0],[4,5.85,.39,.12,-90,.52,0],[4.14,5.85,.39,.12,-90,.52,0],[4.27,5.86,.37,.12,-90,.52,0],[4.4,5.86,.37,.12,-90,.52,0],[4.53,5.87,.39,.12,-90,.52,0],[4.67,5.87,.39,.11,-90,.52,0],[4.94,5.88,.39,.12,-90,.52,0],[5.08,5.89,.37,.12,-90,.52,0],[5.21,5.89,.38,.13,-87,.52,0],[5.36,5.9,.39,.12,-90,.52,0],[5.49,5.9,.39,.12,-90,.52,0],[5.62,5.9,.39,.12,-90,.52,0],[5.75,5.9,.39,.12,-86,.52,0],[5.88,5.92,.39,.12,-90,.52,0],[6.02,5.92,.39,.12,-90,.52,0],[6.15,5.92,.39,.12,-90,.52,0],[6.29,5.92,.38,.13,-87,.52,0],[6.42,5.92,.38,.13,-87,.52,0],[6.56,5.81,.14,.12,-90,.52,0],[6.56,6.07,.14,.16,-90,.52,0],[8.58,5.97,.34,.2,-87,.52,0],[8.74,6,.39,.12,-90,.52,0],[8.87,6,.39,.12,-90,.52,0],[9,6.01,.37,.12,-90,.52,0],[9.15,6.02,.39,.12,-90,.52,0],[9.28,6.02,.39,.12,-90,.52,0],[9.41,6.02,.37,.12,-90,.52,0],[9.55,6.02,.37,.12,-90,.52,0],[9.83,6.03,.39,.12,-90,.52,0],[9.96,6.03,.39,.12,-90,.52,0],[10.09,6.05,.39,.12,-90,.52,0],[10.22,6.05,.39,.12,-90,.52,0],[10.35,6.05,.39,.12,-90,.52,0],[10.5,6.06,.37,.12,-90,.52,0],[10.63,6.06,.37,.12,-90,.52,0],[10.82,6.06,.39,.22,-90,.52,0],[3.32,6,.13,.39,-43,.52,0],[3.22,6.09,.13,.4,-45,.52,0],[14.01,6.22,.38,.13,-73,.52,0],[14.14,6.26,.37,.13,-73,.52,0],[14.27,6.3,.38,.13,-73,.52,0],[14.4,6.34,.38,.13,-73,.52,0],[14.52,6.38,.38,.13,-73,.52,0],[14.65,6.42,.38,.13,-73,.52,0],[14.78,6.45,.37,.13,-73,.52,0],[14.91,6.5,.38,.13,-73,.52,0],[15.04,6.53,.38,.14,-73,.52,0],[15.17,6.58,.38,.14,-73,.52,0],[2.54,6.22,.13,.39,-87,.52,0],[2.54,6.36,.12,.39,-90,.52,0],[2.54,6.49,.12,.39,-90,.52,0],[2.53,6.63,.12,.37,-90,.52,0],[2.53,6.76,.12,.37,-90,.52,0],[2.52,6.89,.12,.39,-90,.52,0],[2.52,7.02,.12,.39,-90,.52,0],[2.52,7.16,.11,.39,-90,.52,0],[2.53,7.29,.11,.4,-90,.52,0],[2.5,7.43,.12,.39,-90,.52,0],[2.5,7.57,.12,.39,-90,.52,0],[2.51,7.7,.12,.4,-90,.52,0],[2.49,7.83,.12,.37,-90,.52,0],[3.05,6.51,.12,.39,-90,.52,0],[3.05,6.63,.11,.39,-90,.52,0],[3.05,6.77,.12,.39,-90,.52,0],[3.05,6.91,.12,.39,-90,.52,0],[3.04,7.04,.12,.37,-90,.52,0],[3.03,7.17,.12,.39,-90,.52,0],[3.03,7.31,.11,.39,-90,.52,0],[3.03,7.44,.13,.39,-87,.52,0],[3.03,7.58,.13,.39,-87,.52,0],[3.01,7.71,.12,.39,-90,.52,0],[3.01,7.85,.12,.39,-90,.52,0],[15.41,6.65,.37,.14,-73,.52,0],[15.47,6.77,.19,.06,-90,.52,0],[3.84,6.68,.39,.12,-90,.52,0],[3.97,6.68,.39,.12,-90,.52,0],[4.1,6.68,.39,.12,-90,.52,0],[4.24,6.69,.39,.13,-87,.52,0],[4.38,6.69,.39,.13,-87,.52,0],[4.51,6.69,.39,.12,-90,.52,0],[4.65,6.69,.39,.12,-90,.52,0],[4.78,6.7,.37,.12,-90,.52,0],[4.91,6.7,.37,.12,-90,.52,0],[5.04,6.71,.39,.12,-90,.52,0],[5.34,6.72,.37,.12,-90,.52,0],[5.47,6.72,.37,.12,-90,.52,0],[5.6,6.72,.39,.12,-90,.52,0],[5.74,6.72,.39,.12,-90,.52,0],[5.88,6.72,.39,.11,-90,.52,0],[6.02,6.73,.37,.12,-90,.52,0],[6.15,6.74,.39,.12,-90,.52,0],[6.28,6.74,.39,.12,-90,.52,0],[6.41,6.74,.39,.12,-90,.52,0],[6.54,6.74,.39,.12,-90,.52,0],[13.98,6.77,.37,.13,-72,.52,0],[14.11,6.8,.38,.13,-73,.52,0],[14.24,6.85,.37,.13,-73,.52,0],[14.37,6.88,.37,.13,-72,.52,0],[14.5,6.92,.37,.13,-72,.52,0],[14.62,6.97,.38,.13,-73,.52,0],[14.75,7,.38,.13,-73,.52,0],[14.88,7.04,.37,.13,-72,.52,0],[15.01,7.08,.37,.13,-72,.52,0],[8.56,6.81,.39,.19,-90,.52,0],[8.72,6.82,.39,.12,-90,.52,0],[8.85,6.82,.39,.12,-90,.52,0],[8.99,6.82,.39,.13,-87,.52,0],[9.13,6.83,.39,.13,-86,.52,0],[9.26,6.83,.37,.12,-90,.52,0],[9.4,6.84,.39,.12,-90,.52,0],[9.53,6.84,.39,.12,-90,.52,0],[11.46,6.7,.13,.39,-77,.52,0],[11.43,6.83,.13,.4,-77,.52,0],[11.4,6.96,.13,.39,-79,.52,0],[11.37,7.09,.13,.4,-78,.52,0],[11.34,7.22,.13,.39,-77,.52,0],[11.29,7.47,.37,.4,-77,.52,0],[9.79,6.86,.39,.12,-90,.52,0],[9.92,6.86,.39,.12,-90,.52,0],[10.06,6.86,.39,.12,-90,.52,0],[10.19,6.86,.39,.12,-90,.52,0],[10.32,6.86,.37,.12,-90,.52,0],[10.45,6.87,.39,.12,-90,.52,0],[10.63,6.87,.39,.22,-90,.52,0],[11.95,6.81,.13,.39,-79,.52,0],[11.93,6.94,.13,.4,-79,.52,0],[11.9,7.07,.13,.39,-77,.52,0],[11.87,7.2,.13,.4,-77,.52,0],[11.84,7.33,.13,.41,-77,.52,0],[11.81,7.5,.21,.39,-78,.52,0],[15.26,7.16,.37,.13,-73,.52,0],[15.38,7.19,.38,.13,-73,.52,0],[15.45,7.28,.27,.09,-90,.52,0],[3.82,7.2,.39,.12,-90,.52,0],[3.95,7.2,.39,.12,-90,.52,0],[4.09,7.21,.37,.11,-90,.52,0],[4.23,7.21,.37,.12,-90,.52,0],[4.37,7.22,.39,.12,-90,.52,0],[4.5,7.22,.39,.12,-90,.52,0],[4.63,7.23,.37,.12,-90,.52,0],[4.76,7.23,.37,.12,-90,.52,0],[4.89,7.23,.37,.12,-90,.52,0],[5.03,7.24,.39,.12,-90,.52,0],[5.32,7.24,.37,.12,-90,.52,0],[5.45,7.24,.37,.12,-90,.52,0],[5.59,7.25,.39,.12,-90,.52,0],[5.72,7.25,.39,.12,-90,.52,0],[5.85,7.25,.39,.12,-90,.52,0],[5.98,7.25,.39,.12,-90,.52,0],[6.13,7.27,.39,.12,-90,.52,0],[6.26,7.27,.39,.12,-90,.52,0],[6.39,7.27,.39,.12,-90,.52,0],[6.53,7.27,.39,.12,-90,.52,0],[8.54,7.34,.37,.19,-90,.52,0],[8.72,7.35,.39,.12,-90,.52,0],[8.85,7.35,.39,.12,-90,.52,0],[8.98,7.36,.37,.12,-90,.52,0],[9.12,7.36,.37,.12,-90,.52,0],[9.25,7.37,.39,.12,-90,.52,0],[9.38,7.37,.39,.12,-90,.52,0],[9.51,7.37,.39,.12,-90,.52,0],[9.78,7.37,.39,.12,-90,.52,0],[9.91,7.38,.37,.12,-90,.52,0],[10.04,7.38,.39,.12,-90,.52,0],[10.17,7.38,.39,.12,-90,.52,0],[10.31,7.39,.39,.12,-87,.52,0],[10.49,7.39,.37,.21,-90,.52,0],[7.29,7.42,.19,.42,-86,.52,0],[7.28,7.52,.12,.38,-87,.52,0],[7.28,7.66,.11,.37,-90,.52,0],[7.29,7.8,.12,.39,-90,.52,0],[7.27,7.93,.12,.39,-90,.52,0],[7.28,8.06,.12,.41,-86,.52,0],[7.27,8.19,.12,.39,-90,.52,0],[7.27,8.32,.12,.39,-90,.52,0],[7.25,8.46,.12,.39,-90,.52,0],[7.26,8.6,.14,.41,-86,.52,0],[7.25,8.74,.12,.39,-90,.52,0],[7.25,8.94,.26,.39,-90,.52,0],[7.8,7.4,.12,.39,-90,.52,0],[7.8,7.53,.12,.39,-90,.52,0],[7.8,7.66,.12,.39,-90,.52,0],[7.79,7.81,.11,.37,-90,.52,0],[7.78,7.95,.12,.39,-90,.52,0],[7.78,8.08,.12,.39,-90,.52,0],[7.78,8.21,.12,.39,-90,.52,0],[7.78,8.34,.12,.39,-90,.52,0],[7.78,8.47,.12,.39,-90,.52,0],[7.76,8.61,.12,.39,-90,.52,0],[7.76,8.74,.12,.39,-90,.52,0],[7.76,8.88,.11,.39,-90,.52,0],[7.76,9.02,.12,.39,-90,.52,0],[13.86,7.56,.38,.14,-73,.52,0],[13.99,7.6,.38,.14,-73,.52,0],[14.13,7.64,.38,.13,-73,.52,0],[14.25,7.68,.37,.13,-73,.52,0],[14.38,7.72,.38,.13,-73,.52,0],[14.51,7.76,.38,.13,-73,.52,0],[14.64,7.8,.38,.13,-72,.52,0],[14.76,7.84,.38,.13,-73,.52,0],[14.89,7.88,.38,.13,-73,.52,0],[15.02,7.92,.38,.13,-72,.52,0],[15.15,7.96,.37,.13,-72,.52,0],[15.28,8,.38,.13,-73,.52,0],[5.31,8.06,.39,.11,-90,.52,0],[5.45,8.07,.37,.12,-90,.52,0],[5.59,8.07,.37,.12,-90,.52,0],[5.72,8.08,.39,.12,-90,.52,0],[5.85,8.08,.39,.12,-90,.52,0],[5.98,8.08,.39,.12,-90,.52,0],[6.11,8.08,.39,.12,-90,.52,0],[6.25,8.09,.37,.12,-90,.52,0],[6.38,8.09,.39,.12,-90,.52,0],[6.52,8.09,.39,.11,-90,.52,0],[13.7,8.07,.37,.14,-73,.52,0],[13.83,8.11,.39,.14,-73,.52,0],[13.96,8.16,.38,.13,-73,.52,0],[14.09,8.19,.38,.13,-73,.52,0],[14.22,8.23,.38,.13,-73,.52,0],[14.35,8.27,.38,.13,-73,.52,0],[14.47,8.31,.38,.13,-73,.52,0],[14.6,8.35,.38,.13,-73,.52,0],[14.73,8.39,.38,.13,-73,.52,0],[14.86,8.43,.38,.13,-73,.52,0],[14.99,8.47,.38,.13,-73,.52,0],[15.12,8.51,.38,.13,-73,.52,0],[2.45,8.16,.12,.39,-90,.52,0],[2.45,8.31,.12,.39,-90,.52,0],[2.44,8.44,.12,.39,-90,.52,0],[2.44,8.57,.12,.39,-90,.52,0],[2.44,8.7,.12,.39,-90,.52,0],[2.44,8.84,.12,.39,-90,.52,0],[2.43,8.97,.12,.37,-90,.52,0],[2.43,9.1,.12,.37,-90,.52,0],[2.43,9.24,.13,.38,-87,.52,0],[2.42,9.38,.13,.39,-87,.52,0],[2.42,9.51,.12,.39,-90,.52,0],[2.41,9.64,.12,.37,-90,.52,0],[2.41,9.78,.12,.37,-90,.52,0],[2.4,9.91,.12,.39,-90,.52,0],[3,8.18,.12,.39,-90,.52,0],[2.99,8.31,.12,.37,-90,.52,0],[2.99,8.45,.11,.37,-90,.52,0],[2.98,8.58,.11,.39,-90,.52,0],[2.98,8.72,.12,.39,-90,.52,0],[2.98,8.85,.12,.39,-90,.52,0],[2.97,8.98,.12,.37,-90,.52,0],[2.97,9.12,.12,.37,-90,.52,0],[2.97,9.25,.12,.37,-90,.52,0],[2.97,9.38,.12,.37,-90,.52,0],[2.97,9.51,.12,.37,-90,.52,0],[2.96,9.64,.12,.39,-90,.52,0],[2.96,9.79,.12,.37,-90,.52,0],[2.96,9.92,.12,.37,-90,.52,0],[11.48,8.38,.07,.23,-90,.95,1],[5.32,8.58,.37,.12,-90,.52,0],[5.44,8.59,.39,.09,-90,.52,0],[5.55,8.59,.39,.12,-90,.52,0],[5.69,8.59,.39,.12,-90,.52,0],[5.82,8.61,.39,.12,-90,.52,0],[5.95,8.61,.39,.12,-90,.52,0],[6.09,8.61,.39,.13,-87,.52,0],[6.23,8.62,.39,.12,-90,.52,0],[6.36,8.62,.39,.13,-87,.52,0],[6.57,8.62,.39,.27,-90,.52,0],[15.36,8.58,.38,.13,-73,.52,0],[15.44,8.64,.35,.11,-90,.52,0],[.18,8.78,.21,1.17,-88,3.1,0],[13.59,8.89,.37,.14,-73,.52,0],[13.72,8.93,.38,.14,-73,.52,0],[13.85,8.97,.38,.13,-73,.52,0],[13.98,9.01,.37,.13,-72,.52,0],[14.11,9.04,.38,.13,-73,.52,0],[14.23,9.09,.37,.13,-73,.52,0],[14.36,9.13,.37,.13,-72,.52,0],[14.49,9.16,.37,.13,-72,.52,0],[14.62,9.2,.37,.13,-73,.52,0],[14.75,9.24,.38,.13,-73,.52,0],[14.88,9.28,.37,.13,-72,.52,0],[1.37,9.33,1.02,.21,-88,3.1,0],[1.7,9.39,.99,.15,-89,3.1,2],[.17,9.11,.18,1.16,-88,3.1,2],[7.04,9.2,.13,.39,-43,.52,0],[6.95,9.3,.13,.39,-45,.52,0],[3.73,9.37,.4,.14,-90,.52,0],[3.87,9.36,.39,.12,-90,.52,0],[4,9.36,.39,.12,-90,.52,0],[4.14,9.37,.37,.12,-90,.52,0],[4.28,9.38,.39,.11,-90,.52,0],[4.41,9.38,.39,.11,-90,.52,0],[4.55,9.38,.39,.12,-90,.52,0],[4.68,9.38,.39,.12,-90,.52,0],[4.81,9.39,.37,.12,-90,.52,0],[4.94,9.4,.39,.12,-90,.52,0],[5.08,9.4,.39,.12,-90,.52,0],[5.21,9.4,.39,.13,-87,.52,0],[5.35,9.41,.37,.11,-90,.52,0],[5.49,9.41,.37,.12,-90,.52,0],[15.12,9.36,.38,.13,-73,.52,0],[15.25,9.4,.37,.13,-73,.52,0],[15.38,9.44,.38,.13,-73,.52,0],[15.45,9.51,.29,.09,-90,.52,0],[5.75,9.42,.37,.12,-90,.52,0],[5.88,9.42,.37,.12,-90,.52,0],[6.02,9.43,.39,.12,-90,.52,0],[6.15,9.43,.39,.12,-90,.52,0],[6.28,9.43,.39,.12,-90,.52,0],[6.41,9.43,.39,.12,-90,.52,0],[6.62,9.45,.39,.27,-90,.52,0],[7.65,9.37,.13,.39,-43,.52,0],[7.55,9.45,.13,.39,-45,.52,0],[7.45,9.55,.13,.39,-43,.52,0],[7.36,9.64,.13,.39,-45,.52,0],[7.25,9.73,.13,.4,-43,.52,0],[7.16,9.82,.13,.4,-45,.52,0],[13.58,9.45,.38,.14,-73,.52,0],[13.71,9.48,.38,.13,-73,.52,0],[13.83,9.52,.38,.13,-73,.52,0],[13.96,9.56,.38,.13,-73,.52,0],[14.09,9.6,.38,.13,-73,.52,0],[14.22,9.64,.38,.13,-73,.52,0],[14.34,9.68,.38,.13,-73,.52,0],[14.47,9.72,.38,.13,-73,.52,0],[14.6,9.76,.38,.13,-73,.52,0],[14.73,9.8,.38,.13,-73,.52,0],[-.48,9.74,.16,.07,-90,3.1,2],[3.71,9.9,.37,.12,-90,.52,0],[3.85,9.9,.37,.11,-90,.52,0],[3.99,9.91,.39,.12,-90,.52,0],[4.11,9.91,.39,.13,-87,.52,0],[4.25,9.92,.37,.12,-90,.52,0],[4.38,9.92,.37,.12,-90,.52,0],[4.51,9.92,.37,.12,-90,.52,0],[4.65,9.92,.39,.12,-90,.52,0],[4.78,9.92,.39,.12,-90,.52,0],[4.91,9.93,.37,.12,-90,.52,0],[5.04,9.93,.37,.12,-90,.52,0],[5.18,9.94,.39,.11,-90,.52,0],[5.32,9.94,.39,.12,-90,.52,0],[5.45,9.94,.39,.12,-90,.52,0],[14.97,9.88,.38,.13,-73,.52,0],[15.1,9.92,.38,.13,-73,.52,0],[15.23,9.96,.38,.13,-73,.52,0],[15.36,9.99,.38,.13,-73,.52,0],[15.44,10.04,.35,.11,-90,.52,0],[5.72,9.94,.39,.12,-90,.52,0],[5.85,9.94,.39,.12,-90,.52,0],[5.98,9.96,.39,.12,-90,.52,0],[6.11,9.96,.39,.12,-90,.52,0],[6.25,9.96,.39,.11,-90,.52,0],[6.39,9.96,.39,.12,-90,.52,0],[6.53,9.97,.37,.12,-90,.52,0],[6.66,9.97,.37,.12,-90,.52,0],[6.79,9.97,.39,.12,-90,.52,0],[.37,10.24,.32,.52,-90,3.1,0],[.36,10.56,.31,.82,-90,3.1,0],[.23,11.08,.75,.29,-90,3.1,0],[13.47,10.28,.38,.13,-73,.52,0],[13.59,10.32,.37,.13,-73,.52,0],[13.72,10.36,.37,.13,-73,.52,0],[13.85,10.39,.38,.13,-73,.52,0],[13.98,10.43,.37,.13,-73,.52,0],[14.11,10.48,.38,.13,-73,.52,0],[14.24,10.51,.38,.13,-73,.52,0],[14.36,10.55,.37,.13,-73,.52,0],[14.49,10.59,.38,.13,-73,.52,0],[.88,10.57,.31,.1,-90,3.1,2],[14.74,10.67,.38,.13,-73,.52,0],[14.87,10.71,.38,.13,-73,.52,0],[15,10.75,.38,.13,-73,.52,0],[15.12,10.79,.38,.13,-73,.52,0],[15.25,10.83,.38,.13,-73,.52,0],[15.38,10.87,.38,.13,-73,.52,0],[15.45,10.95,.29,.09,-90,.52,0],[13.34,10.79,.38,.13,-73,.52,0],[13.47,10.83,.39,.13,-73,.52,0],[13.59,10.87,.39,.13,-73,.52,0],[13.72,10.91,.38,.13,-73,.52,0],[13.85,10.95,.38,.13,-73,.52,0],[13.98,10.99,.38,.13,-73,.52,0],[14.11,11.03,.38,.13,-73,.52,0],[14.23,11.07,.38,.13,-73,.52,0],[14.36,11.11,.38,.13,-74,.52,0],[14.61,11.19,.38,.13,-73,.52,0],[14.74,11.22,.38,.13,-73,.52,0],[14.87,11.27,.37,.13,-73,.52,0],[15,11.3,.36,.13,-72,.52,0],[15.13,11.31,.32,.13,-72,.52,0],[15.27,11.34,.28,.13,-72,.52,0],[15.4,11.35,.24,.13,-72,.52,0],[2.64,11.36,.26,.11,-90,.52,0],[2.76,11.36,.26,.11,-90,.52,0],[2.87,11.36,.26,.11,-90,.52,0],[3.01,11.37,.24,.11,-90,.52,0],[3.12,11.37,.24,.11,-90,.52,0],[3.24,11.37,.24,.09,-90,.52,0],[3.37,11.37,.24,.11,-90,.52,0],[3.48,11.37,.24,.11,-90,.52,0],[3.6,11.38,.23,.11,-85,.52,0],[3.73,11.38,.22,.11,-90,.52,0],[3.85,11.38,.22,.11,-90,.52,0],[3.97,11.38,.22,.09,-90,.52,0],[4.09,11.38,.22,.11,-90,.52,0],[4.21,11.38,.21,.11,-90,.52,0],[4.33,11.38,.21,.09,-90,.52,0],[4.46,11.38,.21,.12,-90,.52,0],[1.86,11.38,.2,.21,-90,3.1,2],[4.72,11.39,.19,.11,-90,.52,0],[4.84,11.39,.19,.11,-90,.52,0],[4.97,11.39,.19,.11,-90,.52,0],[5.08,11.4,.17,.11,-90,.52,0],[5.2,11.4,.17,.11,-90,.52,0],[5.31,11.4,.17,.11,-90,.52,0],[5.45,11.4,.17,.11,-90,.52,0],[5.56,11.4,.17,.11,-90,.52,0],[5.69,11.41,.16,.09,-90,.52,0],[5.81,11.41,.16,.11,-90,.52,0],[5.92,11.41,.16,.11,-90,.52,0],[6.06,11.41,.16,.11,-90,.52,0],[6.17,11.41,.16,.11,-90,.52,0],[6.29,11.42,.14,.11,-90,.52,0],[6.4,11.42,.14,.11,-90,.52,0],[1.3,11.43,.12,.21,-90,3.1,2],[7.62,11.43,.1,.3,-90,.52,0],[7.18,11.44,.08,.33,-90,.52,0],[11.35,1.13,1.36,.49,27,.95,1],[12.94,1.97,1.6,.49,28,.95,1],[11.1,1.7,1.31,.46,28,.95,1],[12.59,2.49,1.45,.46,29,.95,1]],p:[[.95,1,10.12,2.14,10.04,2.14,10.02,2.22,9.84,2.17,9.99,2.29,9.94,2.54,10.06,2.42],[3.1,2,.13,8.11,.13,8.21,.47,8.18,.79,8.23,.79,8.01,.49,8.01,.44,7.95,.21,8.01,.21,8.09],[.52,2,9.97,8.09,9.96,8.85,10.16,8.87,10.17,9.03,10.62,9.05,10.58,8.95,10.68,8.92,10.72,8.16,10.6,8.16,10.57,8.08],[3.1,2,-.25,8.46,-.25,8.52,.8,8.56,.77,8.37,.36,8.32,-.14,8.36,-.19,8.46],[.95,1,11.59,8.49,11.38,8.49,11.38,8.57,11.26,8.61,11.26,9.28,11.49,9.28,11.49,8.97,11.69,8.95,11.67,8.69,11.51,8.67],[3.1,2,1.12,8.84,.94,8.84,.92,10.14,1.02,10.14,.98,9.86,1.13,9.76],[3.1,2,.69,9.38,.49,9.36,.47,9.3,.18,9.33,.23,9.51,.11,9.59,.03,9.51,.09,9.46,.09,9.33,-.4,9.35,-.4,9.5,-.29,9.5,-.25,9.64,-.04,9.68,-.05,9.74,-.4,9.78,-.4,9.88,-.02,9.99,.65,9.94,.64,9.79,.51,9.74,.51,9.55,.56,9.48,.69,9.48],[3.1,2,.89,11,.87,11.48,1.03,11.48,1.05,11.33,.95,11.23,.97,11.03],[3.1,2,1.61,11.24,1.58,11.48,1.69,11.48,1.68,11.28]],t:[11.34,10.8,10.45,9.55,10.49,3.82,5.09,2.47,8.47,8.9,2.6,2.29,8.56,1.43,-.42,1.5,7.95,-.4,2.14,.16,7.76,4.14,9.88,9.73,4.43,4.27,-.29,.11,6.89,4.7,3.97,3.06,.29,4.1,11.74,10.77,2.5,.14,2.42,3.56,.42,3.81,11.56,7.53,-.07,7.42,.56,1.76,7.95,-.01,6.3,2.01,.59,2.4,10.62,10.4,5.7,.09,5.19,4.63,1.05,2.98,6.74,-.22,4.46,-.22,-.24,5.62,3.08,3.19,11.1,9.41,2.02,2.24,4.14,1.12,8.69,11.29,10.37,4.15,6.79,-.01,4.22,3.84,7.7,-.34,10.44,4.78,11.82,9.81,8.65,9.07,3.33,1.63,8.59,.84,6.58,3.18,4.55,8.79,3.66,.8,6.46,.19,.39,2.65,4.09,2.72,6.1,4.07,8.13,.79,1.88,2.8,4.6,3.85,12.22,8.06,4.1,7.75,2.32,1.18,1.12,4.81,5.26,-.05,6.2,2.9,1.02,5.31,9.38,8.56,3.99,1.28,8.39,3.94,.92,6.36,.74,1.43,7.04,.65,2.14,4.63,3.23,4.15,3.28,3.76,5.04,.29,3.59,2.22,.04,2.44,6.76,.34,-.02,5.87,1.38,.11,3.69,.37,-.19,.87,4.68,2.22,-.3,4.05,11.1,4.61,.23,4.63,6.08,1.69,4.25,4.61,7.48,4.04,15.05,2.86,11.62,10.96,7.58,3.06,6.25,-.09,3.54,8.21,7.81,2.06,1.55,.65,9.99,10.58,.49,5.14,5.69,.49,5.59,3.41,9.78,8.32,6.03,2.55,9.61,10.29,3.06,2.19,2.55,4.6,6.53,4.42,3.87,-.24,6.36,3.36,8.11,4.68,.29,2.25,1.3,.79,7.14,4.14,7.95,3.48,15.37,1.43,1.78,2.02,3.72,5.62,6.21,.69,10.5,4.55,7.05,1.25,9.81,9.3,.19,6.08,7.15,3.59,2.73,9.86,8.34,1.51,8.28,.21,.42,1.23,-.43,.42,3.76,3.23,.14,2.78,7.2,1.84,.47,1.45,2.39,2.29,.67,5.41,-.27,.61,9.18,-.04,15.14,1.63,-.19,1.22,11.23,10.12,4.1,-.2,6.11,2.32,3.26,1.1,9,8.16,4.48,.46,1.3,-.4,8.24,4.07,10.19,4.7,-.3,1.68,4.12,9.64,5.47,4.73,10.22,10.68,3.56,2.73]},{n:"mount",path:[[15.7,8.41],[14.26,5.69],[13.19,3.54],[12.28,2.27],[11.29,2.96],[8.82,4.23],[6.18,5.55],[3.38,7.04],[.65,8.51],[.28,8.41],[1.4,7.85],[3.38,6.86],[5.03,5.95],[4.79,5.36],[3.95,3.79],[3.57,3],[3.64,3.43]],base:[2.55,4.45],block:[[2,4],[3,4],[0,5],[3,5],[4,5],[2,6],[3,6],[1,7],[13,9],[13,10]],b:[[15.45,2.51,.13,.34,-27,.52,0],[15.34,2.57,.13,.36,-27,.52,0],[15.21,2.63,.14,.36,-27,.52,0],[15.09,2.7,.13,.36,-28,.52,0],[14.97,2.76,.13,.36,-28,.52,0],[14.86,2.82,.12,.36,-27,.52,0],[14.74,2.88,.13,.36,-27,.52,0],[14.62,2.94,.13,.36,-27,.52,0],[14.51,3,.13,.36,-27,.52,0],[14.39,3.06,.13,.36,-27,.52,0],[14.27,3.13,.13,.36,-27,.52,0],[14.15,3.19,.13,.36,-27,.52,0],[3.17,2.95,.13,.25,-27,.52,0],[15.43,3.05,.14,.37,-27,.52,0],[15.32,3.13,.13,.36,-27,.52,0],[15.2,3.18,.13,.36,-27,.52,0],[15.08,3.24,.13,.36,-27,.52,0],[14.96,3.31,.13,.36,-27,.52,0],[14.85,3.37,.13,.36,-27,.52,0],[14.73,3.43,.13,.36,-27,.52,0],[14.61,3.49,.13,.36,-27,.52,0],[14.49,3.55,.13,.36,-28,.52,0],[14.38,3.61,.13,.36,-28,.52,0],[3.34,3.29,.13,.25,-21,.52,0],[15.47,4,.13,.28,-27,.52,0],[15.37,4.09,.12,.36,-27,.52,0],[15.25,4.15,.12,.36,-27,.52,0],[15.13,4.21,.13,.36,-27,.52,0],[15.01,4.28,.12,.36,-27,.52,0],[14.9,4.33,.13,.36,-28,.52,0],[14.78,4.39,.13,.36,-27,.52,0],[15.46,4.58,.13,.31,-28,.52,0],[15.35,4.66,.13,.36,-28,.52,0],[15.24,4.72,.12,.35,-27,.52,0],[15.12,4.78,.13,.36,-27,.52,0],[15,4.84,.13,.36,-27,.52,0],[8.69,5.36,.3,.27,-29,.52,0],[8.4,5.48,.25,.36,-27,.52,0],[8.9,5.7,.37,.36,-27,.52,0],[8.6,5.87,.27,.35,-29,.52,0],[15.44,5.47,.22,.11,-90,.52,0],[15.4,5.59,.13,.35,-28,.52,0],[8.06,5.66,.3,.37,-27,.52,0],[7.81,5.8,.28,.36,-27,.52,0],[8.28,6.06,.31,.43,-27,.52,0],[8.01,6.21,.3,.43,-29,.52,0],[7.47,5.98,.31,.36,-27,.52,0],[7.16,6.14,.39,.36,-27,.52,0],[7.67,6.35,.28,.36,-29,.52,0],[7.36,6.51,.4,.36,-27,.52,0],[12,6.35,.16,.12,-27,.95,1],[6.5,6.5,.33,.34,-27,.52,0],[6.19,6.65,.32,.35,-27,.52,0],[6.69,6.86,.33,.36,-27,.52,0],[5.84,6.84,.33,.35,-27,.52,0],[5.54,6.99,.33,.38,-27,.52,0],[6.39,7.01,.3,.31,-27,.52,0],[6.04,7.21,.34,.31,-29,.52,0],[5.75,7.36,.31,.31,-27,.52,0],[9.33,6.48,.33,.29,-27,.52,0],[9,6.64,.25,.33,-27,.52,0],[9.5,6.82,.47,.32,-13,.52,0],[9.18,6.99,.27,.33,-29,.52,0],[8.65,6.81,.3,.36,-27,.52,0],[8.41,6.95,.26,.33,-27,.52,0],[8.84,7.17,.29,.33,-27,.52,0],[8.59,7.31,.26,.35,-29,.52,0],[8.07,7.12,.28,.33,-27,.52,0],[7.8,7.27,.33,.31,-27,.52,0],[5.22,7.2,.3,.37,-24,.52,0],[4.88,7.35,.25,.34,-27,.52,0],[4.57,7.52,.31,.36,-29,.52,0],[5.06,7.71,.25,.36,-27,.52,0],[4.74,7.89,.25,.38,-27,.52,0],[8.25,7.49,.29,.31,-27,.52,0],[7.97,7.63,.33,.31,-27,.52,0],[5.4,7.56,.27,.41,-27,.52,0],[9.9,7.59,.36,.31,-27,.52,0],[9.55,7.74,.28,.36,-27,.52,0],[10.09,7.93,.35,.32,-27,.52,0],[9.75,8.09,.26,.34,-27,.52,0],[7.1,7.64,.34,.34,-27,.52,0],[6.79,7.79,.31,.36,-27,.52,0],[7.28,8.01,.35,.33,-27,.52,0],[6.98,8.15,.31,.31,-27,.52,0],[4.23,7.67,.23,.42,-27,.52,0],[4.46,8.04,.28,.39,-27,.52,0],[4.16,8.2,.27,.37,-27,.52,0],[3.86,8.35,.28,.37,-27,.52,0],[3.95,7.83,.27,.41,-27,.52,0],[-.07,7.79,.23,.18,-90,.95,1],[9.23,7.92,.29,.34,-27,.52,0],[8.97,8.05,.29,.34,-29,.52,0],[9.42,8.27,.29,.33,-27,.52,0],[9.16,8.4,.29,.34,-29,.52,0],[6.43,7.98,.31,.37,-27,.52,0],[6.15,8.14,.31,.33,-27,.52,0],[6.62,8.35,.3,.31,-27,.52,0],[6.34,8.49,.31,.32,-27,.52,0],[12.49,8.58,1.32,.81,-27,.52,0],[8.63,8.2,.29,.33,-27,.52,0],[8.36,8.35,.32,.33,-28,.52,0],[5.8,8.31,.27,.36,-27,.52,0],[5.99,8.68,.24,.38,-27,.52,0],[2.69,8.5,.21,.32,-27,.52,0],[2.88,8.84,.25,.41,-27,.52,0],[5.47,8.48,.25,.35,-27,.52,0],[5.15,8.65,.25,.35,-27,.52,0],[5.66,8.84,.26,.38,-27,.52,0],[4.85,8.81,.27,.33,-27,.52,0],[5.35,9,.31,.38,-27,.52,0],[5.05,9.17,.28,.38,-27,.52,0],[8.85,8.63,.3,.42,-30,.52,0],[8.54,8.72,.31,.31,-27,.52,0],[10.47,8.66,.39,.39,-27,.52,0],[2.36,8.7,.26,.34,-27,.52,0],[2.12,8.83,.27,.33,-27,.52,0],[2.52,9.01,.26,.34,-27,.52,0],[2.28,9.14,.27,.33,-27,.52,0],[7.66,8.73,.33,.32,-27,.52,0],[7.36,8.87,.31,.34,-27,.52,0],[10.14,8.84,.28,.34,-27,.52,0],[10.62,9.05,.36,.33,-27,.52,0],[10.32,9.18,.28,.33,-27,.52,0],[13.04,9.68,1.41,1.5,-28,1.2,2],[4.55,8.96,.26,.32,-27,.52,0],[4.25,9.09,.27,.39,-27,.52,0],[1.78,9,.26,.34,-27,.52,0],[1.54,9.13,.27,.33,-27,.52,0],[1.93,9.31,.26,.33,-27,.52,0],[1.69,9.43,.27,.33,-27,.52,0],[9.8,9.01,.28,.32,-27,.52,0],[9.55,9.15,.28,.32,-27,.52,0],[9.98,9.36,.28,.32,-27,.52,0],[9.73,9.49,.28,.31,-27,.52,0],[7,9.07,.33,.31,-27,.52,0],[6.7,9.21,.31,.34,-27,.52,0],[7.83,9.1,.31,.31,-27,.52,0],[7.55,9.24,.31,.3,-27,.52,0],[1.15,9.21,.28,.55,-27,.52,0],[1.38,9.65,.27,.42,-27,.52,0],[3.93,9.28,.34,.41,-31,.52,0],[4.74,9.35,.27,.41,-27,.52,0],[9.21,9.33,.3,.33,-27,.52,0],[8.92,9.45,.33,.32,-27,.52,0],[9.39,9.67,.27,.33,-28,.52,0],[9.11,9.82,.35,.33,-27,.52,0],[7.18,9.44,.31,.32,-29,.52,0],[6.89,9.58,.31,.29,-27,.52,0],[6.37,9.41,.25,.34,-27,.52,0],[6.55,9.76,.25,.38,-27,.52,0],[4.45,9.51,.27,.44,-20,.52,0],[6.03,9.58,.25,.34,-27,.52,0],[6.22,9.93,.25,.38,-27,.52,0],[4.14,9.64,.3,.4,-27,.52,0],[3.27,9.67,.26,.34,-28,.52,0],[3.03,9.79,.26,.34,-27,.52,0],[3.43,9.97,.26,.33,-27,.52,0],[3.18,10.09,.27,.33,-27,.52,0],[5.71,9.74,.25,.34,-27,.52,0],[5.9,10.1,.25,.38,-27,.52,0],[8.22,9.8,.31,.36,-27,.52,0],[7.92,9.97,.31,.36,-27,.52,0],[11.01,9.83,.22,.3,-27,.52,0],[11.2,10.15,.28,.33,-27,.52,0],[5.42,9.88,.3,.42,-27,.52,0],[.37,9.92,.22,.39,-27,.52,0],[.21,10,.14,.4,-27,.52,0],[.6,10.26,.27,.42,-27,.52,0],[.4,10.36,.17,.41,-27,.52,0],[2.66,9.98,.26,.34,-27,.52,0],[2.42,10.11,.28,.33,-27,.52,0],[2.82,10.29,.26,.33,-27,.52,0],[2.57,10.41,.27,.33,-27,.52,0],[-.04,10.06,.17,.5,-27,.52,0],[-.21,10.14,.17,.5,-27,.52,0],[-.42,10.22,.19,.56,-27,.52,0],[.18,10.5,.15,.44,-27,.52,0],[-.46,10.45,.26,.11,-90,.52,0],[.04,10.57,.14,.44,-27,.52,0],[-.17,10.73,.17,.52,-27,.52,0],[-.32,10.81,.17,.51,-27,.52,0],[-.45,11.05,.27,.12,-90,.52,0],[10.71,9.99,.23,.31,-29,.52,0],[10.89,10.33,.24,.39,-28,.52,0],[5.11,10.02,.28,.4,-28,.52,0],[5.31,10.41,.28,.38,-27,.52,0],[10.4,10.15,.22,.31,-27,.52,0],[10.58,10.49,.24,.37,-27,.52,0],[4.79,10.19,.22,.39,-27,.52,0],[4.5,10.38,.29,.33,-27,.52,0],[5.01,10.57,.28,.38,-27,.52,0],[4.68,10.73,.31,.38,-27,.52,0],[7.57,10.16,.31,.33,-27,.52,0],[7.3,10.31,.31,.33,-27,.52,0],[7.76,10.52,.33,.32,-28,.52,0],[7.47,10.67,.31,.31,-27,.52,0],[8.42,10.19,.31,.31,-27,.52,0],[8.11,10.33,.3,.3,-27,.52,0],[5.61,10.26,.29,.4,-24,.52,0],[10.12,10.29,.23,.32,-28,.52,0],[10.29,10.64,.22,.37,-27,.52,0],[2.07,10.3,.26,.34,-27,.52,0],[1.83,10.42,.27,.33,-27,.52,0],[2.23,10.61,.25,.33,-27,.52,0],[1.99,10.73,.27,.34,-27,.52,0],[9.81,10.44,.23,.31,-28,.52,0],[9.47,10.62,.42,.29,-27,.52,0],[9.99,10.79,.22,.37,-28,.52,0],[9.66,10.95,.32,.38,-27,.52,0],[1.24,10.38,.13,.1,-90,.52,0],[6.94,10.49,.25,.34,-27,.52,0],[7.13,10.84,.25,.39,-27,.52,0],[6.6,10.65,.25,.34,-27,.52,0],[6.79,11.02,.25,.38,-27,.52,0],[3.84,10.77,.26,.33,-27,.52,0],[3.6,10.89,.27,.33,-27,.52,0],[3.99,11.07,.26,.34,-27,.52,0],[3.75,11.2,.27,.33,-27,.52,0],[6.28,10.81,.25,.34,-27,.52,0],[6.47,11.18,.26,.37,-27,.52,0],[11.58,10.9,.29,.37,-27,.52,0],[11.79,11.25,.33,.34,-27,.52,0],[5.98,10.99,.26,.34,-27,.52,0],[6.16,11.34,.25,.38,-27,.52,0],[8.8,10.96,.22,.31,-27,.52,0],[8.97,11.3,.22,.37,-27,.52,0],[11.26,11.04,.22,.4,-27,.52,0],[11.44,11.37,.23,.27,-27,.52,0],[1.02,11.08,.23,.39,-27,.52,0],[.84,11.17,.16,.39,-27,.52,0],[1.18,11.39,.22,.31,-27,.52,0],[.98,11.43,.16,.19,-27,.52,0],[3.23,11.07,.26,.34,-27,.52,0],[2.99,11.2,.27,.33,-27,.52,0],[3.38,11.37,.26,.32,-27,.52,0],[3.12,11.44,.27,.21,-27,.52,0],[8.51,11.1,.23,.32,-28,.52,0],[8.21,11.26,.25,.31,-27,.52,0],[8.66,11.4,.24,.28,-27,.52,0],[8.37,11.44,.09,.24,-90,.52,0],[5.67,11.15,.25,.34,-27,.52,0],[5.39,11.3,.25,.34,-27,.52,0],[5.07,11.38,.21,.34,-90,.52,0],[5.82,11.43,.25,.23,-27,.52,0],[10.96,11.19,.22,.4,-27,.52,0],[11.13,11.43,.12,.29,-90,.52,0],[.6,11.3,.16,.39,-27,.52,0],[.44,11.35,.16,.33,-27,.52,0],[2.63,11.39,.26,.33,-27,.52,0],[2.39,11.42,.14,.26,-90,.52,0],[7.96,11.37,.23,.31,-90,.52,0],[.18,11.43,.16,.2,-27,.52,0],[.01,11.43,.11,.16,-90,.52,0],[7.6,11.45,.07,.25,-90,.52,0],[5.62,2.45,2.52,.49,-26,.95,1],[7.91,2.51,2.32,.63,73,.95,1],[4.72,4.12,2.1,.53,65,.95,1],[6.43,2.25,1.79,.46,-28,.95,1],[5.64,4.84,.75,.43,-29,.95,1],[8.31,.57,2.2,.53,64,.95,1],[9.7,.37,1.94,.53,63,.95,1],[10.62,.18,1.76,.53,61,.95,1],[9.92,1.72,2.15,.46,-26,.95,1],[10.24,2.41,2.22,.49,-25,.95,1],[10.61,4.34,2.24,.46,-25,.95,1],[11.02,5.15,2.31,.73,-25,.95,1],[11.52,6.33,2.03,.63,-23,.95,1],[12.41,4.1,1.41,.53,66,.95,1],[13.3,5.93,1.65,.53,64,.95,1],[14.18,7.77,1.61,.53,63,.95,1],[14.99,9.38,1.22,.53,63,.95,1]],p:[[.95,1,11.77,6.48,11.38,6.72,11.72,6.58],[.52,2,-.4,7.76,-.5,7.76,-.5,8.29,-.5,8.04,-.32,8.03,-.3,7.98],[.52,2,3.52,7.85,3.52,7.99,3.62,8.19,3.76,8.16,3.82,8.09,3.81,7.93,3.64,7.83],[.52,2,3.43,8.01,3.21,8.06,3.29,8.26,3.24,8.39,3.51,8.29],[.52,2,3.38,8.41,3.39,8.59,3.54,8.69,3.72,8.69,3.61,8.34],[.95,1,15.04,10.77,15.01,10.91,15.19,11.21,15.17,11.31,15.29,11.46,15.48,11.46],[.52,2,10.63,11.15,10.55,11.28,10.57,11.44,10.88,11.48,10.72,11.16],[.52,2,10.34,11.23,10.34,11.33,10.24,11.34,10.25,11.48,10.5,11.48,10.4,11.23],[1.35,2,1.68,3.57,2.85,3.03,4.45,5.44,.52,7.58,.04,6.76,2.47,5.6]],t:[14.69,1.53,2.47,-.1,2.6,2.29,11.89,9.64,13.21,2.57,.42,3.81,12.53,-.4,11.56,7.53,14.49,-.01,1.76,3.06,.59,2.4,5.7,.09,14.89,5.83,1.05,2.98,12.17,-.15,3.08,3.19,13.04,.75,12.35,10.62,13.49,-.34,.26,3.33,1.63,5.65,12.98,10.65,3,6.89,.95,1.38,1.88,2.8,12.22,8.06,1.12,4.81,1.02,5.31,12.78,-.19,2.39,2.14,5.04,.29,.04,2.44,5.21,-.19,15.01,.87,5.9,-.3,4.61,.23,13.26,2.02,14.94,.19,14.84,.65,15.4,-.15,1.91,5.17,.28,2.62,6.25,-.09,1.55,.65,13.54,2.22,5.69,.49,12.51,.37,3.06,2.19,3.87,-.24,2.25,1.3,12.25,.47,15.24,.92,12.04,7.53,12.98,7.83,14.49,.42,1.81,2.49,.42,1.23,4.6,5.21,13.12,1.69,3.23,2.44,1.81,4.93,.14,2.78,.47,1.45,.67,5.41,2.12,-.02,15.14,1.63,13.54,1.71,-.19,1.22,4.1,-.2,1.35,2.68,4.48,.46,12.75,10.68,2.73,1.86,12.07,9.28,.84,1.12,14.86,1.91,1.51,4.09,3.24,.42,5.49,.14,13.97,-.19,4.23,1.17,2.07,2.12,14.84,-.19,.56,2.86,13.11,1.08,.67,1.43,-.27,5.45,4.76,.56,14.1,1.22,2.14,4.96,3.16,2.7,3.99,4.45,13.36,.74,1.05,.26,5.52,-.12,1.05,5.06,.82,4.78,13.26,.09,12.83,10.93,13.92,2.06,.89,3.24,14.39,1.08,1.59,4.7,13.17,.49,1.2,4.04,1.51,5.39,3.82,1.63,4.02,.44,13.83,2.44,1.83,1.25,12.15,.26,14.05,1.46,.18,4.35,4.63,.79,12.5,7.71,12.1,9.94,1.81,3.57,10.78,7.55,3.16,.75,.16,1.88,13.55,-.09,4.18,4.68,.61,3.57,14,.87,.16,4.04,1.53,2.95,-.19,2.45,13.78,1.23,.32,2.86,1.17,5.72,2.93,2.02,2.25,2.37,2.93,2.85,4.35,-.05,1.53,5.19,13.59,.9,14.53,.89,3.38,-.42,-.12,2.88,1.99,5.42,1.79,1.81,.29,2.06,12.27,.95,15.09,1.94,3.31,1.81,4.5,1.07,.69,2.7,.49,1.73,14.16,.13,14.33,1.26,14.38,.24]}];var $e=16,Je=12,Li=20,uh=15,e2=er.map(i=>i.path),Ne=[{c:[50,55,95],r:[2.8,3.1,3.5],d:[6,12,23],t:[8,7,6]},{c:[70,70,110],r:[2.5,2.8,3.1],d:[5,11,20],t:[24,22,20],sp:1.05,slow:[.55,.47,.4]},{c:[120,120,190],r:[3.9,4.3,4.8],d:[26,54,108],t:[46,43,40],sp:1.2},{c:[150,140,220],r:[1.75,1.95,2.2],d:[17,35,68],t:[28,26,23],kn:.38},{c:[100,90,140],r:[2.3,2.6,3],d:[0,0,0],t:[90,80,70],up:[.77,.68,.6]}],di=[{hp:30,v:.95,m:6,l:1,a:0,z:1},{hp:17,v:1.85,m:5,l:1,a:0,z:.74},{hp:62,v:.8,m:11,l:1,a:4,z:1.1},{hp:80,v:.85,m:12,l:2,a:0,z:1.15},{hp:950,v:.5,m:140,l:6,a:3,z:2.2}],hh=i=>{i.r=i.r+1831565813|0;let t=Math.imul(i.r^i.r>>>15,1|i.r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function n2(i){let t=e2[i],e=[],n=0;for(let r=0;r<t.length-1;r++){let a=t[r+1][0]-t[r][0],o=t[r+1][1]-t[r][1],l=Math.sqrt(a*a+o*o);e.push({x:t[r][0],y:t[r][1],dx:a/l,dy:o/l,l,s:n}),n+=l}let s=new Set(er[i].block.map(r=>r[0]+","+r[1]));for(let r=0;r<Je;r++)for(let a=0;a<$e;a++)for(let o of e){let l=Math.max(0,Math.min(o.l,(a-o.x)*o.dx+(r-o.y)*o.dy)),c=o.x+o.dx*l-a,h=o.y+o.dy*l-r;if(c*c+h*h<.36){s.add(a+","+r);break}}return{seg:e,L:n,set:s,end:er[i].base}}var nr=(i,t)=>{for(let e of i.seg)if(t<=e.s+e.l||e===i.seg[i.seg.length-1]){let n=t-e.s;return[e.x+e.dx*n,e.y+e.dy*n,e.dx,e.dy]}};function fh(i,t){let e=n2(t);return{r:i|0,map:t,P:e,tick:0,pl:new Map,z:[],t:[],p:[],q:[],lives:20,wave:0,st:"prep",tm:25*Li,id:1,ev:[],kills:0,occ:new Map,sq:0}}var ir=(i,t,e)=>t>=0&&e>=0&&t<$e&&e<Je&&!i.P.set.has(t+","+e)&&!i.occ.has(t+","+e)&&!(Math.abs(t-i.P.end[0])<1&&Math.abs(e-i.P.end[1])<1),Df=i=>{let t=0;for(let e of i.pl.values())e.off||t++;return Math.max(1,t)};function bl(i,t,e){let n=i.pl.get(t);if(e[0]==="j"){n?(n.off=0,n.n=e[1]):i.pl.set(t,{id:t,n:e[1],m:240+i.wave*70,off:0,bt:0,k:0,ix:i.pl.size%4}),i.ev.push(["j",e[1]]);return}if(n){if(e[0]==="l"){n.off=1,i.ev.push(["l",n.n]);return}if(!(i.st==="over"||i.st==="win")){if(e[0]==="b"){let s=e[1],r=e[2],a=e[3];if(!Ne[s]||!Number.isInteger(r)||!Number.isInteger(a)||!ir(i,r,a)||n.m<Ne[s].c[0])return;n.m-=Ne[s].c[0];let o={id:i.id++,k:s,x:r,y:a,lv:0,cd:6,o:t,sp:Ne[s].c[0],tx:r,ty:a};i.t.push(o),i.occ.set(r+","+a,o),i.ev.push(["b",o])}else if(e[0]==="u"){let s=i.t.find(r=>r.id===e[1]);if(!s||s.o!==t||s.lv>1||n.m<Ne[s.k].c[s.lv+1])return;s.lv++,n.m-=Ne[s.k].c[s.lv],s.sp+=Ne[s.k].c[s.lv],i.ev.push(["u",s])}else if(e[0]==="s"){let s=i.t.findIndex(a=>a.id===e[1]);if(s<0||i.t[s].o!==t)return;let r=i.t[s];n.m+=Math.floor(r.sp*.7),i.t.splice(s,1),i.occ.delete(r.x+","+r.y),i.ev.push(["s",r])}else if(e[0]==="n"){if(i.st==="prep"&&i.tm>10){let s=Math.floor(i.tm/Li*1.5);for(let r of i.pl.values())r.off||(r.m+=s);i.tm=1}}else if(e[0]==="h"){let s=i.z.find(o=>o.id===e[1]);if(!s||i.tick<n.bt)return;n.bt=i.tick+5;let[r,a]=nr(i.P,s.d);i.p.push({k:5,x:r+(hh(i)-.5)*3,y:a+4,z:s.id,tx:r,ty:a,a:0,n:7,d:5+i.wave*1.6,o:t})}}}}function i2(i){let t=++i.wave,e=[],n=(s,r,a,o)=>{for(let l=0;l<r;l++)e.push([Math.round(o+l*a),s])};n(0,5+Math.floor(t*1.6),Math.max(9,26-t),0),t>1&&n(1,t%3===2?6+t*2:2+t,t%3===2?7:16,60),t>3&&n(2,Math.floor(t*.8),26,90),t>5&&n(3,Math.floor((t-3)*.6),34,120),t%5===0&&n(4,t===15?3:t===10?2:1,110,70),e.sort((s,r)=>s[0]-r[0]||s[1]-r[1]),i.q=e,i.wt=0,i.st="wave",i.ev.push(["w",t])}function Lf(i,t,e=0,n){let s=i.wave-1,r=Df(i),a=(n||di[t].hp)*(1+.17*s+.035*s*s)*(1+.62*(r-1));i.z.push({id:i.id++,k:t,d:e,pd:e,hp:a,mx:a,slow:0,sf:1,stun:0,v:di[t].v*(.93+hh(i)*.14),o:(hh(i)-.5)*.5,hit:0})}function ch(i,t,e,n,s=1){if(t.hp<=0)return;let r=di[t.k].a;if(s&&r&&(e=Math.max(e*.35,e-r)),t.hp-=e,t.hit=3,t.hp<=0){i.kills++;let a=Df(i),o=di[t.k].m*(.5+.5/a);for(let c of i.pl.values())c.off||(c.m+=o);let l=i.pl.get(n);l&&l.k++,i.ev.push(["k",t])}}function Nf(i){if(i.tick++,i.st==="over"||i.st==="win")return;if(i.st==="prep")--i.tm<=0&&i2(i);else{for(i.wt++;i.q.length&&i.q[0][0]<=i.wt;)Lf(i,i.q.shift()[1]);if(!i.q.length&&!i.z.length){if(i.wave>=uh){i.st="win",i.ev.push(["win"]);return}i.st="prep",i.tm=12*Li;for(let n of i.pl.values())n.off||(n.m+=28+i.wave*6);i.ev.push(["c",i.wave])}}for(let n of i.z){if(n.pd=n.d,n.hit&&n.hit--,n.stun>0){n.stun--;continue}let s=n.v/Li;n.slow>0&&(n.slow--,s*=n.k===4?(1+n.sf)/2:n.sf),n.d+=s,n.d>=i.P.L-.15&&(n.hp=-1,n.out=1,i.lives-=di[n.k].l,i.ev.push(["x",n]),i.lives<=0&&(i.lives=0,i.st="over",i.ev.push(["over"])))}let t=[];for(let n of i.z)if(n.hp>0){let s=nr(i.P,n.d);n.x=s[0],n.y=s[1],t.push(n)}let e=i.t.filter(n=>n.k===4);for(let n of i.t){n.an&&n.an--;let s=Ne[n.k],r=n.lv,a=s.r[r];if(n.cd>0){let u=1;if(n.k!==4)for(let f of e){let d=Ne[4].r[f.lv]+.3,m=f.x-n.x,y=f.y-n.y;m*m+y*y<=d*d&&(u=Math.min(u,Ne[4].up[f.lv]))}n.bo=u<1,n.cd-=1/u;continue}let o=null;if(n.k===3||n.k===4){let u=t.filter(f=>{let d=f.x-n.x,m=f.y-n.y;return d*d+m*m<=a*a&&f.hp>0});if(!u.length)continue;if(n.k===3)for(let f of u)ch(i,f,s.d[r],n.o,0),f.k!==4?f.d=Math.max(0,f.d-s.kn):f.d-=.04;else for(let f of u)f.k!==4&&(f.stun=Math.max(f.stun,10+r*5));n.cd=s.t[r],n.an=12,i.ev.push(["f",n]);continue}for(let u of t){if(u.hp<=0)continue;let f=u.x-n.x,d=u.y-n.y;f*f+d*d<=a*a&&(!o||(n.k===1?(u.slow>0?0:1e3)+u.d>(o.slow>0?0:1e3)+o.d:u.d>o.d))&&(o=u)}if(!o)continue;let l=o.x-n.x,c=o.y-n.y,h=Math.sqrt(l*l+c*c);n.cd=s.t[r],n.an=8,n.tx=o.x,n.ty=o.y,i.p.push({k:n.k,x:n.x,y:n.y,z:o.id,tx:o.x,ty:o.y,a:0,n:Math.max(2,Math.round(h*(n.k===0?1.3:n.k===1?2.6:5))),d:s.d[r],o:n.o,l:r}),i.ev.push(["f",n])}for(let n of i.p){n.a++;let s=i.z.find(r=>r.id===n.z&&r.hp>0);if(s&&s.x!==void 0&&(n.tx=s.x,n.ty=s.y),n.a>=n.n){n.done=1;let r=Ne[n.k];if(r&&r.sp){for(let a of t){let o=a.x-n.tx,l=a.y-n.ty;o*o+l*l<=r.sp*r.sp&&(ch(i,a,n.d,n.o,n.k===1),n.k===1&&(a.slow=44,a.sf=r.slow[n.l]))}i.ev.push(["h",n])}else s&&ch(i,s,n.d,n.o,n.k===0),i.ev.push(["h",n])}}i.p=i.p.filter(n=>!n.done);for(let n of i.z)if(n.hp<=0&&!n.out&&n.k===3)for(let s=0;s<2;s++)Lf(i,1,Math.max(0,n.d-s*.5));i.z=i.z.filter(n=>n.hp>0)}function Ff(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Uf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<a[h].length;++y)d.push(a[h][y][f]);let m=Uf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Uf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new rn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let y=h.getComponent(f,m);o.setComponent(f+u,m,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var s2=new Float64Array(1),f3=new Int32Array(s2.buffer);var dh=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var r2=ye;function $(i,t,e=0,n=0,s=0,r=0,a=0,o=0,l=1,c=1,h=1){i=i.index?i.toNonIndexed():i,i.applyMatrix4(new r2().compose(new N(e,n,s),new an().setFromEuler(new Mn(r,a,o)),new N(l,c,h)));let u=i.attributes.position.count,f=new Float32Array(u*3),d=new ce(t);for(let m=0;m<u;m++)d.toArray(f,m*3);return i.setAttribute("color",new rn(f,3)),i.deleteAttribute("uv"),i}var Pe=i=>Ff(i);var Kn=(i={})=>new mn({vertexColors:!0,...i}),oa=(i={})=>new mn({vertexColors:!0,flatShading:!0,...i});var te=(i,t,e)=>new Rn(i,t,e),ae=(i,t,e,n=8)=>new Xi(i,t,e,n),Se=(i,t=10,e=8)=>new Ei(i,t,e),wl=(i,t=1)=>new Vs(i,t),ts=(i,t,e=8)=>new ks(i,t,e),Tl=(i,t,e=6.283)=>new Yi(i,t,6,14,e),we=i=>(i-($e-1)/2)*2,Te=i=>(i-(Je-1)/2)*2;function ph(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new zs(n);return s.colorSpace=qe,s}var sr="#8fb56a",mh="#6f9450",la=(i,t=1)=>[$(Se(.27*t,10,8),sr,0,i,0,0,0,0,1,1.08,.95),$(Se(.085*t,7,6),"#fffbe0",.11*t,i+.05*t,.22*t),$(Se(.07*t,7,6),"#fffbe0",-.11*t,i+.03*t,.22*t),$(Se(.034*t,5,4),"#b3202c",.12*t,i+.04*t,.295*t),$(Se(.03*t,5,4),"#b3202c",-.1*t,i+.02*t,.28*t),$(te(.2*t,.07*t,.06*t),"#3a1f24",.02*t,i-.13*t,.22*t,0,0,.2),$(te(.045*t,.05*t,.05*t),"#f2edd8",.06*t,i-.11*t,.25*t),$(Se(.06*t,5,4),mh,.27*t,i,0),$(Se(.06*t,5,4),mh,-.27*t,i,0)];var zf=()=>[Pe([$(ae(.22,.26,.58,9),"#e8eef6",0,.86,0),$(te(.08,.4,.03),"#c5283d",0,.9,.235,-.05),$(ae(.27,.27,.07,9),"#2a3348",0,.58,0),...la(1.38),$(Se(.285,9,6),"#2b211c",0,1.47,-.05,0,0,0,1,.7,1),$(te(.34,.26,.1),"#6b4226",-.34,.5,.22),$(te(.12,.06,.05),"#3a2415",-.34,.66,.22)]),Pe([$(ae(.2,.24,.56,9),"#14b07a",0,.86,0),$(ae(.246,.246,.06,9),"#f5f27a",0,.84,0),...la(1.36),$(new Ei(.33,12,7,0,6.283,0,1.75),"#14b07a",0,1.42,-.03),$(te(.4,.05,.2),"#0c7a54",0,1.53,.27),$(te(.56,.56,.46),"#14b07a",0,1,-.42),$(te(.58,.1,.48),"#0c7a54",0,1.24,-.42),$(te(.3,.2,.02),"#fff",0,1,-.66)]),Pe([$(Se(.42,11,8),sr,0,1.02,0,0,0,0,1.18,.72,.8),$(ae(.3,.24,.5,9),"#1f1f2b",0,.82,0),$(te(.1,.34,.3),"#1f1f2b",.22,1.1,.02),$(te(.1,.34,.3),"#1f1f2b",-.22,1.1,.02),$(Se(.2,8,6),sr,.48,1.1,0),$(Se(.2,8,6),sr,-.48,1.1,0),$(ae(.27,.27,.12,9),"#d42a48",0,.56,0),...la(1.5,.92),$(ae(.262,.262,.07,12),"#d42a48",0,1.6,0)]),Pe([$(ts(.42,.95,10),"#c04be0",0,.72,0),$(ae(.22,.26,.4,9),"#ff7ab0",0,1.04,0),...la(1.42),$(Se(.3,10,7),"#8a4b8f",0,1.52,-.04,0,0,0,1,.8,1),...[0,1,2,3,4,5].map(i=>$(ae(.075,.075,.2,7),i%2?"#ffd23f":"#5fe0ff",Math.cos(i*1.05)*.24,1.68+i%3*.03,Math.sin(i*1.05)*.2-.04,0,i,1.57)),$(te(.34,.28,.12),"#ffd23f",.44,.66,.16),$(Tl(.13,.02),"#8a5a34",.44,.86,.16)]),Pe([$(Se(.47,13,10),sr,0,.9,.04,0,0,0,1,.98,.95),$(new Ei(.485,13,8,0,6.283,.75,1.1),"#f4f1e6",0,.92,.04,0,0,0,1,1,.96),$(ae(.43,.4,.42,12),"#3a5fb0",0,.5,0),$(ae(.44,.44,.05,12),"#ffd23f",0,.66,0),...la(1.52,1.12),$(Se(.3,9,6),"#4a4038",0,1.56,-.1,0,0,0,1.02,.55,.95),$(te(.3,.06,.06),"#2b211c",.02,1.47,.3),$(Tl(.25,.035),"#ffd23f",0,1.27,.1,1.25),$(ae(.11,.11,.03,12),"#ffd23f",0,1.1,.5,1.57),$(te(.62,.8,.03),"#fffdf2",.52,1.1,.5,-.25,.35,.08),$(te(.44,.14,.03),"#d42a48",.53,1.32,.52,-.25,.35,.08),...[0,1,2].map(i=>$(te(.42,.04,.03),"#8a93a0",.53,1.14-i*.1,.55+i*.02,-.25,.35,.08)),$(Tl(.12,.02),"#c6d0d8",-.44,.66,.28)])],kf=()=>Pe([$(te(.15,.46,.17),"#33405c",0,-.22,0),$(te(.17,.12,.28),"#2a1f1a",0,-.46,.05)]),Hf=()=>Pe([$(ae(.065,.06,.5,6),sr,0,-.25,0),$(Se(.085,6,5),mh,0,-.53,0),$(ae(.085,.08,.18,6),"#c9c2ae",0,-.06,0)]),Al=["#ff7420","#2b7de0","#36b37e","#c04be0"],El,Of=(i,t="#d39a66")=>[$(Se(.23,10,8),t,0,i,0),$(Se(.032,5,4),"#111",.085,i+.03,.205),$(Se(.032,5,4),"#111",-.085,i+.03,.205),$(Se(.03,5,4),"#b9805a",0,i-.02,.23)],gh=(i="#2b7de0")=>[$(ae(.15,.15,.06,12),i,0,0,.14),$(te(.27,.06,.34),i,0,0,0),$(ae(.14,.14,.06,12),i,0,0,-.17),$(te(.04,.07,.2),"#fff",.06,.05,.1,0,.5),$(te(.04,.07,.2),"#fff",-.06,.05,.1,0,-.5)];function Rl(i,t=0,e=0){El=El||{m:Kn(),f:oa()};let n=new sn,s=new sn,r=(h,u)=>{let f=new Ie(h,u?El.f:El.m);return f.castShadow=f.receiveShadow=!0,f},a=Al[e],o=t>1,l="#ffd23f",c=[$(ae(.84,.9,.14,20),"#cfd3d6",0,.07,0),$(ae(.86,.86,.06,20),a,0,.13,0),$(ae(.74,.74,.05,20),"#e9e4d8",0,.155,0)];for(let h=0;h<=t;h++)c.push($(Se(.1,7,5),o?l:"#fff",-.14*t+h*.28,.2,.82));if(n.add(r(Pe(c)),s),s.position.y=.18,n.turn=s,i===0){s.add(r(Pe([$(ts(.44,1.1,12),"#e0457b",0,.52,0),$(ae(.2,.27,.42,10),"#e0457b",0,.95,0),...[0,1,2,3,4,5,6].map(u=>$(Se(.05,5,4),u%2?"#fff":l,Math.cos(u*.9)*(.38-u*.02),.2+u*.11,Math.sin(u*.9)*(.38-u*.02))),...Of(1.34),$(Se(.285,11,8),o?l:"#7a3fa0",0,1.38,-.06,0,0,0,1,1.05,.95),$(ts(.3,.34,11),o?l:"#7a3fa0",0,1.12,-.02),$(ae(.07,.07,.4,6),"#d39a66",-.3,.9,.12,.5,0,-.6),$(te(.56,.3,.4),"#a06b3e",-.5,.17,-.2,0,.4),...[0,1,2].map(u=>$(te(.12,.05,.34),["#2b7de0","#ff7420","#36c275"][u],-.5+(u-1)*.13,.36,-.2,.5,.4))])));let h=new sn;if(h.position.set(.27,1.06,0),h.add(r(Pe([$(ae(.065,.065,.5,6),"#d39a66",0,.24,0),...gh(o?l:"#2b7de0").map(u=>(u.applyMatrix4(new ye().makeRotationX(.4).setPosition(0,.58,.02)),u))]))),t){let u=r(Pe(gh("#ff7420")));u.position.set(0,.74,-.02),u.rotation.x=.4,h.add(u)}s.add(h),n.swing=h}else if(i===1){s.add(r(Pe([$(te(1.05,.5,.66),"#e8413c",0,.38,0),$(te(1.12,.07,.74),"#f4f1e6",0,.66,0),$(ae(.17,.17,.07,10),"#1b2028",.56,.17,0,0,0,1.57),$(ae(.17,.17,.07,10),"#1b2028",-.56,.17,0,0,0,1.57),...[0,1,2].map(u=>$(ae(.085,.065,.2,9),"#c9823f",-.36+u*.2,.79,-.2)),...[0,1,2].map(u=>$(ae(.088,.088,.05,9),"#fff3dc",-.36+u*.2,.91,-.2)),$(ae(.03,.03,1.5,5),"#c6d0d8",0,1.2,-.3),$(ts(.86,.36,8),o?l:a,0,1.95,-.3),...[0,1,2,3].map(u=>$(ts(.868,.362,8,1),"#fff",0,1.949,-.3,0,0,0,.001,1,.001))])));let h=new sn;h.position.set(.1,1,.12),h.add(r(Pe([$(ae(.27,.33,.5,12),"#dfe6ea",0,0,0),$(ae(.1,.27,.12,12),"#c6d0d8",0,.3,0),$(Se(.06,6,5),"#1b2028",0,.39,0),$(ae(.05,.085,.62,8),"#dfe6ea",0,.12,.42,1.15),$(Tl(.2,.035,3.14),"#1b2028",0,.02,-.3,0,1.57,1.57)]))),t&&h.scale.setScalar(1+t*.15),s.add(h),n.drum=h}else if(i===2){s.add(r(Pe([...[-1,1].flatMap(f=>[$(te(.14,.14,1.4),"#8a5a34",f*.42,.12,0),$(te(.12,1,.14),"#a06b3e",f*.42,.55,.1,-.2),$(te(.12,.9,.12),"#7a4f2c",f*.42,.5,-.25,.5)]),$(ae(.08,.08,1,7),o?l:a,0,1,0,0,0,1.57),...[.5,-.5].flatMap(f=>[.56,-.56].map(d=>$(ae(.18,.18,.1,10),"#5d3820",d,.18,f,0,0,1.57)))])));let h=new sn;h.position.y=1,h.add(r(Pe([$(te(.12,.12,1.5),"#c08a50",0,0,-.45),$(ae(.28,.16,.16,9),"#8a5a34",0,.08,-1.15),$(te(.34,.34,.3),"#6b4a30",0,-.02,.36)])));let u=r(Gf(),1);u.scale.setScalar(.62+t*.08),u.position.set(0,.3,-1.15),h.add(u),s.add(h),n.arm=h,n.ammo=u}else if(i===3){s.add(r(Pe([$(ae(.4,.46,.3,10),"#39424e",0,.15,0),$(ae(.43,.43,.05,12),"#c6d0d8",0,.31,0),$(te(.17,.34,.18),"#24384f",.11,.5,0),$(te(.17,.34,.18),"#24384f",-.11,.5,0),$(ae(.22,.27,.5,10),"#fff",0,.9,0),$(te(.3,.36,.03),o?l:a,0,.84,.25),...Of(1.34,"#a9683c"),$(ae(.19,.22,.17,12),"#1f1f2b",0,1.56,0),$(te(.2,.05,.05),"#1b1210",0,1.28,.22),$(ae(.06,.06,.66,6),"#a9683c",.26,1.36,0,0,0,-.35),$(ae(.06,.06,.66,6),"#a9683c",-.26,1.36,0,0,0,.35)])));let h=new sn;h.position.y=1.86;let u=[$(ae(.62,.56,.05,22),o?"#ffd98a":"#f2d9a2",0,0,0)];for(let f=0;f<9;f++)u.push($(ae(.07,.07,.02,7),"#c98a4a",Math.cos(f*2.4)*(.12+f*.05),.03,Math.sin(f*2.4)*(.12+f*.05)));h.add(r(Pe(u))),h.scale.setScalar(1+t*.12),s.add(h),n.roti=h}else{s.add(r(Pe([$(te(.66,.16,1.5),"#39424e",0,.3,0),$(te(.64,.56,.46),o?l:a,0,.64,.5),$(te(.56,.24,.04),"#bfe9ff",0,.76,.74),$(te(.05,.26,.34),"#bfe9ff",.33,.76,.5),$(te(.05,.26,.34),"#bfe9ff",-.33,.76,.5),$(Se(.06,6,5),"#fff6cc",.22,.48,.74),$(Se(.06,6,5),"#fff6cc",-.22,.48,.74),$(te(.72,.3,.05),"#8a5a34",0,.52,-.74),$(te(.05,.3,.94),"#8a5a34",.35,.52,-.26),$(te(.05,.3,.94),"#8a5a34",-.35,.52,-.26),...[[.3,-.5],[-.3,-.5],[.3,.5],[-.3,.5]].map(([u,f])=>$(ae(.18,.18,.12,11),"#1b2028",u,.2,f,0,0,1.57)),...[0,1,2,3,4,5].map(u=>$(te(.28,.12,.36),u%2?"#e6e2d4":"#fffdf2",u%2?.16:-.16,.5+Math.floor(u/2)*.13,-.44+u%3*.2,0,u*.2)),...[0,1,2].map(u=>$(te(.3,.03,.04),"#8a93a0",-.16,.58+u*.13,-.24))])));let h=r(Pe([$(ts(.24+t*.06,.46,12,1),o?"#ff7420":"#e8413c",0,0,.24,-1.57),$(ae(.06,.06,.14,7),"#fff",0,0,0,1.57),$(ae(.03,.03,.2,5),"#39424e",0,-.14,0)]));h.position.set(0,1.1,.5),s.add(h),n.horn=h}return n.scale.setScalar(.92),s.scale.setScalar(1+t*.07),n}function Gf(){let i=[$(Se(.4,10,8),"#8fa32e",0,0,0,0,0,0,1,1.12,1),$(ae(.05,.06,.22,5),"#6b4a22",0,.52,0)];for(let t=0;t<40;t++){let e=1-2*(t+.5)/40,n=Math.sqrt(1-e*e),s=t*2.4,r=new N(Math.cos(s)*n,e,Math.sin(s)*n),a=new an().setFromUnitVectors(new N(0,1,0),r),o=new Mn().setFromQuaternion(a);i.push($(ts(.075,.18,4),t%3?"#a9bd3a":"#74871f",r.x*.43,r.y*.48,r.z*.43,o.x,o.y,o.z))}return Pe(i)}var Vf=()=>[Pe(gh()),$(wl(.24),"#c9823f"),Gf(),$(Se(.01,4,3),"#000"),$(Se(.01,4,3),"#000"),Pe([$(Se(.3,10,8),"#7a5230"),$(Se(.05,5,4),"#3a2415",.08,.08,.27),$(Se(.05,5,4),"#3a2415",-.08,.08,.27),$(Se(.05,5,4),"#3a2415",0,-.05,.29)])],a2=[{bg:"#8fd0ea",hs:"#eaf6ff",hg:"#8f8f7a",hi:1.9,sc:"#fff0d0",si:2.5,d:[-26,26,14]},{bg:"#101a40",hs:"#b9c8ff",hg:"#4a5678",hi:2.2,sc:"#d4e0ff",si:2.1,d:[16,34,14],night:1},{bg:"#f2a272",hs:"#ffe6d8",hg:"#8a7c78",hi:1.8,sc:"#ffd0a0",si:2.6,d:[24,28,16],night:0}],o2=["#f6ead2","#f3dcc0","#e9eef0","#fbe3a8","#dfe9dc","#f4cfc0"],l2=["#b5533a","#a3482f","#8a5a44","#6f6a72","#c0683f"],c2=["#f6dcb4","#cfe2e6","#f3cdc4","#dfe6c8","#f1e6d4","#dcd6ea"],h2=["#e8413c","#2b7de0","#ffd23f","#36b37e","#ff7ab0","#ff7420","#12b5a6"];function Bf(i,t,e){return ph(128,128,(n,s,r)=>{n.fillStyle="#fff",n.fillRect(0,0,s,r);for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=s/e,c=r/t,h=i&&(a*7+o*5+a*o)%3;n.fillStyle=h?"#ffe08a":i?"#4a5578":"#7fb4c8",n.fillRect(o*l+l*.22,a*c+c*.24,l*.56,c*.5)}})}function Wf(i,t){let e=a2[i.map],n=er[i.map],s=new sn,r=dh(i.map*17+5),a=i.P,o=[],l=(...z)=>o.push($(...z)),c=new He,h=new ce,u=z=>z[Math.floor(r()*z.length)],f=new Wr().load("/zmap"+i.map+".jpg");f.colorSpace=qe,f.anisotropy=8;let d=new Ie(new bn($e*2,Je*2).rotateX(-Math.PI/2),new mn({map:f}));d.receiveShadow=!0,s.add(d),l(te($e*2+.5,1.1,Je*2+.5),"#7a5a42",0,-.58,0),l(te($e*2+.9,.34,Je*2+.9),"#4b3a2a",0,-1.2,0);let m=[],y=[],p=(z,ot,et,_t)=>{for(let ut of a.seg){let L=-ut.dy*et,ie=ut.dx*et,qt=[ut.x-ut.dx*0,ut.y-ut.dy*0],Qt=[ut.x+ut.dx*(ut.l+0),ut.y+ut.dy*(ut.l+0)],pt=(fe,zt)=>m.push(we(fe[0]+L*zt),ot,Te(fe[1]+ie*zt));pt(qt,1),pt(Qt,1),pt(qt,-1),pt(qt,-1),pt(Qt,1),pt(Qt,-1),h.set(_t);for(let fe=0;fe<6;fe++)h.toArray(y,y.length);for(let fe=0;fe<10;fe++){let zt=fe/10*6.283,Yt=(fe+1)/10*6.283;m.push(we(Qt[0]),ot,Te(Qt[1]),we(Qt[0]+Math.cos(Yt)*et),ot,Te(Qt[1]+Math.sin(Yt)*et),we(Qt[0]+Math.cos(zt)*et),ot,Te(Qt[1]+Math.sin(zt)*et));for(let T=0;T<3;T++)h.toArray(y,y.length)}}};p(0,.02,.34,"#e9c46a"),p(0,.03,.3,e.night?"#5d6480":"#6d7280");let _=new Be;_.setAttribute("position",new ue(m,3)),_.setAttribute("color",new ue(y,3)),_.setAttribute("normal",new ue(m.map((z,ot)=>ot%3===1?1:0),3));let M=new Ie(_,Kn({side:dn}));M.receiveShadow=!0,s.add(M);let w=new Ze(new Gr(new bi([[-.16,-.14],[0,.02],[.16,-.14],[.16,-.02],[0,.16],[-.16,-.02]].map(z=>new dt(...z)))).rotateX(-Math.PI/2),new Ye({color:"#ffe9b0",side:dn,transparent:!0,opacity:.8}),Math.floor(a.L/1.1));s.add(w);let b=[],C=[],E=(z,ot)=>Math.round(z)+","+Math.round(ot),g=new Map,S=[],I=[],R=[],F=[],B=(z,ot,et,_t,ut,Mt,L,ie,qt)=>{z.push({x:ot,y:et,w:_t,h:ut,d:Mt,rot:L,c:ie,...qt})};for(let[z,ot,et,_t,ut,Mt,L]of n.b){let ie=-ut*Math.PI/180;if(L===1){let qt=Math.max(1,Math.round(et/.13)),Qt=et/qt;for(let pt=0;pt<qt;pt++){let fe=(pt+.5)*Qt-et/2,zt=Math.cos(-ie),Yt=Math.sin(-ie);B(R,z+zt*fe,ot+Yt*fe,Qt*2*.98,Mt*(.94+r()*.12)*1.05,_t*2*.94,ie,u(c2)),B(F,z+zt*fe,ot+Yt*fe,Qt*2*.96,.15,_t*2+.06,ie,u(h2),{yy:.34})}}else if(Mt>1){if(Math.abs(z-7.5)+Math.max(et,_t)/2>8.7||Math.abs(ot-5.5)+Math.max(et,_t)/2>6.7)continue;B(R,z,ot,et*2,Mt,_t*2,ie,"#f3e6cf",{tall:1})}else{let qt=u(o2);B(S,z,ot,et*2*.94,Mt*.68,_t*2*.9,ie,qt);let Qt=et<_t;B(I,z,ot,(Qt?et:_t)*2*(et/_t>.6&&et/_t<1.6?1:1.02),Mt*.52,(Qt?_t:et)*2*.97,ie+(Qt?0:Math.PI/2),u(l2),{yy:Mt*.68})}}let O=z=>{let ot=te(1,1,1).translate(0,.5,0);return new Ze(ot,new mn({map:z}),1)},k=(z,ot,et,_t=!0)=>{let ut=new Ze(ot,et,Math.max(1,z.length));return ut.count=z.length,z.forEach((Mt,L)=>{c.position.set(we(Mt.x),Mt.yy||0,Te(Mt.y)),c.rotation.set(0,Mt.rot,0),c.scale.set(Mt.w,Mt.h,Mt.d),c.updateMatrix(),ut.setMatrixAt(L,c.matrix),ut.setColorAt(L,h.set(Mt.c));let ie=E(Mt.x,Mt.y);g.has(ie)||g.set(ie,[]),g.get(ie).push([ut,L,c.matrix.clone()])}),ut.castShadow=_t,ut.receiveShadow=!0,s.add(ut),ut},W=()=>{let z=te(1,1,1).translate(0,.5,0),ot=z.attributes.uv;for(let et=8;et<16;et++)ot.setXY(et,.02,.02);return z},Q=(()=>{let z=new Be,ot=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,0],[.5,1,0]],et=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]];return z.setAttribute("position",new ue(et.flat().flatMap(_t=>ot[_t]),3)),z.computeVertexNormals(),z})(),G=(z,ot)=>new mn({map:Bf(e.night,z,ot),...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}});k(S,W(),G(2,2)),k(I,Q,new mn({})),k(R.filter(z=>!z.tall),W(),G(3,2)),k(F,W(),new mn({...e.night&&{emissive:"#555",emissiveIntensity:.6}}),!1);let nt=Bf(e.night,4,4);nt.wrapS=nt.wrapT=Vi;let Y=new mn({map:nt,color:"#f6ead8",...e.night&&{emissive:"#6a5a3a",emissiveIntensity:.35}}),at=new mn({color:"#b7a894"}),vt=z=>{let ot=new Rn(z.w,z.h,z.d).translate(0,z.h/2,0),et=ot.attributes.uv;for(let ut=0;ut<24;ut++){let Mt=Math.floor(ut/4),L=Mt<2?z.d:z.w;Mt===2||Mt===3||et.setXY(ut,et.getX(ut)*Math.max(1,Math.round(L/1.1)),et.getY(ut)*Math.max(.5,z.h/.95))}let _t=new Ie(ot,[Y,Y,at,at,Y,Y]);_t.position.set(we(z.x),0,Te(z.y)),_t.rotation.y=z.rot,_t.castShadow=_t.receiveShadow=!0,s.add(_t)};R.filter(z=>z.tall).forEach(vt);for(let z of n.p){let ot=new bi;for(let ut=2;ut<z.length;ut+=2)ot[ut===2?"moveTo":"lineTo"](we(z[ut]),-Te(z[ut+1]));let et=new kr(ot,{depth:z[0],bevelEnabled:!1}).rotateX(-Math.PI/2);{let ut=et.attributes.uv,Mt=et.attributes.position,L=et.attributes.normal;for(let ie=0;ie<ut.count;ie++)Math.abs(L.getY(ie))<.5&&ut.setXY(ie,(Math.abs(L.getX(ie))>Math.abs(L.getZ(ie))?Mt.getZ(ie):Mt.getX(ie))/1.1,Mt.getY(ie)/.95)}let _t=new Ie(et,[at,Y]);_t.castShadow=_t.receiveShadow=!0,s.add(_t)}let Rt=[];for(let z=0;z<n.t.length;z+=4)Rt.push({x:n.t[z],y:n.t[z+1],w:.45+r()*.35,rot:r()*6.3,c:u(["#ffffff","#e6ffd8","#fff6cc"])});Rt.forEach(z=>{z.h=z.d=z.w}),k(Rt,Pe([$(ae(.07,.11,.5,5),"#6b4a30",0,.25,0),$(wl(.52),"#3f9a3f",0,.86,0,0,0,0,1,.85,1),$(wl(.34),"#57b348",.3,.72,.14),$(wl(.32),"#348a3c",-.28,.74,-.12)]),oa());let Jt=[],tt=[];for(let z=1.5,ot=0;z<a.L-1;z+=1.7,ot++){let et=a.seg.find(Mt=>z<=Mt.s+Mt.l)||a.seg[0],_t=z-et.s,ut=ot%2?1:-1;Jt.push([et.x+et.dx*_t-et.dy*ut*.42,et.y+et.dy*_t+et.dx*ut*.42]),ot%3===1&&tt.push({x:et.x+et.dx*_t+et.dy*ut*.4,y:et.y+et.dy*_t-et.dx*ut*.4,w:1,h:1,d:1,rot:Math.atan2(et.dx,et.dy),c:u(["#e8413c","#2b7de0","#ffffff","#ffd23f","#c6d0d8"])})}k(tt,Pe([$(te(.2,.1,.42),"#fff",0,.1,0),$(te(.17,.09,.2),"#fff",0,.19,-.02),$(te(.174,.05,.16),"#33475c",0,.2,-.02),...[[.09,.13],[-.09,.13],[.09,-.13],[-.09,-.13]].map(([z,ot])=>$(ae(.045,.045,.04,7),"#111",z,.05,ot,0,0,1.57))]),Kn());for(let[z,ot]of Jt)l(ae(.03,.04,1.05,5),"#dfe5e8",we(z),.52,Te(ot)),l(Se(.075,6,5),e.night?"#fff0b0":"#fff",we(z),1.08,Te(ot));if(e.night){let z=new Ze(new bn(2.6,2.6).rotateX(-Math.PI/2),new Ye({color:"#ffb95e",map:ph(64,64,ot=>{let et=ot.createRadialGradient(32,32,0,32,32,32);et.addColorStop(0,"#fff"),et.addColorStop(1,"#000"),ot.fillStyle=et,ot.fillRect(0,0,64,64)}),transparent:!0,opacity:.5,depthWrite:!1,blending:Js}),Jt.length);Jt.forEach(([ot,et],_t)=>{c.position.set(we(ot),.045,Te(et)),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix(),z.setMatrixAt(_t,c.matrix)}),s.add(z)}let yt=a.seg[0],Lt=Math.max(-$e-.2,Math.min($e+.2,we(yt.x))),Ut=Math.max(-Je-.2,Math.min(Je+.2,Te(yt.y))),St=new Ie(new Yi(.95,.16,8,24),new Ye({color:"#7dff6a"}));St.position.set(Lt,.9,Ut),St.rotation.y=Math.atan2(yt.dx,yt.dy);let Wt=new Ie(new Si(.9,24),new Ye({color:"#1f5a2a",side:dn,transparent:!0,opacity:.85}));St.add(Wt),s.add(St);let kt=((z,ot,et)=>{let _t=ph(512,128,(Mt,L,ie)=>{Mt.font='400 54px "Bowlby One","Noto Sans SC",Impact,sans-serif';let qt=Math.min(490,Mt.measureText(z).width+56);Mt.fillStyle=ot,Mt.beginPath(),Mt.roundRect(L/2-qt/2,10,qt,94,24),Mt.fill(),Mt.beginPath(),Mt.moveTo(L/2-16,102),Mt.lineTo(L/2+16,102),Mt.lineTo(L/2,126),Mt.fill(),Mt.fillStyle=et,Mt.textAlign="center",Mt.fillText(z,L/2,77,450)}),ut=new Os(new Wi({map:_t,depthTest:!1}));return ut.scale.set(5.6,1.4,1),ut.renderOrder=9,ut})(t,"#ffd23f","#14263a"),ne=i.map===1?4.3:2.6;kt.position.set(we(a.end[0]),ne,Te(a.end[1])),s.add(kt);let oe=a.seg[a.seg.length-1],st=new Ie(new Hr(.55,.75,28).rotateX(-Math.PI/2),new Ye({color:"#ffd23f",transparent:!0,opacity:.9}));st.position.set(we(oe.x+oe.dx*oe.l),.06,Te(oe.y+oe.dy*oe.l)),s.add(st);let mt=new Ie(Pe(o),Kn());return mt.receiveShadow=!0,s.add(mt),{G:s,K:e,tick:z=>{St.scale.setScalar(1+Math.sin(z*4)*.06),Wt.rotation.z=z,st.scale.setScalar(1+Math.sin(z*3)*.14),kt.position.y=ne+Math.sin(z*2)*.12;for(let ot=0;ot<w.count;ot++){let et=(ot/w.count*a.L+z*.55)%a.L,_t=a.seg.find(Mt=>et<=Mt.s+Mt.l)||a.seg[0],ut=et-_t.s;c.position.set(we(_t.x+_t.dx*ut),.05,Te(_t.y+_t.dy*ut)),c.rotation.set(0,Math.atan2(-_t.dx,-_t.dy),0),c.scale.setScalar(.9),c.updateMatrix(),w.setMatrixAt(ot,c.matrix)}w.instanceMatrix.needsUpdate=!0},cover:(z,ot,et)=>{for(let[_t,ut,Mt]of g.get(z+","+ot)||[])et?(c.scale.setScalar(0),c.position.set(0,-9,0),c.updateMatrix(),_t.setMatrixAt(ut,c.matrix)):_t.setMatrixAt(ut,Mt),_t.instanceMatrix.needsUpdate=!0},dispose(){s.traverse(z=>{z.geometry&&z.geometry.dispose();for(let ot of[].concat(z.material||[]))ot.map&&ot.map.dispose(),ot.dispose()})}}}var ee=i=>document.getElementById(i),I3=matchMedia("(prefers-reduced-motion:reduce)").matches,Xf=matchMedia("(pointer:coarse)").matches,Yf={en:{sub:"Zombies are walking down the real streets of Johor Bahru. Stop them with slippers and durians.",nm:"Your nickname",ph:"e.g. Uncle Parking",co:"Defend with everyone",solo:"Play alone",mp:"Neighbourhood for playing alone",how:"1. Tap a helper at the bottom. 2. Tap a house or grass beside the road. 3. Tap zombies to throw coconuts at them.",info:"Up to 4 people defend together, each with their own money. Other players see only your nickname and what you build, so please don\u2019t use your real name. Streets and buildings follow the real map, but the heights are made up.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Save the market!","Save the apartments!","Save the water park!"],life:"lives",wave:"Wave",next:"Start now",son:"Sound on",soff:"Sound off",quit:"Leave",up:"Upgrade",sell:"Sell",max:"Top level",tw:["Mak Cik Slippers","Teh Tarik Hose","Durian Catapult","Roti Canai Spinner","Old Newspaper Lorry"],td:["Throws slippers fast. Never misses.","Sticky tea slows zombies down.","Slow, but hits a whole crowd.","Whacks everyone nearby and pushes them back.","Its loudspeaker makes nearby helpers faster and confuses zombies."],t0:"Tap a helper below, then tap beside the road",t1:"Tap a house or grass to put it there",other:"This belongs to ",poor:"Not enough money",bad:"Not there, please",w:["They\u2019re coming!","More of them!","Food riders! Fast ones!","Gym bros! Tough ones!","THE LANDLORD WANTS RENT!"],lose:["They ate the char kuey teow!","My parking spot!","Not the wifi!"],clr:"Wave cleared!",join:"# came to help",left:"# left",win:"The neighbourhood is safe!",win2:"Everyone go and makan. You earned it.",over:"The zombies got in",over2:"Now they\u2019re queueing for bubble tea.",st:"Waves: @. Zombies sent home: #.",best:"Your best: wave #",again:"Play again",menu:"Menu",share:"Share",copied:"Copied",msg:"I defended # until wave @ with slippers and durians \u{1F602} Can you save it?",lost:"Connection lost. You can still play alone.",nogl:"This browser cannot show 3D. Please try Chrome or Safari.",catch:"Joining a game in progress..."},zh:{sub:"\u50F5\u5C38\u6CBF\u7740\u65B0\u5C71\u771F\u5B9E\u7684\u9A6C\u8DEF\u8D70\u6765\u4E86\uFF0C\u7528\u62D6\u978B\u548C\u69B4\u83B2\u6321\u4F4F\u4ED6\u4EEC\u3002",nm:"\u4F60\u7684\u82B1\u540D",ph:"\u4F8B\u5982\uFF1A\u505C\u8F66\u963F\u4F2F",co:"\u8DDF\u5927\u5BB6\u4E00\u8D77\u5B88",solo:"\u81EA\u5DF1\u73A9",mp:"\u81EA\u5DF1\u73A9\u7684\u5730\u533A",how:"1. \u70B9\u4E0B\u9762\u7684\u5E2E\u624B\u30022. \u70B9\u9A6C\u8DEF\u65C1\u8FB9\u7684\u623F\u5B50\u6216\u8349\u5730\u30023. \u70B9\u50F5\u5C38\u53EF\u4EE5\u4E22\u6930\u5B50\u3002",info:"\u6700\u591A 4 \u4E2A\u4EBA\u4E00\u8D77\u5B88\uFF0C\u6BCF\u4E2A\u4EBA\u6709\u81EA\u5DF1\u7684\u94B1\u3002\u522B\u4EBA\u53EA\u4F1A\u770B\u5230\u4F60\u7684\u82B1\u540D\u548C\u4F60\u653E\u7684\u5E2E\u624B\uFF0C\u8BF7\u4E0D\u8981\u7528\u771F\u540D\u3002\u9A6C\u8DEF\u548C\u5EFA\u7B51\u7167\u771F\u5B9E\u5730\u56FE\u505A\uFF0C\u697C\u7684\u9AD8\u5EA6\u662F\u4F30\u8BA1\u7684\u3002",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["\u5B88\u4F4F\u5DF4\u5239\uFF01","\u5B88\u4F4F\u516C\u5BD3\uFF01","\u5B88\u4F4F\u6C34\u4E0A\u4E50\u56ED\uFF01"],life:"\u6761\u547D",wave:"\u7B2C",next:"\u73B0\u5728\u5F00\u59CB",son:"\u58F0\u97F3 \u5F00",soff:"\u58F0\u97F3 \u5173",quit:"\u79BB\u5F00",up:"\u5347\u7EA7",sell:"\u5356\u6389",max:"\u6700\u9AD8\u7EA7",tw:["\u62D6\u978B Mak Cik","\u62C9\u8336\u6C34\u67AA","\u69B4\u83B2\u6295\u77F3\u673A","\u7529\u5370\u5EA6\u714E\u997C","\u6536\u65E7\u62A5\u7EB8\u7F57\u91CC"],td:["\u4E22\u62D6\u978B\u5F88\u5FEB\uFF0C\u4ECE\u6765\u4E0D\u4F1A\u4E22\u4E0D\u4E2D\u3002","\u9ECF\u9ECF\u7684\u62C9\u8336\uFF0C\u8BA9\u50F5\u5C38\u8D70\u6162\u3002","\u6BD4\u8F83\u6162\uFF0C\u4F46\u4E00\u6B21\u6253\u4E00\u5927\u7FA4\u3002","\u6253\u5230\u65C1\u8FB9\u5168\u90E8\u50F5\u5C38\uFF0C\u8FD8\u4F1A\u63A8\u56DE\u53BB\u3002","\u5587\u53ED\u4E00\u54CD\uFF0C\u65C1\u8FB9\u7684\u5E2E\u624B\u66F4\u5FEB\uFF0C\u50F5\u5C38\u4F1A\u5446\u4F4F\u3002"],t0:"\u5148\u70B9\u4E0B\u9762\u7684\u5E2E\u624B\uFF0C\u518D\u70B9\u9A6C\u8DEF\u65C1\u8FB9",t1:"\u70B9\u623F\u5B50\u6216\u8349\u5730\uFF0C\u653E\u5728\u90A3\u91CC",other:"\u8FD9\u662F\u522B\u4EBA\u7684\uFF1A",poor:"\u94B1\u4E0D\u591F",bad:"\u8FD9\u91CC\u4E0D\u80FD\u653E",w:["\u6765\u4E86\u6765\u4E86\uFF01","\u8D8A\u6765\u8D8A\u591A\uFF01","\u5916\u5356\u50F5\u5C38\uFF01\u8DD1\u5F88\u5FEB\uFF01","\u5065\u8EAB\u50F5\u5C38\uFF01\u5F88\u786C\uFF01","\u623F\u4E1C\u6765\u6536\u79DF\u4E86\uFF01"],lose:["\u4ED6\u4EEC\u5403\u6389\u4E86\u7092\u7CBF\u6761\uFF01","\u6211\u7684\u505C\u8F66\u4F4D\uFF01","\u4E0D\u8981\u52A8\u6211\u7684 wifi\uFF01"],clr:"\u8FD9\u4E00\u6CE2\u5B88\u4F4F\u4E86\uFF01",join:"# \u6765\u5E2E\u5FD9\u4E86",left:"# \u79BB\u5F00\u4E86",win:"\u6574\u4E2A\u82B1\u56ED\u90FD\u5B89\u5168\u4E86\uFF01",win2:"\u5927\u5BB6\u53BB\u5403\u996D\u5427\uFF0C\u4F60\u4EEC\u5E94\u5F97\u7684\u3002",over:"\u50F5\u5C38\u8FDB\u6765\u4E86",over2:"\u73B0\u5728\u4ED6\u4EEC\u5728\u6392\u961F\u4E70\u73CD\u73E0\u5976\u8336\u3002",st:"\u5B88\u5230\u7B2C @ \u6CE2\uFF0C\u9001\u8D70 # \u53EA\u50F5\u5C38\u3002",best:"\u4F60\u7684\u6700\u4F73\uFF1A\u7B2C # \u6CE2",again:"\u518D\u73A9\u4E00\u6B21",menu:"\u4E3B\u9875",share:"\u5206\u4EAB",copied:"\u5DF2\u590D\u5236",msg:"\u6211\u7528\u62D6\u978B\u548C\u69B4\u83B2\u5B88 #\uFF0C\u5B88\u5230\u7B2C @ \u6CE2 \u{1F602} \u4F60\u5B88\u5F97\u4F4F\u5417\uFF1F",lost:"\u65AD\u7EBF\u4E86\uFF0C\u8FD8\u662F\u53EF\u4EE5\u81EA\u5DF1\u73A9\u3002",nogl:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u80FD\u663E\u793A 3D\uFF0C\u8BF7\u7528 Chrome \u6216 Safari\u3002",catch:"\u6B63\u5728\u52A0\u5165\u8FDB\u884C\u4E2D\u7684\u6E38\u620F\u2026\u2026"},ms:{sub:"Zombi berjalan di jalan sebenar Johor Bahru. Halang mereka dengan selipar dan durian.",nm:"Nama samaran",ph:"cth. Pakcik Parking",co:"Bertahan bersama semua",solo:"Main sendiri",mp:"Kawasan untuk main sendiri",how:"1. Tekan pembantu di bawah. 2. Tekan rumah atau rumput tepi jalan. 3. Tekan zombi untuk baling kelapa.",info:"Sampai 4 orang boleh bertahan bersama, masing-masing ada duit sendiri. Pemain lain cuma nampak nama samaran dan apa yang anda letak, jadi jangan guna nama sebenar. Jalan dan bangunan ikut peta sebenar, tapi ketinggian bangunan cuma anggaran.",map:["Taman Setia Indah","Seri Austin","Mount Austin"],base:["Selamatkan pasar!","Selamatkan pangsapuri!","Selamatkan taman air!"],life:"nyawa",wave:"Gelombang",next:"Mula sekarang",son:"Bunyi on",soff:"Bunyi off",quit:"Keluar",up:"Naik taraf",sell:"Jual",max:"Tahap tertinggi",tw:["Mak Cik Selipar","Hos Teh Tarik","Lastik Durian","Pusing Roti Canai","Lori Surat Khabar Lama"],td:["Baling selipar laju. Tak pernah tersasar.","Teh melekit buat zombi perlahan.","Perlahan, tapi kena ramai sekali gus.","Pukul semua yang dekat dan tolak ke belakang.","Pembesar suara buat pembantu dekat jadi laju dan zombi keliru."],t0:"Tekan pembantu di bawah, kemudian tekan tepi jalan",t1:"Tekan rumah atau rumput untuk letak",other:"Ini milik ",poor:"Duit tak cukup",bad:"Tak boleh letak sini",w:["Mereka dah datang!","Makin ramai!","Zombi penghantar makanan! Laju!","Zombi gim! Kebal!","TUAN RUMAH MINTA SEWA!"],lose:["Mereka makan char kuey teow!","Parking saya!","Jangan kacau wifi!"],clr:"Gelombang selesai!",join:"# datang tolong",left:"# dah keluar",win:"Taman kita selamat!",win2:"Jom semua pergi makan.",over:"Zombi dah masuk",over2:"Sekarang mereka beratur beli bubble tea.",st:"Gelombang: @. Zombi dihantar balik: #.",best:"Terbaik anda: gelombang #",again:"Main lagi",menu:"Menu",share:"Kongsi",copied:"Disalin",msg:"Saya pertahankan # sampai gelombang @ guna selipar dan durian \u{1F602} Boleh lawan?",lost:"Sambungan terputus. Anda masih boleh main sendiri.",nogl:"Pelayar ini tak boleh papar 3D. Cuba Chrome atau Safari.",catch:"Menyertai permainan yang sedang berjalan..."}},jn="en",Qn="",ns=!1,es=2,Di=(i,t)=>{try{if(t===void 0)return localStorage.getItem(i);localStorage.setItem(i,t)}catch{return null}};{let i=Di("qs-lang"),t=navigator.languages||[navigator.language];jn=Yf[i]?i:t.some(e=>/^zh/i.test(e))?"zh":/^(ms|id)/i.test(t[0])?"ms":"en",Qn=Di("qs-nick")||"",ns=Di("siap-mute")==="1"}var Ke=()=>Yf[jn],qf=i=>i[Math.floor(Math.random()*i.length)],_h=i=>String(i).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),is;try{is=new aa({canvas:ee("c"),antialias:!0,powerPreference:"high-performance"})}catch{}is?u2():ee("start").innerHTML=`<h1>Zombi, Boss!</h1><p>${Ke().nogl}</p>`;function u2(){let i=new Ls,t=new nn(38,1,1,400),e=new Xs,n=new qs;i.add(e,n,n.target),is.shadowMap.enabled=!0,is.shadowMap.type=Zi,n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:110}),n.shadow.bias=-.0015,n.shadow.normalBias=.04;let s=Math.min(1.75,devicePixelRatio||1),r=null,a=null,o=0,l="menu",c=!1,h=null,u=-1,f=null,d=1,m=0,y=0,p=0,_=null,M=0,w=0,b=0,C=-1,E=-1,g=[],S=new N,I=new He,R=new ce;function F(){let A=innerWidth,D=innerHeight;is.setPixelRatio(s),is.setSize(A,D,!1),t.aspect=A/D;let q=A<D*.95,K=l==="menu"?.04:(D<480?98:Xf||A<620?124:130)/D*2,Ot=l==="menu"?.04:(A<620?104:58)/D*2,ft=q?1.27:.9;t.updateProjectionMatrix();let Tt=null;for(let Zt=24;Zt<130;Zt+=1)for(let _e=-9;_e<=9;_e+=1){let Ue=Math.cos(ft)*Zt,ti=Math.sin(ft)*Zt;q?(t.position.set(_e+Ue,ti,0),t.up.set(0,1,0),t.lookAt(_e,0,0)):(t.position.set(0,ti,_e+Ue),t.up.set(0,1,0),t.lookAt(0,0,_e)),t.updateMatrixWorld();let ei=!0;for(let ni of[-1,1])for(let pi of[-1,1])for(let Ni of[0,1.2])S.set(ni*($e+.4),Ni,pi*(Je+.4)).project(t),(Math.abs(S.x)>.99||S.y>1-Ot||S.y<-1+K)&&(ei=!1);if(ei){Tt=1,Zt=999;break}}}addEventListener("resize",()=>{F(),J()});function B(A){if(a&&a.m===A&&a.l===jn)return;a&&(i.remove(a.G),a.dispose()),a=Wf(fh(1,A),Ke().base[A]),a.m=A,a.l=jn,i.add(a.G);let D=a.K;i.background=new ce(D.bg),e.color.set(D.hs),e.groundColor.set(D.hg),e.intensity=D.hi,n.color.set(D.sc),n.intensity=D.si,n.position.set(...D.d)}let O=260,k=Kn(),W=zf().map(A=>new Ze(A,k,O)),Q=new Ze(kf(),Kn(),O*2),G=new Ze(Hf(),Kn(),O*2),nt=new Ze(new bn(1,1),new Ye({depthTest:!1,transparent:!0}),O*2);for(let A of[...W,Q,G])A.castShadow=!0,A.frustumCulled=!1,A.count=0,i.add(A);nt.frustumCulled=!1,nt.count=0,nt.renderOrder=8,i.add(nt);let Y=new ce("#fff");for(let A of[...W,nt])for(let D=0;D<A.instanceMatrix.count;D++)A.setColorAt(D,Y);let at=Vf().map((A,D)=>{let q=new Ze(A,D===2?oa():Kn(),60);return q.frustumCulled=!1,q.count=0,q.castShadow=!0,i.add(q),q}),vt=260,Rt=new Ze(new Rn(.13,.13,.13),new Ye,vt),Jt=[];Rt.frustumCulled=!1,i.add(Rt);for(let A=0;A<vt;A++)Rt.setColorAt(A,Y);let tt=0,yt=(A,D,q,K,Ot,ft=3,Tt=4,Zt=1)=>{for(let _e=0;_e<K;_e++){let Ue=tt++%vt;Jt[Ue]={x:A,y:D,z:q,vx:(Math.random()-.5)*ft,vy:Math.random()*Tt+1,vz:(Math.random()-.5)*ft,a:.5+Math.random()*.5,s:Zt*(.6+Math.random()*.8)},Rt.setColorAt(Ue,R.set(qf(Ot)))}Rt.instanceColor.needsUpdate=!0},Lt,Ut=(A,D=.12,q="triangle",K=A,Ot=.1,ft=0)=>{if(ns||!Lt)return;let Tt=Lt.createOscillator(),Zt=Lt.createGain(),_e=Lt.currentTime+ft;Tt.type=q,Tt.frequency.setValueAtTime(A,_e),Tt.frequency.exponentialRampToValueAtTime(Math.max(20,K),_e+D),Zt.gain.setValueAtTime(Ot,_e),Zt.gain.exponentialRampToValueAtTime(.001,_e+D),Tt.connect(Zt).connect(Lt.destination),Tt.start(_e),Tt.stop(_e+D)},St=()=>{try{Lt=Lt||new(window.AudioContext||window.webkitAudioContext),Lt.state==="suspended"&&Lt.resume()}catch{}};addEventListener("pointerdown",St),addEventListener("keydown",St);let Wt=0,pe=new Ie(new Si(1,48).rotateX(-Math.PI/2),new Ye({color:"#fff",transparent:!0,opacity:.22,depthWrite:!1})),kt=new Ie(new bn(1.9,1.9).rotateX(-Math.PI/2),new Ye({color:"#5dff7a",transparent:!0,opacity:.5,depthWrite:!1}));pe.renderOrder=3,pe.visible=kt.visible=!1,i.add(pe,kt);let ne=new Ze(new bn(1.84,1.84).rotateX(-Math.PI/2),new Ye({color:"#aaffb0",transparent:!0,opacity:.2,depthWrite:!1}),$e*Je);ne.visible=!1,ne.frustumCulled=!1,i.add(ne);let oe=Ne.map((A,D)=>{let q=Rl(D,0,0);return q.visible=!1,i.add(q),q}),st=A=>{let D=ee("say");D.textContent=A,D.classList.remove("on"),D.offsetWidth,D.classList.add("on")},mt=new Map,xt=A=>{let D=r&&r.pl.get(A);return D?D.ix:0};function Ft(A){let D=Rl(A.k,A.lv,xt(A.o));return D.position.set(we(A.x),0,Te(A.y)),D.born=p,i.add(D),mt.set(A.id,D),a.cover(A.x,A.y,!0),D}let z=A=>{let D=mt.get(A);D&&(i.remove(D),D.traverse(q=>q.geometry&&q.geometry.dispose()),mt.delete(A))};function ot(){for(let A of[...mt.keys()])z(A);for(let A of[...W,Q,G,nt,...at])A.count=0;u=-1,g=[],J(),ut()}function et(A){let D=Ke();for(let q of r.ev){let K=q[1];if(q[0]==="b")Ft(K),A||(yt(we(K.x),.3,Te(K.y),12,["#e9e4d8","#b5533a","#fff"],4,4),Ut(300,.12,"square",200,.08)),ut();else if(q[0]==="u"){let Ot=mt.get(K.id)?.turn.rotation.y||0;z(K.id);let ft=Ft(K);ft.turn.rotation.y=Ot,A||(yt(we(K.x),.6,Te(K.y),18,["#ffd23f","#fff"],4,6),[523,784].forEach((Tt,Zt)=>Ut(Tt,.14,"triangle",Tt,.1,Zt*.08)))}else if(q[0]==="s")z(K.id),a.cover(K.x,K.y,!1),A||yt(we(K.x),.3,Te(K.y),10,["#ffd23f"],3,5),ut();else{if(A)continue;if(q[0]==="f"){let Ot=mt.get(K.id);Ot&&(Ot.shot=p),p-Wt>.07&&(Wt=p,[()=>Ut(620,.06,"triangle",420,.035),()=>Ut(260,.14,"sine",140,.05),()=>Ut(170,.2,"square",90,.04),()=>Ut(210,.16,"triangle",480,.05),()=>{Ut(740,.1,"sawtooth",740,.03),Ut(590,.16,"sawtooth",590,.03,.12)}][K.k]())}else if(q[0]==="h"){let Ot=[["#2b7de0","#fff"],["#c9823f","#fff3dc"],["#8fa32e","#ffe08a","#a9bd3a"],0,0,["#7a5230","#fff"]][K.k];Ot&&yt(we(K.tx),.5,Te(K.ty),K.k===2?16:K.k===1?8:3,Ot,K.k===2?5:2.5,K.k===2?5:3,K.k===2?1.3:.8),K.k===2&&Ut(90,.22,"square",40,.09)}else if(q[0]==="k"){let[Ot,ft]=nr(r.P,K.d);yt(we(Ot),.7,Te(ft),K.k===4?50:10,["#8fb56a","#6f9450","#fffdf2","#d42a48"],K.k===4?8:3.5,K.k===4?9:5,K.k===4?1.8:1),p-Wt>.05&&(Wt=p,Ut(160+Math.random()*60,.16,"sawtooth",60,.05))}else q[0]==="x"?(st(qf(D.lose)),Ut(200,.5,"sawtooth",60,.13)):q[0]==="w"?(st(`${_t(r.wave)} ${r.wave%5===0?D.w[4]:r.wave%3===2?D.w[2]:r.wave===4?D.w[3]:r.wave===1?D.w[0]:r.wave===3?D.w[1]:""}`),[196,185,175].forEach((Ot,ft)=>Ut(Ot,.3,"sawtooth",Ot*.9,.08,ft*.2))):q[0]==="c"?(st(D.clr),[523,659,784].forEach((Ot,ft)=>Ut(Ot,.18,"triangle",Ot,.1,ft*.08))):q[0]==="j"&&c&&K!==Qn?st(D.join.replace("#",K)):q[0]==="l"&&c&&st(D.left.replace("#",K))}}r.ev.length=0}let _t=A=>jn==="zh"?`\u7B2C ${A} \u6CE2`:`${Ke().wave} ${A}`;function ut(){let A=0;if(r&&u>=0)for(let D=0;D<Je;D++)for(let q=0;q<$e;q++)ir(r,q,D)&&(I.position.set(we(q),.07,Te(D)),I.rotation.set(0,0,0),I.scale.setScalar(1),I.updateMatrix(),ne.setMatrixAt(A++,I.matrix));ne.count=A,ne.visible=A>0,ne.instanceMatrix.needsUpdate=!0,oe.forEach((D,q)=>D.visible=!1),pe.visible=kt.visible=!1,_=null}function Mt(A,D){ot(),B(D);for(let q=0;q<Je;q++)for(let K=0;K<$e;K++)a.cover(K,q,!1);r=fh(A,D),y=0,m=0,C=-1,E=-1,l="play",d=1,Yt(),F(),bt()}function L(){c=!1,ie(),o=1,Mt(1+Math.floor(Math.random()*1e9),es),bl(r,1,["j",Qn]),et()}function ie(){let A=h;if(h=null,A){try{A.send('{"t":"out"}')}catch{}A.close()}}let qt=A=>{h&&h.readyState===1&&h.send(JSON.stringify(A))},Qt=A=>{r&&(c?qt({t:"c",c:A}):(bl(r,o,A),et()))};function pt(){c=!0;let A=()=>qt({t:"in",n:Qn});if(h&&h.readyState===1)return A();let D;try{D=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/zombi-ws")}catch{return fe()}h=D,D.onopen=A,D.onclose=()=>{h===D&&(h=null,l==="menu"?fe():l==="play"&&(st(Ke().lost),setTimeout(()=>{c&&!h&&l==="play"&&zt(Ke().lost)},1800)))},D.onmessage=q=>{let K;try{K=JSON.parse(q.data)}catch{return}if(h===D)if(K.t==="start"){o=K.id,Qn=K.n,Mt(K.seed,K.map),K.tick>200&&st(Ke().catch);for(let[Ot,ft]of K.log)g.push([Ot,ft]);m=K.tick}else K.t==="k"&&r&&l!=="menu"&&(K.c&&g.push([m,K.c]),m=K.k)}}let fe=()=>zt(Ke().lost);function zt(A){c=!1,ie(),r=null,ot();for(let D=0;D<Je;D++)for(let q=0;q<$e;q++)a.cover(q,D,!1);l="menu",ee("pl").innerHTML="",B(es),Ct(typeof A=="string"?A:""),Yt(),F()}function Yt(){ee("start").hidden=l!=="menu",ee("end").hidden=l!=="end";for(let A of["top","shop","tip"])ee(A).hidden=l!=="play"}function T(A,D){for(let q=0;q<A;q++){for(;g.length&&g[0][0]<=r.tick;)for(let[K,Ot]of g.shift()[1])bl(r,K,Ot);if(Nf(r),D||et(),r.st==="win"||r.st==="over")break}D&&et(!0)}function x(A){if(c){let D=m-r.tick;if(D>30){T(Math.min(D-2,900),!0),y=0;return}y+=A*Li*(D>5?1.25:D<2?.8:1);let q=Math.min(Math.floor(y),D);q>0&&(y-=q,T(q)),y>1&&(y=1)}else{y+=Math.min(A,.25)*Li*d;let D=Math.floor(y);y-=D,T(D)}c&&r.wave!==E&&(E=r.wave,qt({t:"w",w:r.wave}))}function H(){if(l==="end")return;l="end",u=-1,ut(),J();let A=Ke(),D=r.st==="win",q=+Di("zombi-best-"+r.map)||0;r.wave>q&&Di("zombi-best-"+r.map,r.wave),c&&qt({t:"w",w:r.wave,over:1}),ee("end").innerHTML=`<h2 style="${D?"":"color:var(--r)"}">${D?A.win:A.over}</h2><p><b>${D?A.win2:A.over2}</b></p><p>${A.map[r.map]}. ${A.st.replace("@",r.wave).replace("#",r.kills)}</p>${r.pl.size>1?`<p>${[...r.pl.values()].sort((Tt,Zt)=>Zt.k-Tt.k).map(Tt=>`<b style="color:${Al[Tt.ix]}">${_h(Tt.n)}</b> ${Tt.k}`).join(" &nbsp; ")}</p>`:""}<p class="sm">${A.best.replace("#",Math.max(q,r.wave))}</p><div class="row"><button class="go" id="ag">${A.again}</button><button id="sh">${A.share}</button><button id="mu">${A.menu}</button></div>`;let K=c,Ot=r.map,ft=r.wave;ee("ag").onclick=()=>K?pt():L(),ee("mu").onclick=()=>zt(),ee("sh").onclick=async()=>{let Tt=A.msg.replace("#",A.map[Ot]).replace("@",ft)+" "+location.origin+"/zombi";try{navigator.share?await navigator.share({text:Tt}):(await navigator.clipboard.writeText(Tt),ee("sh").textContent=A.copied)}catch(Zt){Zt.name!=="AbortError"&&open("https://wa.me/?text="+encodeURIComponent(Tt),"_blank","noopener")}},(D?[523,659,784,1047]:[300,260,220,160]).forEach((Tt,Zt)=>Ut(Tt,.35,D?"triangle":"sawtooth",Tt,.12,Zt*.16)),Yt(),F()}let lt=null;function rt(){let A=new Ls,D=new nn(30,58/54,.1,30),q=new Xs("#fff","#998",2.2),K=new qs("#fff",2.2);K.position.set(3,5,4),A.add(q,K);let Ot=new aa({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Ot.setSize(116,108),lt=Ne.map((ft,Tt)=>{let Zt=Rl(Tt,0,0);return Zt.turn.rotation.y=Tt===2?2.3:.5,A.add(Zt),D.position.set(2.1,2.9,4.6),D.lookAt(0,Tt===1||Tt===3?1.02:.82,0),Ot.render(A,D),A.remove(Zt),Ot.domElement.toDataURL()}),Ot.dispose(),Ot.forceContextLoss&&Ot.forceContextLoss()}function bt(){let A=Ke();lt||rt(),ee("shop").innerHTML=A.tw.map((D,q)=>`<button data-k="${q}"><img src="${lt[q]}" alt=""><b>${D}</b><i>RM ${Ne[q].c[0]}</i></button>`).join(""),ee("quit").textContent=A.quit,ee("mute").textContent=ns?A.soff:A.son,ee("nx").textContent=A.next,ee("spd").hidden=c,ee("spd").textContent="x"+d}ee("shop").onclick=A=>{let D=A.target.closest("button");if(!D||!r)return;let q=+D.dataset.k;J(),u=u===q?-1:q,ut(),D.blur()};function At(){let A=Ke(),D=r.pl.get(o),q=D?Math.floor(D.m):0;ee("lv").innerHTML=`<svg width="20" height="18" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 17L2 9a5 5 0 1 1 8-6 5 5 0 1 1 8 6z" fill="#ff5f6a"/></svg>${r.lives}`,ee("lv").title=A.life,ee("mn").textContent="RM "+q;let K=r.st==="prep",Ot=Math.ceil(r.tm/Li);ee("wv").innerHTML=`${_t(K?r.wave+1:r.wave)}<small>/${uh}</small>`,ee("nx").hidden=!K,K&&(ee("nx").textContent=`${A.next} (${Ot})`);for(let Zt of ee("shop").children){let _e=+Zt.dataset.k;Zt.className=(u===_e?"on ":"")+(q<Ne[_e].c[0]?"no":"")}let ft=u>=0?`${A.tw[u]}: ${A.td[u]} ${A.t1}`:r.t.length?"":A.t0;ee("tip").hidden=l!=="play"||!ft,ee("tip").textContent!==ft&&(ee("tip").textContent=ft);let Tt=c?[...r.pl.values()].filter(Zt=>!Zt.off).map(Zt=>`<span style="border-color:${Al[Zt.ix]}">${_h(Zt.n)}</span>`).join(""):"";if(ee("pl")._h!==Tt&&(ee("pl")._h=Tt,ee("pl").innerHTML=Tt),f){let Zt=r.t.find(_e=>_e.id===f);if(!Zt)J();else if(ee("pu")){let _e=Ne[Zt.k].c[Zt.lv+1];ee("pu").disabled=Zt.lv>1||q<_e}}}function J(){f=null,ee("pan").hidden=!0,u<0&&(pe.visible=!1)}function it(A){let D=Ke(),q=ee("pan"),K=A.o===o,Ot=Ne[A.k].c[A.lv+1];f=A.id,q.innerHTML=`<b>${D.tw[A.k]}</b><p>${K?D.td[A.k]:D.other+_h(r.pl.get(A.o)?.n||"")}</p>${K?`<div class="row"><button id="pu">${A.lv>1?D.max:`${D.up}<br>RM ${Ot}`}</button><button id="ps">${D.sell}<br>RM ${Math.floor(A.sp*.7)}</button></div>`:""}`,q.hidden=!1,S.set(we(A.x),1.6,Te(A.y)).project(t);let ft=(S.x+1)/2*innerWidth,Tt=(1-S.y)/2*innerHeight;q.style.left=Math.max(6,Math.min(innerWidth-226,ft-110))+"px",q.style.top=(Tt>220?Math.max(6,Tt-q.offsetHeight-24):Math.min(innerHeight-q.offsetHeight-8,Tt+50))+"px",pe.position.set(we(A.x),.09,Te(A.y)),pe.scale.setScalar(Ne[A.k].r[A.lv]*2),pe.visible=!0,K&&(ee("pu").onclick=()=>{Qt(["u",A.id]),J()},ee("ps").onclick=()=>{Qt(["s",A.id]),J()})}let Et=new Zr,Bt=new vn(new N(0,1,0),0),P=new dt,j=(A,D=0)=>{P.set(A.clientX/innerWidth*2-1,1-A.clientY/innerHeight*2),Et.setFromCamera(P,t),Bt.constant=-D;let q=Et.ray.intersectPlane(Bt,new N);return q?[q.x/2+($e-1)/2,q.z/2+(Je-1)/2]:null};function ct(A){if(!r||u<0)return;let D=j(A);if(oe.forEach((ft,Tt)=>ft.visible=!1),!D||D[0]<-.5||D[1]<-.5||D[0]>$e-.5||D[1]>Je-.5){pe.visible=kt.visible=!1,_=null;return}let q=Math.round(D[0]),K=Math.round(D[1]);if(!ir(r,q,K)){let ft=9;for(let Tt=-1;Tt<2;Tt++)for(let Zt=-1;Zt<2;Zt++)if(ir(r,q+Tt,K+Zt)){let _e=(q+Tt-D[0])**2+(K+Zt-D[1])**2;_e<ft&&_e<.95&&(ft=_e,_=[q+Tt,K+Zt])}ft<9&&([q,K]=_)}let Ot=ir(r,q,K);_=Ot?[q,K]:null,kt.material.color.set(Ot?"#5dff7a":"#ff4d4d"),kt.position.set(we(q),.1,Te(K)),kt.visible=!0,pe.visible=Ot,Ot&&(pe.position.set(we(q),.09,Te(K)),pe.scale.setScalar(Ne[u].r[0]*2),oe[u].position.set(we(q),0,Te(K)),oe[u].visible=!0)}let gt=ee("c"),wt=0;gt.addEventListener("pointerdown",A=>{l!=="play"||!r||(A.preventDefault(),wt=1,J(),u>=0&&ct(A))}),gt.addEventListener("pointermove",A=>{l==="play"&&u>=0&&(wt||A.pointerType==="mouse")&&ct(A)}),addEventListener("pointerup",A=>{if(!wt||A.target!==gt){wt=0;return}if(wt=0,l!=="play"||!r)return;{let Tt=u>=0&&j(A,.5),Zt=Tt&&r.occ.get(Math.round(Tt[0])+","+Math.round(Tt[1]));if(Zt){u=-1,ut(),it(Zt);return}}if(u>=0){if(ct(A),!_){st(Ke().bad);return}let Tt=r.pl.get(o);if(!Tt||Tt.m<Ne[u].c[0]){st(Ke().poor),Ut(140,.15,"square",100,.08);return}Qt(["b",u,..._]),c?Tt.m<Ne[u].c[0]*2&&(u=-1):Tt.m<Ne[u].c[0]&&(u=-1),ut();return}let D=null,q=34**2,K=Xf?44**2:30**2;for(let Tt of r.z){let[Zt,_e]=nr(r.P,Tt.d);S.set(we(Zt),.8*di[Tt.k].z,Te(_e)).project(t);let Ue=((S.x+1)/2*innerWidth-A.clientX)**2+((1-S.y)/2*innerHeight-A.clientY)**2;Ue<K&&(!D||Ue<q)&&(q=Ue,D=Tt)}let Ot=j(A,.5),ft=Ot&&r.occ.get(Math.round(Ot[0])+","+Math.round(Ot[1]));if(ft&&(!D||q>18**2)){it(ft);return}D&&(Qt(["h",D.id]),Ut(330,.08,"triangle",200,.06))}),addEventListener("keydown",A=>{if(A.target.tagName==="INPUT"||l!=="play")return;let D=+A.key;D>=1&&D<=5?(u=u===D-1?-1:D-1,J(),ut()):A.key==="Escape"?(u=-1,J(),ut()):A.key===" "&&A.target.tagName!=="BUTTON"&&(A.preventDefault(),Qt(["n"]))}),ee("nx").onclick=A=>{Qt(["n"]),A.currentTarget.blur()},ee("spd").onclick=A=>{d=d===1?2:d===2?3:1,A.currentTarget.textContent="x"+d,A.currentTarget.blur()},ee("quit").onclick=()=>zt(),ee("mute").onclick=A=>{ns=!ns,Di("siap-mute",ns?"1":"0"),A.currentTarget.textContent=ns?Ke().soff:Ke().son,A.currentTarget.blur()};function Ct(A){let D=Ke();document.documentElement.lang=jn==="zh"?"zh-Hans":jn,ee("start").innerHTML=`<nav aria-label="Language">${[["zh","\u4E2D\u6587"],["en","English"],["ms","Melayu"]].map(([Ot,ft])=>`<button data-l="${Ot}" aria-pressed="${Ot===jn}">${ft}</button>`).join("")}</nav><h1>Zombi, Boss!</h1><p><b>${D.sub}</b></p>${A?`<p role="alert"><b>${A}</b></p>`:""}<form id="f"><label for="nick">${D.nm}</label><input id="nick" maxlength="10" autocomplete="off" placeholder="${D.ph}"><div class="row"><button class="go">${D.co}</button><button type="button" id="so">${D.solo}</button></div></form><span class="lb">${D.mp}</span><div class="trk">${D.map.map((Ot,ft)=>`<button data-n="${ft}" aria-pressed="${ft===es}">${Ot}</button>`).join("")}</div><p class="sm"><b>${D.how}</b></p><p class="sm">${D.info}</p>`,ee("nick").value=Qn;let q=()=>{Qn=ee("nick").value.trim(),Di("qs-nick",Qn)},K=()=>{q(),Qn||(Qn="Jiran"+Math.floor(10+Math.random()*90))};ee("start").querySelector("nav").onclick=Ot=>{let ft=Ot.target.closest("button");ft&&(q(),jn=ft.dataset.l,Di("qs-lang",jn),B(es),Ct())},ee("start").querySelector(".trk").onclick=Ot=>{let ft=Ot.target.closest("button");ft&&(q(),es=+ft.dataset.n,B(es),Ct())},ee("f").onsubmit=Ot=>{Ot.preventDefault(),K(),ee("nick").blur(),pt()},ee("so").onclick=()=>{K(),L()}}let Kt=new an;function ht(A){let D=[0,0,0,0,0],q=0,K=0;Kt.copy(t.quaternion);for(let ft of r.z){if(q>=O*2-2)break;let Tt=ft.pd+(ft.d-ft.pd)*A,[Zt,_e,Ue,ti]=nr(r.P,Math.max(0,Tt)),ei=di[ft.k].z*(ft.k===4?.86:.98),ni=Tt*(ft.k===1?9:7)/di[ft.k].z+ft.id,pi=ft.stun>0,Ni=we(Zt-ti*ft.o*.5),rr=Te(_e+Ue*ft.o*.5),Ui=Math.atan2(Ue,ti),Cl=Math.abs(Math.sin(ni))*.07*ei,ca=pi?Math.sin(p*30)*.12:Math.sin(ni)*.09;I.position.set(Ni,Cl,rr),I.rotation.set(.1,Ui,ca,"YXZ"),I.scale.setScalar(ei),I.updateMatrix(),W[ft.k].setMatrixAt(D[ft.k],I.matrix),W[ft.k].setColorAt(D[ft.k]++,R.set(ft.hit?"#ff7a7a":ft.slow?"#e0b27a":"#ffffff"));let ar=I.matrix.clone();for(let wn of[-1,1])I.position.set(wn*.13,.56,0),I.rotation.set(Math.sin(ni)*.7*wn,0,0),I.scale.setScalar(1),I.updateMatrix(),Q.setMatrixAt(q,I.matrix.premultiply(ar)),I.position.set(wn*(ft.k===2?.44:ft.k===4?.4:.28),1.08,.04),I.rotation.set(-1.45+Math.sin(ni*.7+wn)*.22,0,wn*.12),I.scale.setScalar(ft.k===2?1.5:1),I.updateMatrix(),G.setMatrixAt(q++,I.matrix.premultiply(ar));if(ft.hp<ft.mx||ft.k===4){let wn=Math.max(0,ft.hp/ft.mx),or=ft.k===4?1.9:.9;for(let ss of[0,1])I.position.set(Ni,ei*2.05+.12,rr),I.quaternion.copy(Kt),I.scale.set(ss?or*wn:or+.08,ss?.1:.18,1),ss&&(S.set(-(or*(1-wn))/2,0,.01).applyQuaternion(Kt),I.position.add(S)),I.updateMatrix(),nt.setMatrixAt(K,I.matrix),nt.setColorAt(K++,R.set(ss?wn>.5?"#5dea6a":wn>.25?"#ffd23f":"#ff5050":"#14263a"))}}W.forEach((ft,Tt)=>{ft.count=D[Tt],ft.instanceMatrix.needsUpdate=!0,ft.instanceColor.needsUpdate=!0}),Q.count=G.count=q,Q.instanceMatrix.needsUpdate=G.instanceMatrix.needsUpdate=!0,nt.count=K,nt.instanceMatrix.needsUpdate=nt.instanceColor.needsUpdate=!0;let Ot=[0,0,0,0,0,0];for(let ft of r.p){let Tt=ft.k;if(Ot[Tt]>=60)continue;let Zt=Math.min(1,(ft.a+A)/ft.n),_e=Tt===2?3.2:Tt===5?0:.5,Ue=Tt===5?5:1.15;I.position.set(we(ft.x+(ft.tx-ft.x)*Zt),Ue+(.6-Ue)*Zt+Math.sin(Zt*Math.PI)*_e,Te(ft.y+(ft.ty-ft.y)*Zt)),I.rotation.set(p*(Tt===0?16:6),p*9,0),I.scale.setScalar(Tt===2?.75+ft.l*.15:Tt===5?1.1:Tt===1?.9:1.15),I.updateMatrix(),at[Tt].setMatrixAt(Ot[Tt]++,I.matrix)}at.forEach((ft,Tt)=>{ft.count=Ot[Tt],ft.instanceMatrix.needsUpdate=!0})}function he(A){for(let D of r.t){let q=mt.get(D.id);if(!q)continue;let K=p-(q.shot??-9),Ot=Math.min(1,(p-q.born)*5);if(q.scale.setScalar(.92*(Ot<1?.4+Ot*.75-Math.max(0,Ot-.8)*.75:1)),D.k<3&&D.tx!==void 0){let Tt=Math.atan2(D.tx-D.x,D.ty-D.y)-q.turn.rotation.y;Tt=Math.atan2(Math.sin(Tt),Math.cos(Tt)),q.turn.rotation.y+=Tt*Math.min(1,A*12)}if(q.swing&&(q.swing.rotation.x=K<.25?-.9+K*9:-.9+Math.max(0,1.35-(K-.25)*4)),q.drum&&(q.drum.rotation.x=K<.3?.25-K*.8:Math.sin(p*2+D.id)*.05),q.arm&&(q.arm.rotation.x=K<.18?-K*9:-Math.max(0,1.6-(K-.18)*2.2),q.ammo.visible=K>.9),q.roti){q.roti.rotation.y+=A*(K<.6?22:5);let ft=K<.5?Math.sin(K/.5*Math.PI):0;q.roti.scale.setScalar((1+D.lv*.12)*(1+ft*(Ne[3].r[D.lv]*2/.62-1)*.9)),q.roti.position.y=1.86-ft*1.1}q.horn&&(q.horn.scale.setScalar(1+(K<.5?Math.abs(Math.sin(K*24))*.4:0)),q.turn.rotation.y=Math.sin(p*.6+D.id)*.5)}}function Vt(A){requestAnimationFrame(Vt);let D=Math.min(.5,(A-M)/1e3||.016);M=A,p+=D,document.hidden||(w+=D,++b===80&&(w/80>.03&&s>.8&&(s=Math.max(.8,s*.8),F(),s<1.1&&(n.shadow.mapSize.set(1024,1024),n.shadow.map&&n.shadow.map.dispose(),n.shadow.map=null)),w=b=0)),r&&l==="play"&&(r.st==="win"||r.st==="over"?(r.fin=(r.fin||0)+D)>1.1&&H():x(D),At()),r&&(ht(Math.min(1,y)),he(D));for(let q=0;q<vt;q++){let K=Jt[q];K&&K.a>0?(K.a-=D,K.vy-=12*D,K.x+=K.vx*D,K.y=Math.max(.06,K.y+K.vy*D),K.z+=K.vz*D,I.position.set(K.x,K.y,K.z),I.rotation.set(K.a*9,K.a*7,0),I.scale.setScalar(Math.max(.01,Math.min(1,K.a*3)*K.s))):I.scale.setScalar(0),I.updateMatrix(),Rt.setMatrixAt(q,I.matrix)}Rt.instanceMatrix.needsUpdate=!0,a.tick(p),is.render(i,t)}B(es),Ct(),F(),requestAnimationFrame(Vt)}})();
