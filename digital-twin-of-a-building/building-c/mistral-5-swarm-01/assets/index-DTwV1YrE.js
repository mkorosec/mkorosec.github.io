const Cs={ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mf=0,Ul=1,yf=2,ku=1,Bu=2,fi=3,Ni=0,rn=1,Ze=2,Ii=0,Ps=1,Nl=2,Fl=3,Ol=4,Sf=5,Ki=100,Ef=101,wf=102,bf=103,Tf=104,Af=200,Rf=201,Cf=202,Pf=203,Wa=204,Xa=205,zf=206,Lf=207,Df=208,If=209,Uf=210,Nf=211,Ff=212,Of=213,kf=214,Ya=0,qa=1,Za=2,Ds=3,Ka=4,ja=5,Ja=6,$a=7,Hu=0,Bf=1,Hf=2,Ui=0,Vf=1,Gf=2,Wf=3,Vu=4,Xf=5,Yf=6,qf=7,Gu=300,Is=301,Us=302,Qa=303,tc=304,kr=306,Rr=1e3,Li=1001,ec=1002,An=1003,Zf=1004,Lo=1005,qn=1006,Zr=1007,Di=1008,ni=1009,Wu=1010,Xu=1011,po=1012,Kc=1013,$i=1014,Qn=1015,bo=1016,jc=1017,Jc=1018,mo=1020,Yu=35902,qu=35899,Zu=1021,Ku=1022,Nn=1023,go=1026,xo=1027,$c=1028,Qc=1029,ju=1030,tl=1031,el=1033,vr=33776,Mr=33777,yr=33778,Sr=33779,nc=35840,ic=35841,sc=35842,oc=35843,rc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,Mc=37819,yc=37820,Sc=37821,Ec=36492,wc=36494,bc=36495,Tc=36283,Ac=36284,Rc=36285,Cc=36286,Kf=3200,jf=3201,Ju=0,Jf=1,zi="",gn="srgb",Ns="srgb-linear",Cr="linear",xe="srgb",os=7680,kl=519,$f=512,Qf=513,tp=514,$u=515,ep=516,np=517,ip=518,sp=519,Bl=35044,Hl="300 es",ti=2e3,Pr=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,Pc=180/Math.PI;function Hs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function op(i,t){return(i%t+t)%t}function Kr(i,t,e){return(1-e)*i+e*t}function Ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const rp={DEG2RAD:Er};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),b=Math.atan2(T,p*M);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const _=a*M;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(o/2),d=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=s+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jr=new L,Vl=new On;class ne{constructor(t,e,n,s,o,r,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],T=s[2],b=s[5],E=s[8];return o[0]=r*x+a*M+c*T,o[3]=r*m+a*v+c*b,o[6]=r*p+a*_+c*E,o[1]=l*x+h*M+u*T,o[4]=l*m+h*v+u*b,o[7]=l*p+h*_+u*E,o[2]=d*x+f*M+g*T,o[5]=d*m+f*v+g*b,o[8]=d*p+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new ne;function Qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){const i=zr("canvas");return i.style.display="block",i}const Gl={};function _o(i){i in Gl||(Gl[i]=!0,console.warn(i))}function cp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Wl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===xe&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===xe&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return _o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return _o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const pe=lp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rs;class hp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=zr("canvas")),rs.width=t.width,rs.height=t.height;const s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=_i(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let up=0;class nl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push($r(s[r].image)):o.push($r(s[r]))}else o=$r(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function $r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dp=0;const Qr=new L;class hn extends es{constructor(t=hn.DEFAULT_IMAGE,e=hn.DEFAULT_MAPPING,n=Li,s=Li,o=qn,r=Di,a=Nn,c=ni,l=hn.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Hs(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qr).x}get height(){return this.source.getSize(Qr).y}get depth(){return this.source.getSize(Qr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Gu;hn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(f+1)/2,T=(p+1)/2,b=(h+d)/4,E=(u+x)/4,C=(g+m)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=b/n,o=E/n):_>T?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=b/s,o=C/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=E/o,s=C/o),this.set(n,s,o,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new hn(s);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends fp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class td extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pp extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,kn):kn.fromBufferAttribute(o,r),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Io.subVectors(this.max,js),as.subVectors(t.a,js),cs.subVectors(t.b,js),ls.subVectors(t.c,js),Mi.subVectors(cs,as),yi.subVectors(ls,cs),Bi.subVectors(as,ls);let e=[0,-Mi.z,Mi.y,0,-yi.z,yi.y,0,-Bi.z,Bi.y,Mi.z,0,-Mi.x,yi.z,0,-yi.x,Bi.z,0,-Bi.x,-Mi.y,Mi.x,0,-yi.y,yi.x,0,-Bi.y,Bi.x,0];return!ta(e,as,cs,ls,Io)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,as,cs,ls,Io))?!1:(Uo.crossVectors(Mi,yi),e=[Uo.x,Uo.y,Uo.z],ta(e,as,cs,ls,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oi=[new L,new L,new L,new L,new L,new L,new L,new L],kn=new L,Do=new ns,as=new L,cs=new L,ls=new L,Mi=new L,yi=new L,Bi=new L,js=new L,Io=new L,Uo=new L,Hi=new L;function ta(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Hi.fromArray(i,o);const a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const mp=new ns,Js=new L,ea=new L;class To{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(ea)),this.expandByPoint(Js.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ri=new L,na=new L,No=new L,Si=new L,ia=new L,Fo=new L,sa=new L;class il{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){na.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(na);const o=t.distanceTo(e)*.5,r=-this.direction.dot(No),a=Si.dot(this.direction),c=-Si.dot(No),l=Si.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(na).addScaledVector(No,d),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,o){ia.subVectors(e,t),Fo.subVectors(n,t),sa.crossVectors(ia,Fo);let r=this.direction.dot(sa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Si.subVectors(this.origin,t);const c=a*this.direction.dot(Fo.crossVectors(Si,Fo));if(c<0)return null;const l=a*this.direction.dot(ia.cross(Si));if(l<0||c+l>r)return null;const h=-a*Si.dot(sa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,o,r,a,c,l,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),o=1/hs.setFromMatrixColumn(t,1).length(),r=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,xp)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ei.crossVectors(n,yn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ei.crossVectors(n,yn)),Ei.normalize(),Oo.crossVectors(yn,Ei),s[0]=Ei.x,s[4]=Oo.x,s[8]=yn.x,s[1]=Ei.y,s[5]=Oo.y,s[9]=yn.y,s[2]=Ei.z,s[6]=Oo.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],T=n[15],b=s[0],E=s[4],C=s[8],y=s[12],S=s[1],z=s[5],F=s[9],N=s[13],G=s[2],U=s[6],O=s[10],Y=s[14],Z=s[3],at=s[7],et=s[11],vt=s[15];return o[0]=r*b+a*S+c*G+l*Z,o[4]=r*E+a*z+c*U+l*at,o[8]=r*C+a*F+c*O+l*et,o[12]=r*y+a*N+c*Y+l*vt,o[1]=h*b+u*S+d*G+f*Z,o[5]=h*E+u*z+d*U+f*at,o[9]=h*C+u*F+d*O+f*et,o[13]=h*y+u*N+d*Y+f*vt,o[2]=g*b+x*S+m*G+p*Z,o[6]=g*E+x*z+m*U+p*at,o[10]=g*C+x*F+m*O+p*et,o[14]=g*y+x*N+m*Y+p*vt,o[3]=M*b+v*S+_*G+T*Z,o[7]=M*E+v*z+_*U+T*at,o[11]=M*C+v*F+_*O+T*et,o[15]=M*y+v*N+_*Y+T*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*c*u-s*l*u-o*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*h-o*c*h)+m*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*d*l+x*c*f-a*m*f-u*c*p+a*d*p,v=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,_=h*x*l-g*u*l+g*a*f-r*x*f-h*a*p+r*u*p,T=g*u*c-h*x*c-g*a*d+r*x*d+h*a*m-r*u*m,b=e*M+n*v+s*_+o*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=M*E,t[1]=(x*d*o-u*m*o-x*s*f+n*m*f+u*s*p-n*d*p)*E,t[2]=(a*m*o-x*c*o+x*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(u*c*o-a*d*o-u*s*l+n*d*l+a*s*f-n*c*f)*E,t[4]=v*E,t[5]=(h*m*o-g*d*o+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*p-e*c*p)*E,t[7]=(r*d*o-h*c*o+h*s*l-e*d*l-r*s*f+e*c*f)*E,t[8]=_*E,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*p-e*u*p)*E,t[10]=(r*x*o-g*a*o+g*n*l-e*x*l-r*n*p+e*a*p)*E,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*E,t[12]=T*E,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(g*a*s-r*x*s-g*n*c+e*x*c+r*n*m-e*a*m)*E,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,x=r*h,m=r*u,p=a*u,M=c*l,v=c*h,_=c*u,T=n.x,b=n.y,E=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(d+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+v)*E,s[9]=(m-M)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=hs.set(s[0],s[1],s[2]).length();const r=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const l=1/o,h=1/r,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ti,c=!1){const l=this.elements,h=2*o/(e-t),u=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,x;if(c)g=o/(r-o),x=r*o/(r-o);else if(a===ti)g=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Pr)g=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ti,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,x;if(c)g=1/(r-o),x=r/(r-o);else if(a===ti)g=-2/(r-o),x=-(r+o)/(r-o);else if(a===Pr)g=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new L,Bn=new $t,gp=new L(0,0,0),xp=new L(1,1,1),Ei=new L,Oo=new L,yn=new L,Yl=new $t,ql=new On;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _p=0;const Zl=new L,us=new On,ai=new $t,ko=new L,$s=new L,vp=new L,Mp=new On,Kl=new L(1,0,0),jl=new L(0,1,0),Jl=new L(0,0,1),$l={type:"added"},yp={type:"removed"},ds={type:"childadded",child:null},oa={type:"childremoved",child:null};class tn extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new L,e=new _n,n=new On,s=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new ne}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Zl.copy(t).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt($s,ko,this.up):ai.lookAt(ko,$s,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ai),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}tn.DEFAULT_UP=new L(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new L,ci=new L,ra=new L,li=new L,fs=new L,ps=new L,Ql=new L,aa=new L,ca=new L,la=new L,ha=new ve,ua=new ve,da=new ve;class Yn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Hn.subVectors(s,e),ci.subVectors(n,e),ra.subVectors(t,e);const r=Hn.dot(Hn),a=Hn.dot(ci),c=Hn.dot(ra),l=ci.dot(ci),h=ci.dot(ra),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,li.x),c.addScaledVector(r,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,n),da.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ha,o.x),r.addScaledVector(ua,o.y),r.addScaledVector(da,o.z),r}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),ci.subVectors(t,e),Hn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;fs.subVectors(s,n),ps.subVectors(o,n),aa.subVectors(t,n);const c=fs.dot(aa),l=ps.dot(aa);if(c<=0&&l<=0)return e.copy(n);ca.subVectors(t,s);const h=fs.dot(ca),u=ps.dot(ca);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(fs,r);la.subVectors(t,o);const f=fs.dot(la),g=ps.dot(la);if(g>=0&&f<=g)return e.copy(o);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ps,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ql.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ql,a);const p=1/(m+x+d);return r=x*p,a=d*p,e.copy(n).addScaledVector(fs,r).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class oe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=op(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=fa(r,o,t+1/3),this.g=fa(r,o,t),this.b=fa(r,o,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return pe.workingToColorSpace(nn.copy(this),t),Math.round(ie(nn.r*255,0,255))*65536+Math.round(ie(nn.g*255,0,255))*256+Math.round(ie(nn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,o=nn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=gn){pe.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Bo);const n=Kr(wi.h,Bo.h,e),s=Kr(wi.s,Bo.s,e),o=Kr(wi.l,Bo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new oe;oe.NAMES=ed;let Sp=0;class Ao extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ps,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class vo extends Ao{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new L,Ho=new dt;let Ep=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),s=dn(s,this.array),o=dn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}}class nd extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class id extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wp=0;const Ln=new $t,pa=new tn,ms=new L,Sn=new ns,Qs=new ns,We=new L;class Le extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?id:nd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ne().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Sn.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(Sn.min,Qs.min),Sn.expandByPoint(We),We.addVectors(Sn.max,Qs.max),Sn.expandByPoint(We)):(Sn.expandByPoint(Qs.min),Sn.expandByPoint(Qs.max))}Sn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)We.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(We));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)We.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(t,l),We.add(ms)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;const l=new L,h=new L,u=new L,d=new dt,f=new dt,g=new dt,x=new L,m=new L;function p(C,y,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(o,C),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const z=1/(f.x*g.y-g.x*f.y);isFinite(z)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(z),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(z),a[C].add(x),a[y].add(x),a[S].add(x),c[C].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){const S=M[C],z=S.start,F=S.count;for(let N=z,G=z+F;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new L,_=new L,T=new L,b=new L;function E(C){T.fromBufferAttribute(s,C),b.copy(T);const y=a[C];v.copy(y),v.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(b,y);const z=_.dot(c[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,z)}for(let C=0,y=M.length;C<y;++C){const S=M[C],z=S.start,F=S.count;for(let N=z,G=z+F;N<G;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const th=new $t,Vi=new il,Vo=new To,eh=new L,Go=new L,Wo=new L,Xo=new L,ma=new L,Yo=new L,nh=new L,qo=new L;class Qe extends tn{constructor(t=new Le,e=new vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Yo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(ma.fromBufferAttribute(u,t),r?Yo.addScaledVector(ma,h):Yo.addScaledVector(ma.sub(e),h))}e.add(Yo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(o),Vi.copy(t.ray).recast(t.near),!(Vo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Vo,eh)===null||Vi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(o).invert(),Vi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){const b=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);s=Zo(this,p,t,n,l,h,u,b,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Zo(this,r,t,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){const b=_,E=_+1,C=_+2;s=Zo(this,p,t,n,l,h,u,b,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=Zo(this,r,t,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function bp(i,t,e,n,s,o,r,a){let c;if(t.side===rn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Ni,a),c===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qo);return l<e.near||l>e.far?null:{distance:l,point:qo.clone(),object:i}}function Zo(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Go),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);const h=bp(i,t,e,n,Go,Wo,Xo,nh);if(h){const u=new L;Yn.getBarycoord(nh,Go,Wo,Xo,u),s&&(h.uv=Yn.getInterpolatedAttribute(s,a,c,l,u,new dt)),o&&(h.uv1=Yn.getInterpolatedAttribute(o,a,c,l,u,new dt)),r&&(h.normal=Yn.getInterpolatedAttribute(r,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};Yn.getNormal(Go,Wo,Xo,d.normal),h.face=d,h.barycoord=u}return h}class Vs extends Le{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,p,M,v,_,T,b,E,C,y){const S=_/E,z=T/C,F=_/2,N=T/2,G=b/2,U=E+1,O=C+1;let Y=0,Z=0;const at=new L;for(let et=0;et<O;et++){const vt=et*z-N;for(let Lt=0;Lt<U;Lt++){const Xt=Lt*S-F;at[x]=Xt*M,at[m]=vt*v,at[p]=G,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[p]=b>0?1:-1,h.push(at.x,at.y,at.z),u.push(Lt/E),u.push(1-et/C),Y+=1}}for(let et=0;et<C;et++)for(let vt=0;vt<E;vt++){const Lt=d+vt+U*et,Xt=d+vt+U*(et+1),Yt=d+(vt+1)+U*(et+1),Zt=d+(vt+1)+U*et;c.push(Lt,Xt,Zt),c.push(Xt,Yt,Zt),Z+=6}a.addGroup(f,Z,y),f+=Z,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Fs(i[e]);for(const s in n)t[s]=n[s]}return t}function Tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Ap={clone:Fs,merge:ln};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends Ao{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class od extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new L,ih=new dt,sh=new dt;class bn extends od{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,xs=1;class Pp extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(gs,xs,t,e);s.layers=this.layers,this.add(s);const o=new bn(gs,xs,t,e);o.layers=this.layers,this.add(o);const r=new bn(gs,xs,t,e);r.layers=this.layers,this.add(r);const a=new bn(gs,xs,t,e);a.layers=this.layers,this.add(a);const c=new bn(gs,xs,t,e);c.layers=this.layers,this.add(c);const l=new bn(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rd extends hn{constructor(t=[],e=Is,n,s,o,r,a,c,l,h){super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zp extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vs(5,5,5),o=new vi({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ii});o.uniforms.tEquirect.value=e;const r=new Qe(s,o),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=qn),new Pp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class bs extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lp={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ad extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cd extends hn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=An,h=An,u,d){super(null,r,a,c,l,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new $t,rh=new $t,Ko=[],ah=new ns,Dp=new $t,to=new Qe,eo=new To;class Ip extends Qe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ah.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),eo.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,_s),rh.multiplyMatrices(n,_s),to.matrixWorld=rh,to.raycast(t,Ko);for(let r=0,a=Ko.length;r<a;r++){const c=Ko[r];c.instanceId=o,c.object=this,e.push(c)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(s*this.count),s,this.count,$c,Qn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xa=new L,Up=new L,Np=new ne;class mi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xa.subVectors(n,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Np.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new To,Fp=new dt(.5,.5),jo=new L;class ol{constructor(t=new mi,e=new mi,n=new mi,s=new mi,o=new mi,r=new mi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],u=o[5],d=o[6],f=o[7],g=o[8],x=o[9],m=o[10],p=o[11],M=o[12],v=o[13],_=o[14],T=o[15];if(s[0].setComponents(l-r,f-h,p-g,T-M).normalize(),s[1].setComponents(l+r,f+h,p+g,T+M).normalize(),s[2].setComponents(l+a,f+u,p+x,T+v).normalize(),s[3].setComponents(l-a,f-u,p-x,T-v).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,T-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,T-_).normalize(),e===ti)s[5].setComponents(l+c,f+d,p+m,T+_).normalize();else if(e===Pr)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);const e=Fp.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ld extends hn{constructor(t,e,n=$i,s,o,r,a=An,c=An,l,h=go,u=1){if(h!==go&&h!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hd extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rl extends Le{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;M(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function M(){const _=new L,T=new L;let b=0;const E=(e-t)/n;for(let C=0;C<=o;C++){const y=[],S=C/o,z=S*(e-t)+t;for(let F=0;F<=s;F++){const N=F/s,G=N*c+a,U=Math.sin(G),O=Math.cos(G);T.x=z*U,T.y=-S*n+m,T.z=z*O,u.push(T.x,T.y,T.z),_.set(U,E,O).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-S),y.push(g++)}x.push(y)}for(let C=0;C<s;C++)for(let y=0;y<o;y++){const S=x[y][C],z=x[y+1][C],F=x[y+1][C+1],N=x[y][C+1];(t>0||y!==0)&&(h.push(S,z,N),b+=3),(e>0||y!==o-1)&&(h.push(z,F,N),b+=3)}l.addGroup(p,b,0),p+=b}function v(_){const T=g,b=new dt,E=new L;let C=0;const y=_===!0?t:e,S=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const z=g;for(let F=0;F<=s;F++){const G=F/s*c+a,U=Math.cos(G),O=Math.sin(G);E.x=y*O,E.y=m*S,E.z=y*U,u.push(E.x,E.y,E.z),d.push(0,S,0),b.x=U*.5+.5,b.y=O*.5*S+.5,f.push(b.x,b.y),g++}for(let F=0;F<s;F++){const N=T+F,G=z+F;_===!0?h.push(G,G+1,N):h.push(G+1,G,N),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new dt:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],o=[],r=[],a=new L,c=new $t;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(ie(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class al extends ii{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Op extends al{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Jo=new L,_a=new cl,va=new cl,Ma=new cl;class ud extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Jo.subVectors(s[0],s[1]).add(s[0]),l=Jo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Jo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),_a.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),va.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Ma.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),va.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ma.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(_a.calc(c),va.calc(c),Ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ch(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function kp(i,t){const e=1-i;return e*e*t}function Bp(i,t){return 2*(1-i)*i*t}function Hp(i,t){return i*i*t}function lo(i,t,e,n){return kp(i,t)+Bp(i,e)+Hp(i,n)}function Vp(i,t){const e=1-i;return e*e*e*t}function Gp(i,t){const e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function ho(i,t,e,n,s){return Vp(i,t)+Gp(i,e)+Wp(i,n)+Xp(i,s)}class dd extends ii{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ho(t,s.x,o.x,r.x,a.x),ho(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yp extends ii{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ho(t,s.x,o.x,r.x,a.x),ho(t,s.y,o.y,r.y,a.y),ho(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fd extends ii{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends ii{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pd extends ii{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(lo(t,s.x,o.x,r.x),lo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends ii{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(lo(t,s.x,o.x,r.x),lo(t,s.y,o.y,r.y),lo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(ch(a,c.x,l.x,h.x,u.x),ch(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Lr=Object.freeze({__proto__:null,ArcCurve:Op,CatmullRomCurve3:ud,CubicBezierCurve:dd,CubicBezierCurve3:Yp,EllipseCurve:al,LineCurve:fd,LineCurve3:qp,QuadraticBezierCurve:pd,QuadraticBezierCurve3:md,SplineCurve:gd});class Zp extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Lr[s.type]().fromJSON(s))}return this}}class zc extends Zp{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fd(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new pd(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new dd(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new al(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xd extends zc{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new zc().fromJSON(s))}return this}}function Kp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=_d(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=t0(i,t,o,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Mo(o,r,e,a,c,l,0),r}function _d(i,t,e,n,s){let o;if(s===u0(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=lh(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=lh(r/n|0,i[r],i[r+1],o);return o&&Os(o,o.next)&&(So(o),o=o.next),o}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Os(e,e.next)||Pe(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&o0(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?Jp(i,n,s,o):jp(i)){t.push(c.i,i.i,l.i),So(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=$p(ts(i),t),Mo(i,t,e,n,s,o,2)):r===2&&Qp(i,t,e,n,s,o):Mo(ts(i),t,e,n,s,o,1);break}}}function jp(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,o,r),u=Math.min(a,c,l),d=Math.max(s,o,r),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ao(s,a,o,c,r,l,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jp(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Pe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,u=o.y,d=r.y,f=Math.min(a,c,l),g=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),p=Lc(f,g,t,e,n),M=Lc(x,m,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&ao(a,h,c,u,l,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ao(a,h,c,u,l,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&ao(a,h,c,u,l,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&ao(a,h,c,u,l,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $p(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Os(n,s)&&Md(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),So(e),So(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function Qp(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&c0(r,a)){let c=yd(r,a);r=ts(r,r.next),c=ts(c,c.next),Mo(r,t,e,n,s,o,0),Mo(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function t0(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=_d(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(a0(l))}s.sort(e0);for(let o=0;o<s.length;o++)e=n0(s[o],e);return e}function e0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function n0(i,t){const e=i0(i,t);if(!e)return t;const n=yd(e,i);return ts(n,n.next),ts(e,e.next)}function i0(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(Os(i,e))return e;do{if(Os(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>o&&(o=u,r=e.x<e.next.x?e:e.next,u===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&vd(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&s0(r,e)))&&(r=e,h=u)}e=e.next}while(e!==a);return r}function s0(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function o0(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vd(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function ao(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&vd(i,t,e,n,s,o,r,a)}function c0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l0(i,t)&&(yo(i,t)&&yo(t,i)&&h0(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Os(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Os(i,t){return i.x===t.x&&i.y===t.y}function Md(i,t,e,n){const s=Qo(Pe(i,t,e)),o=Qo(Pe(i,t,n)),r=Qo(Pe(e,n,i)),a=Qo(Pe(e,n,t));return!!(s!==o&&r!==a||s===0&&$o(i,e,t)||o===0&&$o(i,n,t)||r===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qo(i){return i>0?1:i<0?-1:0}function l0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function h0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yd(i,t){const e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function lh(i,t,e,n){const s=Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class d0{static triangulate(t,e,n=2){return Kp(t,e,n)}}class Ts{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];hh(t),uh(n,t);let r=t.length;e.forEach(hh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,uh(n,e[c]);const a=d0.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function hh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ll extends Le{constructor(t=new xd([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:f0;let v,_=!1,T,b,E,C;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),b=new L,E=new L,C=new L),d||(m=0,f=0,g=0,x=0);const y=a.extractPoints(l);let S=y.shape;const z=y.holes;if(!Ts.isClockWise(S)){S=S.reverse();for(let k=0,B=z.length;k<B;k++){const X=z[k];Ts.isClockWise(X)&&(z[k]=X.reverse())}}function N(k){const X=10000000000000001e-36;let W=k[0];for(let it=1;it<=k.length;it++){const $=it%k.length,ot=k[$],ut=ot.x-W.x,Et=ot.y-W.y,P=ut*ut+Et*Et,w=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(W.x),Math.abs(W.y)),H=X*w*w;if(P<=H){k.splice($,1),it--;continue}W=ot}}N(S),z.forEach(N);const G=z.length,U=S;for(let k=0;k<G;k++){const B=z[k];S=S.concat(B)}function O(k,B,X){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(B,X)}const Y=S.length;function Z(k,B,X){let W,it,$;const ot=k.x-B.x,ut=k.y-B.y,Et=X.x-k.x,P=X.y-k.y,w=ot*ot+ut*ut,H=ot*P-ut*Et;if(Math.abs(H)>Number.EPSILON){const J=Math.sqrt(w),rt=Math.sqrt(Et*Et+P*P),K=B.x-ut/J,mt=B.y+ot/J,ht=X.x-P/rt,Ct=X.y+Et/rt,Pt=((ht-K)*P-(Ct-mt)*Et)/(ot*P-ut*Et);W=K+ot*Pt-k.x,it=mt+ut*Pt-k.y;const ft=W*W+it*it;if(ft<=2)return new dt(W,it);$=Math.sqrt(ft/2)}else{let J=!1;ot>Number.EPSILON?Et>Number.EPSILON&&(J=!0):ot<-Number.EPSILON?Et<-Number.EPSILON&&(J=!0):Math.sign(ut)===Math.sign(P)&&(J=!0),J?(W=-ut,it=ot,$=Math.sqrt(w)):(W=ot,it=ut,$=Math.sqrt(w/2))}return new dt(W/$,it/$)}const at=[];for(let k=0,B=U.length,X=B-1,W=k+1;k<B;k++,X++,W++)X===B&&(X=0),W===B&&(W=0),at[k]=Z(U[k],U[X],U[W]);const et=[];let vt,Lt=at.concat();for(let k=0,B=G;k<B;k++){const X=z[k];vt=[];for(let W=0,it=X.length,$=it-1,ot=W+1;W<it;W++,$++,ot++)$===it&&($=0),ot===it&&(ot=0),vt[W]=Z(X[W],X[$],X[ot]);et.push(vt),Lt=Lt.concat(vt)}let Xt;if(m===0)Xt=Ts.triangulateShape(U,z);else{const k=[],B=[];for(let X=0;X<m;X++){const W=X/m,it=f*Math.cos(W*Math.PI/2),$=g*Math.sin(W*Math.PI/2)+x;for(let ot=0,ut=U.length;ot<ut;ot++){const Et=O(U[ot],at[ot],$);Ut(Et.x,Et.y,-it),W===0&&k.push(Et)}for(let ot=0,ut=G;ot<ut;ot++){const Et=z[ot];vt=et[ot];const P=[];for(let w=0,H=Et.length;w<H;w++){const J=O(Et[w],vt[w],$);Ut(J.x,J.y,-it),W===0&&P.push(J)}W===0&&B.push(P)}}Xt=Ts.triangulateShape(k,B)}const Yt=Xt.length,Zt=g+x;for(let k=0;k<Y;k++){const B=d?O(S[k],Lt[k],Zt):S[k];_?(E.copy(T.normals[0]).multiplyScalar(B.x),b.copy(T.binormals[0]).multiplyScalar(B.y),C.copy(v[0]).add(E).add(b),Ut(C.x,C.y,C.z)):Ut(B.x,B.y,0)}for(let k=1;k<=h;k++)for(let B=0;B<Y;B++){const X=d?O(S[B],Lt[B],Zt):S[B];_?(E.copy(T.normals[k]).multiplyScalar(X.x),b.copy(T.binormals[k]).multiplyScalar(X.y),C.copy(v[k]).add(E).add(b),Ut(C.x,C.y,C.z)):Ut(X.x,X.y,u/h*k)}for(let k=m-1;k>=0;k--){const B=k/m,X=f*Math.cos(B*Math.PI/2),W=g*Math.sin(B*Math.PI/2)+x;for(let it=0,$=U.length;it<$;it++){const ot=O(U[it],at[it],W);Ut(ot.x,ot.y,u+X)}for(let it=0,$=z.length;it<$;it++){const ot=z[it];vt=et[it];for(let ut=0,Et=ot.length;ut<Et;ut++){const P=O(ot[ut],vt[ut],W);_?Ut(P.x,P.y+v[h-1].y,v[h-1].x+X):Ut(P.x,P.y,u+X)}}}nt(),ct();function nt(){const k=s.length/3;if(d){let B=0,X=Y*B;for(let W=0;W<Yt;W++){const it=Xt[W];Rt(it[2]+X,it[1]+X,it[0]+X)}B=h+m*2,X=Y*B;for(let W=0;W<Yt;W++){const it=Xt[W];Rt(it[0]+X,it[1]+X,it[2]+X)}}else{for(let B=0;B<Yt;B++){const X=Xt[B];Rt(X[2],X[1],X[0])}for(let B=0;B<Yt;B++){const X=Xt[B];Rt(X[0]+Y*h,X[1]+Y*h,X[2]+Y*h)}}n.addGroup(k,s.length/3-k,0)}function ct(){const k=s.length/3;let B=0;wt(U,B),B+=U.length;for(let X=0,W=z.length;X<W;X++){const it=z[X];wt(it,B),B+=it.length}n.addGroup(k,s.length/3-k,1)}function wt(k,B){let X=k.length;for(;--X>=0;){const W=X;let it=X-1;it<0&&(it=k.length-1);for(let $=0,ot=h+m*2;$<ot;$++){const ut=Y*$,Et=Y*($+1),P=B+W+ut,w=B+it+ut,H=B+it+Et,J=B+W+Et;I(P,w,H,J)}}}function Ut(k,B,X){c.push(k),c.push(B),c.push(X)}function Rt(k,B,X){st(k),st(B),st(X);const W=s.length/3,it=M.generateTopUV(n,s,W-3,W-2,W-1);A(it[0]),A(it[1]),A(it[2])}function I(k,B,X,W){st(k),st(B),st(W),st(B),st(X),st(W);const it=s.length/3,$=M.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);A($[0]),A($[1]),A($[3]),A($[1]),A($[2]),A($[3])}function st(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function A(k){o.push(k.x),o.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return p0(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lr[s.type]().fromJSON(s)),new ll(n,t.options)}}const f0={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(o,r),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new dt(r,1-c),new dt(l,1-u),new dt(d,1-g),new dt(x,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-g),new dt(m,1-p)]}};function p0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class hl extends Le{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,u=new L,d=new dt,f=new L,g=new L,x=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){const v=n+M*h*s,_=Math.sin(v),T=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*T,r.push(u.x,u.y,u.z),d.x=M/e,d.y=b/(t.length-1),a.push(d.x,d.y);const E=c[3*b+0]*_,C=c[3*b+1],y=c[3*b+0]*T;l.push(E,C,y)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,T=_,b=_+t.length,E=_+t.length+1,C=_+1;o.push(T,b,C),o.push(E,C,b)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.points,t.segments,t.phiStart,t.phiLength)}}class Ro extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*d-r;for(let v=0;v<l;v++){const _=v*u-o;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const v=M+l*p,_=M+l*(p+1),T=M+1+l*(p+1),b=M+1+l*p;f.push(v,_,b),f.push(_,T,b)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.width,t.height,t.widthSegments,t.heightSegments)}}class As extends Le{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(s+b*o)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(s+b*o)*Math.sin(r+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],T=h[p+1][M],b=h[p+1][M+1];(p!==0||r>0)&&f.push(v,_,b),(p!==n-1||c<Math.PI)&&f.push(_,T,b)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ul extends Le{constructor(t=new md(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,c=new L,l=new dt;let h=new L;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){for(let v=0;v<e;v++)m(v);m(o===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);const _=r.normals[v],T=r.binormals[v];for(let b=0;b<=s;b++){const E=b/s*Math.PI*2,C=Math.sin(E),y=-Math.cos(E);c.x=y*_.x+C*T.x,c.y=y*_.y+C*T.y,c.z=y*_.z+C*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const T=(s+1)*(v-1)+(_-1),b=(s+1)*v+(_-1),E=(s+1)*v+_,C=(s+1)*(v-1)+_;g.push(T,b,C),g.push(b,E,C)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ul(new Lr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Sd extends Ao{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ju,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class m0 extends Sd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class g0 extends Ao{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class x0 extends Ao{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dl extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _0 extends dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ya=new $t,dh=new L,fh=new L;class Ed{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ph=new $t,no=new L,Sa=new L;class v0 extends Ed{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}}class M0 extends dl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wd extends od{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class y0 extends Ed{constructor(){super(new wd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class S0 extends dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new y0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class E0 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const mh=new $t;class w0{constructor(t,e,n=0,s=1/0){this.ray=new il(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(t,e=!0,n=[]){return Ic(t,this,n,e),n.sort(gh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ic(t[s],this,n,e);return n.sort(gh),n}}function gh(i,t){return i.distance-t.distance}function Ic(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ic(o[r],t,e,!0)}}class xh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class b0 extends es{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _h(i,t,e,n){const s=T0(n);switch(e){case Zu:return i*t;case $c:return i*t/s.components*s.byteLength;case Qc:return i*t/s.components*s.byteLength;case ju:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case Ku:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case vr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case oc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case rc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case wc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case ni:case Wu:return{byteLength:1,components:1};case po:case Xu:case bo:return{byteLength:2,components:1};case jc:case Jc:return{byteLength:2,components:4};case $i:case Kc:case Qn:return{byteLength:4,components:1};case Yu:case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function A0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,J0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Mm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Am=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,dg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kg=`#define PHONG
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
}`,jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Qg=`#define TOON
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
}`,t1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,e1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,o1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:z0,alphatest_fragment:L0,alphatest_pars_fragment:D0,aomap_fragment:I0,aomap_pars_fragment:U0,batching_pars_vertex:N0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:k0,bsdfs:B0,iridescence_fragment:H0,bumpmap_pars_fragment:V0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:q0,color_pars_fragment:Z0,color_pars_vertex:K0,color_vertex:j0,common:J0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:tm,displacementmap_vertex:em,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:sm,colorspace_pars_fragment:om,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:cm,envmap_pars_vertex:lm,envmap_physical_pars_fragment:Mm,envmap_vertex:hm,fog_vertex:um,fog_pars_vertex:dm,fog_fragment:fm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:gm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:_m,lights_pars_begin:vm,lights_toon_fragment:ym,lights_toon_pars_fragment:Sm,lights_phong_fragment:Em,lights_phong_pars_fragment:wm,lights_physical_fragment:bm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Am,lights_fragment_maps:Rm,lights_fragment_end:Cm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Um,map_particle_fragment:Nm,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:km,morphinstance_vertex:Bm,morphcolor_vertex:Hm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Wm,normal_fragment_begin:Xm,normal_fragment_maps:Ym,normal_pars_fragment:qm,normal_pars_vertex:Zm,normal_vertex:Km,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:og,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:dg,skinbase_vertex:fg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:yg,transmission_pars_fragment:Sg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:bg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Pg,cube_vert:zg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ig,distanceRGBA_vert:Ug,distanceRGBA_frag:Ng,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:kg,linedashed_frag:Bg,meshbasic_vert:Hg,meshbasic_frag:Vg,meshlambert_vert:Gg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:Yg,meshnormal_vert:qg,meshnormal_frag:Zg,meshphong_vert:Kg,meshphong_frag:jg,meshphysical_vert:Jg,meshphysical_frag:$g,meshtoon_vert:Qg,meshtoon_frag:t1,points_vert:e1,points_frag:n1,shadow_vert:i1,shadow_frag:s1,sprite_vert:o1,sprite_frag:r1},yt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},$n={basic:{uniforms:ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:ln([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:ln([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new oe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:ln([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:ln([yt.points,yt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:ln([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:ln([yt.common,yt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:ln([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:ln([yt.sprite,yt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:ln([yt.common,yt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:ln([yt.lights,yt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};$n.physical={uniforms:ln([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const tr={r:0,b:0,g:0},Wi=new _n,a1=new $t;function c1(i,t,e,n,s,o,r){const a=new oe(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const T=g(v);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===kr)?(h===void 0&&(h=new Qe(new Vs(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Fs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(_.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(Wi)),h.material.toneMapped=pe.getTransfer(T.colorSpace)!==xe,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Qe(new Ro(2,2),new vi({name:"BackgroundMaterial",uniforms:Fs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=pe.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(tr,sd(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,_,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:M}}function l1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(S,z,F,N,G){let U=!1;const O=u(N,F,z);o!==O&&(o=O,l(o.object)),U=f(S,N,F,G),U&&g(S,N,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,_(S,z,F,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,z,F){const N=F.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let U=G[z.id];U===void 0&&(U={},G[z.id]=U);let O=U[N];return O===void 0&&(O=d(c()),U[N]=O),O}function d(S){const z=[],F=[],N=[];for(let G=0;G<e;G++)z[G]=0,F[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:N,object:S,attributes:{},index:null}}function f(S,z,F,N){const G=o.attributes,U=z.attributes;let O=0;const Y=F.getAttributes();for(const Z in Y)if(Y[Z].location>=0){const et=G[Z];let vt=U[Z];if(vt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),et===void 0||et.attribute!==vt||vt&&et.data!==vt.data)return!0;O++}return o.attributesNum!==O||o.index!==N}function g(S,z,F,N){const G={},U=z.attributes;let O=0;const Y=F.getAttributes();for(const Z in Y)if(Y[Z].location>=0){let et=U[Z];et===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const vt={};vt.attribute=et,et&&et.data&&(vt.data=et.data),G[Z]=vt,O++}o.attributes=G,o.attributesNum=O,o.index=N}function x(){const S=o.newAttributes;for(let z=0,F=S.length;z<F;z++)S[z]=0}function m(S){p(S,0)}function p(S,z){const F=o.newAttributes,N=o.enabledAttributes,G=o.attributeDivisors;F[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),G[S]!==z&&(i.vertexAttribDivisor(S,z),G[S]=z)}function M(){const S=o.newAttributes,z=o.enabledAttributes;for(let F=0,N=z.length;F<N;F++)z[F]!==S[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function v(S,z,F,N,G,U,O){O===!0?i.vertexAttribIPointer(S,z,F,G,U):i.vertexAttribPointer(S,z,F,N,G,U)}function _(S,z,F,N){x();const G=N.attributes,U=F.getAttributes(),O=z.defaultAttributeValues;for(const Y in U){const Z=U[Y];if(Z.location>=0){let at=G[Y];if(at===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){const et=at.normalized,vt=at.itemSize,Lt=t.get(at);if(Lt===void 0)continue;const Xt=Lt.buffer,Yt=Lt.type,Zt=Lt.bytesPerElement,nt=Yt===i.INT||Yt===i.UNSIGNED_INT||at.gpuType===Kc;if(at.isInterleavedBufferAttribute){const ct=at.data,wt=ct.stride,Ut=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Z.locationSize;Rt++)p(Z.location+Rt,ct.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)m(Z.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Rt=0;Rt<Z.locationSize;Rt++)v(Z.location+Rt,vt/Z.locationSize,Yt,et,wt*Zt,(Ut+vt/Z.locationSize*Rt)*Zt,nt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)p(Z.location+ct,at.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<Z.locationSize;ct++)m(Z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let ct=0;ct<Z.locationSize;ct++)v(Z.location+ct,vt/Z.locationSize,Yt,et,vt*Zt,vt/Z.locationSize*ct*Zt,nt)}}else if(O!==void 0){const et=O[Y];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(Z.location,et);break;case 3:i.vertexAttrib3fv(Z.location,et);break;case 4:i.vertexAttrib4fv(Z.location,et);break;default:i.vertexAttrib1fv(Z.location,et)}}}}M()}function T(){C();for(const S in n){const z=n[S];for(const F in z){const N=z[F];for(const G in N)h(N[G].object),delete N[G];delete z[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const z=n[S.id];for(const F in z){const N=z[F];for(const G in N)h(N[G].object),delete N[G];delete z[F]}delete n[S.id]}function E(S){for(const z in n){const F=n[z];if(F[S.id]===void 0)continue;const N=F[S.id];for(const G in N)h(N[G].object),delete N[G];delete F[S.id]}}function C(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function h1(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function u1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==Nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ni&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function d1(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new mi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const M=o?0:n,v=M*4;let _=p.clippingState||null;c.value=_,_=h(g,d,v,f);for(let T=0;T!==v;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)r.copy(u[v]).applyMatrix4(M,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function f1(i){let t=new WeakMap;function e(r,a){return a===Qa?r.mapping=Is:a===tc&&(r.mapping=Us),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Qa||a===tc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new zp(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Rs=4,vh=[.125,.215,.35,.446,.526,.582],ji=20,Ea=new wd,Mh=new oe;let wa=null,ba=0,Ta=0,Aa=!1;const Zi=(1+Math.sqrt(5))/2,vs=1/Zi,yh=[new L(-Zi,vs,0),new L(Zi,vs,0),new L(-vs,0,Zi),new L(vs,0,Zi),new L(0,Zi,-vs),new L(0,Zi,vs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],p1=new L;class Uc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=p1}=o;wa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wa,ba,Ta),this._renderer.xr.enabled=Aa,t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wa=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:bo,format:Nn,colorSpace:Ns,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m1(o)),this._blurMaterial=g1(o,t,e)}return s}_compileMaterial(t){const e=new Qe(this._lodPlanes[0],t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,n,s,o){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Mh),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new vo({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new Qe(new Vs,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(Mh),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[v],o.y,o.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[v],o.z)):(c.up.set(0,l[v],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[v]));const T=this._cubeSize;er(s,_*T,v>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Is||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Qe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;er(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=yh[(s-o-1)%yh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qe(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ji-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):ji;m>ji&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const p=[];let M=0;for(let E=0;E<ji;++E){const C=E/x,y=Math.exp(-C*C/2);p.push(y),E===0?M+=y:E<m&&(M+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[s],T=3*_*(s>v-Rs?s-v+Rs:0),b=4*(this._cubeSize-_);er(e,T,b,3*_,2*_),c.setRenderTarget(e),c.render(u,Ea)}}function m1(i){const t=[],e=[],n=[];let s=i;const o=i-Rs+1+vh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Rs?c=vh[r-i+Rs-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,C=b>2?0:-1,y=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(y,x*g*b),v.set(d,m*g*b);const S=[b,b,b,b,b,b];_.set(S,p*g*b)}const T=new Le;T.setAttribute("position",new He(M,x)),T.setAttribute("uv",new He(v,m)),T.setAttribute("faceIndex",new He(_,p)),t.push(T),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){const n=new Qi(i,t,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function g1(i,t,e){const n=new Float32Array(ji),s=new L(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Eh(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function wh(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Qa||c===tc,h=c===Is||c===Us;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Uc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Uc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function _1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_o("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v1(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const T=M[v+0],b=M[v+1],E=M[v+2];d.push(T,b,b,E,E,T)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const T=v+0,b=v+1,E=v+2;d.push(T,b,b,E,E,T)}}else return;const m=new(Qu(d)?id:nd)(d,1);m.version=x;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function M1(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function y1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function S1(i,t,e){const n=new WeakMap,s=new ve;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*u),C=new td(E,T,b,u);C.type=Qn,C.needsUpdate=!0;const y=_*4;for(let z=0;z<u;z++){const F=p[z],N=M[z],G=v[z],U=T*b*4*z;for(let O=0;O<F.count;O++){const Y=O*y;g===!0&&(s.fromBufferAttribute(F,O),E[U+Y+0]=s.x,E[U+Y+1]=s.y,E[U+Y+2]=s.z,E[U+Y+3]=0),x===!0&&(s.fromBufferAttribute(N,O),E[U+Y+4]=s.x,E[U+Y+5]=s.y,E[U+Y+6]=s.z,E[U+Y+7]=0),m===!0&&(s.fromBufferAttribute(G,O),E[U+Y+8]=s.x,E[U+Y+9]=s.y,E[U+Y+10]=s.z,E[U+Y+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new dt(T,b)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function E1(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Td=new hn,bh=new ld(1,1),Ad=new td,Rd=new pp,Cd=new rd,Th=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function Gs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Th[s];if(o===void 0&&(o=new Float32Array(s),Th[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function T1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function A1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function R1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ge(e,n)}}function C1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),Ge(e,n)}}function P1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),Ge(e,n)}}function z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function D1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function I1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function U1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function F1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function O1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function k1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=$u,o=bh):o=Td,e.setTexture2D(t||o,s)}function B1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function H1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cd,s)}function V1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function G1(i){switch(i){case 5126:return w1;case 35664:return b1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return z1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return I1;case 5125:return U1;case 36294:return N1;case 36295:return F1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(i,t){i.uniform1fv(this.addr,t)}function X1(i,t){const e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function Y1(i,t){const e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function q1(i,t){const e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function Z1(i,t){const e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K1(i,t){const e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j1(i,t){const e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function Q1(i,t){i.uniform3iv(this.addr,t)}function tx(i,t){i.uniform4iv(this.addr,t)}function ex(i,t){i.uniform1uiv(this.addr,t)}function nx(i,t){i.uniform2uiv(this.addr,t)}function ix(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function ox(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Td,o[r])}function rx(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Rd,o[r])}function ax(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Cd,o[r])}function cx(i,t,e){const n=this.cache,s=t.length,o=Br(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),Ge(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ad,o[r])}function lx(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return Y1;case 35666:return q1;case 35674:return Z1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return Q1;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return cx}}class hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G1(e.type)}}class ux{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}}class dx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function zh(i,t){i.seq.push(t),i.map[t.id]=t}function fx(i,t,e){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const o=Ra.exec(n),r=Ra.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){zh(e,l===void 0?new hx(a,i,t):new ux(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new dx(a),zh(e,u)),e=u}}}class wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);fx(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const px=37297;let mx=0;function gx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Dh=new ne;function xx(i){pe._getMatrix(Dh,pe.workingColorSpace,i);const t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ih(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+gx(i.getShaderSource(t),a)}else return o}function _x(i,t){const e=xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vx(i,t){let e;switch(t){case Vf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case Vu:e="ACESFilmic";break;case Yf:e="AgX";break;case qf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const nr=new L;function Mx(){pe.getLuminanceCoefficients(nr);const i=nr.x.toFixed(4),t=nr.y.toFixed(4),e=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Sx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function co(i){return i!==""}function Uh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(wx,Tx)}const bx=new Map;function Tx(i,t){let e=se[t];if(e===void 0){const n=bx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}const Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(Ax,Rx)}function Rx(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Cx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Px(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Us:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function Lx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hu:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function Dx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ix(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Cx(e),l=Px(e),h=zx(e),u=Lx(e),d=Dx(e),f=yx(e),g=Sx(o),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),p.length>0&&(p+=`
`)):(m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?se.tonemapping_pars_fragment:"",e.toneMapping!==Ui?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),Mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),r=Nc(r),r=Uh(r,e),r=Nh(r,e),a=Nc(a),a=Uh(a,e),a=Nh(a,e),r=Fh(r),a=Fh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+r,_=M+p+a,T=Lh(s,s.VERTEX_SHADER,v),b=Lh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(z){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(b)||"",U=F.trim(),O=N.trim(),Y=G.trim();let Z=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,b);else{const et=Ih(s,T,"vertex"),vt=Ih(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+U+`
`+et+`
`+vt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||Y==="")&&(at=!1);at&&(z.diagnostics={runnable:Z,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(T),s.deleteShader(b),C=new wr(s,x),y=Ex(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,px)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}let Ux=0;class Nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Fx(t),e.set(t,n)),n}}class Fx{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}}function Ox(i,t,e,n,s,o,r){const a=new sl,c=new Nx,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,z,F,N){const G=F.fog,U=N.geometry,O=y.isMeshStandardMaterial?F.environment:null,Y=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),Z=Y&&Y.mapping===kr?Y.image.height:null,at=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=et!==void 0?et.length:0;let Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let Xt,Yt,Zt,nt;if(at){const me=$n[at];Xt=me.vertexShader,Yt=me.fragmentShader}else Xt=y.vertexShader,Yt=y.fragmentShader,c.update(y),Zt=c.getVertexShaderID(y),nt=c.getFragmentShaderID(y);const ct=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,I=!!y.map,st=!!y.matcap,A=!!Y,k=!!y.aoMap,B=!!y.lightMap,X=!!y.bumpMap,W=!!y.normalMap,it=!!y.displacementMap,$=!!y.emissiveMap,ot=!!y.metalnessMap,ut=!!y.roughnessMap,Et=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,H=y.iridescence>0,J=y.sheen>0,rt=y.transmission>0,K=Et&&!!y.anisotropyMap,mt=P&&!!y.clearcoatMap,ht=P&&!!y.clearcoatNormalMap,Ct=P&&!!y.clearcoatRoughnessMap,Pt=H&&!!y.iridescenceMap,ft=H&&!!y.iridescenceThicknessMap,At=J&&!!y.sheenColorMap,Kt=J&&!!y.sheenRoughnessMap,kt=!!y.specularMap,bt=!!y.specularColorMap,ee=!!y.specularIntensityMap,V=rt&&!!y.transmissionMap,_t=rt&&!!y.thicknessMap,Mt=!!y.gradientMap,It=!!y.alphaMap,pt=y.alphaTest>0,lt=!!y.alphaHash,Ot=!!y.extensions;let Qt=Ui;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const Se={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:Xt,fragmentShader:Yt,defines:y.defines,customVertexShaderID:Zt,customFragmentShaderID:nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ns,alphaToCoverage:!!y.alphaToCoverage,map:I,matcap:st,envMap:A,envMapMode:A&&Y.mapping,envMapCubeUVHeight:Z,aoMap:k,lightMap:B,bumpMap:X,normalMap:W,displacementMap:d&&it,emissiveMap:$,normalMapObjectSpace:W&&y.normalMapType===Jf,normalMapTangentSpace:W&&y.normalMapType===Ju,metalnessMap:ot,roughnessMap:ut,anisotropy:Et,anisotropyMap:K,clearcoat:P,clearcoatMap:mt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Ct,dispersion:w,iridescence:H,iridescenceMap:Pt,iridescenceThicknessMap:ft,sheen:J,sheenColorMap:At,sheenRoughnessMap:Kt,specularMap:kt,specularColorMap:bt,specularIntensityMap:ee,transmission:rt,transmissionMap:V,thicknessMap:_t,gradientMap:Mt,opaque:y.transparent===!1&&y.blending===Ps&&y.alphaToCoverage===!1,alphaMap:It,alphaTest:pt,alphaHash:lt,combine:y.combine,mapUv:I&&x(y.map.channel),aoMapUv:k&&x(y.aoMap.channel),lightMapUv:B&&x(y.lightMap.channel),bumpMapUv:X&&x(y.bumpMap.channel),normalMapUv:W&&x(y.normalMap.channel),displacementMapUv:it&&x(y.displacementMap.channel),emissiveMapUv:$&&x(y.emissiveMap.channel),metalnessMapUv:ot&&x(y.metalnessMap.channel),roughnessMapUv:ut&&x(y.roughnessMap.channel),anisotropyMapUv:K&&x(y.anisotropyMap.channel),clearcoatMapUv:mt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(y.sheenRoughnessMap.channel),specularMapUv:kt&&x(y.specularMap.channel),specularColorMapUv:bt&&x(y.specularColorMap.channel),specularIntensityMapUv:ee&&x(y.specularIntensityMap.channel),transmissionMapUv:V&&x(y.transmissionMap.channel),thicknessMapUv:_t&&x(y.thicknessMap.channel),alphaMapUv:It&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(W||Et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(I||It),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:I&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===xe,decodeVideoTextureEmissive:$&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ze,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const z in y.defines)S.push(z),S.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(M(S,y),v(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=g[y.type];let z;if(S){const F=$n[S];z=Ap.clone(F.uniforms)}else z=y.uniforms;return z}function T(y,S){let z;for(let F=0,N=h.length;F<N;F++){const G=h[F];if(G.cacheKey===S){z=G,++z.usedTimes;break}}return z===void 0&&(z=new Ix(i,S,y,o),h.push(z)),z}function b(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:C}}function kx(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Bx),n.length>1&&n.sort(d||kh),s.length>1&&s.sort(d||kh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Hx(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Bh,i.set(n,[r])):s>=o.length?(r=new Bh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new oe};break;case"SpotLight":e={position:new L,direction:new L,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Gx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yx(i){const t=new Vx,e=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new $t,r=new $t;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,T=0,b=0,E=0;l.sort(Xx);for(let y=0,S=l.length;y<S;y++){const z=l[y],F=z.color,N=z.intensity,G=z.distance,U=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(z.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(z.sh.coefficients[O],N);E++}else if(z.isDirectionalLight){const O=t.get(z);if(O.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Y=z.shadow,Z=e.get(z);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=z.shadow.matrix,M++}n.directional[f]=O,f++}else if(z.isSpotLight){const O=t.get(z);O.position.setFromMatrixPosition(z.matrixWorld),O.color.copy(F).multiplyScalar(N),O.distance=G,O.coneCos=Math.cos(z.angle),O.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),O.decay=z.decay,n.spot[x]=O;const Y=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,Y.updateMatrices(z),z.castShadow&&b++),n.spotLightMatrix[x]=Y.matrix,z.castShadow){const Z=e.get(z);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=U,_++}x++}else if(z.isRectAreaLight){const O=t.get(z);O.color.copy(F).multiplyScalar(N),O.halfWidth.set(z.width*.5,0,0),O.halfHeight.set(0,z.height*.5,0),n.rectArea[m]=O,m++}else if(z.isPointLight){const O=t.get(z);if(O.color.copy(z.color).multiplyScalar(z.intensity),O.distance=z.distance,O.decay=z.decay,z.castShadow){const Y=z.shadow,Z=e.get(z);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=z.shadow.matrix,v++}n.point[g]=O,g++}else if(z.isHemisphereLight){const O=t.get(z);O.skyColor.copy(z.color).multiplyScalar(N),O.groundColor.copy(z.groundColor).multiplyScalar(N),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=E,n.version=Wx++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Hh(i){const t=new Yx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function qx(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Hh(i),t.set(s,[a])):o>=r.length?(a=new Hh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jx(i,t,e){let n=new ol;const s=new dt,o=new dt,r=new ve,a=new g0({depthPacking:jf}),c=new x0,l={},h=e.maxTextureSize,u={[Ni]:rn,[rn]:Ni,[Ze]:Ze},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Zx,fragmentShader:Kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Qe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let p=this.type;this.render=function(b,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=p!==fi&&this.type===fi,G=p===fi&&this.type!==fi;for(let U=0,O=b.length;U<O;U++){const Y=b[U],Z=Y.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const at=Z.getFrameExtents();if(s.multiply(at),o.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/at.x),s.x=o.x*at.x,Z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/at.y),s.y=o.y*at.y,Z.mapSize.y=o.y)),Z.map===null||N===!0||G===!0){const vt=this.type!==fi?{minFilter:An,magFilter:An}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Qi(s.x,s.y,vt),Z.map.texture.name=Y.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const et=Z.getViewportCount();for(let vt=0;vt<et;vt++){const Lt=Z.getViewport(vt);r.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),F.viewport(r),Z.updateMatrices(Y,vt),n=Z.getFrustum(),_(E,C,Z.camera,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===fi&&M(Z,C),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,z)};function M(b,E){const C=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qi(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,f,x,null)}function v(b,E,C,y){let S=null;const z=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)S=z;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const F=S.uuid,N=E.uuid;let G=l[F];G===void 0&&(G={},l[F]=G);let U=G[N];U===void 0&&(U=S.clone(),G[N]=U,E.addEventListener("dispose",T)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,y===fi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=C}return S}function _(b,E,C,y,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===fi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const N=t.update(b),G=b.material;if(Array.isArray(G)){const U=N.groups;for(let O=0,Y=U.length;O<Y;O++){const Z=U[O],at=G[Z.materialIndex];if(at&&at.visible){const et=v(b,at,y,S);b.onBeforeShadow(i,b,E,C,N,et,Z),i.renderBufferDirect(C,null,N,et,b,Z),b.onAfterShadow(i,b,E,C,N,et,Z)}}}else if(G.visible){const U=v(b,G,y,S);b.onBeforeShadow(i,b,E,C,N,U,null),i.renderBufferDirect(C,null,N,U,b,null),b.onAfterShadow(i,b,E,C,N,U,null)}}const F=b.children;for(let N=0,G=F.length;N<G;N++)_(F[N],E,C,y,S)}function T(b){b.target.removeEventListener("dispose",T);for(const C in l){const y=l[C],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Jx={[Ya]:qa,[Za]:Ja,[Ka]:$a,[Ds]:ja,[qa]:Ya,[Ja]:Za,[$a]:Ka,[ja]:Ds};function $x(i,t){function e(){let V=!1;const _t=new ve;let Mt=null;const It=new ve(0,0,0,0);return{setMask:function(pt){Mt!==pt&&!V&&(i.colorMask(pt,pt,pt,pt),Mt=pt)},setLocked:function(pt){V=pt},setClear:function(pt,lt,Ot,Qt,Se){Se===!0&&(pt*=Qt,lt*=Qt,Ot*=Qt),_t.set(pt,lt,Ot,Qt),It.equals(_t)===!1&&(i.clearColor(pt,lt,Ot,Qt),It.copy(_t))},reset:function(){V=!1,Mt=null,It.set(-1,0,0,0)}}}function n(){let V=!1,_t=!1,Mt=null,It=null,pt=null;return{setReversed:function(lt){if(_t!==lt){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),_t=lt;const Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return _t},setTest:function(lt){lt?ct(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(lt){Mt!==lt&&!V&&(i.depthMask(lt),Mt=lt)},setFunc:function(lt){if(_t&&(lt=Jx[lt]),It!==lt){switch(lt){case Ya:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=lt}},setLocked:function(lt){V=lt},setClear:function(lt){pt!==lt&&(_t&&(lt=1-lt),i.clearDepth(lt),pt=lt)},reset:function(){V=!1,Mt=null,It=null,pt=null,_t=!1}}}function s(){let V=!1,_t=null,Mt=null,It=null,pt=null,lt=null,Ot=null,Qt=null,Se=null;return{setTest:function(me){V||(me?ct(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(me){_t!==me&&!V&&(i.stencilMask(me),_t=me)},setFunc:function(me,si,Kn){(Mt!==me||It!==si||pt!==Kn)&&(i.stencilFunc(me,si,Kn),Mt=me,It=si,pt=Kn)},setOp:function(me,si,Kn){(lt!==me||Ot!==si||Qt!==Kn)&&(i.stencilOp(me,si,Kn),lt=me,Ot=si,Qt=Kn)},setLocked:function(me){V=me},setClear:function(me){Se!==me&&(i.clearStencil(me),Se=me)},reset:function(){V=!1,_t=null,Mt=null,It=null,pt=null,lt=null,Ot=null,Qt=null,Se=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,T=null,b=null,E=new oe(0,0,0),C=0,y=!1,S=null,z=null,F=null,N=null,G=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),O=Y>=1):Z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),O=Y>=2);let at=null,et={};const vt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Xt=new ve().fromArray(vt),Yt=new ve().fromArray(Lt);function Zt(V,_t,Mt,It){const pt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(V,lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Mt;Ot++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(_t+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return lt}const nt={};nt[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),r.setFunc(Ds),X(!1),W(Ul),ct(i.CULL_FACE),k(Ii);function ct(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function wt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ut(V,_t){return u[V]!==_t?(i.bindFramebuffer(V,_t),u[V]=_t,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Rt(V,_t){let Mt=f,It=!1;if(V){Mt=d.get(_t),Mt===void 0&&(Mt=[],d.set(_t,Mt));const pt=V.textures;if(Mt.length!==pt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ot=pt.length;lt<Ot;lt++)Mt[lt]=i.COLOR_ATTACHMENT0+lt;Mt.length=pt.length,It=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,It=!0);It&&i.drawBuffers(Mt)}function I(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const st={[Ki]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};st[bf]=i.MIN,st[Tf]=i.MAX;const A={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(V,_t,Mt,It,pt,lt,Ot,Qt,Se,me){if(V===Ii){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),V!==Sf){if(V!==m||me!==y){if((p!==Ki||_!==Ki)&&(i.blendEquation(i.FUNC_ADD),p=Ki,_=Ki),me)switch(V){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,v=null,T=null,b=null,E.set(0,0,0),C=0,m=V,y=me}return}pt=pt||_t,lt=lt||Mt,Ot=Ot||It,(_t!==p||pt!==_)&&(i.blendEquationSeparate(st[_t],st[pt]),p=_t,_=pt),(Mt!==M||It!==v||lt!==T||Ot!==b)&&(i.blendFuncSeparate(A[Mt],A[It],A[lt],A[Ot]),M=Mt,v=It,T=lt,b=Ot),(Qt.equals(E)===!1||Se!==C)&&(i.blendColor(Qt.r,Qt.g,Qt.b,Se),E.copy(Qt),C=Se),m=V,y=!1}function B(V,_t){V.side===Ze?wt(i.CULL_FACE):ct(i.CULL_FACE);let Mt=V.side===rn;_t&&(Mt=!Mt),X(Mt),V.blending===Ps&&V.transparent===!1?k(Ii):k(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);const It=V.stencilWrite;a.setTest(It),It&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),$(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function W(V){V!==Mf?(ct(i.CULL_FACE),V!==z&&(V===Ul?i.cullFace(i.BACK):V===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),z=V}function it(V){V!==F&&(O&&i.lineWidth(V),F=V)}function $(V,_t,Mt){V?(ct(i.POLYGON_OFFSET_FILL),(N!==_t||G!==Mt)&&(i.polygonOffset(_t,Mt),N=_t,G=Mt)):wt(i.POLYGON_OFFSET_FILL)}function ot(V){V?ct(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function ut(V){V===void 0&&(V=i.TEXTURE0+U-1),at!==V&&(i.activeTexture(V),at=V)}function Et(V,_t,Mt){Mt===void 0&&(at===null?Mt=i.TEXTURE0+U-1:Mt=at);let It=et[Mt];It===void 0&&(It={type:void 0,texture:void 0},et[Mt]=It),(It.type!==V||It.texture!==_t)&&(at!==Mt&&(i.activeTexture(Mt),at=Mt),i.bindTexture(V,_t||nt[V]),It.type=V,It.texture=_t)}function P(){const V=et[at];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(V){Xt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Xt.copy(V))}function Kt(V){Yt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Yt.copy(V))}function kt(V,_t){let Mt=l.get(_t);Mt===void 0&&(Mt=new WeakMap,l.set(_t,Mt));let It=Mt.get(V);It===void 0&&(It=i.getUniformBlockIndex(_t,V.name),Mt.set(V,It))}function bt(V,_t){const It=l.get(_t).get(V);c.get(_t)!==It&&(i.uniformBlockBinding(_t,It,V.__bindingPointIndex),c.set(_t,It))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,et={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,T=null,b=null,E=new oe(0,0,0),C=0,y=!1,S=null,z=null,F=null,N=null,G=null,Xt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ct,disable:wt,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:I,setBlending:k,setMaterial:B,setFlipSided:X,setCullFace:W,setLineWidth:it,setPolygonOffset:$,setScissorTest:ot,activeTexture:ut,bindTexture:Et,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Pt,texImage3D:ft,updateUBOMapping:kt,uniformBlockBinding:bt,texStorage2D:ht,texStorage3D:Ct,texSubImage2D:J,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:mt,scissor:At,viewport:Kt,reset:ee}}function Qx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):zr("canvas")}function x(P,w,H){let J=1;const rt=Et(P);if((rt.width>H||rt.height>H)&&(J=H/Math.max(rt.width,rt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(J*rt.width),mt=Math.floor(J*rt.height);u===void 0&&(u=g(K,mt));const ht=w?g(K,mt):u;return ht.width=K,ht.height=mt,ht.getContext("2d").drawImage(P,0,0,K,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+mt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,w,H,J,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){const mt=rt?Cr:pe.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=mt===xe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,w){let H;return P?w===null||w===$i||w===mo?H=i.DEPTH24_STENCIL8:w===Qn?H=i.DEPTH32F_STENCIL8:w===po&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===mo?H=i.DEPTH_COMPONENT24:w===Qn?H=i.DEPTH_COMPONENT32F:w===po&&(H=i.DEPTH_COMPONENT16),H}function T(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){const w=P.target;w.removeEventListener("dispose",b),C(w),w.isVideoTexture&&h.delete(w)}function E(P){const w=P.target;w.removeEventListener("dispose",E),S(w)}function C(P){const w=n.get(P);if(w.__webglInit===void 0)return;const H=P.source,J=d.get(H);if(J){const rt=J[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(P),Object.keys(J).length===0&&d.delete(H)}n.remove(P)}function y(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const H=P.source,J=d.get(H);delete J[w.__cacheKey],r.memory.textures--}function S(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let rt=0;rt<w.__webglFramebuffer[J].length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[J][rt]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=P.textures;for(let J=0,rt=H.length;J<rt;J++){const K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(H[J])}n.remove(P)}let z=0;function F(){z=0}function N(){const P=z;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function G(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function U(P,w){const H=n.get(P);if(P.isVideoTexture&&ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function O(P,w){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){nt(H,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Y(P,w){const H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){nt(H,P,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function Z(P,w){const H=n.get(P);if(P.version>0&&H.__version!==P.version){ct(H,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const at={[Rr]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},et={[An]:i.NEAREST,[Zf]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Zr]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},vt={[$f]:i.NEVER,[sp]:i.ALWAYS,[Qf]:i.LESS,[$u]:i.LEQUAL,[tp]:i.EQUAL,[ip]:i.GEQUAL,[ep]:i.GREATER,[np]:i.NOTEQUAL};function Lt(P,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===Zr||w.magFilter===Lo||w.magFilter===Di||w.minFilter===qn||w.minFilter===Zr||w.minFilter===Lo||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,at[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,et[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==Lo&&w.minFilter!==Di||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Xt(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));const J=w.source;let rt=d.get(J);rt===void 0&&(rt={},d.set(J,rt));const K=G(w);if(K!==P.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),rt[K].usedTimes++;const mt=rt[P.__cacheKey];mt!==void 0&&(rt[P.__cacheKey].usedTimes--,mt.usedTimes===0&&y(w)),P.__cacheKey=K,P.__webglTexture=rt[K].texture}return H}function Yt(P,w,H){return Math.floor(Math.floor(P/H)/w)}function Zt(P,w,H,J){const K=P.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,J,w.data);else{K.sort((ft,At)=>ft.start-At.start);let mt=0;for(let ft=1;ft<K.length;ft++){const At=K[mt],Kt=K[ft],kt=At.start+At.count,bt=Yt(Kt.start,w.width,4),ee=Yt(At.start,w.width,4);Kt.start<=kt+1&&bt===ee&&Yt(Kt.start+Kt.count-1,w.width,4)===bt?At.count=Math.max(At.count,Kt.start+Kt.count-At.start):(++mt,K[mt]=Kt)}K.length=mt+1;const ht=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ft=0,At=K.length;ft<At;ft++){const Kt=K[ft],kt=Math.floor(Kt.start/4),bt=Math.ceil(Kt.count/4),ee=kt%w.width,V=Math.floor(kt/w.width),_t=bt,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,ee,V,_t,Mt,H,J,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function nt(P,w,H){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);const rt=Xt(P,w),K=w.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+H);const mt=n.get(K);if(K.version!==mt.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);const ht=pe.getPrimaries(pe.workingColorSpace),Ct=w.colorSpace===zi?null:pe.getPrimaries(w.colorSpace),Pt=w.colorSpace===zi||ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ft=x(w.image,!1,s.maxTextureSize);ft=ut(w,ft);const At=o.convert(w.format,w.colorSpace),Kt=o.convert(w.type);let kt=v(w.internalFormat,At,Kt,w.colorSpace,w.isVideoTexture);Lt(J,w);let bt;const ee=w.mipmaps,V=w.isVideoTexture!==!0,_t=mt.__version===void 0||rt===!0,Mt=K.dataReady,It=T(w,ft);if(w.isDepthTexture)kt=_(w.format===xo,w.type),_t&&(V?e.texStorage2D(i.TEXTURE_2D,1,kt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,kt,ft.width,ft.height,0,At,Kt,null));else if(w.isDataTexture)if(ee.length>0){V&&_t&&e.texStorage2D(i.TEXTURE_2D,It,kt,ee[0].width,ee[0].height);for(let pt=0,lt=ee.length;pt<lt;pt++)bt=ee[pt],V?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,bt.width,bt.height,At,Kt,bt.data):e.texImage2D(i.TEXTURE_2D,pt,kt,bt.width,bt.height,0,At,Kt,bt.data);w.generateMipmaps=!1}else V?(_t&&e.texStorage2D(i.TEXTURE_2D,It,kt,ft.width,ft.height),Mt&&Zt(w,ft,At,Kt)):e.texImage2D(i.TEXTURE_2D,0,kt,ft.width,ft.height,0,At,Kt,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){V&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,kt,ee[0].width,ee[0].height,ft.depth);for(let pt=0,lt=ee.length;pt<lt;pt++)if(bt=ee[pt],w.format!==Nn)if(At!==null)if(V){if(Mt)if(w.layerUpdates.size>0){const Ot=_h(bt.width,bt.height,w.format,w.type);for(const Qt of w.layerUpdates){const Se=bt.data.subarray(Qt*Ot/bt.data.BYTES_PER_ELEMENT,(Qt+1)*Ot/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Qt,bt.width,bt.height,1,At,Se)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,bt.width,bt.height,ft.depth,At,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,kt,bt.width,bt.height,ft.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,bt.width,bt.height,ft.depth,At,Kt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,kt,bt.width,bt.height,ft.depth,0,At,Kt,bt.data)}else{V&&_t&&e.texStorage2D(i.TEXTURE_2D,It,kt,ee[0].width,ee[0].height);for(let pt=0,lt=ee.length;pt<lt;pt++)bt=ee[pt],w.format!==Nn?At!==null?V?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,bt.width,bt.height,At,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,kt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,bt.width,bt.height,At,Kt,bt.data):e.texImage2D(i.TEXTURE_2D,pt,kt,bt.width,bt.height,0,At,Kt,bt.data)}else if(w.isDataArrayTexture)if(V){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,kt,ft.width,ft.height,ft.depth),Mt)if(w.layerUpdates.size>0){const pt=_h(ft.width,ft.height,w.format,w.type);for(const lt of w.layerUpdates){const Ot=ft.data.subarray(lt*pt/ft.data.BYTES_PER_ELEMENT,(lt+1)*pt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ft.width,ft.height,1,At,Kt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,Kt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ft.width,ft.height,ft.depth,0,At,Kt,ft.data);else if(w.isData3DTexture)V?(_t&&e.texStorage3D(i.TEXTURE_3D,It,kt,ft.width,ft.height,ft.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,Kt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ft.width,ft.height,ft.depth,0,At,Kt,ft.data);else if(w.isFramebufferTexture){if(_t)if(V)e.texStorage2D(i.TEXTURE_2D,It,kt,ft.width,ft.height);else{let pt=ft.width,lt=ft.height;for(let Ot=0;Ot<It;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,kt,pt,lt,0,At,Kt,null),pt>>=1,lt>>=1}}else if(ee.length>0){if(V&&_t){const pt=Et(ee[0]);e.texStorage2D(i.TEXTURE_2D,It,kt,pt.width,pt.height)}for(let pt=0,lt=ee.length;pt<lt;pt++)bt=ee[pt],V?Mt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At,Kt,bt):e.texImage2D(i.TEXTURE_2D,pt,kt,At,Kt,bt);w.generateMipmaps=!1}else if(V){if(_t){const pt=Et(ft);e.texStorage2D(i.TEXTURE_2D,It,kt,pt.width,pt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Kt,ft)}else e.texImage2D(i.TEXTURE_2D,0,kt,At,Kt,ft);m(w)&&p(J),mt.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ct(P,w,H){if(w.image.length!==6)return;const J=Xt(P,w),rt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);const K=n.get(rt);if(rt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const mt=pe.getPrimaries(pe.workingColorSpace),ht=w.colorSpace===zi?null:pe.getPrimaries(w.colorSpace),Ct=w.colorSpace===zi||mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,ft=w.image[0]&&w.image[0].isDataTexture,At=[];for(let lt=0;lt<6;lt++)!Pt&&!ft?At[lt]=x(w.image[lt],!0,s.maxCubemapSize):At[lt]=ft?w.image[lt].image:w.image[lt],At[lt]=ut(w,At[lt]);const Kt=At[0],kt=o.convert(w.format,w.colorSpace),bt=o.convert(w.type),ee=v(w.internalFormat,kt,bt,w.colorSpace),V=w.isVideoTexture!==!0,_t=K.__version===void 0||J===!0,Mt=rt.dataReady;let It=T(w,Kt);Lt(i.TEXTURE_CUBE_MAP,w);let pt;if(Pt){V&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ee,Kt.width,Kt.height);for(let lt=0;lt<6;lt++){pt=At[lt].mipmaps;for(let Ot=0;Ot<pt.length;Ot++){const Qt=pt[Ot];w.format!==Nn?kt!==null?V?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,Qt.width,Qt.height,kt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,ee,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,0,0,Qt.width,Qt.height,kt,bt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot,ee,Qt.width,Qt.height,0,kt,bt,Qt.data)}}}else{if(pt=w.mipmaps,V&&_t){pt.length>0&&It++;const lt=Et(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ee,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ft){V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At[lt].width,At[lt].height,kt,bt,At[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,At[lt].width,At[lt].height,0,kt,bt,At[lt].data);for(let Ot=0;Ot<pt.length;Ot++){const Se=pt[Ot].image[lt].image;V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,Se.width,Se.height,kt,bt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,ee,Se.width,Se.height,0,kt,bt,Se.data)}}else{V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,kt,bt,At[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ee,kt,bt,At[lt]);for(let Ot=0;Ot<pt.length;Ot++){const Qt=pt[Ot];V?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,0,0,kt,bt,Qt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ot+1,ee,kt,bt,Qt.image[lt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),K.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function wt(P,w,H,J,rt,K){const mt=o.convert(H.format,H.colorSpace),ht=o.convert(H.type),Ct=v(H.internalFormat,mt,ht,H.colorSpace),Pt=n.get(w),ft=n.get(H);if(ft.__renderTarget=w,!Pt.__hasExternalTextures){const At=Math.max(1,w.width>>K),Kt=Math.max(1,w.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Ct,At,Kt,w.depth,0,mt,ht,null):e.texImage2D(rt,K,Ct,At,Kt,0,mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),$(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,rt,ft.__webglTexture,0,it(w)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,rt,ft.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const J=w.depthTexture,rt=J&&J.isDepthTexture?J.type:null,K=_(w.stencilBuffer,rt),mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=it(w);$(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,P)}else{const J=w.textures;for(let rt=0;rt<J.length;rt++){const K=J[rt],mt=o.convert(K.format,K.colorSpace),ht=o.convert(K.type),Ct=v(K.internalFormat,mt,ht,K.colorSpace),Pt=it(w);H&&$(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,w.width,w.height):$(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const rt=J.__webglTexture,K=it(w);if(w.depthTexture.format===go)$(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(w.depthTexture.format===xo)$(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function I(P){const w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",rt)};J.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const J=P.texture.mipmaps;J&&J.length>0?Rt(w.__webglFramebuffer[0],P):Rt(w.__webglFramebuffer,P)}else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),Ut(w.__webglDepthbuffer[J],P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else{const J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ut(w.__webglDepthbuffer,P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,w,H){const J=n.get(P);w!==void 0&&wt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&I(P)}function A(P){const w=P.texture,H=n.get(P),J=n.get(w);P.addEventListener("dispose",E);const rt=P.textures,K=P.isWebGLCubeRenderTarget===!0,mt=rt.length>1;if(mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,r.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)H.__webglFramebuffer[ht][Ct]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(mt)for(let ht=0,Ct=rt.length;ht<Ct;ht++){const Pt=n.get(rt[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&$(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<rt.length;ht++){const Ct=rt[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Pt=o.convert(Ct.format,Ct.colorSpace),ft=o.convert(Ct.type),At=v(Ct.internalFormat,Pt,ft,Ct.colorSpace,P.isXRRenderTarget===!0),Kt=it(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)wt(H.__webglFramebuffer[ht][Ct],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct);else wt(H.__webglFramebuffer[ht],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ht=0,Ct=rt.length;ht<Ct;ht++){const Pt=rt[ht],ft=n.get(Pt);let At=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ft.__webglTexture),Lt(At,Pt),wt(H.__webglFramebuffer,P,Pt,i.COLOR_ATTACHMENT0+ht,At,0),m(Pt)&&p(At)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Lt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)wt(H.__webglFramebuffer[Ct],P,w,i.COLOR_ATTACHMENT0,ht,Ct);else wt(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ht,0);m(w)&&p(ht),e.unbindTexture()}P.depthBuffer&&I(P)}function k(P){const w=P.textures;for(let H=0,J=w.length;H<J;H++){const rt=w[H];if(m(rt)){const K=M(P),mt=n.get(rt).__webglTexture;e.bindTexture(K,mt),p(K),e.unbindTexture()}}}const B=[],X=[];function W(P){if(P.samples>0){if($(P)===!1){const w=P.textures,H=P.width,J=P.height;let rt=i.COLOR_BUFFER_BIT;const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(P),ht=w.length>1;if(ht)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);const Ct=P.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Pt]);const ft=n.get(w[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,rt,i.NEAREST),c===!0&&(B.length=0,X.length=0,B.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(B.push(K),X.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Pt]);const ft=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function it(P){return Math.min(s.maxSamples,P.samples)}function $(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ot(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function ut(P,w){const H=P.colorSpace,J=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ns&&H!==zi&&(pe.getTransfer(H)===xe?(J!==Nn||rt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=Z,this.rebindTextures=st,this.setupRenderTarget=A,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=$}function t_(i,t){function e(n,s=zi){let o;const r=pe.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===bo)return i.HALF_FLOAT;if(n===Zu)return i.ALPHA;if(n===Ku)return i.RGB;if(n===Nn)return i.RGBA;if(n===go)return i.DEPTH_COMPONENT;if(n===xo)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===ju)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===vr||n===Mr||n===yr||n===Sr)if(r===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===vr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===vr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===oc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===cc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===rc||n===ac)return r===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===cc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===Mc||n===yc||n===Sc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===lc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return r===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===wc||n===bc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ec)return r===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Tc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vi({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new Ro(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends es{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new i_,p={},M=e.getContextAttributes();let v=null,_=null;const T=[],b=[],E=new dt;let C=null;const y=new bn;y.viewport=new ve;const S=new bn;S.viewport=new ve;const z=[y,S],F=new E0;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=T[nt];return ct===void 0&&(ct=new ga,T[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=T[nt];return ct===void 0&&(ct=new ga,T[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=T[nt];return ct===void 0&&(ct=new ga,T[nt]=ct),ct.getHandSpace()};function U(nt){const ct=b.indexOf(nt.inputSource);if(ct===-1)return;const wt=T[ct];wt!==void 0&&(wt.update(nt.inputSource,nt.frame,l||r),wt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let nt=0;nt<T.length;nt++){const ct=b[nt];ct!==null&&(b[nt]=null,T[nt].disconnect(ct))}N=null,G=null,m.reset();for(const nt in p)delete p[nt];t.setRenderTarget(v),f=null,d=null,u=null,s=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,Rt=null;M.depth&&(Rt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?xo:go,Ut=M.stencil?mo:$i);const I={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(I),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Qi(d.textureWidth,d.textureHeight,{format:Nn,type:ni,depthTexture:new ld(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qi(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(nt){for(let ct=0;ct<nt.removed.length;ct++){const wt=nt.removed[ct],Ut=b.indexOf(wt);Ut>=0&&(b[Ut]=null,T[Ut].disconnect(wt))}for(let ct=0;ct<nt.added.length;ct++){const wt=nt.added[ct];let Ut=b.indexOf(wt);if(Ut===-1){for(let I=0;I<T.length;I++)if(I>=b.length){b.push(wt),Ut=I;break}else if(b[I]===null){b[I]=wt,Ut=I;break}if(Ut===-1)break}const Rt=T[Ut];Rt&&Rt.connect(wt)}}const Z=new L,at=new L;function et(nt,ct,wt){Z.setFromMatrixPosition(ct.matrixWorld),at.setFromMatrixPosition(wt.matrixWorld);const Ut=Z.distanceTo(at),Rt=ct.projectionMatrix.elements,I=wt.projectionMatrix.elements,st=Rt[14]/(Rt[10]-1),A=Rt[14]/(Rt[10]+1),k=(Rt[9]+1)/Rt[5],B=(Rt[9]-1)/Rt[5],X=(Rt[8]-1)/Rt[0],W=(I[8]+1)/I[0],it=st*X,$=st*W,ot=Ut/(-X+W),ut=ot*-X;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(ut),nt.translateZ(ot),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Rt[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Et=st+ot,P=A+ot,w=it-ut,H=$+(Ut-ut),J=k*A/P*Et,rt=B*A/P*Et;nt.projectionMatrix.makePerspective(w,H,J,rt,Et,P),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function vt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ct=nt.near,wt=nt.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),F.near=S.near=y.near=ct,F.far=S.far=y.far=wt,(N!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,G=F.far),F.layers.mask=nt.layers.mask|6,y.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const Ut=nt.parent,Rt=F.cameras;vt(F,Ut);for(let I=0;I<Rt.length;I++)vt(Rt[I],Ut);Rt.length===2?et(F,y,S):F.projectionMatrix.copy(y.projectionMatrix),Lt(nt,F,Ut)};function Lt(nt,ct,wt){wt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(wt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Pc*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(nt){return p[nt]};let Xt=null;function Yt(nt,ct){if(h=ct.getViewerPose(l||r),g=ct,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ut=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let A=0;A<wt.length;A++){const k=wt[A];let B=null;if(f!==null)B=f.getViewport(k);else{const W=u.getViewSubImage(d,k);B=W.viewport,A===0&&(t.setRenderTargetTextures(_,W.colorTexture,W.depthStencilTexture),t.setRenderTarget(_))}let X=z[A];X===void 0&&(X=new bn,X.layers.enable(A),X.viewport=new ve,z[A]=X),X.matrix.fromArray(k.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(k.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(B.x,B.y,B.width,B.height),A===0&&(F.matrix.copy(X.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(X)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const A=u.getDepthInformation(wt[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<wt.length;A++){const k=wt[A].camera;if(k){let B=p[k];B||(B=new hd,p[k]=B);const X=u.getCameraImage(k);B.sourceTexture=X}}}}for(let wt=0;wt<T.length;wt++){const Ut=b[wt],Rt=T[wt];Ut!==null&&Rt!==void 0&&Rt.update(Ut,ct,l||r)}Xt&&Xt(nt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Zt=new bd;Zt.setAnimationLoop(Yt),this.setAnimationLoop=function(nt){Xt=nt},this.dispose=function(){}}}const Xi=new _n,o_=new $t;function r_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(M,T);const b=t.render.frame;o[M.id]!==b&&(d(M),o[M.id]=b)}function h(M){const v=u();M.__bindingPointIndex=v;const _=i.createBuffer(),T=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,E=_.length;b<E;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,S=C.length;y<S;y++){const z=C[y];if(f(z,b,y,T)===!0){const F=z.__offset,N=Array.isArray(z.value)?z.value:[z.value];let G=0;for(let U=0;U<N.length;U++){const O=N[U],Y=x(O);typeof O=="number"||typeof O=="boolean"?(z.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+G,z.__data)):O.isMatrix3?(z.__data[0]=O.elements[0],z.__data[1]=O.elements[1],z.__data[2]=O.elements[2],z.__data[3]=0,z.__data[4]=O.elements[3],z.__data[5]=O.elements[4],z.__data[6]=O.elements[5],z.__data[7]=0,z.__data[8]=O.elements[6],z.__data[9]=O.elements[7],z.__data[10]=O.elements[8],z.__data[11]=0):(O.toArray(z.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,T){const b=M.value,E=v+"_"+_;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const C=T[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){const v=M.uniforms;let _=0;const T=16;for(let E=0,C=v.length;E<C;E++){const y=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,z=y.length;S<z;S++){const F=y[S],N=Array.isArray(F.value)?F.value:[F.value];for(let G=0,U=N.length;G<U;G++){const O=N[G],Y=x(O),Z=_%T,at=Z%Y.boundary,et=Z+at;_+=at,et!==0&&T-et<Y.storage&&(_+=T-et),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Y.storage}}}const b=_%T;return b>0&&(_+=T-b),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:p}}class c_{constructor(t={}){const{canvas:e=ap(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=gn;let b=0,E=0,C=null,y=-1,S=null;const z=new ve,F=new ve;let N=null;const G=new oe(0);let U=0,O=e.width,Y=e.height,Z=1,at=null,et=null;const vt=new ve(0,0,O,Y),Lt=new ve(0,0,O,Y);let Xt=!1;const Yt=new ol;let Zt=!1,nt=!1;const ct=new $t,wt=new L,Ut=new ve,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let I=!1;function st(){return C===null?Z:1}let A=n;function k(R,q){return e.getContext(R,q)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",pt,!1),A===null){const q="webgl2";if(A=k(q,R),A===null)throw k(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let B,X,W,it,$,ot,ut,Et,P,w,H,J,rt,K,mt,ht,Ct,Pt,ft,At,Kt,kt,bt,ee;function V(){B=new _1(A),B.init(),kt=new t_(A,B),X=new u1(A,B,t,kt),W=new $x(A,B),X.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),it=new y1(A),$=new kx,ot=new Qx(A,B,W,$,X,kt,it),ut=new f1(_),Et=new x1(_),P=new A0(A),bt=new l1(A,P),w=new v1(A,P,it,bt),H=new E1(A,w,P,it),ft=new S1(A,X,ot),ht=new d1($),J=new Ox(_,ut,Et,B,X,bt,ht),rt=new r_(_,$),K=new Hx,mt=new qx(B),Pt=new c1(_,ut,Et,W,H,f,c),Ct=new jx(_,H,X),ee=new a_(A,it,X,W),At=new h1(A,B,it),Kt=new M1(A,B,it),it.programs=J.programs,_.capabilities=X,_.extensions=B,_.properties=$,_.renderLists=K,_.shadowMap=Ct,_.state=W,_.info=it}V();const _t=new s_(_,A);this.xr=_t,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const R=B.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=B.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(O,Y,!1))},this.getSize=function(R){return R.set(O,Y)},this.setSize=function(R,q,Q=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,Y=q,e.width=Math.floor(R*Z),e.height=Math.floor(q*Z),Q===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(O*Z,Y*Z).floor()},this.setDrawingBufferSize=function(R,q,Q){O=R,Y=q,Z=Q,e.width=Math.floor(R*Q),e.height=Math.floor(q*Q),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(vt)},this.setViewport=function(R,q,Q,tt){R.isVector4?vt.set(R.x,R.y,R.z,R.w):vt.set(R,q,Q,tt),W.viewport(z.copy(vt).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,q,Q,tt){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,q,Q,tt),W.scissor(F.copy(Lt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(R){W.setScissorTest(Xt=R)},this.setOpaqueSort=function(R){at=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,Q=!0){let tt=0;if(R){let j=!1;if(C!==null){const gt=C.texture.format;j=gt===el||gt===tl||gt===Qc}if(j){const gt=C.texture.type,Tt=gt===ni||gt===$i||gt===po||gt===mo||gt===jc||gt===Jc,Nt=Pt.getClearColor(),zt=Pt.getClearAlpha(),qt=Nt.r,Jt=Nt.g,Bt=Nt.b;Tt?(g[0]=qt,g[1]=Jt,g[2]=Bt,g[3]=zt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=qt,x[1]=Jt,x[2]=Bt,x[3]=zt,A.clearBufferiv(A.COLOR,0,x))}else tt|=A.COLOR_BUFFER_BIT}q&&(tt|=A.DEPTH_BUFFER_BIT),Q&&(tt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Pt.dispose(),K.dispose(),mt.dispose(),$.dispose(),ut.dispose(),Et.dispose(),H.dispose(),bt.dispose(),ee.dispose(),J.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Kn),_t.removeEventListener("sessionend",Cl),Oi.stop()};function Mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=it.autoReset,q=Ct.enabled,Q=Ct.autoUpdate,tt=Ct.needsUpdate,j=Ct.type;V(),it.autoReset=R,Ct.enabled=q,Ct.autoUpdate=Q,Ct.needsUpdate=tt,Ct.type=j}function pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){const q=R.target;q.removeEventListener("dispose",lt),Ot(q)}function Ot(R){Qt(R),$.remove(R)}function Qt(R){const q=$.get(R).programs;q!==void 0&&(q.forEach(function(Q){J.releaseProgram(Q)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,Q,tt,j,gt){q===null&&(q=Rt);const Tt=j.isMesh&&j.matrixWorld.determinant()<0,Nt=pf(R,q,Q,tt,j);W.setMaterial(tt,Tt);let zt=Q.index,qt=1;if(tt.wireframe===!0){if(zt=w.getWireframeAttribute(Q),zt===void 0)return;qt=2}const Jt=Q.drawRange,Bt=Q.attributes.position;let ce=Jt.start*qt,ge=(Jt.start+Jt.count)*qt;gt!==null&&(ce=Math.max(ce,gt.start*qt),ge=Math.min(ge,(gt.start+gt.count)*qt)),zt!==null?(ce=Math.max(ce,0),ge=Math.min(ge,zt.count)):Bt!=null&&(ce=Math.max(ce,0),ge=Math.min(ge,Bt.count));const De=ge-ce;if(De<0||De===1/0)return;bt.setup(j,tt,Nt,Q,zt);let be,Me=At;if(zt!==null&&(be=P.get(zt),Me=Kt,Me.setIndex(be)),j.isMesh)tt.wireframe===!0?(W.setLineWidth(tt.wireframeLinewidth*st()),Me.setMode(A.LINES)):Me.setMode(A.TRIANGLES);else if(j.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),W.setLineWidth(Vt*st()),j.isLineSegments?Me.setMode(A.LINES):j.isLineLoop?Me.setMode(A.LINE_LOOP):Me.setMode(A.LINE_STRIP)}else j.isPoints?Me.setMode(A.POINTS):j.isSprite&&Me.setMode(A.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)_o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))Me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Vt=j._multiDrawStarts,Re=j._multiDrawCounts,fe=j._multiDrawCount,vn=zt?P.get(zt).bytesPerElement:1,ss=$.get(tt).currentProgram.getUniforms();for(let Mn=0;Mn<fe;Mn++)ss.setValue(A,"_gl_DrawID",Mn),Me.render(Vt[Mn]/vn,Re[Mn])}else if(j.isInstancedMesh)Me.renderInstances(ce,De,j.count);else if(Q.isInstancedBufferGeometry){const Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,Vt);Me.renderInstances(ce,De,Re)}else Me.render(ce,De)};function Se(R,q,Q){R.transparent===!0&&R.side===Ze&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,zo(R,q,Q),R.side=Ni,R.needsUpdate=!0,zo(R,q,Q),R.side=Ze):zo(R,q,Q)}this.compile=function(R,q,Q=null){Q===null&&(Q=R),p=mt.get(Q),p.init(q),v.push(p),Q.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),R!==Q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const tt=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const gt=j.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){const Nt=gt[Tt];Se(Nt,Q,j),tt.add(Nt)}else Se(gt,Q,j),tt.add(gt)}),p=v.pop(),tt},this.compileAsync=function(R,q,Q=null){const tt=this.compile(R,q,Q);return new Promise(j=>{function gt(){if(tt.forEach(function(Tt){$.get(Tt).currentProgram.isReady()&&tt.delete(Tt)}),tt.size===0){j(R);return}setTimeout(gt,10)}B.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let me=null;function si(R){me&&me(R)}function Kn(){Oi.stop()}function Cl(){Oi.start()}const Oi=new bd;Oi.setAnimationLoop(si),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(R){me=R,_t.setAnimationLoop(R),R===null?Oi.stop():Oi.start()},_t.addEventListener("sessionstart",Kn),_t.addEventListener("sessionend",Cl),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(q),q=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,q,C),p=mt.get(R,v.length),p.init(q),v.push(p),ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Yt.setFromProjectionMatrix(ct,ti,q.reversedDepth),nt=this.localClippingEnabled,Zt=ht.init(this.clippingPlanes,nt),m=K.get(R,M.length),m.init(),M.push(m),_t.enabled===!0&&_t.isPresenting===!0){const gt=_.xr.getDepthSensingMesh();gt!==null&&Yr(gt,q,-1/0,_.sortObjects)}Yr(R,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,et),I=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,I&&Pt.addToRenderList(m,R),this.info.render.frame++,Zt===!0&&ht.beginShadows();const Q=p.state.shadowsArray;Ct.render(Q,R,q),Zt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,j=m.transmissive;if(p.setupLights(),q.isArrayCamera){const gt=q.cameras;if(j.length>0)for(let Tt=0,Nt=gt.length;Tt<Nt;Tt++){const zt=gt[Tt];zl(tt,j,R,zt)}I&&Pt.render(R);for(let Tt=0,Nt=gt.length;Tt<Nt;Tt++){const zt=gt[Tt];Pl(m,R,zt,zt.viewport)}}else j.length>0&&zl(tt,j,R,q),I&&Pt.render(R),Pl(m,R,q);C!==null&&E===0&&(ot.updateMultisampleRenderTarget(C),ot.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,q),bt.resetDefaultState(),y=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Zt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Yr(R,q,Q,tt){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Yt.intersectsSprite(R)){tt&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);const Tt=H.update(R),Nt=R.material;Nt.visible&&m.push(R,Tt,Nt,Q,Ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Yt.intersectsObject(R))){const Tt=H.update(R),Nt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ut.copy(Tt.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Nt)){const zt=Tt.groups;for(let qt=0,Jt=zt.length;qt<Jt;qt++){const Bt=zt[qt],ce=Nt[Bt.materialIndex];ce&&ce.visible&&m.push(R,Tt,ce,Q,Ut.z,Bt)}}else Nt.visible&&m.push(R,Tt,Nt,Q,Ut.z,null)}}const gt=R.children;for(let Tt=0,Nt=gt.length;Tt<Nt;Tt++)Yr(gt[Tt],q,Q,tt)}function Pl(R,q,Q,tt){const j=R.opaque,gt=R.transmissive,Tt=R.transparent;p.setupLightsView(Q),Zt===!0&&ht.setGlobalState(_.clippingPlanes,Q),tt&&W.viewport(z.copy(tt)),j.length>0&&Po(j,q,Q),gt.length>0&&Po(gt,q,Q),Tt.length>0&&Po(Tt,q,Q),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function zl(R,q,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Qi(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?bo:ni,minFilter:Di,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const gt=p.state.transmissionRenderTarget[tt.id],Tt=tt.viewport||z;gt.setSize(Tt.z*_.transmissionResolutionScale,Tt.w*_.transmissionResolutionScale);const Nt=_.getRenderTarget(),zt=_.getActiveCubeFace(),qt=_.getActiveMipmapLevel();_.setRenderTarget(gt),_.getClearColor(G),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),I&&Pt.render(Q);const Jt=_.toneMapping;_.toneMapping=Ui;const Bt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),Zt===!0&&ht.setGlobalState(_.clippingPlanes,tt),Po(R,Q,tt),ot.updateMultisampleRenderTarget(gt),ot.updateRenderTargetMipmap(gt),B.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,De=q.length;ge<De;ge++){const be=q[ge],Me=be.object,Vt=be.geometry,Re=be.material,fe=be.group;if(Re.side===Ze&&Me.layers.test(tt.layers)){const vn=Re.side;Re.side=rn,Re.needsUpdate=!0,Ll(Me,Q,tt,Vt,Re,fe),Re.side=vn,Re.needsUpdate=!0,ce=!0}}ce===!0&&(ot.updateMultisampleRenderTarget(gt),ot.updateRenderTargetMipmap(gt))}_.setRenderTarget(Nt,zt,qt),_.setClearColor(G,U),Bt!==void 0&&(tt.viewport=Bt),_.toneMapping=Jt}function Po(R,q,Q){const tt=q.isScene===!0?q.overrideMaterial:null;for(let j=0,gt=R.length;j<gt;j++){const Tt=R[j],Nt=Tt.object,zt=Tt.geometry,qt=Tt.group;let Jt=Tt.material;Jt.allowOverride===!0&&tt!==null&&(Jt=tt),Nt.layers.test(Q.layers)&&Ll(Nt,q,Q,zt,Jt,qt)}}function Ll(R,q,Q,tt,j,gt){R.onBeforeRender(_,q,Q,tt,j,gt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,q,Q,tt,R,gt),j.transparent===!0&&j.side===Ze&&j.forceSinglePass===!1?(j.side=rn,j.needsUpdate=!0,_.renderBufferDirect(Q,q,tt,j,R,gt),j.side=Ni,j.needsUpdate=!0,_.renderBufferDirect(Q,q,tt,j,R,gt),j.side=Ze):_.renderBufferDirect(Q,q,tt,j,R,gt),R.onAfterRender(_,q,Q,tt,j,gt)}function zo(R,q,Q){q.isScene!==!0&&(q=Rt);const tt=$.get(R),j=p.state.lights,gt=p.state.shadowsArray,Tt=j.state.version,Nt=J.getParameters(R,j.state,gt,q,Q),zt=J.getProgramCacheKey(Nt);let qt=tt.programs;tt.environment=R.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(R.isMeshStandardMaterial?Et:ut).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",lt),qt=new Map,tt.programs=qt);let Jt=qt.get(zt);if(Jt!==void 0){if(tt.currentProgram===Jt&&tt.lightsStateVersion===Tt)return Il(R,Nt),Jt}else Nt.uniforms=J.getUniforms(R),R.onBeforeCompile(Nt,_),Jt=J.acquireProgram(Nt,zt),qt.set(zt,Jt),tt.uniforms=Nt.uniforms;const Bt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),Il(R,Nt),tt.needsLights=gf(R),tt.lightsStateVersion=Tt,tt.needsLights&&(Bt.ambientLightColor.value=j.state.ambient,Bt.lightProbe.value=j.state.probe,Bt.directionalLights.value=j.state.directional,Bt.directionalLightShadows.value=j.state.directionalShadow,Bt.spotLights.value=j.state.spot,Bt.spotLightShadows.value=j.state.spotShadow,Bt.rectAreaLights.value=j.state.rectArea,Bt.ltc_1.value=j.state.rectAreaLTC1,Bt.ltc_2.value=j.state.rectAreaLTC2,Bt.pointLights.value=j.state.point,Bt.pointLightShadows.value=j.state.pointShadow,Bt.hemisphereLights.value=j.state.hemi,Bt.directionalShadowMap.value=j.state.directionalShadowMap,Bt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Bt.spotShadowMap.value=j.state.spotShadowMap,Bt.spotLightMatrix.value=j.state.spotLightMatrix,Bt.spotLightMap.value=j.state.spotLightMap,Bt.pointShadowMap.value=j.state.pointShadowMap,Bt.pointShadowMatrix.value=j.state.pointShadowMatrix),tt.currentProgram=Jt,tt.uniformsList=null,Jt}function Dl(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=wr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Il(R,q){const Q=$.get(R);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}function pf(R,q,Q,tt,j){q.isScene!==!0&&(q=Rt),ot.resetTextureUnits();const gt=q.fog,Tt=tt.isMeshStandardMaterial?q.environment:null,Nt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ns,zt=(tt.isMeshStandardMaterial?Et:ut).get(tt.envMap||Tt),qt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!Q.morphAttributes.position,ce=!!Q.morphAttributes.normal,ge=!!Q.morphAttributes.color;let De=Ui;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=_.toneMapping);const be=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Me=be!==void 0?be.length:0,Vt=$.get(tt),Re=p.state.lights;if(Zt===!0&&(nt===!0||R!==S)){const cn=R===S&&tt.id===y;ht.setState(tt,R,cn)}let fe=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Re.state.version||Vt.outputColorSpace!==Nt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==zt||tt.fog===!0&&Vt.fog!==gt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Jt||Vt.morphTargets!==Bt||Vt.morphNormals!==ce||Vt.morphColors!==ge||Vt.toneMapping!==De||Vt.morphTargetsCount!==Me)&&(fe=!0):(fe=!0,Vt.__version=tt.version);let vn=Vt.currentProgram;fe===!0&&(vn=zo(tt,q,j));let ss=!1,Mn=!1,Zs=!1;const Ce=vn.getUniforms(),Pn=Vt.uniforms;if(W.useProgram(vn.program)&&(ss=!0,Mn=!0,Zs=!0),tt.id!==y&&(y=tt.id,Mn=!0),ss||S!==R){W.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(A,"projectionMatrix",R.projectionMatrix),Ce.setValue(A,"viewMatrix",R.matrixWorldInverse);const un=Ce.map.cameraPosition;un!==void 0&&un.setValue(A,wt.setFromMatrixPosition(R.matrixWorld)),X.logarithmicDepthBuffer&&Ce.setValue(A,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ce.setValue(A,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Mn=!0,Zs=!0)}if(j.isSkinnedMesh){Ce.setOptional(A,j,"bindMatrix"),Ce.setOptional(A,j,"bindMatrixInverse");const cn=j.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ce.setValue(A,"boneTexture",cn.boneTexture,ot))}j.isBatchedMesh&&(Ce.setOptional(A,j,"batchingTexture"),Ce.setValue(A,"batchingTexture",j._matricesTexture,ot),Ce.setOptional(A,j,"batchingIdTexture"),Ce.setValue(A,"batchingIdTexture",j._indirectTexture,ot),Ce.setOptional(A,j,"batchingColorTexture"),j._colorsTexture!==null&&Ce.setValue(A,"batchingColorTexture",j._colorsTexture,ot));const zn=Q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&ft.update(j,Q,vn),(Mn||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Ce.setValue(A,"receiveShadow",j.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pn.envMap.value=zt,Pn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&q.environment!==null&&(Pn.envMapIntensity.value=q.environmentIntensity),Mn&&(Ce.setValue(A,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&mf(Pn,Zs),gt&&tt.fog===!0&&rt.refreshFogUniforms(Pn,gt),rt.refreshMaterialUniforms(Pn,tt,Z,Y,p.state.transmissionRenderTarget[R.id]),wr.upload(A,Dl(Vt),Pn,ot)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(wr.upload(A,Dl(Vt),Pn,ot),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ce.setValue(A,"center",j.center),Ce.setValue(A,"modelViewMatrix",j.modelViewMatrix),Ce.setValue(A,"normalMatrix",j.normalMatrix),Ce.setValue(A,"modelMatrix",j.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const cn=tt.uniformsGroups;for(let un=0,qr=cn.length;un<qr;un++){const ki=cn[un];ee.update(ki,vn),ee.bind(ki,vn)}}return vn}function mf(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function gf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,q,Q){const tt=$.get(R);tt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),$.get(R.texture).__webglTexture=q,$.get(R.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const Q=$.get(R);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0};const xf=A.createFramebuffer();this.setRenderTarget=function(R,q=0,Q=0){C=R,b=q,E=Q;let tt=!0,j=null,gt=!1,Tt=!1;if(R){const zt=$.get(R);if(zt.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(A.FRAMEBUFFER,null),tt=!1;else if(zt.__webglFramebuffer===void 0)ot.setupRenderTarget(R);else if(zt.__hasExternalTextures)ot.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(zt.__boundDepthTexture!==Bt){if(Bt!==null&&$.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(R)}}const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);const Jt=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?j=Jt[q][Q]:j=Jt[q],gt=!0):R.samples>0&&ot.useMultisampledRTT(R)===!1?j=$.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?j=Jt[Q]:j=Jt,z.copy(R.viewport),F.copy(R.scissor),N=R.scissorTest}else z.copy(vt).multiplyScalar(Z).floor(),F.copy(Lt).multiplyScalar(Z).floor(),N=Xt;if(Q!==0&&(j=xf),W.bindFramebuffer(A.FRAMEBUFFER,j)&&tt&&W.drawBuffers(R,j),W.viewport(z),W.scissor(F),W.setScissorTest(N),gt){const zt=$.get(R.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+q,zt.__webglTexture,Q)}else if(Tt){const zt=q;for(let qt=0;qt<R.textures.length;qt++){const Jt=$.get(R.textures[qt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+qt,Jt.__webglTexture,Q,zt)}}else if(R!==null&&Q!==0){const zt=$.get(R.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,zt.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(R,q,Q,tt,j,gt,Tt,Nt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt){W.bindFramebuffer(A.FRAMEBUFFER,zt);try{const qt=R.textures[Nt],Jt=qt.format,Bt=qt.type;if(!X.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-tt&&Q>=0&&Q<=R.height-j&&(R.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Nt),A.readPixels(q,Q,tt,j,kt.convert(Jt),kt.convert(Bt),gt))}finally{const qt=C!==null?$.get(C).__webglFramebuffer:null;W.bindFramebuffer(A.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,q,Q,tt,j,gt,Tt,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(zt=zt[Tt]),zt)if(q>=0&&q<=R.width-tt&&Q>=0&&Q<=R.height-j){W.bindFramebuffer(A.FRAMEBUFFER,zt);const qt=R.textures[Nt],Jt=qt.format,Bt=qt.type;if(!X.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ce),A.bufferData(A.PIXEL_PACK_BUFFER,gt.byteLength,A.STREAM_READ),R.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Nt),A.readPixels(q,Q,tt,j,kt.convert(Jt),kt.convert(Bt),0);const ge=C!==null?$.get(C).__webglFramebuffer:null;W.bindFramebuffer(A.FRAMEBUFFER,ge);const De=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await cp(A,De,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ce),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,gt),A.deleteBuffer(ce),A.deleteSync(De),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,Q=0){const tt=Math.pow(2,-Q),j=Math.floor(R.image.width*tt),gt=Math.floor(R.image.height*tt),Tt=q!==null?q.x:0,Nt=q!==null?q.y:0;ot.setTexture2D(R,0),A.copyTexSubImage2D(A.TEXTURE_2D,Q,0,0,Tt,Nt,j,gt),W.unbindTexture()};const _f=A.createFramebuffer(),vf=A.createFramebuffer();this.copyTextureToTexture=function(R,q,Q=null,tt=null,j=0,gt=null){gt===null&&(j!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=j,j=0):gt=0);let Tt,Nt,zt,qt,Jt,Bt,ce,ge,De;const be=R.isCompressedTexture?R.mipmaps[gt]:R.image;if(Q!==null)Tt=Q.max.x-Q.min.x,Nt=Q.max.y-Q.min.y,zt=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,Jt=Q.min.y,Bt=Q.isBox3?Q.min.z:0;else{const zn=Math.pow(2,-j);Tt=Math.floor(be.width*zn),Nt=Math.floor(be.height*zn),R.isDataArrayTexture?zt=be.depth:R.isData3DTexture?zt=Math.floor(be.depth*zn):zt=1,qt=0,Jt=0,Bt=0}tt!==null?(ce=tt.x,ge=tt.y,De=tt.z):(ce=0,ge=0,De=0);const Me=kt.convert(q.format),Vt=kt.convert(q.type);let Re;q.isData3DTexture?(ot.setTexture3D(q,0),Re=A.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ot.setTexture2DArray(q,0),Re=A.TEXTURE_2D_ARRAY):(ot.setTexture2D(q,0),Re=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,q.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,q.unpackAlignment);const fe=A.getParameter(A.UNPACK_ROW_LENGTH),vn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ss=A.getParameter(A.UNPACK_SKIP_PIXELS),Mn=A.getParameter(A.UNPACK_SKIP_ROWS),Zs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Bt);const Ce=R.isDataArrayTexture||R.isData3DTexture,Pn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const zn=$.get(R),cn=$.get(q),un=$.get(zn.__renderTarget),qr=$.get(cn.__renderTarget);W.bindFramebuffer(A.READ_FRAMEBUFFER,un.__webglFramebuffer),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let ki=0;ki<zt;ki++)Ce&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(R).__webglTexture,j,Bt+ki),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,$.get(q).__webglTexture,gt,De+ki)),A.blitFramebuffer(qt,Jt,Tt,Nt,ce,ge,Tt,Nt,A.DEPTH_BUFFER_BIT,A.NEAREST);W.bindFramebuffer(A.READ_FRAMEBUFFER,null),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||$.has(R)){const zn=$.get(R),cn=$.get(q);W.bindFramebuffer(A.READ_FRAMEBUFFER,_f),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,vf);for(let un=0;un<zt;un++)Ce?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,zn.__webglTexture,j,Bt+un):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,zn.__webglTexture,j),Pn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,cn.__webglTexture,gt,De+un):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,cn.__webglTexture,gt),j!==0?A.blitFramebuffer(qt,Jt,Tt,Nt,ce,ge,Tt,Nt,A.COLOR_BUFFER_BIT,A.NEAREST):Pn?A.copyTexSubImage3D(Re,gt,ce,ge,De+un,qt,Jt,Tt,Nt):A.copyTexSubImage2D(Re,gt,ce,ge,qt,Jt,Tt,Nt);W.bindFramebuffer(A.READ_FRAMEBUFFER,null),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Pn?R.isDataTexture||R.isData3DTexture?A.texSubImage3D(Re,gt,ce,ge,De,Tt,Nt,zt,Me,Vt,be.data):q.isCompressedArrayTexture?A.compressedTexSubImage3D(Re,gt,ce,ge,De,Tt,Nt,zt,Me,be.data):A.texSubImage3D(Re,gt,ce,ge,De,Tt,Nt,zt,Me,Vt,be):R.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,gt,ce,ge,Tt,Nt,Me,Vt,be.data):R.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,gt,ce,ge,be.width,be.height,Me,be.data):A.texSubImage2D(A.TEXTURE_2D,gt,ce,ge,Tt,Nt,Me,Vt,be);A.pixelStorei(A.UNPACK_ROW_LENGTH,fe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,vn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ss),A.pixelStorei(A.UNPACK_SKIP_ROWS,Mn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Zs),gt===0&&q.generateMipmaps&&A.generateMipmap(Re),W.unbindTexture()},this.initRenderTarget=function(R){$.get(R).__webglFramebuffer===void 0&&ot.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ot.setTextureCube(R,0):R.isData3DTexture?ot.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ot.setTexture2DArray(R,0):ot.setTexture2D(R,0),W.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,W.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Vh={type:"change"},pl={type:"start"},Pd={type:"end"},ir=new il,Gh=new mi,l_=Math.cos(70*rp.DEG2RAD),ke=new L,fn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ca=1e-6;class h_ extends b0{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new On,this._lastTargetPosition=new L,this._quat=new On().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xh,this._sphericalDelta=new xh,this._scale=1,this._panOffset=new L,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new L,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d_.bind(this),this._onPointerDown=u_.bind(this),this._onPointerUp=f_.bind(this),this._onContextMenu=M_.bind(this),this._onMouseWheel=g_.bind(this),this._onKeyDown=x_.bind(this),this._onTouchStart=__.bind(this),this._onTouchMove=v_.bind(this),this._onMouseDown=p_.bind(this),this._onMouseMove=m_.bind(this),this._interceptControlDown=y_.bind(this),this._interceptControlUp=S_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vh),this.update(),this.state=_e.NONE}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=ke.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ir.origin.copy(this.object.position),ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ir.direction))<l_?this.object.lookAt(this.target):(Gh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ir.intersectPlane(Gh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ca||this._lastTargetPosition.distanceToSquared(this.target)>Ca?(this.dispatchEvent(Vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fn/60*this.autoRotateSpeed*t:fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ke.copy(s).sub(this.target);let o=ke.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function u_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function d_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function f_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pd),this.state=_e.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function p_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_e.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(pl)}function m_(i){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function g_(i){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(i.preventDefault(),this.dispatchEvent(pl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Pd))}function x_(i){this.enabled!==!1&&this._handleKeyDown(i)}function __(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_e.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_e.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(pl)}function v_(i){switch(this._trackPointer(i),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_e.NONE}}function M_(i){this.enabled!==!1&&i.preventDefault()}function y_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ml={A1:"Space A",A2:"Space B",A3:"Space C",A4:"Space D",A5:"Space E",GAR:"Space F",shared:"Shared access"},zd={title:"Building C"},xi={spring:2.1,crown:2.9},wn={grade:0,spaceF:{ceiling:2.55},a1:{ceiling:3.11},a4:{floor:2.75},a2:{floor:3.36},loggia:{floor:3.36},eastTerrace:{floor:3.36}},ze={ridgeX:8.1,slope:.37,thickness:.2,ridgeTop:8.3,eaveX:[-.55,13.3],rakeZ:{front:-.55,backEast:11.66,backWest:15.38,splitX:3.87}};function Ie(i){return ze.ridgeX-ze.slope*Math.abs(i-ze.ridgeX)}const an=[{id:"g-front-west",floor:"ground",kind:"ext",x0:-.15,z0:-.15,x1:3.64,z1:0,y0:0,y1:2.75},{id:"g-front-main",floor:"ground",kind:"ext",x0:3.64,z0:-.15,x1:12.86,z1:0,y0:0,y1:3.36},{id:"g-west",floor:"ground",kind:"ext",x0:-.15,z0:0,x1:0,z1:14.84,y0:0,y1:2.75},{id:"g-back-west",floor:"ground",kind:"ext",x0:-.15,z0:14.84,x1:3.87,z1:14.98,y0:0,y1:2.75},{id:"g-wing-east",floor:"ground",kind:"ext",x0:3.73,z0:11.26,x1:3.87,z1:14.84,y0:0,y1:2.75},{id:"g-spine",floor:"ground",kind:"ext",x0:3.64,z0:0,x1:3.74,z1:11.26,y0:0,y1:3.36},{id:"g-back-main",floor:"ground",kind:"ext",x0:3.74,z0:11.11,x1:12.86,z1:11.26,y0:0,y1:3.36},{id:"g-east",floor:"ground",kind:"ext",x0:12.71,z0:0,x1:12.86,z1:11.11,y0:0,y1:3.36},{id:"g-spaceF-back",floor:"ground",kind:"int",x0:0,z0:7.29,x1:3.64,z1:7.4,y0:.05,y1:2.55},{id:"g-a5-kitchen",floor:"ground",kind:"int",x0:0,z0:10.68,x1:3.64,z1:10.78,y0:.05,y1:2.55},{id:"g-a5-bath",floor:"ground",kind:"int",x0:0,z0:12.69,x1:3.73,z1:12.78,y0:.05,y1:2.55},{id:"g-terrace-back",floor:"ground",kind:"int",x0:3.74,z0:2.79,x1:12.71,z1:2.89,y0:.56,y1:3.11},{id:"g-kitchen-west",floor:"ground",kind:"int",x0:9.64,z0:0,x1:9.74,z1:2.79,y0:.56,y1:3.11},{id:"g-bath-west",floor:"ground",kind:"int",x0:9.66,z0:2.89,x1:9.76,z1:5.79,y0:.56,y1:3.11},{id:"g-bath-south",floor:"ground",kind:"int",x0:9.66,z0:5.79,x1:12.71,z1:5.89,y0:.56,y1:3.11},{id:"g-beds-north",floor:"ground",kind:"int",x0:3.74,z0:7.58,x1:12.71,z1:7.68,y0:.56,y1:3.11},{id:"g-beds-divide",floor:"ground",kind:"int",x0:8.46,z0:7.68,x1:8.56,z1:11.11,y0:.56,y1:3.11},{id:"g-court-north",floor:"ground",kind:"ext",x0:12.86,z0:2.79,x1:15.12,z1:2.89,y0:0,y1:3.11},{id:"u-front-west",floor:"upper",kind:"ext",x0:-.15,z0:-.15,x1:3.64,z1:0,y0:2.75,y1:"roof"},{id:"u-front-main",floor:"upper",kind:"ext",x0:3.64,z0:-.15,x1:12.86,z1:0,y0:3.36,y1:"roof"},{id:"u-west",floor:"upper",kind:"ext",x0:-.15,z0:0,x1:0,z1:14.84,y0:2.75,y1:"roof"},{id:"u-back-west",floor:"upper",kind:"ext",x0:-.15,z0:14.84,x1:3.87,z1:14.98,y0:2.75,y1:"roof"},{id:"u-wing-east",floor:"upper",kind:"ext",x0:3.73,z0:11.26,x1:3.87,z1:14.84,y0:2.75,y1:"roof"},{id:"u-spine",floor:"upper",kind:"ext",x0:3.64,z0:0,x1:3.74,z1:11.26,y0:3.36,y1:"roof"},{id:"u-back-main",floor:"upper",kind:"ext",x0:3.74,z0:11.11,x1:12.86,z1:11.26,y0:3.36,y1:"roof"},{id:"u-east",floor:"upper",kind:"ext",x0:12.71,z0:0,x1:12.86,z1:11.11,y0:3.36,y1:"roof"},{id:"u-a4-bed-south",floor:"upper",kind:"int",x0:0,z0:3.99,x1:3.64,z1:4.09,y0:2.75,y1:5},{id:"u-a4-stub",floor:"upper",kind:"int",x0:0,z0:10.59,x1:2.11,z1:10.68,y0:2.75,y1:5},{id:"u-a4-bath",floor:"upper",kind:"int",x0:0,z0:12.58,x1:3.73,z1:12.69,y0:2.75,y1:5},{id:"u-shaft-west",floor:"upper",kind:"int",x0:2.46,z0:5.88,x1:2.56,z1:7.49,y0:2.75,y1:"roof"},{id:"u-shaft-north",floor:"upper",kind:"int",x0:2.56,z0:5.88,x1:3.64,z1:5.98,y0:2.75,y1:"roof"},{id:"u-shaft-south",floor:"upper",kind:"int",x0:2.56,z0:7.39,x1:3.64,z1:7.49,y0:2.75,y1:"roof"},{id:"u-loggia-back",floor:"upper",kind:"int",x0:3.74,z0:2.07,x1:12.71,z1:2.18,y0:3.36,y1:5.86},{id:"u-beds-divide",floor:"upper",kind:"int",x0:3.74,z0:5.39,x1:7.05,z1:5.49,y0:3.36,y1:5.86},{id:"u-a2-a3",floor:"upper",kind:"int",x0:3.74,z0:8.23,x1:12.71,z1:8.33,y0:3.36,y1:5.86},{id:"u-beds-east-n",floor:"upper",kind:"int",x0:7.05,z0:2.18,x1:7.16,z1:8.23,y0:3.36,y1:5.86},{id:"u-beds-east-s",floor:"upper",kind:"int",x0:7.05,z0:8.33,x1:7.16,z1:11.11,y0:3.36,y1:5.86},{id:"u-a2-bath-west",floor:"upper",kind:"int",x0:10.55,z0:2.18,x1:10.66,z1:5.03,y0:3.36,y1:5.86},{id:"u-a2-bath-south",floor:"upper",kind:"int",x0:10.55,z0:5.03,x1:12.71,z1:5.13,y0:3.36,y1:5.86},{id:"u-a3-bath-west",floor:"upper",kind:"int",x0:10.42,z0:9.68,x1:10.53,z1:11.11,y0:3.36,y1:5.86},{id:"u-a3-bath-north",floor:"upper",kind:"int",x0:10.53,z0:9.68,x1:12.71,z1:9.79,y0:3.36,y1:5.86}],Zn=[{id:"spaceF-door",wall:"g-front-west",floor:"ground",kind:"spaceF",a:.81,b:2.95,sill:0,head:2.1},{id:"arch-a",wall:"g-front-main",floor:"ground",kind:"arch",a:4.02,b:6.31,sill:.56,head:2.9},{id:"arch-b",wall:"g-front-main",floor:"ground",kind:"arch",a:6.61,b:9.02,sill:.56,head:2.9},{id:"g-kitchen-win",wall:"g-front-main",floor:"ground",kind:"window",a:10.84,b:11.73,sill:1.5,head:2.6},{id:"a5-door",wall:"g-wing-east",floor:"ground",kind:"door",a:11.5,b:12.2,sill:.05,head:2.1},{id:"g-bed1-win",wall:"g-back-main",floor:"ground",kind:"window",a:5.65,b:6.54,sill:1.5,head:2.6},{id:"g-bed2-win",wall:"g-back-main",floor:"ground",kind:"window",a:10.16,b:11.04,sill:1.5,head:2.6},{id:"a1-door",wall:"g-east",floor:"ground",kind:"door",a:6.33,b:7.03,sill:.56,head:2.66},{id:"a5-bed-door",wall:"g-a5-kitchen",floor:"ground",kind:"door",a:.64,b:1.34,sill:.05,head:2.1},{id:"a5-bath-door",wall:"g-a5-bath",floor:"ground",kind:"door",a:2.47,b:3.17,sill:.05,head:2.1},{id:"a1-slider",wall:"g-terrace-back",floor:"ground",kind:"slider",a:4.9,b:6.49,sill:.56,head:2.66},{id:"a1-living-win",wall:"g-terrace-back",floor:"ground",kind:"window",a:7.75,b:8.64,sill:1.4,head:2.6},{id:"a1-kitchen-door",wall:"g-kitchen-west",floor:"ground",kind:"door",a:1.6,b:2.29,sill:.56,head:2.66},{id:"a1-bath-door",wall:"g-bath-south",floor:"ground",kind:"door",a:10.04,b:10.74,sill:.56,head:2.66},{id:"a1-bed1-door",wall:"g-beds-north",floor:"ground",kind:"door",a:7.03,b:7.72,sill:.56,head:2.66},{id:"a1-bed2-door",wall:"g-beds-north",floor:"ground",kind:"door",a:9.13,b:9.82,sill:.56,head:2.66},{id:"court-opening",wall:"g-court-north",floor:"ground",kind:"void",a:12.95,b:13.8,sill:0,head:2.15},{id:"a4-slider",wall:"u-front-west",floor:"upper",kind:"slider",a:1.5,b:2.7,sill:2.75,head:4.86},{id:"loggia-b",wall:"u-front-main",floor:"upper",kind:"void",a:6.89,b:9.78,sill:3.36,head:5.86},{id:"loggia-a",wall:"u-front-main",floor:"upper",kind:"void",a:10.21,b:12.47,sill:3.36,head:5.86},{id:"gable-win",wall:"u-front-main",floor:"upper",kind:"window",a:7.7,b:8.5,sill:6.85,head:7.75},{id:"a4-win1",wall:"u-west",floor:"upper",kind:"window",a:6,b:6.88,sill:3.7,head:4.75},{id:"a4-win2",wall:"u-west",floor:"upper",kind:"window",a:8.52,b:9.41,sill:3.7,head:4.75},{id:"a4-win3",wall:"u-west",floor:"upper",kind:"window",a:10.96,b:11.85,sill:3.7,head:4.75},{id:"a4-bath-win",wall:"u-back-west",floor:"upper",kind:"window",a:1.95,b:2.84,sill:4,head:4.75},{id:"a4-door",wall:"u-wing-east",floor:"upper",kind:"door",a:11.69,b:12.39,sill:2.75,head:4.85},{id:"shaft-win-east",wall:"u-spine",floor:"upper",kind:"window",a:6.19,b:7.08,sill:4.2,head:5.3},{id:"a3-bed-win",wall:"u-back-main",floor:"upper",kind:"window",a:4.97,b:5.86,sill:4.3,head:5.45},{id:"a3-living-win",wall:"u-back-main",floor:"upper",kind:"window",a:8.66,b:9.55,sill:4.3,head:5.45},{id:"a2-door",wall:"u-east",floor:"upper",kind:"door",a:6.66,b:7.36,sill:3.36,head:5.46},{id:"a3-door",wall:"u-east",floor:"upper",kind:"door",a:8.68,b:9.37,sill:3.36,head:5.46},{id:"a3-bath-win",wall:"u-east",floor:"upper",kind:"window",a:9.88,b:10.77,sill:4.5,head:5.45},{id:"a4-bed-door",wall:"u-a4-bed-south",floor:"upper",kind:"door",a:2.25,b:2.95,sill:2.75,head:4.85},{id:"a4-bath-door",wall:"u-a4-bath",floor:"upper",kind:"door",a:2.07,b:2.76,sill:2.75,head:4.85},{id:"shaft-win-west",wall:"u-shaft-west",floor:"upper",kind:"window",a:6.19,b:7.08,sill:3.7,head:4.75},{id:"shaft-win-north",wall:"u-shaft-north",floor:"upper",kind:"window",a:2.67,b:3.55,sill:3.7,head:4.75},{id:"shaft-win-south",wall:"u-shaft-south",floor:"upper",kind:"window",a:2.67,b:3.55,sill:3.7,head:4.75},{id:"a2-bed1-win",wall:"u-loggia-back",floor:"upper",kind:"window",a:4.95,b:5.84,sill:4.3,head:5.45},{id:"a2-slider",wall:"u-loggia-back",floor:"upper",kind:"slider",a:7.8,b:9.4,sill:3.36,head:5.46},{id:"a2-bath-win",wall:"u-loggia-back",floor:"upper",kind:"window",a:11.76,b:12.65,sill:4.5,head:5.45},{id:"a2-bed1-door",wall:"u-beds-east-n",floor:"upper",kind:"door",a:2.98,b:3.68,sill:3.36,head:5.46},{id:"a2-bed2-door",wall:"u-beds-east-n",floor:"upper",kind:"door",a:5.78,b:6.48,sill:3.36,head:5.46},{id:"a3-bed-door",wall:"u-beds-east-s",floor:"upper",kind:"door",a:9.09,b:9.79,sill:3.36,head:5.46},{id:"a2-bath-door",wall:"u-a2-bath-south",floor:"upper",kind:"door",a:11.35,b:12.04,sill:3.36,head:5.46},{id:"a3-bath-door",wall:"u-a3-bath-north",floor:"upper",kind:"door",a:11.9,b:12.6,sill:3.36,head:5.46}],Ne=[{id:"spaceF",unit:"GAR",floor:"ground",name:"Space F",kind:"spaceF",x0:0,z0:0,x1:3.64,z1:7.29,floorY:.05,ceilingY:2.55},{id:"a5-bed",unit:"A5",floor:"ground",name:"Bedroom",kind:"room",x0:0,z0:7.4,x1:3.64,z1:10.68,floorY:.05,ceilingY:2.55},{id:"a5-kitchen",unit:"A5",floor:"ground",name:"Kitchen",kind:"room",x0:0,z0:10.78,x1:3.73,z1:12.69,floorY:.05,ceilingY:2.55},{id:"a5-bath",unit:"A5",floor:"ground",name:"Bathroom",kind:"wet",x0:0,z0:12.78,x1:3.73,z1:14.84,floorY:.05,ceilingY:2.55},{id:"a1-terrace",unit:"A1",floor:"ground",name:"Covered terrace",kind:"terrace",x0:3.74,z0:0,x1:9.64,z1:2.79,floorY:.56,ceilingY:3.11},{id:"a1-kitchen",unit:"A1",floor:"ground",name:"Kitchen",kind:"room",x0:9.74,z0:0,x1:12.71,z1:2.79,floorY:.56,ceilingY:3.11},{id:"a1-living",unit:"A1",floor:"ground",name:"Living room",kind:"room",x0:3.74,z0:2.89,x1:9.66,z1:7.58,floorY:.56,ceilingY:3.11},{id:"a1-hall",unit:"A1",floor:"ground",name:"Hall",kind:"room",x0:9.66,z0:5.89,x1:12.71,z1:7.58,floorY:.56,ceilingY:3.11},{id:"a1-bath",unit:"A1",floor:"ground",name:"Bathroom",kind:"wet",x0:9.76,z0:2.89,x1:12.71,z1:5.79,floorY:.56,ceilingY:3.11},{id:"a1-bed1",unit:"A1",floor:"ground",name:"Bedroom 1",kind:"room",x0:3.74,z0:7.68,x1:8.46,z1:11.11,floorY:.56,ceilingY:3.11},{id:"a1-bed2",unit:"A1",floor:"ground",name:"Bedroom 2",kind:"room",x0:8.56,z0:7.68,x1:12.71,z1:11.11,floorY:.56,ceilingY:3.11},{id:"court",unit:"A1",floor:"ground",name:"Covered court under the terrace",kind:"outdoor",x0:12.86,z0:2.89,x1:15.02,z1:11.11,floorY:.05,ceilingY:3.11},{id:"a4-bed",unit:"A4",floor:"upper",name:"Bedroom",kind:"room",x0:0,z0:0,x1:3.64,z1:3.99,floorY:2.75,ceilingY:5},{id:"a4-living",unit:"A4",floor:"upper",name:"Living room and kitchen",kind:"room",x0:0,z0:4.09,x1:3.64,z1:10.59,floorY:2.75,ceilingY:5},{id:"a4-entry",unit:"A4",floor:"upper",name:"Sitting area",kind:"room",x0:0,z0:10.68,x1:3.73,z1:12.58,floorY:2.75,ceilingY:5},{id:"a4-bath",unit:"A4",floor:"upper",name:"Bathroom",kind:"wet",x0:0,z0:12.69,x1:3.73,z1:14.84,floorY:2.75,ceilingY:5},{id:"a4-balcony",unit:"A4",floor:"upper",name:"Balcony",kind:"outdoor",x0:-.05,z0:-1.08,x1:3.64,z1:-.15,floorY:2.75,ceilingY:null},{id:"shaft",unit:"A4",floor:"upper",name:"Light shaft (use unknown)",kind:"shaft",x0:2.56,z0:5.98,x1:3.64,z1:7.39,floorY:2.75,ceilingY:null},{id:"a2-loggia",unit:"A2",floor:"upper",name:"Loggia",kind:"terrace",x0:3.74,z0:0,x1:12.71,z1:2.07,floorY:3.36,ceilingY:5.86},{id:"a2-bed1",unit:"A2",floor:"upper",name:"Bedroom 1",kind:"room",x0:3.74,z0:2.18,x1:7.05,z1:5.39,floorY:3.36,ceilingY:5.86},{id:"a2-bed2",unit:"A2",floor:"upper",name:"Bedroom 2",kind:"room",x0:3.74,z0:5.49,x1:7.05,z1:8.23,floorY:3.36,ceilingY:5.86},{id:"a2-living",unit:"A2",floor:"upper",name:"Living room and kitchen",kind:"room",x0:7.16,z0:2.18,x1:12.71,z1:8.23,floorY:3.36,ceilingY:5.86},{id:"a2-bath",unit:"A2",floor:"upper",name:"Bathroom",kind:"wet",x0:10.66,z0:2.18,x1:12.71,z1:5.03,floorY:3.36,ceilingY:5.86},{id:"a3-bed",unit:"A3",floor:"upper",name:"Bedroom",kind:"room",x0:3.74,z0:8.33,x1:7.05,z1:11.11,floorY:3.36,ceilingY:5.86},{id:"a3-living",unit:"A3",floor:"upper",name:"Living room",kind:"room",x0:7.16,z0:8.33,x1:12.71,z1:11.11,floorY:3.36,ceilingY:5.86},{id:"a3-bath",unit:"A3",floor:"upper",name:"Bathroom",kind:"wet",x0:10.53,z0:9.79,x1:12.71,z1:11.11,floorY:3.36,ceilingY:5.86},{id:"east-terrace",unit:"shared",floor:"upper",name:"Covered entrance terrace",kind:"outdoor",x0:12.86,z0:2.19,x1:15.02,z1:11.11,floorY:3.36,ceilingY:null}],Hr=[{room:"a1-terrace",type:"diningTable6",x0:4.4,z0:.6,x1:6.1,z1:1.67},{room:"a1-kitchen",type:"counter",x0:9.8,z0:.04,x1:10.4,z1:1.44,face:"+x"},{room:"a1-kitchen",type:"fridge",x0:11.96,z0:.04,x1:12.67,z1:.8,face:"-x"},{room:"a1-kitchen",type:"sink",x0:11.92,z0:.84,x1:12.67,z1:1.43,face:"-x"},{room:"a1-kitchen",type:"stove",x0:11.92,z0:1.44,x1:12.67,z1:2.04,face:"-x"},{room:"a1-kitchen",type:"cabinet",x0:11.92,z0:2.05,x1:12.7,z1:2.73,face:"-x"},{room:"a1-living",type:"sideboard",x0:3.82,z0:2.95,x1:4.83,z1:3.34,face:"+z"},{room:"a1-living",type:"cabinet",x0:3.82,z0:3.41,x1:4.22,z1:4.44,face:"+x"},{room:"a1-living",type:"sofa2",x0:3.82,z0:4.5,x1:4.68,z1:6.14,face:"+x"},{room:"a1-living",type:"coffeeTable",x0:4.94,z0:4.74,x1:5.71,z1:5.94},{room:"a1-living",type:"armchair",x0:6.12,z0:4.94,x1:6.81,z1:5.65,face:"-x"},{room:"a1-living",type:"sofa3",x0:3.87,z0:6.25,x1:6.69,z1:7.24,face:"-z"},{room:"a1-living",type:"diningTable",x0:7.81,z0:3.25,x1:8.71,z1:4.84},{room:"a1-living",type:"wallUnit",x0:9.11,z0:2.93,x1:9.6,z1:5.54,face:"-x"},{room:"a1-bath",type:"cabinet",x0:9.81,z0:2.94,x1:10.24,z1:3.84,face:"+x"},{room:"a1-bath",type:"basin",x0:10.61,z0:2.94,x1:11.21,z1:3.44,face:"+z"},{room:"a1-bath",type:"shower",x0:11.8,z0:2.85,x1:12.7,z1:3.72,face:"-x"},{room:"a1-bath",type:"toilet",x0:12.04,z0:3.96,x1:12.61,z1:4.33,face:"-x"},{room:"a1-bath",type:"bidet",x0:11.96,z0:4.65,x1:12.61,z1:5.03,face:"-x"},{room:"a1-bed1",type:"wardrobe",x0:3.81,z0:8.24,x1:4.28,z1:10.84,face:"+x"},{room:"a1-bed1",type:"bed",x0:5.5,z0:8.81,x1:7.32,z1:10.94,face:"-z"},{room:"a1-bed1",type:"nightstand",x0:4.8,z0:10.48,x1:5.41,z1:10.9,face:"-z"},{room:"a1-bed1",type:"nightstand",x0:7.41,z0:10.52,x1:8.01,z1:10.94,face:"-z"},{room:"a1-bed2",type:"wardrobe",x0:8.62,z0:8.45,x1:9.08,z1:10.84,face:"+x"},{room:"a1-bed2",type:"bed",x0:10.48,z0:8.51,x1:12.61,z1:10.32,face:"-x"},{room:"a1-bed2",type:"nightstand",x0:12.19,z0:7.74,x1:12.61,z1:8.35,face:"-x"},{room:"a1-bed2",type:"nightstand",x0:12.19,z0:10.43,x1:12.61,z1:11.04,face:"-x"},{room:"a5-bed",type:"bed",x0:1.08,z0:7.54,x1:2.89,z1:9.67,face:"+z"},{room:"a5-bed",type:"nightstand",x0:.31,z0:7.54,x1:.92,z1:7.96,face:"+z"},{room:"a5-bed",type:"nightstand",x0:3.01,z0:7.54,x1:3.61,z1:7.96,face:"+z"},{room:"a5-bed",type:"wardrobe",x0:3.11,z0:9.64,x1:3.58,z1:10.64,face:"-x"},{room:"a5-kitchen",type:"cabinet",x0:2.59,z0:10.84,x1:3.61,z1:11.2,face:"+z"},{room:"a5-kitchen",type:"fridge",x0:.02,z0:11.9,x1:.71,z1:12.65,face:"-z"},{room:"a5-kitchen",type:"stove",x0:.72,z0:11.89,x1:1.34,z1:12.65,face:"-z"},{room:"a5-kitchen",type:"sink",x0:1.32,z0:11.89,x1:1.91,z1:12.64,face:"-z"},{room:"a5-bath",type:"toilet",x0:.3,z0:12.81,x1:.68,z1:13.37,face:"+z"},{room:"a5-bath",type:"cabinet",x0:1.13,z0:12.83,x1:2.02,z1:13.26,face:"+z"},{room:"a5-bath",type:"shower",x0:.02,z0:13.97,x1:.92,z1:14.83,face:"+x"},{room:"a5-bath",type:"basin",x0:1.62,z0:14.14,x1:2.22,z1:14.64,face:"-z"},{room:"a5-bath",type:"washer",x0:2.91,z0:14.01,x1:3.67,z1:14.76,face:"-z"},{room:"a4-bed",type:"nightstand",x0:.08,z0:.17,x1:.5,z1:.6,face:"+x"},{room:"a4-bed",type:"bed",x0:.08,z0:.62,x1:2.2,z1:2.43,face:"+x"},{room:"a4-bed",type:"nightstand",x0:.08,z0:2.46,x1:.5,z1:2.9,face:"+x"},{room:"a4-bed",type:"wardrobe",x0:.02,z0:3.38,x1:1.51,z1:3.84,face:"-z"},{room:"a4-living",type:"sofa2",x0:.04,z0:4.29,x1:.9,z1:5.93,face:"+x"},{room:"a4-living",type:"fridge",x0:.02,z0:9.86,x1:.76,z1:10.56,face:"-z"},{room:"a4-living",type:"sink",x0:.79,z0:9.82,x1:1.38,z1:10.56,face:"-z"},{room:"a4-living",type:"cabinet",x0:1.41,z0:9.8,x1:2.1,z1:10.56,face:"-z"},{room:"a4-entry",type:"sofa2",x0:.04,z0:10.72,x1:1.68,z1:11.59,face:"+z"},{room:"a4-bath",type:"shower",x0:0,z0:12.72,x1:.87,z1:13.61,face:"+x"},{room:"a4-bath",type:"basin",x0:.01,z0:14.03,x1:.61,z1:14.64,face:"+x"},{room:"a4-bath",type:"toilet",x0:1.33,z0:14.23,x1:1.7,z1:14.8,face:"-z"},{room:"a4-bath",type:"cabinet",x0:3.25,z0:13.91,x1:3.68,z1:14.8,face:"-x"},{room:"a2-loggia",type:"diningTable6",x0:10.6,z0:.49,x1:12.3,z1:1.57},{room:"a2-bed1",type:"nightstand",x0:3.8,z0:2.44,x1:4.22,z1:2.86,face:"+x"},{room:"a2-bed1",type:"bed",x0:3.78,z0:2.88,x1:5.9,z1:4.69,face:"+x"},{room:"a2-bed1",type:"nightstand",x0:3.78,z0:4.72,x1:4.2,z1:5.15,face:"+x"},{room:"a2-bed1",type:"wardrobe",x0:6.54,z0:3.8,x1:7.01,z1:5.28,face:"-x"},{room:"a2-bed2",type:"nightstand",x0:3.78,z0:5.52,x1:4.2,z1:5.92,face:"+x"},{room:"a2-bed2",type:"bed",x0:3.78,z0:5.93,x1:5.9,z1:7.74,face:"+x"},{room:"a2-bed2",type:"nightstand",x0:3.8,z0:7.76,x1:4.22,z1:8.15,face:"+x"},{room:"a2-bed2",type:"wardrobe",x0:6.54,z0:6.63,x1:7.01,z1:8.13,face:"-x"},{room:"a2-living",type:"fridge",x0:9.84,z0:2.22,x1:10.55,z1:2.98,face:"-x"},{room:"a2-living",type:"sink",x0:9.82,z0:3.02,x1:10.56,z1:3.61,face:"-x"},{room:"a2-living",type:"stove",x0:9.85,z0:3.65,x1:10.56,z1:4.28,face:"-x"},{room:"a2-living",type:"cabinet",x0:9.84,z0:4.33,x1:10.6,z1:5.02,face:"-x"},{room:"a2-living",type:"diningTable6",x0:7.95,z0:4.55,x1:8.85,z1:6.2},{room:"a2-living",type:"shelfUnit",x0:7.18,z0:6.55,x1:7.56,z1:7.95,face:"+x"},{room:"a2-living",type:"sofa3",x0:7.65,z0:7.33,x1:9.75,z1:8.21,face:"-z"},{room:"a2-living",type:"tv",x0:7.19,z0:2.19,x1:7.77,z1:2.27,face:"+z"},{room:"a2-bath",type:"shower",x0:10.7,z0:2.22,x1:11.57,z1:3.12,face:"+x"},{room:"a2-bath",type:"toilet",x0:12.12,z0:2.45,x1:12.7,z1:2.82,face:"-x"},{room:"a2-bath",type:"basin",x0:10.7,z0:3.53,x1:11.3,z1:4.14,face:"+x"},{room:"a2-bath",type:"cabinet",x0:12.24,z0:3.73,x1:12.67,z1:4.62,face:"-x"},{room:"a3-bed",type:"nightstand",x0:3.82,z0:8.39,x1:4.23,z1:8.8,face:"+x"},{room:"a3-bed",type:"bed",x0:3.82,z0:8.81,x1:5.93,z1:10.63,face:"+x"},{room:"a3-bed",type:"nightstand",x0:3.83,z0:10.64,x1:4.25,z1:11.04,face:"+x"},{room:"a3-bed",type:"wardrobe",x0:6.55,z0:9.89,x1:7.03,z1:11.08,face:"-x"},{room:"a3-living",type:"diningTable4",x0:7.71,z0:8.53,x1:8.88,z1:9.28},{room:"a3-living",type:"sofa2",x0:7.47,z0:10.24,x1:8.96,z1:11.04,face:"-z"},{room:"a3-bath",type:"toilet",x0:10.56,z0:9.78,x1:11.13,z1:10.16,face:"+x"},{room:"a3-bath",type:"shower",x0:10.53,z0:10.2,x1:11.39,z1:11.09,face:"+x"},{room:"a3-bath",type:"basin",x0:11.91,z0:10.54,x1:12.51,z1:11.03,face:"-z"}],Eo={ground:[{x0:-.15,z0:-.15,x1:3.87,z1:14.98},{x0:3.64,z0:-.15,x1:12.86,z1:11.26},{x0:12.71,z0:2.79,x1:15.12,z1:11.26}],upper:[{x0:-.15,z0:-.15,x1:3.87,z1:14.98},{x0:3.64,z0:-.15,x1:12.86,z1:11.26},{x0:12.71,z0:2.09,x1:15.12,z1:11.26},{x0:-.15,z0:-1.18,x1:3.74,z1:0}]},sn={straight:{id:"straight",x0:13.92,x1:15.11,z0:-1.94,z1:2.09,y0:0,y1:3.36,treads:19,risers:20,direction:"+z",arrives:"east-terrace"},paired:{right:{id:"paired-right",x0:4.99,x1:5.9,z0:11.66,z1:13.91,y0:0,y1:1.65,treads:11,risers:12,direction:"+z"},landing:{x0:3.92,x1:5.9,z0:13.91,z1:14.92,y:1.65},left:{id:"paired-left",x0:3.92,x1:4.84,z0:13.91,z1:12.42,y0:1.65,y1:2.75,treads:7,risers:8,direction:"-z"},platform:{x0:3.92,x1:4.84,z0:11.66,z1:12.42,y:2.75,door:"a4-door"}},entrance:{id:"entrance",x0:6.58,x1:9.11,z0:-.76,z1:-.15,y0:0,y1:.56,treads:3,risers:4,direction:"+z"}};function Ld(i){let t;if(i==="straight")t=[sn.straight];else if(i==="entrance")t=[sn.entrance];else if(i==="paired")t=[sn.paired.right,sn.paired.left];else if(i==="paired-right")t=[sn.paired.right];else if(i==="paired-left")t=[sn.paired.left];else throw new Error("stairSteps: unknown id "+i);const e=[];for(const n of t){const s=(n.y1-n.y0)/n.risers,o=n.z1-n.z0;for(let r=0;r<n.treads;r++){const a=n.z0+o*r/n.treads,c=n.z0+o*(r+1)/n.treads;e.push({x0:n.x0,x1:n.x1,z0:Math.min(a,c),z1:Math.max(a,c),y:n.y0+(r+1)*s})}}return e}const Ws={a4:{x0:-.15,x1:3.74,z0:-1.18,z1:-.15,y:2.75,rail:{height:1.05,key:"darkMetal"}},eastTerrace:{x0:12.86,x1:15.12,z0:2.09,z1:11.21,y:3.36,parapet:{height:1,key:"whiteStone",copingKey:"blueTrim"},columns:{size:.25,x:15,z:[2.2,5.2,8.2,11.1]},timberRoof:{x0:12.86,y0:5.95,x1:15.5,y1:5.25,z0:1.6,z1:11.5}},loggia:{rail:{height:.95,key:"whiteStone"}}},hi={drive:{x0:.2,x1:3.2,z0:-17,z1:-.15},pergolaPostsX:[.05,3.3],frontFenceZ:-17,lot:{x0:-1.5,x1:22,z0:-17,z1:24},trees:[{x:5.3,z:-8.3,h:3.6},{x:3.6,z:-6.9,h:3.4,vine:!0},{x:11.2,z:-8.6,h:3.2}],hedgeBush:{x:10.2,z:-4.6}},gl={driveway:{pos:[.91,1.6,-16.34],yaw:22.5,pitch:-.8,vfov:65.9,aspect:1.5},terrace:{pos:[4.45,1.85,1.75],yaw:148.7,pitch:-7.7,vfov:78},living:{pos:[10.4,4.75,7.9],yaw:-125,pitch:-8.5,vfov:70},front:{pos:[6.4,2.2,-19],yaw:0,pitch:6,vfov:45}};function E_(i){const t=i.yaw*Math.PI/180,e=(i.pitch||0)*Math.PI/180;return[Math.sin(t)*Math.cos(e),Math.sin(e),Math.cos(t)*Math.cos(e)]}const Dd={toward:[-.42,.8,-.43]},w_=["stucco","plaster","ceiling","stoneBase","flagstone","concrete","driveway","terraceTile","roomTile","stairTile","bathTile","wood","darkWood","woodFloor","whitePaint","whiteStone","spaceFDoor","greyMetal","darkMetal","chrome","roofMetal","glass","darkGlass","tableGlass","curtain","curtainPeach","awningTeal","awningGreen","sofaFabric","yellowFabric","whiteLeather","greyFabric","bedLinen","screen","painting","grass","hedge","leaf","bark","vine","redTile","brick","blueTrim","water","lamp"],Id=i=>i<0?0:i>1?1:i,xt=(i,t,e)=>i+(t-i)*e,St=i=>Math.round(i<0?0:i>255?255:i);function de(i,t,e){const n=Id((e-i)/(t-i));return n*n*(3-2*n)}function we(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fi(i,t,e=0){let n=Math.imul(i|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296}function b_(i,t,e,n){const s=new Float32Array(t*e);for(let c=0;c<s.length;c++)s[c]=n();const o=new Float32Array(i*i),r=t/i,a=e/i;for(let c=0;c<i;c++){const l=c*a,h=Math.floor(l),u=l-h,d=(h%e+e)%e,f=(d+1)%e,g=u*u*(3-2*u);for(let x=0;x<i;x++){const m=x*r,p=Math.floor(m),M=m-p,v=(p%t+t)%t,_=(v+1)%t,T=M*M*(3-2*M),b=s[d*t+v],E=s[d*t+_],C=s[f*t+v],y=s[f*t+_],S=b+(E-b)*T,z=C+(y-C)*T;o[c*i+x]=S+(z-S)*g}}return o}function Ht(i,t,e,n,s,o=.5){const r=new Float32Array(i*i);let a=1,c=0,l=t,h=e;for(let u=0;u<n;u++){const d=b_(i,l,h,s);for(let f=0;f<r.length;f++)r[f]+=d[f]*a;c+=a,a*=o,l*=2,h*=2}for(let u=0;u<r.length;u++)r[u]/=c;return r}function T_(i,t){const e=t/2,n=new Float32Array(e*e);for(let s=0;s<e;s++)for(let o=0;o<e;o++){const r=2*s*t+2*o;n[s*e+o]=(i[r]+i[r+1]+i[r+t]+i[r+t+1])*.25}return n}function Ud(i,t,e,n){const s=t*t,o=new Float32Array(s),r=new Float32Array(s);for(let u=0;u<t;u++)for(let d=0;d<t;d++){const f=u*t+d;o[f]=(d+.1+.8*n())*(e/t),r[f]=(u+.1+.8*n())*(e/t)}const a=new Float32Array(i*i),c=new Float32Array(i*i),l=new Int32Array(i*i),h=e/i;for(let u=0;u<i;u++){const d=(u+.5)*h,f=Math.floor(d/e*t);for(let g=0;g<i;g++){const x=(g+.5)*h,m=Math.floor(x/e*t);let p=1/0,M=1/0,v=0;for(let T=-1;T<=1;T++)for(let b=-1;b<=1;b++){const E=((m+b)%t+t)%t,y=((f+T)%t+t)%t*t+E,S=o[y]+Math.round((x-o[y])/e)*e,z=r[y]+Math.round((d-r[y])/e)*e,F=x-S,N=d-z,G=Math.sqrt(F*F+N*N);G<p?(M=p,p=G,v=y):G<M&&(M=G)}const _=u*i+g;a[_]=p,c[_]=M,l[_]=v}}return{f1:a,f2:c,id:l}}const Wt=(i,t)=>({data:i,size:t});function br(i,t,e){const n=new Uint8Array(t*t*4);for(let s=0;s<t;s++){const o=(s-1+t)%t*t,r=(s+1)%t*t,a=s*t;for(let c=0;c<t;c++){const l=(c-1+t)%t,h=(c+1)%t,u=(i[a+h]-i[a+l])*e,d=(i[r+c]-i[o+c])*e,f=1/Math.sqrt(u*u+d*d+1),g=(a+c)*4;n[g]=Math.round((-u*f*.5+.5)*255),n[g+1]=Math.round((-d*f*.5+.5)*255),n[g+2]=Math.round((f*.5+.5)*255),n[g+3]=255}}return n}function Nd(i,t){const e=new Uint8Array(t*t*4);for(let n=0;n<t*t;n++){const s=Math.round(Id(i[n])*255),o=n*4;e[o]=s,e[o+1]=s,e[o+2]=s,e[o+3]=255}return e}function gi(i,t,e={}){const n=new cd(i,t,t,Nn);n.wrapS=e.clamp?Li:Rr,n.wrapT=n.wrapS,n.magFilter=qn,n.minFilter=Di,n.generateMipmaps=!0,n.anisotropy=8,e.srgb&&(n.colorSpace=gn);const s=e.repeat??1;return n.repeat.set(s,s),e.rotation&&(n.center.set(.5,.5),n.rotation=e.rotation),n.needsUpdate=!0,n}function Xs(i,t){return t>=512?Wt(T_(i,t),t/2):Wt(i,t)}function ye(i){const t=i.clamp?1:1/i.tile,e=i.rotation||0,n={map:gi(i.color.data,i.color.size,{srgb:!0,repeat:t,rotation:e,clamp:!!i.clamp})};return i.height&&(n.normalMap=gi(br(i.height.data,i.height.size,i.normalStrength??3),i.height.size,{repeat:t,rotation:e})),i.rough&&(n.roughnessMap=gi(Nd(i.rough.data,i.rough.size),i.rough.size,{repeat:t,rotation:e})),n}function re(i,t,e={}){const n=new Sd(e);return Object.assign(n,t),n.name=i,n}function Ms(i,t,e={}){const n=new m0(e);return Object.assign(n,t),n.name=i,n}function A_(){const e=we(451),n=Ht(512,128,8,2,e),s=Ht(512,256,256,1,e),o=Ht(512,4,4,3,e),r=512*512,a=new Uint8Array(r*4),c=new Float32Array(r),l=new Float32Array(r),h=[241,238,230];for(let u=0;u<r;u++){c[u]=.5+.34*(n[u]-.5)+.12*(s[u]-.5);const d=.97+.06*(o[u]-.5)+.05*(n[u]-.5)+.03*(s[u]-.5),f=u*4;a[f]=St(h[0]*d),a[f+1]=St(h[1]*d),a[f+2]=St(h[2]*d),a[f+3]=255,l[u]=.82+.16*c[u]}return{tile:.5,normalStrength:4,color:Wt(a,512),height:Wt(c,512),rough:Xs(l,512)}}function R_(){const e=we(441),n=Ht(256,8,8,3,e),s=Ht(256,64,64,2,e),o=256*256,r=new Uint8Array(o*4),a=[246,243,234];for(let c=0;c<o;c++){const l=.985+.03*(n[c]-.5)+.015*(s[c]-.5),h=c*4;r[h]=St(a[0]*l),r[h+1]=St(a[1]*l),r[h+2]=St(a[2]*l),r[h+3]=255}return{tile:1,color:Wt(r,256)}}function C_(){const n=we(101),{f1:s,f2:o,id:r}=Ud(512,5,1.2,n),a=Ht(512,8,8,4,n),c=Ht(512,32,32,2,n),l=512*512,h=new Uint8Array(l*4),u=new Float32Array(l),d=new Float32Array(l),f=[[194,162,101],[216,192,138],[176,164,140],[224,210,168],[200,176,120],[202,168,112]],g=[143,136,120],x=1.2/5;for(let m=0;m<l;m++){const p=o[m]-s[m],M=de(.008,.028,p),_=.42+.3*Math.max(0,1-s[m]/(x*.75))+.12*(a[m]-.5)+.06*(c[m]-.5),T=.66+.1*(c[m]-.5);u[m]=_*M+T*(1-M);const b=f[r[m]%f.length],E=1+.14*(a[m]-.5)+.1*(c[m]-.5),C=.9+.2*c[m],y=m*4;h[y]=St(b[0]*E*M+g[0]*C*(1-M)),h[y+1]=St(b[1]*E*M+g[1]*C*(1-M)),h[y+2]=St(b[2]*E*M+g[2]*C*(1-M)),h[y+3]=255,d[m]=(.76+.14*(a[m]-.5))*M+.95*(1-M)}return{tile:1.2,normalStrength:6,color:Wt(h,512),height:Wt(u,512),rough:Xs(d,512)}}function P_(){const n=we(111),{f1:s,f2:o,id:r}=Ud(512,4,2.4,n),a=Ht(512,8,8,4,n),c=Ht(512,32,32,2,n),l=512*512,h=new Uint8Array(l*4),u=new Float32Array(l),d=new Float32Array(l),f=[[168,162,148],[181,178,170],[154,148,132],[194,188,172],[143,138,124]],g=[143,136,120],x=[110,122,74],m=2.4/4;for(let p=0;p<l;p++){const M=o[p]-s[p],v=de(.015,.045,M),T=.48+.12*Math.max(0,1-s[p]/(m*.8))+.1*(a[p]-.5)+.05*(c[p]-.5),b=.26+.08*(c[p]-.5);u[p]=T*v+b*(1-v);const E=f[r[p]%f.length],C=1+.12*(a[p]-.5)+.08*(c[p]-.5),y=(.25+.45*a[p])*(1-v),S=xt(g[0],x[0],y),z=xt(g[1],x[1],y),F=xt(g[2],x[2],y),N=.9+.2*c[p],G=p*4;h[G]=St(E[0]*C*v+S*N*(1-v)),h[G+1]=St(E[1]*C*v+z*N*(1-v)),h[G+2]=St(E[2]*C*v+F*N*(1-v)),h[G+3]=255,d[p]=(.84+.1*(a[p]-.5))*v+.95*(1-v)}return{tile:2.4,normalStrength:5,color:Wt(h,512),height:Wt(u,512),rough:Xs(d,512)}}function z_(){const e=we(301),n=Ht(256,4,4,3,e),s=Ht(256,128,128,2,e),o=256*256,r=new Uint8Array(o*4),a=new Float32Array(o),c=new Float32Array(o),l=[184,181,174];for(let h=0;h<256;h++)for(let u=0;u<256;u++){const d=h*256+u,f=Fi(u,h,77),g=1+.1*(n[d]-.5)+.09*(s[d]-.5);let x=l[0]*g,m=l[1]*g,p=l[2]*g,M=0;f>.982?(x=xt(x,90,.55),m=xt(m,88,.55),p=xt(p,84,.55),M=-.15):f<.014&&(x=xt(x,232,.5),m=xt(m,230,.5),p=xt(p,222,.5),M=.12);const v=d*4;r[v]=St(x),r[v+1]=St(m),r[v+2]=St(p),r[v+3]=255,a[d]=.5+.18*(s[d]-.5)+M,c[d]=.8+.1*(n[d]-.5)+.06*(s[d]-.5)}return{tile:1,normalStrength:2.5,color:Wt(r,256),height:Wt(a,256),rough:Wt(c,256)}}function L_(){const e=we(311),n=Ht(512,4,4,4,e),s=Ht(512,256,256,1,e),o=Ht(512,4,64,2,e),r=512*512,a=new Uint8Array(r*4),c=new Float32Array(r),l=[189,186,178];for(let h=0;h<512;h++)for(let u=0;u<512;u++){const d=h*512+u,f=Fi(u,h,78);let g=1+.12*(n[d]-.5)+.08*(s[d]-.5)+.05*(o[d]-.5);g*=1-.1*de(.62,.8,n[d]);let x=l[0]*g,m=l[1]*g,p=l[2]*g;f>.985?(x=xt(x,106,.5),m=xt(m,104,.5),p=xt(p,98,.5)):f<.012&&(x=xt(x,228,.45),m=xt(m,226,.45),p=xt(p,218,.45));const M=d*4;a[M]=St(x),a[M+1]=St(m),a[M+2]=St(p),a[M+3]=255,c[d]=.82+.1*(n[d]-.5)+.05*(s[d]-.5)}return{tile:1.5,color:Wt(a,512),rough:Xs(c,512)}}function sr(i){const{size:t,tile:e,cols:n,rows:s}=i,o=we(i.seed),r=Ht(t,16,16,3,o),a=Ht(t,64,64,2,o),c=i.veins?Ht(t,4,32,3,o):null,l=t*t,h=new Uint8Array(l*4),u=new Float32Array(l),d=new Float32Array(l),f=t/n,g=t/s,x=e/t,m=Math.max(1,i.groutWidth/x*.5);for(let p=0;p<t;p++){const M=Math.floor(p/g),v=p-M*g;for(let _=0;_<t;_++){const T=Math.floor(_/f),b=_-T*f,E=p*t+_,C=Math.min(Math.min(b,f-b),Math.min(v,g-v)),y=1-de(m*.6,m*1.4,C),S=1-y,z=i.palette[Math.floor(Fi(T,M,i.seed)*i.palette.length)%i.palette.length],F=1+(Fi(T,M,i.seed+7)-.5)*.1,N=1+(r[E]-.5)*i.mottle+(a[E]-.5)*i.mottle*.5;let G=z[0]*F*N,U=z[1]*F*N,O=z[2]*F*N;if(c){const at=1-.12*de(.55,.75,c[E]);G*=at,U*=at,O*=at}const Y=.92+.16*a[E],Z=E*4;h[Z]=St(G*S+i.grout[0]*Y*y),h[Z+1]=St(U*S+i.grout[1]*Y*y),h[Z+2]=St(O*S+i.grout[2]*Y*y),h[Z+3]=255,u[E]=(i.heightTile+(a[E]-.5)*.08)*S+i.heightGrout*y,d[E]=(i.roughTile+(r[E]-.5)*.1)*S+i.roughGrout*y}}return{tile:i.tile,rotation:i.rotation||0,normalStrength:i.normalStrength??2.5,color:Wt(h,t),height:Wt(u,t),rough:Xs(d,t)}}function D_(){const e=we(471),n=Ht(256,4,16,3,e),s=Ht(256,8,64,3,e),o=Ht(256,32,128,2,e),r=256*256,a=new Float32Array(r),c=new Float32Array(r);for(let u=0;u<256;u++)for(let d=0;d<256;d++){const f=u*256+d,x=.5+.5*Math.sin(u/256*Math.PI*2*14+n[f]*9+s[f]*3);c[f]=x*.7+s[f]*.3,a[f]=.5+.25*(x-.5)+.1*(o[f]-.5)}const l=new Float32Array(r);for(let u=0;u<r;u++)l[u]=.5+.18*(1-c[u]);const h=(u,d)=>{const f=new Uint8Array(r*4);for(let g=0;g<r;g++){const x=1-d*.5+d*c[g]+(o[g]-.5)*.06,m=g*4;f[m]=St(u[0]*x),f[m+1]=St(u[1]*x),f[m+2]=St(u[2]*x),f[m+3]=255}return Wt(f,256)};return{tile:1,normalStrength:2.5,height:Wt(a,256),rough:Wt(l,256),oak:h([200,168,120],.35),walnut:h([74,53,40],.55)}}function I_(){const e=we(461),n=Ht(256,32,128,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=new Float32Array(s),c=[194,168,126],l=4,h=256/l,u=[];for(let d=0;d<l;d++)u.push(32+Math.floor(Fi(d,3,91)*3)*64);for(let d=0;d<256;d++){const f=Math.floor(d/h),g=d-f*h,x=1-de(.8,2.2,Math.min(g,h-g)),m=u[f],p=1+(Fi(f,0,5)-.5)*.14;for(let M=0;M<256;M++){const v=d*256+M,_=Math.min(Math.abs(M-m),256-Math.abs(M-m)),T=Math.max(1-de(.6,2,_),x),b=p*(.9+.2*(n[v]-.5))*(1-.4*T),E=v*4;o[E]=St(c[0]*b),o[E+1]=St(c[1]*b),o[E+2]=St(c[2]*b),o[E+3]=255,r[v]=.55+.1*(n[v]-.5)-.35*T,a[v]=.42+.12*T+.05*(n[v]-.5)}}return{tile:1,normalStrength:2.5,color:Wt(o,256),height:Wt(r,256),rough:Wt(a,256)}}function U_(){const e=we(321),n=Ht(256,32,32,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=new Float32Array(s);for(let c=0;c<256;c++)for(let l=0;l<256;l++){const h=c*256+l,u=Math.sin(l*Math.PI/2)*Math.sin(c*Math.PI/2),d=.93+.05*u+.05*(n[h]-.5),f=h*4;o[f]=St(255*d),o[f+1]=St(252*d),o[f+2]=St(246*d),o[f+3]=255,r[h]=.5+.16*u+.1*(n[h]-.5),a[h]=.88+.06*(n[h]-.5)}return{tile:.3,normalStrength:1.5,color:Wt(o,256),height:Wt(r,256),rough:Wt(a,256)}}function N_(){const e=we(331),n=Ht(256,64,64,2,e),s=Ht(256,8,8,3,e),o=Ht(256,8,8,3,e),r=256*256,a=new Uint8Array(r*4),c=[122,90,72],l=[166,80,60],h=[138,106,122],u=[200,184,160],d=64,f=12;for(let g=0;g<256;g++)for(let x=0;x<256;x++){const m=g*256+x,p=((x+(s[m]-.5)*f)%d+d)%d,M=((g+(o[m]-.5)*f)%d+d)%d,v=Math.abs(p-d/2),_=Math.abs(M-d/2),T=Math.min(p,d-p),b=Math.min(M,d-M),E=v+_,C=T+b,y=de(20,25,E)*(1-de(29,34,E)),S=1-de(5,9,E),z=1-de(4,8,C),F=1+.1*(n[m]-.5);let N=c[0]*F,G=c[1]*F,U=c[2]*F;N=xt(N,l[0]*F,y*.5),G=xt(G,l[1]*F,y*.5),U=xt(U,l[2]*F,y*.5),N=xt(N,h[0]*F,S*.5),G=xt(G,h[1]*F,S*.5),U=xt(U,h[2]*F,S*.5),N=xt(N,u[0]*F,z*.5),G=xt(G,u[1]*F,z*.5),U=xt(U,u[2]*F,z*.5);const O=m*4;a[O]=St(N),a[O+1]=St(G),a[O+2]=St(U),a[O+3]=255}return{tile:.4,color:Wt(a,256)}}function F_(){const e=we(341),n=Ht(256,64,64,2,e),s=256*256,o=new Uint8Array(s*4),r=[232,196,176],a=[216,168,144],c=[244,232,220],l=32;for(let h=0;h<256;h++){const u=(h%l+l)%l,d=Math.abs(u-l/2);for(let f=0;f<256;f++){const g=h*256+f,x=(f%l+l)%l,m=Math.abs(x-l/2),p=Math.sqrt(m*m+d*d),M=1-de(2.5,4.5,p),v=1-de(.8,1.8,p),_=1+.06*(n[g]-.5);let T=r[0]*_,b=r[1]*_,E=r[2]*_;T=xt(T,a[0],M*.8),b=xt(b,a[1],M*.8),E=xt(E,a[2],M*.8),T=xt(T,c[0],v*.9),b=xt(b,c[1],v*.9),E=xt(E,c[2],v*.9);const C=g*4;o[C]=St(T),o[C+1]=St(b),o[C+2]=St(E),o[C+3]=255}}return{tile:.3,color:Wt(o,256)}}function Fd(i){const{size:t,tile:e,base:n,bands:s}=i,o=we(i.seed),r=Ht(t,32,8,2,o),a=t*t,c=new Uint8Array(a*4);for(let l=0;l<t;l++)for(let h=0;h<t;h++){const u=l*t+h;let d=n;for(let x=0;x<s.length;x++)if(h>=s[x].from&&h<s[x].to){d=s[x].color;break}const f=1+(r[u]-.5)*.08,g=u*4;c[g]=St(d[0]*f),c[g+1]=St(d[1]*f),c[g+2]=St(d[2]*f),c[g+3]=255}return{tile:e,color:Wt(c,t)}}function O_(){return Fd({size:256,tile:.6,seed:151,base:[237,243,238],bands:[{from:16,to:48,color:[46,125,107]},{from:80,to:112,color:[62,142,126]},{from:144,to:176,color:[47,111,143]},{from:208,to:240,color:[46,125,107]}]})}function k_(){return Fd({size:256,tile:.6,seed:161,base:[237,243,238],bands:[{from:20,to:44,color:[78,122,58]},{from:84,to:108,color:[78,122,58]},{from:148,to:172,color:[78,122,58]},{from:212,to:236,color:[78,122,58]}]})}function B_(){const e=we(61),n=Ht(512,8,8,4,e),s=Ht(512,4,4,3,e),o=Ht(512,128,128,2,e),r=Ht(512,256,64,1,e),a=512*512,c=new Uint8Array(a*4),l=new Float32Array(a),h=new Float32Array(a),u=[134,163,69],d=[168,154,90];for(let f=0;f<a;f++){const g=.8+.4*(n[f]-.5),x=de(.5,.95,s[f])*.4,m=(o[f]-.5)*.2+(r[f]-.5)*.14;let p=u[0]*g,M=u[1]*g,v=u[2]*g;const _=.85+.3*o[f];p=xt(p,d[0]*_,x),M=xt(M,d[1]*_,x),v=xt(v,d[2]*_,x);const T=1+m,b=f*4;c[b]=St(p*T),c[b+1]=St(M*T),c[b+2]=St(v*T),c[b+3]=255,l[f]=.5+.3*(o[f]-.5)+.22*(r[f]-.5),h[f]=.92+.06*(n[f]-.5)}for(let f=0;f<35;f++){const g=Math.floor(e()*512),x=Math.floor(e()*512),m=1.5+e()*1.5;for(let p=-3;p<=3;p++)for(let M=-3;M<=3;M++){const v=Math.sqrt(M*M+p*p);if(v>m+.8)continue;const _=((g+M)%512+512)%512,b=(((x+p)%512+512)%512*512+_)*4,E=1-de(m-.8,m+.8,v),C=v>m*.4;c[b]=St(xt(c[b],C?244:232,E)),c[b+1]=St(xt(c[b+1],C?244:210,E)),c[b+2]=St(xt(c[b+2],C?236:74,E))}}return{tile:4,normalStrength:3,color:Wt(c,512),height:Wt(l,512),rough:Xs(h,512)}}function H_(){const e=we(351),n=Ht(256,16,16,3,e),s=Ht(256,64,64,2,e),o=256*256,r=new Uint8Array(o*4),a=new Float32Array(o),c=new Float32Array(o),l=[46,74,42],h=[78,122,58],u=[110,154,74];for(let d=0;d<o;d++){const f=n[d],g=de(.2,.55,f),x=de(.6,.85,f)*.8;let m=xt(xt(l[0],h[0],g),u[0],x),p=xt(xt(l[1],h[1],g),u[1],x),M=xt(xt(l[2],h[2],g),u[2],x);const v=1+.16*(s[d]-.5);m*=v,p*=v,M*=v;const _=d*4;r[_]=St(m),r[_+1]=St(p),r[_+2]=St(M),r[_+3]=255,a[d]=.25+.55*f+.2*s[d],c[d]=.85+.1*(s[d]-.5)}return{tile:.5,normalStrength:4,color:Wt(r,256),height:Wt(a,256),rough:Wt(c,256)}}function V_(){const e=we(361),n=Ht(256,8,8,3,e),s=Ht(256,4,32,2,e),o=Ht(256,64,64,2,e),r=256*256,a=new Uint8Array(r*4),c=[134,168,60],l=[182,198,88],h=[90,128,44];for(let u=0;u<r;u++){const d=de(.55,.8,n[u])*.7;let f=xt(c[0],l[0],d),g=xt(c[1],l[1],d),x=xt(c[2],l[2],d);const m=de(.6,.85,s[u])*.5+(1-de(.15,.3,n[u]))*.4;f=xt(f,h[0],m),g=xt(g,h[1],m),x=xt(x,h[2],m);const p=1+.1*(o[u]-.5),M=u*4;a[M]=St(f*p),a[M+1]=St(g*p),a[M+2]=St(x*p),a[M+3]=255}return{tile:.3,color:Wt(a,256)}}function G_(){const e=we(371),n=Ht(256,8,8,3,e),s=Ht(256,16,4,2,e),o=Ht(256,64,64,2,e),r=256*256,a=new Uint8Array(r*4),c=[78,122,58],l=[110,138,58],h=[62,90,42];for(let u=0;u<r;u++){const d=de(.5,.75,n[u])*.6;let f=xt(c[0],l[0],d),g=xt(c[1],l[1],d),x=xt(c[2],l[2],d);const m=de(.72,.88,s[u])*.7;f=xt(f,h[0],m),g=xt(g,h[1],m),x=xt(x,h[2],m);const p=1+.1*(o[u]-.5),M=u*4;a[M]=St(f*p),a[M+1]=St(g*p),a[M+2]=St(x*p),a[M+3]=255}return{tile:.3,color:Wt(a,256)}}function W_(){const e=we(381),n=Ht(256,32,4,3,e),s=Ht(256,64,16,2,e),o=256*256,r=new Uint8Array(o*4),a=new Float32Array(o),c=new Float32Array(o),l=[74,63,56],h=[167,151,133];for(let u=0;u<o;u++){const d=n[u]*.7+s[u]*.3,f=de(.25,.75,d),g=1+.1*(s[u]-.5),x=u*4;r[x]=St(xt(l[0],h[0],f)*g),r[x+1]=St(xt(l[1],h[1],f)*g),r[x+2]=St(xt(l[2],h[2],f)*g),r[x+3]=255,a[u]=d,c[u]=.9+.08*(s[u]-.5)}return{tile:.4,normalStrength:6,color:Wt(r,256),height:Wt(a,256),rough:Wt(c,256)}}function X_(){const e=we(391),n=Ht(256,32,32,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=new Float32Array(s),c=[166,80,60],l=[122,58,46],h=64,u=64;for(let d=0;d<256;d++){const f=Math.floor(d/h),g=f%2*(u/2);for(let x=0;x<256;x++){const m=d*256+x,p=((x+g)%u+u)%u,M=Math.sin(p/u*Math.PI),v=Math.floor((x+g)%256/u)%(256/u),_=1+(Fi(v,f,9)-.5)*.16,T=1+.1*(n[m]-.5),b=(.72+.38*M)*_*T,E=(1-M)*.45,C=m*4;o[C]=St(xt(c[0]*b,l[0]*_*T,E)),o[C+1]=St(xt(c[1]*b,l[1]*_*T,E)),o[C+2]=St(xt(c[2]*b,l[2]*_*T,E)),o[C+3]=255,r[m]=.25+.55*M+.1*(n[m]-.5),a[m]=.78+.1*(n[m]-.5)+.08*(1-M)}}return{tile:.6,normalStrength:5,color:Wt(o,256),height:Wt(r,256),rough:Wt(a,256)}}function Y_(){const e=we(401),n=Ht(256,32,32,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=new Float32Array(s),c=[156,90,60],l=[176,168,154],h=32,u=128;for(let d=0;d<256;d++){const f=Math.floor(d/h),g=d-f*h,x=f%2*(u/2),m=Math.min(g,h-g);for(let p=0;p<256;p++){const M=d*256+p,v=((p+x)%u+u)%u,_=Math.min(v,u-v),T=1-de(2,4,Math.min(_,m)),b=Math.floor((p+x)%256/u)%(256/u),E=1+(Fi(b,f,13)-.5)*.2,C=1+.12*(n[M]-.5),y=.92+.16*n[M],S=M*4;o[S]=St(xt(c[0]*E*C,l[0]*y,T)),o[S+1]=St(xt(c[1]*E*C,l[1]*y,T)),o[S+2]=St(xt(c[2]*E*C,l[2]*y,T)),o[S+3]=255,r[M]=xt(.62+.08*(n[M]-.5),.25,T),a[M]=xt(.88,.95,T)}}return{tile:.6,normalStrength:4,color:Wt(o,256),height:Wt(r,256),rough:Wt(a,256)}}function q_(){const e=we(411),n=Ht(256,4,64,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=[201,207,210],c=128;for(let l=0;l<256;l++)for(let h=0;h<256;h++){const u=l*256+h,d=h%c,f=Math.min(d,c-d),g=1-de(1,3,f),x=1-.14*g+.05*(n[u]-.5),m=u*4;o[m]=St(a[0]*x),o[m+1]=St(a[1]*x),o[m+2]=St(a[2]*x),o[m+3]=255,r[u]=.5+.3*g+.06*(n[u]-.5)}return{tile:1,normalStrength:3,color:Wt(o,256),height:Wt(r,256)}}function Z_(){const e=we(421),n=Ht(256,4,64,2,e),s=256*256,o=new Uint8Array(s*4),r=new Float32Array(s),a=[240,240,236],c=128;for(let l=0;l<256;l++){const h=l%c,u=1-de(1,3,Math.min(h,c-h));for(let d=0;d<256;d++){const f=l*256+d,g=1-.2*u+.03*(n[f]-.5),x=f*4;o[x]=St(a[0]*g),o[x+1]=St(a[1]*g),o[x+2]=St(a[2]*g),o[x+3]=255,r[f]=.5-.3*u+.05*(n[f]-.5)}}return{tile:1,normalStrength:3,color:Wt(o,256),height:Wt(r,256)}}function K_(){const e=we(431),n=Ht(256,4,32,3,e),s=Ht(256,64,64,2,e),o=256*256,r=new Uint8Array(o*4),a=[242,242,238],c=[216,216,210];for(let l=0;l<o;l++){const h=de(.55,.75,n[l])*.5,u=1+.03*(s[l]-.5),d=l*4;r[d]=St(xt(a[0],c[0],h)*u),r[d+1]=St(xt(a[1],c[1],h)*u),r[d+2]=St(xt(a[2],c[2],h)*u),r[d+3]=255}return{tile:.5,color:Wt(r,256)}}function j_(){const t=we(131),e=Ht(256,64,64,2,t),n=Ht(256,128,128,1,t),s=new Float32Array(256*256);for(let o=0;o<s.length;o++)s[o]=.5+.3*(e[o]-.5)+.15*(n[o]-.5);return Wt(s,256)}function J_(){const t=we(141),e=Ht(256,8,8,4,t),n=Ht(256,32,32,2,t),s=new Float32Array(256*256);for(let o=0;o<s.length;o++)s[o]=.6*e[o]+.4*n[o];return Wt(s,256)}function $_(){const t=we(123),e=Ht(512,8,8,4,t),n=Ht(512,16,64,3,t),s=512*512,o=new Uint8Array(s*4),r=.46;for(let a=0;a<512;a++){const c=a/511;for(let l=0;l<512;l++){const h=l/511,u=a*512+l;let d,f,g;if(c>r){const C=(c-r)/(1-r);d=xt(220,111,C),f=xt(234,168,C),g=xt(240,216,C);const y=de(.55,.75,e[u])*(1-C*.5)*.5;d=xt(d,244,y),f=xt(f,246,y),g=xt(g,248,y)}else{const C=c/r;d=xt(46,78,C),f=xt(90,122,C),g=xt(120,150,C);const y=.5+.5*Math.sin(c*90+n[u]*8),S=de(.75,.95,y*(.6+.4*n[u]))*.5;d=xt(d,232,S),f=xt(f,240,S),g=xt(g,242,S);const z=de(.16,.05,c)*de(.4,.7,n[u]);d=xt(d,244,z),f=xt(f,246,z),g=xt(g,244,z)}const x=(h-.78)/.3,m=(c-.1)/.16,p=Math.sqrt(x*x+m*m)+(e[u]-.5)*.5;if(p<1){const C=1-de(.75,1,p),y=.7+.5*e[u];d=xt(d,176*y,C),f=xt(f,138*y,C),g=xt(g,74*y,C)}const M=(h-.3)/.16,v=(c-.08)/.1,_=Math.sqrt(M*M+v*v)+(e[u]-.5)*.4;if(_<1){const C=1-de(.7,1,_),y=.65+.5*e[u];d=xt(d,168*y,C),f=xt(f,132*y,C),g=xt(g,72*y,C)}const T=.14,b=.4;if(c>T&&c<b+.03){const C=(c-T)/(b-T),y=xt(.03,.02,C),S=Math.abs(h-.33);if(S<y){const z=.82+.18*(1-S/y);d=242*z,f=240*z,g=232*z,C>.82&&C<.92?(d=166,f=80,g=60):C>=.92&&(d=58,f=58,g=58,S<.008&&(d=248,f=232,g=160))}}const E=u*4;o[E]=St(d),o[E+1]=St(f),o[E+2]=St(g),o[E+3]=255}}return{tile:1,clamp:!0,color:Wt(o,512)}}function Q_(){const i={};i.stucco=re("stucco",ye(A_()),{roughness:1,metalness:0});const t=ye(R_());i.plaster=re("plaster",t,{roughness:.88,metalness:0}),i.ceiling=re("ceiling",t,{color:16447730,roughness:.92,metalness:0}),i.stoneBase=re("stoneBase",ye(C_()),{roughness:1,metalness:0}),i.flagstone=re("flagstone",ye(P_()),{roughness:1,metalness:0}),i.concrete=re("concrete",ye(z_()),{roughness:1,metalness:0}),i.driveway=re("driveway",ye(L_()),{roughness:1,metalness:0}),i.terraceTile=re("terraceTile",ye(sr({size:512,tile:1.32,cols:4,rows:4,seed:201,rotation:Math.PI/4,palette:[[201,194,180],[181,178,170],[200,184,160],[168,168,144],[191,169,142]],grout:[154,148,136],groutWidth:.004,mottle:.16,roughTile:.34,roughGrout:.8,heightTile:.55,heightGrout:.25,normalStrength:3})),{roughness:1,metalness:0}),i.roomTile=re("roomTile",ye(sr({size:512,tile:1.8,cols:4,rows:4,seed:211,rotation:Math.PI/4,palette:[[224,211,188],[217,204,181],[231,217,195],[213,199,177]],grout:[168,158,140],groutWidth:.003,mottle:.05,veins:!1,roughTile:.24,roughGrout:.6,heightTile:.55,heightGrout:.35,normalStrength:2})),{roughness:1,metalness:0}),i.stairTile=re("stairTile",ye(sr({size:256,tile:1.2,cols:4,rows:4,seed:221,palette:[[216,216,210],[210,210,204],[222,220,214],[204,204,198]],grout:[176,176,168],groutWidth:.003,mottle:.08,roughTile:.38,roughGrout:.7,heightTile:.55,heightGrout:.3,normalStrength:2.5})),{roughness:1,metalness:0}),i.bathTile=re("bathTile",ye(sr({size:256,tile:1.2,cols:2,rows:2,seed:231,palette:[[200,200,196],[194,194,190],[206,206,202],[188,188,184]],grout:[168,168,162],groutWidth:.002,mottle:.06,veins:!0,roughTile:.16,roughGrout:.5,heightTile:.55,heightGrout:.4,normalStrength:1.5})),{roughness:1,metalness:0});const e=D_(),n=1/e.tile,s=gi(br(e.height.data,e.height.size,e.normalStrength),e.height.size,{repeat:n}),o=gi(Nd(e.rough.data,e.rough.size),e.rough.size,{repeat:n});i.wood=re("wood",{map:gi(e.oak.data,e.oak.size,{srgb:!0,repeat:n}),normalMap:s,roughnessMap:o},{roughness:1,metalness:0}),i.darkWood=re("darkWood",{map:gi(e.walnut.data,e.walnut.size,{srgb:!0,repeat:n}),normalMap:s,roughnessMap:o},{roughness:1,metalness:0}),i.woodFloor=re("woodFloor",ye(I_()),{roughness:1,metalness:0}),i.whitePaint=re("whitePaint",{},{color:15921900,roughness:.42,metalness:0}),i.whiteStone=re("whiteStone",ye(K_()),{roughness:.55,metalness:0}),i.spaceFDoor=re("spaceFDoor",ye(Z_()),{roughness:.5,metalness:.15}),i.greyMetal=re("greyMetal",{},{color:10132114,roughness:.38,metalness:.55}),i.darkMetal=re("darkMetal",{},{color:3815994,roughness:.32,metalness:.65}),i.chrome=re("chrome",{},{color:15263976,roughness:.07,metalness:1}),i.roofMetal=re("roofMetal",ye(q_()),{roughness:.34,metalness:.45}),i.blueTrim=re("blueTrim",{},{color:4091550,roughness:.45,metalness:.1}),i.glass=Ms("glass",{},{color:14477550,metalness:0,roughness:.05,transparent:!0,opacity:.18,envMapIntensity:1,depthWrite:!1,side:Ze}),i.glass.userData.glass=!0,i.darkGlass=Ms("darkGlass",{},{color:1317404,metalness:.3,roughness:.06,transparent:!0,opacity:.92,envMapIntensity:1.2,depthWrite:!1}),i.darkGlass.userData.glass=!0,i.tableGlass=Ms("tableGlass",{},{color:1976866,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.72,envMapIntensity:1,depthWrite:!1}),i.tableGlass.userData.glass=!0;const r=ye(U_());i.curtain=re("curtain",r,{color:16184298,roughness:.9,transparent:!0,opacity:.55,side:Ze,depthWrite:!1}),i.curtainPeach=re("curtainPeach",ye(F_()),{roughness:.9,transparent:!0,opacity:.6,side:Ze,depthWrite:!1}),i.awningTeal=re("awningTeal",ye(O_()),{roughness:.85,side:Ze}),i.awningGreen=re("awningGreen",ye(k_()),{roughness:.85,side:Ze}),i.sofaFabric=re("sofaFabric",ye(N_()),{roughness:.95}),i.yellowFabric=re("yellowFabric",r,{color:14266938,roughness:.9}),i.greyFabric=re("greyFabric",r,{color:9079430,roughness:.95}),i.bedLinen=re("bedLinen",r,{color:16118764,roughness:.95});const a=j_();i.whiteLeather=Ms("whiteLeather",{normalMap:gi(br(a.data,a.size,2),a.size,{repeat:4})},{color:15591128,roughness:.38,clearcoat:.25,clearcoatRoughness:.5}),i.screen=Ms("screen",{},{color:657930,roughness:.08,metalness:.2,clearcoat:.6,clearcoatRoughness:.1}),i.painting=re("painting",ye($_()),{roughness:.5,metalness:0}),i.grass=re("grass",ye(B_()),{roughness:1,metalness:0}),i.hedge=re("hedge",ye(H_()),{roughness:1,metalness:0}),i.leaf=re("leaf",ye(V_()),{roughness:.6,side:Ze,emissive:5929502,emissiveIntensity:.35}),i.vine=re("vine",ye(G_()),{roughness:.6,side:Ze,emissive:2377743,emissiveIntensity:.25}),i.bark=re("bark",ye(W_()),{roughness:1,metalness:0}),i.redTile=re("redTile",ye(X_()),{roughness:1,metalness:0}),i.brick=re("brick",ye(Y_()),{roughness:1,metalness:0});const c=J_();i.water=Ms("water",{normalMap:gi(br(c.data,c.size,2),c.size,{repeat:1})},{color:3042958,roughness:.08,metalness:0,transparent:!0,opacity:.82,envMapIntensity:1.2,depthWrite:!1}),i.lamp=re("lamp",{},{color:16117984,emissive:16771504,emissiveIntensity:.55,roughness:.35});for(const l of w_){const h=i[l];if(!h)throw new Error(`createMaterials: missing material "${l}"`);h.name=l}return i}const tv=new Set(["ground","upper","roof","site"]),ev=new Set(["A1","A2","A3","A4","A5","GAR","shared","site"]);function Wh(i){if(!i||typeof i!="object")throw new Error("meta is required: { part, floor, unit }");if(i.part==null||i.part==="")throw new Error("meta.part is required");if(i.floor==null)throw new Error("meta.floor is required");if(!tv.has(i.floor))throw new Error(`unknown floor '${i.floor}'`);if(i.unit==null)throw new Error("meta.unit is required");if(!ev.has(i.unit))throw new Error(`unknown unit '${i.unit}'`)}function Co(i){const t=i.index?i.toNonIndexed():i;return t.attributes.normal||t.computeVertexNormals(),t}function xl(i){const t=i.attributes.position,e=i.attributes.normal,n=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){const o=Math.abs(e.getX(s)),r=Math.abs(e.getY(s)),a=Math.abs(e.getZ(s)),c=t.getX(s),l=t.getY(s),h=t.getZ(s);let u,d;o>=r&&o>=a?(u=h,d=l):r>=o&&r>=a?(u=c,d=h):(u=c,d=l),n[s*2]=u,n[s*2+1]=d}return i.setAttribute("uv",new He(n,2)),i}function Od(i){for(const e of["position","normal","uv"]){const n=i.attributes[e];if(!n||n.isInterleavedBufferAttribute)continue;const s=n.array,o=n.itemSize;for(let r=0;r+2<n.count;r+=3)for(let a=0;a<o;a++){const c=(r+1)*o+a,l=(r+2)*o+a,h=s[c];s[c]=s[l],s[l]=h}n.needsUpdate=!0}const t=i.attributes.normal;if(t)for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e));return i}function nv(i){const t=i.attributes.position,e=new L,n=new L,s=new L,o=new L;let r=0;for(let a=0;a+2<t.count;a+=3)e.fromBufferAttribute(t,a),n.fromBufferAttribute(t,a+1),s.fromBufferAttribute(t,a+2),r+=e.dot(o.crossVectors(n,s));return r<0&&Od(i),i}function iv(i){const t=i.attributes.position,e=i.attributes.normal;let n=0;for(let s=0;s<t.count;s++)n+=e.getX(s)*t.getX(s)+e.getZ(s)*t.getZ(s);return n<0&&Od(i),i}function D(i,t,e,n,s,o){const r=new Vs(Math.abs(n-i),Math.abs(s-t),Math.abs(o-e));return r.translate((i+n)/2,(t+s)/2,(e+o)/2),xl(Co(r))}function Gt(i,t,e,n,s,o,r=.02){const a=Math.abs(n-i),c=Math.abs(s-t),l=Math.abs(o-e);if(r<=0)return D(i,t,e,n,s,o);const h=[a/2,c/2,l/2];r=Math.min(r,Math.min(h[0],h[1],h[2])*.999);const u=[h[0]-r,h[1]-r,h[2]-r],d=2,f=h.map((N,G)=>{const U=u[G],O=[];for(let Y=0;Y<=d;Y++)O.push(-N+r*Y/d);O.push(U);for(let Y=1;Y<=d;Y++)O.push(U+r*Y/d);return O}),g=[],x=[],m=[0,0,0],p=[0,0,0],M=(N,G,U,O,Y,Z)=>{m[N]=G*h[N],m[U]=f[U][O],m[Y]=f[Y][Z];for(let nt=0;nt<3;nt++)p[nt]=Math.min(u[nt],Math.max(-u[nt],m[nt]));const at=m[0]-p[0],et=m[1]-p[1],vt=m[2]-p[2],Lt=Math.hypot(at,et,vt),Xt=at/Lt,Yt=et/Lt,Zt=vt/Lt;g.push(p[0]+r*Xt,p[1]+r*Yt,p[2]+r*Zt),x.push(Xt,Yt,Zt)};for(let N=0;N<3;N++){const G=(N+1)%3,U=(N+2)%3;for(const O of[1,-1]){const Y=O>0?G:U,Z=O>0?U:G;for(let at=0;at+1<f[Y].length;at++)for(let et=0;et+1<f[Z].length;et++)M(N,O,Y,at,Z,et),M(N,O,Y,at+1,Z,et),M(N,O,Y,at+1,Z,et+1),M(N,O,Y,at,Z,et),M(N,O,Y,at+1,Z,et+1),M(N,O,Y,at,Z,et+1)}}const v=new Le;v.setAttribute("position",new te(g,3)),v.setAttribute("normal",new te(x,3));const _=v.attributes.position,T=v.attributes.normal,b=new L,E=new L,C=new L,y=new L,S=new L,z=new L,F=new L;for(let N=0;N+2<_.count;N+=3){b.fromBufferAttribute(_,N),E.fromBufferAttribute(_,N+1),C.fromBufferAttribute(_,N+2),z.crossVectors(y.subVectors(E,b),S.subVectors(C,b)),F.set(0,0,0);for(let G=0;G<3;G++)F.x+=T.getX(N+G),F.y+=T.getY(N+G),F.z+=T.getZ(N+G);if(z.dot(F)<0)for(const G of[_,T]){const U=G.itemSize;for(let O=0;O<U;O++){const Y=G.array[(N+1)*U+O];G.array[(N+1)*U+O]=G.array[(N+2)*U+O],G.array[(N+2)*U+O]=Y}}}return v.translate((i+n)/2,(t+s)/2,(e+o)/2),xl(v)}function he(i,t,e,n,s,o=s,r=16){if(n<t){const u=t;t=n,n=u;const d=s;s=o,o=d}const a=new rl(o,s,n-t,r,1,!1);a.translate(i,(t+n)/2,e);const c=Co(a),l=c.attributes.position,h=new Float32Array(l.count*2);for(let u=0;u<l.count;u++){const d=l.getX(u)-i,f=l.getZ(u)-e,g=Math.hypot(d,f);let x=Math.atan2(f,d);x<0&&(x+=Math.PI*2),h[u*2]=x*g,h[u*2+1]=l.getY(u)}return c.setAttribute("uv",new He(h,2)),c}function Ae(i,t,e=8){const n=i.map(h=>h.isVector3?h.clone():Array.isArray(h)?new L(h[0],h[1],h[2]):new L(h.x,h.y,h.z)),s=new ud(n),o=s.getLength(),r=new ul(s,Math.max(16,n.length*8),t,e,!1),a=Co(r),c=a.attributes.uv,l=new Float32Array(c.count*2);for(let h=0;h<c.count;h++)l[h*2]=c.getX(h)*o,l[h*2+1]=c.getY(h)*Math.PI*2*t;return a.setAttribute("uv",new He(l,2)),a}function Ue(i,t=16){const e=i.map(a=>{const c=Array.isArray(a)?a[0]:a.x,l=Array.isArray(a)?a[1]:a.y;return new dt(Math.max(c,0),l)}),n=new hl(e,t),s=Co(n);iv(s);const o=s.attributes.position,r=new Float32Array(o.count*2);for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getZ(a),h=Math.hypot(c,l);let u=Math.atan2(l,c);u<0&&(u+=Math.PI*2),r[a*2]=u*h,r[a*2+1]=o.getY(a)}return s.setAttribute("uv",new He(r,2)),s}function Tn(i,t=[],e){const n=a=>Array.isArray(a)?new dt(a[0],a[1]):new dt(a.x,a.y),s=new xd(i.map(n));for(const a of t||[])s.holes.push(new zc(a.map(n)));const o=new ll(s,{depth:e,bevelEnabled:!1,steps:1}),r=Co(o);return nv(r),xl(r)}function Dt(i,t,e,n,s=0,o=0,r=0,a=1){const c=new $t().makeTranslation(t,e,n).multiply(new $t().makeRotationY(s)).multiply(new $t().makeRotationZ(r)).multiply(new $t().makeRotationX(o)).multiply(new $t().makeScale(a,a,a)),l=i.clone();return l.applyMatrix4(c),l}function mn(i){let t=0;if(typeof i=="string")for(let e=0;e<i.length;e++)t=Math.imul(t,31)+i.charCodeAt(e)|0;else t=Number(i)|0||2654435769;return function(){t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function sv(i){const t=i/.82,e=D(-.055*t,0,-.055*t,.055*t,.07*t,.055*t),n=D(-.05*t,i-.05*t,-.05*t,.05*t,i,.05*t),o=Ue([[0,.07],[.034,.07],[.042,.09],[.034,.11],[.03,.125],[.042,.17],[.052,.21],[.058,.246],[.054,.3],[.046,.36],[.036,.43],[.024,.508],[.025,.56],[.032,.6],[.036,.64],[.028,.69],[.026,.715],[.033,.742],[.024,.77],[0,.77]].map(([r,a])=>[r*t,a*t]),12);return kd([e,o,n])}function Dr(i,t,e,n,s,o,r,a={}){const c=a.height??.95,l=a.key??"whiteStone",h=a.y1??o,u=n-t,d=s-e,f=h-o,g=Math.hypot(u,d),x=Math.hypot(g,f),m=Math.atan2(-d,u),p=x>0?Math.asin(f/x):0,M=.07,v=.09,_=.06,T=.16,b=(t+n)/2,E=(o+h)/2,C=(e+s)/2,y=D(-x/2,-M/2,-v/2,x/2,M/2,v/2);i.add(Dt(y,b,E+M/2,C,m,0,p),l,r);const S=D(-x/2,-_/2,-T/2,x/2,_/2,T/2);i.add(Dt(S,b,E+c-_/2,C,m,0,p),l,r);const z=Math.max(c-M-_,.05),F=Math.max(2,Math.round(g/.17)+1),N=sv(z),G=[];for(let U=0;U<F;U++){const O=U/(F-1);G.push(new $t().makeTranslation(t+u*O,o+f*O+M,e+d*O))}return i.instances(N,l,G,r),i}function Xh(i){let t=i.index?i.toNonIndexed():i;return(!t.attributes.normal||!t.attributes.uv)&&(t=t.clone(),t.attributes.normal||t.computeVertexNormals(),t.attributes.uv||t.setAttribute("uv",new He(new Float32Array(t.attributes.position.count*2),2))),t}function kd(i){let t=0;for(const a of i)t+=a.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*2);let o=0;for(const a of i){const c=a.attributes.position,l=a.attributes.normal,h=a.attributes.uv;for(let u=0;u<c.count;u++){const d=(o+u)*3,f=(o+u)*2;e[d]=c.getX(u),e[d+1]=c.getY(u),e[d+2]=c.getZ(u),n[d]=l.getX(u),n[d+1]=l.getY(u),n[d+2]=l.getZ(u),s[f]=h.getX(u),s[f+1]=h.getY(u)}o+=c.count}const r=new Le;return r.setAttribute("position",new He(e,3)),r.setAttribute("normal",new He(n,3)),r.setAttribute("uv",new He(s,2)),r}function Yh(i,t){if(!i||!i[t])throw new Error(`unknown material key '${t}'`)}class is{constructor(t){this.name=t,this._adds=[],this._instances=[]}add(t,e,n,s){return Wh(n),this._adds.push({geometry:t,materialKey:e,meta:{part:n.part,floor:n.floor,unit:n.unit},options:{cast:!0,receive:!0,...s}}),this}instances(t,e,n,s,o){return Wh(s),this._instances.push({geometry:t,materialKey:e,matrices:n.map(r=>r.clone()),meta:{part:s.part,floor:s.floor,unit:s.unit},options:{cast:!0,receive:!0,...o}}),this}build(t){const e=new bs;e.name=this.name;const n=new Map;for(const s of this._adds){Yh(t,s.materialKey);const o=[s.materialKey,s.meta.part,s.meta.floor,s.meta.unit,s.options.cast,s.options.receive].join("|");let r=n.get(o);r||(r={materialKey:s.materialKey,meta:s.meta,options:s.options,geometries:[]},n.set(o,r)),r.geometries.push(Xh(s.geometry))}for(const s of n.values()){const o=new Qe(kd(s.geometries),t[s.materialKey]);o.userData={part:s.meta.part,floor:s.meta.floor,unit:s.meta.unit},o.castShadow=s.options.cast,o.receiveShadow=s.options.receive,e.add(o)}for(const s of this._instances){Yh(t,s.materialKey);const o=new Ip(Xh(s.geometry),t[s.materialKey],s.matrices.length);for(let r=0;r<s.matrices.length;r++)o.setMatrixAt(r,s.matrices[r]);o.instanceMatrix.needsUpdate=!0,o.userData={part:s.meta.part,floor:s.meta.floor,unit:s.meta.unit},o.castShadow=s.options.cast,o.receiveShadow=s.options.receive,e.add(o)}return e}}const Ft=1e-6,Es=.01,Bd=.01,ov=.08,rv=.6,qh=48,or=.04,Zh=.52,Kh=.02,jh=.07,av=.14,cv=6.7,lv=.1,rr=.012,Jh=14.97,hv=[3.05,5.7,8.4,11],uv=.3,$h=.55,ar=.04,Pa=.16,za=.03,dv=new Set(["g-spine","u-spine"]),fv=new Set(["room","wet","spaceF"]),pv=[.1,.3,.5,.7,.9];function mv(i){return Math.abs(i.x1-i.x0)>=Math.abs(i.z1-i.z0)?"x":"z"}function Vr(i){return mv(i)==="x"?{axis:"x",l0:Math.min(i.x0,i.x1),l1:Math.max(i.x0,i.x1),t0:Math.min(i.z0,i.z1),t1:Math.max(i.z0,i.z1)}:{axis:"z",l0:Math.min(i.z0,i.z1),l1:Math.max(i.z0,i.z1),t0:Math.min(i.x0,i.x1),t1:Math.max(i.x0,i.x1)}}function Tr(i,t){return i.y1==="roof"?Ie(t):i.y1}function Hd(i){const t=[];for(const e of i){const n=t[t.length-1];(!n||Math.abs(e[0]-n[0])>1e-9||Math.abs(e[1]-n[1])>1e-9)&&t.push(e)}if(t.length>1){const e=t[0],n=t[t.length-1];Math.abs(e[0]-n[0])<1e-9&&Math.abs(e[1]-n[1])<1e-9&&t.pop()}return t}function Vd(i,t,e){const n=[[t.l0,i.y0]];let s=t.l0;for(const o of e){const r=Math.max(o.a,t.l0),a=Math.min(o.b,t.l1);a-r<Ft||(r>s+Ft&&n.push([r,i.y0]),n.push([r,i.y0],[r,o.head],[a,o.head],[a,i.y0]),s=a)}return t.l1>s+Ft&&n.push([t.l1,i.y0]),n}function gv(i,t,e){const n=Vd(i,t,e),s=[t.l0,t.l1];i.y1==="roof"&&ze.ridgeX>t.l0+Ft&&ze.ridgeX<t.l1-Ft&&s.push(ze.ridgeX),s.sort((o,r)=>o-r);for(let o=s.length-1;o>=0;o--)n.push([s[o],Tr(i,s[o])]);return Hd(n)}function xv(i,t,e,n){const s=Vd(i,t,e);return s.push([t.l1,n],[t.l0,n]),Hd(s)}function _v(i){if(i.kind==="arch"){const t=(i.a+i.b)/2,e=(i.b-i.a)/2,n=xi.crown-xi.spring,s=[[i.a,i.sill],[i.a,xi.spring]];for(let o=1;o<qh;o++){const r=Math.PI-Math.PI*o/qh;s.push([t+e*Math.cos(r),xi.spring+n*Math.sin(r)])}return s.push([i.b,xi.spring],[i.b,i.sill]),s}return[[i.a,i.sill],[i.b,i.sill],[i.b,i.head],[i.a,i.head]]}function Qh(i,t){const e=(t.a+t.b)/2,n=(t.b-t.a)/2,s=xi.crown-xi.spring,o=i.attributes.position,r=i.attributes.normal;for(let a=0;a<o.count;a++){const c=o.getX(a),l=o.getY(a);if(l<=xi.spring+1e-4)continue;const h=(c-e)/n,u=(l-xi.spring)/s;if(Math.abs(h*h+u*u-1)>.001||Math.abs(r.getZ(a))>.5)continue;let d=-h/n,f=-u/s;const g=Math.hypot(d,f)||1;d/=g,f/=g,d*r.getX(a)+f*r.getY(a)<0&&(d=-d,f=-f),r.setXYZ(a,d,f,0)}r.needsUpdate=!0}function vv(i,t,e){let n=Math.max(Tr(i,t),Tr(i,e));return ze.ridgeX>t&&ze.ridgeX<e&&(n=Math.max(n,Tr(i,ze.ridgeX))),n}function Mv(i,t){return i.y1==="roof"&&ze.ridgeX>t.t0+Ft&&ze.ridgeX<t.t1-Ft?[[t.t0,ze.ridgeX],[ze.ridgeX,t.t1]]:[[t.t0,t.t1]]}function yv(i,t){const e=i.attributes.position;for(let n=0;n<e.count;n++)Math.abs(e.getY(n)-t)<1e-4&&e.setY(n,Ie(e.getX(n)));e.needsUpdate=!0}function Ir(i,t,e){const n=t.t1-t.t0,s=(t.t0+t.t1)/2+e*(n/2+.05),o=[];for(const r of pv){const a=t.l0+(t.l1-t.l0)*r;o.push(t.axis==="x"?{x:a,z:s}:{x:s,z:a})}return o}function Gd(i,t){return Ne.filter(e=>e.floor===i&&t.x>=e.x0-Ft&&t.x<=e.x1+Ft&&t.z>=e.z0-Ft&&t.z<=e.z1+Ft)}function tu(i,t){return i.some(e=>t.x>=e.x0-Ft&&t.x<=e.x1+Ft&&t.z>=e.z0-Ft&&t.z<=e.z1+Ft)}function eu(i,t,e){return Ir(i,t,e).some(n=>Gd(i.floor,n).some(s=>fv.has(s.kind)))}function _l(i,t){const e=eu(i,t,1),n=eu(i,t,-1);if(e&&!n)return-1;if(n&&!e)return 1;const s=Eo[i.floor]||[],o=Ir(i,t,1).some(a=>tu(s,a)),r=Ir(i,t,-1).some(a=>tu(s,a));return o&&!r?-1:r&&!o?1:-1}function vl(i,t){const e=new Set;for(const n of[1,-1])for(const s of Ir(i,t,n))for(const o of Gd(i.floor,s))e.add(o.unit);return e.size===1?[...e][0]:"shared"}function Sv(i,t){const e=t.t1-t.t0;if(i.kind==="int"||dv.has(i.id))return[{c0:t.t0,c1:t.t1,key:"plaster"}];const n=e*rv;return _l(i,t)>0?[{c0:t.t1-n,c1:t.t1,key:"stucco"},{c0:t.t0,c1:t.t1-n,key:"plaster"}]:[{c0:t.t0,c1:t.t0+n,key:"stucco"},{c0:t.t0+n,c1:t.t1,key:"plaster"}]}function Ev(i,t){const e=Vr(t),n={part:"wall",floor:t.floor,unit:vl(t,e)},s=Zn.filter(c=>c.wall===t.id),o=s.filter(c=>c.sill<=t.y0+Ft).sort((c,l)=>c.a-l.a),r=s.filter(c=>c.sill>t.y0+Ft),a=r.map(_v);for(const c of Sv(t,e))for(const[l,h]of Mv(t,e)){const u=Math.max(c.c0,l),d=Math.min(c.c1,h);if(d-u<1e-4)continue;const f=d-u;let g;if(e.axis==="x"){g=Tn(gv(t,e,o),a,f);for(const x of r)x.kind==="arch"&&Qh(g,x);g=Dt(g,0,0,u)}else{const x=t.y1==="roof"?vv(t,l,h):t.y1;g=Tn(xv(t,e,o,x),a,f);for(const m of r)m.kind==="arch"&&Qh(g,m);g=Dt(g,d,0,0,-Math.PI/2),t.y1==="roof"&&yv(g,x)}i.add(g,c.key,n)}}function Wd(i,t){const e=new Set([i.x0,i.x1]),n=new Set([i.z0,i.z1]),s=(c,l,h)=>Math.min(Math.max(c,l),h);for(const c of t)c.x1<=i.x0+Ft||c.x0>=i.x1-Ft||c.z1<=i.z0+Ft||c.z0>=i.z1-Ft||(e.add(s(c.x0,i.x0,i.x1)),e.add(s(c.x1,i.x0,i.x1)),n.add(s(c.z0,i.z0,i.z1)),n.add(s(c.z1,i.z0,i.z1)));const o=[...e].sort((c,l)=>c-l),r=[...n].sort((c,l)=>c-l),a=[];for(let c=0;c+1<o.length;c++)for(let l=0;l+1<r.length;l++){if(o[c+1]-o[c]<Ft||r[l+1]-r[l]<Ft)continue;const h=(o[c]+o[c+1])/2,u=(r[l]+r[l+1])/2;t.some(f=>h>f.x0+Ft&&h<f.x1-Ft&&u>f.z0+Ft&&u<f.z1-Ft)||a.push({x0:o[c],z0:r[l],x1:o[c+1],z1:r[l+1]})}return a}function Ml(i,t){return t!==i&&t.floor===i.floor&&t.x0>=i.x0-Ft&&t.x1<=i.x1+Ft&&t.z0>=i.z0-Ft&&t.z1<=i.z1+Ft&&(t.x0>i.x0+Ft||t.x1<i.x1-Ft||t.z0>i.z0+Ft||t.z1<i.z1-Ft)}function Fc(i){return Wd(i,Ne.filter(t=>Ml(i,t)))}function wv(i,t,e){return t<i.x0-Ft||t>i.x1+Ft||e<i.z0-Ft||e>i.z1+Ft?!1:!Ne.some(n=>Ml(i,n)&&t>n.x0+Ft&&t<n.x1-Ft&&e>n.z0+Ft&&e<n.z1-Ft)}function La(i){const t=new Set(i.map(e=>e.unit));return t.size===1?[...t][0]:"shared"}function Da(i,t){return Ne.filter(e=>{if(e.floor!==t)return!1;const n=(e.x0+e.x1)/2,s=(e.z0+e.z1)/2;return n>=i.x0-Ft&&n<=i.x1+Ft&&s>=i.z0-Ft&&s<=i.z1+Ft})}function bv(i){return i.id==="court"?"flagstone":i.kind==="terrace"||i.kind==="outdoor"?"terraceTile":i.kind==="wet"?"bathTile":i.kind==="spaceF"?"concrete":/bedroom/i.test(i.name)?"woodFloor":"roomTile"}function Ia(i,t){return{x0:i.x0+t,z0:i.z0+t,x1:i.x1-t,z1:i.z1-t}}function Tv(i){for(const[h,u]of Eo.ground.entries()){const d=h<2?Ia(u,za):u,f=Da(d,"ground");if(!f.length)continue;const g=Math.min(...f.map(x=>x.floorY))-Es;i.add(D(d.x0,wn.grade,d.z0,d.x1,g,d.z1),"concrete",{part:"slab",floor:"ground",unit:La(f)})}const[t,e,n]=Eo.upper,s=Ia(t,za),o=Ia(e,za),r=h=>({part:"slab",floor:"upper",unit:La(Da(h,"upper"))});for(const h of Wd(s,[o]))i.add(D(h.x0,wn.spaceF.ceiling,h.z0,h.x1,wn.a4.floor-Es,h.z1),"concrete",r(h));i.add(D(o.x0,wn.a1.ceiling,o.z0,o.x1,wn.a2.floor-Es,o.z1),"concrete",r(o)),i.add(D(n.x0,wn.a1.ceiling,n.z0,n.x1,wn.eastTerrace.floor-Es,n.z1),"concrete",r(n));const a=Ws.a4,c=wn.a4.floor-Es,l={part:"slab",floor:"upper",unit:La(Da(a,"upper"))};i.add(D(a.x0,c-Pa,a.z0,a.x1,c,a.z1),"concrete",l),i.add(D(a.x0,c-Pa-Bd,a.z0,a.x1,c-Pa,a.z1),"ceiling",{part:"ceiling",floor:"upper",unit:l.unit})}function Av(i){for(const t of Ne){const e={part:"floor",floor:t.floor,unit:t.unit},n=bv(t);for(const s of Fc(t))i.add(D(s.x0,t.floorY-Es,s.z0,s.x1,t.floorY,s.z1),n,e)}}function Rv(i){for(const t of Ne)if(t.ceilingY!=null)if(t.floor==="upper"){const e={part:"ceiling",floor:"roof",unit:t.unit};for(const n of Fc(t))i.add(D(n.x0,t.ceilingY,n.z0,n.x1,t.ceilingY+ov,n.z1),"ceiling",e)}else{const e={part:"ceiling",floor:"upper",unit:t.unit};for(const n of Fc(t))i.add(D(n.x0,t.ceilingY-Bd,n.z0,n.x1,t.ceilingY,n.z1),"ceiling",e)}}function Cv(i,t,e,n){return an.some(s=>s===n||s.floor!==i?!1:t>Math.min(s.x0,s.x1)+Ft&&t<Math.max(s.x0,s.x1)-Ft&&e>Math.min(s.z0,s.z1)+Ft&&e<Math.max(s.z0,s.z1)-Ft)}function Pv(i){for(const t of Ne){if(!(t.kind==="terrace"||/living/i.test(t.name)))continue;const e={part:"wall",floor:t.floor,unit:t.unit},n=t.floorY,s=t.floorY+lv;for(const o of an){if(o.floor!==t.floor)continue;const r=Vr(o),a=Zn.filter(c=>c.wall===o.id);for(const c of[1,-1]){const l=c>0?r.t1:r.t0,h=new Set([r.l0,r.l1]),u=f=>{f>r.l0+Ft&&f<r.l1-Ft&&h.add(f)};r.axis==="x"?(u(t.x0),u(t.x1)):(u(t.z0),u(t.z1));for(const f of Ne)Ml(t,f)&&(r.axis==="x"?(u(f.x0),u(f.x1)):(u(f.z0),u(f.z1)));for(const f of a)f.sill<s-Ft&&f.head>n+Ft&&(u(f.a),u(f.b));const d=[...h].sort((f,g)=>f-g);for(let f=0;f+1<d.length;f++){const g=d[f],x=d[f+1];if(x-g<1e-4)continue;const m=(g+x)/2,p=r.axis==="x"?m:l+c*.02,M=r.axis==="x"?l+c*.02:m;if(!(!wv(t,p,M)||Cv(t.floor,p,M,o)||a.some(_=>_.sill<s-Ft&&_.head>n+Ft&&m>_.a+Ft&&m<_.b-Ft)))if(r.axis==="x"){const _=c>0?l:l-rr;i.add(D(g,n,_,x,s,_+rr),"stairTile",e)}else{const _=c>0?l:l-rr;i.add(D(_,n,g,_+rr,s,x),"stairTile",e)}}}}}}function zv(i){const t=[{id:"g-front-main",skip:[[sn.entrance.x0,sn.entrance.x1]]},{id:"g-east",skip:[]}];for(const e of t){const n=an.find(h=>h.id===e.id);if(!n)continue;const s=Vr(n),o=_l(n,s),r=o>0?s.t1:s.t0,a={part:"wall",floor:n.floor,unit:vl(n,s)},c=[];let l=s.l0;for(const[h,u]of[...e.skip].sort((d,f)=>d[0]-f[0]))h>l+Ft&&c.push([l,Math.min(h,s.l1)]),l=Math.max(l,u);s.l1>l+Ft&&c.push([l,s.l1]);for(const[h,u]of c)if(!(u-h<1e-4))if(s.axis==="x"){const d=o>0?r:r-or;i.add(Gt(h,wn.grade,d,u,Zh,d+or,Kh),"stoneBase",a)}else{const d=o>0?r:r-or;i.add(Gt(d,wn.grade,h,d+or,Zh,u,Kh),"stoneBase",a)}}}function Lv(i){const t=an.find(a=>a.id==="u-front-main");if(!t)return;const e=Vr(t),n=_l(t,e),s=n>0?e.t1:e.t0,o=wn.loggia.floor,r=n>0?s:s-jh;i.add(D(cv,o-av,r,e.l1,o,r+jh),"stucco",{part:"slab",floor:"upper",unit:vl(t,e)})}function Dv(i){const t=Ne.find(s=>s.id==="court");if(!t)return;const e={part:"column",floor:"ground",unit:t.unit},n=uv/2;for(const s of hv){const o=Jh-n,r=Jh+n,a=s-n,c=s+n;i.add(D(o-ar,wn.grade,a-ar,r+ar,$h,c+ar),"stoneBase",e),i.add(D(o,$h,a,r,t.ceilingY,c),"stucco",e)}}function Iv(i){const t=new is("structure");for(const e of an)Ev(t,e);return Tv(t),Av(t),Rv(t),Pv(t),zv(t),Lv(t),Dv(t),t.build(i)}const Uv=Object.freeze(Object.defineProperty({__proto__:null,buildStructure:Iv},Symbol.toStringTag,{value:"Module"})),Ua=.04,Ji=.03,nu=i=>({part:i,floor:"upper",unit:"shared"}),iu=i=>({part:i,floor:"upper",unit:"A4"}),Nv=i=>({part:i,floor:"ground",unit:"A1"});function Fv(i){const t=(i.y1-i.y0)/i.risers,e=i.y1-t-i.y0,n=i.z1-i.z0,s=Math.hypot(e,n),o=e/n;return{r:t,slope:o,len:s,L:r=>i.y0+o*(r-i.z0),slab(r,a,c,l,h){const u=Math.atan2(-e,n);let d=Math.cos(u),f=Math.sin(u);d<0&&(d=-d,f=-f);const g=(i.x0+i.x1)/2,x=(i.y0+i.y1-t)/2-a/2*d,m=(i.z0+i.z1)/2-a/2*f,p=i.x1-i.x0-c,M=D(-p/2,-a/2,-s/2,p/2,a/2,s/2);r.add(Dt(M,g,x,m,0,u,0),l,h)}}}function Oc(i,t,e){const{slabThickness:n,riserKey:s=null,key:o="stucco",meta:r}=e,a=Fv(t),c=Math.sign(t.z1-t.z0);a.slab(i,n,.01,o,r);for(const l of Ld(t.id)){const h=Math.min(l.z0,l.z1),u=Math.max(l.z0,l.z1),d=c>0?l.z0:l.z1;i.add(D(t.x0,a.L(d)-.02,h,t.x1,l.y-Ua,u),o,r);const f=c>0?l.z0-Ji:h,g=c>0?u:l.z1+Ji;if(i.add(D(t.x0,l.y-Ua,f,t.x1,l.y,g),"stairTile",r),s){const x=c>0?l.z0-Ji:l.z1,m=c>0?l.z0:l.z1+Ji;i.add(D(t.x0,l.y-a.r,x,t.x1,l.y-Ua,m),s,r)}}return a}function su(i,t,e,n,s){i.add(D(t-.24/2,n,e-.24/2,t+.24/2,n+.15,e+.24/2),"whiteStone",s),i.add(D(t-.24/2,n+1.15-.15,e-.24/2,t+.24/2,n+1.15,e+.24/2),"whiteStone",s);for(const l of[-1,1])for(const h of[-1,1]){const u=t+l*.09,d=e+h*(.24/2-.06/2);i.add(D(u-.06/2,n+.15,d-.06/2,u+.06/2,n+1.15-.15,d+.06/2),"whiteStone",s)}}function Ov(i,t,e,n,s){const o=[[0,0],[.045,.008],[.075,.03],[.09,.09],[.075,.15],[.045,.172],[0,.18]];i.add(Dt(Ue(o,16),t,e,n),"whiteStone",s)}function kv(i,t,e,n,s,o,r,a){const c=n-t,l=s-e,h=r-o,u=Math.hypot(c,l),d=Math.hypot(u,h),f=Math.atan2(-l,c),g=d>0?Math.asin(h/d):0,x=(t+n)/2,m=(o+r)/2,p=(e+s)/2;for(const T of[.3,.62,.95]){const b=D(-d/2,-.0125,-.01,d/2,.0125,.01);i.add(Dt(b,x,m+T,p,f,0,g),"greyMetal",a)}const M=Math.max(2,Math.round(u/.9)+1),v=D(-.015,-.15,-.015,.015,.95,.015),_=[];for(let T=0;T<M;T++){const b=T/(M-1);_.push(new $t().makeTranslation(t+c*b,o+h*b,e+l*b))}i.instances(v,"greyMetal",_,a)}function Bv(i){const t=sn.straight,e=nu("stair"),n=nu("rail"),s=Oc(i,t,{slabThickness:.22,riserKey:"whitePaint",meta:e});i.add(D(t.x0,t.y1-s.r,t.z1-Ji,t.x1,t.y1,t.z1),"whitePaint",e);const o=t.z1-t.z0,r=t.z0+o*(1.2/(t.y1-t.y0)),c=[[-Math.min(Math.max(t.z0+(.27-t.y0)/s.slope,t.z0),r),0],[-r,0],[-r,s.L(r)-.27]];for(const h of[t.x0,t.x1-.08])i.add(Dt(Tn(c,[],.08),h,0,0,Math.PI/2),"stucco",e);const l=t.y0+s.r;for(const h of[t.x0,t.x1])Dr(i,h,t.z0,h,t.z1,l,n,{y1:t.y1,height:.95,key:"whiteStone"});for(const h of[t.x0,t.x1])su(i,h,t.z0,t.y0,n),su(i,h,t.z1,t.y1,n),Ov(i,h,t.y0+1.15,t.z0,n)}function Hv(i){const t=sn.paired,e=iu("stair"),n=iu("rail"),{right:s,left:o,landing:r,platform:a}=t,c=(s.y1-s.y0)/s.risers,l=(o.y1-o.y0)/o.risers;Oc(i,s,{slabThickness:.16,meta:e}),Oc(i,o,{slabThickness:.16,meta:e});for(const d of[r,a])i.add(D(d.x0,d.y-.18,d.z0,d.x1,d.y-.03,d.z1),"stucco",e),i.add(D(d.x0,d.y-.03,d.z0,d.x1,d.y,d.z1),"stairTile",e);const h=(d,f,g)=>i.add(D(d-.1,0,f-.1,d+.1,g,f+.1),"stucco",e);h(r.x0+.1,r.z1-.1,r.y-.18),h(r.x1-.1,r.z1-.1,r.y-.18),h(a.x1-.1,a.z0+.1,a.y-.18);const u=(d,f,g,x,m,p)=>kv(i,d,f,g,x,m,p,n);u(s.x1,s.z0,s.x1,s.z1,s.y0+c,s.y1),u(s.x0,s.z0,s.x0,s.z1,s.y0+c,s.y1),u(o.x0,o.z0,o.x0,o.z1,o.y0+l,o.y1),u(r.x1,r.z0,r.x1,r.z1,r.y,r.y),u(r.x0,r.z1,r.x1,r.z1,r.y,r.y),u(a.x1,a.z0,a.x1,a.z1,a.y,a.y)}function Vv(i){const t=sn.entrance,e=Nv("steps");for(const n of Ld("entrance"))i.add(Gt(t.x0,0,n.z0-Ji,t.x1,n.y,n.z1,.02),"stairTile",e);i.add(D(t.x0,0,t.z1-Ji,t.x1,t.y1,t.z1),"stairTile",e)}function ou(i){const t=new is("stairs");return Bv(t),Hv(t),Vv(t),t.build(i)}const Gv=Object.freeze(Object.defineProperty({__proto__:null,buildStairs:ou,default:ou},Symbol.toStringTag,{value:"Module"})),Gn=ze.thickness,Xe=ze.ridgeX,Ke=ze.eaveX[0],je=ze.eaveX[1],Oe=ze.rakeZ.front,Je=ze.rakeZ.backEast,Vn=ze.rakeZ.backWest,pn=ze.rakeZ.splitX,Ys=i=>an.find(t=>t.id===i),cr=Ys("g-front-main").z0,Wv=Ys("g-west").x0,io=Ys("g-east").x1,Na=Ys("g-back-main").z1,ru=Ys("g-back-west").z1,Fa=Ys("g-spine").x0,le=Ws.eastTerrace.timberRoof,Oa=Ws.eastTerrace.columns,ui=i=>le.y0+(le.y1-le.y0)*(i-le.x0)/(le.x1-le.x0),Ye=i=>({part:i,floor:"roof",unit:"shared"});function so(i,t,e,n,s,o){const r=s(i),a=s(t),c=(a-r)/(t-i),l=Math.sqrt(1+c*c),h=c>=0?t:i,u=y=>Math.abs(y-h)*l,d=[],f=[],g=[];function x(y,S,z,F,N,G){const U=S[0]-y[0],O=S[1]-y[1],Y=S[2]-y[2],Z=z[0]-y[0],at=z[1]-y[1],et=z[2]-y[2];let vt=O*et-Y*at,Lt=Y*Z-U*et,Xt=U*at-O*Z;const Yt=Math.hypot(vt,Lt,Xt)||1;vt/=Yt,Lt/=Yt,Xt/=Yt;for(const[Zt,nt]of[[y,F],[S,N],[z,G]])d.push(Zt[0],Zt[1],Zt[2]),f.push(vt,Lt,Xt),g.push(nt[0],nt[1])}const m=[i,r,e],p=[t,a,e],M=[t,a,n],v=[i,r,n],_=[i,r+o,e],T=[t,a+o,e],b=[t,a+o,n],E=[i,r+o,n];x(_,E,b,[e,u(i)],[n,u(i)],[n,u(t)]),x(_,b,T,[e,u(i)],[n,u(t)],[e,u(t)]),x(m,M,v,[e,u(i)],[n,u(t)],[n,u(i)]),x(m,p,M,[e,u(i)],[e,u(t)],[n,u(t)]),x(m,T,p,[i,r],[t,a+o],[t,a]),x(m,_,T,[i,r],[i,r+o],[t,a+o]),x(v,M,b,[i,r],[t,a],[t,a+o]),x(v,b,E,[i,r],[t,a+o],[i,r+o]),x(m,v,E,[e,r],[n,r],[n,r+o]),x(m,E,_,[e,r],[n,r+o],[e,r+o]),x(p,b,M,[e,a+o],[n,a+o],[n,a]),x(p,T,b,[e,a+o],[e,a],[n,a+o]);const C=new Le;return C.setAttribute("position",new te(d,3)),C.setAttribute("normal",new te(f,3)),C.setAttribute("uv",new te(g,2)),C}function lr(i,t,e,n){const s=t-i,o=Ie(t)-Ie(i),r=Math.hypot(s,o),a=Math.atan2(o,s),c=-o/r,l=s/r,h=(i+t)/2+n/2*c,u=(Ie(i)+Ie(t))/2+Gn+n/2*l;return new $t().makeTranslation(h,u,e).multiply(new $t().makeRotationZ(a))}function au(i,t){return Math.hypot(t-i,Ie(t)-Ie(i))}function Xv(i,t,e,n,s){const o=[];for(let r=0;r<=s;r++){const a=Math.PI+Math.PI*r/s;o.push([i+e*Math.cos(a),t+e*Math.sin(a)])}for(let r=0;r<=s;r++){const a=2*Math.PI-Math.PI*r/s;o.push([i+n*Math.cos(a),t+n*Math.sin(a)])}return o}function cu(i){const t=new is("roof");t.add(so(Ke,pn,Oe,Vn,Ie,Gn),"roofMetal",Ye("roof")),t.add(so(pn,Xe,Oe,Je,Ie,Gn),"roofMetal",Ye("roof")),t.add(so(Xe,je,Oe,Je,Ie,Gn),"roofMetal",Ye("roof"));const e=.02,n=[{xa:Ke+.05,xb:Xe-.12,mats:[]},{xa:Xe+.12,xb:je-.05,mats:[]},{xa:Ke+.05,xb:pn-.05,mats:[]}];for(let U=0;;U++){const O=Oe+.45*(U+.5);if(O>=Vn-.05)break;O<Je-.2?(n[0].mats.push(lr(n[0].xa,n[0].xb,O,e)),n[1].mats.push(lr(n[1].xa,n[1].xb,O,e))):O>Je+.2&&n[2].mats.push(lr(n[2].xa,n[2].xb,O,e))}for(const U of n){const O=au(U.xa,U.xb),Y=D(-O/2,-e/2,-.015,O/2,e/2,.015);t.instances(Y,"roofMetal",U.mats,Ye("roof"))}const s=.25,o=.03,r=[];for(let U=0;U<=24;U++){const O=Math.PI*U/24;r.push([Xe+s*Math.cos(O),ze.ridgeTop-s+s*Math.sin(O)])}for(let U=24;U>=0;U--){const O=Math.PI*U/24,Y=s-o;r.push([Xe+Y*Math.cos(O),ze.ridgeTop-s+Y*Math.sin(O)])}t.add(Dt(Tn(r,[],Je-Oe),0,0,Oe),"roofMetal",Ye("roof"));const a=.015,c=[[Ke+.05,Xe-.12,Oe+.03],[Xe+.12,je-.05,Oe+.03],[pn+.05,Xe-.12,Je-.03],[Xe+.12,je-.05,Je-.03],[Ke+.05,pn-.05,Vn-.03]];for(const[U,O,Y]of c){const Z=au(U,O),at=D(-Z/2,-a/2,-.03,Z/2,a/2,.03);at.applyMatrix4(lr(U,O,Y,a)),t.add(at,"roofMetal",Ye("roof"))}const l=Ie(pn);t.add(D(pn-.03,l+Gn,Je,pn,l+Gn+a,Vn),"roofMetal",Ye("roof"));const h=(U,O,Y,Z)=>t.add(so(U,O,Y,Z,at=>Ie(at)-.02,.02),"whitePaint",Ye("soffit"));h(Ke,Xe,Oe,cr),h(Xe,je,Oe,cr),h(Ke,Wv,Oe,Vn),h(io,je,Oe,Je),h(pn,Xe,Na,Je),h(Xe,io,Na,Je),h(Ke,pn,ru,Vn);const u=(U,O,Y,Z)=>{const at=Ie(U),et=Ie(O),vt=[[U,at],[O,et],[O,et+Gn],[U,at+Gn]];t.add(Dt(Tn(vt,[],.05),0,0,Z>0?Y:Y-.05),"whitePaint",Ye("barge"))};u(Ke,Xe,Oe,-1),u(Xe,je,Oe,-1),u(pn,Xe,Je,1),u(Xe,je,Je,1),u(Ke,pn,Vn,1),t.add(D(pn-.025,l,Je,pn+.025,l+Gn,Vn),"whitePaint",Ye("barge")),t.add(D(Ke-.05,Ie(Ke),Oe,Ke,Ie(Ke)+Gn,Vn),"whitePaint",Ye("fascia")),t.add(D(je,Ie(je),Oe,je+.05,Ie(je)+Gn,Je),"whitePaint",Ye("fascia"));const d=.07,f=(U,O,Y,Z)=>{t.add(Dt(Tn(Xv(U,O,d,d-.01,12),[],Z-Y),0,0,Y),"whitePaint",Ye("gutter"))},g={cx:Ke-d,cy:Ie(Ke)-.03},x={cx:je+d,cy:Ie(je)-.03};f(g.cx,g.cy,Oe,Vn),f(x.cx,x.cy,Oe,Je);for(let U=Oe+.4;U<Vn;U+=.8)t.add(D(g.cx-.03,g.cy-.02,U-.02,Ke+.03,g.cy+.06,U+.02),"whitePaint",Ye("gutter"));for(let U=Oe+.4;U<Je;U+=.8)t.add(D(je-.03,x.cy-.02,U-.02,x.cx+.03,x.cy+.06,U+.02),"whitePaint",Ye("gutter"));const m=U=>t.add(Ae(U,.045,8),"whitePaint",Ye("downpipe"));m([[g.cx,g.cy-.09,.1],[g.cx,g.cy-.32,.1],[g.cx+.12,g.cy-.52,.1],[-.22,g.cy-.72,.1],[-.22,2,.1],[-.22,.1,.1]]);const p=ru+.12;m([[g.cx,g.cy-.09,p],[g.cx,g.cy-.32,p],[g.cx+.12,g.cy-.52,p],[-.22,g.cy-.72,p],[-.22,2,p],[-.22,.1,p]]);const M=Na+.14;m([[x.cx,x.cy-.09,M],[x.cx,x.cy-.32,M],[x.cx-.12,x.cy-.52,M],[io+.09,x.cy-.72,M],[io+.09,2,M],[io+.09,.1,M]]),m([[x.cx,x.cy-.09,2],[x.cx,x.cy-.2,2],[x.cx-.03,x.cy-.28,2],[je,ui(je),2]]);const v=Ie(Fa);t.add(D(Fa-.06,v-.18,cr-.35,Fa+.06,v-.001,cr),"wood",Ye("beam"));const _=Ye("timberRoof");t.add(so(le.x0,le.x1,le.z0,le.z1,U=>ui(U)-.02,.02),"roofMetal",_);for(let U=0;;U++){const O=le.z0+.75*(U+.5);if(O>=le.z1-.05)break;const Y=[[le.x0,ui(le.x0)-.02],[le.x1,ui(le.x1)-.02],[le.x1,ui(le.x1)-.09],[le.x1-.14,ui(le.x1)-.16],[le.x0,ui(le.x0)-.16]];t.add(Dt(Tn(Y,[],.1),0,0,O-.05),"darkWood",_)}const T=le.x1-le.x0,b=le.y1-le.y0,E=Math.hypot(T,b),C=Math.atan2(b,T),y=-b/E,S=T/E,z=(le.x0+le.x1)/2,F=[],N=.01;for(let U=0;;U++){const O=le.z0+.15*(U+.5);if(O>=le.z1-.05)break;const Y=z+N*y,Z=ui(z)-.18+N*S;F.push(new $t().makeTranslation(Y,Z,O).multiply(new $t().makeRotationZ(C)))}t.instances(D(-E/2,-N,-.07,E/2,N,.07),"darkWood",F,_);const G=ui(Oa.x)-.16;return t.add(D(Oa.x-.08,G-.2,le.z0,Oa.x+.08,G,le.z1),"darkWood",_),f(le.x1+d,le.y1-.03,le.z0,le.z1),t.build(i)}const Yv=Object.freeze(Object.defineProperty({__proto__:null,buildRoof:cu,default:cu},Symbol.toStringTag,{value:"Module"})),on=1e-6,yl=new Set(["room","wet","spaceF"]),qv=[.1,.3,.5,.7,.9],Ur=.07,Xd=.05,Wn=.06,hr=.05,Ti=.035,lu=.04,Nr=.02,hu=.14,uu=.03,du=.05,fu=.04,jn=.06,ur=.08,Zv=.055,Yd=.6,kc=.005,Ai=.04,Kv=80*Math.PI/180,Yi=.09,pu=.015,Ri=.02,Bc=.05,dr=.13,mu=.035,fr=.05,jv=.12,ys=.03,Jv=.05,$v=.12,gu=.16,xu=.04,Qv={y:5.8,out:.45,drop:.15,hem:.18,scallop:.18},tM={x0:.55,x1:3.3,yWall:5.02,yOut:4.85,out:.55,hem:.15,scallop:.18},pr={a:4.6,b:5.72,sill:4.3,head:5.64},oo={z:2.35,y:2.2,w:.3,h:.22},Ci={w:.22,h:.16,y:4.6,t:.012},Pi={r:.07,y:5.1,off:.3},eM={x0:7.75,x1:9.45,yTop:5.8,yBot:3.4},nM=new Set(["g-kitchen-win","gable-win"]),iM=new Set(["a1-living-win","a2-bed1-win","g-bed1-win","g-bed2-win","a3-bed-win","a3-living-win","a4-bath-win"]),sM=new Set(["a1-bath-door","a4-bed-door"]);function oM(i){return Math.abs(i.x1-i.x0)>=Math.abs(i.z1-i.z0)?"x":"z"}function Gr(i){return oM(i)==="x"?{axis:"x",l0:Math.min(i.x0,i.x1),l1:Math.max(i.x0,i.x1),t0:Math.min(i.z0,i.z1),t1:Math.max(i.z0,i.z1)}:{axis:"z",l0:Math.min(i.z0,i.z1),l1:Math.max(i.z0,i.z1),t0:Math.min(i.x0,i.x1),t1:Math.max(i.x0,i.x1)}}function Hc(i,t,e){const n=t.t1-t.t0,s=(t.t0+t.t1)/2+e*(n/2+.05),o=[];for(const r of qv){const a=t.l0+(t.l1-t.l0)*r;o.push(t.axis==="x"?{x:a,z:s}:{x:s,z:a})}return o}function Sl(i,t){return Ne.filter(e=>e.floor===i&&t.x>=e.x0-on&&t.x<=e.x1+on&&t.z>=e.z0-on&&t.z<=e.z1+on)}function _u(i,t){return i.some(e=>t.x>=e.x0-on&&t.x<=e.x1+on&&t.z>=e.z0-on&&t.z<=e.z1+on)}function vu(i,t,e){return Hc(i,t,e).some(n=>Sl(i.floor,n).some(s=>yl.has(s.kind)))}function rM(i,t){const e=vu(i,t,1),n=vu(i,t,-1);if(e&&!n)return-1;if(n&&!e)return 1;const s=Eo[i.floor]||[],o=Hc(i,t,1).some(a=>_u(s,a)),r=Hc(i,t,-1).some(a=>_u(s,a));return o&&!r?-1:r&&!o?1:-1}function Rn(i){const t=Gr(i),e=rM(i,t);return{s:t,fo:e>0?t.t1:t.t0,d:e}}function qd(i,t,e,n,s,o,r){return i.axis==="x"?[t,e,n,s,o,r]:[n,e,t,r,o,s]}function Be(i,t,e,n,s,o,r){const a=qd(i,t,e,n,s,o,r);return D(a[0],a[1],a[2],a[3],a[4],a[5])}function Zd(i,t,e,n,s,o,r,a){const c=qd(i,t,e,n,s,o,r);return Gt(c[0],c[1],c[2],c[3],c[4],c[5],a)}function qs(i){const{s:t,fo:e,d:n}=i;let s,o;return t.axis==="x"?(s=n>0?0:Math.PI,o=n>0?1:-1):(s=n>0?Math.PI/2:-Math.PI/2,o=n>0?-1:1),{s:t,fo:e,d:n,ry:s,xSign:o}}function Fn(i,t,e,n,s){const o=t.fo,r=t.s.axis==="x"?e:o,a=t.s.axis==="x"?o:e;return Dt(i,r,n,a,t.ry)}function Kd(i,t,e,n,s,o,r,a){const c=i.fo,l=i.s.axis==="x"?t:c,h=i.s.axis==="x"?c:t;return new $t().makeTranslation(l,e,h).multiply(new $t().makeRotationY(i.ry)).multiply(new $t().makeTranslation(s,o,r)).multiply(new $t().makeRotationX(a))}function jd(i,t){const e=i.size?i:t;return e.size===1?[...e][0]:"shared"}function Wr(i,t,e){const n=new Set,s=new Set;for(const o of Sl(i,{x:t,z:e}))s.add(o.unit),yl.has(o.kind)&&n.add(o.unit);return jd(n,s)}function Jd(i,t){const e=Gr(t),n=[];for(const s of[.25,.5,.75]){const o=i.a+(i.b-i.a)*s;for(const r of[1,-1]){const a=r>0?e.t1+.05:e.t0-.05,c=e.axis==="x"?o:a,l=e.axis==="x"?a:o;for(const h of Sl(i.floor,{x:c,z:l}))n.push(h)}}return n}function Cn(i,t){const e=new Set,n=new Set;for(const s of Jd(i,t))n.add(s.unit),yl.has(s.kind)&&e.add(s.unit);return jd(e,n)}function aM(i,t){return new Set(Jd(i,t).map(e=>e.kind))}function El(i){const t=[],e=[],n=i[0].length,s=r=>{t.push(r[0],r[1],r[2]),e.push(r[0],r[1])};for(let r=0;r+1<i.length;r++)for(let a=0;a+1<n;a++){const c=i[r][a],l=i[r][a+1],h=i[r+1][a+1],u=i[r+1][a];s(c),s(l),s(h),s(c),s(h),s(u)}const o=new Le;return o.setAttribute("position",new te(t,3)),o.setAttribute("uv",new te(e,2)),o.computeVertexNormals(),o}function cM(i,t,e,n,s,o,r){const a=[],c=[];for(let l=0;l<=r;l++){const h=i+(t-i)*l/r;a.push([h,e,n]),c.push([h,s,o])}return El([a,c])}function lM(i,t,e,n,s,o,r){const a=[],c=[],l=Math.min(.05,s*.4);for(let h=0;h<=r;h++){const u=i+(t-i)*h/r,d=((u-i)/o%1+1)%1,f=e-s+l*(1-Math.sin(Math.PI*d));a.push([u,e,n]),c.push([u,f,n])}return El([a,c])}function Mu(i,t,e,n,s,o,r,a,c){const l=[],h=[];for(let u=0;u<=c;u++){const d=i+(t-i)*u/c,f=s+o*Math.sin(2*Math.PI*(d-i)/r+a);l.push([d,e,f]),h.push([d,n,f])}return El([l,h])}function $d(i,t,e,n,s,o){const r=Math.hypot(hu,uu),a=Math.atan2(uu,hu),c=Dt(D(-s-du,-.035,0,s+du,0,r),0,0,0,0,a,0);i.add(Fn(c,t,e,n),"whiteStone",o)}function Fr(i,t,e,n,s,o,r,a,c){const l=c+fu,h=(m,p,M,v)=>{i.add(Fn(D(r*m,M,c,r*p,v,l),t,e,n),"whitePaint",a)};h(0,jn,0,o),h(s-jn,s,0,o),h(jn,s-jn,0,ur),h(jn,s-jn,o-ur,o);const u=o/2;h(jn,s-jn,u-.04,u+.04);const d=s-2*jn-.02;if(d<=.05)return;const f=D(-d/2,-.004,-.016,d/2,.004,.016),g=[],x=[[ur+.015,u-.055],[u+.055,o-ur-.015]];for(const[m,p]of x){if(p-m<.03)continue;const M=Math.max(1,Math.round((p-m)/Zv));for(let v=0;v<=M;v++){const _=m+(p-m)*v/M,T=r*(jn+.01+d/2);g.push(Kd(t,e,n,void 0,T,_,c+fu/2,Yd))}}g.length&&i.instances(f,"whitePaint",g,a)}function Qd(i,t,e,n){const s=Rn(e),o=qs(s),r={part:"shutter",floor:t.floor,unit:Cn(t,e)},a=(t.b-t.a)/2,c=t.head-t.sill-.02,l=t.sill+.01,h=n===void 0?kc:n;Fr(i,o,t.a,l,a,c,o.xSign,r,h),Fr(i,o,t.b,l,a,c,-o.xSign,r,h)}function yu(i,t,e){const n=Rn(e),s=qs(n),o=n.s,r={part:"shutter",floor:t.floor,unit:Cn(t,e)},a=(t.b-t.a)/2,c=t.head-t.sill-.02,l=t.sill+.01,h=Zn.filter(g=>g.wall===e.id&&g!==t),u=Math.max(o.l0,...h.filter(g=>g.b<=t.a+on).map(g=>g.b)),d=Math.min(o.l1,...h.filter(g=>g.a>=t.b-on).map(g=>g.a)),f=Math.max(.45,a+.02);t.a-u>=f&&Fr(i,s,t.a,l,a,c,-s.xSign,r,kc),d-t.b>=f&&Fr(i,s,t.b,l,a,c,s.xSign,r,kc)}function hM(i,t,e,n){const s=Rn(e),o=qs(s),r=s.s,a=r.t1-r.t0,c=Math.max(.005,Math.min(Xd,a-Ur-.005)),l=Cn(t,e),h={part:"window",floor:t.floor,unit:l},u={part:"glass",floor:t.floor,unit:l},d=(t.b-t.a)/2,f=t.head-t.sill,g=(t.a+t.b)/2,x=.01,m=-c,p=-c-Ur,M=(m+p)/2,v=-d+x,_=d-x,T=x,b=f-x;for(const[E,C,y,S]of[[v,T,v+Wn,b],[_-Wn,T,_,b],[v,b-Wn,_,b],[v,T,_,T+Wn],[-hr/2,T+Wn,hr/2,b-Wn]])i.add(Fn(D(E,C,p,y,S,m),o,g,t.sill),"whitePaint",h);for(const[E,C]of[[v+Wn,-hr/2],[hr/2,_-Wn]]){const y=T+Wn,S=b-Wn,z=M-lu/2,F=M+lu/2;for(const[G,U,O,Y]of[[E,y,E+Ti,S],[C-Ti,y,C,S],[E,S-Ti,C,S],[E,y,C,y+Ti]])i.add(Fn(D(G,U,z,O,Y,F),o,g,t.sill),"whitePaint",h);const N=M-Nr/2;i.add(Fn(D(E+Ti,y+Ti,N,C-Ti,S-Ti,N+Nr),o,g,t.sill),"glass",u,{cast:!1})}n||$d(i,o,g,t.sill,d,{part:"sill",floor:t.floor,unit:l})}function uM(i,t,e){const n=Rn(e),s=qs(n),o=n.s,r=o.t1-o.t0,a=Math.max(.005,Math.min(Xd,r-Ur-.005)),c=Cn(t,e),l={part:"window",floor:t.floor,unit:c},h={part:"glass",floor:t.floor,unit:c},u=t.id==="a4-slider"?"darkGlass":"glass",d=(t.b-t.a)/2,f=t.head-t.sill,g=(t.a+t.b)/2,x=.01,m=Wn,p=-a,M=-a-Ur,v=-d+x,_=d-x,T=x,b=f-x;for(const[at,et,vt,Lt]of[[v,T,v+m,b],[_-m,T,_,b],[v,b-m,_,b],[v,T,_,T+m]])i.add(Fn(D(at,et,M,vt,Lt,p),s,g,t.sill),"whitePaint",l);const E=v+m,C=_-m,S=(C-E)/2+.02,z=T+m-.01,F=b-m+.01,N=.05,G=(at,et,vt)=>{const Lt=at-S/2,Xt=at+S/2;for(const[Zt,nt,ct,wt]of[[Lt,z,Lt+N,F],[Xt-N,z,Xt,F],[Lt,F-N,Xt,F],[Lt,z,Xt,z+N]])i.add(Fn(D(Zt,nt,et,ct,wt,vt),s,g,t.sill),"whitePaint",l);const Yt=(et+vt)/2-Nr/2;i.add(Fn(D(Lt+N,z+N,Yt,Xt-N,F-N,Yt+Nr),s,g,t.sill),u,h,{cast:!1})},U=p-mu,O=p,Y=M,Z=p-mu;if(t.id==="a1-slider"){G(E+S/2,U,O),G(E+S/2,Y,Z);const at=E+S-.05,et=(z+F)/2;i.add(Fn(D(at-.015,et-.15,Y-.025,at+.015,et+.15,Y),s,g,t.sill),"chrome",l)}else G(E+S/2,U,O),G(C-S/2,Y,Z)}function dM(i,t,e){const n=Rn(e),s=n.s,o={part:"curtain",floor:t.floor,unit:Cn(t,e)},r=n.d>0?s.t0:s.t1,a=n.d>0?-1:1,{x0:c,x1:l,yTop:h,yBot:u}=eM,d=l-c,f=he(0,-d/2,0,d/2,.012,.012,8);i.add(Dt(f,(c+l)/2,h,r+a*.07,0,0,Math.PI/2),"chrome",o);for(const g of[c+.05,l-.05])i.add(D(g-.015,h-.02,Math.min(r,r+a*.07),g+.015,h+.02,Math.max(r,r+a*.07)),"darkMetal",o);i.add(Mu(c,l,h,u,r+a*.03,.025,.16,0,120),"curtain",o,{cast:!1}),i.add(Mu(c,l,h,u,r+a*.09,.025,.21,1.3,120),"curtainPeach",o,{cast:!1})}function fM(i,t,e){const n=Gr(e),s={part:"door",floor:t.floor,unit:Cn(t,e)},o=n.t0,r=n.t1,a=(o+r)/2;i.add(Be(n,t.a,t.sill,o,t.a+Ri,t.head,r),"darkWood",s),i.add(Be(n,t.b-Ri,t.sill,o,t.b,t.head,r),"darkWood",s),i.add(Be(n,t.a+Ri,t.head-Ri,o,t.b-Ri,t.head,r),"darkWood",s);for(const v of[1,-1]){const _=v>0?r:o,T=Math.min(_,_+v*pu),b=Math.max(_,_+v*pu);i.add(Be(n,t.a-Yi,t.sill,T,t.a,t.head+Yi,b),"darkWood",s),i.add(Be(n,t.b,t.sill,T,t.b+Yi,t.head+Yi,b),"darkWood",s),i.add(Be(n,t.a-Yi,t.head,T,t.b+Yi,t.head+Yi,b),"darkWood",s)}const c=sM.has(t.id),l=c?t.b-Ri:t.a+Ri,h=c?-1:1,u=Kv;let d;n.axis==="x"?d=Math.atan2(-(c?-1:1)*Math.sin(u),h*Math.cos(u)):d=Math.atan2(-h*Math.cos(u),-Math.sin(u));const f=n.axis==="x"?l:a,g=n.axis==="x"?a:l,x=t.sill+.015,m=t.b-t.a-2*Ri-.02,p=t.head-t.sill-.03,M=(v,_)=>i.add(Dt(v,f,x,g,d),_,s);M(D(0,0,-Ai/2,m,p,Ai/2),"darkWood"),M(D(m*.12,p*.1,Ai/2,m*.88,p*.9,Ai/2+.008),"darkWood"),M(D(m*.12,p*.1,-Ai/2-.008,m*.88,p*.9,-Ai/2),"darkWood");for(const v of[1,-1]){const _=v*(Ai/2),T=v*(Ai/2+.045),b=Math.min(_,T),E=Math.max(_,T);M(D(m-.1,.95,b,m-.06,1.05,E),"chrome"),M(D(m-.22,1,b,m-.1,1.04,E),"chrome")}}function pM(i,t,e){const n=Rn(e),s=n.s,o=s.t1-s.t0,r=Math.max(.01,Math.min(.05,o-Bc-.01)),a=Cn(t,e),c={part:"door",floor:t.floor,unit:a},l={part:"glass",floor:t.floor,unit:a},h=.05;i.add(Be(s,t.a,t.sill,s.t0,t.a+h,t.head,s.t1),"whitePaint",c),i.add(Be(s,t.b-h,t.sill,s.t0,t.b,t.head,s.t1),"whitePaint",c),i.add(Be(s,t.a+h,t.head-h,s.t0,t.b-h,t.head,s.t1),"whitePaint",c);const u=n.fo-n.d*r,d=n.fo-n.d*(r+Bc),f=Math.min(u,d),g=Math.max(u,d),x=t.a+.02,m=t.b-.02,p=t.sill+.01,M=t.head-.02;i.add(Zd(s,x,p,f,m,M,g,.008),"whitePaint",c);const v=(x+m)/2;for(const T of[.22,.5,.78]){const b=p+(M-p)*T;i.add(Be(s,v-dr/2,b-dr/2,f-.004,v+dr/2,b+dr/2,g+.004),"darkGlass",l,{cast:!1})}const _=m-.07;for(const[T,b]of[[f-.045,f],[g,g+.045]])i.add(Be(s,_-.025,t.sill+.97,T,_+.025,t.sill+1.05,b),"chrome",c),i.add(Be(s,_-.13,t.sill+1,T,_-.025,t.sill+1.04,b),"chrome",c);i.add(Be(s,t.a,t.sill-.02,s.t0-.02,t.b,t.sill+.005,s.t1+.02),"whiteStone",c)}function mM(i,t,e){const n=Rn(e),s=n.s,o=Cn(t,e),r={part:"door",floor:t.floor,unit:o},a={part:"glass",floor:t.floor,unit:o},c=.06;i.add(Be(s,t.a,t.sill,s.t0,t.a+c,t.head,s.t1),"greyMetal",r),i.add(Be(s,t.b-c,t.sill,s.t0,t.b,t.head,s.t1),"greyMetal",r),i.add(Be(s,t.a+c,t.head-c,s.t0,t.b-c,t.head,s.t1),"greyMetal",r);const l=.06,h=n.fo-n.d*l,u=n.fo-n.d*(l+Bc),d=t.a+c,f=t.b-c,g=(f-d)/2,x=.01,m=t.sill+.01,p=t.head-c-.01;for(let M=0;M<2;M++){const v=M===0?d:d+g-x,_=M===0?d+g+x:f,T=M===0?0:-n.d*.003,b=Math.min(h+T,u+T),E=Math.max(h+T,u+T);i.add(Zd(s,v,m,b,_,p,E,.008),"spaceFDoor",r);const C=p-.24,y=C-.16,S=v+.08,z=_-.08,F=(S+z)/2;i.add(Be(s,S,y,b-.004,F-.025,C,E+.004),"darkGlass",a,{cast:!1}),i.add(Be(s,F+.025,y,b-.004,z,C,E+.004),"darkGlass",a,{cast:!1});const N=M===0?_-.07:v+.07,G=h+T,U=Math.min(G,G+n.d*.03),O=Math.max(G,G+n.d*.03);i.add(Be(s,N-.02,t.sill+.95,U,N+.02,t.sill+1.05,O),"chrome",r)}}function Su(i,t,e){const n=Gr(e),s=(n.t0+n.t1)/2,o=Ws.loggia.rail,r={part:"rail",floor:t.floor,unit:Cn(t,e)},a={height:o.height,key:o.key};n.axis==="x"?Dr(i,t.a,s,t.b,s,t.sill,r,a):Dr(i,s,t.a,s,t.b,t.sill,r,a)}function gM(i){const t=Ws.a4,e=t.y,n=t.rail.height,s=t.rail.key,o={part:"rail",floor:"upper",unit:Wr("upper",(t.x0+t.x1)/2,(t.z0+t.z1)/2)},r=e+n,a=new Map,c=(d,f)=>a.set(`${d.toFixed(3)}|${f.toFixed(3)}`,[d,f]),l=Math.max(2,Math.round((t.x1-t.x0)/1.1)+1);for(let d=0;d<l;d++)c(t.x0+(t.x1-t.x0)*d/(l-1),t.z0);const h=Math.max(2,Math.round((t.z1-t.z0)/1.1)+1);for(let d=0;d<h;d++){const f=t.z0+(t.z1-t.z0)*d/(h-1);c(t.x0,f),c(t.x1,f)}for(const[d,f]of a.values())i.add(D(d-fr/2,e,f-fr/2,d+fr/2,r,f+fr/2),s,o);const u=[[t.x0,t.z0-ys/2,t.x1,t.z0+ys/2],[t.x0-ys/2,t.z0,t.x0+ys/2,t.z1],[t.x1-ys/2,t.z0,t.x1+ys/2,t.z1]];for(const[d,f,g,x]of u){for(const m of[.12,.44,.76])i.add(D(d,e+m,f,g,e+m+jv,x),s,o);i.add(D(d,r-Jv,f,g,r,x),s,o)}}function xM(i){const t=Ws.eastTerrace,e=t.y,n=t.parapet.height,s=t.parapet.key,o=t.parapet.copingKey,r=Wr("upper",(t.x0+t.x1)/2,(t.z0+t.z1)/2),a={part:"rail",floor:"upper",unit:r},c={part:"column",floor:"upper",unit:r},l=$v,h=e+n,u=sn.straight,d=[{axis:"x",c:t.z0+l/2,a:t.x0,b:u.x0},{axis:"z",c:t.x1-l/2,a:t.z0,b:t.z1},{axis:"x",c:t.z1-l/2,a:t.x0,b:t.x1}];for(const v of d){const _=v.c-l/2,T=v.c+l/2;v.axis==="x"?i.add(D(v.a,e,_,v.b,h,T),s,a):i.add(D(_,e,v.a,T,h,v.b),s,a)}const f=t.columns,g=f.size/2,x=t.timberRoof,p=(v=>x.y0+(x.y1-x.y0)*(v-x.x0)/(x.x1-x.x0))(f.x+g)-.01;for(const v of f.z)i.add(D(f.x-g,h,v-g,f.x+g,p,v+g),"stucco",c);const M=(v,_,T)=>{const b=[];let E=v;const C=T.filter(([y,S])=>S>v+on&&y<_-on).sort((y,S)=>y[0]-S[0]);for(const[y,S]of C)y>E+on&&b.push([E,Math.min(y,_)]),E=Math.max(E,S);return E<_-on&&b.push([E,_]),b};for(const v of d){let _=[];if(v.axis==="z")_=f.z.map(T=>[T-g,T+g]);else{const T=v.c-l/2,b=v.c+l/2;_=f.z.filter(E=>E+g>T+on&&E-g<b-on).map(()=>[f.x-g,f.x+g])}for(const[T,b]of M(v.a,v.b,_)){const E=v.c-gu/2,C=v.c+gu/2;v.axis==="x"?i.add(D(T,h,E,b,h+xu,C),o,a):i.add(D(E,h,T,C,h+xu,b),o,a)}}}function Eu(i,t,e,n,s,o,r,a,c,l,h,u){const d=s+o*c,f=Math.min(s-o*.02,s+o*.13),g=Math.max(s-o*.02,s+o*.13);i.add(D(e,r-.02,f,n,r+.12,g),"whitePaint",t),i.add(cM(e,n,r,s,a,d,32),u,t),i.add(D(e,a-.015,d-.015,n,a+.015,d+.015),"whitePaint",t),i.add(lM(e,n,a,d,l,h,120),u,t);for(const x of[e,n])i.add(Ae([[x,r,s],[x,a,d]],.015,6),"whitePaint",t)}function _M(i){{const t=Zn.find(r=>r.id==="loggia-a"),e=an.find(r=>r.id===t.wall),n=Rn(e),s={part:"awning",floor:t.floor,unit:Cn(t,e)},o=Qv;Eu(i,s,t.a,t.b,n.fo,n.d,o.y,o.y-o.drop,o.out,o.hem,o.scallop,"awningTeal")}{const t=Zn.find(r=>r.id==="a4-slider"),e=an.find(r=>r.id===t.wall),n=Rn(e),s={part:"awning",floor:t.floor,unit:Cn(t,e)},o=tM;Eu(i,s,o.x0,o.x1,n.fo,n.d,o.yWall,o.yOut,o.out,o.hem,o.scallop,"awningGreen")}}function vM(i){const t=an.find(f=>f.id==="u-front-main"),e={wall:t.id,floor:"upper",a:pr.a,b:pr.b,sill:pr.sill,head:pr.head},n=Rn(t),s=qs(n),o=Cn(e,t),r={part:"window",floor:"upper",unit:o},a=(e.b-e.a)/2,c=e.head-e.sill,l=(e.a+e.b)/2,h=.07,u=-a,d=a;for(const[f,g,x,m]of[[u,0,u+h,c],[d-h,0,d,c],[u,c-h,d,c],[u,0,d,h],[-.025,h,.025,c-h]])i.add(Fn(D(f,g,0,x,m,.035),s,l,e.sill),"whitePaint",r);$d(i,s,l,e.sill,a,{part:"sill",floor:"upper",unit:o}),Qd(i,e,t,.04)}function MM(i){const t=an.find(f=>f.id==="g-east"),e=Rn(t),n=qs(e),s={part:"shutter",floor:"ground",unit:Wr("ground",e.s.t0-.05,oo.z)},o=oo.z,r=oo.y,a=oo.w/2,c=oo.h/2,l=.03;i.add(Fn(D(-a,-c,-.005,a,c,.005),n,o,r),"darkMetal",s);for(const[f,g,x,m]of[[-a,-c,-a+l,c],[a-l,-c,a,c],[-a,c-l,a,c],[-a,-c,a,-c+l]])i.add(Fn(D(f,g,.005,x,m,.03),n,o,r),"whitePaint",s);const h=D(-a+l,-.004,-.012,a-l,.004,.012),u=[],d=4;for(let f=0;f<d;f++){const g=-c+l+2*(c-l)*(f+.5)/d;u.push(Kd(n,o,r,void 0,0,g,.018,Yd))}i.instances(h,"whitePaint",u,s)}function yM(i){const t=an.find(l=>l.id==="u-front-main"),e=Rn(t),n=Zn.find(l=>l.id==="loggia-b"),s=Zn.find(l=>l.id==="loggia-a"),o=(n.b+s.a)/2,r={part:"plaque",floor:"upper",unit:Wr("upper",o,e.s.t1+.05)},a=Math.min(e.fo,e.fo+e.d*Ci.t),c=Math.max(e.fo,e.fo+e.d*Ci.t);i.add(D(o-Ci.w/2,Ci.y-Ci.h/2,a,o+Ci.w/2,Ci.y+Ci.h/2,c),"blueTrim",r)}function SM(i){const t=Zn.find(a=>a.id==="a3-door"),e=an.find(a=>a.id===t.wall),n=Rn(e),s={part:"lamp",floor:t.floor,unit:Cn(t,e)},o=[];for(let a=0;a<=8;a++){const c=-Math.PI/2+Math.PI*a/8;o.push([Pi.r*Math.cos(c),Pi.r*Math.sin(c)])}const r=Ue(o,12);for(const a of[t.a-Pi.off,t.b+Pi.off]){const c=Math.min(n.fo,n.fo+n.d*.07),l=Math.max(n.fo,n.fo+n.d*.07);i.add(D(c,Pi.y-.015,a-.015,l,Pi.y+.015,a+.015),"darkMetal",s);const h=n.fo+n.d*(.07+Pi.r*.6);i.add(Dt(r,h,Pi.y,a),"lamp",s)}}function EM(i){const t=new is("facade");for(const e of Zn){const n=an.find(s=>s.id===e.wall);n&&(e.kind==="window"?(hM(t,e,n,aM(e,n).has("shaft")),nM.has(e.id)?Qd(t,e,n):iM.has(e.id)&&yu(t,e,n)):e.kind==="slider"?(uM(t,e,n),e.id==="a2-slider"&&(dM(t,e,n),yu(t,e,n))):e.kind==="door"?n.kind==="int"?fM(t,e,n):pM(t,e,n):e.kind==="spaceF"?mM(t,e,n):e.kind==="arch"?e.id==="arch-a"&&Su(t,e,n):e.kind==="void"&&(e.id==="loggia-a"||e.id==="loggia-b")&&Su(t,e,n))}return vM(t),MM(t),yM(t),SM(t),_M(t),gM(t),xM(t),t.build(i)}const wM=Object.freeze(Object.defineProperty({__proto__:null,buildFacade:EM},Symbol.toStringTag,{value:"Module"})),wo=i=>Ne.find(t=>t.id===i),ka=i=>an.find(t=>t.id===i),Jn=(i,t)=>Hr.find(e=>e.room===i&&e.type===t),Ba=i=>({part:"furniture",floor:wo(i).floor,unit:wo(i).unit});function bM(i,t){const e=i.attributes.position,n=i.attributes.uv;for(let s=0;s<e.count;s++){const[o,r]=t(e.getX(s),e.getY(s),e.getZ(s));n.setXY(s,o,r)}return n.needsUpdate=!0,i}function wl(i,t,e,n,s){const o=[[0,0],[.037,0],[.037,.015],[.036,.17],[.034,.2],[.02,.235],[.013,.26],[.013,.3],[.016,.305],[.016,.315],[.012,.318],[0,.318]];i.add(Dt(Ue(o,14),e,n,s),"darkGlass",t),i.add(he(e,n+.26,s,n+.318,.017,.017,10),"darkWood",t)}function ks(i,t,e,n,s){const o=[[0,0],[.032,0],[.032,.004],[.008,.01],[.006,.075],[.01,.085],[.03,.105],[.038,.135],[.039,.165],[.036,.185],[.034,.185]];i.add(Dt(Ue(o,12),e,n,s),"glass",t);const r=[[0,.088],[.024,.088],[.033,.115],[.035,.138],[0,.138]];i.add(Dt(Ue(r,12),e,n,s),"darkWood",t)}function wu(i,t,e,n,s){const o=[[0,0],[.085,0],[.095,.003],[.112,.014],[.114,.018],[.108,.02],[.09,.01],[0,.007]];i.add(Dt(Ue(o,18),e,n,s),"whiteStone",t)}function TM(i,t,e,n,s){const o=[[0,0],[.12,0],[.145,.04],[.155,.1],[.15,.105],[.14,.1],[.13,.045],[0,.015]];i.add(Dt(Ue(o,14),e,n,s),"wood",t);for(const[a,c]of[[.03,.148],[.065,.153],[.095,.15]]){const l=[];for(let h=0;h<=8;h++){const u=h/8*Math.PI*2;l.push([e+c*Math.cos(u),n+a,s+c*Math.sin(u)])}i.add(Ae(l,.005,4),"wood",t)}const r=[[0,0],[.028,.004],[.042,.018],[.046,.036],[.04,.056],[.024,.07],[0,.076]];for(const[a,c,l]of[[-.05,.02,-.03],[.04,.02,-.05],[.01,.03,.05]])i.add(Dt(Ue(r,10),e+a,n+c,s+l),"wood",t)}function tf(i,t,e,n,s,o,r){i.add(Gt(e,r,n,s,r+.018,o,.006),"wood",t);const a=(e+s)/2,c=(n+o)/2,l=[[0,0],[.018,.002],[.022,.012],[.018,.022],[0,.024]];i.add(Dt(Ue(l,8),a-.05,r+.018,c-.03),"whiteStone",t),i.add(Dt(Ue(l,8),a+.02,r+.018,c+.04),"whiteStone",t),i.add(Dt(Ue(l,8),a+.06,r+.018,c-.05),"whiteStone",t),i.add(Gt(a-.09,r+.018,c+.03,a-.01,r+.026,c+.05,.003),"yellowFabric",t),i.add(Gt(a+.01,r+.018,c-.07,a+.09,r+.026,c-.05,.003),"yellowFabric",t)}function mr(i,t,e,n,s){i.add(D(e,s,n,e+.13,s+.004,n+.012),"chrome",t),i.add(D(e+.13,s,n+.001,e+.19,s+.003,n+.011),"chrome",t)}function bu(i,t,e){const n=[];for(let s=0;s<=4;s++){const o=s/4,r=.5+o*4.8,a=.05*(1-.7*o);n.push([i+e*a*Math.cos(r),t+a*Math.sin(r),0])}return Ae(n,.008,4)}function In(i,t,e,n,s,o){const r=[];r.push([Gt(-.21,.42,-.2,.21,.48,.22,.025),"greyFabric"]),r.push([D(-.22,.37,.17,.22,.42,.21),"darkMetal"]),r.push([D(-.22,.37,-.21,.22,.42,-.17),"darkMetal"]),r.push([D(-.22,.37,-.17,-.18,.42,.17),"darkMetal"]),r.push([D(.18,.37,-.17,.22,.42,.17),"darkMetal"]);const a=c=>Dt(c,0,.46,-.2,0,-.1,0);r.push([a(Gt(-.19,.02,-.022,.19,.4,.022,.015)),"greyFabric"]),r.push([a(Ae([[-.2,0,0],[-.2,.42,0]],.012,5)),"darkMetal"]),r.push([a(Ae([[.2,0,0],[.2,.42,0]],.012,5)),"darkMetal"]),r.push([a(Ae([[-.2,.4,0],[0,.45,0],[.2,.4,0]],.012,5)),"darkMetal"]),r.push([a(bu(-.11,.47,1)),"darkMetal"]),r.push([a(bu(.11,.47,-1)),"darkMetal"]);for(const c of[1,-1])r.push([Ae([[.2*c,.86,-.23],[.24*c,.7,-.02],[.24*c,.56,.12],[.21*c,.46,.19]],.013,5),"darkMetal"]),r.push([Ae([[.19*c,.4,.18],[.225*c,.18,.23],[.24*c,.06,.26],[.24*c,.012,.26]],.014,5),"darkMetal"]),r.push([Ae([[.19*c,.4,-.18],[.225*c,.18,-.23],[.24*c,.06,-.26],[.24*c,.012,-.26]],.014,5),"darkMetal"]),r.push([he(.24*c,0,.26,.03,.02,.016,8),"darkMetal"]),r.push([he(.24*c,0,-.26,.03,.02,.016,8),"darkMetal"]);for(const[c,l]of r)i.add(Dt(c,e,s,n,o),l,t)}function Ss(i,t,e,n,s,o){const r=[];r.push([Gt(-.22,.42,-.21,.22,.5,.23,.03),"whiteLeather"]),r.push([Dt(Gt(-.21,0,-.035,.21,.34,.035,.03),0,.47,-.19,0,-.06,0),"whiteLeather"]),r.push([Dt(Gt(-.2,0,-.03,.2,.3,.03,.03),0,.79,-.215,0,-.22,0),"whiteLeather"]);for(const a of[1,-1])r.push([Ae([[.18*a,.44,.19],[.21*a,.2,.24],[.23*a,.06,.27],[.23*a,.012,.27]],.012,6),"chrome"]),r.push([Ae([[.18*a,.44,-.18],[.21*a,.2,-.23],[.23*a,.06,-.26],[.23*a,.012,-.26]],.012,6),"chrome"]),r.push([Ae([[.19*a,.4,.19],[.2*a,.35,0],[.19*a,.4,-.18]],.01,5),"chrome"]),r.push([he(.23*a,0,.27,.03,.017,.014,8),"chrome"]),r.push([he(.23*a,0,-.26,.03,.017,.014,8),"chrome"]);for(const[a,c]of r)i.add(Dt(a,e,s,n,o),c,t)}function ef(i,t,e,n){const s=n+.74;i.add(Gt(e.x0,s-.01,e.z0,e.x1,s,e.z1,.004),"tableGlass",t);const o=s-.08,r=s-.01,a=.03,c=.06;i.add(D(e.x0+a,o,e.z0+a,e.x0+a+c,r,e.z1-a),"darkMetal",t),i.add(D(e.x1-a-c,o,e.z0+a,e.x1-a,r,e.z1-a),"darkMetal",t),i.add(D(e.x0+a+c,o,e.z0+a,e.x1-a-c,r,e.z0+a+c),"darkMetal",t),i.add(D(e.x0+a+c,o,e.z1-a-c,e.x1-a-c,r,e.z1-a),"darkMetal",t);for(const u of[1/3,2/3]){const d=e.x0+(e.x1-e.x0)*u;i.add(D(d-.0125,s-.06,e.z0+.06,d+.0125,s-.03,e.z1-.06),"whitePaint",t)}const l=.07,h=.08;for(const[u,d]of[[e.x0+h,e.z0+h],[e.x1-h-l,e.z0+h],[e.x0+h,e.z1-h-l],[e.x1-h-l,e.z1-h-l]])i.add(Gt(u,n,d,u+l,o,d+l,.01),"darkMetal",t)}function AM(i,t,e,n){const s=n+.74;i.add(Gt(e.x0,s-.06,e.z0,e.x1,s,e.z1,.015),"whitePaint",t);const o=.12,r=.06;for(const[a,c]of[[e.x0+r,e.z0+r],[e.x1-r-o,e.z0+r],[e.x0+r,e.z1-r-o],[e.x1-r-o,e.z1-r-o]])i.add(Gt(a,n,c,a+o,s-.06,c+o,.01),"whitePaint",t)}function RM(i,t,e,n,s){i.add(he(e,s,n,s+.03,.42,.4,24),"darkMetal",t);const o=[];for(let a=0;a<=8;a++){const c=a/8*Math.PI*2;o.push([e+.38*Math.cos(c),s+.052,n+.38*Math.sin(c)])}i.add(Ae(o,.022,5),"darkMetal",t),i.add(Ae([[e+.38,s+.05,n],[e+.5,s+.74,n],[e+.32,s+1.59,n],[e,s+1.9,n]],.024,6),"darkMetal",t),i.add(he(e,s+1.36,n,s+1.9,.008,.008,6),"darkMetal",t);const r=[[.62,.08],[.72,.19],[.86,.26],[1.04,.29],[1.22,.25],[1.34,.15],[1.4,.05]];for(const[a,c]of[[.72,.19],[.86,.26],[1.04,.29],[1.22,.25],[1.34,.15]]){const l=[];for(let h=0;h<8;h++){const u=.7+(Math.PI*2-1.4)*h/7;l.push([e+c*Math.cos(u),s+a,n+c*Math.sin(u)])}i.add(Ae(l,.01,4),"darkWood",t)}for(const a of[1,1.9,2.8,3.6,4.5,5.4]){const c=r.map(([l,h])=>[e+h*Math.cos(a),s+l,n+h*Math.sin(a)]);i.add(Ae(c,.01,4),"darkWood",t)}i.add(Gt(e-.18,s+.64,n-.18,e+.18,s+.76,n+.18,.05),"sofaFabric",t),i.add(Dt(Gt(-.16,0,-.17,.02,.4,.17,.05),e-.14,s+.74,n,0,0,.3),"sofaFabric",t)}function CM(i,t){const e=wo("a1-terrace").floorY,n=Jn("a1-terrace","diningTable6");ef(i,t,n,e);const s=e+.74,o=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2;In(i,t,n.x0+.45,n.z0-.23,e,0),In(i,t,n.x0+1.25,n.z0-.23,e,0),In(i,t,n.x0+.35,n.z1+.23,e,Math.PI),In(i,t,n.x0+1.05,n.z1+.23,e,Math.PI),In(i,t,n.x0-.23,r,e,Math.PI/2),In(i,t,n.x1+.2,r-.03,e,-Math.PI/2),wl(i,t,n.x0+.4,s,n.z0+.35),ks(i,t,n.x0+1.15,s,n.z0+.25),ks(i,t,n.x0+1.35,s,n.z0+.7),TM(i,t,n.x0+.65,s,n.z0+.78),wu(i,t,n.x1-.2,s,n.z0+.2),wu(i,t,o+.05,s,n.z1-.15),tf(i,t,n.x0+.8,n.z0+.32,n.x0+1.12,n.z0+.6,s),mr(i,t,n.x0+1.18,n.z0+.14,s),mr(i,t,n.x0+1.18,n.z0+.18,s),mr(i,t,n.x1-.65,n.z1-.21,s),mr(i,t,n.x1-.65,n.z1-.17,s)}function PM(i,t){const e=wo("a2-living"),n=e.floorY,s=ka("u-a2-bath-west").x0,o=ka("u-beds-east-n").x1,r=ka("u-loggia-back").z1,a=Jn("a2-living","fridge"),c=Jn("a2-living","sink"),l=Jn("a2-living","stove"),h=Jn("a2-living","cabinet"),u=.86;i.add(Gt(a.x0,n,a.z0,s,n+1.9,a.z1,.02),"whitePaint",t),i.add(D(a.x0-.005,n+.92,a.z0+.02,a.x0,n+.94,a.z1-.02),"darkMetal",t),i.add(D(a.x0-.04,n+1,a.z1-.08,a.x0-.005,n+1.5,a.z1-.05),"chrome",t),i.add(D(a.x0-.04,n+.2,a.z1-.08,a.x0-.005,n+.7,a.z1-.05),"chrome",t),i.add(Gt(c.x0,n,c.z0,s,n+u,c.z1,.015),"whitePaint",t);const d=(c.z0+c.z1)/2;i.add(D(c.x0-.005,n+.04,d-.01,c.x0,n+u-.04,d+.01),"darkMetal",t),i.add(D(c.x0-.035,n+.66,c.z0+.1,c.x0-.005,n+.69,c.z1-.1),"chrome",t),i.add(Gt(l.x0,n,l.z0,s,n+u,l.z1,.015),"whitePaint",t),i.add(D(l.x0-.01,n+.08,l.z0+.04,l.x0,n+.7,l.z1-.04),"darkGlass",t),i.add(D(l.x0-.045,n+.72,l.z0+.09,l.x0-.01,n+.75,l.z1-.09),"chrome",t),i.add(Gt(h.x0,n,h.z0,s,n+u,h.z1,.015),"whitePaint",t);const f=(h.z0+h.z1)/2;i.add(D(h.x0-.005,n+.04,f-.01,h.x0,n+u-.04,f+.01),"darkMetal",t),i.add(D(h.x0-.035,n+.64,h.z0+.07,h.x0-.005,n+.67,f-.03),"chrome",t),i.add(D(h.x0-.035,n+.64,f+.03,h.x0-.005,n+.67,h.z1-.07),"chrome",t);const g=Math.min(c.x0,l.x0,h.x0)-.02,x=c.z0-.02,m=h.z1;i.add(D(g,n+u,x,s,n+.9,m),"wood",t);const p=(c.x0+s)/2,M=(c.z0+c.z1)/2;i.add(D(p-.22,n+.9,M-.19,p+.22,n+.912,M+.19),"chrome",t),i.add(D(p-.2,n+.8,M-.17,p+.2,n+.9,M+.17),"darkMetal",t);const v=s-.06;i.add(he(v,n+.9,M,n+1.18,.013,.013,8),"chrome",t),i.add(Ae([[v,n+1.14,M],[v-.04,n+1.2,M],[v-.14,n+1.18,M],[v-.18,n+1.1,M]],.011,6),"chrome",t),i.add(D(l.x0-.02,n+.9,l.z0-.02,s,n+.92,l.z1+.02),"darkGlass",t);for(const[K,mt]of[[l.x0+.17,l.z0+.15],[l.x0+.51,l.z0+.15],[l.x0+.17,l.z0+.48],[l.x0+.51,l.z0+.48]])i.add(he(K,n+.92,mt,n+.925,.065,.065,12),"darkMetal",t);i.add(D(s-.4,n+1.45,x,s,n+2.1,m),"whitePaint",t);for(const K of[x+.66,x+1.34])i.add(D(s-.405,n+1.47,K-.01,s-.4,n+2.08,K+.01),"darkMetal",t);for(const K of[x+.33,x+1,x+1.67])i.add(D(s-.44,n+1.48,K-.1,s-.405,n+1.51,K+.1),"chrome",t);const _=Jn("a2-living","diningTable6");AM(i,t,_,n);const T=n+.74,b=(_.x0+_.x1)/2,E=(_.z0+_.z1)/2;Ss(i,t,_.x0-.23,E-.525,n,Math.PI/2),Ss(i,t,_.x0-.23,E+.075,n,Math.PI/2),Ss(i,t,_.x1+.23,E-.525,n,-Math.PI/2),Ss(i,t,_.x1+.23,E+.075,n,-Math.PI/2),Ss(i,t,b,_.z0-.23,n,0),Ss(i,t,b,_.z1+.23,n,Math.PI);const C=(K,mt,ht,Ct)=>i.add(Gt(K,T,mt,ht,T+.005,Ct,.002),"greyFabric",t);C(_.x0+.02,E-.625,_.x0+.32,E-.425),C(_.x0+.02,E-.025,_.x0+.32,E+.175),C(_.x1-.32,E-.625,_.x1-.02,E-.425),C(_.x1-.32,E-.025,_.x1-.02,E+.175),C(b-.15,_.z0+.02,b+.15,_.z0+.19),C(b-.15,_.z1-.19,b+.15,_.z1-.02),i.add(Gt(b-.16,T,E-.35,b+.16,T+.02,E-.05,.008),"wood",t),wl(i,t,b-.07,T+.02,E-.25),ks(i,t,b+.07,T+.02,E-.27),ks(i,t,b+.04,T+.02,E-.13);const y=Jn("a2-living","shelfUnit"),S=n+.78,z=4;i.add(D(y.x0,n,y.z0,y.x1,n+.04,y.z1),"whitePaint",t),i.add(D(y.x0,n+.375,y.z0,y.x1,n+.405,y.z1),"whitePaint",t),i.add(D(y.x0,S-.04,y.z0,y.x1,S,y.z1),"whitePaint",t),i.add(D(y.x0,n+.04,y.z0,y.x0+.02,S-.04,y.z1),"whitePaint",t),i.add(D(y.x0+.02,n+.04,y.z0,y.x1,S-.04,y.z0+.02),"whitePaint",t),i.add(D(y.x0+.02,n+.04,y.z1-.02,y.x1,S-.04,y.z1),"whitePaint",t);for(let K=1;K<z;K++){const mt=y.z0+(y.z1-y.z0)*K/z;i.add(D(y.x0+.02,n+.04,mt-.01,y.x1,S-.04,mt+.01),"whitePaint",t)}const F=y.z0+(y.z1-y.z0)*2/z+.01,N=y.z0+(y.z1-y.z0)*3/z-.01;i.add(D(y.x1,n+.405,F,y.x1+.015,S-.04,N),"whitePaint",t),i.add(D(y.x1+.015,n+.6,(F+N)/2-.02,y.x1+.035,n+.63,(F+N)/2+.02),"chrome",t);const G=y.z0+(y.z1-y.z0)*3/z+.02;i.add(Gt(y.x0+.06,n+.04,G,y.x1-.03,n+.34,y.z1-.04,.01),"darkWood",t);const U=(y.x0+y.x1)/2;i.add(Dt(Ue([[0,0],[.06,0],[.1,.02],[.12,.05],[.115,.055],[.095,.03],[0,.015]],14),U,S,y.z0+.2),"wood",t);const O=[[0,0],[.025,0],[.03,.005],[.032,.045],[.028,.045],[.026,.008],[0,.006]];for(const[K,mt]of[[0,.5],[0,.6],[-.07,.55]])i.add(Dt(Ue(O,10),U+K,S,y.z0+mt),"whiteStone",t);const Y=U,Z=y.z1-.2;i.add(he(Y,S,Z,S+.03,.032,.032,10),"darkWood",t),i.add(he(Y,S+.12,Z,S+.15,.032,.032,10),"darkWood",t);const at=[[.028,0],[.016,.02],[.001,.045]];i.add(Dt(Ue(at,10),Y,S+.03,Z),"glass",t),i.add(Dt(Ue(at,10),Y,S+.12,Z,0,0,Math.PI),"glass",t),i.add(D(Y-.03,S+.03,Z-.004,Y-.026,S+.12,Z+.004),"darkWood",t),i.add(D(Y+.026,S+.03,Z-.004,Y+.03,S+.12,Z+.004),"darkWood",t);const et=Jn("a2-living","sofa3"),vt=.28;i.add(Gt(et.x0+.02,n,et.z0+.02,et.x1-.02,n+.34,et.z1-.02,.04),"sofaFabric",t);const Lt=et.x0+vt,Yt=(et.x1-vt-Lt-.04)/3;for(let K=0;K<3;K++){const mt=Lt+K*(Yt+.02);i.add(Gt(mt,n+.3,et.z0+.07,mt+Yt,n+.42,et.z1-.24,.03),"sofaFabric",t)}i.add(Gt(et.x0,n+.34,et.z1-.22,et.x1,n+.96,et.z1,.05),"sofaFabric",t);for(let K=0;K<3;K++){const mt=Lt+Yt/2+K*(Yt+.02);i.add(Dt(Gt(-Yt/2+.01,0,-.05,Yt/2-.01,.44,.05,.04),mt,n+.4,et.z1-.26,0,.12,0),"sofaFabric",t)}i.add(Gt(et.x0,n,et.z0,et.x0+vt,n+.68,et.z1,.06),"sofaFabric",t),i.add(Gt(et.x1-vt,n,et.z0,et.x1,n+.68,et.z1,.06),"sofaFabric",t);const Zt=Dt(Gt(-.19,-.19,-.055,.19,.19,.055,.06),0,0,0,0,0,Math.PI/4);i.add(Dt(Zt,et.x0+vt+.16,n+.58,et.z1-.34,.35,.28,0),"yellowFabric",t),i.add(Dt(Zt,et.x1-vt-.16,n+.58,et.z1-.34,-.35,.28,0),"yellowFabric",t);const nt=(y.z0+y.z1)/2,ct=5.05,wt=1.45,Ut=.62,Rt=nt-wt/2,I=nt+wt/2,st=ct-Ut/2,A=ct+Ut/2,k=D(o,st,Rt,o+.025,A,I);bM(k,(K,mt,ht)=>[(ht-Rt)/wt,(mt-st)/Ut]),i.add(k,"painting",t);const B=.025,X=.045;i.add(D(o,A,Rt-B,o+X,A+B,I+B),"whitePaint",t),i.add(D(o,st-B,Rt-B,o+X,st,I+B),"whitePaint",t),i.add(D(o,st,Rt-B,o+X,A,Rt),"whitePaint",t),i.add(D(o,st,I,o+X,A,I+B),"whitePaint",t);const W=Jn("a2-living","tv"),it=(W.x0+W.x1)/2,$=4.75,ot=.57,ut=ot*9/16;i.add(D(it-.12,$-.09,r,it+.12,$+.09,r+.02),"darkMetal",t),i.add(D(it-.06,$-.04,r+.02,it+.06,$+.04,W.z0+.05),"darkMetal",t),i.add(D(W.x0,$-ut/2-.015,W.z0+.05,W.x1,$+ut/2+.015,W.z1),"darkMetal",t),i.add(D(it-ot/2,$-ut/2,W.z1,it+ot/2,$+ut/2,W.z1+.008),"screen",t);const Et=5.35,P=.62;i.add(Gt(it-P/2,Et-.13,r,it+P/2,Et+.13,r+.24,.03),"whitePaint",t),i.add(D(it-P/2+.03,Et-.135,r+.12,it+P/2-.03,Et-.125,r+.22),"darkMetal",t);const w=8.6,H=5.2,J=e.ceilingY;i.add(he(w,J-.06,H,J,.2,.14,20),"lamp",t),i.add(he(w,J-.012,H,J,.205,.205,20),"darkMetal",t);const rt=e.z1-.12;i.add(Dt(Ue([[0,0],[.1,0],[.1,.012],[.075,.024],[.045,.015],[0,.008]],18),o,5.2,rt,0,0,-Math.PI/2),"plaster",t)}function zM(i,t){const e=wo("a2-loggia").floorY,n=Jn("a2-loggia","diningTable6");ef(i,t,n,e);const s=e+.74,o=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2;In(i,t,o-.4,n.z0-.19,e,0),In(i,t,o+.4,n.z0-.19,e,0),In(i,t,o-.4,n.z1+.19,e,Math.PI),In(i,t,o+.4,n.z1+.19,e,Math.PI),In(i,t,n.x0-.14,r,e,Math.PI/2),In(i,t,n.x1+.08,r,e,-Math.PI/2),wl(i,t,n.x0+.55,s,r-.1),ks(i,t,n.x0+.95,s,r-.25),ks(i,t,n.x0+.85,s,r+.22),tf(i,t,n.x0+.25,r+.05,n.x0+.65,r+.35,s),RM(i,t,4.8,1.1,e)}function LM(i){const t=new is("furniture");return CM(t,Ba("a1-terrace")),PM(t,Ba("a2-living")),zM(t,Ba("a2-loggia")),t.build(i)}const DM=Object.freeze(Object.defineProperty({__proto__:null,buildFurniture:LM},Symbol.toStringTag,{value:"Module"})),nf=new Set(["a1-terrace","a2-living","a2-loggia"]),IM=["a1-living-win","a3-living-win"],UM={"+z":0,"+x":Math.PI/2,"-x":-Math.PI/2,"-z":Math.PI};function sf(i){const t=i.face||"+z",e=t==="+x"||t==="-x";return{w:e?i.z1-i.z0:i.x1-i.x0,d:e?i.x1-i.x0:i.z1-i.z0,ry:UM[t],cx:(i.x0+i.x1)/2,cz:(i.z0+i.z1)/2}}function Ar(i,t,e=0){return i.x0<t.x1-e&&i.x1>t.x0+e&&i.z0<t.z1-e&&i.z1>t.z0+e}function NM(){const i=[];for(const t of Zn){if(t.kind==="window")continue;const e=an.find(s=>s.id===t.wall);if(!e)continue;e.x1-e.x0>=e.z1-e.z0?i.push({o:t,x0:t.a,x1:t.b,z0:e.z0-.6,z1:e.z1+.6}):i.push({o:t,x0:e.x0-.6,x1:e.x1+.6,z0:t.a,z1:t.b})}return i}function FM(i,t){const e=i.x1-i.x0>=i.z1-i.z0,n=[];for(const s of Ne)if(s.floor===t.floor)if(e){if(t.a<s.x0-.01||t.b>s.x1+.01)continue;Math.abs(s.z0-i.z1)<=.5?n.push({room:s,side:1}):Math.abs(s.z1-i.z0)<=.5&&n.push({room:s,side:-1})}else{if(t.a<s.z0-.01||t.b>s.z1+.01)continue;Math.abs(s.x0-i.x1)<=.5?n.push({room:s,side:1}):Math.abs(s.x1-i.x0)<=.5&&n.push({room:s,side:-1})}return n}function OM(i,t){const e=t.w/2,n=t.d/2;for(const o of[-1,1])for(const r of[-1,1])i(D(o*(e-.1)-.035,0,r*(n-.1)-.035,o*(e-.1)+.035,.14,r*(n-.1)+.035),"darkWood");i(D(-e,.14,-n,e,.34,n),"wood"),i(D(-e,.34,-n,e,1.05,-n+.06),"wood"),i(Gt(-e+.03,.34,-n+.08,e-.03,.52,n-.03,.03),"bedLinen"),i(Gt(-e+.01,.5,-n+.62,e-.01,.62,n,.05),"bedLinen"),i(D(-e+.01,.62,-n+.62,e-.01,.68,-n+.74),"bedLinen");const s=(t.w-.2)/2;for(const o of[-1,1]){const r=o*(s/2+.02);i(Gt(r-s/2,.52,-n+.1,r+s/2,.64,-n+.46,.05),"bedLinen")}}function kM(i,t){const e=t.w/2,n=t.d/2;for(const s of[-1,1])for(const o of[-1,1])i(D(s*(e-.06)-.02,0,o*(n-.06)-.02,s*(e-.06)+.02,.08,o*(n-.06)+.02),"darkWood");i(D(-e+.02,.08,-n+.02,e-.02,.48,n-.03),"wood"),i(D(-e,.48,-n,e,.52,n),"wood"),i(D(-e+.05,.28,n-.03,e-.05,.44,n-.01),"whitePaint"),i(D(-e+.05,.12,n-.03,e-.05,.26,n-.01),"whitePaint"),i(D(-.07,.35,n-.01,.07,.37,n),"chrome"),i(D(-.07,.18,n-.01,.07,.2,n),"chrome")}function BM(i,t){const e=t.w/2,n=t.d/2,s=2.1;i(D(-e+.03,0,-n+.03,e-.03,.08,n-.03),"darkWood"),i(D(-e,.08,-n,e,s,n-.05),"wood");const o=t.w>1.2?3:2,r=.015,a=(t.w-r*(o-1))/o;for(let c=0;c<o;c++){const l=-e+c*(a+r);i(D(l,.1,n-.05,l+a,s-.04,n-.02),"wood");const h=c<o-1?l+a-.06:l+.06;i(D(h-.012,1,n-.02,h+.012,1.3,n),"chrome")}}function HM(i,t,e){const n=t.w/2,s=t.d/2,o=e.kind==="wet"?1.9:.9;i(D(-n+.03,0,-s+.03,n-.03,.08,s-.03),"darkWood"),i(D(-n,.08,-s,n,o-.04,s-.04),"whitePaint"),i(D(-n,o-.04,-s,n,o,s),e.kind==="wet"?"whiteStone":"wood");const r=t.w>1?3:2,a=.015,c=(t.w-a*(r-1))/r;for(let l=0;l<r;l++){const h=-n+l*(c+a);i(D(h,.1,s-.04,h+c,o-.06,s-.02),"wood");const u=l<r-1?h+c-.05:h+.05;i(D(u-.01,o*.45,s-.02,u+.01,o*.45+.18,s),"chrome")}}function VM(i,t){const e=t.w/2,n=t.d/2;i(D(-e+.04,0,-n+.04,e-.04,.1,n-.04),"darkWood"),i(D(-e,.1,-n,e,.82,n-.03),"whitePaint"),i(D(-e+.03,.6,n-.03,e-.03,.8,n-.01),"wood");const s=(t.w-.09)/2;for(const o of[-1,1]){const r=o<0?-e+.03:.015;i(D(r,.12,n-.03,r+s,.58,n-.01),"wood")}i(D(-.08,.68,n-.01,.08,.7,n),"chrome"),i(D(-e+.1,.33,n-.01,-e+.24,.35,n),"chrome"),i(D(e-.24,.33,n-.01,e-.1,.35,n),"chrome"),i(D(-e,.82,-n,e,.9,n),"wood")}function GM(i,t){const e=t.w/2,n=t.d/2;i(D(-e+.04,0,-n+.04,e-.04,.1,n-.04),"darkWood"),i(D(-e,.1,-n,e,.82,n-.03),"whitePaint"),i(D(-e+.03,.6,n-.03,e-.03,.8,n-.01),"wood");const s=(t.w-.09)/2;for(const h of[-1,1]){const u=h<0?-e+.03:.015;i(D(u,.12,n-.03,u+s,.58,n-.01),"wood")}i(D(-.08,.68,n-.01,.08,.7,n),"chrome");const o=Math.min(t.w-.16,.44)/2,r=-n+.06,a=r+Math.min(t.d-.16,.34),c=-o,l=o;i(D(-e,.82,-n,e,.9,r),"wood"),i(D(-e,.82,a,e,.9,n),"wood"),i(D(-e,.82,r,c,.9,a),"wood"),i(D(l,.82,r,e,.9,a),"wood"),i(D(c,.7,r,l,.72,a),"whiteStone"),i(D(c,.7,r,c+.02,.9,a),"whiteStone"),i(D(l-.02,.7,r,l,.9,a),"whiteStone"),i(D(c,.7,r,l,.9,r+.02),"whiteStone"),i(D(c,.7,a-.02,l,.9,a),"whiteStone"),i(he(0,.9,r-.02,1.12,.015,.015,8),"chrome"),i(Dt(he(0,-.08,0,.08,.012,.012,8),0,1.1,r+.06,0,Math.PI/2),"chrome")}function WM(i,t){const e=t.w/2,n=t.d/2;i(D(-e+.04,0,-n+.04,e-.04,.1,n-.04),"darkWood"),i(D(-e,.1,-n,e,.82,n-.03),"whitePaint"),i(D(-e+.05,.14,n-.03,e-.05,.56,n-.01),"darkGlass"),i(D(-e+.1,.6,n-.03,e-.1,.78,n-.01),"wood"),i(D(-.1,.5,n-.01,.1,.52,n),"chrome"),i(D(-e,.82,-n,e,.9,n),"wood");const s=Math.min(t.w/4,.12),o=Math.min(t.d/4,.12);for(const r of[-1,1])for(const a of[-1,1])i(he(r*s,.9,a*o,.915,.085,.085,10),"darkMetal")}function XM(i,t){const e=t.w/2,n=t.d/2,s=1.6;i(D(-e+.03,0,-n+.03,e-.03,.06,n-.03),"darkWood"),i(D(-e,.06,-n,e,s,n-.03),"whitePaint"),i(D(-e+.02,.08,n-.03,e-.02,.62,n-.01),"whitePaint"),i(D(-e+.02,.66,n-.03,e-.02,s-.03,n-.01),"whitePaint"),i(D(e-.1,.3,n-.01,e-.06,.5,n),"chrome"),i(D(e-.1,.9,n-.01,e-.06,1.3,n),"chrome")}function YM(i,t){const e=t.w/2,n=t.d/2;i(D(-e+.03,0,-n+.03,e-.03,.06,n-.03),"darkWood"),i(D(-e,.06,-n,e,.85,n-.03),"whitePaint"),i(D(-e,.85,-n,e,.9,n),"whiteStone"),i(Dt(he(0,-.015,0,.015,.16,.16,16),0,.45,n-.03,0,Math.PI/2),"chrome"),i(Dt(he(0,-.015,0,.015,.12,.12,16),0,.45,n-.02,0,Math.PI/2),"darkGlass"),i(D(-e+.05,.68,n-.03,e-.05,.8,n-.01),"greyMetal")}function qM(i,t){const e=t.w/2,n=t.d/2,s=Ue([[.11,0],[.1,.06],[.07,.45],[.08,.68],[.1,.72]],12);i(Dt(s,0,0,-n+.16),"whiteStone");const o=Math.min(e-.03,.26),r=Math.min(n-.06,-n+.44);i(Gt(-o,.72,-n+.04,o,.86,r,.05),"whiteStone"),i(he(0,.86,-n+.06,1.06,.014,.014,8),"chrome"),i(Dt(he(0,-.08,0,.08,.011,.011,8),0,1.04,-n+.1,0,Math.PI/2),"chrome"),i(D(-e+.05,1.15,-n,e-.05,1.85,-n+.03),"chrome"),i(D(-e+.08,1.18,-n+.03,e-.08,1.82,-n+.045),"glass")}function ZM(i,t){const e=t.w/2,n=t.d/2,s=Ue([[.14,0],[.12,.05],[.1,.3],[.13,.36]],12);i(Dt(s,0,0,-n+.2),"whiteStone");const o=Math.min(e-.02,.17);i(Gt(-o,.36,-n+.06,o,.42,n-.02,.05),"whiteStone"),i(Gt(-Math.min(e-.01,.18),.42,-n+.05,Math.min(e-.01,.18),.46,n-.04,.03),"whiteStone"),i(D(-Math.min(e-.02,.19),.46,-n,Math.min(e-.02,.19),.82,-n+.18),"whiteStone"),i(he(0,.82,-n+.09,.84,.03,.03,8),"chrome")}function KM(i,t){const e=t.w/2,n=t.d/2,s=Ue([[.13,0],[.11,.05],[.09,.28],[.12,.34]],12);i(Dt(s,0,0,-n+.18),"whiteStone");const o=Math.min(e-.02,.16);i(Gt(-o,.34,-n+.04,o,.4,n-.02,.05),"whiteStone"),i(Gt(-Math.min(e-.01,.17),.4,-n+.03,Math.min(e-.01,.17),.44,n-.04,.03),"whiteStone"),i(he(0,.44,-n+.05,.6,.013,.013,8),"chrome")}function jM(i,t,e){const n=Math.cos(i.ry),s=-Math.sin(i.ry),o=(r,a)=>a>.5?t.z1-e.z1:a<-.5?e.z0-t.z0:r>.5?t.x1-e.x1:e.x0-t.x0;return o(n,s)>=o(-n,-s)?1:-1}function JM(i,t,e,n){const s=t.w/2,o=t.d/2;i(D(-s,0,-o,s,.08,o),"whiteStone"),i(D(-s+.01,.08,o-.012,s-.01,2,o),"glass"),jM(t,e,n)>0?i(D(s-.012,.08,-o+.01,s,2,o-.012),"glass"):i(D(-s,.08,-o+.01,-s+.012,2,o-.012),"glass"),i(Dt(he(0,-t.w/2,0,t.w/2,.012,.012,8),0,2,o-.012,0,0,Math.PI/2),"chrome"),i(he(-s+.1,.08,-o+.1,2,.012,.012,8),"chrome"),i(he(-s+.1,1.98,-o+.1,2,.07,.07,12),"chrome")}function Ha(i,t,e){const n=t.w/2,s=t.d/2;for(const r of[-1,1])for(const a of[-1,1])i(D(r*(n-.1)-.025,0,a*(s-.1)-.025,r*(n-.1)+.025,.12,a*(s-.1)+.025),"darkWood");i(Gt(-n+.02,.12,-s+.02,n-.02,.4,s-.02,.03),"sofaFabric"),i(Gt(-n+.02,.4,-s+.02,n-.02,.85,-s+.2,.03),"sofaFabric");for(const r of[-1,1])i(Gt(r>0?n-.16:-n+.02,.4,-s+.02,r>0?n-.02:-n+.16,.62,s-.02,.03),"sofaFabric");const o=(t.w-.36)/e-.02;for(let r=0;r<e;r++){const a=-((t.w-.36)/2)+(r+.5)*((t.w-.36)/e);i(Gt(a-o/2,.4,-s+.22,a+o/2,.52,s-.04,.04),"sofaFabric"),i(Gt(a-o/2,.52,-s+.2,a+o/2,.8,-s+.32,.04),"sofaFabric")}}function $M(i,t){const e=t.w/2,n=t.d/2;i(D(-e,.38,-n,e,.44,n),"wood"),i(D(-e+.06,.1,-n+.06,e-.06,.14,n-.06),"wood");for(const s of[-1,1])for(const o of[-1,1])i(D(s*(e-.05)-.025,0,o*(n-.05)-.025,s*(e-.05)+.025,.38,o*(n-.05)+.025),"wood")}function QM(i,t){const e=t.w/2,n=t.d/2;i(D(-e,.72,-n,e,.78,n),"wood"),i(D(-e+.05,.64,-n+.05,e-.05,.72,n-.05),"wood");for(const s of[-1,1])for(const o of[-1,1])i(D(s*(e-.07)-.035,0,o*(n-.07)-.035,s*(e-.07)+.035,.72,o*(n-.07)+.035),"wood")}function ty(i,t){const e=t.w/2,n=t.d/2;i(D(-e+.03,0,-n+.03,e-.03,.08,n-.03),"darkWood"),i(D(-e,.08,-n,e,.7,n-.03),"whitePaint"),i(D(-e,.7,-n,e,.75,n),"wood");const s=t.w>.9?3:2,o=.015,r=(t.w-o*(s-1))/s;for(let a=0;a<s;a++){const c=-e+a*(r+o);i(D(c,.12,n-.03,c+r,.66,n-.01),"wood");const l=a<s-1?c+r-.05:c+.05;i(D(l-.01,.36,n-.01,l+.01,.42,n),"chrome")}}function ey(i,t){const e=t.w/2,n=t.d/2,s=.8;i(D(-e+.03,0,-n+.03,e-.03,.08,n-.03),"darkWood"),i(D(-e,.08,-n,e,s-.04,n-.03),"whitePaint"),i(D(-e,s-.04,-n,e,s,n),"wood");const o=Math.max(2,Math.round(t.w/.65)),r=.015,a=(t.w-r*(o-1))/o;for(let c=0;c<o;c++){const l=-e+c*(a+r);i(D(l,.12,n-.03,l+a,s-.06,n-.01),"wood");const h=c<o-1?l+a-.05:l+.05;i(D(h-.01,.4,n-.01,h+.01,.46,n),"chrome")}}function ny(i){i(D(-.21,.42,-.21,.21,.46,.21),"wood"),i(D(-.21+.02,.46,-.21+.02,.21-.02,.5,.21-.06),"sofaFabric");for(const n of[-1,1])for(const s of[-1,1])i(D(n*(.21-.05)-.02,0,s*(.21-.05)-.02,n*(.21-.05)+.02,.42,s*(.21-.05)+.02),"wood");i(D(-.21+.02,.46,-.21,-.21+.06,.92,-.21+.04),"wood"),i(D(.21-.06,.46,-.21,.21-.02,.92,-.21+.04),"wood"),i(D(-.21+.02,.6,-.21,.21-.02,.88,-.21+.03),"wood")}function iy(i,t,e,n,s){const a=Hr.filter(f=>f!==t),c=NM(),l=[],h=f=>{if(f.x0<e.x0+.02||f.x1>e.x1-.02||f.z0<e.z0+.02||f.z1>e.z1-.02)return!1;for(const g of a)if(Ar(f,g,.02))return!1;for(const g of c)if(Ar(f,g,.02))return!1;for(const g of l)if(Ar(f,g,.02))return!1;return!0},u=(f,g,x)=>{const m={x0:f-.21,x1:f+.21,z0:g-.21,z1:g+.21};return h(m)?(l.push(m),ny((M,v)=>i.add(Dt(M,f,n,g,x),v,s)),!0):!1};if(t.x1-t.x0>=t.z1-t.z0){for(const f of[-1,1]){const g=t.x0,x=t.x1,m=Math.max(1,Math.floor((x-g)/.5)),p=x-g-.2,M=f<0?t.z0-.06-.42/2:t.z1+.06+.42/2,v=f<0?0:Math.PI;for(let _=0;_<m;_++)u(g+.1+p*(_+.5)/m,M,v)}for(const f of[-1,1]){const g=f<0?t.x0-.06-.21:t.x1+.06+.21,x=f<0?Math.PI/2:-Math.PI/2,m=(t.z0+t.z1)/2,p=t.z0+.42/2,M=t.z1-.42/2;for(const v of[0,.15,-.15,.3,-.3])if(u(g,Math.min(Math.max(m+v,p),M),x))break}}else{for(const f of[-1,1]){const g=t.z0,x=t.z1,m=Math.max(1,Math.floor((x-g)/.5)),p=x-g-.2,M=f<0?t.x0-.06-.42/2:t.x1+.06+.42/2,v=f<0?Math.PI/2:-Math.PI/2;for(let _=0;_<m;_++)u(M,g+.1+p*(_+.5)/m,v)}for(const f of[-1,1]){const g=f<0?t.z0-.06-.21:t.z1+.06+.21,x=f<0?0:Math.PI,m=(t.x0+t.x1)/2,p=t.x0+.42/2,M=t.x1-.42/2;for(const v of[0,.15,-.15,.3,-.3])if(u(Math.min(Math.max(m+v,p),M),g,x))break}}}function sy(i,t){if(!t)return;const e={x0:8.72,z0:t.z0,x1:9.1,z1:t.z0+.45,face:"+z"};for(const l of Hr)if(Ar(e,l,0))return;const n=sf(e),s=t.floorY,o={part:"stove",floor:t.floor,unit:t.unit},r=(l,h)=>i.add(Dt(l,n.cx,s,n.cz,n.ry),h,o),a=n.w/2,c=n.d/2;for(const l of[-1,1])for(const h of[-1,1])r(D(l*(a-.06)-.02,0,h*(c-.06)-.02,l*(a-.06)+.02,.12,h*(c-.06)+.02),"darkMetal");r(Gt(-a,.12,-c,a,.72,c,.02),"darkMetal"),r(D(-a,.72,-c,a,.76,c),"darkMetal"),r(D(-.12,.3,c-.03,.12,.6,c-.01),"darkGlass"),r(D(-.1,.62,c-.01,.1,.64,c),"chrome"),r(he(0,.76,-c+.12,.85,.06,.06,8),"darkMetal"),r(he(0,.85,-c+.12,t.ceilingY-s,.045,.045,8),"darkMetal")}function oy(i,t){if(!t)return;const e={part:"beam",floor:"upper",unit:t.unit},n=t.ceilingY,s=n-.16;for(let o=t.x0+.45;o<=t.x1-.07+1e-9;o+=.9)i.add(D(o-.07,s,t.z0,o+.07,n,t.z1),"darkWood",e)}function Tu(i,t){const e=Math.max(8,Math.round(i/.05)),n=4,s=.02,o=Math.max(2,Math.round(i/.12)),r=[],a=[],c=(h,u)=>{const d=-i/2+i*h/e,f=t*u/n,g=s*Math.sin(2*Math.PI*o*(d+i/2)/i);return[d,f,g]};for(let h=0;h<e;h++)for(let u=0;u<n;u++){const d=c(h,u),f=c(h+1,u),g=c(h+1,u+1),x=c(h,u+1);for(const m of[d,f,g,d,g,x])r.push(m[0],m[1],m[2]),a.push(m[0]+i/2,m[1])}const l=new Le;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(a,2)),l.computeVertexNormals(),l}function ry(i,t,e,n,s){const o=e.x1-e.x0>=e.z1-e.z0,r={part:"curtain",floor:n.floor,unit:n.unit},a=n.floorY+.05,c=Math.min(t.head+.15,n.ceilingY-.05);if(!(c-a<.3))if(o){const l=s>0?e.z1+.03:e.z0-.03,h=Math.max(t.a-.1,n.x0+.02),u=Math.min(t.b+.1,n.x1-.02);if(u-h<.2)return;i.add(Dt(Tu(u-h,c-a),(h+u)/2,a,l,0),"curtain",r)}else{const l=s>0?e.x1+.03:e.x0-.03,h=Math.max(t.a-.1,n.z0+.02),u=Math.min(t.b+.1,n.z1-.02);if(u-h<.2)return;i.add(Dt(Tu(u-h,c-a),l,a,(h+u)/2,-Math.PI/2),"curtain",r)}}function ay(i){const t=new Set(IM);for(const e of Zn){if(e.kind!=="window")continue;const n=an.find(a=>a.id===e.wall);if(!n)continue;const s=FM(n,e);let o=s.find(a=>e.id.startsWith(a.room.id));if(!o&&s.length===1&&(o=s[0]),!o)continue;const r=o.room.id.includes("bed");!t.has(e.id)&&!r||ry(i,e,n,o.room,o.side)}}function cy(i){for(const t of Ne){if(t.kind!=="room"&&t.kind!=="wet"||nf.has(t.id)||t.ceilingY==null)continue;const e={part:"lamp",floor:t.floor==="upper"?"roof":"upper",unit:t.unit},n=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2,o=t.ceilingY;i.add(he(n,o-.03,s,o,.05,.05,10),"whitePaint",e),i.add(he(n,o-.38,s,o-.03,.008,.008,6),"chrome",e);const r=Ue([[.03,0],[.1,-.06],[.15,-.12],[.17,-.17],[.17,-.19],[.15,-.19]],12);i.add(Dt(r,n,o-.38,s),"lamp",e),i.add(he(n,o-.42,s,o-.38,.03,.03,8),"lamp",e)}}function ly(i){const t=new is("rooms"),e=new Map(Ne.map(n=>[n.id,n]));for(const n of Hr){if(nf.has(n.room))continue;const s=e.get(n.room);if(!s)continue;const o=sf(n),r=s.floorY,a={part:"furniture",floor:s.floor,unit:s.unit},c=(l,h)=>t.add(Dt(l,o.cx,r,o.cz,o.ry),h,a);switch(n.type){case"bed":OM(c,o);break;case"nightstand":kM(c,o);break;case"wardrobe":BM(c,o);break;case"cabinet":HM(c,o,s);break;case"counter":VM(c,o);break;case"sink":GM(c,o);break;case"stove":WM(c,o);break;case"fridge":XM(c,o);break;case"washer":YM(c,o);break;case"basin":qM(c,o);break;case"toilet":ZM(c,o);break;case"bidet":KM(c,o);break;case"shower":JM(c,o,s,n);break;case"sofa2":Ha(c,o,2);break;case"sofa3":Ha(c,o,3);break;case"armchair":Ha(c,o,1);break;case"coffeeTable":$M(c,o);break;case"diningTable":case"diningTable4":QM(c,o),iy(t,n,s,r,a);break;case"sideboard":ty(c,o);break;case"wallUnit":ey(c,o);break}}return sy(t,e.get("a1-living")),oy(t,e.get("a1-living")),ay(t),cy(t),t.build(i)}const hy=Object.freeze(Object.defineProperty({__proto__:null,buildRooms:ly},Symbol.toStringTag,{value:"Module"})),ae=i=>({part:i,floor:"site",unit:"site"});function uy(i){const t=i.attributes.position,e=new L,n=new L,s=new L,o=new L;let r=0;for(let a=0;a+2<t.count;a+=3)e.fromBufferAttribute(t,a),n.fromBufferAttribute(t,a+1),s.fromBufferAttribute(t,a+2),r+=e.dot(o.crossVectors(n,s));if(r<0){for(const c of["position","normal","uv"]){const l=i.attributes[c];if(!l)continue;const h=l.array,u=l.itemSize;for(let d=0;d+2<l.count;d+=3)for(let f=0;f<u;f++){const g=(d+1)*u+f,x=(d+2)*u+f,m=h[g];h[g]=h[x],h[x]=m}l.needsUpdate=!0}const a=i.attributes.normal;if(a)for(let c=0;c<a.count;c++)a.setXYZ(c,-a.getX(c),-a.getY(c),-a.getZ(c))}return i}function Au(i,t,e,n=5){const s=i.map(m=>m&&m.isVector3?m.clone():new L(m[0],m[1],m[2])),o=s.length-1,r=[0];for(let m=1;m<=o;m++)r.push(r[m-1]+s[m].distanceTo(s[m-1]));const a=[],c=new L,l=new L,h=new L,u=new L;for(let m=0;m<=o;m++){const p=s[Math.max(0,m-1)],M=s[Math.min(o,m+1)];c.subVectors(M,p),c.lengthSq()<1e-12&&c.set(0,1,0),c.normalize(),m===0?(Math.abs(c.y)>.9?u.set(1,0,0):u.set(0,1,0),l.crossVectors(c,u).normalize()):l.addScaledVector(c,-c.dot(l)).normalize(),h.crossVectors(c,l).normalize();const v=t+(e-t)*(m/o),_=[];for(let T=0;T<n;T++){const b=T/n*Math.PI*2;_.push(new L(s[m].x+v*(Math.cos(b)*l.x+Math.sin(b)*h.x),s[m].y+v*(Math.cos(b)*l.y+Math.sin(b)*h.y),s[m].z+v*(Math.cos(b)*l.z+Math.sin(b)*h.z)))}a.push(_)}const d=[],f=[],g=(m,p,M)=>{d.push(m.x,m.y,m.z),f.push(p,M)};for(let m=0;m<o;m++)for(let p=0;p<n;p++){const M=(p+1)%n,v=a[m][p],_=a[m][M],T=a[m+1][M],b=a[m+1][p],E=p/n*Math.PI*2*t,C=(p+1)/n*Math.PI*2*t;g(v,E,r[m]),g(_,C,r[m]),g(T,C,r[m+1]),g(v,E,r[m]),g(T,C,r[m+1]),g(b,E,r[m+1])}for(let m=0;m<n;m++){const p=(m+1)%n;g(s[0],0,0),g(a[0][p],0,0),g(a[0][m],0,0),g(s[o],0,0),g(a[o][m],0,0),g(a[o][p],0,0)}const x=new Le;return x.setAttribute("position",new te(d,3)),x.setAttribute("uv",new te(f,2)),x.computeVertexNormals(),uy(x)}function dy(){const i=[],t=[],e=[],n=(r,a,c)=>{i.push(...r,...a,...c),t.push(0,1,0,0,1,0,0,1,0),e.push(r[0]+r[2],r[1],a[0]+a[2],a[1],c[0]+c[2],c[1])},s=(r,a,c,l)=>{n(r,a,c),n(r,c,l),n(r,c,a),n(r,l,c)};s([-.014,0,0],[.014,0,0],[.005,1,0],[-.005,1,0]),s([0,0,-.014],[0,0,.014],[0,1,.005],[0,1,-.005]);const o=new Le;return o.setAttribute("position",new te(i,3)),o.setAttribute("normal",new te(t,3)),o.setAttribute("uv",new te(e,2)),o}function gr(i,t,e,n,s){const o=mn(s),r=[],a=[],c=[0,0,0],l=[0,-.15*n,n],h=[-e/2,.12*n,.45*n],u=[e/2,.12*n,.45*n],d=new _n,f=new On,g=new $t,x=new L,m=new L,p=new L,M=(_,T,b)=>{for(const E of[_,T,b])p.set(E[0],E[1],E[2]).applyMatrix4(g),r.push(p.x,p.y,p.z),a.push(E[0]+E[2],E[1])};for(let _=0;_<i;_++){const T=.7+o()*.6;d.set(o()*Math.PI,o()*Math.PI*2,o()*Math.PI),f.setFromEuler(d),x.set((o()-.5)*t,(o()-.5)*t,(o()-.5)*t),m.set(T,T,T),g.compose(x,f,m),M(c,h,l),M(c,l,u)}const v=new Le;return v.setAttribute("position",new te(r,3)),v.setAttribute("uv",new te(a,2)),v.computeVertexNormals(),v}function fy(i,t,e,n,s,o){const r=()=>o()*.02,a=()=>(o()-.5)*.03,c=(i+e)/2,l=(t+n)/2,h=[[i+r(),t+r()],[c+a(),t+r()],[e-r(),t+r()],[e-r(),l+a()],[e-r(),n-r()],[c+a(),n-r()],[i+r(),n-r()],[i+r(),l+a()]],u=(i+e)/2,d=(t+n)/2,f=[],g=[],x=(p,M,v)=>{f.push(p,M,v),g.push(p,v)};for(let p=0;p<h.length;p++){const M=h[p],v=h[(p+1)%h.length];x(u,s,d),x(v[0],s,v[1]),x(M[0],s,M[1])}for(let p=0;p<h.length;p++){const M=h[p],v=h[(p+1)%h.length];x(M[0],s,M[1]),x(v[0],s,v[1]),x(v[0],0,v[1]),x(M[0],s,M[1]),x(v[0],0,v[1]),x(M[0],0,M[1])}const m=new Le;return m.setAttribute("position",new te(f,3)),m.setAttribute("uv",new te(g,2)),m.computeVertexNormals(),m}function py(i,t,e){const n=i.length,s=[],o=[];for(let h=0;h<n;h++){const u=i[Math.max(0,h-1)],d=i[Math.min(n-1,h+1)];let f=d[0]-u[0],g=d[1]-u[1];const x=Math.hypot(f,g)||1;f/=x,g/=x;const m=-g,p=f;s.push([i[h][0]+m*t,i[h][1]+p*t]),o.push([i[h][0]-m*t,i[h][1]-p*t])}const r=[],a=[],c=(h,u,d)=>{r.push(h[0],h[1],h[2],u[0],u[1],u[2],d[0],d[1],d[2]),a.push(h[0],h[2],u[0],u[2],d[0],d[2])};for(let h=0;h+1<n;h++){const u=[s[h][0],e,s[h][1]],d=[o[h][0],e,o[h][1]],f=[s[h+1][0],e,s[h+1][1]],g=[o[h+1][0],e,o[h+1][1]],x=[s[h][0],0,s[h][1]],m=[s[h+1][0],0,s[h+1][1]],p=[o[h][0],0,o[h][1]],M=[o[h+1][0],0,o[h+1][1]];c(u,g,d),c(u,f,g),c(u,m,f),c(u,x,m),c(d,g,M),c(d,M,p)}const l=new Le;return l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(a,2)),l.computeVertexNormals(),l}function my(i,t,e){let n=1/0;for(let s=0;s+1<e.length;s++){const o=e[s][0],r=e[s][1],a=e[s+1][0],c=e[s+1][1],l=a-o,h=c-r,u=l*l+h*h;if(u<1e-12)continue;const d=Math.max(0,Math.min(1,((i-o)*l+(t-r)*h)/u));n=Math.min(n,Math.hypot(i-(o+l*d),t-(r+h*d)))}return n}function Ru(i){const t=new is("garden"),e=wn.grade,n=hi.drive,s=hi.lot,o=hi.frontFenceZ,r=hi.pergolaPostsX,a=Eo.ground,c=gl.driveway.pos[2],l=(I,st,A,k,B)=>{const X=new $t,W=new On().setFromEuler(new _n(B()*Math.PI,B()*Math.PI*2,B()*Math.PI));return X.compose(new L(I,st,A),W,new L(k,k,k)),X};{const I=mn("garden-ground"),st=[I()*6.283,I()*6.283,I()*6.283],A={x0:-30,x1:50,z0:-30,z1:45},k=(H,J)=>{const rt=Math.max(A.x0-H,0,H-A.x1),K=Math.max(A.z0-J,0,J-A.z1),mt=Math.hypot(rt,K);if(mt<=0)return e;const ht=Math.min(1,mt/12),Ct=Math.sin(H*.09+st[0])*Math.cos(J*.11+st[1])*.6+Math.sin(H*.031+J*.047+st[2])*.4;return e+Ct*.22*ht*ht},B=-72,X=-78,W=2,it=80,$=80,ot=[];for(let H=0;H<=$;H++){const J=[];for(let rt=0;rt<=it;rt++)J.push(k(B+rt*W,X+H*W));ot.push(J)}const ut=[],Et=[],P=(H,J)=>[B+H*W,ot[J][H],X+J*W];for(let H=0;H<$;H++)for(let J=0;J<it;J++){const rt=P(J,H),K=P(J+1,H),mt=P(J+1,H+1),ht=P(J,H+1);ut.push(...rt,...ht,...mt,...rt,...mt,...K),Et.push(rt[0],rt[2],ht[0],ht[2],mt[0],mt[2]),Et.push(rt[0],rt[2],mt[0],mt[2],K[0],K[2])}const w=new Le;w.setAttribute("position",new te(ut,3)),w.setAttribute("uv",new te(Et,2)),w.computeVertexNormals(),t.add(w,"grass",ae("ground"),{cast:!1,receive:!0})}const h=mn("garden-drive"),u=dy();{const I=[n.z0];for(let A=n.z0+3.4;A<n.z1-.5;A+=3.4)I.push(A+(h()-.5)*.24);I.push(n.z1);for(let A=0;A+1<I.length;A++){const k=I[A]+(A===0?0:.025),B=I[A+1]-(A+1===I.length-1?0:.025);t.add(fy(n.x0,k,n.x1,B,.03,h),"driveway",ae("drive"),{cast:!1,receive:!0})}const st=[];for(let A=1;A+1<I.length;A++){const k=I[A];for(let B=n.x0+.1;B<n.x1-.05;B+=.11+h()*.05){const X=new $t,W=new On().setFromEuler(new _n(0,h()*Math.PI*2,0)),it=.03+h()*.04,$=.7+h()*.4;X.compose(new L(B+(h()-.5)*.04,e,k+(h()-.5)*.03),W,new L($,it,$)),st.push(X)}}t.instances(u,"grass",st,ae("jointGrass"),{cast:!0,receive:!0})}const d=[{x0:3.3,z0:-1.9,x1:12.95,z1:-.15},{x0:12.95,z0:-1.9,x1:16.5,z1:-.15},{x0:16.5,z0:-1.9,x1:17,z1:-.15},{x0:12.95,z0:-.15,x1:17,z1:2.79},{x0:15.12,z0:2.79,x1:17,z1:11.26},{x0:12.95,z0:11.26,x1:17,z1:12},{x0:3.9,z0:11.3,x1:12.95,z1:16},{x0:12.95,z0:12,x1:13,z1:16},{x0:17,z0:6.6,x1:19.8,z1:9.6}];for(const I of d)t.add(D(I.x0,e,I.z0,I.x1,.02,I.z1),"flagstone",ae("paving"),{cast:!1,receive:!0});const f=mn("garden-path"),g=[[12,-1.9],[12,-2.6]];for(const[I,st]of[[12.9,-2.7],[14.1,-3.2],[15.4,-3.7],[16.8,-4.4],[18.3,-5.2],[20,-6]])g.push([I+(f()-.5)*.3,st+(f()-.5)*.3]);t.add(py(g,.45,.02),"flagstone",ae("paving"),{cast:!1,receive:!0});const x=2.35,m=.025,p=r[0],M=r[1],v=[];for(let I=-1.5;I>=-15-1e-9;I-=2.7)v.push(I);const _=[];{const I=Math.max(1,Math.ceil(2.6666666666666665));for(let st=0;st<=I;st++)_.push(-1.2-(8.4-1.2)*st/I)}const T=[...v.map(I=>({x:p,z:I})),..._.map(I=>({x:M,z:I}))];for(const I of T)t.add(he(I.x,e,I.z,x,.032,.028,8),"greyMetal",ae("pergola"));const b=Math.min(-15,c-.6),E=(I,st,A)=>{const k=[],B=Math.max(2,Math.round(Math.abs(A-st)/1.35));for(let X=0;X<=B;X++){const W=st+(A-st)*X/B;k.push([I,x-(X%2===1?.03:0),W])}return Ae(k,m,6)};t.add(E(p,-1.5,b),"greyMetal",ae("pergola")),t.add(E(M,-1.2,-8.4),"greyMetal",ae("pergola"));const C=(I,st,A,k)=>Ae([[I,st,A],[I,st,(A+k)/2],[I,st,k]],.004,3);for(const I of[x-.02,x-.22,x-.42])t.add(C(p,I,-1.5,b),"darkMetal",ae("pergola")),t.add(C(M,I,-1.2,-8.4),"darkMetal",ae("pergola"));for(const I of _){if(I<=-8.6)continue;const st=M-p;t.add(Ae([[p,x,I],[p+st*.25,x+.2,I],[p+st*.5,x+.27,I],[p+st*.75,x+.2,I],[M,x,I]],m,6),"greyMetal",ae("pergola")),t.add(Ae([[p,x+.1,I],[M,x+.1,I]],.004,3),"darkMetal",ae("pergola")),t.add(Ae([[p,x+.22,I],[M,x+.22,I]],.004,3),"darkMetal",ae("pergola"))}const y=mn("garden-vine"),S=[...T.map(I=>({x:I.x,z:I.z})),{x:p,z:c+.35},{x:p,z:b+.15}];for(const I of S)for(let st=0;st<3;st++){const A=[],k=y()*Math.PI*2,B=2.2+y()*1.3,X=x-.05-y()*.15,W=6;for(let it=0;it<=W;it++){const $=it/W,ot=k+$*B*Math.PI*2,ut=.045+.025*Math.sin($*9+k)+y()*.02;A.push([I.x+Math.cos(ot)*ut+(y()-.5)*.03,e+.02+$*X,I.z+Math.sin(ot)*ut+(y()-.5)*.03])}t.add(Ae(A,.016+y()*.014,5),"bark",ae("vine"))}const z=mn("garden-shoot"),F=[{x:p,z0:-1.5,z1:b},{x:M,z0:-1.2,z1:-8.4}];for(const I of F){const st=Math.min(I.z0,I.z1),A=Math.max(I.z0,I.z1);for(const k of S)if(!(Math.abs(k.x-I.x)>.01))for(const B of[-1,1]){const X=1+z()*1.5,W=Math.max(st,Math.min(A,k.z)),it=Math.max(st,Math.min(A,k.z+B*X));if(Math.abs(it-W)<.3)continue;const $=[],ot=4;for(let ut=0;ut<=ot;ut++){const Et=ut/ot;$.push([I.x+(z()-.5)*.12,x+.02+(z()-.5)*.1+Math.sin(Et*5)*.03,W+(it-W)*Et])}t.add(Au($,.022,.01,4),"bark",ae("vine"))}}{const I=mn("garden-vineleaf"),st=[],A=gr(2,.2,.07,.09,"vine");for(const k of F){const B=Math.min(k.z0,k.z1),X=Math.max(k.z0,k.z1);for(let W=B+.3;W<X;W+=.45){if(I()<.55)continue;const it=1+Math.floor(I()*3),$=k.x+(I()-.5)*.25,ot=x+(I()-.3)*.35,ut=W+(I()-.5)*.3;for(let Et=0;Et<it;Et++)st.push(l($+(I()-.5)*.45,ot+(I()-.5)*.4,ut+(I()-.5)*.45,.7+I()*.6,I))}}t.instances(A,"vine",st,ae("vineLeaf"),{cast:!0,receive:!0})}const N=gr(4,.34,.085,.12,"tree");hi.trees.forEach((I,st)=>{const A=mn("garden-tree-"+st),k=[],B=(ut,Et,P,w,H,J)=>{const rt=ut.clone().addScaledVector(Et,P*.5);rt.x+=(A()-.5)*P*.25,rt.y+=(A()-.5)*P*.15,rt.z+=(A()-.5)*P*.25;const K=ut.clone().addScaledVector(Et,P);if(K.x+=(A()-.5)*P*.2,K.z+=(A()-.5)*P*.2,t.add(Au([ut,rt,K],w,H,5),"bark",ae("tree")),J>=4){k.push(K);return}const mt=J===0||A()<.35?3:2;for(let ht=0;ht<mt;ht++){const Ct=new L(A()-.5,A()-.5,A()-.5).normalize(),Pt=Et.clone().applyAxisAngle(Ct,.45+A()*.55);Pt.y=Math.abs(Pt.y)+.35,Pt.normalize(),B(K,Pt,P*(.6+A()*.15),H,Math.max(H*.6,.008),J+1)}},X=new L(I.x,e,I.z),W=new L((A()-.5)*.2,1,(A()-.5)*.2).normalize();B(X,W,I.h*.4,.09,.06,0);const it=2600+Math.floor(A()*1800),$=[];let ot=0;for(;$.length<it&&ot++<it*6;){const ut=k[Math.floor(A()*k.length)];if(!ut)break;A()<.15||$.push(l(ut.x+(A()-.5)*.8,ut.y+.1+(A()-.5)*1.1,ut.z+(A()-.5)*.8,.7+A()*.6,A))}t.instances(N,"leaf",$,ae("treeLeaf"),{cast:!0,receive:!0})});const G=gr(6,.3,.06,.09,"bush"),U=mn("garden-bush");{const I=hi.hedgeBush;t.add(Gt(I.x-.85,e,I.z-.85,I.x+.85,2.3,I.z+.85,.3),"hedge",ae("bush"));const st=[];let A=0;for(;st.length<800&&A++<8e3;){const k=new L(U()-.5,U()-.5,U()-.5);if(k.lengthSq()<1e-6)continue;k.normalize();const B=1.15+k.y*1;if(B<.15)continue;const X=.92+U()*.16;st.push(l(I.x+k.x*1*X,B,I.z+k.z*1*X,.8+U()*.5,U))}t.instances(G,"leaf",st,ae("bushLeaf"),{cast:!0,receive:!0})}for(const[I,st,A]of[[14.2,-7.2,.55],[15.1,-6.6,.5]]){t.add(Gt(I-A,e,st-A,I+A,A*1.5,st+A,.2),"hedge",ae("shrub"));const k=[],B=mn("garden-shrub-"+I);let X=0;for(;k.length<220&&X++<4e3;){const W=new L(B()-.5,B()-.5,B()-.5);if(W.lengthSq()<1e-6)continue;W.normalize();const it=.9+B()*.2;k.push(l(I+W.x*A*1.15*it,A*.75+W.y*A*.85*it,st+W.z*A*1.15*it,.8+B()*.5,B))}t.instances(G,"leaf",k,ae("shrubLeaf"),{cast:!0,receive:!0})}{const I=mn("garden-hedge"),st=[],A=[];for(const k of[{x:-1.4,z0:o+.35,z1:14},{x:21.5,z0:o+.35,z1:14}])for(let B=k.z0;B<k.z1;B+=1){const X=Math.min(B+1.02,k.z1),W=1.3+(I()-.5)*.1,it=(I()-.5)*.06;t.add(Gt(k.x-.35+it,e,B,k.x+.35+it,W,X,.12),"hedge",ae("hedge"));for(let $=0;$<70;$++){const ot=I();let ut,Et,P;ot<.4?(ut=k.x+.35+it+.02,Et=I()*W,P=B+I()*(X-B)):ot<.8?(ut=k.x-.35+it-.02,Et=I()*W,P=B+I()*(X-B)):(ut=k.x+(I()-.5)*.7,Et=W+.02,P=B+I()*(X-B));const w=l(ut+(I()-.5)*.06,Et,P+(I()-.5)*.06,.8+I()*.5,I);(P<0?st:A).push(w)}}t.instances(G,"leaf",st,ae("hedgeLeaf"),{cast:!0,receive:!0}),t.instances(G,"leaf",A,ae("hedgeLeaf"),{cast:!1,receive:!0})}{const I=mn("garden-bg"),st=gr(7,.7,.16,.24,"background"),A=[],k=[];for(const B of[{x0:-7.5,x1:-4.5,z0:0,z1:20,n:6},{x0:5,x1:25,z0:24.5,z1:40,n:9},{x0:-22,x1:42,z0:-34,z1:-27,n:14,min:220,max:300}])for(let X=0;X<B.n;X++){const W=B.x0+I()*(B.x1-B.x0),it=B.z0+I()*(B.z1-B.z0),$=I()<.6,ot=$?6+I()*3:4+I()*2;t.add(he(W,e,it,ot*.5,.14,.08,6),"bark",ae("background"));const ut=B.min!=null?B.min+Math.floor(I()*(B.max-B.min+1)):$?260+Math.floor(I()*120):320+Math.floor(I()*160);for(let Et=0;Et<ut;Et++){let P,w,H;if($){const rt=I(),K=(1-rt)*1.15*(.55+I()*.6)+.15,mt=I()*Math.PI*2;P=W+Math.cos(mt)*K,H=it+Math.sin(mt)*K,w=ot*(.12+rt*.88)}else{const rt=I()*Math.PI*2,K=Math.sqrt(I())*1.7;P=W+Math.cos(rt)*K,H=it+Math.sin(rt)*K,w=ot*.55+(I()-.5)*ot*.6*(1-K/2.2)}const J=l(P,w,H,.8+I()*.7,I);($?A:k).push(J)}}t.instances(st,"vine",A,ae("backgroundLeaf"),{cast:!1,receive:!0}),t.instances(st,"leaf",k,ae("backgroundLeaf"),{cast:!1,receive:!0})}{const I=mn("garden-street-hedge");for(let st=-24;st<44;st+=4){const A=1.4+I()*.5;t.add(Gt(st,e,-26.35,st+4,A,-25.65,.15),"hedge",ae("hedge"))}}const O=ae("fence"),Y=.45,Z=.75;for(const[I,st]of[[3.6,21],[-1.5,0]])t.add(D(I,e,o-.12,st,Y,o+.12),"stoneBase",O),Dr(t,I,o,st,o,Y,O,{height:Z,key:"whiteStone"});const at=[-1.5,0,3.6];for(let I=1;I<4;I++)at.push(3.6+(21-3.6)*I/4);at.push(21);for(const I of at)t.add(D(I-.23,e,o-.23,I+.23,1.32,o+.23),"stoneBase",O),t.add(D(I-.28,1.32,o-.28,I+.28,1.4,o+.28),"whiteStone",O);{const I=ae("gate"),st=1.62,A=1.2,k=()=>{const B=[D(0,A-.06,-.02,st,A,.02),D(0,.06,-.02,st,.14,.02),D(0,.6,-.015,st,.66,.015)],X=Math.round(st/.13);for(let W=1;W<X;W++)B.push(he(st*W/X,.14,0,A-.06,.009,.009,6));return B};for(const B of k())t.add(Dt(B,.2,.02,o,-95*Math.PI/180),"darkMetal",I);for(const B of k())t.add(Dt(B,3.4,.02,o,-85*Math.PI/180),"darkMetal",I)}t.add(D(-25,e,-24,45,.02,-18),"concrete",ae("street"),{cast:!1,receive:!0});const et=ae("neighbour");{t.add(D(24,e,-1,33,5.6,9),"stucco",et);const it=9/2+.35,$=.14;t.add(Dt(Tn([[-it,5.6],[0,7],[it,5.6],[it,5.6+$],[0,7+$],[-it,5.6+$]],[],10+.7),28.5,0,-1-.35),"redTile",et);for(const ot of[-1,9-.12])t.add(Dt(Tn([[24,5.6],[33,5.6],[28.5,7]],[],.12),0,0,ot),"stucco",et);for(const[ot,ut]of[[.6,1],[3.4,1],[6.4,1],[.6,3.5],[3.4,3.5],[6.4,3.5]])t.add(D(23.95,ut,ot-.5,24.05,ut+1.25,ot+.5),"darkGlass",et),t.add(D(23.9,ut,ot-.85,23.98,ut+1.25,ot-.55),"whitePaint",et),t.add(D(23.9,ut,ot+.55,23.98,ut+1.25,ot+.85),"whitePaint",et);for(const[ot,ut]of[[26.5,1],[30.5,1],[26.5,3.5],[30.5,3.5]])t.add(D(ot-.5,ut,-1.05,ot+.5,ut+1.25,-.95),"darkGlass",et),t.add(D(ot-.85,ut,-1.1,ot-.55,ut+1.25,-.98),"whitePaint",et),t.add(D(ot+.55,ut,-1.1,ot+.85,ut+1.25,-.98),"whitePaint",et)}{t.add(D(-16,e,6,-8,5,16),"stucco",et);const it=8/2+.3;t.add(Dt(Tn([[-it,5],[0,6.3],[it,5],[it,5+.13],[0,6.3+.13],[-it,5+.13]],[],10+.6),-12,0,6-.3),"redTile",et);for(const $ of[6,16-.12])t.add(Dt(Tn([[-16,5],[-8,5],[-12,6.3]],[],.12),0,0,$),"stucco",et);for(const[$,ot]of[[8,1.1],[11,1.1],[14,1.1],[8,3.4],[11,3.4],[14,3.4]])t.add(D(-8.05,ot,$-.45,-7.95,ot+1.2,$+.45),"darkGlass",et)}{const I=ae("bbq"),st=18.2,A=8,k=st-.75,B=st+.75,X=A-.6,W=A+.6;t.add(D(k,e,X,B,.95,W),"stoneBase",I),t.add(D(k,.95,X,B,2.05,W),"stucco",I);const it=.75+.12,$=2.05,ot=2.45,ut=.1;t.add(Dt(Tn([[-it,$],[0,ot],[it,$],[it,$+ut],[0,ot+ut],[-it,$+ut]],[],W-X+.24),st,0,X-.12),"redTile",I);for(const Et of[X,W-.1])t.add(Dt(Tn([[k,$],[B,$],[st,ot]],[],.1),0,0,Et),"stucco",I);t.add(D(st-.28,e,W-.55,st+.28,2.6,W-.05),"brick",I),t.add(D(k-.03,1,X+.15,k+.02,1.95,W-.15),"greyMetal",I),t.add(D(k-.03,.15,X+.15,k+.02,.85,W-.15),"greyMetal",I),t.add(D(k-.05,.95,X+.1,k+.03,1,W-.1),"darkMetal",I)}{const I=ae("hose"),st=9.9,A=-1.4,k=.02;t.add(D(st-.28,k,A-.05,st-.22,k+.62,A+.05),"darkMetal",I),t.add(D(st+.22,k,A-.05,st+.28,k+.62,A+.05),"darkMetal",I),t.add(D(st-.28,k+.56,A-.05,st+.28,k+.62,A+.05),"darkMetal",I),t.add(Dt(he(0,-.17,0,.17,.2,.2,12),st,k+.36,A,0,0,Math.PI/2),"darkMetal",I);const B=[];for(let X=0;X<=8;X++){const W=X/8*Math.PI*4;B.push([st-.14+X/8*.28,k+.36+Math.cos(W)*.21,A+Math.sin(W)*.21])}t.add(Ae(B,.012,4),"darkMetal",I),t.add(D(st+.28,k+.3,A-.02,st+.38,k+.36,A+.02),"darkMetal",I)}const vt=[{x0:sn.entrance.x0,z0:-2,x1:sn.entrance.x1,z1:-.8},{x0:sn.straight.x0,z0:-3,x1:sn.straight.x1,z1:-2}],Lt=[{x0:n.x0-.05,z0:n.z0-.05,x1:n.x1+.05,z1:n.z1+.05},...d.map(I=>({x0:I.x0-.05,z0:I.z0-.05,x1:I.x1+.05,z1:I.z1+.05})),...a.map(I=>({x0:I.x0-.15,z0:I.z0-.15,x1:I.x1+.15,z1:I.z1+.15})),...vt.map(I=>({x0:I.x0-.15,z0:I.z0-.15,x1:I.x1+.15,z1:I.z1+.15})),{x0:-1.95,z0:o-.1,x1:-.85,z1:14.1},{x0:21,z0:o-.1,x1:22,z1:14.1},{x0:-1.6,z0:o-.25,x1:21.1,z1:o+.25},{x0:-.15,z0:o-.1,x1:.4,z1:-15.2},{x0:3.2,z0:o-.1,x1:3.8,z1:-15.2},{x0:17.2,z0:7,x1:19.2,z1:9}],Xt=[{x:hi.hedgeBush.x,z:hi.hedgeBush.z,r:1.35},{x:14.2,z:-7.2,r:.85},{x:15.1,z:-6.6,r:.8},{x:9.9,z:-1.4,r:.6},...hi.trees.map(I=>({x:I.x,z:I.z,r:.35})),...T.map(I=>({x:I.x,z:I.z,r:.22})),...S.map(I=>({x:I.x,z:I.z,r:.3}))],Yt=(I,st,A)=>I>A.x0&&I<A.x1&&st>A.z0&&st<A.z1,Zt=(I,st)=>{for(const A of Lt)if(Yt(I,st,A))return!0;for(const A of Xt)if(Math.hypot(I-A.x,st-A.z)<A.r)return!0;return my(I,st,g)<.55},nt={x0:3.4,z0:-16.5,x1:13,z1:-2},ct=mn("garden-tuft"),wt=[],Ut=[],Rt=(I,st)=>{const A=new $t,k=new On().setFromEuler(new _n(0,ct()*Math.PI*2,0)),B=.04+ct()*.05,X=.8+ct()*.5;A.compose(new L(I,e,st),k,new L(X,B,X)),(st<0?wt:Ut).push(A)};{let I=0,st=0;for(;I<7200&&st++<6e4;){const A=nt.x0+ct()*(nt.x1-nt.x0),k=nt.z0+ct()*(nt.z1-nt.z0);Zt(A,k)||(Rt(A,k),I++)}}{let I=0,st=0;for(;I<3e3&&st++<6e4;){const A=s.x0+ct()*(s.x1-s.x0),k=s.z0+ct()*(s.z1-s.z0);Yt(A,k,nt)||Zt(A,k)||(Rt(A,k),I++)}}return t.instances(u,"grass",wt,ae("tuft"),{cast:!0,receive:!0}),t.instances(u,"grass",Ut,ae("tuft"),{cast:!1,receive:!0}),t.build(i)}const gy=Object.freeze(Object.defineProperty({__proto__:null,buildGarden:Ru,default:Ru},Symbol.toStringTag,{value:"Module"})),xy=480,ro={driveway:.85,front:.85,overhead:.85,terrace:1.05,living:1.25},_y=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vy=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 groundColor;
uniform vec3 sunDir;
varying vec3 vWorld;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  float h = dir.y;
  vec3 col = mix(horizonColor, topColor, smoothstep(0.0, 0.7, h));
  col = mix(col, groundColor, 1.0 - smoothstep(-0.2, 0.0, h));
  if (h > 0.0) {
    // soft white cumulus patches from fbm noise on a plane projection
    vec2 cuv = dir.xz / max(h + 0.18, 0.08);
    float n = fbm(cuv * 1.9 + vec2(3.7, 1.3));
    // more cloud on the spaceF side of the driveway view (negative x)
    float cover = mix(0.5, 0.66, smoothstep(-0.6, 0.6, dir.x));
    float c = smoothstep(cover, cover + 0.16, n) * smoothstep(0.0, 0.15, h);
    vec3 cloudCol = mix(
      vec3(1.0, 1.02, 1.06),
      vec3(1.7, 1.7, 1.68),
      smoothstep(cover + 0.16, cover + 0.38, n)
    );
    col = mix(col, cloudCol, c * 0.92);
  }
  float sd = max(dot(dir, sunDir), 0.0);
  col += vec3(1.0, 0.96, 0.88) * pow(sd, 900.0) * 4.0;
  col += vec3(1.0, 0.92, 0.78) * pow(sd, 12.0) * 0.14;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Cu(i){return new vi({uniforms:{topColor:{value:new oe(2781900)},horizonColor:{value:new oe(11129072)},groundColor:{value:new oe(12175052)},sunDir:{value:new L().fromArray(Dd.toward).normalize()}},vertexShader:_y,fragmentShader:vy,side:rn,depthWrite:!1,fog:!1,toneMapped:i!==!1})}function My(i,t){i.toneMapping=Vu,i.toneMappingExposure=ro.driveway,i.outputColorSpace=gn,i.shadowMap.enabled=!0,i.shadowMap.type=Bu,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;const e=new Qe(new As(xy,32,16),Cu(!0));e.name="sky",e.frustumCulled=!1,e.renderOrder=-1,t.add(e);const n=new L().fromArray(Dd.toward).normalize(),s=new ad,o=new Qe(new As(50,32,16),Cu(!1));s.add(o);const r=new Qe(new As(4,16,8),new vo({color:new oe(1,.95,.86).multiplyScalar(24),toneMapped:!1}));r.position.copy(n).multiplyScalar(40),s.add(r);const a=new Qe(new As(50,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new vo({color:new oe(11840152),side:rn,toneMapped:!1}));s.add(a);const c=new Uc(i),l=c.fromScene(s,.04,.1,200);t.environment=l.texture,t.environmentIntensity=.55,c.dispose(),o.geometry.dispose(),o.material.dispose(),r.geometry.dispose(),r.material.dispose(),a.geometry.dispose(),a.material.dispose();const h=new S0(16773598,3.4);h.name="sun";const u=new L(7.5,4.5,-.5);h.position.copy(u).addScaledVector(n,110),h.target.position.copy(u),t.add(h.target),h.castShadow=!0,h.shadow.mapSize.set(4096,4096);const d=h.shadow.camera;d.left=-20.5,d.right=20.5,d.top=20.5,d.bottom=-20.5,d.near=40,d.far=200,d.updateProjectionMatrix(),h.shadow.bias=-2e-4,h.shadow.normalBias=.02,h.shadow.radius=2,t.add(h);const f=new _0(14412287,15129803,1);t.add(f);const g=Ne.find(M=>M.id==="a2-living"),x=new M0(16771538,5,16,1.4);g&&x.position.set((g.x0+g.x1)/2,g.floorY+1.1,(g.z0+g.z1)/2),x.castShadow=!1,x.visible=!1,t.add(x);function m(M){i.toneMappingExposure=ro[M]!=null?ro[M]:.85,x.visible=M==="living"}function p(M){const v=M||{};let _=.85;v.view==="terrace"?_=ro.terrace:v.view==="living"&&(_=ro.living),i.toneMappingExposure=_,x.visible=v.view==="living"||v.inside===!0&&v.floor==="upper"}return{sun:h,update:p,setView:m}}const of=[{id:"driveway",label:"Driveway",key:"1"},{id:"terrace",label:"Terrace",key:"2"},{id:"living",label:"Living room",key:"3"},{id:"front",label:"Front",key:"4"},{id:"overhead",label:"Overhead",key:"5"}],yy=[{id:"all",label:"All"},{id:"ground",label:"Ground"},{id:"upper",label:"Upper"}],rf={view:"driveway",floor:"all",roof:!0,cut:!1,unit:null,labels:!1,inside:!1},Sy=new Set(of.map(i=>i.id));function Vc(i,t,e){switch(t){case"view":return Sy.has(e)?{...i,view:e,floor:"all",roof:!0,cut:!1,unit:null,inside:e==="terrace"||e==="living"}:i;case"overview":return Vc(i,"view","driveway");case"floor":return{...i,floor:e,view:null};case"unit":return{...i,unit:e,view:null};case"roof":return{...i,roof:typeof e=="boolean"?e:!i.roof};case"cut":return{...i,cut:typeof e=="boolean"?e:!i.cut};case"labels":return{...i,labels:typeof e=="boolean"?e:!i.labels};case"inside":return{...i,inside:typeof e=="boolean"?e:!i.inside};default:return i}}const Ey={1:{action:"view",value:"driveway"},2:{action:"view",value:"terrace"},3:{action:"view",value:"living"},4:{action:"view",value:"front"},5:{action:"view",value:"overhead"},g:{action:"floor",value:"ground"},u:{action:"floor",value:"upper"},a:{action:"floor",value:"all"},r:{action:"roof",value:void 0},c:{action:"cut",value:void 0},l:{action:"labels",value:void 0},i:{action:"inside",value:void 0}};function wy(i){if(typeof i!="string"||i==="")return null;if(i==="Escape")return{action:"overview",value:void 0};const t=i.length===1?i.toLowerCase():i,e=Ey[t];return e?{action:e.action,value:e.value}:null}function by(i){return i?Array.isArray(i)?i.map(t=>typeof t=="string"?{id:t,label:t}:{id:t.id,label:t.label!=null?String(t.label):String(t.id)}):Object.keys(i).map(t=>({id:t,label:String(i[t])})):[]}function Pu(i){if(!i||!i.tagName)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable===!0}function zu(i){return!!(i&&typeof i.closest=="function"&&i.closest('[role="dialog"]'))}function Ty({root:i,title:t,units:e,onAction:n}){const s=i&&i.ownerDocument||(typeof document<"u"?document:null);if(!s)throw new Error("createUI requires a DOM document");const o=typeof i=="string"?s.querySelector(i):i;if(!o)throw new Error("createUI: root element not found");const r=s.createElement("div");r.className="ui",o.appendChild(r);const a=[];function c(E,C,y,S,z,F){const N=s.createElement("button");return N.type="button",N.className=F||"ui-btn",N.textContent=C,N.setAttribute("aria-pressed","false"),N.addEventListener("click",()=>n(y,S)),E.appendChild(N),z&&a.push({button:N,test:z}),N}const l=s.createElement("div");l.className="ui-title",l.textContent=String(t),r.appendChild(l);const h=s.createElement("nav");h.className="ui-views",h.setAttribute("aria-label","Views");for(const E of of)c(h,E.label,"view",E.id,C=>C.view===E.id,"ui-btn ui-view");r.appendChild(h);const u=s.createElement("aside");u.className="ui-panel",u.setAttribute("aria-label","Display options"),r.appendChild(u);function d(E){const C=s.createElement("section");C.className="ui-section";const y=s.createElement("h2");return y.className="ui-heading",y.textContent=E,C.appendChild(y),u.appendChild(C),C}const f=d("Floors");for(const E of yy)c(f,E.label,"floor",E.id,C=>C.floor===E.id);const g=d("Display");c(g,"Roof","roof",void 0,E=>E.roof),c(g,"Cutaway","cut",void 0,E=>E.cut),c(g,"Look around","inside",void 0,E=>E.inside),c(g,"Labels","labels",void 0,E=>E.labels);const x=d("Units");for(const E of by(e))c(x,E.label,"unit",E.id,C=>C.unit===E.id);const m=s.createElement("button");m.type="button",m.className="ui-sheet-toggle",m.setAttribute("aria-expanded","false"),m.textContent="Options",m.addEventListener("click",()=>{const E=u.classList.toggle("open");m.setAttribute("aria-expanded",E?"true":"false")}),r.appendChild(m);const p=s.createElement("div");p.className="ui-status",p.setAttribute("role","status"),p.setAttribute("aria-live","polite"),r.appendChild(p);const M=s.createElement("div");M.className="ui-error",M.setAttribute("role","alert"),M.hidden=!0,r.appendChild(M);function v(E){for(const C of a)C.button.setAttribute("aria-pressed",C.test(E)?"true":"false")}function _(E){p.textContent=E==null?"":String(E)}function T(E){M.textContent=E==null?"":String(E),M.hidden=!1}function b(E){if(E.ctrlKey||E.metaKey||E.altKey||Pu(E.target)||Pu(s.activeElement)||zu(E.target)||zu(s.activeElement))return;const C=wy(E.key);C&&(E.preventDefault(),n(C.action,C.value))}return s.addEventListener("keydown",b),v(rf),{setState:v,showError:T,setStatus:_,element:r}}const Gc=Math.PI/180,Ay=95,Ry=.7,Cy=1.2;function Py(i,t){const e=i||{},n=t||{};if(n.floor==="ground"){if(e.floor==="upper"||e.floor==="roof")return!1}else if(n.floor==="upper"&&(e.floor==="roof"||e.floor==="ground"&&e.part!=="stair"))return!1;return!(n.roof===!1&&(e.floor==="roof"||e.part==="ceiling"))}function zy(i){const t=i||{},e=[];return t.floor==="ground"?e.push({normal:[0,-1,0],constant:1.95}):t.floor==="upper"&&e.push({normal:[0,-1,0],constant:4.75}),t.cut===!0&&e.push({normal:[0,0,1],constant:-1.4}),e}function Ly(i,t,e){const n=e>0?e:t;if(n>=t)return i;const s=Math.atan(Math.tan(i*Gc/2)*t),o=Ry*s,r=2*Math.atan(Math.tan(o)/n)/Gc;return Math.min(Ay,Math.max(i,r))}function bl(i,t){if(i==="overhead"){const c=t>0?t:1.5,l=Math.tan(30*Gc/2),h=Math.max(6.5+2,17-6.5),u=Math.max(11,10),d=Math.max(u/l,h/(l*c))*1.05;return{position:[6.5,d,7],target:[6.5,0,7],up:[0,0,-1],vfov:30,near:.1,far:d+200}}const e=gl[i];if(!e)throw new Error("cameraFor: unknown view "+i);const n=E_(e),s=e.aspect||1.5;return{position:[e.pos[0],e.pos[1],e.pos[2]],target:[e.pos[0]+n[0],e.pos[1]+n[1],e.pos[2]+n[2]],up:[0,1,0],vfov:Ly(e.vfov,s,t),near:.05,far:600}}function Dy(i,t){const e=i==="ground"?[6.4,.6,6.5]:i==="upper"?[6.4,3.4,6.5]:[6.4,3,6.5],n=Math.max(1,1.5/(t>0?t:1.5));return{position:[e[0]+n*10.5,e[1]+n*22,e[2]-n*22],target:e,up:[0,1,0],vfov:45,near:.05,far:600}}function Iy(i){const e=(i||{}).floor,n=[];for(const s of Ne)(e==="ground"||e==="upper")&&s.floor!==e||n.push({unit:s.unit,roomId:s.id,position:[(s.x0+s.x1)/2,s.floorY+Cy,(s.z0+s.z1)/2]});return n}const Lu=[6.4,2.8,5],Uy=.4,Ny=.25,Fy=.3,Du=35,Iu=90,Uu=80*Math.PI/180,Oy=700,ky=1858969,By=.35,Nu=[["structure",i=>i.buildStructure||i.default,Uv],["stairs",i=>i.buildStairs||i.default,Gv],["roof",i=>i.buildRoof||i.default,Yv],["facade",i=>i.buildFacade||i.default,wM],["furniture",i=>i.buildFurniture||i.default,DM],["rooms",i=>i.buildRooms||i.default,hy],["garden",i=>i.buildGarden||i.default,gy]],Hy=new Set(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"]),uo=(i,t,e)=>Math.min(e,Math.max(t,i)),af=document.getElementById("app"),qe=document.getElementById("view");document.title=zd.title;let Ee={...rf},Xr=!1,cf=0,Un=null,ei=null,jt=null,Te=null,Wc=null,fo=null,ue=null,$e=null,Xc=0,Yc=!1,Fu=null,Xn=null,qi=null,Or=[];const Ou=new Map,qc=[],Dn=new Map;let En=null,pi=null;const Vy=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Bs=Ty({root:af,title:zd.title,units:ml,onAction:hf});window.__twin={state:()=>Ee,action:(i,t)=>hf(i,t),get camera(){return jt},get renderer(){return Un},get scene(){return ei},get renders(){return cf},get ready(){return Xr}};function lf(i){const t=i&&i.message?i.message:String(i);Bs.showError("The 3D view could not start. "+t)}function hf(i,t){if(i==="inside"&&!Ee.inside&&Ee.view!=="terrace"&&Ee.view!=="living"){Zc(Vc(Ee,"view","living"),{forceCamera:!0});return}let e=Vc(Ee,i,t);(i==="floor"||i==="unit")&&(e={...e,inside:!1}),Zc(e,{action:i})}function Gy(i){const t=new Set(Ne.filter(e=>e.unit===i).map(e=>e.floor));return t.size===1?[...t][0]:"all"}function Tl(){return Ee.unit?{...Ee,floor:Gy(Ee.unit)}:Ee}function Wy(i){return i.inside===!0&&(i.view==="terrace"||i.view==="living")}function Zc(i,t={}){const e=Ee;Ee=i,Bs.setState(Ee);const n=Wy(i),s=n&&(t.forceCamera===!0||t.action==="view"||t.action==="overview"||t.action===i.view);n&&(!ue||ue.view!==i.view||s)?Jy(i.view):!n&&ue&&$y(),df(),Xy(),Yy(),Wc&&Wc.update(Ee),Un&&(Un.shadowMap.needsUpdate=!0),qy(),jy(),Ky();const o=t.forceCamera===!0||t.action==="view"||t.action==="overview",r=i.view!==e.view||o,a=i.unit!==e.unit;if(t.action==="floor")Va(Dy(i.floor,jt.aspect));else if(a&&i.unit){const c=Zy(i.unit);c&&Va(c)}else r&&i.view&&!n&&Va(bl(i.view,jt.aspect));xn()}function Xy(){const i=Tl();ei.traverse(t=>{if(!t.isMesh&&!t.isInstancedMesh)return;const e=t.userData;e&&e.part==="highlight"||(t.visible=Py(e,i))}),Xn&&(Xn.visible=!!Ee.unit)}function Yy(){if(!fo)return;const i=zy(Tl()),t=JSON.stringify(i),e=i.map(s=>new mi(new L().fromArray(s.normal),s.constant)),n=e.length>0;if(t!==Fu){Fu=t;for(const s of Object.keys(fo)){const o=fo[s];o.userData.originalSide===void 0&&(o.userData.originalSide=o.side),o.clippingPlanes=e,o.clipShadows=!0,o.side=n?Ze:o.userData.originalSide,o.needsUpdate=!0}}ei.traverse(s=>{if(!s.isMesh&&!s.isInstancedMesh)return;const o=s.userData;if(!o||o.floor!=="site")return;const r=s.material;if(r.userData&&r.userData.siteClone)return;let a=Ou.get(r);a||(a=r.clone(),a.userData.siteClone=!0,a.clippingPlanes=[],a.clipShadows=!1,Ou.set(r,a)),s.material=a})}let xr=null;function qy(){if(Xn&&(ei.remove(Xn),Xn.traverse(t=>{t.isMesh&&t.geometry.dispose()}),Xn=null),xr&&(xr.dispose(),xr=null),!Ee.unit)return;Xn=new bs,Xn.name="highlight";const i=new vo({color:ky,transparent:!0,opacity:By,depthWrite:!1,side:Ze,polygonOffset:!0,polygonOffsetFactor:-1});xr=i;for(const t of Ne){if(t.unit!==Ee.unit)continue;const e=t.x1-t.x0,n=t.z1-t.z0;if(e<=0||n<=0)continue;const s=new Ro(e,n);s.rotateX(-Math.PI/2);const o=new Qe(s,i);o.position.set((t.x0+t.x1)/2,t.floorY+.015,(t.z0+t.z1)/2),o.userData={part:"highlight",floor:t.floor,unit:t.unit},o.renderOrder=2,Xn.add(o)}Xn.visible=!0,ei.add(Xn)}function Zy(i){const t=Ne.filter(h=>h.unit===i);if(t.length===0)return null;let e=1/0,n=-1/0,s=1/0,o=-1/0,r=0;for(const h of t)e=Math.min(e,h.x0),n=Math.max(n,h.x1),s=Math.min(s,h.z0),o=Math.max(o,h.z1),r=Math.max(r,h.floorY);const a=(e+n)/2,c=(s+o)/2,l=Math.max(n-e,o-s,4);return{position:[a+l*.8,r+l*.9+5,c-l*1.1-5],target:[a,r+1,c],up:[0,1,0],vfov:45,near:.05,far:600}}function Ky(){if(Xr)if(Ee.unit){const i=ml[Ee.unit]||Ee.unit,t=Ne.filter(e=>e.unit===Ee.unit).map(e=>e.name);Bs.setStatus(t.length?i+" — "+t.join(", "):i)}else Bs.setStatus("")}function jy(){if(qi||(qi=document.createElement("div"),qi.className="labels",qi.style.cssText="position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:5;",af.appendChild(qi)),qi.textContent="",Or=[],!!Ee.labels){for(const i of Iy(Tl())){const t=Ne.find(o=>o.id===i.roomId);if(!t)continue;const e=document.createElement("div");e.style.cssText="position:absolute;transform:translate(-50%,-50%);padding:2px 8px;background:rgba(255,255,255,0.85);border-radius:6px;font-size:15px;white-space:nowrap;color:#1d232b;";const n=document.createElement("span");n.style.color="#4a5560",n.textContent=(ml[i.unit]||i.unit)+" · ";const s=document.createElement("span");s.textContent=t.name,e.appendChild(n),e.appendChild(s),qi.appendChild(e),Or.push({el:e,position:new L().fromArray(i.position)})}uf()}}const di=new L;function uf(){if(Or.length===0||!jt)return;const i=qe.clientWidth||1,t=qe.clientHeight||1;for(const e of Or){if(di.copy(e.position).applyMatrix4(jt.matrixWorldInverse),di.z>0){e.el.style.display="none";continue}if(di.copy(e.position).project(jt),di.z<-1||di.z>1||Math.abs(di.x)>1.05||Math.abs(di.y)>1.05){e.el.style.display="none";continue}e.el.style.display="",e.el.style.left=(di.x*.5+.5)*i+"px",e.el.style.top=(-di.y*.5+.5)*t+"px"}}function Al(i){const t=new $t;return t.lookAt(new L().fromArray(i.position),new L().fromArray(i.target),new L().fromArray(i.up||[0,1,0])),new On().setFromRotationMatrix(t)}function Rl(i){jt.position.copy(i.pos),jt.quaternion.copy(i.quat),jt.fov!==i.fov&&(jt.fov=i.fov,jt.updateProjectionMatrix())}function Va(i){const t={pos:new L().fromArray(i.position),quat:Al(i),fov:i.vfov,up:i.up||[0,1,0]};Te&&(Te.maxDistance=Math.max(60,t.pos.distanceTo(Te.target)*1.05));const e={pos:jt.position.clone(),quat:jt.quaternion.clone(),fov:jt.fov};if(Vy||e.pos.distanceTo(t.pos)<.001){Rl(t),jt.up.fromArray(t.up),$e=null,xn();return}$e={from:e,to:t,start:performance.now(),duration:Oy},xn()}function Jy(i){const t=gl[i];t&&(ue={view:i,pos:new L().fromArray(t.pos),yaw:t.yaw*Math.PI/180,pitch:(t.pitch||0)*Math.PI/180,fov:t.vfov},$e=null,Dn.clear(),En=null,pi=null,Ls())}function $y(){ue=null,Dn.clear(),En=null,pi=null}function Ls(){if(!ue)return;const i=new L(Math.sin(ue.yaw)*Math.cos(ue.pitch),Math.sin(ue.pitch),Math.cos(ue.yaw)*Math.cos(ue.pitch));jt.up.set(0,1,0),jt.position.copy(ue.pos),jt.lookAt(ue.pos.clone().add(i)),jt.fov!==ue.fov&&(jt.fov=ue.fov,jt.updateProjectionMatrix())}function Qy(){Te=new h_(jt,qe),Te.target.fromArray(Lu),Te.enableDamping=!1,Te.minDistance=3,Te.maxDistance=60,Te.addEventListener("start",()=>{const i=new L;jt.getWorldDirection(i);const t=new L().subVectors(Te.target,jt.position),e=t.lengthSq()>1e-12?t.normalize().angleTo(i):Math.PI,n=jt.up.x===0&&jt.up.y===1&&jt.up.z===0;if(e>.001||!n){jt.up.set(0,1,0);const s=uo(jt.position.distanceTo(new L().fromArray(Lu)),3,Te.maxDistance);Te.target.copy(jt.position).addScaledVector(i,s),jt.lookAt(Te.target)}Yc=!0,$e=null,ff()}),Te.addEventListener("end",()=>{Yc=!1}),Te.addEventListener("change",()=>xn()),Te.enabled=!1}function df(){Te&&(Te.enabled=Xr&&!ue)}function ff(){if(!Te)return;const i=Math.max(jt.position.distanceTo(Te.target),.001),t=uo((Uy-Te.target.y)/i,-1,1);Te.maxPolarAngle=Math.acos(t)}const _r=new w0,Ga=new L;function t2(i){let t=0,e=0;if(i==="w"||i==="arrowup"?t=1:i==="s"||i==="arrowdown"?t=-1:i==="a"||i==="arrowleft"?e=-1:(i==="d"||i==="arrowright")&&(e=1),t===0&&e===0)return;const n=Math.sin(ue.yaw),s=Math.cos(ue.yaw),o=-s,r=n;let a=n*t+o*e,c=s*t+r*e;const l=Math.hypot(a,c);if(l<1e-6)return;Ga.set(a/l,0,c/l),_r.set(ue.pos,Ga),_r.near=.01,_r.far=Fy;const h=qc.filter(u=>u.visible);_r.intersectObjects(h,!1).length>0||(ue.pos.addScaledVector(Ga,Ny),Ls())}function xn(){Xc===0&&(Xc=requestAnimationFrame(e2))}function e2(){if(Xc=0,document.hidden)return;let i=!1;if($e){const t=Math.min(1,(performance.now()-$e.start)/$e.duration),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;jt.position.lerpVectors($e.from.pos,$e.to.pos,e),jt.quaternion.slerpQuaternions($e.from.quat,$e.to.quat,e);const n=$e.from.fov+($e.to.fov-$e.from.fov)*e;jt.fov!==n&&(jt.fov=n,jt.updateProjectionMatrix()),t>=1?(jt.up.fromArray($e.to.up),$e=null):i=!0}ue&&Ls(),Te&&Te.enabled&&Yc&&(ff(),Te.update()),Un.render(ei,jt),cf+=1,uf(),i&&xn()}function n2(){qe.addEventListener("pointerdown",e=>{if(ue){if(Dn.set(e.pointerId,{x:e.clientX,y:e.clientY}),Dn.size===2){const n=[...Dn.values()];pi={dist:Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y),fov:ue.fov},En=null}else Dn.size===1&&(En={id:e.pointerId,x:e.clientX,y:e.clientY},pi=null);if(typeof qe.setPointerCapture=="function")try{qe.setPointerCapture(e.pointerId)}catch{}}}),qe.addEventListener("pointermove",e=>{if(!(!ue||!Dn.has(e.pointerId))){if(Dn.set(e.pointerId,{x:e.clientX,y:e.clientY}),pi&&Dn.size>=2){const n=[...Dn.values()],s=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y);s>1&&pi.dist>1&&(ue.fov=uo(pi.fov*pi.dist/s,Du,Iu),Ls(),xn());return}if(En&&e.pointerId===En.id){const n=e.clientX-En.x,s=e.clientY-En.y;En.x=e.clientX,En.y=e.clientY,ue.yaw-=n*.0035,ue.pitch=uo(ue.pitch-s*.0035,-Uu,Uu),Ls(),xn()}}});const i=e=>{Dn.delete(e.pointerId),Dn.size<2&&(pi=null),En&&e.pointerId===En.id&&(En=null)};qe.addEventListener("pointerup",i),qe.addEventListener("pointercancel",i),qe.addEventListener("wheel",e=>{if(!ue)return;e.preventDefault();const n=Math.sign(e.deltaY);n!==0&&(ue.fov=uo(ue.fov+n*4,Du,Iu),Ls(),xn())},{passive:!1}),document.addEventListener("keydown",e=>{if(!ue||e.ctrlKey||e.metaKey||e.altKey)return;const n=e.key.toLowerCase();Hy.has(n)&&(e.preventDefault(),e.stopPropagation(),t2(n),xn())},!0),new ResizeObserver(()=>{if(!Un||!jt)return;const e=qe.clientWidth||1,n=qe.clientHeight||1;if(Un.setSize(e,n,!1),jt.aspect=e/n,!ue&&!$e&&Ee.view){const s=bl(Ee.view,jt.aspect);Ee.view==="overhead"?(Rl({pos:new L().fromArray(s.position),quat:Al(s),fov:s.vfov}),jt.up.fromArray(s.up)):jt.fov=s.vfov}jt.updateProjectionMatrix(),xn()}).observe(qe),document.addEventListener("visibilitychange",()=>{document.hidden||xn()}),qe.addEventListener("webglcontextlost",e=>{e.preventDefault(),Bs.showError("The graphics context was lost. Reload the page to restore the 3D view.")}),qe.addEventListener("webglcontextrestored",()=>{xn()})}function i2(){qc.length=0,ei.traverse(i=>{if(!i.isMesh&&!i.isInstancedMesh)return;const t=i.userData;!t||t.floor==="site"||t.part==="highlight"||qc.push(i)})}function s2(){Un=new c_({canvas:qe,antialias:!0,powerPreference:"high-performance"}),Un.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),Un.localClippingEnabled=!0;const i=qe.clientWidth||window.innerWidth||1,t=qe.clientHeight||window.innerHeight||1;Un.setSize(i,t,!1),ei=new ad,jt=new bn(60,i/t,.05,1200),Wc=My(Un,ei),fo=Q_(),Qy(),n2();const e=bl("driveway",jt.aspect);Rl({pos:new L().fromArray(e.position),quat:Al(e),fov:e.vfov}),jt.up.fromArray(e.up),xn(),requestAnimationFrame(()=>{Bs.setStatus("Building the scene");let n=0;const s=()=>{if(n>=Nu.length){i2(),Xr=!0,df(),Zc(Ee,{forceCamera:!0});return}const[o,r,a]=Nu[n];n+=1;try{const c=r(a);if(typeof c!="function")throw new Error("no builder export in "+o+".js");const l=c(fo);l.name=o,ei.add(l)}catch(c){lf(c);return}Un.shadowMap.needsUpdate=!0,xn(),requestAnimationFrame(s)};requestAnimationFrame(s)})}try{s2()}catch(i){lf(i)}
