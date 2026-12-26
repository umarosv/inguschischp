(()=>{var Tu=0,Oc=1,Eu=2;var wi=1,Cu=2,mr=3,xs=0,yn=1,Oe=2,Ps=0,gr=1,ui=2,Bc=3,zc=4,Ru=5;var Ls=100,Iu=101,Pu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,kc=204,Gc=205,Bu=206,zu=207,ku=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,qu=214,ca=0,ha=1,ua=2,nr=3,fa=4,da=5,pa=6,ma=7,qa=0,Yu=1,Zu=2,Vi=0,Vc=1,Hc=2,Wc=3,Ai=4,Xc=5,qc=6,Yc=7;var Zc=300,ss=301,_s=302,lo=303,co=304,ga=1e3,Oi=1001,xa=1002,gn=1003,Ya=1004;var Jc=1005;var Hn=1006,Ju=1007;var Ds=1008;var $n=1009,$c=1010,Kc=1011,xr=1012,Za=1013,Ti=1014,Zn=1015,Ei=1016,Ja=1017,$a=1018,Ns=1020,jc=35902,Qc=35899,th=1021,eh=1022,Ci=1023,zi=1026,Hi=1027,Ka=1028,ja=1029,vs=1030,Qa=1031;var tl=1033,ho=33776,uo=33777,fo=33778,po=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,mo=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,vl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,wl=37821,Al=36492,Tl=36494,El=36495,Cl=36283,Rl=36284,go=36285,Il=36286;var Dr=2300,_a=2301,aa=2302,wc=2303,Ac=2400,Tc=2401,Ec=2402;var $u=3200;var Pl=0,Ku=1,rs="",vn="srgb",Nr="srgb-linear",Ur="linear",Qe="srgb";var la=7680;var ju=519,Qu=512,tf=513,ef=514,nh=515,nf=516,sf=517,ih=518,sh=519,rf=35044;var rh="300 es",hi=2e3,ir=2001;function yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Md.Float16Array=Float16Array);function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Fr("canvas");return i.style.display="block",i}var Wh={},sr=null;function oh(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Se(...i){i=af(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=af(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bi(...i){let t=i.join(" ");t in Wh||(Wh[t]=!0,Se(...i))}function lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cf={[ca]:ca,[ua]:pa,[fa]:fa,[nr]:da,[ha]:ha,[pa]:ua,[ma]:ma,[da]:nr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,va=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function jl(i,t,e){return(1-e)*i+e*t}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ah(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ad(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dh=class dh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dh.prototype.isVector2=!0;var Ht=dh,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let x=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);x=Math.sin(x*y)/E,a=Math.sin(a*y)/E,l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+v*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+m*a,f=f*x+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var V=ph,Ql=new V,Xh=new Sn,mh=class mh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],p=s[3],x=s[6],y=s[1],E=s[4],w=s[7],P=s[2],S=s[5],g=s[8];return r[0]=o*v+a*y+l*P,r[3]=o*p+a*E+l*S,r[6]=o*x+a*w+l*g,r[1]=c*v+h*y+f*P,r[4]=c*p+h*E+f*S,r[7]=c*x+h*w+f*g,r[2]=u*v+d*y+m*P,r[5]=u*p+d*E+m*S,r[8]=u*x+d*w+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var Ee=mh,tc=new Ee,qh=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nr]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var Ge=Td();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=Fr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var Cd=0,nc=new V,Wn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Hn,o=Ds,a=Ci,l=$n,c=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=_r(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ga:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ga:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Zc;Wn.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,w=(d+1)/2,P=(x+1)/2,S=(h+u)/4,g=(f+v)/4,M=(m+p)/4;return E>w&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=g/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=M/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=g/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var on=gh,Ma=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new on(0,0,t,e),this.scissorTest=!1,this.viewport=new on(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xa=class Xa{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=m,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Id)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),cs.crossVectors(n,ti),cs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),cs.crossVectors(n,ti)),cs.normalize(),Po.crossVectors(ti,cs),s[0]=cs.x,s[4]=Po.x,s[8]=ti.x,s[1]=cs.y,s[5]=Po.y,s[9]=ti.y,s[2]=cs.z,s[6]=Po.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],p=n[10],x=n[14],y=n[3],E=n[7],w=n[11],P=n[15],S=s[0],g=s[4],M=s[8],A=s[12],_=s[1],R=s[5],O=s[9],I=s[13],F=s[2],G=s[6],et=s[10],z=s[14],Q=s[3],W=s[7],B=s[11],Y=s[15];return r[0]=o*S+a*_+l*F+c*Q,r[4]=o*g+a*R+l*G+c*W,r[8]=o*M+a*O+l*et+c*B,r[12]=o*A+a*I+l*z+c*Y,r[1]=h*S+f*_+u*F+d*Q,r[5]=h*g+f*R+u*G+d*W,r[9]=h*M+f*O+u*et+d*B,r[13]=h*A+f*I+u*z+d*Y,r[2]=m*S+v*_+p*F+x*Q,r[6]=m*g+v*R+p*G+x*W,r[10]=m*M+v*O+p*et+x*B,r[14]=m*A+v*I+p*z+x*Y,r[3]=y*S+E*_+w*F+P*Q,r[7]=y*g+E*R+w*G+P*W,r[11]=y*M+E*O+w*et+P*B,r[15]=y*A+E*I+w*z+P*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],p=t[11],x=t[15],y=l*d-c*u,E=a*d-c*f,w=a*u-l*f,P=o*d-c*h,S=o*u-l*h,g=o*f-a*h;return e*(v*y-p*E+x*w)-n*(m*y-p*P+x*S)+s*(m*E-v*P+x*g)-r*(m*w-v*S+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],p=t[14],x=t[15],y=e*a-n*o,E=e*l-s*o,w=e*c-r*o,P=n*l-s*a,S=n*c-r*a,g=s*c-r*l,M=h*v-f*m,A=h*p-u*m,_=h*x-d*m,R=f*p-u*v,O=f*x-d*v,I=u*x-d*p,F=y*I-E*O+w*R+P*_-S*A+g*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(a*I-l*O+c*R)*G,t[1]=(s*O-n*I-r*R)*G,t[2]=(v*g-p*S+x*P)*G,t[3]=(u*S-f*g-d*P)*G,t[4]=(l*_-o*I-c*A)*G,t[5]=(e*I-s*_+r*A)*G,t[6]=(p*w-m*g-x*E)*G,t[7]=(h*g-u*w+d*E)*G,t[8]=(o*O-a*_+c*M)*G,t[9]=(n*_-e*O-r*M)*G,t[10]=(m*S-v*w+x*y)*G,t[11]=(f*w-h*S-d*y)*G,t[12]=(a*A-o*R-l*M)*G,t[13]=(e*R-n*A+s*M)*G,t[14]=(v*E-m*P-p*y)*G,t[15]=(h*P-f*E+u*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,p=o*f,x=a*f,y=l*c,E=l*h,w=l*f,P=n.x,S=n.y,g=n.z;return s[0]=(1-(v+x))*P,s[1]=(d+w)*P,s[2]=(m-E)*P,s[3]=0,s[4]=(d-w)*S,s[5]=(1-(u+x))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+E)*g,s[9]=(p-y)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ir)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===hi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ir)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xa.prototype.isMatrix4=!0;var qe=Xa,Vs=new V,mi=new qe,Rd=new V(0,0,0),Id=new V(1,1,1),cs=new V,Po=new V,ti=new V,Zh=new qe,Jh=new Sn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,$h=new V,Hs=new Sn,Zi=new qe,Lo=new V,wr=new V,Ld=new V,Dd=new Sn,Kh=new V(1,0,0),jh=new V(0,1,0),Qh=new V(0,0,1),tu={type:"added"},Nd={type:"removed"},Ws={type:"childadded",child:null},ic={type:"childremoved",child:null},sc=!0,rc=!0,Xn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Nn,n=new Sn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ee}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(wr,Lo,this.up):Zi.lookAt(Lo,wr,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Zi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc=t}};Xn.DEFAULT_UP=new V(0,1,0);var he=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),x=this._getHandJoint(c,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},bs={h:0,s:0,l:0};function oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=bd(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ge.workingToColorSpace(Bn.copy(this),t),Math.round(Fe(Bn.r*255,0,255))*65536+Math.round(Fe(Bn.g*255,0,255))*256+Math.round(Fe(Bn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=vn){Ge.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(bs),gi.s===0&&(gi.h=bs.h),bs.s===0&&(bs.h=gi.h);let n=jl(gi.h,bs.h,e),s=jl(gi.s,bs.s,e),r=jl(gi.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Gt;Gt.NAMES=hf;var ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new V,Ji=new V,ac=new V,$i=new V,Xs=new V,qs=new V,eu=new V,lc=new V,cc=new V,hc=new V,uc=new on,fc=new on,dc=new on,zr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Ji.subVectors(n,e),ac.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Ji),l=xi.dot(ac),c=Ji.dot(Ji),h=Ji.dot(ac),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Ji.subVectors(t,e),xi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),lc.subVectors(t,n);let l=Xs.dot(lc),c=qs.dot(lc);if(l<=0&&c<=0)return e.copy(n);cc.subVectors(t,s);let h=Xs.dot(cc),f=qs.dot(cc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Xs,o);hc.subVectors(t,r);let d=Xs.dot(hc),m=qs.dot(hc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(qs,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return eu.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(eu,a);let x=1/(p+v+u);return o=v*x,a=u*x,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),No.subVectors(this.max,Ar),Ys.subVectors(t.a,Ar),Zs.subVectors(t.b,Ar),Js.subVectors(t.c,Ar),!pc(Fd,Ys,Zs,Js,No)))return!1;hs.subVectors(Zs,Ys),us.subVectors(Js,Zs),ws.subVectors(Ys,Js);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-ws.z,ws.y,hs.z,0,-hs.x,us.z,0,-us.x,ws.z,0,-ws.x,-hs.y,hs.x,0,-us.y,us.x,0,-ws.y,ws.x,0];return pc(e,Ys,Zs,Js,No)?(Uo.crossVectors(hs,us),e=[Uo.x,Uo.y,Uo.z],pc(e,Ys,Zs,Js,No)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,Do=new Gi,Ys=new V,Zs=new V,Js=new V,hs=new V,us=new V,ws=new V,Ar=new V,No=new V,Uo=new V,As=new V,Fd=[1,0,0,0,1,0,0,0,1];function pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mn=new V,Fo=new Ht,Od=0,ve=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ad(t,this.array)}};var ar=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bd=new Gi,Tr=new V,mc=new V,es=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(mc)),this.expandByPoint(Tr.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zd=0,ci=new qe,gc=new Xn,$s=new V,ei=new Gi,Er=new Gi,Ui=new V,Oo=new V,Bo=new V,Ie=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?lr:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,ei.min),Bo.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Oo.addVectors(ei.min,Er.min),Bo.addVectors(ei.max,Er.max),ei.expandByPoint(Oo),ei.expandByPoint(Bo)):(ei.expandByPoint(Er.min),ei.expandByPoint(Er.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ui.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(t,c),Ui.add($s)),s=Math.max(s,n.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new V,l[A]=new V;let h=new V,f=new V,u=new V,d=new Ht,m=new Ht,v=new Ht,p=new V,x=new V;function y(A,_,R){c[A]=c[_]=c[R]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,_),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(O),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(O),a[A].add(p),a[_].add(p),a[R].add(p),l[A].add(x),l[_].add(x),l[R].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,_=E.length;A<_;++A){let R=E[A],O=R.start,I=R.count;for(let F=O,G=Math.min(t.count,O+I);F<G;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new V,P=new V,S=new V,g=new V;function M(A){S.fromBufferAttribute(s,A),g.copy(S);let _=a[A];w.copy(_),w.sub(S.multiplyScalar(S.dot(_))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),P.crossVectors(g,_);let O=P.dot(l[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,O)}for(let A=0,_=n.count;A<_;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ui.fromBufferAttribute(t,e),Ui.normalize(),t.setXYZ(e,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let x=0;x<h;x++)u[m++]=c[d++]}return new ve(u,h,f)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new V,kd=new V,Gd=new Ee,vi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xc.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vd=0,ns=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=gr,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Gc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new V,_c=new V,zo=new V,ko=new V,kr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=ko.dot(this.direction),l=-ko.dot(zo),c=ko.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_c).addScaledVector(zo,u),d}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,p=e.z-o.z,x=n.x-o.x,y=n.y-o.y,E=n.z-o.z,w=Math.abs(l),P=Math.abs(c),S=Math.abs(h),g,M,A,_,R,O,I,F,G,et,z,Q;if(w>=P&&w>=S?(A=l,O=f,G=m,Q=x,l>=0?(g=c,M=h,_=u,R=d,I=v,F=p,et=y,z=E):(g=h,M=c,_=d,R=u,I=p,F=v,et=E,z=y)):P>=S?(A=c,O=u,G=v,Q=y,c>=0?(g=h,M=l,_=d,R=f,I=p,F=m,et=E,z=x):(g=l,M=h,_=f,R=d,I=m,F=p,et=x,z=E)):(A=h,O=d,G=p,Q=E,h>=0?(g=l,M=c,_=f,R=u,I=m,F=v,et=x,z=y):(g=c,M=l,_=u,R=f,I=v,F=m,et=y,z=x)),A===0)return null;let W=g/A,B=M/A,Y=1/A,K=_-W*O,tt=R-B*O,k=I-W*G,Z=F-B*G,bt=et-W*Q,kt=z-B*Q,C=bt*Z-kt*k,L=K*kt-tt*bt,ct=k*tt-Z*K;if(s){if(C<0||L<0||ct<0)return null}else if((C<0||L<0||ct<0)&&(C>0||L>0||ct>0))return null;let lt=C+L+ct;if(lt===0)return null;let dt=Y*(C*O+L*G+ct*Q);return(lt>0?dt<0:dt>0)?null:this.at(dt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new qe,Ts=new kr,Go=new es,iu=new V,Vo=new V,Ho=new V,Wo=new V,su=new V,ru=new V,ou=new V,Xo=new Ht,qo=new Ht,Yo=new Ht,vc=new on,Zo=new on,au=new V,Jo=new V,$t=class extends Xn{constructor(t=new Ie,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Zo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(vc.fromBufferAttribute(o[c],e),a?Zo.addScaledVector(vc,f):Zo.addScaledVector(vc.sub(n),f))}n.add(Zo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Go.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Go,iu)===null||Ts.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,P=E;w<P;w+=3){let S=a.getX(w),g=a.getX(w+1),M=a.getX(w+2);s=$o(this,x,t,n,c,h,f,S,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,x=v;p<x;p+=3){let y=a.getX(p),E=a.getX(p+1),w=a.getX(p+2);s=$o(this,o,t,n,c,h,f,y,E,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],x=o[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,P=E;w<P;w+=3){let S=w,g=w+1,M=w+2;s=$o(this,x,t,n,c,h,f,S,g,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,x=v;p<x;p+=3){let y=p,E=p+1,w=p+2;s=$o(this,o,t,n,c,h,f,y,E,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,o,a){let l;if(t.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xs,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function $o(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Vo),i.getVertexAttribute("position",l,Ho),i.getVertexAttribute("position",c,Wo);let h=Hd(i,t,e,n,Vo,Ho,Wo,au);if(h){let f=new V;zr.getBarycoord(au,Vo,Ho,Wo,f),s&&(i.getVertexAttribute("uv",a,Xo),i.getVertexAttribute("uv",l,qo),i.getVertexAttribute("uv",c,Yo),h.uv=new Ht().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z)),r&&(i.getVertexAttribute("uv1",a,Xo),i.getVertexAttribute("uv1",l,qo),i.getVertexAttribute("uv1",c,Yo),h.uv1=new Ht().addScaledVector(Xo,f.x).addScaledVector(qo,f.y).addScaledVector(Yo,f.z)),o&&(i.getVertexAttribute("normal",a,su),i.getVertexAttribute("normal",l,ru),i.getVertexAttribute("normal",c,ou),h.normal=new V().addScaledVector(su,f.x).addScaledVector(ru,f.y).addScaledVector(ou,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};zr.getNormal(Vo,Ho,Wo,u.normal),h.face=u,h.barycoord=f}return h}var Gr=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new qe,lu=new qe,Ko=[],cu=new Gi,Wd=new qe,Cr=new $t,Rr=new es,Vr=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),cu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Rr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),lu.multiplyMatrices(n,Ks),Cr.matrixWorld=lu,Cr.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,Ka,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new es,Xd=new Ht(.5,.5),jo=new V,ds=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],x=r[11],y=r[12],E=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-o,d-h,x-m,P-y).normalize(),s[1].setComponents(c+o,d+h,x+m,P+y).normalize(),s[2].setComponents(c+a,d+f,x+v,P+E).normalize(),s[3].setComponents(c-a,d-f,x-v,P-E).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,d-u,x-p,P-w).normalize();else if(s[4].setComponents(c-l,d-u,x-p,P-w).normalize(),e===hi)s[5].setComponents(c+l,d+u,x+p,P+w).normalize();else if(e===ir)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Xd.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new qe,ba=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wa=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new qe,Cc=new kr,Qo=new es,ta=new V,zn=class extends Xn{constructor(t=new Ie,e=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;uu.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(uu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,v=d;m<v;m++){let p=c.getX(m);ta.fromBufferAttribute(f,p),fu(ta,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,v=d;m<v;m++)ta.fromBufferAttribute(f,m),fu(ta,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fu(i,t,e,n,s,r,o){let a=Cc.distanceSqToPoint(i);if(a<e){let l=new V;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hr=class extends Wn{constructor(t=[],e=ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends Wn{constructor(t,e,n=Ti,s,r,o,a=gn,l=gn,c,h=zi,f=1){if(h!==zi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends is{constructor(t,e=Ti,n=ss,s,r,o=gn,a=gn,l,c=zi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},me=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function m(v,p,x,y,E,w,P,S,g,M,A){let _=w/g,R=P/M,O=w/2,I=P/2,F=S/2,G=g+1,et=M+1,z=0,Q=0,W=new V;for(let B=0;B<et;B++){let Y=B*R-I;for(let K=0;K<G;K++){let tt=K*_-O;W[v]=tt*y,W[p]=Y*E,W[x]=F,c.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[x]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(K/g),f.push(1-B/M),z+=1}}for(let B=0;B<M;B++)for(let Y=0;Y<g;Y++){let K=u+Y+G*B,tt=u+Y+G*(B+1),k=u+(Y+1)+G*(B+1),Z=u+(Y+1)+G*B;l.push(K,tt,Z),l.push(tt,k,Z),Q+=6}a.addGroup(d,Q,A),d+=Q,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hr=class i extends Ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,m=n*2+r,v=s+1,p=new V,x=new V;for(let y=0;y<=m;y++){let E=0,w=0,P=0,S=0;if(y<=n){let A=y/n,_=A*Math.PI/2;w=-h-t*Math.cos(_),P=t*Math.sin(_),S=-t*Math.cos(_),E=A*f}else if(y<=n+r){let A=(y-n)/r;w=-h+A*e,P=t,S=0,E=f+A*u}else{let A=(y-n-r)/n,_=A*Math.PI/2;w=h+t*Math.sin(_),P=t*Math.cos(_),S=t*Math.sin(_),E=f+u+A*f}let g=Math.max(0,Math.min(1,E/d)),M=0;y===0?M=-.5/s:y===m&&(M=.5/s);for(let A=0;A<=s;A++){let _=A/s,R=_*Math.PI*2,O=Math.sin(R),I=Math.cos(R);x.x=-P*I,x.y=w,x.z=P*O,a.push(x.x,x.y,x.z),p.set(-P*I,S,P*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(_+M,g)}if(y>0){let A=(y-1)*v;for(let _=0;_<s;_++){let R=A+_,O=A+_+1,I=y*v+_,F=y*v+_+1;o.push(R,O,I),o.push(O,F,I)}}}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qr=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,h=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ie=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],p=n/2,x=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function y(){let w=new V,P=new V,S=0,g=(e-t)/n;for(let M=0;M<=r;M++){let A=[],_=M/r,R=_*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,F=I*l+a,G=Math.sin(F),et=Math.cos(F);P.x=R*G,P.y=-_*n+p,P.z=R*et,f.push(P.x,P.y,P.z),w.set(G,g,et).normalize(),u.push(w.x,w.y,w.z),d.push(I,1-_),A.push(m++)}v.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let _=v[A][M],R=v[A+1][M],O=v[A+1][M+1],I=v[A][M+1];(t>0||A!==0)&&(h.push(_,R,I),S+=3),(e>0||A!==r-1)&&(h.push(R,O,I),S+=3)}c.addGroup(x,S,0),x+=S}function E(w){let P=m,S=new Ht,g=new V,M=0,A=w===!0?t:e,_=w===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*_,0),u.push(0,_,0),d.push(.5,.5),m++;let R=m;for(let O=0;O<=s;O++){let F=O/s*l+a,G=Math.cos(F),et=Math.sin(F);g.x=A*et,g.y=p*_,g.z=A*G,f.push(g.x,g.y,g.z),u.push(0,_,0),S.x=G*.5+.5,S.y=et*.5*_+.5,d.push(S.x,S.y),m++}for(let O=0;O<s;O++){let I=P+O,F=R+O;w===!0?h.push(F,F+1,I):h.push(F+1,F,I),M+=3}c.addGroup(x,M,w===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ze=class i extends ie{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new V,w=new V,P=new V;for(let S=0;S<e.length;S+=3)d(e[S+0],E),d(e[S+1],w),d(e[S+2],P),l(E,w,P,y)}function l(y,E,w,P){let S=P+1,g=[];for(let M=0;M<=S;M++){g[M]=[];let A=y.clone().lerp(w,M/S),_=E.clone().lerp(w,M/S),R=S-M;for(let O=0;O<=R;O++)O===0&&M===S?g[M][O]=A:g[M][O]=A.clone().lerp(_,O/R)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let _=Math.floor(A/2);A%2===0?(u(g[M][_+1]),u(g[M+1][_]),u(g[M][_])):(u(g[M][_+1]),u(g[M+1][_+1]),u(g[M+1][_]))}}function c(y){let E=new V;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(y),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let y=new V;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let w=p(y)/2/Math.PI+.5,P=x(y)/Math.PI+.5;o.push(w,1-P)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let E=o[y+0],w=o[y+2],P=o[y+4],S=Math.max(E,w,P),g=Math.min(E,w,P);S>.9&&g<.1&&(E<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,E){let w=y*3;E.x=t[w+0],E.y=t[w+1],E.z=t[w+2]}function m(){let y=new V,E=new V,w=new V,P=new V,S=new Ht,g=new Ht,M=new Ht;for(let A=0,_=0;A<r.length;A+=9,_+=6){y.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),w.set(r[A+6],r[A+7],r[A+8]),S.set(o[_+0],o[_+1]),g.set(o[_+2],o[_+3]),M.set(o[_+4],o[_+5]),P.copy(y).add(E).add(w).divideScalar(3);let R=p(P);v(S,_+0,y,R),v(g,_+2,E,R),v(M,_+4,w,R)}}function v(y,E,w,P){P<0&&y.x===1&&(o[E]=y.x-1),w.x===0&&w.z===0&&(o[E]=P/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new qe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var du=new V,pu=new V,yc=new lh,Mc=new lh,Sc=new lh,Ta=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),yc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,p),Mc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,p),Sc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Mc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Sc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(yc.calc(l),Mc.calc(l),Sc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qd(i,t){let e=1-i;return e*e*t}function Yd(i,t){return 2*(1-i)*i*t}function Zd(i,t){return i*i*t}function Pr(i,t,e,n){return qd(i,t)+Yd(i,e)+Zd(i,n)}function Jd(i,t){let e=1-i;return e*e*e*t}function $d(i,t){let e=1-i;return 3*e*e*i*t}function Kd(i,t){return 3*(1-i)*i*i*t}function jd(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return Jd(i,t)+$d(i,e)+Kd(i,n)+jd(i,s)}var Zr=class extends ii{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends ii{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lr(t,s.x,r.x,o.x,a.x),Lr(t,s.y,r.y,o.y,a.y),Lr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends ii{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ii{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends ii{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ii{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,l.x,c.x,h.x,f.x),mu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ta,CubicBezierCurve:Zr,CubicBezierCurve3:Ea,EllipseCurve:ur,LineCurve:Jr,LineCurve3:Ca,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Ra,SplineCurve:Kr}),Ia=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rs=class extends Ia{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $r(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Zr(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ur(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qn=class extends Rs{constructor(t){super(t),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Rs().fromJSON(s))}return this}};function Qd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return jr(r,o,e,a,l,c,0),o}function uf(i,t,e,n,s){let r;if(s===mp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gu(o/n|0,i[o],i[o+1],r);return r&&fr(r,r.next)&&(to(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||mn(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ep(i,n,s,r):tp(i)){t.push(l.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=np(Is(i),t),jr(i,t,e,n,s,r,2)):o===2&&ip(i,t,e,n,s,r):jr(Is(i),t,e,n,s,r,1);break}}}function tp(i){let t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ir(s,a,r,l,o,c,m.x,m.y)&&mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ep(i,t,e,n){let s=i.prev,r=i,o=i.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),x=Ic(d,m,t,e,n),y=Ic(v,p,t,e,n),E=i.prevZ,w=i.nextZ;for(;E&&E.z>=x&&w&&w.z<=y;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Ir(a,h,l,f,c,u,E.x,E.y)&&mn(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=d&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Ir(a,h,l,f,c,u,w.x,w.y)&&mn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=x;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Ir(a,h,l,f,c,u,E.x,E.y)&&mn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=y;){if(w.x>=d&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Ir(a,h,l,f,c,u,w.x,w.y)&&mn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fr(n,s)&&df(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function ip(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fp(o,a)){let l=pf(o,a);o=Is(o,o.next),l=Is(l,l.next),jr(o,t,e,n,s,r,0),jr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=uf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(up(c))}s.sort(rp);for(let r=0;r<s.length;r++)e=op(s[r],e);return e}function rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function op(i,t){let e=ap(i,t);if(!e)return t;let n=pf(e,i);return Is(n,n.next),Is(e,e.next)}function ap(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(fr(i,e))return e;do{if(fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&lp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function lp(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function cp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hp(s)}function hp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function up(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ff(i,t,e,n,s,r,o,a)}function fp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dp(i,t)&&(Qr(i,t)&&Qr(t,i)&&pp(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||fr(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=na(mn(i,t,e)),r=na(mn(i,t,n)),o=na(mn(e,n,i)),a=na(mn(e,n,t));return!!(s!==r&&o!==a||s===0&&ea(i,e,t)||r===0&&ea(i,n,t)||o===0&&ea(e,i,n)||a===0&&ea(e,t,n))}function ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function na(i){return i>0?1:i<0?-1:0}function dp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function pp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=Pc(i.i,i.x,i.y),n=Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lc=class{static triangulate(t,e,n=2){return Qd(t,e,n)}},Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xu(t),_u(n,t);let o=t.length;e.forEach(xu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_u(n,e[l]);let a=Lc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jn=class i extends Ie{constructor(t=new qn([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:gp,E,w=!1,P,S,g,M;if(x){E=x.getSpacedPoints(h),w=!0,u=!1;let X=x.isCatmullRomCurve3?x.closed:!1;P=x.computeFrenetFrames(h,X),S=new V,g=new V,M=new V}u||(p=0,d=0,m=0,v=0);let A=a.extractPoints(c),_=A.shape,R=A.holes;!Cs.isClockWise(_)&&(_=_.reverse());for(let X=0,ht=R.length;X<ht;X++){let pt=R[X];Cs.isClockWise(pt)&&(R[X]=pt.reverse())}function I(X){let pt=10000000000000001e-36,Et=X[0];for(let wt=1;wt<=X.length;wt++){let ee=wt%X.length,Bt=X[ee],ce=Bt.x-Et.x,ge=Bt.y-Et.y,ye=ce*ce+ge*ge,q=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Et.x),Math.abs(Et.y)),Re=pt*q*q;if(ye<=Re){X.splice(ee,1),wt--;continue}Et=Bt}}I(_),R.forEach(I);let F=R.length,G=_;for(let X=0;X<F;X++){let ht=R[X];_=_.concat(ht)}function et(X,ht,pt){return ht||Me("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ht,pt)}let z=_.length;function Q(X,ht,pt){let Et,wt,ee,Bt=X.x-ht.x,ce=X.y-ht.y,ge=pt.x-X.x,ye=pt.y-X.y,q=Bt*Bt+ce*ce,Re=Bt*ye-ce*ge;if(Math.abs(Re)>Number.EPSILON){let xe=Math.sqrt(q),Le=Math.sqrt(ge*ge+ye*ye),Vt=ht.x-ce/xe,We=ht.y+Bt/xe,qt=pt.x-ye/Le,de=pt.y+ge/Le,U=((qt-Vt)*ye-(de-We)*ge)/(Bt*ye-ce*ge);Et=Vt+Bt*U-X.x,wt=We+ce*U-X.y;let T=Et*Et+wt*wt;if(T<=2)return new Ht(Et,wt);ee=Math.sqrt(T/2)}else{let xe=!1;Bt>Number.EPSILON?ge>Number.EPSILON&&(xe=!0):Bt<-Number.EPSILON?ge<-Number.EPSILON&&(xe=!0):Math.sign(ce)===Math.sign(ye)&&(xe=!0),xe?(Et=-ce,wt=Bt,ee=Math.sqrt(q)):(Et=Bt,wt=ce,ee=Math.sqrt(q/2))}return new Ht(Et/ee,wt/ee)}let W=[];for(let X=0,ht=G.length,pt=ht-1,Et=X+1;X<ht;X++,pt++,Et++)pt===ht&&(pt=0),Et===ht&&(Et=0),W[X]=Q(G[X],G[pt],G[Et]);let B=[],Y,K=W.concat();for(let X=0,ht=F;X<ht;X++){let pt=R[X];Y=[];for(let Et=0,wt=pt.length,ee=wt-1,Bt=Et+1;Et<wt;Et++,ee++,Bt++)ee===wt&&(ee=0),Bt===wt&&(Bt=0),Y[Et]=Q(pt[Et],pt[ee],pt[Bt]);B.push(Y),K=K.concat(Y)}let tt;if(p===0)tt=Cs.triangulateShape(G,R);else{let X=[],ht=[];for(let pt=0;pt<p;pt++){let Et=pt/p,wt=d*Math.cos(Et*Math.PI/2),ee=m*Math.sin(Et*Math.PI/2)+v;for(let Bt=0,ce=G.length;Bt<ce;Bt++){let ge=et(G[Bt],W[Bt],ee);L(ge.x,ge.y,-wt),Et===0&&X.push(ge)}for(let Bt=0,ce=F;Bt<ce;Bt++){let ge=R[Bt];Y=B[Bt];let ye=[];for(let q=0,Re=ge.length;q<Re;q++){let xe=et(ge[q],Y[q],ee);L(xe.x,xe.y,-wt),Et===0&&ye.push(xe)}Et===0&&ht.push(ye)}}tt=Cs.triangulateShape(X,ht)}let k=tt.length,Z=m+v;for(let X=0;X<z;X++){let ht=u?et(_[X],K[X],Z):_[X];w?(g.copy(P.normals[0]).multiplyScalar(ht.x),S.copy(P.binormals[0]).multiplyScalar(ht.y),M.copy(E[0]).add(g).add(S),L(M.x,M.y,M.z)):L(ht.x,ht.y,0)}for(let X=1;X<=h;X++)for(let ht=0;ht<z;ht++){let pt=u?et(_[ht],K[ht],Z):_[ht];w?(g.copy(P.normals[X]).multiplyScalar(pt.x),S.copy(P.binormals[X]).multiplyScalar(pt.y),M.copy(E[X]).add(g).add(S),L(M.x,M.y,M.z)):L(pt.x,pt.y,f/h*X)}for(let X=p-1;X>=0;X--){let ht=X/p,pt=d*Math.cos(ht*Math.PI/2),Et=m*Math.sin(ht*Math.PI/2)+v;for(let wt=0,ee=G.length;wt<ee;wt++){let Bt=et(G[wt],W[wt],Et);L(Bt.x,Bt.y,f+pt)}for(let wt=0,ee=R.length;wt<ee;wt++){let Bt=R[wt];Y=B[wt];for(let ce=0,ge=Bt.length;ce<ge;ce++){let ye=et(Bt[ce],Y[ce],Et);w?L(ye.x,ye.y+E[h-1].y,E[h-1].x+pt):L(ye.x,ye.y,f+pt)}}}bt(),kt();function bt(){let X=s.length/3;if(u){let ht=0,pt=z*ht;for(let Et=0;Et<k;Et++){let wt=tt[Et];ct(wt[2]+pt,wt[1]+pt,wt[0]+pt)}ht=h+p*2,pt=z*ht;for(let Et=0;Et<k;Et++){let wt=tt[Et];ct(wt[0]+pt,wt[1]+pt,wt[2]+pt)}}else{for(let ht=0;ht<k;ht++){let pt=tt[ht];ct(pt[2],pt[1],pt[0])}for(let ht=0;ht<k;ht++){let pt=tt[ht];ct(pt[0]+z*h,pt[1]+z*h,pt[2]+z*h)}}n.addGroup(X,s.length/3-X,0)}function kt(){let X=s.length/3,ht=0;C(G,ht),ht+=G.length;for(let pt=0,Et=R.length;pt<Et;pt++){let wt=R[pt];C(wt,ht),ht+=wt.length}n.addGroup(X,s.length/3-X,1)}function C(X,ht){let pt=X.length;for(;--pt>=0;){let Et=pt,wt=pt-1;wt<0&&(wt=X.length-1);for(let ee=0,Bt=h+p*2;ee<Bt;ee++){let ce=z*ee,ge=z*(ee+1),ye=ht+Et+ce,q=ht+wt+ce,Re=ht+wt+ge,xe=ht+Et+ge;lt(ye,q,Re,xe)}}}function L(X,ht,pt){l.push(X),l.push(ht),l.push(pt)}function ct(X,ht,pt){dt(X),dt(ht),dt(pt);let Et=s.length/3,wt=y.generateTopUV(n,s,Et-3,Et-2,Et-1);vt(wt[0]),vt(wt[1]),vt(wt[2])}function lt(X,ht,pt,Et){dt(X),dt(ht),dt(Et),dt(ht),dt(pt),dt(Et);let wt=s.length/3,ee=y.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);vt(ee[0]),vt(ee[1]),vt(ee[3]),vt(ee[1]),vt(ee[2]),vt(ee[3])}function dt(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function vt(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rc[s.type]().fromJSON(s)),new i(n,t.options)}},gp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ht(r,o),new Ht(a,l),new Ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ht(o,1-l),new Ht(c,1-f),new Ht(u,1-m),new Ht(v,1-x)]:[new Ht(a,1-l),new Ht(h,1-f),new Ht(d,1-m),new Ht(p,1-x)]}};function xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var an=class i extends Yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},eo=class i extends Ie{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new V,u=new Ht,d=new V,m=new V,v=new V,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){let E=n+y*h*s,w=Math.sin(E),P=Math.cos(E);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*w,f.y=t[S].y,f.z=t[S].x*P,o.push(f.x,f.y,f.z),u.x=y/e,u.y=S/(t.length-1),a.push(u.x,u.y);let g=l[3*S+0]*w,M=l[3*S+1],A=l[3*S+0]*P;c.push(g,M,A)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let w=E+y*t.length,P=w,S=w+t.length,g=w+t.length+1,M=w+1;r.push(P,S,M),r.push(g,M,S)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},no=class i extends Yr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$e=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],v=[],p=[];for(let x=0;x<h;x++){let y=x*u-o;for(let E=0;E<c;E++){let w=E*f-r;m.push(w,-y,0),v.push(0,0,1),p.push(E/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let E=y+c*x,w=y+c*(x+1),P=y+1+c*(x+1),S=y+1+c*x;d.push(E,w,S),d.push(w,P,S)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ce=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,u=new V,d=[],m=[],v=[],p=[];for(let x=0;x<=n;x++){let y=[],E=x/n,w=o+E*a,P=t*Math.cos(w),S=Math.sqrt(t*t-P*P),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let A=M/e,_=s+A*r;f.x=-S*Math.cos(_),f.y=P,f.z=S*Math.sin(_),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(A+g,1-E),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let E=h[x][y+1],w=h[x][y],P=h[x+1][y],S=h[x+1][y+1];(x!==0||o>0)&&d.push(E,w,S),(x!==n-1||l<Math.PI)&&d.push(w,P,S)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new V,d=new V,m=new V;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let x=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,w=(s+1)*v+p;l.push(x,y,w),l.push(y,E,w)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vu(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=Us(i[e]);for(let s in n)t[s]=n[s]}return t}function vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var mf={clone:Us,merge:kn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bn=class extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tc:r=t,a=2*e-n;break;case Ec:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:o=t,l=2*n-e;break;case Ec:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,x=-u*p+2*u*v-u*m,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-d)*p+(1.5+d)*v+.5*m,w=d*p-d*v;for(let P=0;P!==a;++P)r[P]=x*o[h+P]+y*o[c+P]+E*o[l+P]+w*o[f+P];return r}},Ua=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Fa=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],x=d*u+m*2,y=f[x],E=f[x+1],w=t*u+m*2,P=h[w],S=h[w+1],g=Sp(n,e,y,P,s);r[m]=gf(g,v,E,S,p)}return r}};function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=gf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ia(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ia(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ia(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Me("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=_a;var ms=class extends si{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Dr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends si{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Dr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Va,Ha=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Si=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new qe,Su=new V,bu=new V,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sa=new V,ra=new Sn,Fi=new V,ro=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(sa,ra,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new V,wu=new Ht,Au=new Ht,_n=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Au),e.subVectors(Au,wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dc=class extends so{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ao=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nc=class extends so{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new Nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,tr=1,pr=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Qs,tr,t,e);s.layers=this.layers,this.add(s);let r=new _n(Qs,tr,t,e);r.layers=this.layers,this.add(r);let o=new _n(Qs,tr,t,e);o.layers=this.layers,this.add(o);let a=new _n(Qs,tr,t,e);a.layers=this.layers,this.add(a);let l=new _n(Qs,tr,t,e);l.layers=this.layers,this.add(l);let c=new _n(Qs,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wa=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",bp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",wp="[^"+hh.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",uh),Tp=/(WCOD+)?/.source.replace("WCOD",wp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Rp=new RegExp("^"+Ap+Tp+Ep+Cp+"$"),Ip=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],Uc=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(e.objectIndex)||oa.includes(s)||oa.includes(r)){Me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Uc;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var xh=class xh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xh.prototype.isMatrix2=!0;var Fc=xh;function fh(i,t,e,n){let s=Pp(n);switch(e){case th:return i*t;case Ka:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case mo:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Tl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case go:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(i){switch(i){case $n:case $c:return{byteLength:1,components:1};case xr:case Kc:case Ei:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ti:case Za:case Zn:return{byteLength:4,components:1};case jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],p=u[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pm=`#ifdef USE_ANISOTROPY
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:kp,alphahash_pars_fragment:Gp,alphamap_fragment:Vp,alphamap_pars_fragment:Hp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:Zp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:lm,common:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:fm,emissivemap_fragment:dm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:xm,envmap_common_pars_fragment:_m,envmap_pars_fragment:vm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Pm,envmap_vertex:Mm,fog_vertex:Sm,fog_pars_vertex:bm,fog_fragment:wm,fog_pars_fragment:Am,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Em,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Im,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Nm,lights_phong_pars_fragment:Um,lights_physical_fragment:Fm,lights_physical_pars_fragment:Om,lights_fragment_begin:Bm,lights_fragment_maps:zm,lights_fragment_end:km,lightprobes_pars_fragment:Gm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Zm,map_particle_pars_fragment:Jm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:jm,morphcolor_vertex:Qm,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:f0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:_0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:b0,shadowmask_pars_fragment:w0,skinbase_vertex:A0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:C0,specularmap_fragment:R0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:z0,background_frag:k0,backgroundCube_vert:G0,backgroundCube_frag:V0,cube_vert:H0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:Y0,distance_frag:Z0,equirect_vert:J0,equirect_frag:$0,linedashed_vert:K0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:_g},vo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ps});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=Hn),new pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new $t(new me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(i,t,e){return new vo(i,{minFilter:Ds,generateMipmaps:t,type:Ei,colorSpace:Nr,depthBuffer:e})}function yr(i,t,e){return new He({name:i,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:yn,blending:Ps,depthTest:!1,depthWrite:!1})}function _f(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,yf=256,yg=512,yh=class{constructor(t){this._cubeMapGenerator=new Ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ll(6/r),16),vg),a=Math.min(2*o,yf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Fl(o,!1,!1),n.texture.minFilter=Hn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ll(s),yf),yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mg(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var jt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:kn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:kn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:kn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:kn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:kn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:kn([jt.points,jt.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:kn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:kn([jt.common,jt.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:kn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:kn([jt.sprite,jt.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:kn([jt.common,jt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:kn([jt.lights,jt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Dl={r:0,b:0,g:0},Sg=new qe,kf=new Ee;kf.set(-1,0,0,0,1,0,0,0,1);function bg(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function v(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){let g=S.mapping;(g===ss||g===_s||g===lo||g===co)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(P):S=t.get(S)}return S}function p(P){let S=P.background,g=d.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(P,g));let M=P.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new yh(i)),g.renderTarget=m.fromTexture(S,M,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function x(P){let S=!1,g=v(P);g===null?E(o,a):g&&g.isColor&&(E(g,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(P,S){let g=v(S);g&&g.isCubeTexture?(c===void 0&&(c=new $t(new me(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Us(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=Ge.getTransfer(g.colorSpace)!==Qe,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new $t(new $e(2,2),new He({name:"BackgroundMaterial",uniforms:Us(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(g.colorSpace)!==Qe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function E(P,S){P.getRGB(Dl,ch(i)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(P,S=1){o.set(P),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,E(o,a)},render:x,addToRenderList:y,dispose:w}}function wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,O,I,F,G){let et=!1,z=f(R,F,I,O);r!==z&&(r=z,c(r.object)),et=d(R,F,I,G),et&&m(R,F,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,w(R,O,I,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,O,I,F){let G=F.wireframe===!0,et=n[O.id];et===void 0&&(et={},n[O.id]=et);let z=R.isInstancedMesh===!0?R.id:0,Q=et[z];Q===void 0&&(Q={},et[z]=Q);let W=Q[I.id];W===void 0&&(W={},Q[I.id]=W);let B=W[G];return B===void 0&&(B=u(l()),W[G]=B),B}function u(R){let O=[],I=[],F=[];for(let G=0;G<e;G++)O[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:F,object:R,attributes:{},index:null}}function d(R,O,I,F){let G=r.attributes,et=O.attributes,z=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=G[W],K=et[W];if(K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),Y===void 0||Y.attribute!==K||K&&Y.data!==K.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function m(R,O,I,F){let G={},et=O.attributes,z=0,Q=I.getAttributes();for(let W in Q)if(Q[W].location>=0){let Y=et[W];Y===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor));let K={};K.attribute=Y,Y&&Y.data&&(K.data=Y.data),G[W]=K,z++}r.attributes=G,r.attributesNum=z,r.index=F}function v(){let R=r.newAttributes;for(let O=0,I=R.length;O<I;O++)R[O]=0}function p(R){x(R,0)}function x(R,O){let I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),G[R]!==O&&(i.vertexAttribDivisor(R,O),G[R]=O)}function y(){let R=r.newAttributes,O=r.enabledAttributes;for(let I=0,F=O.length;I<F;I++)O[I]!==R[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function E(R,O,I,F,G,et,z){z===!0?i.vertexAttribIPointer(R,O,I,G,et):i.vertexAttribPointer(R,O,I,F,G,et)}function w(R,O,I,F){v();let G=F.attributes,et=I.getAttributes(),z=O.defaultAttributeValues;for(let Q in et){let W=et[Q];if(W.location>=0){let B=G[Q];if(B===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){let Y=B.normalized,K=B.itemSize,tt=t.get(B);if(tt===void 0)continue;let k=tt.buffer,Z=tt.type,bt=tt.bytesPerElement,kt=Z===i.INT||Z===i.UNSIGNED_INT||B.gpuType===Za;if(B.isInterleavedBufferAttribute){let C=B.data,L=C.isInterleavedBuffer===!0?C.stride:C.itemSize,ct=B.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,C.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let lt=0;lt<W.locationSize;lt++)p(W.location+lt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let lt=0;lt<W.locationSize;lt++)E(W.location+lt,K/W.locationSize,Z,Y,L*bt,(ct+K/W.locationSize*lt)*bt,kt)}else{if(B.isInstancedBufferAttribute){for(let C=0;C<W.locationSize;C++)x(W.location+C,B.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let C=0;C<W.locationSize;C++)p(W.location+C);i.bindBuffer(i.ARRAY_BUFFER,k);for(let C=0;C<W.locationSize;C++)E(W.location+C,K/W.locationSize,Z,Y,K*bt,K/W.locationSize*C*bt,kt)}}else if(z!==void 0){let Y=z[Q];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(W.location,Y);break;case 3:i.vertexAttrib3fv(W.location,Y);break;case 4:i.vertexAttrib4fv(W.location,Y);break;default:i.vertexAttrib1fv(W.location,Y)}}}}y()}function P(){A();for(let R in n){let O=n[R];for(let I in O){let F=O[I];for(let G in F){let et=F[G];for(let z in et)h(et[z].object),delete et[z];delete F[G]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let O=n[R.id];for(let I in O){let F=O[I];for(let G in F){let et=F[G];for(let z in et)h(et[z].object),delete et[z];delete F[G]}}delete n[R.id]}function g(R){for(let O in n){let I=n[O];for(let F in I){let G=I[F];if(G[R.id]===void 0)continue;let et=G[R.id];for(let z in et)h(et[z].object),delete et[z];delete G[R.id]}}}function M(R){for(let O in n){let I=n[O],F=R.isInstancedMesh===!0?R.id:0,G=I[F];if(G!==void 0){for(let et in G){let z=G[et];for(let Q in z)h(z[Q].object),delete z[Q];delete G[et]}delete I[F],Object.keys(I).length===0&&delete n[O]}}}function A(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Ag(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ci&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==$n&&g!==Zn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,maxSamples:P,samples:S}}function Eg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,a=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,w=x.clippingState||null;l.value=w,w=h(m,u,E,d);for(let P=0;P!==E;++P)w[P]=e[P];x.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let x=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let E=0,w=d;E!==v;++E,w+=4)o.copy(f[E]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Mf=256,Cg=3,Rg=20,Gf=256,Vf=16,Ig=3,Pg=new V,Lg=new Gt,Ol=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Pg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Lg));let p=new pr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,Ll(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===_s?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fl(t,!1,!1),n=Math.log2(t)-Cg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dg(),this._integrationMaterial=Ng());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ig)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dg(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function Ng(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function Ug(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Fg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===lo||d===co)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new vo(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===lo||d===co,v=d===ss||d===_s;if(m||v){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ol(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ol(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===lo?u.mapping=ss:d===co&&(u.mapping=_s),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Og(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,E=p.count>=65535?lr:ar,w=new E(Math.ceil(y/3)*6,1),P=w.array;if(v!==null){let g=v.array;x=v.version;for(let M=0,A=0;M<y;M+=3){let _=g[M+0],R=g[M+1],O=g[M+2];P[A++]=_,P[A++]=R,P[A++]=R,P[A++]=O,P[A++]=O,P[A++]=_}}else{x=p.version;for(let g=0,M=0;g<y;g+=3){let A=g+0,_=g+1,R=g+2;P[M++]=A,P[M++]=_,P[M++]=_,P[M++]=R,P[M++]=R,P[M++]=A}}w.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,w)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function zg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,t,e){let n=new WeakMap,s=new on;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let w=a.attributes.position.count*E,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*P*4*f),g=new Or(S,w,P,f);g.type=Zn,g.needsUpdate=!0;let M=E*4;for(let _=0;_<f;_++){let R=p[_],O=x[_],I=y[_],F=w*P*4*_;for(let G=0;G<R.count;G++){let et=G*M;d===!0&&(s.fromBufferAttribute(R,G),S[F+et+0]=s.x,S[F+et+1]=s.y,S[F+et+2]=s.z,S[F+et+3]=0),m===!0&&(s.fromBufferAttribute(O,G),S[F+et+4]=s.x,S[F+et+5]=s.y,S[F+et+6]=s.z,S[F+et+7]=0),v===!0&&(s.fromBufferAttribute(I,G),S[F+et+8]=s.x,S[F+et+9]=s.y,S[F+et+10]=s.z,S[F+et+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ht(w,P)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Vg(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Hg={[Vc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Ai]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function Wg(i,t,e,n,s,r){let o=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ie;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,f),d=new ao(-1,1,1,-1,0,1),m=null,v=null,p=!1,x,y=null,E=[],w=!1,P=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let M=0;M<E.length;M++){let A=E[M];A.setSize&&A.setSize(S,g)}},this.setEffects=function(S){E=S,w=E.length>0&&E[0].isRenderPass===!0;let g=o.width,M=o.height;E.length>0&&a===null&&(a=new ni(g,M,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new ni(g,M,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&E.some(_=>_.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new is(g,M),r===!0&&(c.format=Hi,c.type=Ns)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let _=0;_<E.length;_++){let R=E[_];R.setSize&&R.setSize(g,M),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,g){if(p||S.toneMapping===Vi&&E.length===0)return!1;if(y=g,g!==null){let M=g.width,A=g.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return w===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Vi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=x,p=!0;let g=performance.now(),M=(g-P)/1e3;P=g;let A=o,_=a;for(let R=0;R<E.length;R++){let O=E[R];O.enabled!==!1&&(O.render(S,_,A,M),O.needsSwap!==!1&&(A=_,_=_===a?l:a))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,f.defines={},Ge.getTransfer(m)===Qe&&(f.defines.SRGB_TRANSFER="");let R=Hg[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(y),S.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Hf=new Wn,Wf=new is(1,1),Xf=new Wr(1),qf=new Or,Yf=new Sa,Zf=new Hr,Sf=[],bf=[],wf=new Float32Array(16),Af=new Float32Array(9),Tf=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Cn(e,n)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),Cn(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Cn(e,n)}}function jg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(Wf):r=Hf,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(Xf):r=Zf,e.setTextureCube(t||r,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function hx(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,t){i.uniform1fv(this.addr,t)}function fx(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function dx(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function px(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function mx(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gx(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xx(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function vx(i,t){i.uniform2iv(this.addr,t)}function yx(i,t){i.uniform3iv(this.addr,t)}function Mx(i,t){i.uniform4iv(this.addr,t)}function Sx(i,t){i.uniform1uiv(this.addr,t)}function bx(i,t){i.uniform2uiv(this.addr,t)}function wx(i,t){i.uniform3uiv(this.addr,t)}function Ax(i,t){i.uniform4uiv(this.addr,t)}function Tx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=zl(Wf):o=Hf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yf,r[o])}function Cx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=zl(Xf):o=Zf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Rx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qf,r[o])}function Ix(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function Px(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),o=_h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ef(e,c===void 0?new Mh(a,i,t):new Sh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new bh(a),Ef(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Px(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lx=37297,Dx=0;function Nx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rf=new Ee;function Ux(i){Ge._getMatrix(Rf,Ge.workingColorSpace,i);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(t),a)}else return r}function Fx(i,t){let e=Ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[Vc]:"Linear",[Hc]:"Reinhard",[Wc]:"Cineon",[Ai]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function Bx(i,t){let e=Ox[t];return e===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new V;function zx(){Ge.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Gx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _o(i){return i!==""}function Pf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(Hx,Wx)}function Wx(i,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wh(e)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(Xx,qx)}function qx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yx={[wi]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Zx(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[_s]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(e),f=jx(e),u=kx(e),d=Gx(r),m=s.createProgram(),v,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_o).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(v=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Fx("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=wh(o),o=Pf(o,e),o=Lf(o,e),a=wh(a),a=Pf(a,e),a=Lf(a,e),o=Df(o),a=Df(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+v+o,E=x+p+a,w=Cf(s,s.VERTEX_SHADER,y),P=Cf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(_){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(P)||"",F=R.trim(),G=O.trim(),et=I.trim(),z=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,P);else{let W=If(s,w,"vertex"),B=If(s,P,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+F+`
`+W+`
`+B)}else F!==""?Se("WebGLProgram: Program Info Log:",F):(G===""||et==="")&&(Q=!1);Q&&(_.diagnostics={runnable:z,programLog:F,vertexShader:{log:G,prefix:v},fragmentShader:{log:et,prefix:p}})}s.deleteShader(w),s.deleteShader(P),g=new vr(s,m),M=Vx(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,Lx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=P,this}var t_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i){return i===vs||i===mo||i===go}function n_(i,t,e,n,s,r){let o=new Br,a=new Ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,M,A,_,R,O){let I=_.fog,F=R.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?_.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||G,et),Q=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Se("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Y=B!==void 0?B.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let tt,k,Z,bt;if(Q){let Yt=Xi[Q];tt=Yt.vertexShader,k=Yt.fragmentShader}else{tt=g.vertexShader,k=g.fragmentShader;let Yt=a.getVertexShaderStage(g),Ae=a.getFragmentShaderStage(g);a.update(g,Yt,Ae),Z=Yt.id,bt=Ae.id}let kt=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),L=R.isInstancedMesh===!0,ct=R.isBatchedMesh===!0,lt=!!g.map,dt=!!g.matcap,vt=!!z,X=vt&&z.isPMREMTexture===!0,ht=!!g.aoMap,pt=!!g.lightMap,Et=!!g.bumpMap&&g.wireframe===!1,wt=!!g.normalMap,ee=!!g.displacementMap,Bt=!!g.emissiveMap,ce=!!g.metalnessMap,ge=!!g.roughnessMap,ye=g.anisotropy>0,q=g.clearcoat>0,Re=g.diffuseRoughness>0,xe=g.dispersion>0,Le=g.retroreflectivity>0,Vt=g.iridescence>0,We=g.sheen>0,qt=g.transmission>0,de=ye&&!!g.anisotropyMap,U=q&&!!g.clearcoatMap,T=q&&!!g.clearcoatNormalMap,rt=q&&!!g.clearcoatRoughnessMap,J=Re&&!!g.diffuseRoughnessMap,st=Vt&&!!g.iridescenceMap,xt=Vt&&!!g.iridescenceThicknessMap,Mt=We&&!!g.sheenColorMap,it=We&&!!g.sheenRoughnessMap,ot=!!g.specularMap,At=!!g.specularColorMap,$=!!g.specularIntensityMap,N=qt&&!!g.transmissionMap,ft=qt&&!!g.thicknessMap,gt=!!g.gradientMap,Nt=!!g.alphaMap,Ft=g.alphaTest>0,Rt=!!g.alphaHash,ae=!!g.extensions,Dt=Vi;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let we=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,re={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:tt,fragmentShader:k,defines:g.defines,customVertexShaderID:Z,customFragmentShaderID:bt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:ct,batchingColor:ct&&R._colorsTexture!==null,instancing:L,instancingColor:L&&R.instanceColor!==null,instancingMorph:L&&R.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:lt,matcap:dt,envMap:vt,envMapMode:vt&&z.mapping,envMapPMREM:X,envMapMaxLod:X?we.length-1:null,envMapSize:X?we[0].width:null,aoMap:ht,lightMap:pt,bumpMap:Et,normalMap:wt,displacementMap:ee,emissiveMap:Bt,normalMapObjectSpace:wt&&g.normalMapType===Ku,normalMapTangentSpace:wt&&g.normalMapType===Pl,packedNormalMap:wt&&g.normalMapType===Pl&&e_(g.normalMap.format),metalnessMap:ce,roughnessMap:ge,anisotropy:ye,anisotropyMap:de,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:rt,diffuseRoughness:Re,diffuseRoughnessMap:J,dispersion:xe,retroreflection:Le,iridescence:Vt,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:We,sheenColorMap:Mt,sheenRoughnessMap:it,specularMap:ot,specularColorMap:At,specularIntensityMap:$,transmission:qt,transmissionMap:N,thicknessMap:ft,gradientMap:gt,opaque:g.transparent===!1&&g.blending===gr&&g.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ft,alphaHash:Rt,combine:g.combine,mapUv:lt&&d(g.map.channel),aoMapUv:ht&&d(g.aoMap.channel),lightMapUv:pt&&d(g.lightMap.channel),bumpMapUv:Et&&d(g.bumpMap.channel),normalMapUv:wt&&d(g.normalMap.channel),displacementMapUv:ee&&d(g.displacementMap.channel),emissiveMapUv:Bt&&d(g.emissiveMap.channel),metalnessMapUv:ce&&d(g.metalnessMap.channel),roughnessMapUv:ge&&d(g.roughnessMap.channel),anisotropyMapUv:de&&d(g.anisotropyMap.channel),clearcoatMapUv:U&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(g.sheenRoughnessMap.channel),specularMapUv:ot&&d(g.specularMap.channel),specularColorMapUv:At&&d(g.specularColorMap.channel),specularIntensityMapUv:$&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:ft&&d(g.thicknessMap.channel),alphaMapUv:Nt&&d(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(wt||ye),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(lt||Nt),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&wt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:C,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:K,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:lt&&g.map.isVideoTexture===!0&&Ge.getTransfer(g.map.colorSpace)===Qe,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(g.emissiveMap.colorSpace)===Qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Oe,flipSided:g.side===yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ae&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&g.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function v(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)M.push(A),M.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(p(M,g),x(M,g)),M.push(g.customProgramCacheKey),M.join()}function p(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function x(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let M=u[g.type],A;if(M){let _=Xi[M];A=mf.clone(_.uniforms)}else A=g.uniforms;return A}function E(g,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Qx(i,M,g,s),c.push(A),h.set(M,A)),A}function w(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:S}}function i_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,v,p,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=x),t++,y}function l(u,d,m,v,p,x,y){y.reversedDepth===!0&&(p=-p);let E=a(u,d,m,v,p,x);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(u,d,m,v,p,x){let y=a(u,d,m,v,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||s_),n.length>1&&n.sort(d||Uf),s.length>1&&s.sort(d||Uf)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function r_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ff,i.set(n,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function o_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Gt};break;case"SpotLight":e={position:new V,direction:new V,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h_(i){let t=new o_,e=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new qe,o=new qe;function a(c){let h=0,f=0,u=0,d=0,m=0,v=0,p=0,x=0,y=0,E=0,w=0,P=0,S=0,g=0,M=0,A=0;c.sort(c_);for(let R=0,O=c.length;R<O;R++){let I=c[R],F=I.color,G=I.intensity,et=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vs?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*G,f+=F.g*G,u+=F.b*G;else if(I.isSunLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=z;let Y=W.getViewportCount();for(let K=0;K<Y;K++)n.sunShadowMatrix[v+K]=W.getMatrix(K),n.sunShadowCascade[v+K]=W._cascadeData[K];v+=Y,m++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=I.shadow.matrix,P++}n.directional[p]=Q,p++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(G),Q.distance=et,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[y]=Q;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=z,g++}y++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(F).multiplyScalar(G),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Q,E++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let W=I.shadow,B=e.get(I);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=Q,x++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(G),Q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[w]=Q,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let _=n.hash;(_.sunLength!==d||_.directionalLength!==p||_.pointLength!==x||_.spotLength!==y||_.rectAreaLength!==E||_.hemiLength!==w||_.numSunShadows!==m||_.numDirectionalShadows!==P||_.numPointShadows!==S||_.numSpotShadows!==g||_.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=x,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,_.sunLength=d,_.directionalLength=p,_.pointLength=x,_.spotLength=y,_.rectAreaLength=E,_.hemiLength=w,_.numSunShadows=m,_.numDirectionalShadows=P,_.numPointShadows=S,_.numSpotShadows=g,_.numSpotMaps=M,n.version=l_++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,p=0,x=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let w=c[y];if(w.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),f++}else if(w.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),u++}else if(w.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),m++}else if(w.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),d++}else if(w.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function Of(i){let t=new h_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function u_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Of(i),t.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,p_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],m_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Bf=new qe,xo=new V,vh=new V;function g_(i,t,e){let n=new ds,s=new Ht,r=new Ht,o=new on,a=new La,l=new Da,c={},h=e.maxTextureSize,f={[xs]:yn,[yn]:xs,[Oe]:Oe},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wi;let x=this.type;this.render=function(S,g,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Cu&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wi);let A=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ps),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=x!==this.type;I&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=S.length;F<G;F++){let et=S[F],z=et.shadow;if(z===void 0){Se("WebGLShadowMap:",et,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mr){if(et.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ni(s.x,s.y,{format:vs,type:Ei,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),z.map.texture.name=et.name+".shadowMap",z.map.depthTexture=new is(s.x,s.y,Zn),z.map.depthTexture.name=et.name+".shadowMapDepth",z.map.depthTexture.format=zi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn}else et.isPointLight?(z.map=new vo(s.x),z.map.depthTexture=new Wr(s.x,Ti)):(z.map=new ni(s.x,s.y),z.map.depthTexture=new is(s.x,s.y,Ti)),z.map.depthTexture.name=et.name+".shadowMap",z.map.depthTexture.format=zi,this.type===wi?(z.map.depthTexture.compareFunction=W?ih:nh,z.map.depthTexture.minFilter=Hn,z.map.depthTexture.magFilter=Hn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=gn,z.map.depthTexture.magFilter=gn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();et.isPointLight!==!0&&z.updateMatrices(et,M);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let K=0;K<B;K++){let tt=z.getCamera(K);if(et.isPointLight){let k=z.camera,Z=z.matrix,bt=et.distance||k.far;bt!==k.far&&(k.far=bt,k.updateProjectionMatrix()),xo.setFromMatrixPosition(et.matrixWorld),k.position.copy(xo),vh.copy(k.position),vh.add(p_[K]),k.up.copy(m_[K]),k.lookAt(vh),k.updateMatrixWorld(),Z.makeTranslation(-xo.x,-xo.y,-xo.z),Bf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bf,k.coordinateSystem,k.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,K),i.clear();else{K===0&&(i.setRenderTarget(z.map),i.clear());let k=z.getViewport(K);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),O.viewport(o)}n=z.getFrustum(K),w(g,M,tt,et,Y,this.type)}z.isPointLightShadow!==!0&&this.type===mr&&y(z,M),z.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(A,_,R)};function y(S,g){let M=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ni(s.x,s.y,{format:vs,type:Ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,M,d,v,null)}function E(S,g,M,A){let _=null,R=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=M.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=_.uuid,I=g.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let G=F[I];G===void 0&&(G=_.clone(),F[I]=G,g.addEventListener("dispose",P)),_=G}if(_.visible=g.visible,_.wireframe=g.wireframe,A===mr?_.side=g.shadowSide!==null?g.shadowSide:g.side:_.side=g.shadowSide!==null?g.shadowSide:f[g.side],_.alphaMap=g.alphaMap,_.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,_.map=g.map,_.clipShadows=g.clipShadows,_.clippingPlanes=g.clippingPlanes,_.clipIntersection=g.clipIntersection,_.displacementMap=g.displacementMap,_.displacementScale=g.displacementScale,_.displacementBias=g.displacementBias,_.wireframeLinewidth=g.wireframeLinewidth,_.linewidth=g.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=M}return _}function w(S,g,M,A,_,R){if(S.visible===!1)return;if(S.layers.test(_)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),G=S.material;if(Array.isArray(G)){let et=F.groups;for(let z=0,Q=et.length;z<Q;z++){let W=et[z],B=G[W.materialIndex];if(B&&B.visible){let Y=E(S,B,A,R);S.onBeforeShadow(i,S,g,M,F,Y,W),i.renderBufferDirect(M,null,F,Y,S,W),S.onAfterShadow(i,S,g,M,F,Y,W)}}}else if(G.visible){let et=E(S,G,A,R);S.onBeforeShadow(i,S,g,M,F,et,null),i.renderBufferDirect(M,null,F,et,S,null),S.onAfterShadow(i,S,g,M,F,et,null)}}let I=S.children;for(let F=0,G=I.length;F<G;F++)w(I[F],g,M,A,_,R)}function P(S){S.target.removeEventListener("dispose",P);for(let M in c){let A=c[M],_=S.target.uuid;_ in A&&(A[_].dispose(),delete A[_])}}}function x_(i,t){function e(){let N=!1,ft=new on,gt=null,Nt=new on(0,0,0,0);return{setMask:function(Ft){gt!==Ft&&!N&&(i.colorMask(Ft,Ft,Ft,Ft),gt=Ft)},setLocked:function(Ft){N=Ft},setClear:function(Ft,Rt,ae,Dt,we){we===!0&&(Ft*=Dt,Rt*=Dt,ae*=Dt),ft.set(Ft,Rt,ae,Dt),Nt.equals(ft)===!1&&(i.clearColor(Ft,Rt,ae,Dt),Nt.copy(ft))},reset:function(){N=!1,gt=null,Nt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,gt=null,Nt=null,Ft=null;return{setReversed:function(Rt){if(ft!==Rt){let ae=t.get("EXT_clip_control");Rt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),ft=Rt;let Dt=Ft;Ft=null,this.setClear(Dt)}},getReversed:function(){return ft},setTest:function(Rt){Rt?C(i.DEPTH_TEST):L(i.DEPTH_TEST)},setMask:function(Rt){gt!==Rt&&!N&&(i.depthMask(Rt),gt=Rt)},setFunc:function(Rt){if(ft&&(Rt=cf[Rt]),Nt!==Rt){switch(Rt){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=Rt}},setLocked:function(Rt){N=Rt},setClear:function(Rt){Ft!==Rt&&(Ft=Rt,ft&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){N=!1,gt=null,Nt=null,Ft=null,ft=!1}}}function s(){let N=!1,ft=null,gt=null,Nt=null,Ft=null,Rt=null,ae=null,Dt=null,we=null;return{setTest:function(re){N||(re?C(i.STENCIL_TEST):L(i.STENCIL_TEST))},setMask:function(re){ft!==re&&!N&&(i.stencilMask(re),ft=re)},setFunc:function(re,Yt,Ae){(gt!==re||Nt!==Yt||Ft!==Ae)&&(i.stencilFunc(re,Yt,Ae),gt=re,Nt=Yt,Ft=Ae)},setOp:function(re,Yt,Ae){(Rt!==re||ae!==Yt||Dt!==Ae)&&(i.stencilOp(re,Yt,Ae),Rt=re,ae=Yt,Dt=Ae)},setLocked:function(re){N=re},setClear:function(re){we!==re&&(i.clearStencil(re),we=re)},reset:function(){N=!1,ft=null,gt=null,Nt=null,Ft=null,Rt=null,ae=null,Dt=null,we=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,x=null,y=null,E=null,w=null,P=null,S=null,g=null,M=new Gt(0,0,0),A=0,_=!1,R=null,O=null,I=null,F=null,G=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Q>=2);let B=null,Y={},K=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),k=new on().fromArray(K),Z=new on().fromArray(tt);function bt(N,ft,gt,Nt){let Ft=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(N,Rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<gt;ae++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(ft+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Rt}let kt={};kt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(i.DEPTH_TEST),o.setFunc(nr),wt(!1),ee(Oc),C(i.CULL_FACE),pt(Ps);function C(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function L(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ct(N,ft){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[N]===ft?!1:(i.bindFramebuffer(N,ft),u[N]=ft,!0)}function lt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function dt(N,ft){let gt=m,Nt=!1;if(N){gt=d.get(ft),gt===void 0&&(gt=[],d.set(ft,gt));let Ft=N.textures;if(gt.length!==Ft.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ae=Ft.length;Rt<ae;Rt++)gt[Rt]=i.COLOR_ATTACHMENT0+Rt;gt.length=Ft.length,Nt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(gt)}function vt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let X={[Ls]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};X[Lu]=i.MIN,X[Du]=i.MAX;let ht={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(N,ft,gt,Nt,Ft,Rt,ae,Dt,we,re){if(N===Ps){p===!0&&(L(i.BLEND),p=!1);return}if(p===!1&&(C(i.BLEND),p=!0),N!==Ru){if(N!==x||re!==_){if((y!==Ls||P!==Ls)&&(i.blendEquation(i.FUNC_ADD),y=Ls,P=Ls),re)switch(N){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",N);break}else switch(N){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",N);break}E=null,w=null,S=null,g=null,M.set(0,0,0),A=0,x=N,_=re}return}Ft=Ft||ft,Rt=Rt||gt,ae=ae||Nt,(ft!==y||Ft!==P)&&(i.blendEquationSeparate(X[ft],X[Ft]),y=ft,P=Ft),(gt!==E||Nt!==w||Rt!==S||ae!==g)&&(i.blendFuncSeparate(ht[gt],ht[Nt],ht[Rt],ht[ae]),E=gt,w=Nt,S=Rt,g=ae),(Dt.equals(M)===!1||we!==A)&&(i.blendColor(Dt.r,Dt.g,Dt.b,we),M.copy(Dt),A=we),x=N,_=!1}function Et(N,ft){N.side===Oe?L(i.CULL_FACE):C(i.CULL_FACE);let gt=N.side===yn;ft&&(gt=!gt),wt(gt),N.blending===gr&&N.transparent===!1?pt(Ps):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Nt=N.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ce(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):L(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function ee(N){N!==Tu?(C(i.CULL_FACE),N!==O&&(N===Oc?i.cullFace(i.BACK):N===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):L(i.CULL_FACE),O=N}function Bt(N){N!==I&&(z&&i.lineWidth(N),I=N)}function ce(N,ft,gt){N?(C(i.POLYGON_OFFSET_FILL),(F!==ft||G!==gt)&&(F=ft,G=gt,o.getReversed()&&(ft=-ft,gt=-gt),i.polygonOffset(ft,gt))):L(i.POLYGON_OFFSET_FILL)}function ge(N){N?C(i.SCISSOR_TEST):L(i.SCISSOR_TEST)}function ye(N){N===void 0&&(N=i.TEXTURE0+et-1),B!==N&&(i.activeTexture(N),B=N)}function q(N,ft,gt){gt===void 0&&(B===null?gt=i.TEXTURE0+et-1:gt=B);let Nt=Y[gt];Nt===void 0&&(Nt={type:void 0,texture:void 0},Y[gt]=Nt),(Nt.type!==N||Nt.texture!==ft)&&(B!==gt&&(i.activeTexture(gt),B=gt),i.bindTexture(N,ft||kt[N]),Nt.type=N,Nt.texture=ft)}function Re(){let N=Y[B];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(N){Me("WebGLState:",N)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(N){Me("WebGLState:",N)}}function Vt(){try{i.texSubImage2D(...arguments)}catch(N){Me("WebGLState:",N)}}function We(){try{i.texSubImage3D(...arguments)}catch(N){Me("WebGLState:",N)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Me("WebGLState:",N)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Me("WebGLState:",N)}}function U(){try{i.texStorage2D(...arguments)}catch(N){Me("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){Me("WebGLState:",N)}}function rt(){try{i.texImage2D(...arguments)}catch(N){Me("WebGLState:",N)}}function J(){try{i.texImage3D(...arguments)}catch(N){Me("WebGLState:",N)}}function st(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function xt(N,ft){f[N]!==ft&&(i.pixelStorei(N,ft),f[N]=ft)}function Mt(N){k.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),k.copy(N))}function it(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function ot(N,ft){let gt=c.get(ft);gt===void 0&&(gt=new WeakMap,c.set(ft,gt));let Nt=gt.get(N);Nt===void 0&&(Nt=i.getUniformBlockIndex(ft,N.name),i.uniformBlockBinding(ft,Nt,Nt),gt.set(N,Nt))}function At(N,ft,gt){let Ft=c.get(ft).get(N);l[Ft]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,gt),l[Ft]=gt)}function $(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,Y={},u={},l={},d=new WeakMap,m=[],v=null,p=!1,x=null,y=null,E=null,w=null,P=null,S=null,g=null,M=new Gt(0,0,0),A=0,_=!1,R=null,O=null,I=null,F=null,G=null,k.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:C,disable:L,bindFramebuffer:ct,getBoundFramebuffer:lt,drawBuffers:dt,useProgram:vt,setBlending:pt,setMaterial:Et,setFlipSided:wt,setCullFace:ee,setLineWidth:Bt,setPolygonOffset:ce,setScissorTest:ge,activeTexture:ye,bindTexture:q,unbindTexture:Re,compressedTexImage2D:xe,compressedTexImage3D:Le,texImage2D:rt,texImage3D:J,pixelStorei:xt,getParameter:st,updateUBOMapping:ot,uniformBlockBinding:At,texStorage2D:U,texStorage3D:T,texSubImage2D:Vt,texSubImage3D:We,compressedTexSubImage2D:qt,compressedTexSubImage3D:de,scissor:Mt,viewport:it,reset:$}}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return p?new OffscreenCanvas(U,T):Fr("canvas")}function y(U,T,rt){let J=1,st=de(U);if((st.width>rt||st.height>rt)&&(J=rt/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let xt=Math.floor(J*st.width),Mt=Math.floor(J*st.height);u===void 0&&(u=x(xt,Mt));let it=T?x(xt,Mt):u;return it.width=xt,it.height=Mt,it.getContext("2d").drawImage(U,0,0,xt,Mt),Se("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+Mt+")."),it}else return"data"in U&&Se("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),U;return U}function E(U){return U.type===Zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function w(U){i.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,T,rt,J,st,xt=!1){if(U!==null){if(i[U]!==void 0)return i[U];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt;J&&(Mt=t.get("EXT_texture_norm16"),Mt||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===i.RED&&(rt===i.FLOAT&&(it=i.R32F),rt===i.HALF_FLOAT&&(it=i.R16F),rt===i.UNSIGNED_BYTE&&(it=i.R8),rt===i.UNSIGNED_SHORT&&Mt&&(it=Mt.R16_EXT),rt===i.SHORT&&Mt&&(it=Mt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(it=i.R8UI),rt===i.UNSIGNED_SHORT&&(it=i.R16UI),rt===i.UNSIGNED_INT&&(it=i.R32UI),rt===i.BYTE&&(it=i.R8I),rt===i.SHORT&&(it=i.R16I),rt===i.INT&&(it=i.R32I)),T===i.RG&&(rt===i.FLOAT&&(it=i.RG32F),rt===i.HALF_FLOAT&&(it=i.RG16F),rt===i.UNSIGNED_BYTE&&(it=i.RG8),rt===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RG16_EXT),rt===i.SHORT&&Mt&&(it=Mt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(it=i.RG8UI),rt===i.UNSIGNED_SHORT&&(it=i.RG16UI),rt===i.UNSIGNED_INT&&(it=i.RG32UI),rt===i.BYTE&&(it=i.RG8I),rt===i.SHORT&&(it=i.RG16I),rt===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(it=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(it=i.RGB16UI),rt===i.UNSIGNED_INT&&(it=i.RGB32UI),rt===i.BYTE&&(it=i.RGB8I),rt===i.SHORT&&(it=i.RGB16I),rt===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),rt===i.UNSIGNED_INT&&(it=i.RGBA32UI),rt===i.BYTE&&(it=i.RGBA8I),rt===i.SHORT&&(it=i.RGBA16I),rt===i.INT&&(it=i.RGBA32I)),T===i.RGB&&(rt===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RGB16_EXT),rt===i.SHORT&&Mt&&(it=Mt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),T===i.RGBA){let ot=xt?Ur:Ge.getTransfer(st);rt===i.FLOAT&&(it=i.RGBA32F),rt===i.HALF_FLOAT&&(it=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(it=ot===Qe?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&Mt&&(it=Mt.RGBA16_EXT),rt===i.SHORT&&Mt&&(it=Mt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(U,T){let rt;return U?T===null||T===Ti||T===Ns?rt=i.DEPTH24_STENCIL8:T===Zn?rt=i.DEPTH32F_STENCIL8:T===xr&&(rt=i.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===Ns?rt=i.DEPTH_COMPONENT24:T===Zn?rt=i.DEPTH_COMPONENT32F:T===xr&&(rt=i.DEPTH_COMPONENT16),rt}function M(U,T){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function A(U){let T=new WeakRef(U);n.get(U).__ref=T,m.add(T),v.register(U,T,T)}function _(U){let T=n.get(U).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function R(U){I(U.target)}function O(U){F(U.target)}function I(U){U.removeEventListener("dispose",R),_(U),et(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function F(U){U.removeEventListener("dispose",O),_(U),Q(U)}function G(){for(let U of m){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}m.clear(),f.clear()}function et(U){let T=n.get(U);if(T.__webglInit===void 0)return;let rt=U.source,J=d.get(rt);if(J){let st=J[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(U),Object.keys(J).length===0&&d.delete(rt)}n.remove(U)}function z(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let rt=U.source,J=d.get(rt);delete J[T.__cacheKey],o.memory.textures--}function Q(U){let T=n.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let rt=U.depthTexture;if(rt&&rt.renderTarget===U&&I(rt),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let xt=0;xt<T.__webglFramebuffer[st].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[st][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)i.deleteFramebuffer(T.__webglFramebuffer[st]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=U.textures;for(let st=0,xt=J.length;st<xt;st++){let Mt=n.get(J[st]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(J[st])}n.remove(U)}let W=0;function B(){W=0}function Y(){return W}function K(U){W=U}function tt(){let U=W;return U>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,U}function k(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function Z(U,T){let rt=n.get(U);if(U.isVideoTexture&&We(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&rt.__version!==U.version){let J=U.image;if(J===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(rt,U,T);return}}else U.isExternalTexture&&(rt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+T)}function bt(U,T){let rt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&rt.__version!==U.version){pt(rt,U,T);return}else U.isExternalTexture&&(rt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+T)}function kt(U,T){let rt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&rt.__version!==U.version){pt(rt,U,T);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+T)}function C(U,T){let rt=n.get(U);if(U.version>0&&rt.__version!==U.version){Et(rt,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+T)}let L={[ga]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},ct={[gn]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Jc]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},lt={[Qu]:i.NEVER,[sh]:i.ALWAYS,[tf]:i.LESS,[nh]:i.LEQUAL,[ef]:i.EQUAL,[ih]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function dt(U,T){let rt=T.magFilter,J=T.minFilter;if(T.type===Zn&&T.format!==zi&&T.format!==Hi&&t.has("OES_texture_float_linear")===!1&&((rt!==gn||J!==gn&&J!==Ya)&&Bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=gn,J=J!==gn&&J!==Hn&&T.mipmaps.length>0?Ya:gn),i.texParameteri(U,i.TEXTURE_WRAP_S,L[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,L[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,L[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ct[rt]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ct[J]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Jc&&T.minFilter!==Ds||T.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function vt(U,T){let rt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R),A(T));let J=T.source,st=d.get(J);st===void 0&&(st={},d.set(J,st));let xt=k(T);if(xt!==U.__cacheKey){st[xt]===void 0&&(st[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),st[xt].usedTimes++;let Mt=st[U.__cacheKey];Mt!==void 0&&(st[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&z(T)),U.__cacheKey=xt,U.__webglTexture=st[xt].texture}return rt}function X(U,T,rt){return Math.floor(Math.floor(U/rt)/T)}function ht(U,T,rt,J){let xt=U.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,rt,J,T.data);else{xt.sort(($,N)=>$.start-N.start);let Mt=0;for(let $=1;$<xt.length;$++){let N=xt[Mt],ft=xt[$],gt=N.start+N.count,Nt=X(ft.start,T.width,4),Ft=X(N.start,T.width,4);ft.start<=gt+1&&Nt===Ft&&X(ft.start+ft.count-1,T.width,4)===Nt?N.count=Math.max(N.count,ft.start+ft.count-N.start):(++Mt,xt[Mt]=ft)}xt.length=Mt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let $=0,N=xt.length;$<N;$++){let ft=xt[$],gt=Math.floor(ft.start/4),Nt=Math.ceil(ft.count/4),Ft=gt%T.width,Rt=Math.floor(gt/T.width),ae=Nt,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Rt,ae,Dt,rt,J,T.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function pt(U,T,rt){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let st=vt(U,T),xt=T.source;e.bindTexture(J,U.__webglTexture,i.TEXTURE0+rt);let Mt=n.get(xt);if(xt.version!==Mt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Dt=Ge.getPrimaries(Ge.workingColorSpace),we=T.colorSpace===rs?null:Ge.getPrimaries(T.colorSpace),re=T.colorSpace===rs||Dt===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=y(T.image,!1,s.maxTextureSize);ot=qt(T,ot);let At=r.convert(T.format,T.colorSpace),$=r.convert(T.type),N=S(T.internalFormat,At,$,T.normalized,T.colorSpace,T.isVideoTexture);dt(J,T);let ft,gt=T.mipmaps,Nt=T.isVideoTexture!==!0,Ft=Mt.__version===void 0||st===!0,Rt=xt.dataReady,ae=M(T,ot);if(T.isDepthTexture)N=g(T.format===Hi,T.type),Ft&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,N,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,At,$,null));else if(T.isDataTexture)if(gt.length>0){Nt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ae,N,gt[0].width,gt[0].height);for(let Dt=0,we=gt.length;Dt<we;Dt++)ft=gt[Dt],Nt?Rt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,At,$,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,N,ft.width,ft.height,0,At,$,ft.data);T.generateMipmaps=!1}else Nt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ae,N,ot.width,ot.height),Rt&&ht(T,ot,At,$)):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,At,$,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Nt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,N,gt[0].width,gt[0].height,ot.depth);for(let Dt=0,we=gt.length;Dt<we;Dt++)if(ft=gt[Dt],T.format!==Ci)if(At!==null)if(Nt){if(Rt)if(T.layerUpdates.size>0){let re=fh(ft.width,ft.height,T.format,T.type);for(let Yt of T.layerUpdates){let Ae=ft.data.subarray(Yt*re/ft.data.BYTES_PER_ELEMENT,(Yt+1)*re/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,Yt,ft.width,ft.height,1,At,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,ot.depth,At,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,N,ft.width,ft.height,ot.depth,0,ft.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,ft.width,ft.height,ot.depth,At,$,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,N,ft.width,ft.height,ot.depth,0,At,$,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Nt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ae,N,gt[0].width,gt[0].height);for(let Dt=0,we=gt.length;Dt<we;Dt++)ft=gt[Dt],T.format!==Ci?At!==null?Nt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,At,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,N,ft.width,ft.height,0,ft.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?Rt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,ft.width,ft.height,At,$,ft.data):e.texImage2D(i.TEXTURE_2D,Dt,N,ft.width,ft.height,0,At,$,ft.data)}else if(T.isDataArrayTexture)if(Nt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,N,ot.width,ot.height,ot.depth),Rt)if(T.layerUpdates.size>0){let Dt=fh(ot.width,ot.height,T.format,T.type);for(let we of T.layerUpdates){let re=ot.data.subarray(we*Dt/ot.data.BYTES_PER_ELEMENT,(we+1)*Dt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,ot.width,ot.height,1,At,$,re)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,$,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ot.width,ot.height,ot.depth,0,At,$,ot.data);else if(T.isData3DTexture)Nt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ae,N,ot.width,ot.height,ot.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,$,ot.data)):e.texImage3D(i.TEXTURE_3D,0,N,ot.width,ot.height,ot.depth,0,At,$,ot.data);else if(T.isFramebufferTexture){if(Ft)if(Nt)e.texStorage2D(i.TEXTURE_2D,ae,N,ot.width,ot.height);else{let Dt=ot.width,we=ot.height;for(let re=0;re<ae;re++)e.texImage2D(i.TEXTURE_2D,re,N,Dt,we,0,At,$,null),Dt>>=1,we>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Dt=i.canvas;if(Dt.getAttribute("content")!=="drawable"&&Dt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==Dt){Dt.appendChild(ot),f.add(T),Dt.onpaint=Ae=>{let Ke=Ae.changedElements;for(let St of f)Ke.includes(St.image)&&(St.needsUpdate=!0)},Dt.requestPaint();return}let we;try{we=Dt.getElementImageDefaultSize(ot)}catch(Ae){if(Ae.name!=="InvalidStateError")throw Ae;Dt.requestPaint();return}let re=Math.ceil(we.width),Yt=Math.ceil(we.height);if(re===0||Yt===0)return;(Ft||U.__width!==re||U.__height!==Yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,Yt,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=re,U.__height=Yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:re,height:Yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Nt&&Ft){let Dt=de(gt[0]);e.texStorage2D(i.TEXTURE_2D,ae,N,Dt.width,Dt.height)}for(let Dt=0,we=gt.length;Dt<we;Dt++)ft=gt[Dt],Nt?Rt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,At,$,ft):e.texImage2D(i.TEXTURE_2D,Dt,N,At,$,ft);T.generateMipmaps=!1}else if(Nt){if(Ft){let Dt=de(ot);e.texStorage2D(i.TEXTURE_2D,ae,N,Dt.width,Dt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,$,ot)}else e.texImage2D(i.TEXTURE_2D,0,N,At,$,ot);E(T)&&T.mipmapsAutoUpdate===!0&&w(J),Mt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Et(U,T,rt){if(T.image.length!==6)return;let J=vt(U,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+rt);let xt=n.get(st);if(st.version!==xt.__version||J===!0){e.activeTexture(i.TEXTURE0+rt);let Mt=Ge.getPrimaries(Ge.workingColorSpace),it=T.colorSpace===rs?null:Ge.getPrimaries(T.colorSpace),ot=T.colorSpace===rs||Mt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=T.isCompressedTexture||T.image[0].isCompressedTexture,$=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Yt=0;Yt<6;Yt++)!At&&!$?N[Yt]=y(T.image[Yt],!0,s.maxCubemapSize):N[Yt]=$?T.image[Yt].image:T.image[Yt],N[Yt]=qt(T,N[Yt]);let ft=N[0],gt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Ft=S(T.internalFormat,gt,Nt,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,ae=xt.__version===void 0||J===!0,Dt=st.dataReady,we=M(T,ft);dt(i.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Ft=g(T.format===Hi,T.type),ae)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,ft.width,ft.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ft,ft.width,ft.height,0,gt,Nt,null)}else if(At){Rt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ft,ft.width,ft.height);for(let Yt=0;Yt<6;Yt++){re=N[Yt].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let Ke=re[Ae];T.format!==Ci?gt!==null?Rt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae,0,0,Ke.width,Ke.height,gt,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae,Ft,Ke.width,Ke.height,0,Ke.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae,0,0,Ke.width,Ke.height,gt,Nt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae,Ft,Ke.width,Ke.height,0,gt,Nt,Ke.data)}}}else{if(re=T.mipmaps,Rt&&ae){re.length>0&&we++;let Yt=de(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,we,Ft,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if($){Rt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,N[Yt].width,N[Yt].height,gt,Nt,N[Yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ft,N[Yt].width,N[Yt].height,0,gt,Nt,N[Yt].data);for(let Ae=0;Ae<re.length;Ae++){let St=re[Ae].image[Yt].image;Rt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae+1,0,0,St.width,St.height,gt,Nt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae+1,Ft,St.width,St.height,0,gt,Nt,St.data)}}else{Rt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,gt,Nt,N[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ft,gt,Nt,N[Yt]);for(let Ae=0;Ae<re.length;Ae++){let Ke=re[Ae];Rt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae+1,0,0,gt,Nt,Ke.image[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Ae+1,Ft,gt,Nt,Ke.image[Yt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),xt.__version=st.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function wt(U,T,rt,J,st,xt){let Mt=r.convert(rt.format,rt.colorSpace),it=r.convert(rt.type),ot=S(rt.internalFormat,Mt,it,rt.normalized,rt.colorSpace),At=n.get(T),$=n.get(rt);if($.__renderTarget=T,!At.__hasExternalTextures){let N=Math.max(1,T.width>>xt),ft=Math.max(1,T.height>>xt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,ot,N,ft,T.depth,0,Mt,it,null):e.texImage2D(st,xt,ot,N,ft,0,Mt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,st,$.__webglTexture,0,Le(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,st,$.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(U,T,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let J=T.depthTexture,st=J&&J.isDepthTexture?J.type:null,xt=g(T.stencilBuffer,st),Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(T),xt,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,U)}else{let J=T.textures;for(let st=0;st<J.length;st++){let xt=J[st],Mt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),ot=S(xt.internalFormat,Mt,it,xt.normalized,xt.colorSpace);Vt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(T),ot,T.width,T.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(T),ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(U,T,rt){let J=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let xt=J?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),J?C(T.depthTexture,0):Z(T.depthTexture,0);let Mt=st.__webglTexture,it=Le(T),ot=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,At=T.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===zi)Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Mt,0);else if(T.depthTexture.format===Hi)Vt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Mt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(U){let T=n.get(U),rt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let J=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=J}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(rt)for(let J=0;J<6;J++)Bt(T.__webglFramebuffer[J],U,J);else U.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],U,0):Bt(T.__webglFramebuffer,U,0);else if(rt){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[J],U,!1);else{let st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,U,!1);else{let st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(U,T,rt){let J=n.get(U);T!==void 0&&wt(J.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&ce(U)}function ye(U){let T=U.texture,rt=n.get(U),J=n.get(T);U.addEventListener("dispose",O),A(U);let st=U.textures,xt=U.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),xt){rt.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){rt.__webglFramebuffer[it]=[];for(let ot=0;ot<T.mipmaps.length;ot++)rt.__webglFramebuffer[it][ot]=i.createFramebuffer()}else rt.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps.length>0){rt.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)rt.__webglFramebuffer[it]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let it=0,ot=st.length;it<ot;it++){let At=n.get(st[it]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Vt(U)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let it=0;it<st.length;it++){let ot=st[it];rt.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[it]);let At=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),N=S(ot.internalFormat,At,$,ot.normalized,ot.colorSpace,U.isXRRenderTarget===!0),ft=Le(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,N,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,rt.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(rt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)wt(rt.__webglFramebuffer[it][ot],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ot);else wt(rt.__webglFramebuffer[it],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let it=0,ot=st.length;it<ot;it++){let At=st[it],$=n.get(At),N=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(N=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,$.__webglTexture),dt(N,At),wt(rt.__webglFramebuffer,U,At,i.COLOR_ATTACHMENT0+it,N,0),E(At)&&w(N)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(it=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,J.__webglTexture),dt(it,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)wt(rt.__webglFramebuffer[ot],U,T,i.COLOR_ATTACHMENT0,it,ot);else wt(rt.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,it,0);E(T)?w(it):T.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&ce(U)}function q(U){let T=U.textures;for(let rt=0,J=T.length;rt<J;rt++){let st=T[rt];if(E(st)&&st.mipmapsAutoUpdate===!0){let xt=P(U),Mt=n.get(st).__webglTexture;e.bindTexture(xt,Mt),w(xt),e.unbindTexture()}}}let Re=[];function xe(U){if(U.samples>0){if(Vt(U)===!1){let T=U.textures,rt=U.width,J=U.height,st=i.COLOR_BUFFER_BIT,xt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(U),it=T.length>1;if(it)for(let At=0;At<T.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let $=n.get(T[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,rt,J,0,0,rt,J,st,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+At),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Re.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let At=0;At<T.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let $=n.get(T[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Le(U){return Math.min(s.maxSamples,U.samples)}function Vt(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function qt(U,T){let rt=U.colorSpace,J=U.format,st=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||rt!==Nr&&rt!==rs&&(Ge.getTransfer(rt)===Qe?(J!==Ci||st!==$n)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",rt)),T}function de(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=B,this.getTextureUnits=Y,this.setTextureUnits=K,this.setTexture2D=Z,this.setTexture2DArray=bt,this.setTexture3D=kt,this.setTextureCube=C,this.rebindTextures=ge,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Vt,this.dispose=G}function v_(i,t){function e(n,s=rs){let r,o=Ge.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Kc)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===Ci)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===mo||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Tl||n===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Rl||n===go||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Eh,x={},y=e.getContextAttributes(),E=null,w=null,P=[],S=[],g=new Ht,M=null,A=null,_=new _n;_.viewport=new on;let R=new _n;R.viewport=new on;let O=[_,R],I=new Wa,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Z=P[k];return Z===void 0&&(Z=new or,P[k]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(k){let Z=P[k];return Z===void 0&&(Z=new or,P[k]=Z),Z.getGripSpace()},this.getHand=function(k){let Z=P[k];return Z===void 0&&(Z=new or,P[k]=Z),Z.getHandSpace()};function et(k){let Z=S.indexOf(k.inputSource);if(Z===-1)return;let bt=P[Z];bt!==void 0&&(bt.update(k.inputSource,k.frame,c||o),bt.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let k=0;k<P.length;k++){let Z=S[k];Z!==null&&(S[k]=null,P[k].disconnect(Z))}F=null,G=null,p.reset();for(let k in x)delete x[k];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,w=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),A!==null){let k=A.camera;k.fov=A.fov,k.zoom=A.zoom,k.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,kt=null,C=null;y.depth&&(C=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?Hi:zi,kt=y.stencil?Ns:Ti);let L={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(L),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ni(u.textureWidth,u.textureHeight,{format:Ci,type:$n,depthTexture:new is(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ni(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(k){for(let Z=0;Z<k.removed.length;Z++){let bt=k.removed[Z],kt=S.indexOf(bt);kt>=0&&(S[kt]=null,P[kt].disconnect(bt))}for(let Z=0;Z<k.added.length;Z++){let bt=k.added[Z],kt=S.indexOf(bt);if(kt===-1){for(let L=0;L<P.length;L++)if(L>=S.length){S.push(bt),kt=L;break}else if(S[L]===null){S[L]=bt,kt=L;break}if(kt===-1)break}let C=P[kt];C&&C.connect(bt)}}function W(k,Z){Z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Z=k.near,bt=k.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),I.near=R.near=_.near=Z,I.far=R.far=_.far=bt,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=k.layers.mask|6,_.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let kt=k.parent,C=I.cameras;W(I,kt);for(let L=0;L<C.length;L++)W(C[L],kt);I.projectionMatrix.copy(_.projectionMatrix),I.projectionMatrixInverse.copy(_.projectionMatrixInverse),A===null&&k.isPerspectiveCamera&&(A={camera:k,fov:k.fov,zoom:k.zoom}),B(k,I,kt)};function B(k,Z,bt){bt===null?k.matrix.copy(Z.matrixWorld):(k.matrix.copy(bt.matrixWorld),k.matrix.invert(),k.matrix.multiply(Z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Z.projectionMatrix),k.projectionMatrixInverse.copy(Z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=va*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(k){return x[k]};let Y=null;function K(k,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let kt=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let lt=0;lt<bt.length;lt++){let dt=bt[lt],vt=null;if(d!==null)vt=d.getViewport(dt);else{let ht=f.getViewSubImage(u,dt);vt=ht.viewport,lt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(w))}let X=O[lt];X===void 0&&(X=new _n,X.layers.enable(lt),X.viewport=new on,O[lt]=X),X.matrix.fromArray(dt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(dt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(vt.x,vt.y,vt.width,vt.height),lt===0&&(I.matrix.copy(X.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(X)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let lt=f.getDepthInformation(bt[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,s.renderState)}if(C&&C.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let lt=0;lt<bt.length;lt++){let dt=bt[lt].camera;if(dt){let vt=x[dt];vt||(vt=new Xr,x[dt]=vt);let X=f.getCameraImage(dt);vt.sourceTexture=X}}}}for(let bt=0;bt<P.length;bt++){let kt=S[bt],C=P[bt];kt!==null&&C!==void 0&&C.update(kt,Z,c||o)}Y&&Y(k,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let tt=new zf;tt.setAnimationLoop(K),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}},S_=new qe,Jf=new Ee;Jf.set(-1,0,0,0,1,0,0,0,1);function b_(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,ch(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,E,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&d(p,x,w)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,y,E):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===yn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===yn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),E=y.envMap,w=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jf),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,E){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=E*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={};function o(y,E){let w=E.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,E){let w=s[y.id];w===void 0&&(m(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",p));let P=E.program;n.updateUBOMapping(y,P);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let E=i.createBuffer(),w=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],w=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,g=w.length;S<g;S++){let M=w[S];if(Array.isArray(M))for(let A=0,_=M.length;A<_;A++)h(M[A],S,A,P);else h(M,S,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,w,P){if(u(y,E,w,P)===!0){let S=y.__offset,g=y.value;if(Array.isArray(g)){let M=0;for(let A=0;A<g.length;A++){let _=g[A],R=v(_,!0);f(_,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,E,w){typeof y=="number"||typeof y=="boolean"?E[w]=y:y.isMatrix3?(E[w]=y.elements[0],E[w+1]=y.elements[1],E[w+2]=y.elements[2],E[w+3]=0,E[w+4]=y.elements[3],E[w+5]=y.elements[4],E[w+6]=y.elements[5],E[w+7]=0,E[w+8]=y.elements[6],E[w+9]=y.elements[7],E[w+10]=y.elements[8],E[w+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-w),w):y.toArray(E,w)}function u(y,E,w,P){let S=y.value,g=E+"_"+w;if(Array.isArray(S)){P[g]===void 0&&(P[g]=[]);let M=P[g],A=!1;for(let _=0;_<S.length;_++)d(S[_],M,_)===!0&&(A=!0);return A}return d(S,P,g)}function d(y,E,w){if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:ArrayBuffer.isView(y)?E[w]=y.slice():E[w]=y.clone(),!0;{let P=E[w];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return E[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function m(y){let E=y.uniforms,w=0,P=16;for(let g=0,M=E.length;g<M;g++){let A=Array.isArray(E[g])?E[g]:[E[g]];for(let _=0,R=A.length;_<R;_++){let O=A[_],I=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(E[g])||Array.isArray(O.value),G=w;for(let z=0,Q=I.length;z<Q;z++){let W=I[z],B=v(W,F),Y=w%P,K=Y%B.boundary,tt=Y+K;w+=K,tt!==0&&P-tt<B.storage&&(w+=P-tt),z===0&&(G=w),w+=B.storage}let et=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new et((w-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let S=w%P;return S>0&&(w+=P-S),y.__size=w,y.__cache={},this}function v(y,E){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function T_(){return Wi===null&&(Wi=new Gr(A_,16,16,vs,Ei),Wi.name="DFG_LUT",Wi.minFilter=Hn,Wi.magFilter=Hn,Wi.wrapS=Oi,Wi.wrapT=Oi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var qi=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,p=new Set([tl,Qa,ja]),x=new Set([$n,Ti,xr,Ns,Ja,$a]),y=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,S=null,g=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1,O=null,I=null,F=null,G=null;this._outputColorSpace=vn;let et=0,z=0,Q=null,W=-1,B=null,Y=new on,K=new on,tt=null,k=new Gt(0),Z=0,bt=e.width,kt=e.height,C=1,L=null,ct=null,lt=new on(0,0,bt,kt),dt=new on(0,0,bt,kt),vt=!1,X=new ds,ht=new ba,pt=!1,Et=!1,wt=new qe,ee=new V,Bt=new on,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ye(){return Q===null?C:1}let q=n;function Re(b,H){return e.getContext(b,H)}let xe,Le,Vt,We,qt,de,U,T,rt,J,st,xt,Mt,it,ot,At,$,N,ft,gt,Nt,Ft,Rt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),q===null){let H="webgl2";if(q=Re(H,b),q===null)throw Re(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(b){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),Me("WebGLRenderer: "+b.message),b}function ae(){xe=new Og(q),xe.init(),Nt=new v_(q,xe),Le=new Tg(q,xe,t,Nt),Vt=new x_(q,xe),Le.reversedDepthBuffer&&u&&Vt.buffers.depth.setReversed(!0),I=q.createFramebuffer(),F=q.createFramebuffer(),G=q.createFramebuffer(),We=new kg(q),qt=new i_,de=new __(q,xe,Vt,qt,Le,Nt,We),U=new Fg(_),T=new zp(q),Ft=new wg(q,T),rt=new Bg(q,T,We,Ft),J=new Vg(q,rt,T,Ft,We),N=new Gg(q,Le,de),ot=new Eg(qt),st=new n_(_,U,xe,Le,Ft,ot),xt=new b_(_,qt),Mt=new r_,it=new u_(xe),$=new bg(_,U,Vt,J,m,l),At=new g_(_,J,Le),Rt=new w_(q,We,Le,Vt),ft=new Ag(q,xe,We),gt=new zg(q,xe,We),We.programs=st.programs,_.capabilities=Le,_.extensions=xe,_.properties=qt,_.renderLists=Mt,_.shadowMap=At,_.state=Vt,_.info=We}v!==$n&&(A=new Wg(v,e.width,e.height,a,s,r));let Dt=new Ch(_,q);this.xr=Dt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let b=xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(b){b===void 0||b===C||(C=b,this.setSize(bt,kt,!1))},this.getSize=function(b){return b.set(bt,kt)},this.setSize=function(b,H,at=!0){if(Dt.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=b,kt=H,e.width=Math.floor(b*C),e.height=Math.floor(H*C),at===!0&&(e.style.width=b+"px",e.style.height=H+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(bt*C,kt*C).floor()},this.setDrawingBufferSize=function(b,H,at){bt=b,kt=H,C=at,e.width=Math.floor(b*at),e.height=Math.floor(H*at),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(v===$n){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Y)},this.getViewport=function(b){return b.copy(lt)},this.setViewport=function(b,H,at,j){b.isVector4?lt.set(b.x,b.y,b.z,b.w):lt.set(b,H,at,j),Vt.viewport(Y.copy(lt).multiplyScalar(ye()).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,H,at,j){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,H,at,j),Vt.scissor(K.copy(dt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(b){Vt.setScissorTest(vt=b)},this.setOpaqueSort=function(b){L=b},this.setTransparentSort=function(b){ct=b},this.getClearColor=function(b){return b.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,at=!0){let j=0;if(b){let nt=!1;if(Q!==null){let It=Q.texture.format;nt=p.has(It)}if(nt){let It=Q.texture.type,Xt=x.has(It),_t=$.getClearColor(),Pt=$.getClearAlpha(),Ot=_t.r,oe=_t.g,Jt=_t.b;Xt?(y[0]=Ot,y[1]=oe,y[2]=Jt,y[3]=Pt,q.clearBufferuiv(q.COLOR,0,y)):(E[0]=Ot,E[1]=oe,E[2]=Jt,E[3]=Pt,q.clearBufferiv(q.COLOR,0,E))}else j|=q.COLOR_BUFFER_BIT}H&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),A!==null&&A.dispose(),$.dispose(),Mt.dispose(),it.dispose(),de.dispose(),qt.dispose(),U.dispose(),J.dispose(),rt.dispose(),Ft.dispose(),Rt.dispose(),st.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",en),Dt.removeEventListener("sessionend",sn),je.stop()};function we(b){b.preventDefault(),oh("WebGLRenderer: Context Lost."),R=!0}function re(){oh("WebGLRenderer: Context Restored."),R=!1;let b=We.autoReset,H=At.enabled,at=At.autoUpdate,j=At.needsUpdate,nt=At.type;ae(),We.autoReset=b,At.enabled=H,At.autoUpdate=at,At.needsUpdate=j,At.type=nt}function Yt(b){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ae(b){let H=b.target;H.removeEventListener("dispose",Ae),Ke(H)}function Ke(b){St(b),qt.remove(b)}function St(b){let H=qt.get(b).programs;H!==void 0&&(H.forEach(function(at){st.releaseProgram(at)}),(b.isShaderMaterial||b.isNodeMaterial)&&st.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,at,j,nt,It){H===null&&(H=ce);let Xt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,_t=ne(b,H,at,j,nt);Vt.setMaterial(j,Xt);let Pt=at.index,Ot=1;if(j.wireframe===!0){if(Pt=rt.getWireframeAttribute(at),Pt===void 0)return;Ot=2}let oe=at.drawRange,Jt=at.attributes.position,zt=oe.start*Ot,ue=(oe.start+oe.count)*Ot;It!==null&&(zt=Math.max(zt,It.start*Ot),ue=Math.min(ue,(It.start+It.count)*Ot)),Pt!==null?(zt=Math.max(zt,0),ue=Math.min(ue,Pt.count)):Jt!=null&&(zt=Math.max(zt,0),ue=Math.min(ue,Jt.count));let Be=ue-zt;if(Be<0||Be===1/0)return;Ft.setup(nt,j,_t,at,Pt);let De,be=ft;if(Pt!==null&&(De=T.get(Pt),be=gt,be.setIndex(De)),nt.isMesh)j.wireframe===!0?(Vt.setLineWidth(j.wireframeLinewidth*ye()),be.setMode(q.LINES)):be.setMode(q.TRIANGLES);else if(nt.isLine){let hn=j.linewidth;hn===void 0&&(hn=1),Vt.setLineWidth(hn*ye()),nt.isLineSegments?be.setMode(q.LINES):nt.isLineLoop?be.setMode(q.LINE_LOOP):be.setMode(q.LINE_STRIP)}else nt.isPoints?be.setMode(q.POINTS):nt.isSprite&&be.setMode(q.TRIANGLES);if(nt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))be.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let hn=nt._multiDrawStarts,se=nt._multiDrawCounts,In=nt._multiDrawCount,Xe=Pt?T.get(Pt).bytesPerElement:1,Yi=qt.get(j).currentProgram.getUniforms();for(let Pn=0;Pn<In;Pn++)Yi.setValue(q,"_gl_DrawID",Pn),be.render(hn[Pn]/Xe,se[Pn])}else if(nt.isInstancedMesh)be.renderInstances(zt,Be,nt.count);else if(at.isInstancedBufferGeometry){let hn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,se=Math.min(at.instanceCount,hn);be.renderInstances(zt,Be,se)}else be.render(zt,Be)};function Zt(b,H,at,j){O!==null&&b.isNodeMaterial&&O.setObject(j,b),pt===!0&&ot.setState(b,at,!1),b.transparent===!0&&b.side===Oe&&b.forceSinglePass===!1?(b.side=yn,b.needsUpdate=!0,Ct(b,H,j),b.side=xs,b.needsUpdate=!0,Ct(b,H,j),b.side=Oe):Ct(b,H,j)}this.compile=function(b,H,at=null){at===null&&(at=b),O!==null&&O.renderStart(b,H,at),S=it.get(at),S.init(H),M.push(S),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),b!==at&&b.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,pt=ot.init(this.clippingPlanes,Et),pt===!0&&ot.setGlobalState(this.clippingPlanes,H),O!==null&&At.render(S.state.shadowsArray,at,H);let j=new Set;return b.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let It=nt.material;if(It)if(Array.isArray(It))for(let Xt=0;Xt<It.length;Xt++){let _t=It[Xt];Zt(_t,at,H,nt),j.add(_t)}else Zt(It,at,H,nt),j.add(It)}),S=M.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(b,H,at=null){let j=this.compile(b,H,at);return new Promise(nt=>{function It(){if(j.forEach(function(Xt){let Pt=qt.get(Xt).currentProgram;(Pt===void 0||Pt.isReady())&&j.delete(Xt)}),j.size===0){nt(b);return}setTimeout(It,10)}xe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let fe=null;function Te(b){fe&&fe(b)}function en(){je.stop()}function sn(){je.start()}let je=new zf;je.setAnimationLoop(Te),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(b){fe=b,Dt.setAnimationLoop(b),b===null?je.stop():je.start()},Dt.addEventListener("sessionstart",en),Dt.addEventListener("sessionend",sn),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(b,H);let at=Dt.enabled===!0&&Dt.isPresenting===!0,j=A!==null&&(Q===null||at)&&A.begin(_,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(H),H=Dt.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,H,Q),S=it.get(b,M.length),S.init(H),S.state.textureUnits=de.getTextureUnits(),M.push(S),wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ht.setFromArrayCamera(H):X.setFromProjectionMatrix(wt,hi,H.reversedDepth),Et=this.localClippingEnabled,pt=ot.init(this.clippingPlanes,Et),P=Mt.get(b,g.length),P.init(),g.push(P),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Xt=_.xr.getDepthSensingMesh();Xt!==null&&rn(Xt,H,-1/0,_.sortObjects)}rn(b,H,0,_.sortObjects),P.finish(),O!==null&&O.updateLights(S.state.lightsArray),_.sortObjects===!0&&P.sort(L,ct),ge=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,ge&&$.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ot.beginShadows();let nt=S.state.shadowsArray;if(At.render(nt,b,H),pt===!0&&ot.endShadows(),(j&&A.hasRenderPass())===!1){let Xt=P.opaque,_t=P.transmissive;if(S.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(_t.length>0)for(let Ot=0,oe=Pt.length;Ot<oe;Ot++){let Jt=Pt[Ot];Qn(Xt,_t,b,Jt)}ge&&$.render(b);for(let Ot=0,oe=Pt.length;Ot<oe;Ot++){let Jt=Pt[Ot];Fn(P,b,Jt,Jt.viewport)}}else _t.length>0&&Qn(Xt,_t,b,H),ge&&$.render(b),Fn(P,b,H)}Q!==null&&z===0&&(de.updateMultisampleRenderTarget(Q),de.updateRenderTargetMipmap(Q)),j&&A.end(_),b.isScene===!0&&b.onAfterRender(_,b,H),Ft.resetDefaultState(),W=-1,B=null,M.pop(),M.length>0?(S=M[M.length-1],de.setTextureUnits(S.state.textureUnits),pt===!0&&ot.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,O!==null&&O.renderEnd()};function rn(b,H,at,j){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)at=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Xt=H.isArrayCamera?ht:X;if(!b.frustumCulled||b.intersectsFrustum(Xt)){j&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(wt);let _t=J.update(b),Pt=b.material;Pt.visible&&P.push(b,_t,Pt,at,Bt.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){let Xt=H.isArrayCamera?ht:X;if(!b.frustumCulled||b.intersectsFrustum(Xt)){let _t=J.update(b),Pt=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Bt.copy(_t.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(wt)),Array.isArray(Pt)){let Ot=_t.groups;for(let oe=0,Jt=Ot.length;oe<Jt;oe++){let zt=Ot[oe],ue=Pt[zt.materialIndex];ue&&ue.visible&&P.push(b,_t,ue,at,Bt.z,zt,H)}}else Pt.visible&&P.push(b,_t,Pt,at,Bt.z,null,H)}}}let It=b.children;for(let Xt=0,_t=It.length;Xt<_t;Xt++)rn(It[Xt],H,at,j)}function Fn(b,H,at,j){let{opaque:nt,transmissive:It,transparent:Xt}=b;S.setupLightsView(at),pt===!0&&ot.setGlobalState(_.clippingPlanes,at),j&&Vt.viewport(Y.copy(j)),nt.length>0&&Dn(nt,H,at),It.length>0&&Dn(It,H,at),Xt.length>0&&Dn(Xt,H,at),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Qn(b,H,at,j){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let zt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new ni(1,1,{generateMipmaps:!0,type:zt?Ei:$n,minFilter:Ds,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let It=S.state.transmissionRenderTarget[j.id],Xt=j.viewport||Y;It.setSize(Xt.z*_.transmissionResolutionScale,Xt.w*_.transmissionResolutionScale);let _t=_.getRenderTarget(),Pt=_.getActiveCubeFace(),Ot=_.getActiveMipmapLevel();_.setRenderTarget(It),_.getClearColor(k),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),ge&&$.render(at);let oe=_.toneMapping;_.toneMapping=Vi;let Jt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),pt===!0&&ot.setGlobalState(_.clippingPlanes,j),Dn(b,at,j),de.updateMultisampleRenderTarget(It),de.updateRenderTargetMipmap(It),xe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ue=0,Be=H.length;ue<Be;ue++){let De=H[ue],{object:be,geometry:hn,material:se,group:In}=De;if(se.side===Oe&&be.layers.test(j.layers)){let Xe=se.side;se.side=yn,se.needsUpdate=!0,Vn(be,at,j,hn,se,In),se.side=Xe,se.needsUpdate=!0,zt=!0}}zt===!0&&(de.updateMultisampleRenderTarget(It),de.updateRenderTargetMipmap(It))}_.setRenderTarget(_t,Pt,Ot),_.setClearColor(k,Z),Jt!==void 0&&(j.viewport=Jt),_.toneMapping=oe}function Dn(b,H,at){let j=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,It=b.length;nt<It;nt++){let Xt=b[nt],{object:_t,geometry:Pt,group:Ot}=Xt,oe=Xt.material;oe.allowOverride===!0&&j!==null&&(oe=j),_t.layers.test(at.layers)&&Vn(_t,H,at,Pt,oe,Ot)}}function Vn(b,H,at,j,nt,It){O!==null&&nt.isNodeMaterial&&O.setObject(b,nt),b.onBeforeRender(_,H,at,j,nt,It),b.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),nt.onBeforeRender(_,H,at,j,b,It),nt.transparent===!0&&nt.side===Oe&&nt.forceSinglePass===!1?(nt.side=yn,nt.needsUpdate=!0,_.renderBufferDirect(at,H,j,nt,b,It),nt.side=xs,nt.needsUpdate=!0,_.renderBufferDirect(at,H,j,nt,b,It),nt.side=Oe):_.renderBufferDirect(at,H,j,nt,b,It),b.onAfterRender(_,H,at,j,nt,It)}function ut(b){let H=0;for(let at of b)at.texture!==null&&H++;return H}function Ct(b,H,at){H.isScene!==!0&&(H=ce);let j=qt.get(b),nt=S.state.lights,It=S.state.shadowsArray,Xt=nt.state.version,_t=st.getParameters(b,nt.state,It,H,at,S.state.lightProbeGridArray),Pt=st.getProgramCacheKey(_t),Ot=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=U.get(b.envMap||j.environment,oe),j.envMapRotation=j.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",Ae),Ot=new Map,j.programs=Ot,j.programVariants=new Map);let Jt=Ot.get(Pt);if(Jt!==void 0){if(j.currentProgram===Jt&&j.lightsStateVersion===Xt)return Wt(b,_t),Jt}else _t.uniforms=st.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,at,_t),b.onBeforeCompile(_t,_),Jt=st.acquireProgram(_t,Pt),Ot.set(Pt,Jt),j.uniforms=_t.uniforms;let zt=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=ot.uniform),Wt(b,_t),j.needsLights=te(b),j.lightsStateVersion=Xt,j.needsLights&&(zt.ambientLightColor.value=nt.state.ambient,zt.sunLights.value=nt.state.sun,zt.sunLightShadows.value=nt.state.sunShadow,zt.directionalLights.value=nt.state.directional,zt.directionalLightShadows.value=nt.state.directionalShadow,zt.spotLights.value=nt.state.spot,zt.spotLightShadows.value=nt.state.spotShadow,zt.rectAreaLights.value=nt.state.rectArea,zt.ltc_1.value=nt.state.rectAreaLTC1,zt.ltc_2.value=nt.state.rectAreaLTC2,zt.pointLights.value=nt.state.point,zt.pointLightShadows.value=nt.state.pointShadow,zt.hemisphereLights.value=nt.state.hemi,zt.sunShadowMatrix.value=nt.state.sunShadowMatrix,zt.sunShadowCascade.value=nt.state.sunShadowCascade,zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,zt.spotLightMatrix.value=nt.state.spotLightMatrix,zt.spotLightMap.value=nt.state.spotLightMap,zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),j.numLightProbeGrids=ut(S.state.lightProbeGridArray),j.currentProgram=Jt,j.uniformsList=null,Jt}function Ut(b,H,at,j,nt){let It=qt.get(b),Xt=It.currentProgram.id+","+j+","+nt,_t=It.programVariants.get(Xt);return _t===void 0?(_t=Ct(b,H,at),It.programVariants.set(Xt,_t)):(It.currentProgram=_t,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=nt),_t}function mt(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=vr.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Wt(b,H){let at=qt.get(b);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function ne(b,H,at,j,nt){H.isScene!==!0&&(H=ce),de.resetTextureUnits();let It=H.fog,Xt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,_t=Q===null?_.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ge.workingColorSpace,Pt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ot=U.get(j.envMap||Xt,Pt),oe=j.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Jt=!!at.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),zt=!!at.morphAttributes.position,ue=!!at.morphAttributes.normal,Be=!!at.morphAttributes.color,De=Vi;j.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=_.toneMapping);let be=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,hn=be!==void 0?be.length:0,se=qt.get(j),In=S.state.lights;if(pt===!0&&(Et===!0||b!==B)){let un=b===B&&j.id===W;ot.setState(j,b,un)}let Xe=!1,Yi=!1;j.version===se.__version?se.needsLights&&se.lightsStateVersion!==In.state.version||nt.isBatchedMesh&&se.batching===!1||!nt.isBatchedMesh&&se.batching===!0||nt.isBatchedMesh&&se.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&se.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&se.instancing===!1||!nt.isInstancedMesh&&se.instancing===!0||nt.isSkinnedMesh&&se.skinning===!1||!nt.isSkinnedMesh&&se.skinning===!0||nt.isInstancedMesh&&se.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&se.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&se.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&se.instancingMorph===!1&&nt.morphTexture!==null||se.envMap!==Ot||j.fog===!0&&se.fog!==It||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ot.numPlanes||se.numIntersection!==ot.numIntersection)||se.vertexAlphas!==oe||se.vertexTangents!==Jt||se.morphTargets!==zt||se.morphNormals!==ue||se.morphColors!==Be||se.morphTargetsCount!==hn||se.numLightProbeGrids!==ut(S.state.lightProbeGridArray)?Xe=!0:(se.outputColorSpace!==_t||se.toneMapping!==De)&&(Yi=!0):(Xe=!0,se.__version=j.version);let Pn=se.currentProgram;(Xe===!0||Yi===!0)&&(Pn=Yi===!0?Ut(j,H,nt,_t,De):Ct(j,H,nt),O&&j.isNodeMaterial&&O.onUpdateProgram(j,Pn,se));let ls=!1,di=!1,Ss=!1,Ye=Pn.getUniforms(),Ln=se.uniforms;if(Vt.useProgram(Pn.program)&&(ls=!0,di=!0,Ss=!0),j.id!==W&&(W=j.id,di=!0),ls||B!==b){Vt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ye.setValue(q,"projectionMatrix",b.projectionMatrix),Ye.setValue(q,"viewMatrix",b.matrixWorldInverse);let Tn=Ye.map.cameraPosition;Tn!==void 0&&Tn.setValue(q,ee.setFromMatrixPosition(b.matrixWorld)),Le.logarithmicDepthBuffer&&Ye.setValue(q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ye.setValue(q,"isOrthographic",b.isOrthographicCamera===!0),B!==b&&(B=b,di=!0,Ss=!0)}if(se.needsLights&&(In.state.sunShadowMap.length>0&&Ye.setValue(q,"sunShadowMap",In.state.sunShadowMap,de),In.state.directionalShadowMap.length>0&&Ye.setValue(q,"directionalShadowMap",In.state.directionalShadowMap,de),In.state.spotShadowMap.length>0&&Ye.setValue(q,"spotShadowMap",In.state.spotShadowMap,de),In.state.pointShadowMap.length>0&&Ye.setValue(q,"pointShadowMap",In.state.pointShadowMap,de)),nt.isSkinnedMesh){Ye.setOptional(q,nt,"bindMatrix"),Ye.setOptional(q,nt,"bindMatrixInverse");let un=nt.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ye.setValue(q,"boneTexture",un.boneTexture,de))}nt.isBatchedMesh&&(Ye.setOptional(q,nt,"batchingTexture"),Ye.setValue(q,"batchingTexture",nt._matricesTexture,de),Ye.setOptional(q,nt,"batchingIdTexture"),Ye.setValue(q,"batchingIdTexture",nt._indirectTexture,de),Ye.setOptional(q,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ye.setValue(q,"batchingColorTexture",nt._colorsTexture,de));let pi=at.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&N.update(nt,at,Pn),(di||se.receiveShadow!==nt.receiveShadow)&&(se.receiveShadow=nt.receiveShadow,Ye.setValue(q,"receiveShadow",nt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(Ln.envMapIntensity.value=H.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=T_()),di){if(Ye.setValue(q,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&pe(Ln,Ss),It&&j.fog===!0&&xt.refreshFogUniforms(Ln,It),xt.refreshMaterialUniforms(Ln,j,C,kt,S.state.transmissionRenderTarget[b.id]),se.needsLights&&se.numLightProbeGrids>0){let un=w,Tn=0;for(let Ni of S.state.lightProbeGridArray)Ni.texture!==null&&(un.textures[Tn]=Ni.texture,un.min[Tn]=Ni.boundingBox.min,un.max[Tn]=Ni.boundingBox.max,un.resolution[Tn]=Ni.resolution,un.intensity[Tn]=Ni.intensity,Tn++);for(let Ni in un)un[Ni].length=Tn;Ln.probesSH.value=un.textures,Ln.probesMin.value=un.min,Ln.probesMax.value=un.max,Ln.probesResolution.value=un.resolution,Ln.probesIntensity.value=un.intensity}vr.upload(q,mt(se),Ln,de)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vr.upload(q,mt(se),Ln,de),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ye.setValue(q,"center",nt.center),Ye.setValue(q,"modelViewMatrix",nt.modelViewMatrix),Ye.setValue(q,"normalMatrix",nt.normalMatrix),Ye.setValue(q,"modelMatrix",nt.matrixWorld),j.uniformsGroups!==void 0){let un=j.uniformsGroups;for(let Tn=0,Ni=un.length;Tn<Ni;Tn++){let Hh=un[Tn];Rt.update(Hh,Pn),Rt.bind(Hh,Pn)}}return Pn}function pe(b,H){b.ambientLightColor.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function te(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,H,at){let j=qt.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qt.get(b.texture).__webglTexture=H,qt.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:at,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let at=qt.get(b);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,at=0){Q=b,et=H,z=at;let j=null,nt=!1,It=!1;if(b){let _t=qt.get(b);if(_t.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer(q.FRAMEBUFFER,_t.__webglFramebuffer),Y.copy(b.viewport),K.copy(b.scissor),tt=b.scissorTest,Vt.viewport(Y),Vt.scissor(K),Vt.setScissorTest(tt),W=-1;return}else if(_t.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(_t.__hasExternalTextures)de.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let oe=b.depthTexture;if(_t.__boundDepthTexture!==oe){if(oe!==null&&qt.has(oe)&&(b.width!==oe.image.width||b.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}let Pt=b.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(It=!0);let Ot=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[H])?j=Ot[H][at]:j=Ot[H],nt=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?j=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?j=Ot[at]:j=Ot,Y.copy(b.viewport),K.copy(b.scissor),tt=b.scissorTest}else Y.copy(lt).multiplyScalar(C).round(),K.copy(dt).multiplyScalar(C).round(),tt=vt;if(at!==0&&(j=I),Vt.bindFramebuffer(q.FRAMEBUFFER,j)&&Vt.drawBuffers(b,j),Vt.viewport(Y),Vt.scissor(K),Vt.setScissorTest(tt),nt){let _t=qt.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,_t.__webglTexture,at)}else if(It){let _t=H;for(let Pt=0;Pt<b.textures.length;Pt++){let Ot=qt.get(b.textures[Pt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Pt,Ot.__webglTexture,at,_t)}}else if(b!==null&&at!==0){let _t=qt.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_t.__webglTexture,at)}W=-1};function le(b){let H=qt.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=Le.textureFormatReadable(b.format),H.__typeReadable=Le.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,at,j,nt,It,Xt,_t=0){if(!(b&&b.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xt!==void 0&&(Pt=Pt[Xt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Ot=Vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Pt);try{let oe=b.textures[_t],Jt=oe.format,zt=oe.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_t);let ue=le(oe);if(ue.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-j&&at>=0&&at<=b.height-nt&&q.readPixels(H,at,j,nt,Nt.convert(Jt),Nt.convert(zt),It)}finally{Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,H,at,j,nt,It,Xt,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Xt!==void 0&&(Pt=Pt[Xt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(H>=0&&H<=b.width-j&&at>=0&&at<=b.height-nt){let Ot=Vt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Pt);let oe=b.textures[_t],Jt=oe.format,zt=oe.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+_t);let ue=le(oe);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.bufferData(q.PIXEL_PACK_BUFFER,It.byteLength,q.STREAM_READ),q.readPixels(H,at,j,nt,Nt.convert(Jt),Nt.convert(zt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Vt.bindFramebuffer(q.READ_FRAMEBUFFER,Ot);let De=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await lf(q,De,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,It),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Be),q.deleteSync(De),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,at=0){let j=Math.pow(2,-at),nt=Math.floor(b.image.width*j),It=Math.floor(b.image.height*j),Xt=H!==null?H.x:0,_t=H!==null?H.y:0;de.setTexture2D(b,0),Vt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,at,0,0,Xt,_t,nt,It),Vt.unbindTexture()},this.copyTextureToTexture=function(b,H,at=null,j=null,nt=0,It=0){let Xt,_t,Pt,Ot,oe,Jt,zt,ue,Be,De=b.isCompressedTexture?b.mipmaps[It]:b.image;if(at!==null)Xt=at.max.x-at.min.x,_t=at.max.y-at.min.y,Pt=at.isBox3?at.max.z-at.min.z:1,Ot=at.min.x,oe=at.min.y,Jt=at.isBox3?at.min.z:0;else{let Ye=Math.pow(2,-nt);Xt=Math.floor(b.width*Ye),_t=Math.floor(b.height*Ye),b.isDataArrayTexture?Pt=De.depth:b.isData3DTexture?Pt=Math.floor(De.depth*Ye):Pt=1,Ot=0,oe=0,Jt=0}j!==null?(zt=j.x,ue=j.y,Be=j.z):(zt=0,ue=0,Be=0);let be=Nt.convert(H.format),hn=Nt.convert(H.type),se;H.isData3DTexture?(de.setTexture3D(H,0),se=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(de.setTexture2DArray(H,0),se=q.TEXTURE_2D_ARRAY):(de.setTexture2D(H,0),se=q.TEXTURE_2D),Vt.activeTexture(q.TEXTURE0),Vt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),Vt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Vt.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let In=Vt.getParameter(q.UNPACK_ROW_LENGTH),Xe=Vt.getParameter(q.UNPACK_IMAGE_HEIGHT),Yi=Vt.getParameter(q.UNPACK_SKIP_PIXELS),Pn=Vt.getParameter(q.UNPACK_SKIP_ROWS),ls=Vt.getParameter(q.UNPACK_SKIP_IMAGES);Vt.pixelStorei(q.UNPACK_ROW_LENGTH,De.width),Vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,De.height),Vt.pixelStorei(q.UNPACK_SKIP_PIXELS,Ot),Vt.pixelStorei(q.UNPACK_SKIP_ROWS,oe),Vt.pixelStorei(q.UNPACK_SKIP_IMAGES,Jt);let di=b.isDataArrayTexture||b.isData3DTexture,Ss=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let Ye=qt.get(b),Ln=qt.get(H),pi=qt.get(Ye.__renderTarget),un=qt.get(Ln.__renderTarget);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,pi.__webglFramebuffer),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Tn=0;Tn<Pt;Tn++)di&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,nt,Jt+Tn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,It,Be+Tn)),q.blitFramebuffer(Ot,oe,Ot+Xt,oe+_t,zt,ue,zt+Xt,ue+_t,q.DEPTH_BUFFER_BIT,q.NEAREST);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(nt!==0||b.isRenderTargetTexture||qt.has(b)){let Ye=qt.get(b),Ln=qt.get(H);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,F),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,G);for(let pi=0;pi<Pt;pi++)di?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.__webglTexture,nt,Jt+pi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ye.__webglTexture,nt),Ss?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ln.__webglTexture,It,Be+pi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ln.__webglTexture,It),nt!==0?q.blitFramebuffer(Ot,oe,Ot+Xt,oe+_t,zt,ue,zt+Xt,ue+_t,q.COLOR_BUFFER_BIT,q.NEAREST):Ss?q.copyTexSubImage3D(se,It,zt,ue,Be+pi,Ot,oe,Xt,_t):q.copyTexSubImage2D(se,It,zt,ue,Ot,oe,Xt,_t);Vt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ss?b.isDataTexture||b.isData3DTexture?q.texSubImage3D(se,It,zt,ue,Be,Xt,_t,Pt,be,hn,De.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(se,It,zt,ue,Be,De.width,De.height,Pt,be,De.data):q.texSubImage3D(se,It,zt,ue,Be,Xt,_t,Pt,be,hn,De):b.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,It,zt,ue,Xt,_t,be,hn,De.data):b.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,It,zt,ue,De.width,De.height,be,De.data):q.texSubImage2D(q.TEXTURE_2D,It,zt,ue,Xt,_t,be,hn,De);Vt.pixelStorei(q.UNPACK_ROW_LENGTH,In),Vt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Xe),Vt.pixelStorei(q.UNPACK_SKIP_PIXELS,Yi),Vt.pixelStorei(q.UNPACK_SKIP_ROWS,Pn),Vt.pixelStorei(q.UNPACK_SKIP_IMAGES,ls),It===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(se),Vt.unbindTexture()},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),Vt.unbindTexture()},this.resetState=function(){et=0,z=0,Q=null,Vt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var yo=new V;function fi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let c=.5*o/(o+a),h=1-yo.angleTo(i)/l;return Math.sign(yo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var os=class i extends me{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new V,p=.5/o;for(let x=0,y=0;x<f.length;x+=3,y+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[x+0]=h.x*Math.sign(l.x)+c.x*r,f[x+1]=h.y*Math.sign(l.y)+c.y*r,f[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/m)){case 0:v.set(1,0,0),d[y+0]=fi(v,c,"z","y",r,n),d[y+1]=1-fi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-fi(v,c,"z","y",r,n),d[y+1]=1-fi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-fi(v,c,"x","z",r,t),d[y+1]=fi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-fi(v,c,"x","z",r,t),d[y+1]=1-fi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-fi(v,c,"x","y",r,t),d[y+1]=1-fi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=fi(v,c,"x","y",r,t),d[y+1]=1-fi(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Kn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ie;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=$f(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=$f(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function $f(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Zn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ve(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var E_=new Float64Array(1),tM=new Int32Array(E_.buffer);var Sr=2.5,Ri=48,Kf=5,Je=Math.PI*2,D=(i=1,t=0)=>t+Math.random()*(i-t),Kt=(i,t,e)=>i+(t-i)*e,_e=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Qt=i=>i[Math.floor(Math.random()*i.length)],dn={value:new Ht(0,.0011)},pn=i=>(i.onBeforeCompile=t=>{t.uniforms.uB=dn,t.vertexShader=`uniform vec2 uB;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mvPosition.xy+=vec2(uB.x,-uB.y)*mvPosition.z*mvPosition.z;gl_Position=projectionMatrix*mvPosition;`)},i),Ue=i=>pn(new bn({flatShading:!0,...i}));function Tt(i,t,e=0){i.index&&(i=i.toNonIndexed());let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Gt(t),o=new Gt;for(let a=0;a<n;a+=3){o.copy(r).multiplyScalar(1+D(e,-e));for(let l=0;l<3;l++)s.set([o.r,o.g,o.b],(a+l)*3)}return i.setAttribute("color",new ve(s,3)),i.deleteAttribute("uv"),i}var Lt=(i,t,e,n,s=0,r=0,o=0,a=1)=>i.applyMatrix4(new qe().compose(new V(t,e,n),new Sn().setFromEuler(new Nn(s,r,o)),new V(a,a,a))),yt=(i,t,e,n,s,r,o,a=.05,l=0)=>Lt(Tt(new me(i,t,e),n,a),s,r,o,0,l),ri=(i,t)=>{let e=i.attributes.position,n=new Map;for(let s=0;s<e.count;s++){let r=[e.getX(s),e.getY(s),e.getZ(s)].map(a=>a.toFixed(3)).join();n.has(r)||n.set(r,1+D(t,-t));let o=n.get(r);e.setXYZ(s,e.getX(s)*o,e.getY(s)*o,e.getZ(s)*o)}return i},ln=(i,t,e,n,s="#8d8a86")=>Lt(Tt(ri(new an(1,1),.22),s,.1),i,t,e,D(3),D(3),0,n),Pe={},Bs=i=>{Pe=i||{}},ys=i=>Pe[i],Fs=["#e2344a","#f08a24","#f4c622","#35a853","#2f7fe0","#8a4fd0"],Qf={weiss:{w:["#f6f1e7","#e9e2d4","#fffaf0"],d:["#8d9ab3","#a9b4c8"]},rot:{w:["#cf4a45","#bd3d3b","#dc5c52"],d:["#7a2026","#8f2a2f"]},blau:{w:["#4f8fd6","#417fc6","#66a1e2"],d:["#1f4a86","#2a5a9c"]},gruen:{w:["#58ad72","#4a9c63","#6bbd83"],d:["#1f6040","#2a724d"]},violett:{w:["#9a6fd0","#8a5dc2","#ab84dc"],d:["#4f2f88","#5e3b9a"]},gold:{w:["#f3bd3a","#e5aa24","#ffd05a"],d:["#a86a08","#c07d12"]},regenbogen:{w:Fs,d:["#f4efe6","#ddd5c6"],r:1}},bo=(i,t)=>{let e=Qf[Pe.turm];return e?e.r?e.w[i%6]:Qt(e.w):t},Os=(i,t)=>{let e=Qf[Pe.turm];return e?e.d[i%2]:t},jf={rot:"#d3273e",gruen:"#1d9a50",gold:"#f7b51e"},So={herbst:{g:["#b9a544","#c2ae4e","#ab9a3f","#cbb458"],b:["#e8842a","#d9483b","#f0b03a","#c9602a"],t:["#5d7a3a","#6d8740","#7d9448"],w:["#d2a873","#c99c66","#d9b482"]},winter:{g:["#eef4fb","#e2ebf5","#f8fbff","#d8e4f0"],b:["#f4f8fd","#dfeaf5"],t:["#5f8f86","#a9c8c6","#f1f7fb"],w:["#cfc6bb","#c3b9ad","#dcd4ca"]},bluete:{g:["#7fc552","#8bd05c","#74ba4a","#9ada6a"],b:["#ffb3cd","#ff94ba","#ffd3e2","#fff0f5"],t:["#2f8a57","#3a9a62","#48aa6e"],w:["#e2c194","#dcb888","#e9cda3"]}},C_=["#6fb04a","#7abb52","#64a544","#86c25c"],wo=()=>{var i;return((i=So[Pe.jz])==null?void 0:i.g)||C_},R_=()=>{var i;return((i=So[Pe.jz])==null?void 0:i.w)||["#d8b483","#d2ac7a","#dfbd8e"]},xn=(i,t,e,n)=>[Lt(Tt(new ie(.13,.2,1,5),"#6b4426"),i,t+.5*n,e,0,0,0,n),...[0,1,2].map(s=>{var r;return Lt(Tt(new ze(1.25-s*.3,1.7,7),(((r=So[Pe.jz])==null?void 0:r.t)||["#1f6b45","#27794c","#338a55"])[s],.09),i,t+(1.55+s*.95)*n,e,0,D(3),0,n)})],An=(i,t,e,n,s)=>(s=So[Pe.jz]?Qt(So[Pe.jz].b):s,[Lt(Tt(new ie(.14,.22,1.6,5),"#7a4e2b"),i,t+.8*n,e,0,0,0,n),...[[0,2.3,0,1.1],[.7,1.9,.2,.75],[-.6,2,-.3,.8]].map(([r,o,a,l])=>Lt(Tt(ri(new an(l,1),.12),s,.08),i+r*n,t+o*n,e+a*n,0,D(3),0,n))]),Ii=(i,t,e,n)=>{let s=(r,o,a,l)=>Lt(Lt(r,o,a,l),i,t,e,0,n);return[s(Tt(ri(new an(.5,1),.1),"#f7f2e8",.03),0,.72,0),s(Tt(new me(.26,.3,.36),"#3a302c"),0,.82,.56),...[[-.2,.2],[.2,.2],[-.2,-.25],[.2,-.25]].map(([r,o])=>s(Tt(new me(.1,.4,.1),"#3a302c"),r,.2,o))]};function wn(i,t,e,n,s,r){let o=[],a=Qt(["#cbb294","#bfa588","#d3bc9f"]),l=(f,u,d,m)=>Lt(Lt(f,u,d,m),i,t,e,0,s,0,n),c=12,h=12;for(let f=0;f<h;f++){let u=f/h,d=1.95-u*.62;o.push(l(Tt(Lt(new ie(d-.045,d,c/h,4,1),0,0,0,0,Math.PI/4),bo(f,a),.07),0,(f+.5)*c/h,0))}for(let f=0;f<7;f++){let u=2-f*.27;o.push(l(Tt(new me(u,.36,u),Os(f,f%2?"#8f7a66":"#a08a74"),.05),0,c+.18+f*.36,0))}o.push(l(Tt(new ze(.16,.7,4),"#efe3cf"),0,c+2.85,0)),jf[Pe.fa]&&o.push(l(Tt(new ie(.06,.06,2.6,5),"#5b4633"),0,c+4,0),...[0,1,2].map(f=>l(Tt(new me(.75,1.15-f*.12,.07),jf[Pe.fa],.04),.4+f*.72,c+4.65,[.05,-.12,.08][f])));for(let[f,u]of[[0,1],[0,-1],[1,0],[-1,0]]){o.push(l(Tt(new me(f?.4:.8,.9,f?.8:.4),Os(1,"#a89077"),.05),f*1.08,c-1.5,u*1.08));for(let d of[3.4,6.2,8.8]){let m=(1.95-d/c*.62)*.707;r.push(l(new me(f?.08:.34,.62,f?.34:.08),f*m,d,u*m))}}return o.push(l(Tt(new me(.9,1.5,.1),"#4a3222"),0,.75,1.36)),o}var Ms=(i,t,e,n,s)=>{let r=(o,a,l,c)=>Lt(Lt(o,a,l,c),i,t,e,0,n);return s.push(r(new me(.5,.5,.06),-.9,1.2,1.53),r(new me(.5,.5,.06),.9,1.2,1.53)),[r(Tt(new me(3.8,2.2,3),"#c4ab8e",.06),0,1.1,0),r(Tt(new me(4.3,.3,3.5),"#8a6f55",.05),0,2.35,0),r(Tt(new me(.7,1.4,.08),"#4a3222"),0,.7,1.52)]},Ih=(i,t)=>{let e=Math.abs(i)-6.2,n=_e(e/26),s=t/Ri*Je;return e<0?0:n*n*(3-2*n)*(9+3*Math.sin(s+i*.13)+2*Math.sin(2*s-i*.09))+Math.min(1,e*.5)*(.35+.3*Math.sin(3*s+i))},Mo=[-74,-58,-46,-37,-30,-24,-19,-15,-12,-9.5,-7.6,-6.2,-4.7,-2.6,-.9,.9,2.6,4.7,6.2,7.6,9.5,12,15,19,24,30,37,46,58,74];function I_(){let i=[],t=[],e=new Gt,n=16,s=wo(),r=R_(),o=(l,c)=>[Mo[l],Ih(Mo[l],-c*Ri/n),-c*Ri/n];for(let l=0;l<n;l++)for(let c=0;c<Mo.length-1;c++){let h=[o(c,l),o(c+1,l),o(c,l+1),o(c+1,l+1)],f=(Mo[c]+Mo[c+1])/2;for(let u of[[0,1,2],[1,3,2]]){let d=(h[u[0]][1]+h[u[1]][1]+h[u[2]][1])/3;e.set(Math.abs(f)<4.7?Qt(r):d>9.5&&Pe.jz!=="winter"?"#9aa089":Qt(s)).multiplyScalar(D(1.05,.95));for(let m of u)i.push(...h[m]),t.push(e.r,e.g,e.b)}}let a=new Ie;return a.setAttribute("position",new ve(new Float32Array(i),3)),a.setAttribute("color",new ve(new Float32Array(t),3)),a.computeVertexNormals(),a}function P_(i){let t=[I_()],e=[],n=()=>Math.random()<.5?-1:1;for(let a=0;a<44;a++)t.push(Lt(Tt(new ie(D(.62,.3),D(.62,.35),.07,6),Qt(["#c9a273","#e2c497","#bd9566"]),.05),D(4.1,-4.1),.02,-D(Ri),0,D(3)));for(let a=1;a<Ri;a+=1.9)for(let l of[-1,1])t.push(ln(l*D(5.1,4.8),.12,-a-D(.6),D(.42,.24),"#a8a39b"));let s=[],r=(a,l,c)=>{for(let h=0;h<20;h++){let f=n()*D(l,a),u=-D(Ri-3,3);if(s.every(d=>Math.hypot(d[0]-f,d[1]-u)>d[2]+c))return s.push([f,u,c]),[f,Ih(f,u)-.15,u]}},o=(a,l,c,h,f)=>{for(let u=0;u<a;u++){let d=r(l,c,h);d&&t.push(...f(...d))}};i===0&&o(3,10,19,3.4,(a,l,c)=>wn(a,l,c,D(1.25,.85),D(.5,-.5),e)),i===1&&(o(1,10,14,3.4,(a,l,c)=>wn(a,l,c,1.1,D(.5,-.5),e)),o(3,10,18,3.4,(a,l,c)=>Ms(a,l,c,a<0?.9:-.9,e)),o(5,7.5,14,1,(a,l,c)=>Ii(a,l,c,D(6)))),i===2&&o(26,7.6,30,1.3,(a,l,c)=>xn(a,l,c,D(1.9,1))),i===3&&(o(8,7.6,26,1.8,(a,l,c)=>An(a,l,c,D(1.6,1),Qt(["#f0a53a","#e8763a","#8fc14e","#d9483b"]))),o(6,7.5,16,1,(a,l,c)=>Ii(a,l,c,D(6)))),i===4&&(o(1,13,18,3.4,(a,l,c)=>wn(a,l,c,1.3,D(.5,-.5),e)),o(9,8,26,2,(a,l,c)=>[ln(a,l+.6,c,D(2.3,.9)),ln(a+1.4,l+.2,c+.8,D(.9,.4))]),o(8,8,28,1.3,(a,l,c)=>xn(a,l,c,D(1.7,1)))),o(i===2?6:12,16,44,1.5,(a,l,c)=>Math.random()<.7?xn(a,l,c,D(2.2,1.2)):An(a,l,c,D(1.8,1.2),"#5da84a")),o(10,6.8,16,.5,(a,l,c)=>[ln(a,l+.15,c,D(.6,.25))]);for(let a=0;a<46;a++){let l=n()*D(15,5.6),c=-D(Ri),h=Ih(l,c);t.push(Math.random()<.55?Lt(Tt(new ze(.09,D(.6,.35),4),"#4f9138",.12),l,h+.2,c,D(.3,-.3),0,D(.3,-.3)):Lt(Tt(new an(D(.14,.09),0),Qt(["#ffffff","#ffd84d","#ff7fa8","#b58cff"])),l,h+.28,c))}e.length||e.push(Lt(new me(.01,.01,.01),0,-9,0));for(let a of e)a.deleteAttribute("uv");return[Kn(t.map(a=>a.index?a.toNonIndexed():a)),Kn(e)]}function Ao(i,t,e,n){let o=[],a=[],l=new Gt,c=[];for(let d=0;d<=64;d++){let m=d/64*i*7+i;c.push(.36+.28*Math.abs(Math.sin(m*1.7))+.24*Math.abs(Math.sin(m*3.1+1))+D(.14))}let h=[...Array(520)].map(()=>D(1,-1)),f=(d,m)=>{let v=m/7,p=h[d*8+m]*(m&&m<7?1:.2);return[(d/64-.5)*t+p*2.2,c[d]*e*(1-(1-v)**1.25)-18+p*1.5,(1-v)*44+p*5]};for(let d=0;d<64;d++)for(let m=0;m<7;m++){let v=[f(d,m),f(d+1,m),f(d,m+1),f(d+1,m+1)];for(let p of[[0,1,2],[1,3,2]]){let x=(v[p[0]][1]+v[p[1]][1]+v[p[2]][1])/3;l.set(x>e*.4+D(5,-5)?"#ffffff":n).multiplyScalar(D(1.05,.93));for(let y of p)o.push(...v[y]),a.push(l.r,l.g,l.b)}}let u=new Ie;return u.setAttribute("position",new ve(new Float32Array(o),3)),u.setAttribute("color",new ve(new Float32Array(a),3)),u.computeVertexNormals(),u}var jn=[{top:"#3f7fd6",hor:"#ffd3b0",sun:"#ffe2b8",si:2.5,sky:"#cfe2ff",gr:"#9a7d62",hi:1.7,pos:[.42,.16],star:0,win:.15,disc:"#fff0c8"},{top:"#1d78e0",hor:"#bfe6ff",sun:"#fff6e0",si:3,sky:"#d8ecff",gr:"#8fae72",hi:1.9,pos:[-.35,.42],star:0,win:.05,disc:"#fffbe6"},{top:"#5b3a97",hor:"#ff9a5a",sun:"#ffb27a",si:2.5,sky:"#e3b5d8",gr:"#a0604e",hi:1.6,pos:[.1,.1],star:.15,win:.8,disc:"#ffd27a"},{top:"#070d2e",hor:"#2f4a8f",sun:"#a9c2ff",si:1.5,sky:"#7f9be6",gr:"#33406e",hi:1.35,pos:[-.28,.36],star:1,win:1,disc:"#eef3ff"}],L_={blau:["#1d74dc","#ffe08a"],gruen:["#1f8a4c","#ffe9a8"],orange:["#ea7a1c","#fff1d6"],violett:["#7a3fc0","#ffd36b"],tuerkis:["#14a3a0","#fff1d6"],weiss:["#f7f3ea","#d3273e"],schwarz:["#23222b","#f2b21c"],gold:["#f0b429","#8f1626"]},D_={blau:["#1f6fd0"],gruen:["#1c8f4c"],gold:["#f4b526"],violett:["#7d3fc4"],schwarz:["#1c1b23"],adler:["#ffffff"]},Rh={schwarz:"#25222a",braun:"#6b4426",rot:"#c8202f"},N_={rot:"#cf2438",weiss:"#f4efe6",gold:"#f2b21c"},U_=(i,t)=>{let e=document.createElement("canvas");e.width=256,e.height=Math.round(256*t/i);let n=e.getContext("2d"),s=e.height,r="#f7b51e",o="#b9780c";n.fillStyle="#16264f",n.fillRect(0,0,256,s),n.strokeStyle=r,n.lineWidth=9,n.strokeRect(12,12,232,s-24),n.translate(128,s*.47),n.scale(1.02,1.02);let a=(c,h)=>{n.fillStyle=h,n.fill(new Path2D(c))};for(let c of[-1,1])n.save(),n.scale(c,1),a("M10-34C34-66 62-84 98-88C92-76 96-72 104-66C94-60 96-52 103-44C92-40 92-32 97-22C84-22 82-14 84-4C70-8 66 0 64 10C54 2 46 8 42 18C34 10 22 14 10 20Z",r),n.strokeStyle=o,n.lineWidth=4,n.lineCap="round",n.stroke(new Path2D("M24-34C46-54 66-64 86-68M26-22C48-38 66-46 84-48M26-10C46-22 58-28 74-30M24 2C38-8 48-12 58-14")),a("M7 52L20 74L11 73L9 82L2 74V50Z","#ffe08a"),n.restore();a("M0-54C18-54 21-34 20-12C19 16 12 38 0 52C-12 38-19 16-20-12C-21-34-18-54 0-54Z",o),a("M-13 40L-25 88L-11 80L0 94L11 80L25 88L13 40Z",r),a("M-13-52C-16-76 0-86 12-78C18-74 19-68 18-63C10-60 12-52 13-46C6-38-8-40-13-52Z","#fff6df"),a("M15-76C28-78 34-68 28-56C26-63 21-64 16-63Z","#ffcf3a");let l=new Mi(e);return l.colorSpace=vn,l.anisotropy=4,l},F_=()=>{let i=new qn;return i.moveTo(0,-.09),i.bezierCurveTo(-.15,.01,-.1,.11,0,.05),i.bezierCurveTo(.1,.11,.15,.01,0,-.09),i};function To(i){let t=L_[Pe.kl],e=D_[Pe.uh],n=new he,s=[],r=(A,_=0)=>Ue({color:A,flatShading:!1,emissive:A,emissiveIntensity:_}),o={skin:r("#f7c79d",.22),a:r((t==null?void 0:t[0])||(i?"#c4243f":"#34406a"),Pe.kl==="gold"?.3:.1),b:r((t==null?void 0:t[1])||(i?"#e8c15a":"#e8e2d6")),hat:r(Rh[Pe.kopf]||(i?"#fff6ec":"#f1ece2"),Rh[Pe.kopf]?.08:.18),boot:r(N_[Pe.st]||"#2a201c",Pe.st?.15:0),gold:r("#f7b51e",.35),rot:r("#d3273e",.2),glas:r("#14161f",.1),blatt:r("#2f8f4e",.15),rosa:r("#ff7fae",.3),weiss:r("#ffffff",.15),leder:r("#9a5b2c",.1),stahl:r("#c9d2de",.15),feuer:pn(new tn({color:"#ffb02e"})),schein:r("#ff8a1f",.45),braun:r("#7a4e2b",.1),creme:r("#efe2c8",.12),dark:r("#2a201c"),hair:r("#4a2a18"),cape:Ue({color:e||i?"#ffffff":"#c8202f",vertexColors:!!e,map:Pe.uh==="adler"?U_(i?.5:.85,i?.75:1.15):null,side:Oe})},a=(A,_,R,O=0,I=0,F=0)=>{let G=new $t(_,o[R]);return G.position.set(O,I,F),G.castShadow=!0,A.add(G),G},l=(A,_,R,O)=>{let I=new he;return I.position.set(_,R,O),A.add(I),I},c=l(n,0,.93,0),h=l(c,0,0,0);a(h,new ie(.3,.27,.62,10),"a",0,.36,0),a(h,new Ce(.3,10,6),"a",0,.66,0).scale.set(1,.5,.8),a(h,new ie(.285,.285,.09,10),"b",0,.08,0);let f=a(c,new ie(.27,i?.62:.46,i?.82:.44,10,1,!1),"a",0,i?-.36:-.17,0);if(i&&a(f,new ie(.6,.63,.09,10),"b",0,-.39,0),i&&Pe.st&&(f.scale.y=.76,f.position.y=-.26),!i)for(let A of[-1,1])for(let _=0;_<4;_++)a(h,new ie(.018,.018,.14,5),"b",A*(.08+_*.045),.5,-.27);let u=l(h,0,.98,0);u.scale.setScalar(1.18),a(u,new Ce(.27,14,10),"skin");for(let A of[-1,1])a(u,new Ce(.05,6,5),"skin",A*.27,-.02,0);let d=!Pe.kopf||Rh[Pe.kopf];if(i){let A=a(u,new Ce(.31,14,10,0,Je,0,1.75),"hat",0,.04,.03);A.rotation.x=.45;for(let _ of[-1,1])for(let R=0;R<5;R++)a(u,new an(.085-R*.006,1),"hair",_*.17,-.2-R*.12,.2);a(u,new Yn(.27,.03,5,16),"b",0,Pe.br?.19:.12,-.01).rotation.x=1.25}else a(u,new Ce(.285,12,8),"hair",0,.02,.04).scale.set(1,.95,.92),d&&a(u,ri(new ie(.37,.31,.36,12,2),.05),"hat",0,.27,.01);let m=i?.02:0;if(Pe.kopf==="krone"){a(u,new ie(.285,.255,.13,16,1,!0),"gold",0,.27+m,.02).material.side=Oe;for(let A=0;A<8;A++){let _=A/8*Je,R=Math.sin(_)*.275,O=.02-Math.cos(_)*.275;a(u,new ze(.06,.15,4),"gold",R,.39+m,O),a(u,new Ce(.025,6,5),A%2?"weiss":"rot",R,.47+m,O)}a(u,new Ce(.035,8,6),"rot",0,.27+m,-.255)}if(Pe.kopf==="kappe"){a(u,new Ce(.325,14,8,0,Je,0,1.45),"rot",0,.07+m,.02);let A=a(u,new ie(.2,.2,.03,14),"rot",0,.13+m,-.33);A.scale.z=1.1,A.rotation.x=-.12,a(u,new Ce(.035,6,5),"weiss",0,.39+m,.02)}if(Pe.kopf==="blumen")for(let A=0;A<11;A++){let _=A/11*Je,R=Math.sin(_)*.3,O=.02-Math.cos(_)*.3,I=.2+m-Math.cos(_)*-.03;a(u,new an(.075,0),["rosa","weiss","gold","rot"][A%4],R,I+.02,O),a(u,new Ce(.026,6,5),A%4===2?"weiss":"gold",R*1.2,I+.03,O*1.2),a(u,new an(.05,0),"blatt",Math.sin(_+.28)*.3,I-.02,.02-Math.cos(_+.28)*.3)}if(Pe.kopf==="kopfhoerer"){let A=i?.345:.32;a(u,new Yn(A,.03,6,18,Math.PI),"glas",0,.03,.02);for(let _ of[-1,1])a(u,new ie(.115,.115,.09,14),"rot",_*(A+.01),.01,.02).rotation.z=Math.PI/2,a(u,new ie(.07,.07,.1,12),"weiss",_*(A+.02),.01,.02).rotation.z=Math.PI/2}if(Pe.br==="ski"){let A=a(u,new ie(.335,.335,.16,16,1,!0,Math.PI-1,2),"schein",0,.025,0);A.material.side=Oe;for(let _ of[-.055,.105])a(u,new ie(.342,.342,.025,16,1,!0,Math.PI-1,2),"weiss",0,_,0).material.side=Oe}else if(Pe.br){for(let _ of[-1,1]){if(Pe.br==="sonne"){let O=a(u,new ie(.088,.08,.025,16),"glas",_*.105,.015,-.295);O.rotation.x=Math.PI/2,a(u,new Ce(.014,6,5),"weiss",_*.105-.03,.045,-.295-.013)}Pe.br==="rund"&&a(u,new Yn(.082,.013,6,20),"gold",_*.105,.02,-.295),Pe.br==="herz"&&a(u,new Jn(F_(),{depth:.02,bevelEnabled:!1}),"rot",_*.108,.01,-.295-.01).scale.setScalar(1.1);let R=a(u,new me(.012,.018,.3),Pe.br==="sonne"?"glas":Pe.br==="rund"?"gold":"rot",_*.225,.04,-.295+.15);R.rotation.y=_*.28}a(u,new me(.05,.016,.016),Pe.br==="sonne"?"glas":Pe.br==="rund"?"gold":"rot",0,.035,-.295)}let v=(A,_,R,O,I,F,G,et,z)=>{let Q=l(A,_,R,0);a(Q,new hr(O,I,3,8),G,0,-I/2,0);let W=l(Q,0,-I-.03,0);return a(W,new hr(O*.88,F,3,8),et,0,-F/2,0),z(W),[Q,W]},p=A=>a(A,new Ce(.085,8,6),"skin",0,-.33,0),x=A=>{let _=a(A,new me(.17,.13,.34),"boot",0,-.42,-.07);return Pe.st&&a(A,new ie(.115,.105,.2,10),"boot",0,-.29,0),_},y=[-1,1].map(A=>v(h,A*.36,.62,.085,.26,.24,"a","a",p)),E=[-1,1].map(A=>v(c,A*.14,-.06,.105,.36,.34,i?"b":"dark","dark",x)),w=new $e(i?.5:.85,i?.75:1.15,5,7),P=a(h,w,"cape",0,i?.95:.68,i?.25:.26),S=w.attributes.position.array.slice(),g=i?.75:1.15;if(e){let A=new Float32Array(S.length),_=new Gt;for(let R=0;R<S.length/3;R++)_.set(e[Math.min(e.length-1,Math.floor((.5-S[R*3+1]/g)*e.length*.999))]),A.set([_.r,_.g,_.b],R*3);w.setAttribute("color",new ve(A,3))}if(Pe.rue){P.visible=!1;let A=l(h,0,.42,.3);if(Pe.rue==="rucksack"){a(A,new me(.5,.56,.26),"leder",0,0,.08),a(A,new me(.54,.2,.3),"braun",0,.22,.08),a(A,new me(.32,.24,.1),"braun",0,-.1,.24),a(A,new me(.07,.09,.03),"gold",0,-.02,.3),a(A,new ie(.1,.1,.58,10),"rot",0,.4,.08).rotation.z=Math.PI/2;for(let _ of[-1,1])a(h,new me(.07,.5,.04),"braun",_*.17,.46,-.28)}if(Pe.rue==="rakete"){let _=[];for(let R of[-1,1]){a(A,new ie(.14,.14,.52,12),"stahl",R*.17,0,.08),a(A,new ze(.14,.22,12),"rot",R*.17,.37,.08),a(A,new ie(.08,.13,.1,12),"glas",R*.17,-.31,.08),a(A,new ie(.145,.145,.07,12),"rot",R*.17,.08,.08);let O=a(A,new ze(.1,.42,8),"feuer",R*.17,-.56,.08);O.rotation.x=Math.PI,O.castShadow=!1,_.push(O)}s.push(R=>_.forEach((O,I)=>{let F=.8+.35*Math.sin(R*31+I*2)*Math.sin(R*17);O.scale.set(1,F,1),O.position.y=-.36-.21*F}))}if(Pe.rue==="fluegel"){let _=[-1,1].map(R=>{let O=l(A,R*.08,.12,.02);for(let I=0;I<7;I++){let F=.95-Math.abs(I-1.5)*.1,G=l(O,R*I*.035,-I*.015,I*.012);G.rotation.z=R*(-.85+I*.3)*-1,a(G,new Ce(.5,8,6),I%2?"braun":"leder",R*F/2,0,0).scale.set(F,.2,.05),a(G,new Ce(.5,8,6),"creme",R*F*.86,0,.004).scale.set(F*.2,.12,.055)}return O});s.push((R,O,I)=>_.forEach((F,G)=>{let et=G?1:-1;F.rotation.y=-et*(.35+Math.sin(R*(3+O*14+I*3))*(.18+O*.4))}))}}let M=0;return{g:n,step(A,_,R,O){M+=A*(4.5+_*.55);let I=Math.sin(M),F=_e(_/6),G=O.air;E.forEach(([z,Q],W)=>{let B=W?I:-I,Y=W?Math.cos(M):-Math.cos(M);z.rotation.x=Kt(B*(i?.62:1.05)*F+.15*F,W?1.1:-.5,G),Q.rotation.x=Kt(-(.25+Math.max(0,Y)*(i?1.05:1.45))*F,W?-1.5:-1,G)}),y.forEach(([z,Q],W)=>{let B=W?-I:I;z.rotation.x=Kt(B*1.1*F,2.5,G*.8),z.rotation.z=(W?1:-1)*Kt(.18,.7,G),Q.rotation.x=Kt(1.35*F,.4,G)}),c.position.y=.9+Math.abs(Math.cos(M))*.1*F*(1-G),c.rotation.y=I*.12*F,h.rotation.x=-.16*F,h.rotation.y=-I*.22*F,u.rotation.x=.1*F,f.rotation.x=I*.07*F;let et=w.attributes.position;for(let z=0;z<et.count;z++){let Q=(g/2-S[z*3+1])/g;et.setXYZ(z,S[z*3]*(1+Q*.35),-Q*g*(1-.45*F*Q*.9),Q*Q*(.35+.75*F)+Math.sin(R*11-Q*5+S[z*3]*3)*.1*Q*(.3+F))}et.needsUpdate=!0,w.computeVertexNormals();for(let z of s)z(R,G,F)}}}var zs=(i,t,e=1)=>{let n=Pe.hi;if(n==="ballons"){let s=[["#e2344a","#fff4e6"],["#2f7fe0","#ffe27a"],["#35a853","#fff4e6"],Fs].map((r,o)=>{let a=Tt(Lt(new Ce(6,24,12),0,0,0),"#fff"),l=a.attributes.position,c=a.attributes.color,h=new Gt;for(let u=0;u<l.count;u+=3){let d=0,m=0,v=0;for(let p=0;p<3;p++)d+=l.getX(u+p),v+=l.getZ(u+p);h.set(r[Math.floor((Math.atan2(v,d)/Je+1)*12)%r.length]);for(let p=0;p<3;p++)if(c.setXYZ(u+p,h.r,h.g,h.b),m=l.getY(u+p),m<0){let x=1+m*.09;l.setXYZ(u+p,l.getX(u+p)*x,m*1.35,l.getZ(u+p)*x)}}a.computeVertexNormals();let f=new $t(Kn([a,...[-1,1].flatMap(u=>[-1,1].map(d=>Tt(Lt(new ie(.07,.07,3,4),u,-9.4,d),"#5b4633"))),Tt(Lt(new me(2.6,1.9,2.6),0,-11.4,0),"#a8703a",.06)]),new bn({vertexColors:!0,fog:!1}));return f.userData={x:[-26,24,-9,44][o],y:[34,43,52,31][o],z:[-88,-98,-125,-112][o]},i.add(f),f});return(r,o)=>s.forEach((a,l)=>{let c=a.userData;a.position.set(c.x+Math.sin(o*.09+l*2)*7,c.y+Math.sin(o*.35+l)*1.6*e,c.z),a.rotation.y=o*.12+l})}if(n==="regenbogen"){let s=new he;return Fs.forEach((r,o)=>{let a=new $t(new Yn(104-o*4.6,2.45,5,60,Math.PI),new tn({color:r,transparent:!0,opacity:.62,fog:!1,depthWrite:!1}));s.add(a)}),s.position.set(14,-22,-196),i.add(s),()=>{}}if(n==="schnee"||n==="blueten"){let s=n==="schnee"?420:170,r=new Float32Array(s*3).map(()=>Math.random()),o=new Ie;o.setAttribute("position",new ve(r,3));let a={t:{value:0},w:{value:0},h:{value:innerHeight*Math.min(2,devicePixelRatio||1)*.75},c:{value:new Gt(n==="schnee"?"#ffffff":"#ff9dc2")},s:{value:n==="schnee"?.19:.22}},l=new zn(o,new He({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"uniform float t,w,h,s;varying float q;void main(){vec3 p=position;q=p.x;float f=fract(p.y-t*(.05+.04*p.z));vec4 m=modelViewMatrix*vec4((fract(p.x*7.)-.5)*34.+sin(t*.9+p.z*40.)*.8,f*20.-1.,8.-44.*fract(p.z-w/44.),1.);gl_Position=projectionMatrix*m;gl_PointSize=min(26.,s*(.7+p.x*.6)*h/max(1.,-m.z));}",fragmentShader:`uniform vec3 c;varying float q;void main(){float r=length((gl_PointCoord-.5)*vec2(1.,1.+q*.6*step(c.g,.9)));gl_FragColor=vec4(mix(c,vec3(1.),q*.45),.92*smoothstep(.5,.3,r));
#include <colorspace_fragment>
}`}));return l.frustumCulled=!1,i.add(l),(c,h,f=0)=>{a.t.value=h,a.w.value=f}}if(n==="polar"){let s={t:{value:0}},r=new $t(new $e(520,120,60,1),new He({uniforms:s,transparent:!0,depthWrite:!1,side:Oe,vertexShader:"varying vec2 u;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*.03+t*.3)*16.;p.y+=sin(p.x*.021+t*.24)*12.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;uniform float t;void main(){float a=sin(u.x*26.+t*.7+sin(u.x*9.-t*.4)*2.)*.5+.5,b=sin(u.x*90.+t*1.6)*.5+.5;float y=smoothstep(0.,.12,u.y)*pow(1.-u.y,1.3);vec3 c=mix(vec3(.1,.95,.5),vec3(.62,.25,.95),clamp(u.y*1.5+a*.25-.1,0.,1.));gl_FragColor=vec4(c,y*(.35+.5*a)*(.7+.3*b)*1.1);
#include <colorspace_fragment>
}`}));return r.position.set(0,82,-208),r.frustumCulled=!1,i.add(r),(o,a)=>{s.t.value=a}}if(n==="feuerwerk"&&t){let s=.4;return r=>{if((s-=r)>0)return;s=D(1.3,.6);let o=D(26,-26),a=D(40,26),l=-D(80,62),c=[Qt(Fs),Qt(Fs),"#fff"];for(let h=0;h<44;h++){let f=D(Je),u=D(1,-1),d=Math.sqrt(1-u*u)*D(13,10);t(o,a,l,Math.cos(f)*d,u*12,Math.sin(f)*d,Qt(c),D(1.9,1.1),D(1.7,1),5)}}}return()=>{}};window.Lauf=(i,t)=>{Bs(t.look);let e=new qi({antialias:!0,powerPreference:"high-performance"});e.toneMapping=Ai,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=wi;let n=Math.min(devicePixelRatio||1,2);e.setPixelRatio(n),i.prepend(e.domElement);let s=new yi,r=new _n(70,1,.1,700);s.fog=new ts("#fff",45,175);let o=new Si("#fff","#888",1.5),a=new bi("#fff",2.5);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:16,bottom:-14,near:1,far:60}),a.shadow.bias=-8e-4,a.shadow.normalBias=.04,s.add(o,a,a.target);let l={top:{value:new Gt},hor:{value:new Gt},disc:{value:new Gt},dir:{value:new V(0,.2,-1)},star:{value:0},t:{value:0}},c=new $t(new Ce(500,24,16),new He({uniforms:l,side:yn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,disc,dir;uniform float star,t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.75));float s=dot(n,normalize(dir));c+=disc*(1.-star*.65)*(pow(max(s,0.),18.)*.28+pow(max(s,0.),160.)*.35);c=mix(c,disc*1.15,smoothstep(.9972+star*.0012,.9979+star*.0008,s));
vec2 g=vec2(atan(n.x,-n.z)*34.,n.y*42.),q=floor(g);float r=h(q);vec2 f=fract(g)-.5-(vec2(h(q+3.),h(q+7.))-.5)*.6;c+=star*step(.86,r)*smoothstep(.13,0.,length(f))*(.6+.4*sin(t*2.+r*90.))*smoothstep(.05,.3,n.y);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));c.renderOrder=-2,s.add(c);let h=[[1.3,520,120,"#7d86a8",-265],[2.1,430,72,"#66749a",-215]].map(([St,Zt,fe,Te,en])=>{let sn=new $t(Ao(St,Zt,fe,Te),new bn({vertexColors:!0,flatShading:!0,fog:!1}));return sn.position.set(0,-6,en),s.add(sn),sn}),f=new bn({color:"#fff",flatShading:!0,fog:!1,transparent:!0,opacity:.92}),u=[...Array(7)].map((St,Zt)=>{let fe=new $t(Kn([[0,0,8],[8,-1,6],[-8,-1,6.5],[3,3,5.5],[14,-2,4]].map(([Te,en,sn])=>Lt(new an(sn,1),Te,en,0))).scale(1,.55,.6),f);return fe.position.set(-150+Zt*52,D(105,58),D(-150,-205)),fe.scale.setScalar(D(1.2,.6)),s.add(fe),fe}),d=new Ie;d.setAttribute("position",new ve(new Float32Array([0,0,-.6,0,0,.5,-2.4,0,.2,0,0,-.6,2.4,0,.2,0,0,.5]),3));let m=new tn({color:"#2b2733",side:Oe,fog:!1}),v=[0,1,2].map(St=>{let Zt=new $t(d.clone(),m);return s.add(Zt),Zt}),p=Ue({vertexColors:!0}),x=pn(new tn({color:"#ffcf70"})),y=[0,1,2,3,4].map(P_),E=-1,w=St=>{let Zt;do Zt=Math.floor(Math.random()*5);while(Zt===E);E=Zt,St.children[0].geometry=y[Zt][0],St.children[1].geometry=y[Zt][1]},P=[...Array(Kf)].map((St,Zt)=>{let fe=new he,Te=new $t(y[0][0],p),en=new $t(y[0][1],x);return Te.receiveShadow=Te.castShadow=!0,Te.frustumCulled=en.frustumCulled=!1,fe.add(Te,en),fe.position.z=Ri*.6-Zt*Ri,w(fe),s.add(fe),fe}),S=To(t.girl);s.add(S.g);let g=!1,M=0,A=0,_=0,R=0,O=0,I=0,F=0,G=()=>new He({transparent:!0,depthWrite:!1,side:Oe,uniforms:{c:{value:new Gt("#ffc94d")},t:l.t,k:{value:1},uB:dn},vertexShader:"varying vec2 u;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;uniform vec3 c;uniform float t,k;void main(){vec2 p=(u-.5)*2.;float r=length(p),a=atan(p.y,p.x);float s=.5+.5*sin(a*3.+r*9.-t*4.);float e=smoothstep(.35,1.,max(abs(p.x),abs(p.y)));gl_FragColor=vec4(c*(1.+s*.5),k*(.16+.24*s*r+.6*e*e));
#include <colorspace_fragment>
}`}),et=Kn([...[-1,1].flatMap(St=>[0,1,2,3,4].map(Zt=>yt(.42-Zt%2*.04,.62,.6,Zt%2?"#c8ae90":"#b79c7e",St*1.02,.31+Zt*.62,0,.06))),yt(2.7,.36,.72,"#a88d70",0,3.25,0),yt(2,.34,.62,"#b79c7e",0,3.6,0),yt(1.25,.32,.54,"#a88d70",0,3.93,0),yt(.55,.32,.44,"#b79c7e",0,4.25,0)].map(St=>St.index?St.toNonIndexed():St)),z=new he,Q=[-1,0,1].map(St=>{let Zt=new he,fe=new $t(et,p),Te=new $t(new $e(1.7,3.05),G());return fe.castShadow=!0,fe.frustumCulled=Te.frustumCulled=!1,Te.position.y=1.53,Zt.add(fe,Te),Zt.position.x=St*Sr,z.add(Zt),{g:Zt,p:Te,m:Te.material}});z.visible=!1,s.add(z);let W=null,B=0,Y=0,K=new qn;for(let St=0;St<10;St++){let Zt=St%2?.2:.44,fe=St/10*Je+Math.PI/2;K[St?"lineTo":"moveTo"](Math.cos(fe)*Zt,Math.sin(fe)*Zt)}let tt=new Jn(K,{depth:.12,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1});tt.translate(0,0,-.06);let k=14,Z=new Vr(tt,Ue({color:"#ffc21f",emissive:"#a86400"}),k);Z.frustumCulled=!1,Z.castShadow=!0,s.add(Z);let bt=[...Array(k)].map(()=>({z:99,x:0,y:0})),kt=new qe,C=new Sn,L=new Nn,ct=new V(1,1,1),lt=new V(0,0,0),dt=new V,vt=[Kn([Lt(Tt(new ie(.42,.42,2.2,9),"#8a5a32",.08),0,.42,0,0,0,Math.PI/2),Lt(Tt(new ie(.33,.33,2.24,9),"#e0b983"),0,.42,0,0,0,Math.PI/2)]),Kn([ln(0,.45,0,.8),ln(.6,.25,.3,.42)])],X=[...Array(4)].map(()=>{let St=new $t(vt[0],p);return St.castShadow=!0,St.frustumCulled=!1,St.visible=!1,s.add(St),Object.assign(St,{v:null})}),ht=260,pt=new Float32Array(ht*3),Et=new Float32Array(ht*4),wt=new Float32Array(ht),ee=[...Array(ht)].map(()=>({l:0})),Bt=new Ie,ce=0;Bt.setAttribute("position",new ve(pt,3)),Bt.setAttribute("col",new ve(Et,4)),Bt.setAttribute("sz",new ve(wt,1));let ge={h:{value:800},uB:dn},ye=new zn(Bt,new He({transparent:!0,depthWrite:!1,uniforms:ge,vertexShader:"attribute vec4 col;attribute float sz;uniform float h;uniform vec2 uB;varying vec4 c;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;gl_PointSize=sz*h/max(.1,-m.z);}",fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.18,r));
#include <colorspace_fragment>
}`}));ye.frustumCulled=!1,s.add(ye);let q=new Gt,Re=(St,Zt,fe,Te,en,sn,je,rn,Fn,Qn=6)=>{let Dn=ee[ce];q.set(je),Object.assign(Dn,{x:St,y:Zt,z:fe,ax:Te,ay:en,az:sn,r:q.r,gg:q.g,b:q.b,s:rn,l:Fn,m:Fn,g:Qn}),ce=(ce+1)%ht},xe=(St,Zt,fe,Te,en,sn=5)=>{for(let je=0;je<Te;je++){let rn=D(Je),Fn=D(1,-.4);Re(St,Zt,fe,Math.cos(rn)*D(sn),Fn*sn+1.5,Math.sin(rn)*D(sn)*.6-2,Qt(en),D(.34,.12),D(1.1,.5))}},Le=zs(s,Re,t.calm?0:1),Vt=0,We=new $t(new Ce(1.25,20,14),Ue({color:"#7fd4ff",emissive:"#2f8fd8",emissiveIntensity:.5,transparent:!0,opacity:.3,depthWrite:!1,flatShading:!1}));We.visible=!!t.schild,s.add(We);let qt={},de=St=>({top:new Gt(St.top),hor:new Gt(St.hor),sun:new Gt(St.sun),sky:new Gt(St.sky),gr:new Gt(St.gr),disc:new Gt(St.disc),si:St.si,hi:St.hi,star:St.star,win:St.win,px:St.pos[0],py:St.pos[1]}),U=jn.map(de);Object.assign(qt,de(jn[0]));let T=0,rt=new Gt("#ffd27a"),J=new Gt("#4a3426"),st=St=>{let Zt=U[T%4];for(let fe in qt)qt[fe]=qt[fe].isColor?qt[fe].lerp(Zt[fe],St):Kt(qt[fe],Zt[fe],St);l.top.value.copy(qt.top),l.hor.value.copy(qt.hor),l.disc.value.copy(qt.disc),l.dir.value.set(qt.px,qt.py,-1),l.star.value=qt.star,s.fog.color.copy(qt.hor),a.color.copy(qt.sun),a.intensity=qt.si,o.color.copy(qt.sky),o.groundColor.copy(qt.gr),o.intensity=qt.hi,x.color.copy(J).lerp(rt,qt.win),h.forEach((fe,Te)=>{fe.material.color.setScalar(Te?.72:.55),fe.material.emissive.copy(qt.hor).multiplyScalar(Te?.26:.4)}),f.emissive=qt.hor.clone().multiplyScalar(.3)};st(1);let xt=()=>{let St=i.clientWidth||1,Zt=i.clientHeight||1;e.setSize(St,Zt,!1),r.aspect=St/Zt,r.fov=_e(2*Math.atan(.36/r.aspect)*180/Math.PI,48,76),r.updateProjectionMatrix(),ge.h.value=Zt*n/(2*Math.tan(r.fov*Math.PI/360))};xt();let Mt=new ResizeObserver(xt);Mt.observe(i);let it=t.calm?0:1,ot=0,At=t.speed||12,$=0,N=0,ft=!0,gt=!1,Nt=0,Ft=0,Rt=0,ae=-9,Dt=[],we=[0,0,0].map(()=>({x:0,y:0})),re=(St,Zt,fe,Te)=>{dt.set(St,Zt,fe).applyMatrix4(r.matrixWorldInverse);let en=dt.z*dt.z;dt.x+=dn.value.x*en,dt.y-=dn.value.y*en,dt.applyMatrix4(r.projectionMatrix),Te.x=(dt.x+1)/2*i.clientWidth,Te.y=(1-dt.y)/2*i.clientHeight};function Yt(St){var Qn,Dn,Vn,ut,Ct,Ut;if($+=St,(Qn=t.tick)==null||Qn.call(t,St),g)return;l.t.value=$,ot=Kt(ot,gt?0:At*(I>0?.72:1),1-Math.exp(-St*(gt?3:2.5)));let Zt=ot*St;Vt+=Zt,Le(St,$,Vt),N=Math.min(1,N+St/1.9),st(1-Math.exp(-St*.9)),dn.value.x=Math.sin($*.16)*7e-4;for(let mt of P)mt.position.z+=Zt,mt.position.z>Ri+14&&(mt.position.z-=Ri*Kf,w(mt));let fe=M*Sr,Te=(fe-A)*130-_*21;if(_+=Te*St,A+=_*St,(R>0||O>0)&&(O-=27*St,R+=O*St,R<=0)){R=0,O=0;for(let mt=0;mt<7;mt++)Re(A+D(.4,-.4),.1,D(.3,-.3),D(2,-2),D(1.4,.4),D(2),"#e8cfa6",.4,.5,2)}I=Math.max(0,I-St),F=Math.max(0,F-St*1.7);let en=_e(R/.5);if(S.step(St,ot,$,{air:en}),We.position.set(A,R+1.15,0),We.scale.setScalar(1+Math.sin($*3)*.03),S.g.position.set(A,R,0),S.g.rotation.set(I>0?-Math.sin(I*9)*.5*I:0,-_*.035+F*Je*it,-_*.022),ot>4&&R===0&&Math.random()<St*22&&Re(A+D(.2,-.2),.08,.25,D(.6,-.6),D(1,.3),D(2,.5),"#e2c79c",D(.42,.2),.45,1),W!==null){W+=Zt,B=Math.min(1,B+St*2);let mt=1-(1-B)**3;Y&&(Y+=St);let Wt=_e((Y-.2)/.3);z.position.set(0,-5.5*Wt*Wt,W),z.scale.set(1,Math.max(.01,mt),1),W>=0&&W-Zt<0&&((Dn=t.pass)==null||Dn.call(t,Math.round(_e(A/Sr,-1,1)))),W>9&&(W=null,z.visible=!1)}let sn=0;for(let mt of bt){if(mt.z+=Zt,t.magnet&&!gt&&mt.z>-11&&mt.z<1.5){let ne=1-Math.exp(-St*(mt.z>-6?15:6));mt.x=Kt(mt.x,A,ne),mt.y=Kt(mt.y,R+1,ne)}mt.z<8&&!gt&&Math.abs(mt.z)<.9&&Math.abs(mt.x-A)<1&&Math.abs(mt.y-R-1)<1.15&&(xe(mt.x,mt.y,0,7,["#ffe27a","#ffc21f","#fff"],3),mt.z=99,(Vn=t.star)==null||Vn.call(t)),L.set(0,$*3+mt.x+mt.z*.12,0),kt.compose(dt.set(mt.x,mt.y+Math.sin($*3+mt.z*.3)*.1,mt.z),C.setFromEuler(L),mt.z<8?ct:lt),Z.setMatrixAt(sn++,kt)}Z.instanceMatrix.needsUpdate=!0;for(let mt of X)mt.visible&&(mt.position.z+=Zt,mt.v?(mt.position.addScaledVector(mt.v,St),mt.v.y-=20*St,mt.rotation.x+=St*9,mt.rotation.z+=St*5):!gt&&Math.abs(mt.position.z)<.75&&Math.abs(mt.position.x-A)<1.35&&R<.75&&(mt.v=new V(D(5,-5),8,-9),I=.75,Rt=.35,xe(A,.6,-.4,14,["#cdb28a","#8a5a32","#b9b3aa"],4),$-ae>1&&(ae=$,(ut=t.hit)==null||ut.call(t))),mt.position.z>9&&(mt.visible=!1));for(let mt=0;mt<ht;mt++){let Wt=ee[mt];if(Wt.l>0){Wt.l-=St,Wt.ay-=Wt.g*St,Wt.x+=Wt.ax*St,Wt.y=Math.max(.05,Wt.y+Wt.ay*St),Wt.z+=Wt.az*St+Zt*.6;let ne=mt*3,pe=mt*4;pt[ne]=Wt.x,pt[ne+1]=Wt.y,pt[ne+2]=Wt.z,Et[pe]=Wt.r,Et[pe+1]=Wt.gg,Et[pe+2]=Wt.b,Et[pe+3]=_e(Wt.l/Wt.m*1.6),wt[mt]=Wt.s}else Et[mt*4+3]=wt[mt]=0}for(let mt in Bt.attributes)Bt.attributes[mt].needsUpdate=!0;qt.star>.4&&Math.random()<St*9&&Re(D(9,-9),D(3,.6),-D(30,4),D(.6,-.6),D(.6,-.2),0,"#f6ff9a",.16,2,0),u.forEach(mt=>{mt.position.x+=St*1.6,mt.position.x>210&&(mt.position.x=-210)}),v.forEach((mt,Wt)=>{let ne=$*.16+Wt*.5;mt.position.set(Math.sin(ne)*46+Wt*5,30+Wt*3+Math.sin($+Wt)*1.5,-85+Math.cos(ne)*22),mt.rotation.y=-ne+Math.PI/2*0;let pe=Math.sin($*6+Wt*2)*.9,te=mt.geometry.attributes.position;te.setY(2,pe),te.setY(4,pe),te.needsUpdate=!0});let je=N*N*(3-2*N),rn=(1-je)*2.7,Fn=Kt(4.2,8.2,je);Rt=Math.max(0,Rt-St),r.position.set(A*.72*je+Math.sin(rn)*Fn+Math.sin($*61)*Rt*.3*it,Kt(1.7,4.7,je)+Math.sin($*47)*Rt*.3*it+R*.18,Math.cos(rn)*Fn),r.lookAt(A*.78,Kt(1.3,2.7,je)+R*.12,-6*je**5),r.rotation.z+=-_*.0022,a.position.set(A-9,17,7),a.target.position.set(A,0,-3),c.position.x=A*.5,r.updateMatrixWorld(),W!==null?(Q.forEach((mt,Wt)=>re(mt.g.position.x,4.6,W,we[Wt])),(Ct=t.frame)==null||Ct.call(t,we,W)):(Ut=t.frame)==null||Ut.call(t,null)}let Ae=St=>{if(t.fixed||(Dt.push(St),Dt.length<50))return;let Zt=Dt.sort((fe,Te)=>fe-Te)[25];Dt=[],!(Zt<23)&&(n>1?(n=Math.max(1,n-.4),e.setPixelRatio(n),xt()):e.shadowMap.enabled?(e.shadowMap.enabled=!1,a.castShadow=!1,s.traverse(fe=>{fe.material&&(fe.material.needsUpdate=!0)})):n>.7&&(n=.7,e.setPixelRatio(n),xt()))},Ke=St=>{Nt=requestAnimationFrame(Ke);let Zt=St-Ft;Ft=St,!(!ft||Zt<=0)&&(Zt<200&&Ae(Zt),Yt(Math.min(.05,Zt/1e3)),g||e.render(s,r))};return e.compile(s,r),Ft=performance.now(),Nt=requestAnimationFrame(Ke),e.domElement.addEventListener("webglcontextlost",St=>{var Zt;St.preventDefault(),(Zt=t.lost)==null||Zt.call(t)}),{move(St){gt||(M=_e(M+St,-1,1))},lane(St){gt||(M=St)},jump(){!gt&&R===0&&(O=t.sprung?12.4:9.6,R=.01,xe(A,.1,.2,5,["#e8cfa6"],2))},round(St,Zt){let fe=-Math.max(40,At*St);W=fe,B=Y=0,z.visible=!0;for(let rn of Q)rn.m.uniforms.c.value.set("#ffc94d"),rn.m.uniforms.k.value=1;let Te=0,en=Qt([-1,0,1]),sn=Qt([-1,0,1]),je=bt.filter(rn=>rn.z>8);for(let rn=0;rn<5&&je[Te];rn++)Object.assign(je[Te++],{x:Kt(en,sn,rn/4)*Sr,y:1,z:-14-rn*2.6});if(Zt>1&&fe<-52){let rn=Qt([-1,0,1]),Fn=Zt>7?2:1,Qn=-D(38,32);[-1,0,1].filter(Dn=>Fn===1?Dn===rn:Dn!==rn).forEach(Dn=>{let Vn=X.find(Ct=>!Ct.visible);if(!Vn)return;let ut=Math.random()<.5?0:1;if(Vn.geometry=vt[ut],Vn.v=null,Vn.rotation.set(0,ut?D(3):D(.2,-.2),0),Vn.position.set(Dn*Sr,0,Qn),Vn.visible=!0,!ut)for(let Ct=0;Ct<3&&je[Te];Ct++)Object.assign(je[Te++],{x:Dn*Sr,y:Ct===1?2.5:1.9,z:Qn-1.8+Ct*1.8})})}},result(St,Zt){Y=.001,Q.forEach((fe,Te)=>{fe.m.uniforms.c.value.set(Te-1===Zt?"#38e07b":"#ff4a4a"),fe.m.uniforms.k.value=Te-1===Zt?1.6:.9}),St?(F=1,xe(A,1.6,-.6,46,["#ffe27a","#38e07b","#fff","#ffb02e"],7)):(I=.9,Rt=.5,xe(A,1.2,-.4,30,["#ff6a5a","#b9a58c","#8d7a66"],5))},schild(){We.visible=!1,xe(A,1.3,0,40,["#bfeaff","#7fd4ff","#fff"],6),Rt=.25},speed(St){At=St},day(St){T=St},end(){gt=!0,W=null,z.visible=!1},pause(St){ft=!St,Ft=performance.now()},destroy(){g=!0,cancelAnimationFrame(Nt),Mt.disconnect(),s.traverse(St=>{var Zt,fe,Te,en,sn;(Zt=St.geometry)==null||Zt.dispose(),(Te=(fe=St.material)==null?void 0:fe.map)==null||Te.dispose(),(sn=(en=St.material)==null?void 0:en.dispose)==null||sn.call(en)});for(let St of y)St.forEach(Zt=>Zt.dispose());e.dispose(),e.forceContextLoss(),e.domElement.remove()},_:{step:Yt,render:()=>e.render(s,r),info:()=>e.info.render,set:(St,Zt)=>{n=Zt}}}};var O_="#f7efe2",B_="#2c2422",kl="#c92a35",Ph="#ffc53d",Un=(i,t,e=0,n=1,s=10,r=.03)=>{let o=[],a=i.map(([c,h,f,u],d)=>{let m=i[Math.max(0,d-1)],v=i[Math.min(i.length-1,d+1)],p=Math.hypot(v[0]-m[0],v[1]-m[1])||1,x=(v[0]-m[0])/p,y=(v[1]-m[1])/p;return[...Array(s+1)].map((E,w)=>{let P=Kt(e,n,w/s)*Je,S=Math.sin(P)*u;return[Math.cos(P)*f,c-y*S,h+x*S]})});for(let c=0;c<a.length-1;c++)for(let h=0;h<s;h++)o.push(...a[c][h],...a[c+1][h],...a[c][h+1],...a[c][h+1],...a[c+1][h],...a[c+1][h+1]);if(n-e===1)for(let[c,h]of[[i[0],a[0]],[i.at(-1),a.at(-1)]])for(let f=0;f<s;f++)o.push(0,c[0],c[1],...h[f],...h[f+1]);let l=new Ie;return l.setAttribute("position",new ve(new Float32Array(o),3)),l.computeVertexNormals(),Tt(l,t,r)};function Eo(i,{COAT:t="#a9602f",DARK:e="#3a2118",wild:n=!1}={}){let s=new he,r=new he,o=new he,a=Ue({vertexColors:!0,side:Oe});s.add(r),r.position.z=.5,r.add(o),o.position.z=-.5;let l=(M,A,_,R,O=0)=>{let I=new he,F=new $t(Kn(R.map(G=>{let et=G.index?G.toNonIndexed():G;return et.deleteAttribute("uv"),et})),a);return F.castShadow=!0,F.frustumCulled=!1,I.position.set(O,A,_),I.add(F),M.add(I),I},c=[[1.2,.8,.07,.09],[1.17,.68,.23,.25],[1.13,.42,.29,.31],[1.08,.1,.285,.3],[1.09,-.2,.28,.31],[1.13,-.45,.24,.31],[1.17,-.64,.13,.2]],h=(M,A)=>{let _=1;for(;_<c.length-1&&c[_][1]>M;)_++;let R=c[_-1],O=c[_],I=(M-R[1])/(O[1]-R[1]);return[Kt(R[0],O[0],I),M,Kt(R[2],O[2],I)+A,Kt(R[3],O[3],I)+A]};l(o,0,0,n?[Un(c,t)]:[Un(c,t),Un([h(.42,.02),h(.12,.025),h(-.2,.02)],kl,-.06,.56,10,.02),Un([h(.46,.024),h(.4,.024)],Ph,-.065,.565),Un([h(-.18,.024),h(-.24,.024)],Ph,-.065,.565),...[-.06,.5].map(M=>Un([h(.44,.03),h(.12,.034),h(-.22,.028)],Ph,M,M+.06,2)),Un([h(.3,.05),h(.1,.045),h(-.1,.055)],"#6b3a1c",.06,.44,8),yt(.26,.12,.06,"#53290f",0,1.47,.3,.03),yt(.12,.13,.06,"#53290f",0,1.47,-.11,.03),Un([h(.12,.012),h(.05,.012)],"#53290f")]);let f=[...Array(7)].map((M,A)=>{let _=A/6;return Lt(Tt(new me(.07,.2,.17),e,.12),(A%2-.5)*.03,Kt(.2,.86,_),Kt(.14,-.27,_),.95-_*.3)}),u=l(o,1.2,-.46,[Un([[-.1,.08,.18,.27],[.18,-.08,.155,.235],[.48,-.24,.12,.175],[.74,-.36,.1,.14]],t),...f]),m=l(u,.76,-.38,[Un([[.06,.09,.075,.09],[.02,-.04,.108,.135],[-.05,-.18,.105,.13],[-.16,-.36,.08,.095],[-.245,-.5,.078,.085],[-.285,-.57,.05,.05]],t),...n?[]:[Un([[-.125,-.3,.096,.112],[-.15,-.345,.092,.107]],kl),Un([[-.01,-.09,.118,.145],[-.03,-.13,.118,.145]],kl)],Lt(Tt(new me(.07,.09,.2),e,.1),0,.16,-.06,.5),...[-1,1].flatMap(M=>[Lt(Tt(new ze(.045,.17,5),t,.03),M*.065,.2,.03,-.15,0,-M*.2),...n?[]:[yt(.02,.03,.24,kl,M*.1,-.09,-.23,.01)]])]);u.scale.setScalar(.94),m.scale.setScalar(1.16);let v=l(o,1.27,.76,[Un([[0,-.04,.05,.05],[.02,.1,.07,.07],[-.2,.24,.09,.09],[-.52,.29,.085,.08],[-.78,.26,.02,.02]],e,0,1,7,.12)]),p=[[-1,.52,0],[1,.52,.12],[-1,-.42,.48],[1,-.42,.6]].map(([M,A,_],R)=>{let O=R<2,I=R!==3,F=l(o,1.02,A,[Un(O?[[.1,.02,.13,.19],[-.18,.03,.1,.13],[-.5,0,.062,.07]]:[[.08,0,.11,.15],[-.2,0,.08,.1],[-.5,0,.058,.062]],t,0,1,8)],M*.17),G=l(F,-.5,0,[Un([[.02,0,.058,.062],[-.2,0,.045,.05]],t,0,1,7),Un([[-.2,0,.047,.052],[-.37,0,.056,.06]],I?O_:t,0,1,7),Un([[-.37,0,.062,.066],[-.52,-.02,.08,.09]],B_,0,1,8)]);return{up:F,lo:G,b:O,off:_,n:0}}),x=new he,y=new an(.13,1),E=[...Array(14)].map(()=>{let M=new $t(y,pn(new bn({color:"#f1e3c6",transparent:!0,opacity:0,depthWrite:!1,emissive:"#8d8474",emissiveIntensity:.5})));return M.frustumCulled=!1,M.visible=!1,M.userData={a:9,v:new V},x.add(M),M}),w=0,P=0,S=new V,g=(M,A,_)=>{let R=M%A/_;return R<1?Math.sin(R*Math.PI)**2:0};return{g:s,dust:x,step(M,A,_,R,O=0){P+=R/Kt(1.5,2.7,_);let I=Kt(.35,.78,_)*_e(_*6),F=1-_e(_*6);for(let z of p){let Q=P+z.off,W=Math.floor(Q),B=Q-W,Y,K;if(B<.42)Y=Kt(1,-1,B/.42),K=0;else{let k=(B-.42)/.58;Y=-Math.cos(k*Math.PI),K=Math.sin(k*Math.PI)}let tt=F&&z.off===.48&&!O?g(A+3,9,1.1):0;if(z.up.rotation.x=Y*I+tt*.55+(z.b?-O*.55:O*(.95+.25*Math.sin(A*14+z.off*9))),z.lo.rotation.x=-K*I*(z.b?1.5:1.9)-tt*.9-(z.b?0:O*1.5),W!==z.n&&(z.n=W,_>.05)){i==null||i(Kt(.45,1,_)*(z.off===.6?1:.75));let k=E[w=(w+1)%E.length];s.updateMatrixWorld(),k.position.copy(S.set(z.up.position.x,.06,z.up.position.z-.2)).applyMatrix4(s.matrixWorld),k.userData.a=0,k.userData.k=D(1.1,.7)*Kt(.5,1.25,_),k.userData.v.set(D(.25,-.25),D(.45,.2),D(.3))}}let G=P*Je,et=F&&!O?_e(g(A,13,5)*1.6):0;r.rotation.x=O*.55,o.position.y=Math.max(0,Math.sin(G+.6))*.13*_+Math.sin(A*1.9)*.008*F-O*.03,o.rotation.x=Math.sin(G-.5)*.085*_,u.rotation.x=-Math.sin(G-.9)*.13*_-.3*_-et*1.55+O*.1+Math.sin(A*1.3)*.035*F,u.rotation.y=Math.sin(A*.43)*Math.sin(A*.9)*.3*F*(1-et),m.rotation.x=.2*_+et*.55+Math.sin(G)*.06*_+Math.sin(A*7)*.05*et-O*.25,v.rotation.x=-_*.95-O*.3+Math.sin(G)*.12*_,v.rotation.z=Math.sin(A*2.3)*.28*F+Math.sin(A*9)*.1*_;for(let z of E){let Q=z.userData;Q.a+=M/.9,z.visible=Q.a<1,z.visible&&(z.position.addScaledVector(Q.v,M),z.scale.setScalar(Q.k*Kt(.5,2,_e(Q.a))),z.material.opacity=.75*(1-Q.a)**1.3)}}}}var Lh="#f4b62f",z_="#5d86ad",Gl=["#ffb3cd","#ff94ba","#ffc9dc"],k_=["#5da84a","#79b84e","#4c9a4a"],G_=["#e9dcc4","#d8bd96","#f2ece0","#c9a27a","#e3cda8"],V_=["#a8452f","#8a3b2c","#7a5238","#b5563a"],Pi=Math.PI/2,ke=(i,t,e,n,s,r,o,a,l=.04)=>Lt(Tt(new ie(i,t,e,n),s,l),r,o,a),as=(i,t,e,n,s=Lh)=>Lt(Tt(new eo([[1,0],[1.05,.2],[.98,.48],[.78,.78],[.48,1],[.16,1.15],[.045,1.24],[.03,1.62],[0,1.64]].map(r=>new Ht(...r)),18),s,.05),t,e,n,0,0,0,i),oi=(i,t,e,n,s,r="n")=>Lt(new $e(i,t),e,n,s,0,r==="r"?Pi:r==="l"?-Pi:0),Ze=(i,t,e,n,s,r="n")=>{let o=new qn,a=i/2;o.moveTo(-a,-t/2),o.lineTo(a,-t/2),o.lineTo(a,t/2-a),o.absarc(0,t/2-a,a,0,Math.PI);let l=new Jn(o,{depth:.03,bevelEnabled:!1,curveSegments:5});return Lt(l,e,n,s,0,r==="r"?Pi:r==="l"?-Pi:0)},H_=(i,t,e,n,s,r,o,a,l=.03)=>{let c=new qn;c.moveTo(-i/2,0),c.lineTo(i/2,0),c.lineTo(i/2,t),c.lineTo(-i/2,t);for(let[h,f,u]of n){let d=new Rs,m=f/2;d.moveTo(h-m,.001),d.lineTo(h-m,u-m),d.absarc(h,u-m,m,Math.PI,0,!0),d.lineTo(h+m,.001),c.holes.push(d)}return Lt(Tt(new Jn(c,{depth:e,bevelEnabled:!1,curveSegments:10}),s,l),r,o,a-e/2)},Vl=(i,t,e,n,s,r)=>{let o=Qt(G_),a=[yt(e,n,s,o,i,n/2,t,.02),yt(e+.16,.22,s+.16,"#fff7e8",i,n,t,.02),yt(e+.08,.7,s+.08,"#9c8468",i,.35,t,.03),Lt(Tt(new ie(.35,.74,1,4,1).rotateY(Math.PI/4).scale(e+.5,1.1,s+.5),Qt(V_),.05),i,n+.62,t)],l=i<0?1:-1,c=(h,f,u)=>{let d=h==="n"?oi(.52,.78,i+f,u,t+s/2+.03):oi(.52,.78,i+l*(e/2+.03),u,t+f,l>0?"r":"l");Math.random()<.68?r.push(d):a.push(Tt(d,z_,.05))};for(let h=1.5;h<n-.6;h+=1.35){for(let f=-e/2+.8;f<e/2-.5;f+=1.1)c("n",f,h);for(let f=-s/2+.8;f<s/2-.5;f+=1.1)c("s",f,h)}return a},Dh=(i,t,e,n)=>{let s=[Tt(new me(.85,.36,1.9).translate(0,.4,0),n,.03),Tt(new me(.74,.32,1).translate(0,.72,.06),"#33495f",.05),Tt(new me(.76,.05,.9).translate(0,.9,.06),n,.03)];for(let r of[-1,1])for(let o of[-1,1])s.push(Tt(new ie(.18,.18,.12,8).rotateZ(Pi).translate(r*.42,.2,o*.58),"#22222a"));return s.map(r=>Lt(r,i,.05,t,0,e))},td=(i,t,e)=>{let n=t?2.2:1.45,s=[ke(n,n+.12,.26,t?28:20,"#c9bfb0",0,.13,0),ke(n-.16,n-.16,.1,t?28:20,"#efe6d6",0,.3,0)];if(t){s.push(yt(2.9,1.75,1.7,"#f6f0e4",0,1.2,-.3,.02),yt(3.2,.2,2.3,"#fffaf0",0,2.15,-.05,.02),yt(3,.12,2.1,"#dccfb8",0,2.3,-.05,.02),ke(.86,.9,.6,16,"#f6f0e4",0,2.6,-.3),as(.92,0,2.9,-.3),yt(3.1,.14,.9,"#dccfb8",0,.4,.95,.02));for(let o of[-1.35,-.82,.82,1.35])s.push(ke(.1,.12,1.62,8,"#ffffff",o,1.24,.9));for(let o of[-1,1])s.push(as(.34,o*1.15,2.35,-.3));s.push(Tt(Ze(.72,1.25,0,1,.57),"#6b4328"));for(let o of[-1.08,1.08])e.push(Ze(.36,.85,o,1.25,.57));for(let o of[-1,1])for(let a of[-.75,0])e.push(Ze(.36,.85,o*1.47,1.25,a,o>0?"r":"l"));for(let o=-2;o<=2;o++)e.push(Ze(.16,.32,Math.sin(o*.5)*.9,2.62,-.3+Math.cos(o*.5)*.9));return[s,4.6]}let r=i%3;if(r===0){for(let o=0;o<9;o++){let a=1.42-o*.045;s.push(yt(a,.5,a,Qt(["#d9b88c","#cfac7e","#e2c59c"]),0,.55+o*.5,0,.04))}s.push(yt(1.42,.16,1.42,"#fff3dc",0,4.2,0,.02));for(let o=0;o<5;o++)s.push(yt(1.28-o*.24,.22,1.28-o*.24,o%2?"#5b3a28":"#6f4931",0,4.96+o*.2,0,.03));s.push(Tt(Ze(.5,.95,0,.8,.72),"#5f3c25"));for(let o of[2,3.1])for(let a of["n","r","l"]){let l=.705-(o-.5)*.045;e.push(Ze(.26,.56,a==="n"?0:a==="r"?l:-l,o,a==="n"?l:0,a))}return e.push(Ze(.5,.52,0,4.56,.56),Ze(.5,.52,.56,4.56,0,"r"),Ze(.5,.52,-.56,4.56,0,"l")),[s,6.1]}if(r===1){s.push(ke(.74,.74,2.2,16,"#7fa9cf",0,1.4,0,.05),ke(1.16,1.16,.22,20,"#fffaf0",0,2.6,0),ke(.94,1,.34,20,"#efe3cd",0,2.86,0),as(.94,0,3,0));for(let o=0;o<9;o++){let a=o/9*Math.PI*2+.35;s.push(ke(.085,.1,2.15,7,"#ffffff",Math.sin(a),1.4,Math.cos(a)))}for(let o=-2;o<=2;o++)e.push(Lt(new $e(.34,1.3),Math.sin(o*.55)*.77,1.4,Math.cos(o*.55)*.77,0,o*.55));return[s,4.75]}s.push(yt(1.8,2.9,1.5,"#f1e4cc",0,1.8,-.1,.02),yt(1.95,.16,1.65,"#fffaf0",0,3.25,-.1,.02),Lt(Tt(new ie(.16,.74,1,4,1).rotateY(Math.PI/4).scale(2.1,1.15,1.8),"#b04a32",.05),0,3.88,-.1),Tt(Ze(.5,.95,0,.82,.66),"#5f3c25"),Lt(Tt(new me(1.7,.07,.5),"#c8313f",.03),0,1.52,.85,.35));for(let o of[2.05,2.82])for(let a of[-.55,0,.55])e.push(oi(.32,.48,a,o,.67));for(let o of[-1,1]){e.push(oi(.32,.6,o*.6,.98,.67));for(let a of[1.1,2.05,2.82])for(let l of[-.45,.25])e.push(oi(.32,.48,o*.92,a,l,o>0?"r":"l"))}return[s,5]},Co=()=>{let i=document.createElement("canvas");i.width=192,i.height=128;let t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,192,128),t.fillStyle="#1f9a4d",t.fillRect(0,0,192,22),t.fillRect(0,106,192,22),t.strokeStyle="#d8202f",t.lineWidth=7,t.beginPath(),t.arc(96,64,13,0,7),t.stroke();for(let n=0;n<3;n++)t.save(),t.translate(96,64),t.rotate(n*Math.PI*2/3),t.beginPath(),t.moveTo(0,-13),t.lineTo(0,-24),t.arc(-7,-24,7,0,-Math.PI,!0),t.stroke(),t.restore();let e=new Mi(i);return e.colorSpace=vn,e},ed=i=>{let{S:t,px:e,bay:n,END:s,DZ:r,mesh:o,keep:a,flat:l,su:c,vm:h,ribbon:f}=i,u=1.5,d=-3,m=Math.ceil((s+9-d)/u),v=Array.from({length:m},()=>[]),p=Array.from({length:m},()=>[]),x=C=>_e(Math.floor((C-d)/u),0,m-1),y=(C,L)=>v[x(C)].push(...L),E=C=>p[x(C)],w=[],P=[],S=pn(new tn({color:"#fff"})),g=new Gt("#6f97bb"),M=new Gt("#ffd98c");o(f(4.7,.02,d,s+.75,10,["#dccfba","#d3c5ae","#e4d8c5"]),h,!1);for(let C of[-1,1])o(f(.12,.09,d,s+.75,10,["#fbf6ec","#e9e1d2"],C*1.5),h,!1);o(f(1.4,.055,d,s+.75,10,["#5a5f6b","#565b67","#60656f"]),h,!1);for(let C=d;C<s+.7;C+=.16)for(let L of[-1,1])y(C,[yt(.09,.03,.95,"#f4f1ea",e(C)+L*1.08,.07,-C*r,.01,-Math.atan2(e(C+.02)-e(C-.02),.04*r))]);let A=Math.min(4.55,s*.3),_=s*.57,R=[s*.7,s*.83],O=[...Array(s)].map((C,L)=>L+.5).filter(C=>C>1&&C%2>1&&Math.abs(C-A)>1.1&&Math.abs(C-_)>1.2&&(C<R[0]-.2||C>R[1]+.2)&&C<s-1),I=(C,L,ct)=>!(O.some(lt=>ct>lt-.2&&L<lt+.2)||L<.72&&ct>.28||C<0&&ct>A-1.75&&L<A+.62||C>0&&ct>_-1.9&&L<_+.72||ct>R[0]&&L<R[1]||ct>s-1.1);for(let C of O){y(C,[yt(90,.04,3.4,"#5e636f",0,.045,-C*r,.02)]);for(let L=-3;L<=3;L++)y(C,[yt(.24,.03,1.5,"#fbf8f0",e(C)+L*.4,.085,-C*r,.01)]);for(let L=-7;L<=7;L++)Math.abs(L)>1&&y(C,[yt(1.3,.03,.1,"#f4f1ea",L*3,.08,-C*r,.01)]);for(let L of[-1,1])for(let ct=0;ct<2;ct++)Math.random()<.8&&y(C,Dh(L*D(7+ct*6,10+ct*6),-C*r+(ct?.9:-.9),Pi,Qt(["#d8323f","#f3f3f0","#2f6fc0","#e8b53a","#3a3d46","#8a97a5"])))}for(let C of[-1,1]){for(let L=d;L<s;){let ct=D(7,4.6),lt=L,dt=L+ct/r;if(!I(C,lt,dt)){L+=.08;continue}let vt=D(6.5,4.6),X=D(7.2,3.7);y((lt+dt)/2,Vl(C*(7.1+vt/2),-(lt+dt)/2*r,vt,X,ct,E((lt+dt)/2))),L=dt+D(.16,.07)}for(let L=d;L<s+8;L+=D(.85,.6)){let ct=C*D(L>s?17:21,L>s?13:18),lt=6;L>A-1.9&&L<A+.8&&C<0||L>_-2&&L<_+.95&&C>0||O.some(dt=>Math.abs(dt-L)<.42)||(y(L,Vl(ct,-L*r,6,D(9.5,5),lt,E(L))),Math.random()<.7&&y(L,Vl(ct+C*10,-L*r+D(2,-2),7,D(12,6),lt,E(L))))}}for(let C=s+1.9;C<s+8;C+=.75)for(let L of[-7,0,7])Math.random()<.85&&y(C,Vl(L+D(1,-1),-C*r,5.4,D(6,3),5,E(C)));let F=(C,L,ct=e(C)+L*4.2)=>{let lt=-C*r;y(C,[ke(.05,.09,2.9,6,"#3b4a43",ct,1.45,lt),ke(.16,.2,.2,8,"#3b4a43",ct,.1,lt),yt(.5,.06,.06,"#3b4a43",ct,2.75,lt),Lt(Tt(new ze(.24,.2,8),"#3b4a43"),ct,3.28,lt)]),E(C).push(Lt(new Ce(.17,8,6),ct,3.05,lt)),w.push([ct,3.05,lt])};for(let C=-2.7;C<s-.2;C+=.5)for(let L of[-1,1])Math.abs(C-.5)>.2&&F(C+.02,L);let G=(C,L=.2)=>Math.random()<L?Qt(Gl):Qt(k_);for(let C=-2.45;C<s-.25;C+=.25)for(let L of[-1,1]){if(Math.abs(C-.5)<.2||O.some(vt=>Math.abs(vt-C)<.22)||L<0&&C>A-1.3&&C<A+.4||L>0&&C>_-1.4&&C<_+.4)continue;let ct=e(C)+L*5.75,lt=-C*r+D(.3,-.3),dt=C>R[0]&&C<R[1];y(C,[...An(ct,0,lt,D(.72,.55),G(C,dt?1:.22)),ke(.5,.5,.06,10,"#7a5a3e",ct,.06,lt)])}for(let C of[-1,1]){let L=R[0],ct=R[1],lt=(L+ct)/2;y(lt,[yt(9,.05,2.2,"#e6d6b8",C*9,.05,-lt*r,.02),ke(2,2,.07,24,"#e6d6b8",C*11,.06,-lt*r)]),et(C*11,-lt*r,1.25);for(let dt=0;dt<(ct-L)*11;dt++){let vt=D(ct,L),X=C*D(17,7.6);Math.abs(vt-lt)<.2||y(vt,Math.random()<.68?An(X,0,-vt*r,D(1,.6),Qt(Gl)):xn(X,0,-vt*r,D(.8,.5)))}for(let dt=0;dt<26;dt++){let vt=D(ct,L);y(vt,[Lt(Tt(new Ce(.12,5,4),Qt(["#fff","#ffd84d","#ff7fa8","#e2344a"])),C*D(15,6.6),.12,-vt*r)])}for(let dt of[L+.2,lt-.3,lt+.3,ct-.2])F(dt,C,C*8.2)}function et(C,L,ct){let lt=-L/r;y(lt,[ke(ct,ct*1.05,.4,20,"#f1e8d8",C,.2,L),ke(ct*.88,ct*.88,.05,20,"#4fb4e0",C,.4,L,.08),ke(.14,.2,.7,8,"#f1e8d8",C,.6,L)]);let dt=[];for(let X=0;X<9;X++){let ht=X/8*Math.PI*2,pt=X===8;dt.push(Lt(new ze(pt?.13:.075,pt?1.7:.95,6),pt?0:Math.sin(ht)*ct*.62,pt?1.1:.5,pt?0:Math.cos(ht)*ct*.62))}let vt=o(l(dt),W_,!1);vt.position.set(C,.35,L),a(vt,lt,.2),P.push(vt)}{let L=-.5*r,ct=e(.5)-2.75,lt="#cbb594",dt=[H_(13,5.9,1.5,[[-2.95,4.6,4.5],[2.95,4.6,4.5]],lt,ct,0,L,.035),yt(12,.3,1.9,"#e6d5b6",ct,5.95,L,.03)];for(let vt=0;vt<13;vt++)dt.push(yt(.42,.42,1.7,"#d9c4a0",ct-5.1+vt*.85,6.3,L,.04));for(let vt of[-1,1]){let X=ct+vt*6.5;for(let pt=0;pt<11;pt++){let Et=2.5-pt*.095;dt.push(yt(Et,.82,Et,Qt(["#c4ad8a","#bba27d","#cfb996"]),X,.41+pt*.8,L,.04))}for(let pt of[-1,1])for(let Et of[-1,1])dt.push(yt(.42,.75,.42,"#d9c4a0",X+pt*.52,9.1,L+Et*.52),Lt(Tt(new ze(.28,.4,4).rotateY(Math.PI/4),"#8a6f55"),X+pt*.52,9.65,L+Et*.52));dt.push(yt(.7,.9,.3,"#d9c4a0",X,6.7,L+1.05));for(let pt of[2.6,4.6])E(.5).push(Ze(.34,.85,X,pt,L+1.29-pt*.055));let ht=ct+vt*2.95;dt.push(yt(1.35,1.35,.14,"#fff1cf",ht,6.35,L+.96,.01),yt(1.2,1.2,.16,"#a81c2c",ht,6.35,L+.98,.02),Lt(Tt(new ie(.27,.27,.12,16).rotateX(Pi),"#ffc93c"),ht,6.35,L+1.05));for(let pt=0;pt<8;pt++){let Et=pt*Math.PI/4;dt.push(Lt(Tt(new me(.07,.2,.08),"#ffc93c"),ht+Math.sin(Et)*.42,6.35+Math.cos(Et)*.42,L+1.05,0,0,-Et))}}dt.push(yt(1.35,6.6,1.75,"#c4ad8a",ct,3.3,L,.03),Lt(Tt(new ze(.62,.9,4).rotateY(Math.PI/4),"#8a6f55"),ct,7.4,L)),E(.5).push(Ze(.34,.85,ct,3.4,L+.9),Ze(.34,.85,ct,5.2,L+.9)),y(.5,dt)}{let C=A,L=-C*r,ct=[],lt=[],dt=(...X)=>ct.push(...X);dt(yt(11,2.7,3,"#f7f1e6",0,1.35,-1,.02),yt(11.4,.25,3.4,"#8d4a3a",0,2.8,-1,.03),yt(5,3.6,3.6,"#fbf7ee",0,1.8,-.6,.02),yt(5.4,.24,4.4,"#fffaf0",0,3.65,-.3,.02),Lt(Tt(new ie(1.9,1.9,1.2,20,1,!1,-Pi,Math.PI).rotateX(-Pi),"#3f86c4",.08),0,3.75,.6),ke(1.25,1.3,.8,18,"#fbf7ee",0,4.3,-1),as(1.32,0,4.7,-1));for(let X=0;X<4;X++)dt(yt(4.6-X*.1,.14,.5,"#e9dfcd",0,.42-X*.13,2.1+X*.4,.02));for(let X of[-2.3,-1.5,-.8,.8,1.5,2.3])dt(ke(.13,.16,3.2,9,"#fff",X,1.95,1.75));for(let X=-5;X<=5;X+=1)Math.abs(X)>2.6&&(dt(ke(.1,.12,2.4,8,"#fff",X,1.35,.75)),lt.push(Ze(.5,1.2,X,1.4,.53)));dt(Tt(Ze(1,1.9,0,1.2,1.22),"#7a4a26"));for(let X of[-1,1])lt.push(Ze(.55,1.4,X*1.15,1.9,1.22),Ze(.55,1.4,X*1.95,1.9,1.22));let vt=X=>Lt(X,-12.4,0,L,0,Pi*.5);y(C,ct.map(vt)),E(C).push(...lt.map(vt)),y(C,[ke(2.7,2.7,.06,26,"#e6d6b8",-7.6,.05,L+4.6)]),et(-7.6,L+4.6,1.4);for(let X of[-1,1])y(C,[...xn(-10-X*1.4,0,L+11+X*2.2,.6),...xn(-14,0,L+9+X*3.4,.8)]);y(C,[yt(.08,3.6,.08,"#eee",-9.6,1.8,L+7.4)])}{let C=_,L=-C*r,ct=[],lt=[],dt=(...ht)=>ct.push(...ht),vt="#f3ead8";dt(yt(8,3.2,7,vt,0,1.6,0,.02),yt(8.3,.22,7.3,"#fffaf0",0,3.25,0,.02),yt(5.4,1.2,5.4,vt,0,3.8,0,.02),ke(2.35,2.45,.9,24,vt,0,4.8,0),as(2.5,0,5.2,0),yt(2.6,4,.8,"#fbf5e8",0,2,3.6,.02));for(let ht of[-1,1])for(let pt of[-1,1]){dt(ke(.75,.8,.5,14,vt,ht*2.9,3.55,pt*2.5),as(.8,ht*2.9,3.8,pt*2.5));let Et=ht*4.9,wt=pt*4.2,ee=pt>0?9.6:8.4;for(let Bt=0;Bt<8;Bt++)dt(yt(1.15-Bt*.055,ee/8,1.15-Bt*.055,Bt%2?"#efe2ca":"#e6d6b8",Et,(Bt+.5)*ee/8,wt,.03));dt(yt(1.05,.16,1.05,"#fffaf0",Et,ee*.72,wt),yt(1,.16,1,"#fffaf0",Et,ee*.9,wt));for(let Bt=0;Bt<4;Bt++)dt(yt(.78-Bt*.18,.22,.78-Bt*.18,"#8a6f45",Et,ee+.1+Bt*.2,wt));dt(Lt(Tt(new ze(.07,.6,6),Lh),Et,ee+1.1,wt));for(let Bt of[.3,.55,.8])lt.push(Ze(.2,.55,Et,ee*Bt,wt+.6-Bt*.22))}lt.push(Ze(1.2,2.7,0,1.5,4.02));for(let ht of[-3.2,-2.2,2.2,3.2])lt.push(Ze(.5,1.5,ht,1.7,3.52));for(let ht of[-1.6,-.8,0,.8,1.6])lt.push(Ze(.3,.6,ht,4.8,Math.sqrt(2.45**2-ht*ht)+.01));for(let ht of[-1,1])for(let pt=-2.6;pt<3;pt+=1.3)lt.push(Ze(.5,1.5,ht*4.02,1.7,pt,ht>0?"r":"l"));dt(Lt(Tt(new Yn(.2,.05,5,12,4.4),Lh),0,9.4,0,0,0,-.65));let X=ht=>Lt(ht,13.4,0,L,0,-Pi*.42);y(C,[...ct.map(X),ke(8.4,8.4,.05,30,"#eadfc9",13.4,.03,L)]),E(C).push(...lt.map(X));for(let ht of[-1,1])F(C-.35+ht*.22,1,7.2);for(let ht=0;ht<7;ht++){let pt=C-D(1.8,.95);y(pt,An(D(16,8),0,-pt*r,D(.6,.4),Qt(Gl)))}}let z=-(s+.92)*r;y(s+.6,[ke(7.4,7.4,.06,36,"#e6d8bf",0,.045,z+1),ke(5.4,5.4,.05,36,"#cf8f62",0,.08,z+1),ke(4.8,4.8,.05,36,"#efe4cf",0,.1,z+1)]);for(let C of[-1,1]){et(C*5.6,z+4.6,1.1);for(let[L,ct]of[[7.6,2],[7.2,-3],[4.6,-6.5]])y(s+.8,An(C*L,0,z+ct,.8,Qt(Gl)));F(s+.45,C,C*3.6),F(s+1.1,C,C*5.8)}let Q=Ue({vertexColors:!0,emissive:"#ff7a1c",emissiveIntensity:0}),W=new he,B=[yt(6,.35,6,"#d8c8ab",0,.17,0),yt(5.2,.35,5.2,"#e6d8bf",0,.5,0)],Y=[],K=17,tt=C=>1.95-(C-.6)/K*.72;for(let C=0;C<24;C++){let L=.6+C*K/24,ct=tt(L)*2;B.push(yt(ct,K/24,ct,Qt(["#d2a874","#c99d68","#dab484","#c79a63"]),0,L+K/48,0,.05))}B.push(yt(3.1,.3,3.1,"#fff0d2",0,14.6,0,.01),yt(2.95,.3,2.95,"#e9d3ab",0,14.32,0,.01));for(let C=0;C<8;C++)B.push(yt(2.75-C*.33,.36,2.75-C*.33,C%2?"#54331f":"#694328",0,K+.78+C*.34,0,.03));B.push(Lt(Tt(new ze(.14,.6,4),"#efe3cf"),0,K+3.6,0),Tt(Ze(1.15,2.1,0,1.7,1.93),"#6b4328"));for(let C of["n","r","l"]){let L=(ct,lt,dt)=>{let vt=tt(dt-lt/2)+.01;Y.push(Ze(ct,lt,C==="n"?0:C==="r"?vt:-vt,dt,C==="n"?vt:0,C))};for(let ct of[4.4,6.4,8.4,10.4,12.4])L(.36,.85,ct);L(1.05,1.5,16)}let k=(C,L)=>{let ct=new $t(C,L);return ct.frustumCulled=!1,W.add(ct),ct},Z=k(l(B),Q);Z.castShadow=!0,k(l(Y),S),k(Lt(Tt(new ie(.045,.045,3,6),"#eee"),0,0,0),h).position.y=K+4.6;let bt=k(new $e(2.4,1.5,8,2),Ue({color:"#fff",map:Co(),side:Oe,emissive:"#fff",emissiveIntensity:.12}));bt.position.set(1.22,K+5.3,0),k(new $e(26,34),new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:{uB:dn,a:c.nacht},vertexShader:"varying vec2 u;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;uniform float a;void main(){float d=length((u-.5)*2.);gl_FragColor=vec4(1.,.5,.16,a*.5*pow(max(0.,1.-d),2.));
#include <colorspace_fragment>
}`})).position.set(0,9,-2.4),t.add(W),v.forEach((C,L)=>{let ct=d+(L+.5)*u;C.length&&a(o(l(C)),ct,u/2+.3),p[L].length&&a(o(l(p[L]),S,!1),ct,u/2+.3)});{let C=new Ie;C.setAttribute("position",new ve(new Float32Array(w.flat()),3));let L=new zn(C,new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:{uB:dn,h:c.h,a:c.nacht},vertexShader:"uniform float h;uniform vec2 uB;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=smoothstep(95.,40.,-m.z);m.y-=uB.y*m.z*m.z;gl_Position=projectionMatrix*m;gl_PointSize=2.6*h/max(.1,-m.z);}",fragmentShader:"uniform float a;varying float f;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.76,.36,a*f*.62*pow(max(0.,1.-d),2.));}"}));L.frustumCulled=!1,t.add(L)}return{fahne:bt,step(C,L,ct,lt){let dt=_e(lt);c.nacht.value=dt,S.color.lerpColors(g,M,dt),Q.emissiveIntensity=dt*.42;let vt=Math.max(z,ct-78),X=_e((ct-z-30)/48);W.position.set(0,0,vt),W.scale.setScalar(Kt(.75,.66,X));for(let ht=0;ht<P.length;ht++)P[ht].visible&&(P[ht].scale.y=1+.16*Math.sin(L*5+ht)+.07*Math.sin(L*13+ht*2))}}},W_=pn(new tn({color:"#d9f3ff",transparent:!0,opacity:.72}));var nd=(i,t,e)=>{let n=_e((e-i)/(t-i));return n*n*(3-2*n)},Ro=["#b06fc4","#c98bd8","#9a5bb5","#d9a3e0"],id=["#fff","#ffd84d","#ff8fb0"],Li=9,sd=4.49,rd=(i,t,e)=>{let n=a=>e(a)+10.6*Math.tanh(6*Math.sin((a-sd)*Math.PI/Li)),s=a=>(n(a+.02)-n(a-.02))/.04/t,r=(a,l)=>Math.abs(a-n(l))/Math.hypot(1,s(l)),o=[-90,-70,-54,-42,-34,-28,-24,-20.5,-18];for(let a=-16;a<=16;a+=1.15)o.push(a);return o.push(18,20.5,24,28,34,42,54,70,90),{X:o,mitte:n,steil:s,abstand:r,boden(a,l){let c=-l/t,h=.5+.5*Math.sin(a*.9+l*.7)*Math.cos(l*.43-a*.3),f=.5+.5*Math.sin(l*.045+(a>0?1:4))*Math.cos(a*.05+l*.021),u=Math.max(0,Math.abs(a)-15),d=u**1.22*(.1+.2*f)+(Math.abs(a-e(c))>3.2?h*.22:0);return Kt(-1.5,d,nd(1.9,3.9,r(a,c)))},farbe(a,l){let c=-l/t;return r(a,c)<3.3?"r":Math.sin(a*.21+l*.08)+Math.sin(l*.17-a*.13)+D(.35,-.35)>1.05?"a":"g"}}},od=(i,t,e,n)=>{if(t||!(i%3))return[n,6.3];if(i%3===1){for(let s=0;s<4;s++)n.push(yt(2.05-s*.03,.42,1.6-s*.03,Qt(["#c4ab8e","#b59c7e","#cdb798"]),0,.66+s*.42,-.1,.05));for(let s of[-1,1])n.push(Lt(Tt(new $e(2.5,1.25),"#6fa83e",.1),0,2.47,-.1+s*.5,-Math.PI/2+s*.5),Lt(Tt(new $e(2.5,1.25),"#7a5636",.05),0,2.42,-.1+s*.5,Math.PI/2+s*.5));n.push(Lt(Tt(new ie(.02,.98,.62,4,1).rotateY(Math.PI/4).scale(1.4,1,1.02),"#b59c7e",.05),0,2.42,-.1),yt(.52,1,.08,"#5f3c25",-.35,.98,.72),yt(.72,.12,.14,"#8f7a66",-.35,1.54,.72),yt(.16,.7,.16,"#a08a74",.7,2.95,-.35));for(let s=0;s<7;s++)n.push(Lt(Tt(new an(.07,0),Qt([...Ro,...id])),D(1,-1),2.62,D(.3,0)));return e.push(yt(.36,.36,.06,"#fff",.5,1.2,.74),yt(.06,.32,.32,"#fff",1.03,1.2,-.1),yt(.06,.32,.32,"#fff",-1.03,1.2,-.1)),[n,3.6]}for(let s of[-.95,.95])for(let r of[-.75,.7])n.push(yt(.13,2.1,.13,"#7a5230",s,1.45,r));for(let s of[-1,1])n.push(Lt(Tt(new $e(2.5,1.2),"#c99a4a",.08),0,2.75,s*.48,-Math.PI/2+s*.55),Lt(Tt(new $e(2.5,1.2),"#8a5f36",.05),0,2.7,s*.48,Math.PI/2+s*.55));n.push(Lt(Tt(ri(new Ce(.82,9,6,0,Je,0,Math.PI/2),.08),"#e3bd55",.08),0,.45,-.1,0,0,0,1.05));for(let s of[.8,1.15])n.push(yt(1.9,.08,.07,"#8a5f36",0,s,.72));return e.push(Lt(new an(.15,1),.72,2.1,.86)),n.push(yt(.03,.3,.03,"#3b2a1c",.72,2.35,.86)),[n,3.75]},ad=i=>{let{S:t,px:e,bay:n,END:s,DZ:r,N:o,tx:a,mesh:l,keep:c,flat:h,vm:f,FL:u,hgt:d,tor:m}=i,v=1.5,p=-3,x=Math.ceil((s+11-p)/v),y=Array.from({length:x},()=>[]),E=Array.from({length:x},()=>[]),w=C=>_e(Math.floor((C-p)/v),0,x-1),P=(C,L)=>y[w(C)].push(...L),S=(C,L)=>d(C,-L*r),g={uB:dn,t:{value:0},f:{value:t.fog.color}},M=[],A=[];{let L=lt=>{let dt=u.mitte(lt),vt=u.steil(lt),X=Math.hypot(1,vt);return[dt,-lt*r,1/X,vt/X]},ct=0;for(let lt=p*12;lt<(s+10.5)*12;lt++){let dt=L(lt/12),vt=L((lt+1)/12),X=ct+Math.hypot(vt[0]-dt[0],vt[1]-dt[1]),ht=[[dt,-1,ct],[dt,1,ct],[vt,-1,X],[vt,1,X]];ct=X;for(let pt of[0,1,2,1,3,2]){let[Et,wt,ee]=ht[pt];M.push(Et[0]+wt*3.3*Et[2],-.45,Et[1]+wt*3.3*Et[3]),A.push(wt,ee)}}}{let C=new Ie;C.setAttribute("position",new ve(new Float32Array(M),3)),C.setAttribute("uv",new ve(new Float32Array(A),2));let L=new $t(C,new He({uniforms:g,side:Oe,vertexShader:"varying vec2 u;varying float d;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;m.y-=uB.y*m.z*m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;varying float d;uniform float t;uniform vec3 f;
void main(){float a=abs(u.x),w=sin(u.y*1.9+t*2.6+sin(u.x*5.+u.y*.6)*1.3),q=sin(u.y*4.3+t*3.7+sin(u.x*9.-u.y)*1.6);vec3 c=mix(vec3(.05,.42,.62),vec3(.24,.72,.82),smoothstep(.1,.85,a)+w*.08);
c=mix(c,vec3(.93,1.,1.),step(.93,w*.55+q*.5)*.8);c=mix(c,vec3(.95,1.,1.),smoothstep(.62,.72,a+.05*w+.03*q)*.55);gl_FragColor=vec4(mix(c,f,smoothstep(48.,120.,d)),1.);
#include <colorspace_fragment>
}`}));L.frustumCulled=!1,t.add(L)}let _=[];for(let C=sd;C<s;C+=Li){_.push(C);let L=[],ct=dt=>-Math.atan2(e(dt+.02)-e(dt-.02),.04*r),lt=(dt,vt)=>[e(dt)+Math.cos(ct(dt))*vt,-dt*r-Math.sin(ct(dt))*vt];for(let dt=-10;dt<=10;dt++){let vt=C+dt*.031;L.push(yt(3.3,.13,.35,Qt(["#a9743f","#9a6837","#b8834b"]),e(vt),.02,-vt*r,.05,ct(vt)))}for(let dt of[-1,1]){for(let vt=-3;vt<=3;vt++){let X=C+vt*.1,[ht,pt]=lt(X,dt*1.58);if(L.push(yt(.17,1.15,.17,"#7a4f2b",ht,.55,pt,.05,ct(X))),vt<3){let Et=X+.05,[wt,ee]=lt(Et,dt*1.58);for(let Bt of[.62,1.02])L.push(yt(.09,.1,1.24,"#8d5e34",wt,Bt,ee,.05,ct(Et)))}}for(let vt of[-.28,.28]){let[X,ht]=lt(C+vt,dt*1.35);L.push(ln(X,-.2,ht,.75,"#a39c90"),ln(X+dt*.5,-.3,ht+.4,.55,"#b1a99b"))}for(let vt of[-.1,.1]){let[X,ht]=lt(C+vt,dt*1.1);L.push(yt(.55,1.7,.55,"#a39c90",X,-.9,ht,.05))}}P(C,L)}let R=C=>u.mitte(Math.round(C/Li)*Li)>0?-1:1,O=C=>_.some(L=>Math.abs(L-C)<.75),I=(C,L,ct)=>{if(u.abstand(C,L)<ct+2.9||Math.abs(C-e(L))<ct+1.4||n(L,Math.sign(C-e(L)),Math.abs(C-e(L))))return!1;let lt=Math.round(L);return!(lt>=0&&lt<o&&Math.abs(L-lt)<.32&&Math.abs(C-a(lt))<2.6+ct)},F=(C,L)=>C*R(L)>4.8&&C*R(L)<17&&!O(L);for(let C=-2.8;C<s;C+=.16)for(let L of[-1,1]){Math.random()<.55&&!n(C,L,0)&&u.abstand(e(C)+L*1.3,C)>3.6&&P(C,[ln(e(C)+L*D(1.36,1.22),.06,-C*r+D(.2,-.2),D(.17,.09),"#b7aea0")]);let ct=u.mitte(C)+L*D(3.5,2.7)*Math.hypot(1,u.steil(C));Math.abs(ct-e(C))>2&&Math.random()<.75&&P(C,[ln(ct,-.45+D(.15),-C*r,D(.5,.16),Qt(["#a9a59c","#c1b8a6","#8f8f8d"]))])}let G=(C,L,ct)=>Lt(Tt(new no(D(.17,.1)),ct,.08),C,S(C,L)+D(.24,.12),-L*r),et=(C,L)=>Lt(Tt(new ze(.09,D(.6,.3),3),Qt(["#6fa23c","#86b84a","#b9b04f"]),.1),C,S(C,L)+.14,-L*r,D(.25,-.25),D(3),D(.25,-.25));for(let C=0;C<s*17;C++){let L=D(s+5,-2.8),ct=D(1,-1)**3*13+D(5,-5),lt=Math.random()<.6?Ro:id,dt=Qt(lt);for(let vt=0;vt<8;vt++){let X=ct+D(1.2,-1.2),ht=L+D(.1,-.1);u.abstand(X,ht)>3.5&&Math.abs(X-e(ht))>1.5&&P(ht,[vt%3?G(X,ht,lt===Ro?Qt(Ro):dt):et(X,ht)])}}let z=C=>E[w(C)];for(let C=0;C<s*16;C++){let L=D(s+9,-2.8),ct=Math.random(),lt=ct<.4,dt=Math.random()<.5?-1:1,vt=lt?u.mitte(L)+dt*D(8,4.4)*Math.hypot(1,u.steil(L)):dt*D(46,16.5),X=Math.abs(vt);if(!I(vt,L,1.2)||F(vt,L)||L>s-.7&&X<10)continue;let ht=S(vt,L)-.08,pt=-L*r,Et=Math.random();P(L,Et<.34?An(vt,ht,pt,D(.95,.55),Qt(["#6fae48","#8cc152","#5b9a44","#b7c65a"])):Et<.5&&!lt?xn(vt,ht,pt,D(1.15,.7)):Et<.72?[0,1,2].map(wt=>Lt(Tt(ri(new an(D(.6,.35),1),.1),Qt(Ro),.1),vt+D(.8,-.8),ht+.22,pt+D(.8,-.8),0,0,0,1)):Et<.82&&!lt?Ii(vt,ht+.05,pt,D(6)):Et<.88&&!lt?[Lt(Tt(ri(new Ce(1.1,9,6,0,Je,0,Math.PI/2).scale(1,1.5,1),.1),"#dfb74e",.07),vt,ht,pt)]:[ln(vt,ht+.15,pt,D(.7,.3),"#a39c90")])}for(let C=1;C<s+9;C+=D(4.4,2.8)){let L=Math.random()<.5?-1:1,ct=L*D(33,23),lt=-C*r,dt=S(ct,C)-.3,vt=z(C);Math.random()<.6?P(C,[...wn(ct,dt,lt,D(.75,.6),D(.3,-.3),vt),...wn(ct+L*5,S(ct+L*5,C+.2)-.3,lt-2.4,D(.6,.45),D(.3,-.3),vt)]):P(C,[...Ms(ct,dt,lt,-L*.5,vt),...Ii(ct-L*4,S(ct-L*4,C),lt+1,D(6)),...Ii(ct-L*5,S(ct-L*5,C),lt-1,D(6))])}let Q=[["#a9602f","#3a2118"],["#5b3420","#241510"],["#e9e2d4","#b9ab98"],["#c98f4e","#f0e0bd"],["#3b322e","#1c1614"],["#b9b4ad","#6f6a66"]],W=Q.map(([C,L],ct)=>{let lt=Eo(null,{COAT:C,DARK:L,wild:!0});lt.step(.02,ct%2?16:2+ct,0,0),lt.g.updateMatrixWorld(!0);let dt=[];return lt.g.traverse(vt=>{vt.isMesh&&dt.push(vt.geometry.clone().applyMatrix4(vt.matrixWorld))}),lt.g.traverse(vt=>{var X;return(X=vt.geometry)==null?void 0:X.dispose()}),h(dt)}),B=(C,L)=>P(L,[Lt(W[Math.random()*W.length|0].clone(),C,S(C,L)+.02,-L*r,0,D(Je),0,D(1.12,.95))]);for(let C=0;C*Li<s+4;C++){let L=R(C*Li);for(let ct=0;ct<4;ct++)B(L*D(14.2,12),C*Li+D(3,-3));for(let ct=0;ct<4;ct++)B(L*D(22,17.5),C*Li+D(3.4,-3.4))}for(let[C,L,ct]of m?[[-9.2,1.05,.72],[-5.6,1.7,.95],[4.4,1.8,.9],[8.8,1.2,.8],[-13,1.5,.6]]:[[-5.4,1.15,.72],[-1.6,1.5,.95],[2.6,1.3,.8],[6.4,1.65,.68],[-8.8,1.75,.6]])P(s+L,wn(C,S(C,s+L)-.15,-(s+L)*r,ct,D(.2,-.2),z(s+L)));for(let[C,L]of m?[[11.4,.75],[-11.5,.7]]:[[4.8,.95],[-3.6,.95]])P(s+L,Ms(C,S(C,s+L)-.1,-(s+L)*r,D(.2,-.2),z(s+L)));let Y=new he,K=new $t(new ie(.06,.09,8,7),Ue({color:"#eee"})),tt=new $t(new $e(2.4,1.5,8,2),Ue({color:"#fff",map:Co(),side:Oe,emissive:"#fff",emissiveIntensity:.12}));K.position.y=4,tt.position.set(1.24,7.2,0),Y.add(K,tt),Y.position.set(m?e(s)+6.9:.6,0,-(s+(m?.5:.8))*r),Y.children.forEach(C=>{C.frustumCulled=!1,C.castShadow=!0}),t.add(Y);let k=pn(new tn({color:"#ffd98a"}));y.forEach((C,L)=>{let ct=p+(L+.5)*v;C.length&&c(l(h(C)),ct,v/2+.3),E[L].length&&c(l(h(E[L]),k,!1),ct,v/2+.3)});let Z=new qr(.95,14).rotateX(-Math.PI/2),bt=pn(new tn({color:"#1d3a10",transparent:!0,opacity:.26,depthWrite:!1})),kt=[0,1].map(C=>({r:C,j:null,w:D(Je),v:1,t0:D(20),l:[0,1,2,3,4].map(L=>{let[ct,lt]=Q[(L+C*3)%Q.length],dt=Eo(null,{COAT:ct,DARK:lt,wild:!0}),vt=L===4?.68:D(1.12,1);dt.g.scale.setScalar(vt),dt.g.traverse(ht=>{ht.castShadow=!1});let X=new $t(Z,bt);return X.frustumCulled=!1,X.scale.set(.62*vt,1,1.05*vt),t.add(dt.g,dt.dust,X),{...dt,o:X,s:vt,off:L*.16+L%2*.03,rad:[0,.9,-.7,.6,-.2][L],x:0,z:0}})}));return{fahne:tt,step(C,L,ct){g.t.value=ct;for(let lt of kt){let dt=Math.round((C+2.5)/Li);(dt&1)!==lt.r&&(dt+=(C+2.5)/Li>dt?1:-1),dt=Math.max(lt.r,dt);let vt=dt!==lt.j;lt.j=dt;let X=dt*Li,ht=R(X),pt=X+2.6>C-1.4&&X-2.6<C+7,Et=nd(-.75,-.35,Math.sin((ct+lt.t0)*.3));lt.v=Et,lt.w+=L*Et*.52;for(let wt of lt.l){if(wt.g.visible=wt.dust.visible=wt.o.visible=pt,!pt)continue;let ee=(lt.w-wt.off)*ht,Bt=Le=>[ht*8+Math.cos(Le)*(1.9+wt.rad),-X*r+Math.sin(Le)*(18+wt.rad*2)],[ce,ge]=Bt(ee),[ye,q]=Bt(ee+.02*ht),Re=d(ce,ge),xe=vt?0:Math.min(1,Math.hypot(ce-wt.x,ge-wt.z));wt.x=ce,wt.z=ge,wt.g.position.set(ce,Re+.03,ge),wt.g.rotation.y=Math.atan2(ce-ye,ge-q),wt.o.position.set(ce,Re+.07,ge),wt.o.rotation.y=wt.g.rotation.y,wt.step(L,ct+wt.off*60,Et,xe/wt.s)}}}}};var br=Math.PI/2,ks="#f6faff",Uh=["#b5523c","#a84a36","#c26548"],cd=["#f0dfc0","#e7c9a0","#dfe6ea","#f3d9b8","#cfdccb"],hd=["#8f2f2a","#2f6b4a","#2f5d8c","#7a4632"],X_=["#ff5a4d","#ffd24a","#5fd46a","#58a8ff"],q_=["#d8323f","#2f7f4f","#2f6fc0","#e8a53a"],ld=(i,t,e,n,s,r,o)=>{let a=new qn;return i.forEach(([l,c],h)=>h?a.lineTo(l,c):a.moveTo(l,c)),Lt(Tt(new Jn(a,{depth:t,bevelEnabled:!1}),e,n),s,r,o-t/2)},Nh=(i,t,e,n,s,r,o)=>[ld([[-i/2,0],[i/2,0],[0,t]],e,n,.04,s,r,o),ld([[-i*.43,t*.14],[-i*.41,t*.14+.24],[0,t+.24],[i*.41,t*.14+.24],[i*.43,t*.14],[0,t]],e+.08,ks,.015,s,r,o)],ai=(i,t,e,n,s,r=.14)=>yt(i,r,t,ks,e,n,s,.015),Hl=(i,t,e,n,s,r,o)=>{let a=1.1+s*1.45,l=Qt(Math.random()<.45?Uh:cd),c=[yt(e,a,n,l,0,a/2,0,.03),yt(e+.06,.5,n+.06,"#8b7f78",0,.25,0,.04),...Nh(e+.7,e*.36,n+.7,Qt(hd),0,a,0),yt(.5,1.5,.5,"#9a5a44",e*.24,a+e*.27,-n*.2,.05),ai(.6,.6,e*.24,a+e*.27+.8,-n*.2)],h=[];for(let u=0;u<s;u++){let d=1.35+u*1.45;for(let m of e>4.2?[-1.35,0,1.35]:[-.95,.95])!u&&m===0||(c.push(yt(.78,.98,.05,"#fffdf6",m,d,n/2+.02,.01),ai(.82,.18,m,d-.5,n/2+.08,.09)),(Math.random()<.78?h:c).push(oi(.56,.76,m,d,n/2+.06)));for(let m of[-1,1])for(let v of[-n*.25,n*.25])h.push(oi(.56,.76,m*(e/2+.02),d,v,m>0?"r":"l"))}c.push(yt(.8,1.5,.1,"#5f3c25",0,.85,n/2+.03)),e<=4.2&&c.push(ai(1.1,.5,0,1.72,n/2+.2,.1));let f=u=>Lt(u,i,0,t,0,r);return o.push(...h.map(f)),c.map(u=>f(u.attributes.color?u:Tt(u,"#5d7fa3",.05)))},Y_=(i,t,e,n)=>{let s=[yt(.3,1.35,e,Qt(Uh),i,.67,t,.05),ai(.46,e+.06,i,1.42,t)];for(let o=0;o<=2;o++)s.push(yt(.46,1.75,.46,"#d9c3a4",i,.87,t+(o-1)*e/2,.04),ai(.56,.56,i,1.82,t+(o-1)*e/2));let r=Qt(["#2f6b4a","#2f5d8c","#5a4030"]);s.push(yt(.36,1.5,1.9,r,i-n*.02,.8,t+e*.25,.03));for(let o=-2;o<=2;o++)s.push(Lt(Tt(new ze(.09,.3,4),"#e8b53a"),i-n*.02,1.68,t+e*.25+o*.38));for(let o of[.5,1.1])s.push(yt(.4,.07,1.7,"#e8b53a",i-n*.02,o,t+e*.25,.02));return s},Z_=(i,t,e)=>{let n=Qt(q_),s=[yt(2.4,.8,1,"#9a6a3f",0,.4,0,.06),ai(2.6,.5,0,2.62,-.45)];for(let r of[-1.15,1.15])for(let o of[-.55,.6])s.push(yt(.09,2.3,.09,"#6b4a2d",r,1.15,o));for(let r=0;r<6;r++)s.push(Lt(Tt(new me(.42,.05,1.6),r%2?"#fff8ec":n,.02),-1.05+r*.42,2.4,.1,.26));for(let r=0;r<3;r++){let o=Qt(["#e2532f","#f2b632","#7fae3a","#c23a3a"]);s.push(yt(.66,.18,.7,"#c79a5e",-.8+r*.8,.88,.05,.05));for(let a=0;a<5;a++)s.push(Lt(Tt(new Ce(.12,6,4),o,.08),-.98+r*.8+a%3*.18,1.02,-.08+(a>2?.26:0)))}return s.map(r=>Lt(r,i,0,t,0,e))},ud=(i,t,e)=>{let n=t?2.2:1.45,s=[ke(n,n+.12,.26,t?28:20,"#aeb6c4",0,.13,0),ke(n-.1,n-.02,.12,t?28:20,ks,0,.3,0,.01)];if(t){s.push(yt(3.1,2,1.7,"#b5523c",0,1.34,-.25,.04),yt(3.25,.14,1.85,"#f3e8d6",0,2.36,-.25,.02),yt(1.1,3.6,1.2,"#c26548",0,2.1,0,.04),yt(1.3,.16,1.4,"#f3e8d6",0,3.9,0,.02));for(let l of[-1,1]){s.push(...Nh(1.35,.6,1.85,"#2f6b4a",l*1.03,2.42,-.25));for(let c of[1,1.85])e.push(Ze(.36,.6,l*1.05,c,.62),oi(.4,.55,l*1.57,c,-.25,l>0?"r":"l"))}return s.push(Lt(Tt(new ze(.98,1.3,4).rotateY(Math.PI/4),"#2f6b4a",.04),0,4.6,0),Lt(Tt(new ze(.62,.85,4).rotateY(Math.PI/4),ks,.01),0,4.9,0),Lt(Tt(new ie(.4,.4,.08,20).rotateX(br),"#fffdf6",.01),0,3.25,.63),yt(.05,.28,.05,"#2b2430",0,3.36,.7),yt(.2,.05,.05,"#2b2430",.09,3.25,.7),Tt(Ze(.56,1.05,0,.9,.6),"#5f3c25")),e.push(Ze(.3,.6,0,2.25,.62)),[s,5.3]}let r=i%3,o=r===1?Uh:cd,a=r===1?2.7:1.9;s.push(yt(1.9,a,1.5,o[i%o.length],0,.36+a/2,-.1,.03),yt(1.98,.3,1.58,"#8b7f78",0,.5,-.1,.03),...Nh(2.35,1.05,1.95,hd[i%4],0,.36+a,-.1),yt(.28,.9,.28,"#9a5a44",.55,1.2+a,-.4,.05),ai(.36,.36,.55,1.7+a,-.4,.1),Tt(Ze(.5,1,-.45,.9,.66),"#5f3c25")),e.push(oi(.6,.62,.42,1.15,.67),oi(.24,.3,0,.7+a,.89));for(let l of[-1,1])for(let c=1.15;c<a;c+=1.05)e.push(oi(.4,.55,l*.96,c,-.1,l>0?"r":"l"));if(r===1)for(let l of[-.5,.5])e.push(oi(.42,.6,l,2.3,.67));if(r===0){for(let l=0;l<5;l++)s.push(Lt(Tt(new me(.4,.05,.6),l%2?"#fff8ec":"#d8323f",.02),-.8+l*.4,1.72,.88,.35));for(let l=0;l<3;l++)s.push(Lt(Tt(new Ce(.13,8,5).scale(1.3,.7,1),"#c98a45",.05),.2+l*.22,.86,.86));s.push(yt(.8,.1,.3,"#7a5230",.42,.76,.84))}return r===2&&s.push(ke(.2,.24,.34,10,"#d79a1e",.95,.56,.85),ke(.1,.2,.16,10,"#e8b53a",.95,.8,.85),yt(1,.08,.5,"#7a5230",.75,.42,.9)),[s,r===1?4.9:4.1]},fd=i=>{let{S:t,px:e,END:n,DZ:s,mesh:r,keep:o,flat:a,su:l,vm:c,ribbon:h}=i,f=1.5,u=-3,d=Math.ceil((n+9-u)/f),m=Array.from({length:d},()=>[]),v=Array.from({length:d},()=>[]),p=Array.from({length:d},()=>[]),x=B=>_e(Math.floor((B-u)/f),0,d-1),y=(B,Y)=>m[x(B)].push(...Y),E=B=>v[x(B)],w=[],P=pn(new tn({color:"#fff"})),S=new Gt("#7f9fbd"),g=new Gt("#ffd58a");r(h(4.4,.02,u,n+.6,10,["#dfe7f1","#d6e0ec","#e8eef6"]),c,!1),r(h(1.5,.05,u,n+.75,10,["#b9c0cc","#c3cad5","#b0b8c5"]),c,!1);for(let B of[-1,1])r(h(.16,.065,u,n+.7,10,["#9aa3b2","#a4adbb"],B*.85),c,!1);let M=n*.27,A=Math.floor(n*.47)+.5,_=n*.7,R=(B,Y,K)=>!(Y<A+.42&&K>A-.42||Y<M+.62&&K>M-.62||B>0&&K>_-1.5&&Y<_+.8||K>n-1);for(let B=u;B<n+.4;B+=.11)for(let Y of[-1,1])Math.abs(B-A)>.3&&Math.random()<.85&&y(B,[Lt(Tt(new Ce(1,6,4),Qt([ks,"#e9f0f8"]),.02).scale(D(.75,.45),D(.36,.2),D(1,.6)),e(B)+Y*D(4.9,4.5),.04,-B*s)]);for(let B of[-1,1]){for(let Y=u;Y<n;){let K=D(8.4,6.4),tt=Y,k=Y+K/s,Z=(tt+k)/2;if(!R(B,tt,k)){Y+=.08;continue}let bt=B*6.3,kt=-Z*s;y(Z,Y_(bt,kt,K-.5,B));let C=Math.random()<.4?2:1;y(Z,Hl(B*(9.6+D(.6)),kt-D(.8),D(5.2,3.8),4.6,C,-B*br,E(Z))),Math.random()<.8&&y(Z,An(B*7.6,0,kt+K*.38,D(.62,.45),"#fff")),Y=k+.04}for(let Y=u;Y<n+8;Y+=D(.72,.55)){if(Math.abs(Y-A)<.45||B>0&&Y>_-1.7&&Y<_+.9)continue;let K=B*D(Y>n-1?20:19,Y>n-1?17:16);y(Y,Hl(K,-Y*s,D(5.4,4),5,Math.random()<.5?2:1,-B*br,E(Y))),Math.random()<.7&&y(Y,Hl(K+B*8.5,-Y*s+D(2,-2),5,5,2,-B*br,E(Y))),Math.random()<.6&&y(Y,xn(K-B*4.4,0,-Y*s+D(3,-3),D(1,.6)))}}for(let B=n+3;B<n+8;B+=.7)for(let Y of[-9,0,9])y(B,Hl(Y+D(2,-2),-B*s,5,5,Math.random()<.5?2:1,0,E(B)));for(let[B,Y]of[[-15,n+2.4],[14,n+3.1]])y(Y,wn(B,0,-Y*s,.85,.2,E(Y)));for(let B=-1.6;B<n-1;B+=D(1.9,1.2)){let Y=Math.random()<.5?-1:1;if(!R(Y,B-.1,B+.1)||Math.abs(B-Math.round(B))<.34)continue;let K=e(B)+Y*3.5,tt=-B*s;y(B,[...Dh(K,tt,D(.08,-.08),Qt(["#d8323f","#f3f3f0","#2f6fc0","#5a6270"])),ai(.74,.9,K,.98,tt,.1)])}let O=(B,Y,K=e(B)+Y*4.1)=>{let tt=-B*s;y(B,[ke(.05,.09,3.4,6,"#3a4456",K,1.7,tt),yt(.5,.06,.06,"#3a4456",K-Y*.2,3.4,tt),Lt(Tt(new ze(.26,.2,8),"#3a4456"),K-Y*.45,3.4,tt),ai(.3,.3,K-Y*.45,3.52,tt,.07)]),E(B).push(Lt(new Ce(.15,8,6),K-Y*.45,3.24,tt)),w.push([K-Y*.45,3.2,tt])};for(let B=-2.5;B<n-.2;B+=1){for(let K of[-1,1])O(B,K);if(Math.abs(B-A)<.1)continue;let Y=-B*s;for(let K=0;K<=22;K++){let tt=K/11-1,k=e(B)+tt*4.1,Z=3.75-1.05*(1-tt*tt)+.75;y(B,[yt(.4,.025,.025,"#3a4456",k,Z+.08,Y)]),p[x(B)].push(Lt(Tt(new Ce(.1,6,4),X_[K%4]),k,Z,Y))}for(let K of[-1,1])y(B,[yt(.07,1.2,.07,"#3a4456",e(B)+K*4.1,4,Y)])}{y(M,[yt(24,.05,13,"#d3dbe6",0,.03,-M*s,.02)]);for(let B of[-1,1])for(let Y of[6.6,10.4])for(let K=-2;K<=2;K++)y(M+K*.21,Z_(B*Y,-(M+K*.21)*s,-B*br));for(let B of[-1,1])for(let Y of[-.55,.55])O(M+Y,B,B*8.4)}{let B=A,Y=-B*s,K=[yt(120,.04,7,"#a9cfe6",0,.045,Y,.02)];for(let k=0;k<46;k++){let Z=D(46,-46);Math.abs(Z)>4.6&&K.push(Lt(Tt(new me(D(3.4,1),.02,.09),"#dff2fb"),Z,.075,Y+D(3,-3),0,D(.5,-.5)))}for(let k of[-1,1])for(let Z=-46;Z<=46;Z+=1.3)Math.abs(Z)>4.3&&(K.push(Lt(Tt(new Ce(1,6,4),ks,.02).scale(1,D(.55,.35),.7),Z,0,Y+k*3.7)),Math.random()<.4&&K.push(...[0,1,2].map(bt=>Lt(Tt(new ie(.02,.03,1,4),"#b99a5e"),Z+bt*.16,.6,Y+k*3.1,0,0,D(.2,-.2)))),Math.random()<.16&&K.push(...An(Z,0,Y+k*4.8,D(.7,.5),"#fff")));let tt="#a7a29c";K.push(yt(8.6,.05,8,"#d9e1eb",e(B),.045,Y,.02),yt(3,.03,8,"#b9c0cc",e(B),.066,Y,.02));for(let k of[-1,1]){K.push(yt(.5,.95,8.2,tt,e(B)+k*4.15,.5,Y,.05),ai(.62,8.3,e(B)+k*4.15,1.04,Y));for(let Z=-2;Z<=2;Z++)K.push(yt(.7,1.25,.6,"#b8b2aa",e(B)+k*4.15,.62,Y+Z*1.95,.05),ai(.78,.68,e(B)+k*4.15,1.32,Y+Z*1.95))}y(B,K)}{let B=_,Y=-B*s,K=[],tt=[],k=(...C)=>K.push(...C),Z="#f4efe4",bt="#2f8a5a";k(yt(6.4,3.2,6,Z,0,1.6,0,.02),yt(6.7,.2,6.3,"#fffdf6",0,3.25,0,.01),ai(6.5,6.1,0,3.4,0),ke(2,2.1,.9,22,Z,0,3.8,0),as(2.1,0,4.2,0,bt),yt(2.2,3.7,.7,"#fffdf6",0,1.85,3.1,.02),ai(2.4,.9,0,3.76,3.1));for(let C of[-1,1])for(let L of[-1,1])k(as(.55,C*2.7,3.4,L*2.5,bt));k(ke(.55,.72,7.2,12,Z,4.4,3.6,2.4),ke(.95,.8,.3,14,"#fffdf6",4.4,7.2,2.4),ke(.42,.42,1.5,12,Z,4.4,8.1,2.4),Lt(Tt(new ze(.62,1.9,12),bt,.04),4.4,9.75,2.4)),tt.push(Ze(1.1,2.4,0,1.4,3.47));for(let C of[-2.6,-1.7,1.7,2.6])tt.push(Ze(.46,1.4,C,1.7,3.02));for(let C of[-1,1])for(let L=-2;L<3;L+=1.3)tt.push(Ze(.46,1.4,C*3.22,1.7,L,C>0?"r":"l"));for(let C of[-1,0,1])tt.push(Ze(.28,.55,C,3.8,Math.sqrt(2.05**2-C*C)+.01));let kt=C=>Lt(C,11.6,0,Y,0,-br*.42);y(B,[...K.map(kt),ke(7.4,7.4,.05,30,"#dbe3ee",11.6,.03,Y)]),E(B).push(...tt.map(kt)),O(B-.45,1,6.6),O(B+.35,1,6.6);for(let C=0;C<5;C++){let L=B-D(1.35,.85);y(L,xn(D(15,8),0,-L*s,D(.8,.5)))}}let I=-(n+1.75)*s,F=11,G=5.2;{let B=n+1.6,Y=[Lt(Tt(new ie(1.8,F,G,22,5),ks,.03),0,G/2-.05,I),ke(8.2,8.2,.05,34,"#d3dbe6",0,.03,-(n+.35)*s)];for(let K=0;K<24;K++){let tt=K/24;Y.push(yt(2.5,.26,.44,K%2?"#c3b9ab":"#b3a899",0,.1+tt*G,I+F-tt*(F-1.8)+.1,.04))}for(let K of[-1,1])for(let tt=0;tt<7;tt++){let k=tt/6;Y.push(yt(.16,.9,.16,"#6f5a48",K*1.45,.5+k*G,I+F-k*(F-1.8))),tt<6&&Y.push(Lt(Tt(new me(.1,.1,1.85),"#8d7460"),K*1.45,.95+(k+1/12)*G,I+F-(k+1/12)*(F-1.8),Math.atan2(G,F-1.8))),tt%2||(E(B).push(Lt(new Ce(.14,8,6),K*1.45,1.08+k*G,I+F-k*(F-1.8))),w.push([K*1.45,1.08+k*G,I+F-k*(F-1.8)]))}for(let K=0;K<26;K++){let tt=K/26*Math.PI*2,k=D(10.4,5.5);if(Math.abs(Math.sin(tt)*k)<2.6&&Math.cos(tt)>0)continue;let Z=G*(F-k)/(F-1.8);Y.push(...K%4?xn(Math.sin(tt)*k,Z-.1,I+Math.cos(tt)*k,D(.8,.5)):[ln(Math.sin(tt)*k,Z,I+Math.cos(tt)*k,D(.6,.3),"#c9d2de")])}Y.push(ke(1.5,1.6,.3,20,"#d8c8ab",0,G+.05,I)),y(B,Y);for(let K of[-1,1])O(n+.45,K,K*3.6)}let et=new he,z=new $t(new ie(.06,.1,6.4,8),Ue({color:"#eee"})),Q=new $t(new $e(2.4,1.5,8,2),Ue({color:"#fff",map:Co(),side:Oe,emissive:"#fff",emissiveIntensity:.16}));z.position.y=3.2,Q.position.set(1.24,5.6,0),et.add(z,Q),et.position.set(0,G+.1,I),et.children.forEach(B=>{B.frustumCulled=!1,B.castShadow=!0}),t.add(et);let W=pn(new tn({vertexColors:!0}));m.forEach((B,Y)=>{let K=u+(Y+.5)*f;B.length&&o(r(a(B)),K,f/2+.3),v[Y].length&&o(r(a(v[Y]),P,!1),K,f/2+.3),p[Y].length&&o(r(a(p[Y]),W,!1),K,f/2+.3)});{let B=new Ie;B.setAttribute("position",new ve(new Float32Array(w.flat()),3));let Y=new zn(B,new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:{uB:dn,h:l.h,a:l.nacht},vertexShader:"uniform float h;uniform vec2 uB;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);f=smoothstep(95.,40.,-m.z);m.y-=uB.y*m.z*m.z;gl_Position=projectionMatrix*m;gl_PointSize=2.4*h/max(.1,-m.z);}",fragmentShader:"uniform float a;varying float f;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.74,.36,a*f*.55*pow(max(0.,1.-d),2.));}"}));Y.frustumCulled=!1,t.add(Y)}return{fahne:Q,step(B,Y,K,tt){let k=_e(tt);l.nacht.value=k,P.color.lerpColors(S,g,k)}}};var nn=12,dd=.0012,cn=(i,t,e)=>{let n=_e((e-i)/(t-i));return n*n*(3-2*n)},Di=i=>Kn(i.map(t=>{let e=t.index?t.toNonIndexed():t;return e.deleteAttribute("uv"),e})),Fh=1.5,gd=2.1,Rn=i=>gd*Math.sin(i*1.25+.5),pd=i=>Rn(i)>0?1:-1,li=i=>Fh*(Math.floor(i)+cn(.22,.78,i-Math.floor(i)));function xd(){let i=new he,t=p=>p,e=Ue({vertexColors:!0}),n={b:t("#6b4426"),d:t("#46290f"),h:t("#d0933f"),y:t("#ffc021",.3),k:t("#1c120a",0),w:t("#8a5a33"),t:t("#efe2c8")},s=(p,x,y,E=0,w=0,P=0,S=1,g=1,M=1)=>{let A=new $t(x);return A.userData=n[y],A.position.set(E,w,P),A.scale.set(S,g,M),p.add(A),A},r=new Ce(.5,14,10),o=new he;i.add(o),s(o,r,"b",0,0,0,.62,1.15,.62),s(o,r,"w",0,.02,.09,.5,1,.5);for(let p=0;p<9;p++)s(o,new ze(.045,.11,4),"b",(p%3-1)*.13,.22-Math.floor(p/3)*.2,.325-Math.abs(p%3-1)*.05).rotation.x=Math.PI;let a=new he;a.position.set(0,.62,.06),o.add(a),s(a,r,"h",0,.06,0,.52,.52,.52),s(a,new ze(.24,.34,9),"h",0,-.14,0);let l=s(a,new ze(.1,.26,8),"y",0,.03,.33);l.rotation.x=1.75,s(a,new ze(.045,.13,6),"k",0,-.045,.43).rotation.x=2.9;let c=new he;c.position.set(0,-.5,-.1),o.add(c);for(let p=-2;p<=2;p++){let x=s(c,new me(.13,.55,.035),p%2?"d":"b",p*.08,-.2,-.05-Math.abs(p)*.01);x.rotation.z=p*.13,s(c,new me(.13,.12,.037),"t",p*.115,-.44+Math.abs(p)*.015,-.052-Math.abs(p)*.01).rotation.z=p*.13}let h=new he;o.add(h);for(let p of[-1,1]){s(h,new ie(.1,.06,.28,7),"b",p*.15,-.6,.08);for(let x=-1;x<=1;x++)s(h,new ze(.035,.2,5),"y",p*.15+x*.06,-.76,.17).rotation.set(1.6,0,-x*.4);s(h,new ie(.035,.035,.14,6),"y",p*.15,-.72,.08)}let f=[-1,1].map(p=>{let x=new he;x.position.set(p*.24,.3,-.06),o.add(x);let y=new he;x.add(y);let E=(w,P,S,g,M,A)=>s(w,new me(M,S,.045),g,p*P,-S/2+A,0);for(let w=0;w<6;w++)E(x,.1+w*.15,.62+.05*Math.sin(w),w%2?"b":"w",.17,.1);s(x,new me(.95,.16,.09),"w",p*.45,.08,.02),y.position.x=p*.92;for(let w=0;w<6;w++){let P=E(y,.06+w*.13,.68-w*.035,w%2?"d":"b",.15,.1);P.rotation.z=p*w*.13,P.position.x+=p*w*.03}return s(y,new me(.7,.13,.08),"b",p*.33,.08,.02).rotation.z=p*.06,{a:x,o:y,s:p}});for(let p of[o,a,c,h,...f.flatMap(x=>[x.a,x.o])]){let x=p.children.filter(E=>E.isMesh),y=new $t(Di(x.map(E=>(E.updateMatrix(),Tt(E.geometry.index?E.geometry.toNonIndexed():E.geometry.clone(),E.userData,.05).applyMatrix4(E.matrix)))),e);y.castShadow=!0,p.remove(...x),p.add(y)}let u=(p,x,y)=>new V(p,x,y),d=f.map(({s:p})=>new Sn().setFromRotationMatrix(new qe().makeBasis(u(-p*.12,-p*.98,-p*.1).normalize(),u(-p*.05,.1,.99).normalize(),u(-.99*p,.1,0).normalize()))),m=new Sn,v=new Nn;return{g:i,pose(p,x,y){o.rotation.x=Kt(1.15,.12,p),a.rotation.x=Kt(-1.05,-.05,p),a.rotation.y=p*Math.sin(x*.7)*Math.max(0,Math.sin(x*.31))*.9,h.rotation.x=Kt(.9,0,p),h.position.y=Kt(.12,0,p),c.rotation.x=Kt(.1,-.12,p),o.position.y=Kt(0,.02+Math.sin(x*2)*.012,p);let E=Math.sin(y)*.62*(1-p);f.forEach(({a:w,o:P,s:S},g)=>{w.quaternion.copy(m.setFromEuler(v.set(0,S*E,S*.05))).slerp(d[g],p),w.position.x=S*Kt(.24,.33,p),P.rotation.set(0,S*(E*.75-.1)*(1-p),-S*.12*(1-p)),P.scale.setScalar(Kt(1,.6,p)),P.position.x=S*Kt(.92,.7,p),w.scale.setScalar(Kt(1,.72,p))})}}}var md={A1:{look:{},col:{g:["#6db648","#7cc154","#62a942"],a:["#93b257","#a5b45c","#c0a955"],r:["#a19a92","#8f8a88","#b1a89c"],s:["#ffffff","#eaf2ff","#dbe8fa"]},von:jn[1],bis:{...jn[2],top:"#4a56b8",hor:"#ffb98a",sun:"#ffd0a0",sky:"#f0d4e6",gr:"#a88a90"}},A2:{stadt:!0,look:{hi:"blueten"},col:{g:["#7cc154","#74b94e","#86c95e"]},von:{...jn[1],top:"#2f8be6",hor:"#d6ecff"},bis:{...jn[3],top:"#0d1547",hor:"#5a5fae",sun:"#b9c8ff",sky:"#a3b2f2",gr:"#565a86"}},B1:{heide:!0,col:{g:["#8fbf52","#9cc75a","#84b54b","#a9c75e"],a:["#a98bb8","#b795c4","#9a80ad"],r:["#b9a98c","#a99a80","#c7b899"]},von:{...jn[1],top:"#3c93e8",hor:"#e2f2ff"},bis:{...jn[2],top:"#4f62c4",hor:"#ffbe86",sun:"#ffd29a",sky:"#ffe0cc",gr:"#9a8a70"}},B2:{stadt:!0,nasran:!0,look:{hi:"schnee",jz:"winter"},col:{g:["#eef4fb","#e4edf7","#f8fbff"]},von:{...jn[1],top:"#5fa6e6",hor:"#e6f1fb",sky:"#eaf4ff",gr:"#a9b6c8"},bis:{...jn[3],top:"#2b2f78",hor:"#c98fb4",sun:"#e6b8d8",sky:"#b9b6ee",gr:"#6d6a92"}}};window.Berg=(i,t)=>{let e=md[t.welt]||md.A1;Bs(e.look||{});let n=!!e.stadt,s=!!e.nasran,r=!!e.heide,o=n||r;Fh=o?0:1.5,gd=n?.9:2.1;let a=t.boss.length,l=a-1,c=.74,h=t.tor?.45:0,f=ut=>Rn(Math.min(ut,l+.3))*(n?1-cn(l+.1,l+.6,ut):1),u=ut=>ut>l?li(l):li(ut),d=new qi({antialias:!0,powerPreference:"high-performance"});d.toneMapping=Ai,d.toneMappingExposure=1.08,d.shadowMap.enabled=!0,d.shadowMap.type=wi,d.shadowMap.autoUpdate=!1;let m=Math.min(devicePixelRatio||1,2);d.setPixelRatio(m),i.prepend(d.domElement);let v=new yi,p=new _n(60,1,.5,900);v.fog=new ts("#fff",48,120);let x=new Si("#fff","#888",1.25),y=new bi("#fff",2.3);y.castShadow=!0,y.shadow.mapSize.set(2048,2048),Object.assign(y.shadow.camera,{left:-16,right:16,top:34,bottom:-16,near:1,far:90}),y.shadow.bias=-6e-4,y.shadow.normalBias=.05,v.add(x,y,y.target);let E=ut=>ut<=l?li(Math.max(-3,ut)):li(l)-Math.max(0,ut-l-(t.tor?1.3:.5))**1.6*14,w=r&&rd(l,nn,Rn),P=(ut,Ct)=>{if(n)return-.03;if(r)return w.boden(ut,Ct);let Ut=-Ct/nn,mt=Rn(_e(Ut,-3,l+.3)),Wt=ut-mt,ne=E(Ut),pe=cn(l-3.5,l-.3,Ut),te=.5+.5*Math.sin(ut*.9+Ct*.7)*Math.cos(Ct*.43-ut*.3),le=Math.max(0,-Wt-3.9),b=Math.max(0,Wt-4.1);return ne+(le?Kt(le**1.28*.62*(.72+te*.5),-(le**1.45)*.55,pe):0)-(b?Math.max(-.25,b**1.5*Kt(.2,.5,cn(3,9,b))*(.8+te*.3)-.5*Math.min(1,b)*te):0)+(Math.abs(Wt)>3?te*.22:0)},S=[],g=ut=>o?0:_e(ut/l)*3.35;{let ut=r?w.X:[-60,-46,-35,-27,-21,-16.5,-13,-10.5,-8.6,-7,-5.7,-4.5,-3.4,-2.2,-1.1,0,1.1,2.2,3.4,4.5,5.7,7,8.6,10.5,13,17,23,32,46],Ct=1.5,Ut=Math.ceil((l+(o?11:7))*nn/Ct),mt=e.col,Wt=new Gt,ne=28,pe=(te,le)=>{let b=3.2*nn-le*Ct,H=Math.sin(te*7.1+le*3.7)*.4,at=ut[te]+(te&&te<ut.length-1?H:0);return[at,P(at,b),b]};for(let te=0;te<Ut;te+=ne){let le=[],b=[];for(let j=te;j<Math.min(Ut,te+ne);j++)for(let nt=0;nt<ut.length-1;nt++){let It=[pe(nt,j),pe(nt+1,j),pe(nt,j+1),pe(nt+1,j+1)];for(let Xt of[[0,1,2],[1,3,2]]){let[_t,Pt,Ot]=Xt.map(ue=>It[ue]),oe=Math.max(_t[1],Pt[1],Ot[1])-Math.min(_t[1],Pt[1],Ot[1]),Jt=g(-_t[2]/nn)+D(.28,-.28),zt=Jt<.95?"g":Jt<1.7?"a":Jt<2.45?"r":"s";r?zt=w.farbe((_t[0]+Pt[0]+Ot[0])/3,(_t[2]+Pt[2]+Ot[2])/3):(oe>2.6&&zt!=="s"&&(zt="r"),oe>4.2&&(zt="r")),Wt.set(Qt(mt[zt])).multiplyScalar(D(1.04,.95));for(let ue of[_t,Pt,Ot])le.push(...ue),b.push(Wt.r,Wt.g,Wt.b)}}let H=new Ie;H.setAttribute("position",new ve(new Float32Array(le),3)),H.setAttribute("color",new ve(new Float32Array(b),3)),H.computeVertexNormals();let at=new $t(H,Ue({vertexColors:!0}));at.receiveShadow=!0,at.frustumCulled=!1,v.add(at),S.push([at,-(3.2*nn-(te+ne/2)*Ct)/nn,ne*Ct/nn/2])}}let M=[],A=(ut,Ct,Ut=1)=>(M.push([ut,Ct,Ut]),ut),_=Ue({vertexColors:!0}),R=(ut,Ct=_,Ut=!0)=>{let mt=new $t(ut,Ct);return mt.castShadow=Ut,mt.receiveShadow=!0,mt.frustumCulled=!1,v.add(mt),mt},O={h:{value:900},a:{value:0},nacht:{value:0}},I=(ut,Ct,Ut,mt,Wt,ne,pe=0)=>{let te=[],le=[],b=new Gt,H=Math.round((mt-Ut)*Wt),at=nt=>{let It=Ut+nt/Wt,Xt=f(It),_t=(f(It+.01)-f(It-.01))/.02/nn,Pt=Math.hypot(1,_t);return[Xt,u(It)+Ct,-It*nn,1/Pt,_t/Pt]};for(let nt=0;nt<H;nt++){let It=at(nt),Xt=at(nt+1),_t=[[It,pe-ut],[It,pe+ut],[Xt,pe-ut],[Xt,pe+ut]].map(([Pt,Ot])=>[Pt[0]+Ot*Pt[3],Pt[1],Pt[2]+Ot*Pt[4]]);b.set(Qt(ne)).multiplyScalar(D(1.03,.97));for(let Pt of[0,1,2,1,3,2])te.push(..._t[Pt]),le.push(b.r,b.g,b.b)}let j=new Ie;return j.setAttribute("position",new ve(new Float32Array(te),3)),j.setAttribute("color",new ve(new Float32Array(le),3)),j.computeVertexNormals(),j};n||R(I(1.12,.05,-3,l+(t.tor?c:0),10,["#e3c490","#d9b67e","#ecd2a4"]),_,!1);let F=14,G=R(I(.3,.1,-3,l+(t.tor?c:0),F,["#ffc21f","#ffd04a"]),Ue({vertexColors:!0,emissive:"#ff9d00",emissiveIntensity:.35}),!1),et=(ut,Ct,Ut)=>{let mt=Math.round(ut+.07);return mt>=0&&mt<a&&Ct===pd(mt)&&Ut<5&&Math.abs(ut+.07-mt)<.19},z=n&&(s?fd:ed)({S:v,px:Rn,bay:et,END:l,DZ:nn,mesh:R,keep:A,flat:Di,su:O,vm:_,ribbon:I}),Q=r&&ad({S:v,px:Rn,bay:et,END:l,DZ:nn,N:a,tx:W,mesh:R,keep:A,flat:Di,vm:_,FL:w,hgt:P,tor:!!t.tor});if(o&&M.push(...S),!o){let ut=Math.ceil((l+3.5)/1.9),Ct=Array.from({length:ut},()=>[]),Ut=[],mt=(l+3.5)/ut,Wt=(te,le)=>Ct[Math.min(ut-1,Math.max(0,Math.floor((te+2.9)/mt)))].push(...le),ne=(te,le,b,H)=>[...xn(te,le,b,H),...[0,1,2].map(at=>Lt(Tt(new ze(1.02-at*.27,.62,7),"#fff",.02),te,le+(2.15+at*.95)*H,b,0,D(3),0,H))];for(let te=-2.8;te<l;te+=.085)for(let le of[-1,1])Math.random()<.8&&!et(te,le,0)&&Wt(te,[ln(Rn(te)+le*D(1.36,1.22),li(te)+.06,-te*nn+D(.2,-.2),D(.2,.11),g(te)>2.3?"#dfe6f2":"#aaa49a")]);let pe=[];for(let te=0;te<l*70;te++){let le=D(l+.6,-2.8),b=-le*nn,H=Math.random()<.62,at=Rn(_e(le,-3,l)),j=H?-D(24,3.5):D(9,3.6),nt=at+j,It=P(nt,b)-.08,Xt=g(le)+D(.3,-.3),_t=Math.abs(j)<7?1.25:1.9;if(le>l-.8&&Math.abs(j)<(t.tor?8:6)||et(le,Math.sign(j),Math.abs(j)))continue;let Pt=Math.round(le);if(Pt>=0&&Pt<a&&Math.abs(le-Pt)<.32&&Math.abs(nt-W(Pt))<3.1||pe.some(Jt=>Math.abs(Jt[1]-b)<_t&&Math.hypot(Jt[0]-nt,Jt[1]-b)<_t))continue;let Ot=Math.random(),oe;Xt<1?oe=Ot<.5?xn(nt,It,b,D(1.05,.55)):Ot<.68?An(nt,It,b,D(.85,.55),Qt(["#5da84a","#79b84e","#f0a53a"])):Ot<.76&&Math.abs(j)<12?Ii(nt,It+.02,b,D(6)):Ot<.79&&H&&j<-7?Ms(nt,It-.2,b,.9,Ut):Ot<.9?[ln(nt,It+.15,b,D(.5,.25))]:[0,1,2,3].map(Jt=>Lt(Tt(new an(.11,0),Qt(["#fff","#ffd84d","#ff7fa8","#b58cff"])),nt+D(.6,-.6),It+.2,b+D(.6,-.6))):Xt<1.7?oe=Ot<.42?xn(nt,It,b,D(.95,.5)):Ot<.58?An(nt,It,b,D(.8,.5),Qt(["#f0a53a","#e8763a","#d9483b"])):Ot<.66?Ii(nt,It+.02,b,D(6)):[ln(nt,It+.2,b,D(.8,.3))]:Xt<2.45?oe=Ot<.25?xn(nt,It,b,D(.8,.45)):Ot<.75?[ln(nt,It+.3,b,D(1.3,.4)),ln(nt+.8,It+.1,b+.4,D(.5,.25))]:null:oe=Ot<.3?ne(nt,It,b,D(.85,.5)):Ot<.6?[ln(nt,It+.25,b,D(1.1,.35),"#8f96a8"),Lt(Tt(ri(new an(1,1),.15),"#fff",.03),nt,It+.62,b,0,D(3),0,.5)]:null,oe&&(pe.push([nt,b]),Wt(le,oe))}Ct.forEach((te,le)=>{te.length&&A(R(Di(te)),(le+.5)*mt-2.9,mt/2)}),M.push(...S),Ut.length&&R(Di(Ut),pn(new tn({color:"#ffd98a"})),!1)}function W(ut){return Rn(ut)+(Rn(ut)>0?-1:1)*(t.boss[ut]?2.5:2.25)*(n?1.28:1)}let B=(ut,Ct)=>[Lt(Tt(new ie(Ct?2.25:1.45,Ct?2.45:1.62,.5,10),"#b7a78f",.06),0,.12,0),Lt(Tt(new ie(Ct?2.05:1.3,Ct?2.05:1.3,.12,10),"#d8c8ab",.04),0,.42,0)],Y={ok:Ue({vertexColors:!0}),now:Ue({vertexColors:!0,emissive:"#5a3a10",emissiveIntensity:.35}),lock:Ue({vertexColors:!0,color:"#a3abc4"})},K={ok:pn(new tn({color:"#ffd34d"})),off:Ue({color:"#33251c"})},tt=t.boss.map((ut,Ct)=>{let Ut=[],[mt,Wt]=n?(s?ud:td)(Ct,ut,Ut):r?od(Ct,ut,Ut,B(Ct,ut)):[B(Ct,ut),6.3],ne=mt;if(!(n||r&&!ut&&Ct%3))if(ut){ne.push(...wn(-1.25,.4,-.2,.3,.12,Ut),...wn(1.25,.4,-.2,.37,-.1,Ut));for(let[j,nt,It,Xt]of[[0,.85,2.9,.4],[-1.5,.1,.4,1.5],[1.5,.1,.4,1.5]])ne.push(yt(It,1.15,Xt,"#c0a688",j,.98,nt));for(let j=0;j<5;j++)ne.push(yt(.34,.3,.42,"#cfb698",-1.2+j*.6,1.7,.85));ne.push(yt(.7,.85,.1,"#4a3222",0,.85,1.06),yt(.9,.16,.14,"#8f7a66",0,1.32,1.06))}else ne.push(...wn(0,.4,0,.37,D(.2,-.2),Ut));let pe=new he,te=new $t(Di(ne),Y.lock),le=new $t(Di(Ut),K.off);te.castShadow=te.receiveShadow=!0,te.frustumCulled=le.frustumCulled=!1,pe.add(te,le),pe.position.set(W(Ct),li(Ct)-.05,-Ct*nn),v.add(pe);let b=new he,H=Wt;b.add(new $t(new ie(.035,.035,1.3,5),Ue({color:"#5b4633"})));let at=new $t(new $e(1.05,.6,6,1),Ue({color:"#e02b41",side:Oe,emissive:"#7a1020",emissiveIntensity:.4}));return at.position.set(.55,.32,0),b.add(at),b.position.set(ut&&!n?1.25:0,H-.35,ut?-.2:0),b.visible=!1,b.children.forEach(j=>{j.frustumCulled=!1,j.castShadow=!0}),pe.add(b),A(pe,Ct,.1),{g:pe,a:te,w:le,f:b,fl:at,big:ut,h:o?Wt:6.1}});if(n)tt.big=z.fahne;else if(r)tt.big=Q.fahne;else if(!t.tor){let ut=new he,Ct=new $t(new ie(.09,.12,11,7),Ue({color:"#6b4c30"}));Ct.position.y=5.5,ut.add(Ct),ut.position.set(W(l)+(Rn(l)>0?-1:1)*0,li(l)+.3,-l*nn-2.6),Ct.castShadow=!0,ut.children.forEach(mt=>mt.frustumCulled=!1),v.add(ut);let Ut=new $t(new $e(4,2.2,10,2),Ue({color:"#e02b41",side:Oe,emissive:"#8a1226",emissiveIntensity:.45}));Ut.position.set(2.05,9.8,0),Ut.frustumCulled=!1,Ut.castShadow=!0,ut.add(Ut),tt.big=Ut}let k="varying vec2 u;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;}",Z=t.tor&&(()=>{let ut=new he,Ct=[],Ut=n?2.7:4.2,mt=n?3.7:5.4,Wt=["#d3bc9f","#c7ad8c","#bfa588"],ne=[];ut.position.set(f(l+c),li(l),-(l+c)*nn),v.add(ut);let pe=(Jt,zt)=>(Jt.frustumCulled=!1,Jt.castShadow=!!zt,Jt.receiveShadow=!!zt,ut.add(Jt),Jt);for(let Jt of[-1,1]){n||ne.push(...wn(Jt*4.25,0,-1.1,.5,0,Ct));for(let zt=0;zt<(n?6:9);zt++)ne.push(yt((n?.7:1.3)-zt%2*.12,.62,2.6-zt%2*.1,Qt(Wt),Jt*(Ut/2+(n?.32:.62)),zt*.6+.3,-1.1,.05))}ne.push(yt(Ut+(n?1.4:2.7),.75,2.7,"#c7ad8c",0,mt+.42,-1.1),...(n?[0,1]:[0,1,2,3]).map(Jt=>yt(Ut+(n?.9:1.9)-Jt*1.15,.42,2.3-Jt*.45,Jt%2?"#8f7a66":"#a08a74",0,mt+1+Jt*.42,-1.1)),yt(Ut+2.2,.2,3.4,"#cdb798",0,.02,-.8)),pe(new $t(Di(ne),_),!0),Ct.length&&pe(new $t(Di(Ct),K.ok));let te=[-1,1].map(Jt=>{let zt=new he,ue=Ut/2,Be=[];for(let be=0;be<5;be++)Be.push(yt(ue/5-.03,mt-.05,.16,Qt(["#7a4a26","#6d4020","#865430"]),-Jt*(be+.5)*ue/5,mt/2+.05,0,.05));for(let be of[.9,2.7,4.5])if(be<mt){Be.push(yt(ue,.24,.22,"#d79a1e",-Jt*ue/2,be,0,.03));for(let hn=0;hn<4;hn++)Be.push(Lt(Tt(new Ce(.09,6,4),"#ffd25a"),-Jt*(.3+hn*.5),be,.13))}Be.push(Lt(Tt(new Yn(.24,.05,5,14),"#ffd25a"),-Jt*(ue-.35),2.25,.2));let De=new $t(Di(Be),_);return De.castShadow=!0,De.frustumCulled=!1,zt.add(De),zt.position.set(Jt*ue,0,.02),ut.add(zt),zt}),le={uB:dn,t:{value:0},a:{value:0}},b=pe(new $t(new $e(Ut+.3,mt+.3),new He({uniforms:le,vertexShader:k,fragmentShader:n?`varying vec2 u;uniform float t,a;
float r(float x,float s,float h){return h+.06*sin(x*s)+.04*sin(x*s*2.3+1.);}
void main(){vec3 c=mix(vec3(.9,.96,1.),vec3(.22,.55,.92),smoothstep(.45,1.,u.y));float m=r(u.x,8.,.62);c=mix(c,mix(vec3(.45,.55,.75),vec3(1.),smoothstep(m-.1,m-.04,u.y)),step(u.y,m));
float h=r(u.x,5.,.42);if(u.y<h)c=mix(vec3(.36,.6,.2),vec3(.56,.74,.3),u.y/h);if(u.y<h-.03&&fract(sin(dot(floor(u*vec2(34.,46.)),vec2(12.9,78.2)))*437.5)>.84)c=vec3(.72,.55,.8);
float f=.5+.2*sin(u.y*9.);if(u.y<h-.02&&abs(u.x-f)<.13-.27*u.y)c=mix(vec3(.2,.6,.8),vec3(.85,.97,1.),step(.8,sin(u.y*70.-t*3.+u.x*20.)));
c=mix(c,vec3(1.,.93,.7),a*(.75+.25*sin(t*5.)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`:r?`varying vec2 u;uniform float t,a;
float r(float x,float s,float h){return h+.06*sin(x*s)+.04*sin(x*s*2.3+1.);}
float z(vec2 n){return fract(sin(dot(n,vec2(12.9,78.2)))*437.5);}
void reihe(inout vec3 c,float n,float h,float s){float i=floor(u.x*n+s);vec2 f=vec2(fract(u.x*n+s),0.);float w=h+.06*z(vec2(i,s)),d=w+.07*(1.-abs(f.x-.5)*2.);if(abs(f.x-.5)<.46&&u.y<d){vec3 k=z(vec2(i,s+3.))<.5?vec3(.71,.32,.24):vec3(.9,.79,.63);c=u.y>w?vec3(.97,.98,1.):k;if(u.y<w-.03&&u.y>w-.08&&abs(abs(f.x-.5)-.2)<.09)c=vec3(1.,.84,.5);}}
void main(){vec3 c=mix(vec3(.93,.78,.86),vec3(.34,.42,.78),smoothstep(.35,1.,u.y));float m=r(u.x,8.,.6);c=mix(c,mix(vec3(.6,.64,.84),vec3(1.),smoothstep(m-.12,m-.03,u.y)),step(u.y,m));
reihe(c,7.,.32,0.);reihe(c,5.,.2,2.);if(u.y<.2)c=mix(vec3(.82,.87,.94),vec3(.95,.97,1.),u.y/.2);if(u.y<.2&&abs(u.x-.5)<.2-.8*u.y+.02)c=abs(u.x-.5)<.025?vec3(1.,.8,.25):vec3(.72,.76,.82);
vec2 q=u*vec2(16.,20.)+vec2(sin(t*.7+u.y*9.)*.4,t*1.3),g=floor(q);if(z(g)>.72)c=mix(c,vec3(1.),smoothstep(.2,.08,length(fract(q)-.5)));
c=mix(c,vec3(1.,.93,.7),a*(.75+.25*sin(t*5.)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`:`varying vec2 u;uniform float t,a;
float r(float x,float s,float h){return h+.07*sin(x*s)+.045*sin(x*s*2.3+1.)+.02*sin(x*s*5.1);}
float z(float n){return fract(sin(n*91.7)*437.5);}
void reihe(inout vec3 c,float n,float h,vec3 w,float s){float i=floor(u.x*n+s),y=h+.11*z(i+s);if(u.y<y){vec2 f=fract(vec2(u.x*n+s,u.y*34.)*vec2(3.,1.)),g=floor(vec2((u.x*n+s)*3.,u.y*34.));c=mix(w,vec3(1.,.82,.45),step(.3,f.x)*step(f.x,.75)*step(.3,f.y)*step(.45,z(g.x+g.y*7.)));}}
void main(){vec3 c=mix(vec3(1.,.66,.36),vec3(.24,.2,.58),smoothstep(.25,1.,u.y));float m=r(u.x,8.,.5);c=mix(c,mix(vec3(.55,.5,.78),vec3(1.,.93,.96),smoothstep(m-.11,m-.05,u.y+.02*sin(u.x*60.))),step(u.y,m));
reihe(c,9.,.27,vec3(.42,.3,.46),0.);vec2 p=vec2(u.x-.5,u.y);c+=vec3(1.,.5,.15)*.55*exp(-14.*length(p-vec2(0.,.45)));float w=p.y<.7?mix(.075,.05,(p.y-.1)/.6):.066*(.82-p.y)/.12;if(p.y<.82&&abs(p.x)<w){c=p.y>.7?vec3(.35,.2,.13):mix(vec3(1.,.62,.26),vec3(.84,.45,.2),smoothstep(-w,w,p.x));if(p.y<.66&&p.y>.2)c=mix(c,vec3(1.,.95,.7),step(abs(p.x),.011)*step(.45,fract(p.y*12.)));if(abs(p.y-.62)<.008)c=vec3(1.,.93,.78);}
reihe(c,6.,.12,vec3(.3,.22,.36),3.);if(abs(p.x)<.3-p.y*1.25)c=abs(p.x)<.02?vec3(1.,.8,.25):vec3(.36,.36,.44);
c=mix(c,vec3(1.,.93,.7),a*(.75+.25*sin(t*5.)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));b.position.set(0,mt/2,n?-.45:-2.3);let H=pe(new $t(new $e(17,15),new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:le,vertexShader:k,fragmentShader:`varying vec2 u;uniform float t,a;void main(){vec2 p=(u-.5)*2.;float w=atan(p.y,p.x),d=length(p),s=.65+.35*sin(w*11.+t*1.3)*sin(w*7.-t*.9);gl_FragColor=vec4(1.,.8,.42,a*s*pow(max(0.,1.-d),1.5)*1.25);
#include <colorspace_fragment>
}`})));H.position.set(0,2.9,1.1);let at=document.createElement("canvas");at.width=256,at.height=112;let j=at.getContext("2d");j.fillStyle="#7a1526",j.fillRect(0,0,256,112),j.strokeStyle="#ffc93c",j.lineWidth=9,j.strokeRect(9,9,238,94),j.fillStyle="#ffd86a",j.font=`800 ${t.tor.length>2?66:84}px system-ui,sans-serif`,j.textAlign="center",j.textBaseline="middle",j.fillText(t.tor,128,61);let nt=new Mi(at);nt.colorSpace=vn,pe(new $t(new $e(n?2:2.5,n?.9:1.1),pn(new tn({map:nt})))).position.set(0,mt+.72,.42);let It=110,Xt=new Float32Array(It*3),_t=[...Array(It)].map(()=>[D(3.4,-3.4),D(4.4,.4),D(8,3),D(.9)]),Pt=new Ie;Pt.setAttribute("position",new ve(Xt,3));let Ot=pe(new zn(Pt,new He({transparent:!0,depthWrite:!1,blending:ui,uniforms:{h:O.h,a:le.a},vertexShader:"uniform float h;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=.3*h/max(.1,-m.z);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(1.,.82,.35,a*smoothstep(.5,.05,length(gl_PointCoord-.5)));}"})));Ot.visible=!1;let oe=0;return{g:ut,H:mt,z:ut.position.z,x:ut.position.x,run:0,t:0,rufe:!1,set(Jt){oe=Jt,te.forEach((zt,ue)=>{zt.rotation.y=(ue?-1:1)*Jt*1.75}),b.visible=Jt>0},step(Jt,zt,ue){le.t.value=Jt,le.a.value=ue,H.visible=Ot.visible=ue>.01,Ot.visible&&(_t.forEach((Be,De)=>{let be=Math.max(0,zt-Be[3]);Xt[De*3]=Be[0]*(.4+be*.7),Xt[De*3+1]=2.4+Be[1]*be*.8-1.1*be*be,Xt[De*3+2]=-1+Be[2]*be}),Pt.attributes.position.needsUpdate=!0)},auf:()=>oe}})();Z&&Z.set(t.offen?1:0);let bt=new he,kt=new $t(new ie(1.5,1.5,9.5,24,1,!0),new He({transparent:!0,depthWrite:!1,side:Oe,blending:ui,uniforms:{uB:dn,t:{value:0}},vertexShader:"varying vec2 u;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;uniform float t;void main(){float a=pow(1.-u.y,1.6)*(.13+.05*sin(t*2.4)+.05*sin(u.x*50.+t));gl_FragColor=vec4(1.,.8,.3,a);
#include <colorspace_fragment>
}`})),C=new $t(new Yn(1.9,.07,6,40),pn(new tn({color:"#ffd447"})));kt.position.y=4.95,C.rotation.x=Math.PI/2,C.position.y=.3,kt.frustumCulled=C.frustumCulled=!1,bt.add(kt,C),v.add(bt);let L=Eo(ut=>{var Ct;return(Ct=t.hoof)==null?void 0:Ct.call(t,ut)}),ct=1.3,lt=1.95,dt=.17,vt=1.08;L.g.scale.setScalar(vt),v.add(L.g,L.dust);let X=ut=>-Math.atan2(Rn(ut+.02)-Rn(ut-.02),.04*nn),ht=ut=>u(-ut/nn)+.05,pt=(ut,Ct,Ut)=>{let mt=vt*.5,Wt=ht(Ct-Math.cos(Ut)*mt),ne=ht(Ct+Math.cos(Ut)*mt);L.g.position.set(ut,(Wt+ne)/2,Ct),L.g.rotation.set(Math.atan2(Wt-ne,2*mt),Ut,0,"YXZ")},Et=(ut,Ct)=>{let Ut=ut-dt,mt=X(Ut),Wt=pd(ut),ne=ct*Math.sin(Ct),pe=Wt*ct*(1-Math.cos(Ct));return[Rn(Ut)-Math.sin(mt)*ne+Math.cos(mt)*pe,-Ut*nn-Math.cos(mt)*ne-Math.sin(mt)*pe,mt-Wt*Ct]},wt=(ut,Ct,Ut)=>{let[mt,Wt]=Et(ut,lt),ne=-Wt/nn,pe=at=>{let j=Kt(ne,Ct-dt,at);return[Rn(j)+(mt-Rn(ne))*(1-cn(0,r?.27:.36,at)),-j*nn]},[te,le]=pe(Ut),[b,H]=pe(Ut+.004);pt(te,le,Math.atan2(te-b,le-H))},ee=.3,Bt=.9,ce=2.3,ge=1,ye=2*ct*lt/ge*ce/nn,q={top:{value:new Gt},hor:{value:new Gt},disc:{value:new Gt},dir:{value:new V(.32,.3,-1)}},Re=new $t(new Ce(600,24,16),new He({uniforms:q,side:yn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,disc,dir;void main(){vec3 n=normalize(d);vec3 c=mix(hor,top,pow(smoothstep(-.02,.5,n.y),.8));float s=dot(n,normalize(dir));c+=disc*(pow(max(s,0.),18.)*.25+pow(max(s,0.),160.)*.3);c=mix(c,disc*1.15,smoothstep(.9975,.9981,s));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));Re.renderOrder=-2,v.add(Re);let xe=[[1.3,620,120,"#8089ab",-330],[2.1,520,78,"#69779d",-260]].map(([ut,Ct,Ut,mt,Wt])=>{let ne=new $t(Ao(ut,Ct,Ut,mt),new bn({vertexColors:!0,flatShading:!0,fog:!1}));return ne.userData=Wt,ne.frustumCulled=!1,v.add(ne),ne}),Le=new $t(new $e(1400,120),new He({transparent:!0,depthWrite:!1,uniforms:{c:q.hor},vertexShader:"varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float y;uniform vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.5,.85,y));
#include <colorspace_fragment>
}`}));Le.frustumCulled=!1,Le.renderOrder=-1,v.add(Le);let Vt=Di([[0,0,3],[2.9,-.3,2.2],[-2.9,-.4,2.3],[1,1.1,2],[5,-.8,1.5]].map(([ut,Ct,Ut])=>Lt(new an(Ut,1),ut,Ct,0))).scale(1,.55,.7),We=pn(new bn({color:"#fff",flatShading:!0,transparent:!0,opacity:.93,emissive:"#9fb4d8",emissiveIntensity:.35})),qt=[...Array(Math.round(l*1.4))].map((ut,Ct)=>{let Ut=new $t(Vt,We),mt=D(l+3,1);return Ut.position.set(Ct%4?D(34,13):-D(34,20),o?D(24,17):li(mt)+(Ct%4?D(2,-7):D(16,11)),-mt*nn),Ut.scale.setScalar(D(1.3,.6)),Ut.userData=D(.5,.15),Ut.frustumCulled=!1,v.add(Ut),A(Ut,mt,.3),Ut}),de=240,U=new Float32Array(de*3),T=new Ie;for(let ut=0;ut<de;ut++)U.set([D(14,-14),D(18),D(8,-34)],ut*3);T.setAttribute("position",new ve(U,3));let rt=new zn(T,new He({transparent:!0,depthWrite:!1,uniforms:O,vertexShader:"uniform float h;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=.13*h/max(.1,-m.z);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*smoothstep(.5,.2,length(gl_PointCoord-.5)));}"}));rt.frustumCulled=!1,v.add(rt);let J=null;if(n){let ut=zs(v),Ct=v.children.at(-1),Ut=260,mt=new Float32Array(Ut*3),Wt={value:0};for(let te=0;te<Ut;te++){let le=D(1.1,-1.1),b=D(.75,.06);mt.set([Math.sin(le)*Math.cos(b)*420,Math.sin(b)*420,-Math.cos(le)*Math.cos(b)*420],te*3)}let ne=new Ie;ne.setAttribute("position",new ve(mt,3));let pe=new zn(ne,new He({transparent:!0,depthWrite:!1,uniforms:{a:Wt,r:{value:m}},vertexShader:"uniform float r;varying float b;void main(){b=fract(position.x*7.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=(1.6+b*2.2)*r;}",fragmentShader:"uniform float a;varying float b;void main(){gl_FragColor=vec4(1.,1.,1.,a*(.45+.55*b)*smoothstep(.5,.15,length(gl_PointCoord-.5)));}"}));pe.frustumCulled=!1,pe.renderOrder=-1,v.add(pe),J=(te,le)=>{let b=cn(.5,.9,te);Wt.value=b,pe.visible=b>0,pe.position.copy(p.position),Ct.position.set(p.position.x,0,p.position.z-14),ut(0,le),z.step(gt,le,p.position.z,cn(.42,.85,te))}}let st=ut=>({top:new Gt(ut.top),hor:new Gt(ut.hor),sun:new Gt(ut.sun),sky:new Gt(ut.sky),gr:new Gt(ut.gr),disc:new Gt(ut.disc)}),xt=st(e.von),Mt=st(e.bis),it=new Gt,ot=ut=>{let Ct=n?cn(.34,.95,ut):cn(.55,1,ut),Ut=mt=>it.lerpColors(xt[mt],Mt[mt],Ct);q.top.value.copy(Ut("top")),q.hor.value.copy(Ut("hor")),q.disc.value.copy(Ut("disc")),v.fog.color.copy(q.hor.value),y.color.copy(Ut("sun")),x.color.copy(Ut("sky")),x.groundColor.copy(Ut("gr")),xe.forEach((mt,Wt)=>{mt.material.color.setScalar(Wt?.72:.58),mt.material.emissive.copy(q.hor.value).multiplyScalar(Wt?.26:.4)})},At=!1,$=()=>{let ut=i.clientWidth,Ct=i.clientHeight;!ut||!Ct||(d.setSize(ut,Ct,!1),p.aspect=ut/Ct,p.fov=_e(2*Math.atan(.315/p.aspect)*180/Math.PI,42,70),p.updateProjectionMatrix(),O.h.value=Ct*m/(2*Math.tan(p.fov*Math.PI/360)),N=!0,At&&d.render(v,p))},N=!0,ft=0,gt=t.at||0,Nt=gt,Ft=0,Rt=null,ae=0,Dt=0,we=!0,re=!1,Yt=0,Ae=[],Ke=9,St=t.ankunft?1:0,Zt=new V;$();let fe=new ResizeObserver($);fe.observe(i);let Te=(ut,Ct,Ut,mt)=>{Zt.set(ut,Ct,Ut).applyMatrix4(p.matrixWorldInverse);let Wt=-Zt.z,ne=Wt*Wt;return Zt.y-=dd*ne,Zt.applyMatrix4(p.projectionMatrix),mt.x=(Zt.x+1)/2*i.clientWidth,mt.y=(1-Zt.y)/2*i.clientHeight,Wt},en=t.boss.map(()=>({a:{x:0,y:0},b:{x:0,y:0},d:0})),sn={a:{x:0,y:0},b:{x:0,y:0},d:0};function je(ut){var nt,It,Xt;Ft+=ut;let Ct=gt;Rt&&(Rt.t+=ut,Nt=Kt(Rt.a,Rt.b,cn(0,1,(Rt.t-ee-Bt*.6)/(ce+ge*.6)))),Z!=null&&Z.run&&(Z.t+=ut,Nt=l),gt=Kt(gt,Nt,1-Math.exp(-ut*(Rt?5:14))),Math.abs(gt-Ct)>1e-4?Ke=0:Ke+=ut,dn.value.set(0,dd);let Ut=Rn(gt)*.42,mt=Kt(li(gt),Fh*gt,.7),Wt=-gt*nn,ne=Math.sin(Ft*.35)*.12;p.position.set(Ut*.8+ne,mt+11.2,Wt+16.5);let pe=Ut+ne*.3,te=mt+1.9,le=Wt-7.5;if(n){let _t=cn(l-1.3,l,gt)*(s?.45:1);p.position.y-=_t*3,p.position.z+=_t*1.2,te+=_t*4.8}if(St>0){St=Math.max(0,St-ut/2.4);let _t=St*St*(3-2*St);p.position.y+=_t*15,p.position.z+=_t*11,te+=_t*9,Ke=0}if(Z!=null&&Z.run){let _t=cn(1.1,3.5,Z.t),Pt=cn(.5,2.6,Z.t),Ot=li(l);p.position.set(Kt(p.position.x,Z.x,Pt),Kt(p.position.y,Ot+2.7,_t),Kt(p.position.z,Z.z+1,_t*_t)),pe=Kt(pe,Z.x,Pt),te=Kt(te,Ot+2.8,Pt),le=Kt(le,Z.z-4,Pt)}p.lookAt(pe,te,le),p.updateMatrixWorld(),y.position.set(Ut-13,mt+30,Wt+12),y.target.position.set(Ut,mt,Wt-8),Re.position.copy(p.position),xe.forEach(_t=>_t.position.set(p.position.x*.6,mt-34-(o?-6:gt*2.4),p.position.z+_t.userData)),Le.position.set(p.position.x,mt-20-(o?-4:gt*1.2),p.position.z-205),ot(_e(gt/l)),J==null||J(_e(gt/l),Ft),Q&&Q.step(gt,ut,Ft,p);for(let _t of qt)_t.position.x+=_t.userData*ut,_t.position.x>40&&(_t.position.x=-36);for(let[_t,Pt,Ot]of M)_t.visible=Pt+Ot>gt-1.6&&Pt-Ot<gt+9.5;let b=cn(.66,.85,gt/l);if(O.a.value=b*.9,rt.visible=b>0&&!o,rt.visible){rt.position.set(p.position.x,mt-3,Wt);for(let _t=0;_t<de;_t++)U[_t*3]+=Math.sin(Ft+_t)*ut*.5,U[_t*3+1]-=ut*(1.3+_t%5*.2),U[_t*3+1]<0&&(U[_t*3+1]=18);T.attributes.position.needsUpdate=!0}for(let _t of tt)_t.f.visible&&_t.g.visible&&rn(_t.fl,1.05,Ft);tt.big&&rn(tt.big,o?2.4:4,Ft*.8),kt.material.uniforms.t.value=Ft,C.scale.setScalar(1+Math.sin(Ft*2.4)*.05);let H=0,at=0,j=0;if(Rt){let{a:_t,b:Pt}=Rt,Ot=Rt.t-ee,oe=L.g.position.x,Jt=L.g.position.z;if(Ot<Bt){let[zt,ue,Be]=Et(_t,lt),De=_e(Ot/Bt);pt(zt,ue,Kt(Be,X(-ue/nn),cn(.2,1,De))),at=cn(0,.35,De)*(1-cn(.6,1,De))}else if(Ot<Bt+ce){let zt=(Ot-Bt)/ce;wt(_t,Pt,zt*zt*(3-ye-(2-ye)*zt)),H=cn(0,.22,zt)*.9+.1}else{let zt=_e((Ot-Bt-ce)/ge);pt(...Et(Pt,lt*(1-(1-zt)**2))),H=1-zt*.92}if(Ot>=Bt&&(j=Math.hypot(L.g.position.x-oe,L.g.position.z-Jt)/vt),L.step(ut,Ft,H,j,at),Ot>=Bt+ce+ge){let zt=Pt;Rt=null,Fn(zt),(nt=t.landed)==null||nt.call(t)}}else if(Z!=null&&Z.run){let _t=Z.t,[Pt,Ot,oe]=Et(l,lt),Jt=-Ot/nn,zt=L.g.position.x,ue=L.g.position.z;Z.set(cn(.5,2.1,_t));let Be=0,De=0;if(_t<Bt){let be=_t/Bt;pt(Pt,Ot,Kt(oe,X(Jt),cn(.2,1,be))),De=cn(0,.35,be)*(1-cn(.6,1,be))}else{let be=ls=>{let di=Kt(Jt,l+c+.25,ls);return[Kt(f(di)+(Pt-Rn(Jt))*(1-cn(0,.5,ls)),Z.x,cn(.4,.8,ls)),-di*nn]},hn=_e((_t-Bt)/1.9),se=hn*hn*(1.6-.6*hn),[In,Xe]=be(se),[Yi,Pn]=be(se+.01);pt(In,Xe,Math.atan2(In-Yi,Xe-Pn)),Be=cn(0,.2,hn),Xe<Z.z-(n?.3:1.9)&&(L.g.visible=!1)}L.step(ut,Ft,Be,_t>Bt?Math.hypot(L.g.position.x-zt,L.g.position.z-ue)/vt:0,De),Z.step(Ft,Math.max(0,_t-.7),cn(.6,2,_t)),N=!0,_t>2.75&&!Z.rufe&&(Z.rufe=!0,(It=t.durch)==null||It.call(t))}else L.step(ut,Ft,0,0);Z&&!Z.run&&Z.step(Ft,9,0),(N||Ke===0||Rt||Ft<.5)&&(d.shadowMap.needsUpdate=!0,N=!1),tt.forEach((_t,Pt)=>{let Ot=en[Pt];if(Math.abs(Pt-gt)>6||Z!=null&&Z.run){Ot.d=-1;return}Ot.d=Te(_t.g.position.x,_t.g.position.y+_t.h,_t.g.position.z,Ot.a),Te(_t.g.position.x,_t.g.position.y-.1,_t.g.position.z+(_t.big?2.3:1.5),Ot.b),Ot.d<4&&(Ot.d=-1)}),Z&&(sn.d=Z.run?-1:Te(Z.x,li(l)+Z.H+2.6,Z.z,sn.a),Te(Z.x,li(l)+.1,Z.z+.6,sn.b),gt<l-5&&(sn.d=-1)),(Xt=t.frame)==null||Xt.call(t,en,gt,Z&&sn)}let rn=(ut,Ct,Ut)=>{let mt=ut.geometry.attributes.position;for(let Wt=0;Wt<mt.count;Wt++){let ne=mt.getX(Wt)/Ct+.5;mt.setZ(Wt,Math.sin(ne*6-Ut*6)*.13*ne*Ct*.6)}mt.needsUpdate=!0},Fn=ut=>{pt(...Et(ut,lt)),N=!0},Qn=ut=>{ft=ut;let Ct=Math.min(ut,l);tt.forEach((mt,Wt)=>{let ne=Wt<ut?"ok":Wt===ut?"now":"lock";mt.a.material=Y[ne],mt.w.material=ne==="ok"?K.ok:K.off,mt.f.visible=ne==="ok"}),G.geometry.setDrawRange(0,Math.max(0,Math.round((Ct+3+(Z&&ut>l?c:0))*F)*6)),bt.visible=ut<=l;let Ut=tt[Ct].g.position;bt.position.copy(Ut),bt.scale.set(tt[Ct].big?1.45:1,1,tt[Ct].big?1.45:1),Rt||Fn(Ct),N=!0},Dn=ut=>{if(t.fixed||(Ae.push(ut),Ae.length<40))return;let Ct=Ae.sort((Ut,mt)=>Ut-mt)[20];Ae=[],!(Ct<24)&&(m>1?(m=Math.max(1,m-.4),d.setPixelRatio(m),$()):d.shadowMap.enabled&&(d.shadowMap.enabled=!1,y.castShadow=!1,v.traverse(Ut=>{Ut.material&&(Ut.material.needsUpdate=!0)})))},Vn=ut=>{if(ae=requestAnimationFrame(Vn),!we)return;let Ct=Ke>1&&!Rt&&!(Z!=null&&Z.run);if(Ct&&(Yt^=1))return;let Ut=ut-Dt;Dt=ut,!(Ut<=0)&&(!Ct&&Ut<200&&Dn(Ut),je(Math.min(.05,Ut/1e3)),re||d.render(v,p))};return Qn(t.done),d.domElement.addEventListener("webglcontextlost",ut=>{var Ct;ut.preventDefault(),re||(Ct=t.lost)==null||Ct.call(t)}),je(.016),d.render(v,p),At=!0,Dt=performance.now(),ae=requestAnimationFrame(Vn),{set:Qn,to(ut,Ct){Rt||Z!=null&&Z.run||(Nt=_e(ut,0,l+h),Ke=0,Ct&&(gt=Nt))},gallop(ut,Ct){Rt={a:ut,b:Ct,t:0},Nt=gt=ut},riding:()=>!!Rt||!!(Z!=null&&Z.run),durchs(){!Z||Z.run||(Z.run=1,Z.t=0,Z.rufe=!1,Z.set(0),Rt=null,Fn(l),gt=Nt=l)},render(){d.render(v,p)},draw(){je(0),d.render(v,p)},photo(ut,Ct,Ut){let mt=gt,Wt=Rt;gt=Nt=ut,Rt=null,d.setSize(Ct,Ut,!1),p.aspect=Ct/Ut,p.fov=38,p.updateProjectionMatrix(),N=!0,je(0);let ne=tt[ut].g.position,pe=Rn(ut)>0?1:-1,te=tt[ut].big?1.2:1;p.position.set(ne.x+pe*5.2*te,ne.y+3.4,ne.z+11.5*te),p.lookAt(ne.x+pe*1.9,ne.y+3.1*te,ne.z),p.updateMatrixWorld(),bt.visible=!1,d.render(v,p);let le=document.createElement("canvas");return le.width=d.domElement.width,le.height=d.domElement.height,le.getContext("2d").drawImage(d.domElement,0,0),gt=Nt=mt,Rt=Wt,bt.visible=ft<=l,$(),N=!0,le},pause(ut){we=!ut,Dt=performance.now()},destroy(){re=!0,cancelAnimationFrame(ae),fe.disconnect(),v.traverse(ut=>{var Ct,Ut,mt;(Ct=ut.geometry)==null||Ct.dispose(),(mt=(Ut=ut.material)==null?void 0:Ut.dispose)==null||mt.call(Ut)}),d.dispose(),d.forceContextLoss(),d.domElement.remove()},_:{step:je,info:()=>d.info.render,cam:p}}};var Gn=i=>Kn(i.map(t=>{let e=t.index?t.toNonIndexed():t;return e.deleteAttribute("uv"),e})),Io=i=>{let t=_e(i);return t*t*(3-2*t)},Wl=Math.tan(25*Math.PI/180);function Xl(i,t,{river:e=0,clear:n=()=>!1,day:s=0}={}){Bs(t.look);let r=new qi({antialias:!0,powerPreference:"high-performance"});r.toneMapping=Ai,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=wi;let o=Math.min(devicePixelRatio||1,2);r.setPixelRatio(o),i.prepend(r.domElement);let a=new yi,l=new _n(50,1,.5,700),c=t.calm?0:1;a.fog=new ts("#fff",45,185);let h=new Si("#fff","#888",1.5),f=new bi("#fff",2.5);f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-12,right:12,top:15,bottom:-15,near:1,far:70}),f.shadow.bias=-8e-4,f.shadow.normalBias=.04,a.add(h,f,f.target);let u=Ue({vertexColors:!0}),d=pn(new tn({color:"#ffcf70"})),m=(J,st=u,xt=a)=>{let Mt=new $t(J,st);return Mt.castShadow=Mt.receiveShadow=!0,Mt.frustumCulled=!1,xt.add(Mt),Mt},v={top:{value:new Gt},hor:{value:new Gt},disc:{value:new Gt},dir:{value:new V(0,.2,-1)},star:{value:0},t:{value:0}},p=new $t(new Ce(500,24,16),new He({uniforms:v,side:yn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,disc,dir;uniform float star,t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 n=normalize(d);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,max(n.y,0.)),.75));float s=dot(n,normalize(dir));c+=disc*(1.-star*.65)*(pow(max(s,0.),18.)*.28+pow(max(s,0.),160.)*.35);c=mix(c,disc*1.15,smoothstep(.9972+star*.0012,.9979+star*.0008,s));
vec2 g=vec2(atan(n.x,-n.z)*34.,n.y*42.),q=floor(g);float r=h(q);vec2 f=fract(g)-.5-(vec2(h(q+3.),h(q+7.))-.5)*.6;c+=star*step(.8,r)*smoothstep(.13,0.,length(f))*(.6+.4*sin(t*2.+r*90.))*smoothstep(.05,.3,n.y);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));p.renderOrder=-2,p.frustumCulled=!1,a.add(p);let x=[[1.3,520,120,"#7d86a8",-265],[2.1,430,72,"#66749a",-215]].map(([J,st,xt,Mt,it])=>{let ot=new $t(Ao(J,st,xt,Mt),new bn({vertexColors:!0,flatShading:!0,fog:!1}));return ot.position.set(0,-6,it),a.add(ot),ot}),y=Gn([[0,0,8],[8,-1,6],[-8,-1,6.5],[3,3,5.5],[14,-2,4]].map(([J,st,xt])=>Lt(new an(xt,1),J,st,0))).scale(1,.55,.6),E=new bn({color:"#fff",flatShading:!0,fog:!1,transparent:!0,opacity:.92}),w=[...Array(8)].map((J,st)=>{let xt=new $t(y,E);return xt.position.set(-150+st*44,D(100,48),D(-130,-205)),xt.scale.setScalar(D(1.2,.6)),a.add(xt),xt}),P=new Ie;P.setAttribute("position",new ve(new Float32Array([0,0,-.6,0,0,.5,-2.4,0,.2,0,0,-.6,2.4,0,.2,0,0,.5]),3));let S=new tn({color:"#2b2733",side:Oe,fog:!1}),g=[0,1,2].map(()=>{let J=new $t(P.clone(),S);return a.add(J),J}),M=J=>e+3.5*Math.sin(J*.075)-J*.06,A=(J,st)=>{let xt=_e((Math.abs(J)-11)/38),Mt=_e((-st-34)/70),it=Math.sin(J*.13+st*.09)+Math.sin(J*.07-st*.16),ot=Math.abs(J-M(st));return xt*xt*(17+3*it)+Mt*Mt*(13+4*it)+Math.min(1,_e(Math.hypot(J,st)/14-.8))*(.35+.22*it)-1.5*(1-Io(ot/3.4))};{let J=[],st=[],xt=new Gt,Mt=[],it=[];for(let $=-25;$<=25;$++)Mt.push(Math.sign($)*(Math.abs($)*1.15+Math.abs($)**2.2*.055));for(let $=0;$<=54;$++)it.push(26-$*1.5-Math.max(0,$-20)**1.9*.06);let ot=($,N)=>{let ft=Mt[$]+($&&$<50?Math.sin($*7.1+N*3.7)*.3:0);return[ft,A(ft,it[N]),it[N]]};for(let $=0;$<54;$++)for(let N=0;N<50;N++){let ft=[ot(N,$),ot(N+1,$),ot(N,$+1),ot(N+1,$+1)];for(let gt of[[0,1,2],[1,3,2]]){let Nt=Rt=>(ft[gt[0]][Rt]+ft[gt[1]][Rt]+ft[gt[2]][Rt])/3,Ft=Nt(1);xt.set(Math.abs(Nt(0)-M(Nt(2)))<2.7?Qt(["#d9c193","#cdb383"]):Ft>17&&ys("jz")!=="winter"?"#9aa089":Qt(wo())).multiplyScalar(D(1.05,.95));for(let Rt of gt)J.push(...ft[Rt]),st.push(xt.r,xt.g,xt.b)}}let At=new Ie;At.setAttribute("position",new ve(new Float32Array(J),3)),At.setAttribute("color",new ve(new Float32Array(st),3)),At.computeVertexNormals(),m(At).castShadow=!1}{let J=[],st=[];for(let it=26;it>-70;it-=2){let ot=M(it),At=M(it-2);for(let[$,N]of[[ot-2.6,it],[ot+2.6,it],[At-2.6,it-2],[ot+2.6,it],[At+2.6,it-2],[At-2.6,it-2]])J.push($,-.62,N),st.push($-M(N),N)}let xt=new Ie;xt.setAttribute("position",new ve(new Float32Array(J),3)),xt.setAttribute("uv",new ve(new Float32Array(st),2));let Mt=new $t(xt,new He({side:Oe,uniforms:{hor:v.hor,top:v.top,t:v.t,uB:dn},vertexShader:"varying vec2 u;uniform vec2 uB;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec2 u;uniform vec3 hor,top;uniform float t;void main(){float w=sin(u.x*3.+sin(u.y*.9+t*2.)*1.4)*sin(u.y*1.3+t*3.);gl_FragColor=vec4(mix(mix(top,vec3(.12,.5,.62),.45),hor,.25+.2*w)+smoothstep(.72,.95,w)*.5,1.);
#include <colorspace_fragment>
}`}));Mt.frustumCulled=!1,a.add(Mt)}{let J=[],st=[],xt=[],Mt=(it,ot,At,$,N,ft,gt)=>{for(let Nt=0;Nt<it;Nt++)for(let Ft=0;Ft<25;Ft++){let Rt=(Math.random()<.5?-1:1)*D(At,ot),ae=D(N,$);if(!(Math.abs(Rt-M(ae))<3.6+ft*.4||n(Rt,ae,ft)||xt.some(Dt=>Math.hypot(Dt[0]-Rt,Dt[1]-ae)<Dt[2]+ft))){xt.push([Rt,ae,ft]),J.push(...gt(Rt,A(Rt,ae)-.12,ae));break}}};Mt(5,6,24,-46,-17,3.2,(it,ot,At)=>wn(it,ot,At,D(1.1,.7),D(.5,-.5),st)),Mt(7,5,24,-40,-12,3,(it,ot,At)=>Ms(it,ot,At,it<0?.7:-.7,st)),Mt(42,8,46,-60,-6,1.5,(it,ot,At)=>xn(it,ot,At,D(1.9,.9))),Mt(16,8,34,-40,-3,1.7,(it,ot,At)=>An(it,ot,At,D(1.5,.8),Qt(["#5da84a","#79b84e","#f0a53a","#e8763a"]))),Mt(22,4,26,-30,8,.7,(it,ot,At)=>[ln(it,ot+.15,At,D(.7,.25),"#a39d95")]);for(let it=0;it<260;it++){let ot=D(18,-18),At=D(12,-22);if(Math.abs(ot-M(At))<3||n(ot,At,0))continue;let $=A(ot,At);J.push(Math.random()<.5?Lt(Tt(new ze(.08,D(.55,.3),4),"#4f9138",.12),ot,$+.18,At,D(.3,-.3),0,D(.3,-.3)):Lt(Tt(new an(D(.13,.08),0),Qt(["#ffffff","#ffd84d","#ff7fa8","#b58cff"])),ot,$+.24,At))}m(Gn(J)),st.length&&(m(Gn(st),d).castShadow=!1)}let _=[];for(let J=0;J<40&&_.length<5;J++){let st=D(9,-9),xt=D(-3,-13);if(Math.abs(st-M(xt))<3.6||n(st,xt,1)||_.some(it=>Math.hypot(it.x-st,it.z-xt)<2))continue;let Mt=m(Gn(Ii(0,0,0,0)));Mt.rotation.y=D(6),_.push({m:Mt,x:st,z:xt,y:0,v:0,w:D(4),r:Mt.rotation.y})}let R=420,O=new Float32Array(R*3),I=new Float32Array(R*4),F=new Float32Array(R),G=[...Array(R)].map(()=>({l:0})),et=new Ie,z=0;et.setAttribute("position",new ve(O,3)),et.setAttribute("col",new ve(I,4)),et.setAttribute("sz",new ve(F,1));let Q={h:{value:800},uB:dn},W=new zn(et,new He({transparent:!0,depthWrite:!1,uniforms:Q,vertexShader:"attribute vec4 col;attribute float sz;uniform float h;uniform vec2 uB;varying vec4 c;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);m.xy+=vec2(uB.x,-uB.y)*m.z*m.z;gl_Position=projectionMatrix*m;gl_PointSize=sz*h/max(.1,-m.z);}",fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.18,r));
#include <colorspace_fragment>
}`}));W.frustumCulled=!1,a.add(W);let B=new Gt,Y=(J,st,xt,Mt,it,ot,At,$,N,ft=6)=>{let gt=G[z];B.set(At),Object.assign(gt,{x:J,y:st,z:xt,ax:Mt,ay:it,az:ot,r:B.r,gg:B.g,b:B.b,s:$,l:N,m:N,g:ft}),z=(z+1)%R},K=(J,st,xt,Mt,it,ot=5,At=6)=>{for(let $=0;$<Mt;$++){let N=D(Je),ft=D(1,-.6),gt=Math.sqrt(1-ft*ft)*D(ot,ot*.5);Y(J,st,xt,Math.cos(N)*gt,ft*ot*.9+1,Math.sin(N)*gt,Qt(it),D(.36,.14),D(1.2,.6),At)}},tt=(J,st,xt,Mt,it=1,ot=["#e8d5b0","#d6bf96","#f3e6cb"])=>{for(let At=0;At<Mt;At++){let $=D(Je);Y(J+Math.cos($)*it,st,xt+Math.sin($)*it,Math.cos($)*D(3,1),D(1.6,.3),Math.sin($)*D(3,1),Qt(ot),D(.75,.35),D(.8,.4),1)}},k=zs(a,Y,c),Z=[],bt=(J,st,xt=1.6)=>{Z.push({m:J,v:st,w:new V(D(7,-7),D(7,-7),D(7,-7)),l:xt})},kt=J=>({top:new Gt(J.top),hor:new Gt(J.hor),sun:new Gt(J.sun),sky:new Gt(J.sky),gr:new Gt(J.gr),disc:new Gt(J.disc),si:J.si,hi:J.hi,star:J.star,win:J.win,px:J.pos[0],py:J.pos[1]}),C=jn.map(kt),L=kt(jn[s]),ct=new Gt("#ffd27a"),lt=new Gt("#4a3426"),dt=J=>{let st=C[s];for(let xt in L)L[xt]=L[xt].isColor?L[xt].lerp(st[xt],J):Kt(L[xt],st[xt],J);v.top.value.copy(L.top),v.hor.value.copy(L.hor),v.disc.value.copy(L.disc),v.dir.value.set(L.px,L.py,-1),v.star.value=L.star,a.fog.color.copy(L.hor),f.color.copy(L.sun),f.intensity=L.si,h.color.copy(L.sky),h.groundColor.copy(L.gr),h.intensity=L.hi,d.color.copy(lt).lerp(ct,L.win),x.forEach((xt,Mt)=>{xt.material.color.setScalar(Mt?.72:.55),xt.material.emissive.copy(L.hor).multiplyScalar(Mt?.26:.4)}),E.emissive.copy(L.hor).multiplyScalar(.3)};dt(1);let vt={x:0,y:4,z:0,w:8,h:8,pitch:.12,yaw:0},X={...vt},ht=1,pt=1,Et=[0,0],wt=[0,0],ee=0,Bt=!0,ce=()=>{ht=i.clientWidth||1,pt=i.clientHeight||1,r.setSize(ht,pt,!1),l.aspect=ht/pt,l.setViewOffset(ht,pt,0,(wt[1]-wt[0])/2,ht,pt),Q.h.value=pt*o/(2*Wl)};ce();let ge=new ResizeObserver(ce);ge.observe(i);let ye=new V,q=(J,st,xt,Mt={})=>{ye.set(J,st,xt).applyMatrix4(l.matrixWorldInverse);let it=ye.z*ye.z;return Mt.k=pt/(2*Wl*-ye.z),ye.x+=dn.value.x*it,ye.y-=dn.value.y*it,ye.applyMatrix4(l.projectionMatrix),Mt.x=(ye.x+1)/2*ht,Mt.y=(1-ye.y)/2*pt,Mt},Re=0,xe=!0,Le=!1,Vt=0,We=0,qt=[];function de(J){var ot,At;if(Re+=J,v.t.value=Re,dn.value.set(0,.0011),k(J,Re),(ot=rt.tick)==null||ot.call(rt,J,Re),Le)return;dt(1-Math.exp(-J*1.3));for(let $ in X)X[$]=Bt?vt[$]:Kt(X[$],vt[$],1-Math.exp(-J*3.2));Math.abs(Et[0]-wt[0])+Math.abs(Et[1]-wt[1])>.5&&(wt=wt.map(($,N)=>Bt?Et[N]:Kt($,Et[N],1-Math.exp(-J*7))),l.setViewOffset(ht,pt,0,(wt[1]-wt[0])/2,ht,pt)),Bt=!1,ee=Math.max(0,ee-J);let st=Math.max(.3,(pt-wt[0]-wt[1])/pt),xt=Math.max(X.w/2/(Wl*ht/pt),X.h/2/(Wl*st)),Mt=X.yaw+Math.sin(Re*.3)*.035*c,it=Math.cos(X.pitch);l.position.set(X.x+Math.sin(Mt)*it*xt+Math.sin(Re*61)*ee*.4*c,X.y+Math.sin(X.pitch)*xt+Math.sin(Re*47)*ee*.4*c,X.z+Math.cos(Mt)*it*xt),l.lookAt(X.x,X.y,X.z),l.updateMatrixWorld(),f.position.set(X.x-11,X.y+19,X.z+13),f.target.position.set(X.x,X.y-2,X.z-1),p.position.copy(l.position);for(let $ of _)$.w-=J,$.w<0&&($.w=D(4,.7),$.v=D(4,2.6),$.r+=D(1,-1)),$.v-=16*J,$.y=Math.max(0,$.y+$.v*J),$.y>0&&($.x=_e($.x+Math.sin($.r)*J*.9,-9,9),(n($.x,$.z,1)||Math.abs($.x-M($.z))<3.4)&&($.x-=Math.sin($.r)*J*.9,$.r+=Math.PI)),$.m.rotation.y=Kt($.m.rotation.y,$.r,J*6),$.m.position.set($.x,A($.x,$.z)+$.y,$.z);Z=Z.filter($=>{$.l-=J,$.v.y-=24*J,$.m.position.addScaledVector($.v,J),$.m.rotation.x+=$.w.x*J,$.m.rotation.y+=$.w.y*J,$.m.rotation.z+=$.w.z*J;let N=A($.m.position.x,$.m.position.z)+.2;return $.m.position.y<N&&$.v.y<0&&($.m.position.y=N,$.v.y<-5&&tt($.m.position.x,N,$.m.position.z,2,.1),$.v.set($.v.x*.5,-$.v.y*.3,$.v.z*.5),$.w.multiplyScalar(.5)),$.m.scale.setScalar(_e($.l*3,.001,1)),$.l>0?!0:(a.remove($.m),$.m.geometry.dispose(),!1)});for(let $=0;$<R;$++){let N=G[$],ft=$*4;N.l>0?(N.l-=J,N.ay-=N.g*J,N.x+=N.ax*J,N.y+=N.ay*J,N.z+=N.az*J,O.set([N.x,N.y,N.z],$*3),I.set([N.r,N.gg,N.b,_e(N.l/N.m*1.6)],ft),F[$]=N.s):I[ft+3]=F[$]=0}for(let $ in et.attributes)et.attributes[$].needsUpdate=!0;L.star>.4&&Math.random()<J*9&&Y(D(9,-9),D(4,.6),D(4,-14),D(.6,-.6),D(.6,-.2),0,"#f6ff9a",.16,2,0),w.forEach($=>{$.position.x+=J*1.8,$.position.x>200&&($.position.x=-200)}),g.forEach(($,N)=>{let ft=Re*.16+N*.5;$.position.set(Math.sin(ft)*46+N*5,34+N*3+Math.sin(Re+N)*1.5,-85+Math.cos(ft)*22),$.rotation.y=-ft;let gt=Math.sin(Re*6+N*2)*.9,Nt=$.geometry.attributes.position;Nt.setY(2,gt),Nt.setY(4,gt),Nt.needsUpdate=!0}),(At=rt.after)==null||At.call(rt,J,Re)}let U=J=>{if(qt.push(J),qt.length<50)return;let st=qt.sort((xt,Mt)=>xt-Mt)[25];qt=[],!(st<23)&&(o>1?(o=Math.max(1,o-.4),r.setPixelRatio(o),ce()):r.shadowMap.enabled?(r.shadowMap.enabled=!1,f.castShadow=!1,a.traverse(xt=>{xt.material&&(xt.material.needsUpdate=!0)})):o>.7&&(o=.7,r.setPixelRatio(o),ce()))},T=J=>{Vt=requestAnimationFrame(T);let st=J-We;We=J,!(!xe||st<=0)&&(st<200&&U(st),de(Math.min(.05,st/1e3)),Le||r.render(a,l))};r.domElement.addEventListener("webglcontextlost",J=>{var st;J.preventDefault(),Le||(st=t.lost)==null||st.call(t)});let rt={S:a,C:c,view:vt,vm:u,wm:d,mesh:m,emit:Y,burst:K,dust:tt,debris:bt,proj:q,hgt:A,tick:null,after:null,shake(J){ee=J},day(J){s=J},api:{pad(J,st){Et=[J,st]},day(J){s=J},pause(J){xe=!J,We=performance.now()},destroy(){Le=!0,cancelAnimationFrame(Vt),ge.disconnect(),a.traverse(J=>{var st,xt;(st=J.geometry)==null||st.dispose();for(let Mt of[J.material].flat())Mt&&((xt=Mt.map)==null||xt.dispose(),Mt.dispose())}),r.dispose(),r.forceContextLoss(),r.domElement.remove()},_:{step:de,render:()=>r.render(a,l),info:()=>r.info.render}},start(){return r.compile(a,l),We=performance.now(),Vt=requestAnimationFrame(T),rt.api}};return rt}var _d=(i=.5)=>{let t=new qn;for(let e=0;e<10;e++){let n=e%2?i*.46:i,s=e/10*Je+Math.PI/2;t[e?"lineTo":"moveTo"](Math.cos(s)*n,Math.sin(s)*n)}return new Jn(t,{depth:i*.26,bevelEnabled:!0,bevelSize:i*.1,bevelThickness:i*.1,bevelSegments:2}).translate(0,0,-i*.13)},J_=()=>{let i=new qn;return i.moveTo(0,.95),i.quadraticCurveTo(.45,.75,.8,.75),i.quadraticCurveTo(.85,-.45,0,-1),i.quadraticCurveTo(-.85,-.45,-.8,.75),i.quadraticCurveTo(-.45,.75,0,.95),i},Oh={magnet(i){let t=new he;i(new Yn(.62,.24,10,24,Math.PI),"#d3273e",t).rotation.z=Math.PI;for(let e of[-1,1])i(new ie(.24,.24,.5,14),"#d3273e",t).position.set(e*.62,.25,0),i(new ie(.245,.245,.3,14),"#e9eef5",t).position.set(e*.62,.64,0);return t.position.y=-.1,t},schild(i){let t=new he,e=(s,r,o)=>{let a=i(new Jn(J_(),{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04}),r,t);return a.scale.set(s,s,1),a.position.z=o,a};return e(1.05,"#f2b21c",-.08),e(.86,"#2f8fe0",0),i(_d(.42),"#ffffff",t).position.set(0,.05,.17),t},doppel(i){let t=new he;return[[-.42,.12,-.1,.72,.2],[.46,-.22,.2,.6,-.2]].forEach(([e,n,s,r,o])=>{let a=i(_d(r),"#ffc21f",t,"#a86400");a.position.set(e,n,s),a.rotation.z=o}),t},sprung(i){let t=new he;for(let e of[-1,1]){let n=new he;n.position.set(e*.42,-.35,e*.12),i(new os(.5,.42,1.15,3,.16),"#2f8fe0",n).position.set(0,0,.18),i(new ie(.25,.26,.6,12),"#2f8fe0",n).position.set(0,.38,-.12),i(new ie(.29,.29,.12,12),"#ffffff",n).position.set(0,.7,-.12),i(new os(.54,.12,1.2,2,.05),"#ffffff",n).position.set(0,-.23,.18);for(let s=0;s<3;s++){let r=i(new Ce(.5,8,6),"#ffd84d",n);r.scale.set(.09,.2,.75-s*.14),r.position.set(e*.3,.5-s*.17,-.42),r.rotation.x=.45-s*.12}t.add(n)}return t.rotation.y=.7,t},schirm(i,t){let e=new he;t(ql(["#e2344a","#fff4e6"]),e).position.y=.35,t(Zl(),e),t(Yl(),e).position.y=-2.45,e.scale.setScalar(.52),e.position.y=.35;let n=new he;return n.add(e),n}};window.Schau=(i,t={})=>{let e=new qi({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.toneMapping=Ai,e.toneMappingExposure=1.08;let n=Math.min(devicePixelRatio||1,2),s=new yi,r=new _n(30,1,.1,700),o=new Si("#eaf3ff","#a88f78",2.1),a=new bi("#fff1d8",2.7);a.position.set(-4,8,9),s.add(o,a);let l=null,c=null,h=null,f=null,u="",d=0,m=0,v=0,p=null,x=0,y=0,E=new V,w=new V,P=Ue({vertexColors:!0}),S=Ue({vertexColors:!0,side:Oe}),g=(tt,k,Z,bt)=>{let kt=new $t(tt,Ue({color:k,flatShading:!1,emissive:bt||k,emissiveIntensity:bt?1:.14}));return Z.add(kt),kt},M=(tt,k,Z=S)=>{let bt=new $t(tt,Z);return k.add(bt),bt},A=[],_=new Ce(.5,6,5),R=(tt,k,Z,bt,kt,C,L,ct,lt,dt)=>{let vt=new $t(_,new tn({color:L,fog:!1}));vt.position.set(tt*.8,k+4,Z),l.add(vt),A.push({m:vt,v:new V(bt,kt,C),s:ct,l:lt,g:dt,a:lt})},O=tt=>{A=A.filter(k=>(k.l-=tt,k.v.y-=k.g*tt,k.m.position.addScaledVector(k.v,tt),k.m.scale.setScalar(Math.max(.001,k.s*Math.min(1,k.l/k.a*1.6))),k.l>0?!0:(l.remove(k.m),k.m.material.dispose(),!1)))},I=()=>{A=[],l&&(s.remove(l),l.traverse(tt=>{var k,Z;(k=tt.geometry)==null||k.dispose(),tt.material&&tt.material!==P&&tt.material!==S&&((Z=tt.material.map)==null||Z.dispose(),tt.material.dispose())}),l=c=h=f=null)},F=(tt,k)=>{let Z=[],bt=[],kt=wo(),C=k?1:0;Z.push(Lt(Tt(new ie(6.2,5,1.2,18),kt[0],.05),0,-.6,0),Lt(Tt(new ie(5,2.4,1.8,14),"#9b7b58",.08),0,-2.05,0),...wn(-1.2,0,-.6,.62,.35,bt)),C||Z.push(...xn(3.3,0,-1.4,1.25),...xn(-4.4,0,-1,1.05),...An(2.9,0,1.9,1.05,"#5da84a"),...An(-3.7,0,2.2,.85,"#79b84e"));for(let L=0;L<30;L++){let ct=D(Je),lt=D(5.6,2);Z.push(Lt(Tt(new an(.13,0),Qt(["#fff","#ffd84d","#ff7fa8","#b58cff"])),Math.cos(ct)*lt,.1,Math.sin(ct)*lt))}M(Gn(Z),tt,P),bt.length&&M(Gn(bt),tt,new tn({color:"#4a3426"}))};function G(tt,k,Z){var kt;if(I(),Bs(k),l=new he,s.add(l),u=tt,dn.value.set(0,0),tt==="gad"){let C=((kt=Oh[k.gad])==null?void 0:kt.call(Oh,g,M))||new he;l.add(C),f=C,E.set(0,.35,5.6),w.set(0,0,0),v=0;return}if(tt==="fs"){let C=new he;M(ql((Bh[k.fs]||zh)[0]),C).position.y=.05,M(Zl(),C,P),M(Yl(),C,P).position.y=-2.45,l.add(C),f=C,E.set(0,.2,9.6),w.set(0,-.85,0),v=0;return}if(tt==="wu"){let C=new he,L=Jl[k.wu];["\u0433","\u04CF","\u0430"].forEach((ct,lt)=>{let dt=kh(ct,(L==null?void 0:L[0])||["#d3273e","#1f8a55","#1f7ac4"][lt]),vt=new $t(new os(1,1,1,3,.11),new bn({map:dt,emissiveMap:dt,emissive:"#222"}));vt.position.set([-.62,.62,0][lt],[-.5,-.5,.55][lt],0),vt.rotation.y=[.2,-.15,.1][lt],C.add(vt)}),l.add(C),f=C,E.set(0,.7,5.4),w.set(0,0,0),v=0;return}if(["turm","jz","hi","fa"].includes(tt)){let C=new he;F(C,tt==="turm"||tt==="fa"),l.add(C),f=C,v=0,h=zs(l,R),tt==="hi"?(C.position.y=-3.5,E.set(0,2.5,30),w.set(0,t.klein?7.5:6,0)):tt==="fa"?(E.set(1,10,14),w.set(-.2,8.6,0)):tt==="turm"?(E.set(0,8,23),w.set(-.8,4.7,0)):(E.set(0,8,25),w.set(0,3.6,0));return}c=To(Z);let bt=new he;bt.add(c.g),c.g.position.y=.02,M(Gn([Lt(Tt(new ie(1.05,1.15,.22,20),"#cbb294",.05),0,-.12,0),Lt(Tt(new ie(1.2,1.3,.16,20),"#a88d70",.05),0,-.31,0)]),bt,P),l.add(bt),f=bt,v=tt==="uh"||tt==="rue"?.45:Math.PI+.28,t.klein?(E.set(0,1.5,6.3),w.set(0,1.12,0)):(E.set(0,1.45,7.2),w.set(0,.98,0))}let et={kopf:[[0,2.12,3.3],[0,2.02,0]],br:[[0,2.02,2.5],[0,1.97,0]],st:[[0,.75,3],[0,.32,0]]},z=(tt,k)=>{r.position.copy(tt),r.lookAt(k),r.updateMatrixWorld()},Q=(tt,k)=>{r.aspect=tt/k,r.fov=30/Math.min(1,r.aspect*1.05),r.updateProjectionMatrix()},W=tt=>{c&&c.step(tt,.9,d,{air:0}),h==null||h(tt,d,d*2),O(tt),f&&(f.rotation.y=m+(["hi","jz","turm","fa"].includes(u)?d*.18:c?Math.sin(d*.7)*.3*(t.calm?0:1):Math.sin(d*.9)*.5))},B=()=>{let tt=i.clientWidth||1,k=i.clientHeight||1;e.setPixelRatio(n),e.setSize(tt,k,!1),Q(tt,k)},Y=()=>{z(E,w),e.render(s,r)},K=null;if(!t.klein){i.prepend(e.domElement),B(),K=new ResizeObserver(()=>{B(),Y()}),K.observe(i);let tt=e.domElement;tt.style.touchAction="pan-y",tt.onpointerdown=Z=>{p=Z.clientX;try{tt.setPointerCapture(Z.pointerId)}catch{}},tt.onpointermove=Z=>{p!==null&&(m+=(Z.clientX-p)*.012,v=m,p=Z.clientX)},tt.onpointerup=tt.onpointercancel=()=>{p=null};let k=Z=>{x=requestAnimationFrame(k);let bt=Math.min(.05,(Z-y)/1e3);y=Z,!(bt<=0)&&(d+=bt,m=Kt(m,v,1-Math.exp(-bt*7)),W(bt),Y())};y=performance.now(),x=requestAnimationFrame(k)}return e.domElement.addEventListener("webglcontextlost",tt=>{var k;tt.preventDefault(),(k=t.lost)==null||k.call(t)}),{canvas:e.domElement,draw:Y,zeig(tt,k,Z){let bt=!l;if(G(tt,k,Z),bt)m=v;else if(c){for(;v-m>Math.PI;)m+=Je;for(;m-v>Math.PI;)m-=Je}},bild(tt,k,Z,bt=144){e.setPixelRatio(1),e.setSize(bt,bt,!1),Q(bt,bt),G(tt,{[tt]:k},Z),m=v,d=1.1;for(let C=0;C<(k==="feuerwerk"?20:8);C++)W(.05);f&&(f.rotation.y=v+(c?0:["turm","fa","jz","hi"].includes(tt)?.15:-.35));let kt=et[tt];return kt&&(E.set(...kt[0]),w.set(...kt[1])),Y(),e.domElement.toDataURL("image/webp",.85)},destroy(){cancelAnimationFrame(x),K==null||K.disconnect(),I(),P.dispose(),S.dispose(),e.dispose(),e.forceContextLoss(),e.domElement.remove()},_:{step(tt){d+=tt,m=v,W(tt),Y()}}}};var vd={gruen:["#1d9a50","#0b4a26"],gold:["#f7b51e","#7a5200"]},Gh=["#ffe27a","#ffc21f","#fff","#ffb02e"],$l=["#ffe27a","#ff5c72","#5fd4ff","#7bea8f","#fff","#c79bff"];function Vh(i,t){let e=xd(),n=e.g.position,s=new V,r=new V,o=0,a=0,l=0;return e.g.scale.setScalar(t),e.g.rotation.order="YXZ",e.g.traverse(c=>{c.frustumCulled=!1}),i.S.add(e.g),{p:n,look(c,h,f){s.copy(n).sub(r).divideScalar(Math.max(c,.001)),r.copy(n);let u=Math.hypot(s.x,s.z);if(u>.4){let d=Math.atan2(s.x,s.z)-o;d=Math.atan2(Math.sin(d),Math.cos(d));let m=1-Math.exp(-c*9);o+=d*m,a=Kt(a,_e(-d*1.6,-.9,.9),m)}l+=c*Kt(4,17,f),e.pose(0,h,l),e.g.rotation.set(_e(-Math.atan2(s.y,Math.max(u,2)),-.7,.7),o,a)}}}var Bh={gold:[["#f4b526","#fff3c4"],["#ffd05a","#e09a10"]],nacht:[["#1a2152","#c9b8ff"],["#2a1f5c","#7fd4ff"]],regenbogen:[Fs]},zh=[["#d3273e","#fff4e6"],["#1f7ac4","#fff4e6"],["#1f8a55","#ffe9a8"],["#7a46b8","#ffd9ec"],["#e8842a","#fff4e6"]],ql=i=>{let e=Tt(new Ce(1.75,24,6,0,Je,0,1.35).scale(1,.72,1),"#fff"),n=e.attributes.position,s=e.attributes.color,r=new Gt;for(let o=0;o<n.count;o+=3){let a=0,l=0;for(let c=0;c<3;c++)a+=n.getX(o+c),l+=n.getZ(o+c);r.set(i[Math.floor((Math.atan2(l,a)/Je+1)*12)%i.length]).multiplyScalar(D(1.02,.97));for(let c=0;c<3;c++)s.setXYZ(o+c,r.r,r.g,r.b)}return e},Yl=()=>{let i=[yt(1.02,.92,1.02,"#c98d4e",0,0,0,.05)];for(let t of[-.42,.42])for(let e of[-1,1])i.push(yt(1.18,.17,.13,"#8a5a32",0,t,e*.53),yt(.13,.17,1.18,"#8a5a32",e*.53,t,0));for(let t of[-1,1])for(let e of[-1,1])i.push(yt(.15,1,.15,"#7a4c28",t*.53,0,e*.53));return i.push(yt(.2,.98,1.2,"#e8c15a",0,.01,0),yt(1.2,.98,.2,"#e8c15a",0,.01,0)),Gn(i)},Zl=()=>{let i=[],t=new V,e=new V,n=new Sn,s=new V(0,1,0);for(let r=0;r<8;r++){let o=r/8*Je+.2;t.set(Math.cos(o)*1.7,.3,Math.sin(o)*1.7),e.set(Math.sign(Math.cos(o))*.4,-1.95,Math.sign(Math.sin(o))*.4);let a=t.clone().sub(e),l=Tt(new ie(.018,.018,a.length(),4),"#f4e9d2");l.applyQuaternion(n.setFromUnitVectors(s,a.normalize())),l.translate((t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2),i.push(l)}return Gn(i)},Jl={holz:["#7a4c28","#e9c48e"],eis:["#3fa9dc","#e6f8ff"],gold:["#d9940c","#fff0b8"]},kh=(i,t)=>{var o;let e=document.createElement("canvas");e.width=e.height=160;let n=e.getContext("2d");n.fillStyle=t,n.fillRect(0,0,160,160),n.fillStyle=((o=Jl[ys("wu")])==null?void 0:o[1])||"#fff6e6",n.beginPath(),n.roundRect(17,17,126,126,24),n.fill(),n.strokeStyle="rgb(90 50 20/.25)",n.lineWidth=4,n.stroke(),n.fillStyle="#2a1712",n.textAlign="center",n.textBaseline="alphabetic";let s=108;do n.font=`800 ${s}px "Fira Sans","Noto Sans",system-ui,sans-serif`;while(n.measureText(i).width>108&&(s-=4)>40);n.fillText(i,80,80+s*.27);let r=new Mi(e);return r.colorSpace=vn,r.anisotropy=4,r};window.Fang=(i,t)=>{let e=Xl(i,t,{river:-5,clear:(g,M,A)=>A>.8&&M>-7&&Math.abs(g)<9}),{S:n,view:s}=e,r=10.2,o=.75;Object.assign(s,{y:5.6,w:8.4,h:11.6,pitch:.1});let a=Yl(),l=Zl(),c=Ue({vertexColors:!0,side:Oe}),h=null,f=[],u=Vh(e,1.5),d="orbit",m=0,v=null,p=new V,x=1,y=0,E=new V,w={};u.p.set(-14,9,-10);let P=()=>{let g=new he,M=new he,A=e.mesh(a,e.vm,g),_=e.mesh(ql(Qt(Bh[ys("fs")]||zh)),c,M);return _.position.y=.05,e.mesh(l,e.vm,M).castShadow=!1,M.position.y=2.45,g.add(M),n.add(g),{g,top:M,box:A,c:_}},S=(g,M)=>{let A=g.top.getWorldPosition(new V);n.add(g.top),g.top.position.copy(A),f.push({m:g.top,c:g.c,v:M,l:1.1})};return e.tick=(g,M)=>{var A,_;if((A=t.tick)==null||A.call(t,g),h&&h.state==="fall"){h.t+=g;let R=_e(h.t/h.s),O=1+Math.min(1,y*.06);h.g.position.set(h.x+Math.sin(h.t*1.5+h.a)*.42*O*e.C,Kt(r,o,R),0),h.g.rotation.z=Math.cos(h.t*1.5+h.a)*.13*O*e.C,h.g.rotation.y=h.a+h.t*.35,h.g.scale.setScalar(h.t<.3?Kt(.3,1,1-(1-h.t/.3)**3):1),h.c.scale.set(1+Math.sin(M*5)*.02,1+Math.sin(M*5+1)*.04,1+Math.sin(M*5)*.02),R>=1&&(h.state="land",(_=t.land)==null||_.call(t))}if((h==null?void 0:h.state)==="crash"&&(h.v+=30*g,h.g.position.y-=h.v*g,h.g.rotation.x+=g*3,h.g.position.y<=o-.1)){let R=h.g.position;n.remove(h.g);for(let O=0;O<12;O++){let I=e.mesh(Lt(Tt(new me(D(.95,.4),.12,.22),Qt(["#c98d4e","#8a5a32","#e0b272","#e8c15a"]),.1),0,0,0),e.vm);I.position.set(R.x+D(.4,-.4),.5+D(.5),R.z+D(.4,-.4)),e.debris(I,new V(D(6,-6),D(9,4),D(5,-3)))}e.dust(R.x,.3,R.z,26,.4),e.shake(.45),h=null}if(f=f.filter(R=>(R.l-=g,R.v.y+=g*2,R.m.position.addScaledVector(R.v,g),R.m.rotation.z-=R.v.x*g*.35,R.c.scale.y=Kt(R.c.scale.y,.35,g*5),R.m.scale.setScalar(_e(R.l*1.6,.001,1)),R.l>0?!0:(n.remove(R.m),R.c.geometry.dispose(),!1))),m+=g,d==="orbit"){let R=M*.55;E.set(Math.sin(R)*8.5,9.2+Math.sin(M*.9)*.9,-9+Math.cos(R)*6),u.p.lerp(E,1-Math.exp(-g*Math.min(2.2,.4+m)))}else if(d==="grab"){let R=_e(m/.34);E.copy(v.g.position),E.y+=1.25,u.p.lerpVectors(p,E,R*R*(1.6-.6*R)),u.p.y+=Math.sin(R*Math.PI)*1.1,R>=1&&(d="carry",m=0,p.copy(u.p),S(v,new V(-x*2.5,2,-2)),e.burst(v.g.position.x,v.g.position.y,0,44,Gh,6.5),e.burst(v.g.position.x,v.g.position.y,0,14,["#7bea8f"],4))}else{let R=m/1.05;u.p.set(p.x+x*(R*2+R*R*9),p.y-Math.sin(_e(R*2.2)*Math.PI)*.5+R*R*6.5,p.z+Math.sin(R*2.2)*3.2),v.g.position.set(u.p.x,u.p.y-1.3,u.p.z),v.g.rotation.z=-x*.3+Math.sin(m*9)*.12,Math.random()<g*50&&e.emit(u.p.x,u.p.y-1.4,u.p.z,D(.6,-.6),D(.4),D(.6,-.6),Qt(Gh),.22,.7,2),R>=1&&(n.remove(v.g),v=null,d="orbit",m=0)}u.look(g,M,d==="orbit"?.25+.25*Math.sin(M*.8):1)},e.after=()=>{var g,M;if((h==null?void 0:h.state)==="fall"){let A=h.g.position;(g=t.frame)==null||g.call(t,e.proj(A.x,A.y-.75,A.z,w))}else(M=t.frame)==null||M.call(t,null)},{...e.start(),drop(g,M){y=M,h&&n.remove(h.g),h=Object.assign(P(),{state:"fall",t:0,s:g,x:D(2.1,-2.1),a:D(6),v:0}),h.g.position.set(h.x,r,0)},result(g){h&&(g?(v&&n.remove(v.g),v=h,h=null,v.g.scale.setScalar(1),x=v.g.position.x>0?-1:1,d="grab",m=0,p.copy(u.p),p.distanceTo(v.g.position)>13&&p.sub(v.g.position).setLength(13).add(v.g.position)):(h.state="crash",h.v=4,S(h,new V(D(2,-2),1.5,-1))))}}};window.Salat=(i,t)=>{let e=Xl(i,t,{river:13,day:1,clear:(S,g,M)=>g>-6&&Math.abs(S)<7+M}),{S:n,view:s}=e,r=5.25,o=["#d3273e","#e8842a","#1f8a55","#1f7ac4","#7a46b8","#c23a86"];Object.assign(s,{y:3.2,w:9.5,h:10.4,pitch:.13});{let S=[],g=[],M=["#cbb294","#bfa588","#d3bc9f","#c4ab8e"],A=(_,R,O,I,F,G,et=.62)=>{for(let z=O,Q=0;z<I-.01;z+=et,Q++)for(let W=_-(Q%2?.7:0);W<R;){let B=D(1.7,1),Y=Math.max(_,W),K=Math.min(R,W+B);K-Y>.12&&S.push(yt(K-Y-.04,et-.04,G+D(.08),bo(Q,Qt(M)),(Y+K)/2,z+et/2,F,.05)),W+=B}};A(-4.75,4.75,-.4,.22,3.1,1.7),A(-4.75,4.75,-.4,2.08,1.5,1.7),A(-4.75,4.75,-.4,2.7,.1,1.3),A(-4.6,4.6,r-.72,r-.1,-.3,1.7),S.push(yt(9.9,.16,1.95,Os(0,"#a88d70"),0,r-.05,-.3));for(let _ of[-1,1])A(_*3.7-.55,_*3.7+.55,2.7,r-.72,-.4,1.2),S.push(...wn(_*4.75,-.2,-2.7,.6,_*-.3,g)),S.push(ln(_*5.5,.1,3.2,.55,"#a39d95"),ln(_*5.9,.05,2.2,.35,"#8d8a86"));S.push(Lt(Tt(new ie(9,9.6,.3,24),"#d9c193",.04),0,-.14,1)),e.mesh(Gn(S)),e.mesh(Gn(g),e.wm).castShadow=!1}let a=Ue({color:"#ffffff",transparent:!0,opacity:.42,depthWrite:!1}),l=new os(1,1,1,2,.12),c=[...Array(9)].map(()=>{let S=e.mesh(l,a);return S.visible=!1,S.castShadow=!1,S}),h=new os(1,1,1,3,.11),f=[],u=[],d=0,m=1,v="",p=0,x=Vh(e,1.1),y=.36,E=S=>[(S-(d-1)/2)*(m+.08),r+.05+m/2,.05],w=(S,g,M,A=0,_=1.6)=>{S.a=[S.g.position.x,S.g.position.y,S.g.position.z,S.g.scale.x],S.b=[...g,M],S.t=-A,S.h=_,S.spin=(g[0]>=S.a[0]?-1:1)*e.C};e.tick=(S,g)=>{var A;(A=t.tick)==null||A.call(t,S),p+=S,c.forEach((_,R)=>{_.visible=R<d&&!f.some(O=>O.j===R&&O.t>=O.d*.8)}),f.forEach((_,R)=>{var et;let O=_.g;if(_.rest+=S,_.t<_.d){_.t+=S;let z=_e(_.t/_.d);if(_.t>=0){let Q=_.drop?z*z:Io(z);for(let W=0;W<3;W++)O.position.setComponent(W,Kt(_.a[W],_.b[W],Q));_.drop||(O.position.y+=Math.sin(z*Math.PI)*_.h),O.scale.setScalar(Kt(_.a[3],_.b[3],Q)),O.rotation.set(0,_.drop?0:Math.sin(z*Math.PI)*.3,_.spin*Q*Je),z>=1&&(_.drop=!1,_.d=y,_.rest=0,O.rotation.set(0,0,0),e.dust(_.b[0],_.b[1]-_.b[3]/2,_.b[2]+.2,5,_.b[3]*.4),_.quiet||(et=t.landed)==null||et.call(t),_.quiet=!1)}}else{let z=0,Q=0,W=0,B=1;if(_.rest<.28&&(B=1-Math.sin(_.rest/.28*Math.PI)*.17),v==="good"&&_.j>=0){let Y=(p-.25-_.j*.07)%1.7;Y>0&&Y<.5&&(z=Math.sin(Y/.5*Math.PI)*.75,W=Y/.5*Je*e.C)}else v==="bad"&&_.j>=0?Q=Math.sin(p*48)*.12*Math.max(0,1-p/.6)*e.C:_.j<0&&(W=Math.sin(g*1.7+R*1.9)*.09*e.C);O.position.set(_.b[0]+Q,_.b[1]+z-(1-B)*_.b[3]/2,_.b[2]),O.rotation.set(0,W,0),O.scale.set(_.b[3]*(2-B),_.b[3]*B,_.b[3]*(2-B))}let I=_.m,F=v==="good"?1:0,G=v==="bad"&&_.j>=0?1:0;_.gold=Kt(_.gold,F*(_.j>=0&&p>.2+_.j*.07?1:0),S*12),_.red=Kt(_.red,G,S*14),I.emissive.setRGB(.5*_.gold+.6*_.red+(_.fix?.1:0),.3*_.gold+(_.fix?.13:0),.02*_.gold),I.color.setRGB(1,1-.12*_.gold-.55*_.red,1-.5*_.gold-.55*_.red)}),u=u.filter(_=>(_.v.y-=26*S,_.g.position.addScaledVector(_.v,S),_.g.rotation.x+=S*_.v.z,_.g.rotation.z-=S*_.v.x,(_.l-=S)>0?!0:(n.remove(_.g),_.m.map.dispose(),_.m.dispose(),!1)));let M=g*.4;x.p.set(Math.sin(M)*8,10.6+Math.sin(g*.7),-11+Math.cos(M)*5),x.look(S,g,.3+.3*Math.sin(g*.6)),v==="good"&&p<2.4&&Math.random()<S*7&&e.burst(D(5,-5),D(10.5,8),-3,26,$l,5,4)};let P=f.map(()=>0);return e.after=()=>{var S;P.length=f.length,f.forEach((g,M)=>{let A=g.b;P[M]=e.proj(A[0],A[1],A[2]+A[3]/2,P[M]||{}),P[M].s=A[3]*P[M].k}),(S=t.frame)==null||S.call(t,P)},{...e.start(),word(S){for(let A of f)A.v=new V(D(5,-5),D(9,5),D(5,2)),A.l=1,u.push(A);v="",d=S.length,m=Math.min(1.3,8.7/d-.08);let g=d<5?[d]:[Math.ceil(d/2),Math.floor(d/2)],M=[...o].sort(()=>Math.random()-.5);f=S.map((A,_)=>{var Q;let R=_<g[0]?0:1,O=_-(R?g[0]:0),I=kh(A,((Q=Jl[ys("wu")])==null?void 0:Q[0])||M[_%6]),F=pn(new bn({map:I,emissiveMap:I})),G=new $t(h,F);G.castShadow=G.receiveShadow=!0,G.frustumCulled=!1,n.add(G);let et=[(O-(g[R]-1)/2)*1.72,R?.92:2.78,R?3.05:1.55];g.length===1&&(et[1]=2.78),G.position.set(et[0],et[1]+9+_*.4,et[2]),G.scale.setScalar(1.36);let z={g:G,m:F,home:et,j:-1,gold:0,red:0,rest:9,drop:!0,d:.42,quiet:_%2===1};return w(z,et,1.36,.12+_*.05),z}),c.forEach((A,_)=>{if(A.visible=_<d,_<d){let R=E(_);A.position.set(...R),A.scale.setScalar(m*.94)}})},place(S,g=0){f.forEach((M,A)=>{let _=S.indexOf(A);if(M.fix=_>=0&&_<g,_===M.j)return;let R=_>=0;M.d=y,M.drop=!1,M.j=_,w(M,R?E(_):M.home,R?m:1.36,0,R?1.5:.9)})},mood(S){if(v=S,p=0,S==="bad"&&e.shake(.3),S==="good")for(let g of[-1,1])e.burst(g*4.6,r+1,.4,34,$l,7)}}};window.Turm=(i,t)=>{let n=Xl(i,t,{river:-13,clear:(I,F,G)=>Math.hypot(I,F)<6.4+G||F>-5&&Math.abs(I)<8&&G>.3}),{S:s,view:r}=n,o=1.12,a=new he;s.add(a);let l=["#cdb08c","#b8986f","#d9bf98","#a98a66","#e3cda8","#c2a27c"],c=I=>1.85-I*.075;{let I=[Lt(Tt(new ie(3.5,3.8,.36,12),"#a89a86",.06),0,.02,0),Lt(Tt(new ie(3.1,3.2,.2,12),"#c9b79c",.05),0,.26,0)];for(let F of[-1,1])for(let G=0;G<13;G++)I.push(Lt(Tt(ri(new me(.8,.5,.55),.08),Qt(l),.07),F*4.7+D(.9,-.9),.25+Math.floor(G/6)*.42,1.6+D(.8,-.8),0,D(3)));n.mesh(Gn(I))}function h(I){let F=[],G=[],et=[],z=.36+(I+.5)*o,Q=(K,tt,k,Z,bt,kt,C=bo(I,Qt(l)))=>F.push({g:Tt(ri(new me(K,tt,k),.025),C,.06),p:new V(Z,bt,kt)});if(I===9){for(let K=0;K<6;K++){let tt=3-K*.44;Q(tt,.34,tt,0,z-o/2+.17+K*.34,0,Os(K,K%2?"#8f7a66":"#a08a74"))}return F.push({g:Tt(new ze(.2,.95,4),"#efe3cf"),p:new V(0,z-o/2+2.5,0)}),{o:F,fix:G,lit:et}}let W=c(I)+(I===8?.2:0),B=2*W-.6,Y=I%2?[.22,.4,.38]:[.4,.24,.36];for(let K=0;K<4;K++){let tt=-W;for(let k of Y){let Z=k*B,bt=tt+Z/2,kt=W-.3;tt+=Z;let[C,L]=[[bt,kt],[kt,-bt],[-bt,-kt],[-kt,bt]][K];K%2?Q(.6,o-.04,Z-.04,C,z,L):Q(Z-.04,o-.04,.6,C,z,L)}}if(G.push(yt(2*W-.7,o,2*W-.7,bo(I,"#8a7258"),0,z,0)),I===0)G.push(yt(1,.98,.12,"#8f7a66",0,z-.05,W+.02),yt(.7,.86,.14,"#4a3222",0,z-.1,W+.05),yt(.08,.08,.08,"#e8c15a",.2,z-.1,W+.14));else if(I===2||I===4||I===6)for(let[K,tt]of[[0,1],[1,0],[-1,0],[0,-1]])G.push(yt(K?.1:.62,.86,tt?.1:.62,"#8f7a66",K*(W+.02),z,tt*(W+.02))),et.push(Lt(new me(K?.12:.36,.6,tt?.12:.36),K*(W+.05),z,tt*(W+.05)));else if(I===8)for(let[K,tt]of[[0,1],[1,0],[-1,0],[0,-1]])G.push(yt(K?.42:1.1,.8,tt?.42:1.1,Os(1,"#a89077"),K*(W+.15),z,tt*(W+.15)),yt(K?.3:.9,.24,tt?.3:.9,Os(0,"#8f7a66"),K*(W+.1),z-.5,tt*(W+.1)));return{o:F,fix:G,lit:et}}let f=To(t.girl);f.g.position.set(2.3,.1,3.5),f.g.scale.setScalar(.95),f.g.traverse(I=>{I.frustumCulled=!1}),s.add(f.g);let u=0,d=0,m=0,v=Vh(n,1.15),p=[],x=.4,y=.026,E=0,w=0,P=null,S=new oo("#ffb060",0,40,1.2);S.position.set(-3.5,6,9),s.add(S);let g=new Sn,M=new Nn,A=new Sn,_=I=>{if(!I.m){for(let F of I.st)a.remove(F.m);I.m=new he,a.add(I.m),n.mesh(Gn([...I.c.o.map(F=>F.g.clone().translate(F.p.x,F.p.y,F.p.z)),...I.c.fix]),n.vm,I.m),I.c.lit.length&&(n.mesh(Gn(I.c.lit),n.wm,I.m).castShadow=!1)}},R=()=>{if(w)return;let I=p.length*o;Object.assign(r,{y:Math.max(3.1,I-.4),w:7.6,h:8.4,pitch:.17})};R(),n.tick=(I,F)=>{var z;(z=t.tick)==null||z.call(t,I);for(let Q of p)if(Q.m){if(Q.pop>0){Q.pop=Math.max(0,Q.pop-I);let W=Math.sin(Q.pop/.3*Math.PI)*.045;Q.m.scale.set(1+W,1,1+W)}}else{Q.t+=I;let W=!0;Q.st.forEach((B,Y)=>{var bt;let K=_e((Q.t-Y*y)/x);if(K<1&&(W=!1),B.m.visible=K>0,!K||B.ok)return;let tt=Io(K),k=Q.c.o[Y].p;B.m.position.lerpVectors(B.a,k,tt),B.m.position.y+=Math.sin(K*Math.PI)*2.1;let Z=Math.sin(K*Math.PI)*1.5;B.m.position.x+=Z*Math.sign(B.a.x),B.m.quaternion.copy(A.setFromEuler(B.r)).slerp(g.identity(),tt),K>=1&&(B.ok=!0,n.dust(k.x,k.y-o/2,k.z,2,.3),Y%3===0&&((bt=t.landed)==null||bt.call(t,Y)))}),W&&(_(Q),Q.pop=.3,n.dust(0,.4+(p.indexOf(Q)+.05)*o,0,18,1.9),n.shake(.18),p.length===10&&!w&&O())}E=Math.max(0,E-I),a.rotation.z=Math.sin(E*17)*.028*E*n.C,d-=20*I,u=Math.max(0,u+d*I),u===0&&m>0&&(m--,d=6.6),f.step(I,0,F,{air:_e(u/.45)}),f.g.position.y=.1+u,f.g.rotation.y=Math.PI*1.12+Math.sin(F*.8)*.18;let G=p.length*o,et=F*(w?.9:.5);if(v.p.set(Math.sin(et)*(w?6.5:8),Math.max(6.5,G+2.2)+Math.sin(F*.8)*.7,Math.cos(et)*(w?6.5:4)-(w?0:7)),v.look(I,F,.35+.3*Math.sin(F*.6)),w){if(w+=I,S.intensity=Kt(S.intensity,46+Math.sin(F*9)*3,I*2),r.yaw=Math.sin(w*.55)*.75*n.C,Math.random()<I*5&&n.burst(D(6,-6),D(16,9),D(-1,-5),42,[Qt($l),Qt($l),"#fff"],7,3.5),P){P.f.position.y=Kt(.2,1.25,Io(w/1.1));let Q=P.f.geometry.attributes.position;for(let W=0;W<Q.count;W++){let B=Q.getX(W)/1.6+.5;Q.setZ(W,Math.sin(B*6-F*7)*.16*B)}Q.needsUpdate=!0}m<1&&(m=1)}};function O(){var G,et,z;w=.001,n.day(3),Object.assign(r,{y:7.4,w:9.4,h:16.4,pitch:.1});let I=new he;I.position.set(0,.36+9*o+2.7,0),n.mesh(new ie(.05,.05,2.2,6).translate(0,.8,0),Ue({color:"#5b4633"}),I);let F=n.mesh(new $e(1.6,.95,8,1).translate(0,0,0),Ue({color:((G=vd[ys("fa")])==null?void 0:G[0])||"#e02b41",side:Oe,emissive:((et=vd[ys("fa")])==null?void 0:et[1])||"#8a1226",emissiveIntensity:.5}),I);F.position.x=.85,s.add(I),P={g:I,f:F},n.burst(0,10*o+1,0,70,Gh,9),(z=t.finished)==null||z.call(t)}return{...n.start(),add(){p.forEach(_);let I=p.length;if(I>=10)return;let F=h(I),G=F.o.map((et,z)=>{let Q=n.mesh(et.g,n.vm,a);Q.visible=!1;let W=z%2?1:-1;return{m:Q,a:new V(W*4.7+D(.6,-.6),.8,1.6+D(.6,-.6)),r:new Nn(D(3),D(3),D(3))}});p.push({c:F,st:G,t:0,m:null,pop:0}),m=2,n.day(I+1<4?0:I+1<8?1:2),R()},drop(){n.shake(.5),E=1;let I=p.pop();if(!I)return n.dust(0,.5,0,24,2);_(I),a.remove(I.m),I.m.traverse(F=>{var G;return(G=F.geometry)==null?void 0:G.dispose()});for(let F of I.c.o){let G=n.mesh(F.g,n.vm);G.position.copy(F.p);let et=new V(F.p.x,0,F.p.z);et.length()<.2&&et.set(D(1,-1),0,D(1)),n.debris(G,et.setLength(D(6,3)).setY(D(6,2)),2.1)}n.dust(0,p.length*o+.6,0,30,1.7),R()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
