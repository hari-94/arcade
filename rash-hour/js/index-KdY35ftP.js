(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ff="modulepreload",Of=function(s,t){return new URL(s,t).href},Kc={},kf=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(e.map(h=>{if(h=Of(h,n),h in Kc)return;Kc[h]=!0;const u=h.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const v=a[g];if(v.href===h&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Ff,u||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const dc="182",zf=0,$c=1,Bf=2,js=1,Hf=2,$s=3,ai=0,ze=1,De=2,si=0,ys=1,Zc=2,Jc=3,jc=4,Vf=5,Di=100,Gf=101,Wf=102,Xf=103,qf=104,Yf=200,Kf=201,$f=202,Zf=203,co=204,lo=205,Jf=206,jf=207,Qf=208,tu=209,eu=210,nu=211,iu=212,su=213,ru=214,ho=0,fo=1,uo=2,ws=3,po=4,mo=5,go=6,vo=7,bh=0,au=1,ou=2,En=0,Eh=1,Th=2,Ah=3,Rh=4,Ch=5,Ph=6,Lh=7,Qc="attached",cu="detached",Ih=300,Bi=301,bs=302,xo=303,_o=304,la=306,Mo=1e3,ni=1001,yo=1002,ke=1003,lu=1004,pr=1005,We=1006,Ma=1007,Oi=1008,ln=1009,Dh=1010,Nh=1011,nr=1012,pc=1013,zn=1014,mn=1015,oi=1016,mc=1017,gc=1018,ir=1020,Uh=35902,Fh=35899,Oh=1021,kh=1022,gn=1023,ci=1026,ki=1027,vc=1028,xc=1029,Es=1030,_c=1031,Mc=1033,Zr=33776,Jr=33777,jr=33778,Qr=33779,So=35840,wo=35841,bo=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,Lo=37490,Io=37491,Do=37808,No=37809,Uo=37810,Fo=37811,Oo=37812,ko=37813,zo=37814,Bo=37815,Ho=37816,Vo=37817,Go=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Ko=36494,$o=36495,Zo=36283,Jo=36284,jo=36285,Qo=36286,hu=3200,fu=0,uu=1,Un="",dn="srgb",Ts="srgb-linear",sa="linear",ue="srgb",Ki=7680,tl=519,du=512,pu=513,mu=514,yc=515,gu=516,vu=517,Sc=518,xu=519,el=35044,On=35048,nl="300 es",Fn=2e3,ra=2001;function zh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){const s=sr("canvas");return s.style.display="block",s}const il={};function sl(...s){const t="THREE."+s.shift();console.log(t,...s)}function Wt(...s){const t="THREE."+s.shift();console.warn(t,...s)}function ae(...s){const t="THREE."+s.shift();console.error(t,...s)}function rr(...s){const t=s.join(" ");t in il||(il[t]=!0,Wt(...s))}function Mu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}class Ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ya=Math.PI/180,tc=180/Math.PI;function Xi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function yu(s,t){return(s%t+t)%t}function Sa(s,t,e){return(1-e)*s+e*t}function Ds(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o<=0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==p||l!==d||h!==g){let f=c*p+l*d+h*g+u*v;f<0&&(p=-p,d=-d,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){const M=Math.acos(f),x=Math.sin(M);m=Math.sin(m*M)/x,o=Math.sin(o*M)/x,c=c*m+p*o,l=l*m+d*o,h=h*m+g*o,u=u*m+v*o}else{c=c*m+p*o,l=l*m+d*o,h=h*m+g*o,u=u*m+v*o;const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*p,t[e+1]=c*g+h*p+l*u-o*d,t[e+2]=l*g+h*d+o*p-c*u,t[e+3]=h*g-o*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),p=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new I,rl=new Tn;class Kt{constructor(t,e,n,i,r,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],v=i[0],f=i[3],m=i[6],M=i[1],x=i[4],_=i[7],E=i[2],T=i[5],C=i[8];return r[0]=a*v+o*M+c*E,r[3]=a*f+o*x+c*T,r[6]=a*m+o*_+c*C,r[1]=l*v+h*M+u*E,r[4]=l*f+h*x+u*T,r[7]=l*m+h*_+u*C,r[2]=p*v+d*M+g*E,r[5]=p*f+d*x+g*T,r[8]=p*m+d*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,p=o*c-h*r,d=l*r-a*c,g=e*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=p*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ba=new Kt,al=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const s={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ts]:{primaries:t,whitePoint:n,transfer:sa,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:al,fromXYZ:ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}const oe=Su();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $i;class wu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=sr("canvas")),$i.width=t.width,$i.height=t.height;const i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bu=0;class wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ea(i[a].image)):r.push(Ea(i[a]))}else r=Ea(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ea(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let Eu=0;const Ta=new I;class Xe extends Ps{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=ni,i=ni,r=We,a=Oi,o=gn,c=ln,l=Xe.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Xi(),this.name="",this.source=new wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mo:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mo:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Ih;Xe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],v=c[2],f=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(d+1)/2,E=(m+1)/2,T=(h+p)/4,C=(u+v)/4,P=(g+f)/4;return x>_&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=C/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=P/r),this.set(n,i,r,e),this}let M=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-v)/M,this.z=(p-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tu extends Ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Xe(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new wc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bh extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),gr.subVectors(this.max,Ns),Zi.subVectors(t.a,Ns),Ji.subVectors(t.b,Ns),ji.subVectors(t.c,Ns),hi.subVectors(Ji,Zi),fi.subVectors(ji,Ji),bi.subVectors(Zi,ji);let e=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-bi.z,bi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,bi.z,0,-bi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-bi.y,bi.x,0];return!Aa(e,Zi,Ji,ji,gr)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,Zi,Ji,ji,gr))?!1:(vr.crossVectors(hi,fi),e=[vr.x,vr.y,vr.z],Aa(e,Zi,Ji,ji,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new I,new I,new I,new I,new I,new I,new I,new I],Mn=new I,mr=new li,Zi=new I,Ji=new I,ji=new I,hi=new I,fi=new I,bi=new I,Ns=new I,gr=new I,vr=new I,Ei=new I;function Aa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ei.fromArray(s,r);const o=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ru=new li,Us=new I,Ra=new I;class Hn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ru.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Ra)),this.expandByPoint(Us.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new I,Ca=new I,xr=new I,ui=new I,Pa=new I,_r=new I,La=new I;class Hh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ca.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ca);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=ui.dot(this.direction),c=-ui.dot(xr),l=ui.lengthSq(),h=Math.abs(1-a*a);let u,p,d,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){const v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ca).addScaledVector(xr,p),d}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){Pa.subVectors(e,t),_r.subVectors(n,t),La.crossVectors(Pa,_r);let a=this.direction.dot(La),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);const c=o*this.direction.dot(_r.crossVectors(ui,_r));if(c<0)return null;const l=o*this.direction.dot(Pa.cross(ui));if(l<0||c+l>a)return null;const h=-o*ui.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(t,e,n,i,r,a,o,c,l,h,u,p,d,g,v,f){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,p,d,g,v,f)}set(t,e,n,i,r,a,o,c,l,h,u,p,d,g,v,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=p-v*l,e[9]=-o*c,e[2]=v-p*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*h,d=c*u,g=l*h,v=l*u;e[0]=p+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*h,d=c*u,g=l*h,v=l*u;e[0]=p-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=p*l+v,e[1]=c*u,e[5]=v*l+p,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=p-v*u}else if(t.order==="XZY"){const p=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Pu)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),di.crossVectors(n,on),di.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),di.crossVectors(n,on)),di.normalize(),Mr.crossVectors(on,di),i[0]=di.x,i[4]=Mr.x,i[8]=on.x,i[1]=di.y,i[5]=Mr.y,i[9]=on.y,i[2]=di.z,i[6]=Mr.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],v=n[6],f=n[10],m=n[14],M=n[3],x=n[7],_=n[11],E=n[15],T=i[0],C=i[4],P=i[8],S=i[12],w=i[1],L=i[5],B=i[9],O=i[13],H=i[2],X=i[6],D=i[10],W=i[14],k=i[3],$=i[7],J=i[11],ct=i[15];return r[0]=a*T+o*w+c*H+l*k,r[4]=a*C+o*L+c*X+l*$,r[8]=a*P+o*B+c*D+l*J,r[12]=a*S+o*O+c*W+l*ct,r[1]=h*T+u*w+p*H+d*k,r[5]=h*C+u*L+p*X+d*$,r[9]=h*P+u*B+p*D+d*J,r[13]=h*S+u*O+p*W+d*ct,r[2]=g*T+v*w+f*H+m*k,r[6]=g*C+v*L+f*X+m*$,r[10]=g*P+v*B+f*D+m*J,r[14]=g*S+v*O+f*W+m*ct,r[3]=M*T+x*w+_*H+E*k,r[7]=M*C+x*L+_*X+E*$,r[11]=M*P+x*B+_*D+E*J,r[15]=M*S+x*O+_*W+E*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],v=t[7],f=t[11],m=t[15],M=c*d-l*p,x=o*d-l*u,_=o*p-c*u,E=a*d-l*h,T=a*p-c*h,C=a*u-o*h;return e*(v*M-f*x+m*_)-n*(g*M-f*E+m*T)+i*(g*x-v*E+m*C)-r*(g*_-v*T+f*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],v=t[13],f=t[14],m=t[15],M=u*f*l-v*p*l+v*c*d-o*f*d-u*c*m+o*p*m,x=g*p*l-h*f*l-g*c*d+a*f*d+h*c*m-a*p*m,_=h*v*l-g*u*l+g*o*d-a*v*d-h*o*m+a*u*m,E=g*u*c-h*v*c-g*o*p+a*v*p+h*o*f-a*u*f,T=e*M+n*x+i*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(v*p*r-u*f*r-v*i*d+n*f*d+u*i*m-n*p*m)*C,t[2]=(o*f*r-v*c*r+v*i*l-n*f*l-o*i*m+n*c*m)*C,t[3]=(u*c*r-o*p*r-u*i*l+n*p*l+o*i*d-n*c*d)*C,t[4]=x*C,t[5]=(h*f*r-g*p*r+g*i*d-e*f*d-h*i*m+e*p*m)*C,t[6]=(g*c*r-a*f*r-g*i*l+e*f*l+a*i*m-e*c*m)*C,t[7]=(a*p*r-h*c*r+h*i*l-e*p*l-a*i*d+e*c*d)*C,t[8]=_*C,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*m-e*u*m)*C,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*m+e*o*m)*C,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*C,t[12]=E*C,t[13]=(h*v*i-g*u*i+g*n*p-e*v*p-h*n*f+e*u*f)*C,t[14]=(g*o*i-a*v*i-g*n*c+e*v*c+a*n*f-e*o*f)*C,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*p+e*o*p)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,p=r*l,d=r*h,g=r*u,v=a*h,f=a*u,m=o*u,M=c*l,x=c*h,_=c*u,E=n.x,T=n.y,C=n.z;return i[0]=(1-(v+m))*E,i[1]=(d+_)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(p+m))*T,i[6]=(f+M)*T,i[7]=0,i[8]=(g+x)*C,i[9]=(f-M)*C,i[10]=(1-(p+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;if(t.x=i[12],t.y=i[13],t.z=i[14],this.determinant()===0)return n.set(1,1,1),e.identity(),this;let r=Qi.set(i[0],i[1],i[2]).length();const a=Qi.set(i[4],i[5],i[6]).length(),o=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),yn.copy(this);const l=1/r,h=1/a,u=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Fn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ra)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Fn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Fn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ra)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new I,yn=new kt,Cu=new I(0,0,0),Pu=new I(1,1,1),di=new I,Mr=new I,on=new I,cl=new kt,ll=new Tn;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lu=0;const hl=new I,ts=new Tn,qn=new kt,yr=new I,Fs=new I,Iu=new I,Du=new Tn,fl=new I(1,0,0),ul=new I(0,1,0),dl=new I(0,0,1),pl={type:"added"},Nu={type:"removed"},es={type:"childadded",child:null},Ia={type:"childremoved",child:null};class Be extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new I,e=new sn,n=new Tn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new Kt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(dl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Fs,yr,this.up):qn.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix(qn),i&&(qn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(qn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),es.child=t,this.dispatchEvent(es),es.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Be.DEFAULT_UP=new I(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new I,Yn=new I,Da=new I,Kn=new I,ns=new I,is=new I,ml=new I,Na=new I,Ua=new I,Fa=new I,Oa=new de,ka=new de,za=new de;class bn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Yn.subVectors(n,e),Da.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Yn),c=Sn.dot(Da),l=Yn.dot(Yn),h=Yn.dot(Da),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Oa.setScalar(0),ka.setScalar(0),za.setScalar(0),Oa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,n),za.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(za,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Yn.subVectors(t,e),Sn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ns.subVectors(i,n),is.subVectors(r,n),Na.subVectors(t,n);const c=ns.dot(Na),l=is.dot(Na);if(c<=0&&l<=0)return e.copy(n);Ua.subVectors(t,i);const h=ns.dot(Ua),u=is.dot(Ua);if(h>=0&&u<=h)return e.copy(i);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ns,a);Fa.subVectors(t,r);const d=ns.dot(Fa),g=is.dot(Fa);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(is,o);const f=h*g-d*u;if(f<=0&&u-h>=0&&d-g>=0)return ml.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(ml,o);const m=1/(f+v+p);return a=v*m,o=p*m,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Ba(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=yu(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return oe.workingToColorSpace(Ve.copy(this),t),Math.round(te(Ve.r*255,0,255))*65536+Math.round(te(Ve.g*255,0,255))*256+Math.round(te(Ve.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=dn){oe.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Sr);const n=Sa(pi.h,Sr.h,e),i=Sa(pi.s,Sr.s,e),r=Sa(pi.l,Sr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new le;le.NAMES=Gh;let Uu=0;class ha extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=ys,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=lo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bc extends ha{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new I,wr=new vt;let Fu=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}}class Wh extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xh extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ou=0;const fn=new kt,Ha=new Be,ss=new I,cn=new li,Os=new li,Fe=new I;class Te extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Xh:Wh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(cn.min,Os.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,Os.max),cn.expandByPoint(Fe)):(cn.expandByPoint(Os.min),cn.expandByPoint(Os.max))}cn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(t,l),Fe.add(ss)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new I,c[P]=new I;const l=new I,h=new I,u=new I,p=new vt,d=new vt,g=new vt,v=new I,f=new I;function m(P,S,w){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(p),g.sub(p);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),f.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(v),o[S].add(v),o[w].add(v),c[P].add(f),c[S].add(f),c[w].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,S=M.length;P<S;++P){const w=M[P],L=w.start,B=w.count;for(let O=L,H=L+B;O<H;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new I,_=new I,E=new I,T=new I;function C(P){E.fromBufferAttribute(i,P),T.copy(E);const S=o[P];x.copy(S),x.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(T,S);const L=_.dot(c[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,S=M.length;P<S;++P){const w=M[P],L=w.start,B=w.count;for(let O=L,H=L+B;O<H;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),v=t.getX(p+1),f=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)p[g++]=l[d++]}return new ge(p,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new kt,Ti=new Hh,br=new Hn,vl=new I,Er=new I,Tr=new I,Ar=new I,Va=new I,Rr=new I,xl=new I,Cr=new I;class Pe extends Be{constructor(t=new Te,e=new bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Va.fromBufferAttribute(u,t),a?Rr.addScaledVector(Va,h):Rr.addScaledVector(Va.sub(e),h))}e.add(Rr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(br.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(br,vl)===null||Ti.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(gl.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],m=a[f.materialIndex],M=Math.max(f.start,d.start),x=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,E=x;_<E;_+=3){const T=o.getX(_),C=o.getX(_+1),P=o.getX(_+2);i=Pr(this,m,t,n,l,h,u,T,C,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let f=g,m=v;f<m;f+=3){const M=o.getX(f),x=o.getX(f+1),_=o.getX(f+2);i=Pr(this,a,t,n,l,h,u,M,x,_),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],m=a[f.materialIndex],M=Math.max(f.start,d.start),x=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let _=M,E=x;_<E;_+=3){const T=_,C=_+1,P=_+2;i=Pr(this,m,t,n,l,h,u,T,C,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let f=g,m=v;f<m;f+=3){const M=f,x=f+1,_=f+2;i=Pr(this,a,t,n,l,h,u,M,x,_),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function ku(s,t,e,n,i,r,a,o){let c;if(t.side===ze?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ai,o),c===null)return null;Cr.copy(o),Cr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Cr);return l<e.near||l>e.far?null:{distance:l,point:Cr.clone(),object:s}}function Pr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Er),s.getVertexPosition(c,Tr),s.getVertexPosition(l,Ar);const h=ku(s,t,e,n,Er,Tr,Ar,xl);if(h){const u=new I;bn.getBarycoord(xl,Er,Tr,Ar,u),i&&(h.uv=bn.getInterpolatedAttribute(i,o,c,l,u,new vt)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,c,l,u,new vt)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new I,materialIndex:0};bn.getNormal(Er,Tr,Ar,p.normal),h.face=p,h.barycoord=u}return h}class qi extends Te{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(v,f,m,M,x,_,E,T,C,P,S){const w=_/C,L=E/P,B=_/2,O=E/2,H=T/2,X=C+1,D=P+1;let W=0,k=0;const $=new I;for(let J=0;J<D;J++){const ct=J*L-O;for(let Pt=0;Pt<X;Pt++){const It=Pt*w-B;$[v]=It*M,$[f]=ct*x,$[m]=H,l.push($.x,$.y,$.z),$[v]=0,$[f]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Pt/C),u.push(1-J/P),W+=1}}for(let J=0;J<P;J++)for(let ct=0;ct<C;ct++){const Pt=p+ct+X*J,It=p+ct+X*(J+1),qt=p+(ct+1)+X*(J+1),Zt=p+(ct+1)+X*J;c.push(Pt,It,Zt),c.push(It,qt,Zt),k+=6}o.addGroup(d,k,S),d+=k,p+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=As(s[e]);for(const i in n)t[i]=n[i]}return t}function zu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function qh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Yh={clone:As,merge:Ke};var Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends ha{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new I,_l=new vt,Ml=new vt;class pn extends Kh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,_l,Ml),e.subVectors(Ml,_l)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,as=1;class Vu extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(rs,as,t,e);i.layers=this.layers,this.add(i);const r=new pn(rs,as,t,e);r.layers=this.layers,this.add(r);const a=new pn(rs,as,t,e);a.layers=this.layers,this.add(a);const o=new pn(rs,as,t,e);o.layers=this.layers,this.add(o);const c=new pn(rs,as,t,e);c.layers=this.layers,this.add(c);const l=new pn(rs,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $h extends Xe{constructor(t=[],e=Bi,n,i,r,a,o,c,l,h){super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zh extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $h(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:si});r.uniforms.tEquirect.value=e;const a=new Pe(i,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=We),new Vu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ii extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gu={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),m=this._getHandJoint(l,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Wu extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yl=new I,Sl=new de,wl=new de,Xu=new I,bl=new kt,Lr=new I,Wa=new Hn,El=new kt,Xa=new Hh;class Jh extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qc,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lr),this.boundingBox.expandByPoint(Lr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Lr),this.boundingSphere.expandByPoint(Lr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),t.ray.intersectsSphere(Wa)!==!1&&(El.copy(i).invert(),Xa.copy(t.ray).applyMatrix4(El),!(this.boundingBox!==null&&Xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Sl.fromBufferAttribute(i.attributes.skinIndex,t),wl.fromBufferAttribute(i.attributes.skinWeight,t),yl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=wl.getComponent(r);if(a!==0){const o=Sl.getComponent(r);bl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Xu.copy(yl).applyMatrix4(bl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ec extends Be{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Tc extends Xe{constructor(t=null,e=1,n=1,i,r,a,o,c,l=ke,h=ke,u,p){super(null,a,o,c,l,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Tl=new kt,qu=new kt;class fa{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:qu;Tl.multiplyMatrices(o,e[r]),Tl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new fa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Tc(e,t,t,gn,mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new Ec),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Bn extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new kt,Al=new kt,Ir=[],Rl=new li,Yu=new kt,ks=new Pe,zs=new Hn;class Mi extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Rl.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(Rl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),zs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),Al.multiplyMatrices(n,os),ks.matrixWorld=Al,ks.raycast(t,Ir);for(let a=0,o=Ir.length;a<o;a++){const c=Ir[a];c.instanceId=r,c.object=this,e.push(c)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(i*this.count),i,this.count,vc,mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new I,Ku=new I,$u=new Kt;class Ii{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=qa.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$u.getNormalMatrix(t),i=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Hn,Zu=new vt(.5,.5),Dr=new I;class Ac{constructor(t=new Ii,e=new Ii,n=new Ii,i=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],v=r[9],f=r[10],m=r[11],M=r[12],x=r[13],_=r[14],E=r[15];if(i[0].setComponents(l-a,d-h,m-g,E-M).normalize(),i[1].setComponents(l+a,d+h,m+g,E+M).normalize(),i[2].setComponents(l+o,d+u,m+v,E+x).normalize(),i[3].setComponents(l-o,d-u,m-v,E-x).normalize(),n)i[4].setComponents(c,p,f,_).normalize(),i[5].setComponents(l-c,d-p,m-f,E-_).normalize();else if(i[4].setComponents(l-c,d-p,m-f,E-_).normalize(),e===Fn)i[5].setComponents(l+c,d+p,m+f,E+_).normalize();else if(e===ra)i[5].setComponents(c,p,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=Zu.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Dr.x=i.normal.x>0?t.max.x:t.min.x,Dr.y=i.normal.y>0?t.max.y:t.min.y,Dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ar extends Xe{constructor(t,e,n=zn,i,r,a,o=ke,c=ke,l,h=ci,u=1){if(h!==ci&&h!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ju extends ar{constructor(t,e=zn,n=Bi,i,r,a=ke,o=ke,c,l=ci){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class jh extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ua extends Te{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],p=[],d=[];let g=0;const v=[],f=n/2;let m=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(d,2));function M(){const _=new I,E=new I;let T=0;const C=(e-t)/n;for(let P=0;P<=r;P++){const S=[],w=P/r,L=w*(e-t)+t;for(let B=0;B<=i;B++){const O=B/i,H=O*c+o,X=Math.sin(H),D=Math.cos(H);E.x=L*X,E.y=-w*n+f,E.z=L*D,u.push(E.x,E.y,E.z),_.set(X,C,D).normalize(),p.push(_.x,_.y,_.z),d.push(O,1-w),S.push(g++)}v.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){const w=v[S][P],L=v[S+1][P],B=v[S+1][P+1],O=v[S][P+1];(t>0||S!==0)&&(h.push(w,L,O),T+=3),(e>0||S!==r-1)&&(h.push(L,B,O),T+=3)}l.addGroup(m,T,0),m+=T}function x(_){const E=g,T=new vt,C=new I;let P=0;const S=_===!0?t:e,w=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,f*w,0),p.push(0,w,0),d.push(.5,.5),g++;const L=g;for(let B=0;B<=i;B++){const H=B/i*c+o,X=Math.cos(H),D=Math.sin(H);C.x=S*D,C.y=f*w,C.z=S*X,u.push(C.x,C.y,C.z),p.push(0,w,0),T.x=X*.5+.5,T.y=D*.5*w+.5,d.push(T.x,T.y),g++}for(let B=0;B<i;B++){const O=E+B,H=L+B;_===!0?h.push(H,H+1,O):h.push(H+1,H,O),P+=3}l.addGroup(m,P,_===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rc extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new I,_=new I,E=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],x),d(e[T+1],_),d(e[T+2],E),c(x,_,E,M)}function c(M,x,_,E){const T=E+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const S=M.clone().lerp(_,P/T),w=x.clone().lerp(_,P/T),L=T-P;for(let B=0;B<=L;B++)B===0&&P===T?C[P][B]=S:C[P][B]=S.clone().lerp(w,B/L)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){const w=Math.floor(S/2);S%2===0?(p(C[P][w+1]),p(C[P+1][w]),p(C[P][w])):(p(C[P][w+1]),p(C[P+1][w+1]),p(C[P+1][w]))}}function l(M){const x=new I;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(M),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const M=new I;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const _=f(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;a.push(_,1-E)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const x=a[M+0],_=a[M+2],E=a[M+4],T=Math.max(x,_,E),C=Math.min(x,_,E);T>.9&&C<.1&&(x<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function d(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const M=new I,x=new I,_=new I,E=new I,T=new vt,C=new vt,P=new vt;for(let S=0,w=0;S<r.length;S+=9,w+=6){M.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[w+0],a[w+1]),C.set(a[w+2],a[w+3]),P.set(a[w+4],a[w+5]),E.copy(M).add(x).add(_).divideScalar(3);const L=f(E);v(T,w+0,M,L),v(C,w+2,x,L),v(P,w+4,_,L)}}function v(M,x,_,E){E<0&&M.x===1&&(a[x]=M.x-1),_.x===0&&_.z===0&&(a[x]=E/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.vertices,t.indices,t.radius,t.detail)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],p=n[i+1]-h,d=(a-h)/p;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new vt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],a=[],o=new I,c=new kt;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(te(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cc extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new vt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ju extends Cc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,d*=h,i(a,o,p,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Nr=new I,Ya=new Pc,Ka=new Pc,$a=new Pc;class Qu extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Nr.subVectors(i[0],i[1]).add(i[0]),l=Nr);const u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Nr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),f=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Ya.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,v,f),Ka.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,v,f),$a.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(Ya.calc(c),Ka.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function td(s,t){const e=1-s;return e*e*t}function ed(s,t){return 2*(1-s)*s*t}function nd(s,t){return s*s*t}function Qs(s,t,e,n){return td(s,t)+ed(s,e)+nd(s,n)}function id(s,t){const e=1-s;return e*e*e*t}function sd(s,t){const e=1-s;return 3*e*e*s*t}function rd(s,t){return 3*(1-s)*s*s*t}function ad(s,t){return s*s*s*t}function tr(s,t,e,n,i){return id(s,t)+sd(s,e)+rd(s,n)+ad(s,i)}class Qh extends Vn{constructor(t=new vt,e=new vt,n=new vt,i=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class od extends Vn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y),tr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tf extends Vn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cd extends Vn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ef extends Vn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ld extends Vn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y),Qs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Cl(o,c.x,l.x,h.x,u.x),Cl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new vt().fromArray(i))}return this}}var ec=Object.freeze({__proto__:null,ArcCurve:ju,CatmullRomCurve3:Qu,CubicBezierCurve:Qh,CubicBezierCurve3:od,EllipseCurve:Cc,LineCurve:tf,LineCurve3:cd,QuadraticBezierCurve:ef,QuadraticBezierCurve3:ld,SplineCurve:nf});class hd extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ec[i.type]().fromJSON(i))}return this}}class nc extends hd{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tf(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ef(this.currentPoint.clone(),new vt(t,e),new vt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Qh(this.currentPoint.clone(),new vt(t,e),new vt(n,i),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Cc(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sf extends nc{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new nc().fromJSON(i))}return this}}function fd(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=rf(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=gd(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let p=e;p<i;p+=e){const d=s[p],g=s[p+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return or(r,a,e,o,c,l,0),a}function rf(s,t,e,n,i){let r;if(i===Ad(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pl(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pl(a/n|0,s[a],s[a+1],r);return r&&Rs(r,r.next)&&(lr(r),r=r.next),r}function Hi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Se(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(s,t,e,n,i,r,a){if(!s)return;!a&&r&&yd(s,n,i,r);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?dd(s,n,i,r):ud(s)){t.push(c.i,s.i,l.i),lr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=pd(Hi(s),t),or(s,t,e,n,i,r,2)):a===2&&md(s,t,e,n,i,r):or(Hi(s),t,e,n,i,r,1);break}}}function ud(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),p=Math.max(i,r,a),d=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&Zs(i,o,r,c,a,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dd(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Se(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,p=a.y,d=Math.min(o,c,l),g=Math.min(h,u,p),v=Math.max(o,c,l),f=Math.max(h,u,p),m=ic(d,g,t,e,n),M=ic(v,f,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=m&&_&&_.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=f&&x!==i&&x!==a&&Zs(o,h,c,u,l,p,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=f&&_!==i&&_!==a&&Zs(o,h,c,u,l,p,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=f&&x!==i&&x!==a&&Zs(o,h,c,u,l,p,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=f&&_!==i&&_!==a&&Zs(o,h,c,u,l,p,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pd(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Rs(n,i)&&of(n,e,e.next,i)&&cr(n,i)&&cr(i,n)&&(t.push(n.i,e.i,i.i),lr(e),lr(e.next),e=s=i),e=e.next}while(e!==s);return Hi(e)}function md(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bd(a,o)){let c=cf(a,o);a=Hi(a,a.next),c=Hi(c,c.next),or(a,t,e,n,i,r,0),or(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gd(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=rf(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(wd(l))}i.sort(vd);for(let r=0;r<i.length;r++)e=xd(i[r],e);return e}function vd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function xd(s,t){const e=_d(s,t);if(!e)return t;const n=cf(e,s);return Hi(n,n.next),Hi(e,e.next)}function _d(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(Rs(s,e))return e;do{if(Rs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&af(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);cr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Md(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Md(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function yd(s,t,e,n){let i=s;do i.z===0&&(i.z=ic(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Sd(i)}function Sd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ic(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function wd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function af(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zs(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&af(s,t,e,n,i,r,a,o)}function bd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ed(s,t)&&(cr(s,t)&&cr(t,s)&&Td(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Rs(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Rs(s,t){return s.x===t.x&&s.y===t.y}function of(s,t,e,n){const i=Fr(Se(s,t,e)),r=Fr(Se(s,t,n)),a=Fr(Se(e,n,s)),o=Fr(Se(e,n,t));return!!(i!==r&&a!==o||i===0&&Ur(s,e,t)||r===0&&Ur(s,n,t)||a===0&&Ur(e,s,n)||o===0&&Ur(e,t,n))}function Ur(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fr(s){return s>0?1:s<0?-1:0}function Ed(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function cr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function Td(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function cf(s,t){const e=sc(s.i,s.x,s.y),n=sc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pl(s,t,e,n){const i=sc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ad(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Rd{static triangulate(t,e,n=2){return fd(t,e,n)}}class xs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return xs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ll(t),Il(n,t);let a=t.length;e.forEach(Ll);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Il(n,e[c]);const o=Rd.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Ll(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Il(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Lc extends Te{constructor(t=new sf([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Cd;let x,_=!1,E,T,C,P;if(m){x=m.getSpacedPoints(h),_=!0,p=!1;const et=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,et),T=new I,C=new I,P=new I}p||(f=0,d=0,g=0,v=0);const S=o.extractPoints(l);let w=S.shape;const L=S.holes;if(!xs.isClockWise(w)){w=w.reverse();for(let et=0,ot=L.length;et<ot;et++){const rt=L[et];xs.isClockWise(rt)&&(L[et]=rt.reverse())}}function O(et){const rt=10000000000000001e-36;let _t=et[0];for(let b=1;b<=et.length;b++){const nt=b%et.length,j=et[nt],At=j.x-_t.x,Q=j.y-_t.y,R=At*At+Q*Q,y=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(_t.x),Math.abs(_t.y)),N=rt*y*y;if(R<=N){et.splice(nt,1),b--;continue}_t=j}}O(w),L.forEach(O);const H=L.length,X=w;for(let et=0;et<H;et++){const ot=L[et];w=w.concat(ot)}function D(et,ot,rt){return ot||ae("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ot,rt)}const W=w.length;function k(et,ot,rt){let _t,b,nt;const j=et.x-ot.x,At=et.y-ot.y,Q=rt.x-et.x,R=rt.y-et.y,y=j*j+At*At,N=j*R-At*Q;if(Math.abs(N)>Number.EPSILON){const q=Math.sqrt(y),tt=Math.sqrt(Q*Q+R*R),V=ot.x-At/q,wt=ot.y+j/q,mt=rt.x-R/tt,Dt=rt.y+Q/tt,Ht=((mt-V)*R-(Dt-wt)*Q)/(j*R-At*Q);_t=V+j*Ht-et.x,b=wt+At*Ht-et.y;const lt=_t*_t+b*b;if(lt<=2)return new vt(_t,b);nt=Math.sqrt(lt/2)}else{let q=!1;j>Number.EPSILON?Q>Number.EPSILON&&(q=!0):j<-Number.EPSILON?Q<-Number.EPSILON&&(q=!0):Math.sign(At)===Math.sign(R)&&(q=!0),q?(_t=-At,b=j,nt=Math.sqrt(y)):(_t=j,b=At,nt=Math.sqrt(y/2))}return new vt(_t/nt,b/nt)}const $=[];for(let et=0,ot=X.length,rt=ot-1,_t=et+1;et<ot;et++,rt++,_t++)rt===ot&&(rt=0),_t===ot&&(_t=0),$[et]=k(X[et],X[rt],X[_t]);const J=[];let ct,Pt=$.concat();for(let et=0,ot=H;et<ot;et++){const rt=L[et];ct=[];for(let _t=0,b=rt.length,nt=b-1,j=_t+1;_t<b;_t++,nt++,j++)nt===b&&(nt=0),j===b&&(j=0),ct[_t]=k(rt[_t],rt[nt],rt[j]);J.push(ct),Pt=Pt.concat(ct)}let It;if(f===0)It=xs.triangulateShape(X,L);else{const et=[],ot=[];for(let rt=0;rt<f;rt++){const _t=rt/f,b=d*Math.cos(_t*Math.PI/2),nt=g*Math.sin(_t*Math.PI/2)+v;for(let j=0,At=X.length;j<At;j++){const Q=D(X[j],$[j],nt);dt(Q.x,Q.y,-b),_t===0&&et.push(Q)}for(let j=0,At=H;j<At;j++){const Q=L[j];ct=J[j];const R=[];for(let y=0,N=Q.length;y<N;y++){const q=D(Q[y],ct[y],nt);dt(q.x,q.y,-b),_t===0&&R.push(q)}_t===0&&ot.push(R)}}It=xs.triangulateShape(et,ot)}const qt=It.length,Zt=g+v;for(let et=0;et<W;et++){const ot=p?D(w[et],Pt[et],Zt):w[et];_?(C.copy(E.normals[0]).multiplyScalar(ot.x),T.copy(E.binormals[0]).multiplyScalar(ot.y),P.copy(x[0]).add(C).add(T),dt(P.x,P.y,P.z)):dt(ot.x,ot.y,0)}for(let et=1;et<=h;et++)for(let ot=0;ot<W;ot++){const rt=p?D(w[ot],Pt[ot],Zt):w[ot];_?(C.copy(E.normals[et]).multiplyScalar(rt.x),T.copy(E.binormals[et]).multiplyScalar(rt.y),P.copy(x[et]).add(C).add(T),dt(P.x,P.y,P.z)):dt(rt.x,rt.y,u/h*et)}for(let et=f-1;et>=0;et--){const ot=et/f,rt=d*Math.cos(ot*Math.PI/2),_t=g*Math.sin(ot*Math.PI/2)+v;for(let b=0,nt=X.length;b<nt;b++){const j=D(X[b],$[b],_t);dt(j.x,j.y,u+rt)}for(let b=0,nt=L.length;b<nt;b++){const j=L[b];ct=J[b];for(let At=0,Q=j.length;At<Q;At++){const R=D(j[At],ct[At],_t);_?dt(R.x,R.y+x[h-1].y,x[h-1].x+rt):dt(R.x,R.y,u+rt)}}}Z(),st();function Z(){const et=i.length/3;if(p){let ot=0,rt=W*ot;for(let _t=0;_t<qt;_t++){const b=It[_t];pt(b[2]+rt,b[1]+rt,b[0]+rt)}ot=h+f*2,rt=W*ot;for(let _t=0;_t<qt;_t++){const b=It[_t];pt(b[0]+rt,b[1]+rt,b[2]+rt)}}else{for(let ot=0;ot<qt;ot++){const rt=It[ot];pt(rt[2],rt[1],rt[0])}for(let ot=0;ot<qt;ot++){const rt=It[ot];pt(rt[0]+W*h,rt[1]+W*h,rt[2]+W*h)}}n.addGroup(et,i.length/3-et,0)}function st(){const et=i.length/3;let ot=0;bt(X,ot),ot+=X.length;for(let rt=0,_t=L.length;rt<_t;rt++){const b=L[rt];bt(b,ot),ot+=b.length}n.addGroup(et,i.length/3-et,1)}function bt(et,ot){let rt=et.length;for(;--rt>=0;){const _t=rt;let b=rt-1;b<0&&(b=et.length-1);for(let nt=0,j=h+f*2;nt<j;nt++){const At=W*nt,Q=W*(nt+1),R=ot+_t+At,y=ot+b+At,N=ot+b+Q,q=ot+_t+Q;Yt(R,y,N,q)}}}function dt(et,ot,rt){c.push(et),c.push(ot),c.push(rt)}function pt(et,ot,rt){se(et),se(ot),se(rt);const _t=i.length/3,b=M.generateTopUV(n,i,_t-3,_t-2,_t-1);Vt(b[0]),Vt(b[1]),Vt(b[2])}function Yt(et,ot,rt,_t){se(et),se(ot),se(_t),se(ot),se(rt),se(_t);const b=i.length/3,nt=M.generateSideWallUV(n,i,b-6,b-3,b-2,b-1);Vt(nt[0]),Vt(nt[1]),Vt(nt[3]),Vt(nt[1]),Vt(nt[2]),Vt(nt[3])}function se(et){i.push(c[et*3+0]),i.push(c[et*3+1]),i.push(c[et*3+2])}function Vt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ec[i.type]().fromJSON(i)),new Lc(n,t.options)}}const Cd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new vt(r,a),new vt(o,c),new vt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new vt(a,1-c),new vt(l,1-u),new vt(p,1-g),new vt(v,1-m)]:[new vt(o,1-c),new vt(h,1-u),new vt(d,1-g),new vt(f,1-m)]}};function Pd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fr extends Rc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class je extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,p=e/c,d=[],g=[],v=[],f=[];for(let m=0;m<h;m++){const M=m*p-a;for(let x=0;x<l;x++){const _=x*u-r;g.push(_,-M,0),v.push(0,0,1),f.push(x/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const x=M+l*m,_=M+l*(m+1),E=M+1+l*(m+1),T=M+1+l*m;d.push(x,_,T),d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ic extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,p=new I,d=[],g=[],v=[],f=[];for(let m=0;m<=n;m++){const M=[],x=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),f.push(T+_,1-x),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const x=h[m][M+1],_=h[m][M],E=h[m+1][M],T=h[m+1][M+1];(m!==0||a>0)&&d.push(x,_,T),(m!==n-1||c<Math.PI)&&d.push(_,E,T)}this.setIndex(d),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ld extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Id extends ha{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dd extends ha{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Za={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Nd{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ud=new Nd;class Dc{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";const cs=new WeakMap;class Fd extends Dc{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=cs.get(a);u===void 0&&(u=[],cs.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=sr("img");function c(){h(),e&&e(this);const u=cs.get(this)||[];for(let p=0;p<u.length;p++){const d=u[p];d.onLoad&&d.onLoad(this)}cs.delete(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),Za.remove(`image:${t}`);const p=cs.get(this)||[];for(let d=0;d<p.length;d++){const g=p[d];g.onError&&g.onError(u)}cs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class lf extends Dc{constructor(t){super(t)}load(t,e,n,i){const r=new Xe,a=new Fd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Od extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const Ja=new kt,Dl=new I,Nl=new I;class kd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dl),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nc extends Kh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zd extends kd{constructor(){super(new Nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bd extends Od{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new zd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Hd extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Vd extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Ul(s,t,e,n){const i=Gd(n);switch(e){case Oh:return s*t;case vc:return s*t/i.components*i.byteLength;case xc:return s*t/i.components*i.byteLength;case Es:return s*t*2/i.components*i.byteLength;case _c:return s*t*2/i.components*i.byteLength;case kh:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case Mc:return s*t*4/i.components*i.byteLength;case Zr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:case Eo:return Math.max(s,16)*Math.max(t,8)/4;case So:case bo:return Math.max(s,8)*Math.max(t,8)/2;case To:case Ao:case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Lo:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Ko:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zo:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(s){switch(s){case ln:case Dh:return{byteLength:1,components:1};case nr:case Nh:case oi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case zn:case pc:case mn:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dc}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dc);function hf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wd(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
#endif`,Op=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Gp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Wp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,v0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Kd,alphatest_fragment:$d,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:Qd,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:fp,color_pars_vertex:up,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:vp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:Mp,colorspace_fragment:yp,colorspace_pars_fragment:Sp,envmap_fragment:wp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ep,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Op,envmap_vertex:Ap,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Dp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Up,lights_pars_begin:Fp,lights_toon_fragment:kp,lights_toon_pars_fragment:zp,lights_phong_fragment:Bp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Gp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:hm,normal_pars_vertex:fm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:Mm,project_vertex:ym,dithering_fragment:Sm,dithering_pars_fragment:wm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Im,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:km,transmission_pars_fragment:zm,uv_pars_fragment:Bm,uv_pars_vertex:Hm,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Km,cube_frag:$m,depth_vert:Zm,depth_frag:Jm,distance_vert:jm,distance_frag:Qm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:c0,meshmatcap_frag:l0,meshnormal_vert:h0,meshnormal_frag:f0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:v0,points_vert:x0,points_frag:_0,shadow_vert:M0,shadow_frag:y0,sprite_vert:S0,sprite_frag:w0},St={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new le(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([St.points,St.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([St.common,St.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([St.sprite,St.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:Ke([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:Ke([St.lights,St.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Nn.physical={uniforms:Ke([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Or={r:0,b:0,g:0},Ri=new sn,b0=new kt;function E0(s,t,e,n,i,r,a){const o=new le(0);let c=r===!0?0:1,l,h,u=null,p=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const E=g(x);E===null?m(o,c):E&&E.isColor&&(m(E,1),_=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(x,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===la)?(h===void 0&&(h=new Pe(new qi(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:As(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(_.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Ri)),h.material.toneMapped=oe.getTransfer(E.colorSpace)!==ue,(u!==E||p!==E.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,p=E.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Pe(new je(2,2),new qe({name:"BackgroundMaterial",uniforms:As(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=oe.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||p!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,p=E.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Or,qh(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(o,c)},render:v,addToRenderList:f,dispose:M}}function T0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,a=!1;function o(w,L,B,O,H){let X=!1;const D=u(O,B,L);r!==D&&(r=D,l(r.object)),X=d(w,O,B,H),X&&g(w,O,B,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(w,L,B,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,B){const O=B.wireframe===!0;let H=n[w.id];H===void 0&&(H={},n[w.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let D=X[O];return D===void 0&&(D=p(c()),X[O]=D),D}function p(w){const L=[],B=[],O=[];for(let H=0;H<e;H++)L[H]=0,B[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:O,object:w,attributes:{},index:null}}function d(w,L,B,O){const H=r.attributes,X=L.attributes;let D=0;const W=B.getAttributes();for(const k in W)if(W[k].location>=0){const J=H[k];let ct=X[k];if(ct===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),J===void 0||J.attribute!==ct||ct&&J.data!==ct.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function g(w,L,B,O){const H={},X=L.attributes;let D=0;const W=B.getAttributes();for(const k in W)if(W[k].location>=0){let J=X[k];J===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));const ct={};ct.attribute=J,J&&J.data&&(ct.data=J.data),H[k]=ct,D++}r.attributes=H,r.attributesNum=D,r.index=O}function v(){const w=r.newAttributes;for(let L=0,B=w.length;L<B;L++)w[L]=0}function f(w){m(w,0)}function m(w,L){const B=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;B[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),H[w]!==L&&(s.vertexAttribDivisor(w,L),H[w]=L)}function M(){const w=r.newAttributes,L=r.enabledAttributes;for(let B=0,O=L.length;B<O;B++)L[B]!==w[B]&&(s.disableVertexAttribArray(B),L[B]=0)}function x(w,L,B,O,H,X,D){D===!0?s.vertexAttribIPointer(w,L,B,H,X):s.vertexAttribPointer(w,L,B,O,H,X)}function _(w,L,B,O){v();const H=O.attributes,X=B.getAttributes(),D=L.defaultAttributeValues;for(const W in X){const k=X[W];if(k.location>=0){let $=H[W];if($===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){const J=$.normalized,ct=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;const It=Pt.buffer,qt=Pt.type,Zt=Pt.bytesPerElement,Z=qt===s.INT||qt===s.UNSIGNED_INT||$.gpuType===pc;if($.isInterleavedBufferAttribute){const st=$.data,bt=st.stride,dt=$.offset;if(st.isInstancedInterleavedBuffer){for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt,st.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<k.locationSize;pt++)f(k.location+pt);s.bindBuffer(s.ARRAY_BUFFER,It);for(let pt=0;pt<k.locationSize;pt++)x(k.location+pt,ct/k.locationSize,qt,J,bt*Zt,(dt+ct/k.locationSize*pt)*Zt,Z)}else{if($.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)m(k.location+st,$.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<k.locationSize;st++)f(k.location+st);s.bindBuffer(s.ARRAY_BUFFER,It);for(let st=0;st<k.locationSize;st++)x(k.location+st,ct/k.locationSize,qt,J,ct*Zt,ct/k.locationSize*st*Zt,Z)}}else if(D!==void 0){const J=D[W];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(k.location,J);break;case 3:s.vertexAttrib3fv(k.location,J);break;case 4:s.vertexAttrib4fv(k.location,J);break;default:s.vertexAttrib1fv(k.location,J)}}}}M()}function E(){P();for(const w in n){const L=n[w];for(const B in L){const O=L[B];for(const H in O)h(O[H].object),delete O[H];delete L[B]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const B in L){const O=L[B];for(const H in O)h(O[H].object),delete O[H];delete L[B]}delete n[w.id]}function C(w){for(const L in n){const B=n[L];if(B[w.id]===void 0)continue;const O=B[w.id];for(const H in O)h(O[H].object),delete O[H];delete B[w.id]}}function P(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function A0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,p){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function R0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ln&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==mn&&!P)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,maxSamples:E,samples:T}}function C0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ii,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):l();else{const M=r?0:n,x=M*4;let _=m.clippingState||null;c.value=_,_=h(g,p,x,d);for(let E=0;E!==x;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=c.value,g!==!0||f===null){const m=d+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let x=0,_=d;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(M,o),a.normal.toArray(f,_),f[_+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function P0(s){let t=new WeakMap;function e(a,o){return o===xo?a.mapping=Bi:o===_o&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xo||o===_o)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zh(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const xi=4,Fl=[.125,.215,.35,.446,.526,.582],Ni=20,L0=256,Bs=new Nc,Ol=new le;let ja=null,Qa=0,to=0,eo=!1;const I0=new I;class kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=I0}=r;ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:oi,format:gn,colorSpace:Ts,depthBuffer:!1},i=zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=D0(r)),this._blurMaterial=U0(r,t,e),this._ggxMaterial=N0(r,t,e)}return i}_compileMaterial(t){const e=new Pe(new Te,t);this._renderer.compile(e,Bs)}_sceneToCubeUV(t,e,n,i,r){const c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Ol),u.toneMapping=En,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new qi,new bc({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,f=v.material;let m=!1;const M=t.background;M?M.isColor&&(f.color.copy(M),t.background=null,m=!0):(f.color.copy(Ol),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));const E=this._cubeSize;ls(i,_*E,x>2?E:0,E,E),u.setRenderTarget(i),m&&u.render(v,c),u.render(t,c)}u.toneMapping=d,u.autoClear=p,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Bi||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ls(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Bs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),p=0+l*1.25,d=u*p,{_lodMax:g}=this,v=this._sizeLods[n],f=3*v*(n>g-xi?n-g+xi:0),m=4*(this._cubeSize-v);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=g-e,ls(r,f,m,3*v,2*v),i.setRenderTarget(r),i.render(o,Bs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,ls(t,f,m,3*v,2*v),i.setRenderTarget(t),i.render(o,Bs)}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ae("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[i];u.material=l;const p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),v=r/g,f=isFinite(r)?1+Math.floor(h*v):Ni;f>Ni&&Wt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ni}`);const m=[];let M=0;for(let C=0;C<Ni;++C){const P=C/v,S=Math.exp(-P*P/2);m.push(S),C===0?M+=S:C<f&&(M+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const _=this._sizeLods[i],E=3*_*(i>x-xi?i-x+xi:0),T=4*(this._cubeSize-_);ls(e,E,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Bs)}}function D0(s){const t=[],e=[],n=[];let i=s;const r=s-xi+1+Fl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-xi?c=Fl[a-s+xi-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,f=2,m=1,M=new Float32Array(v*g*d),x=new Float32Array(f*g*d),_=new Float32Array(m*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,P=T>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];M.set(S,v*g*T),x.set(p,f*g*T);const w=[T,T,T,T,T,T];_.set(w,m*g*T)}const E=new Te;E.setAttribute("position",new ge(M,v)),E.setAttribute("uv",new ge(x,f)),E.setAttribute("faceIndex",new ge(_,m)),n.push(new Pe(E,null)),i>xi&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function zl(s,t,e){const n=new kn(s,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function N0(s,t,e){return new qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:da(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function U0(s,t,e){const n=new Float32Array(Ni),i=new I(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:da(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Bl(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:da(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Hl(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function da(){return`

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
	`}function F0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===xo||c===_o,h=c===Bi||c===bs;if(l||h){let u=t.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new kl(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new kl(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function O0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&rr("WebGLRenderer: "+n+" extension not supported."),i}}}function k0(s,t,e,n){const i={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const d in p)t.update(p[d],s.ARRAY_BUFFER)}function l(u){const p=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let x=0,_=M.length;x<_;x+=3){const E=M[x+0],T=M[x+1],C=M[x+2];p.push(E,T,T,C,C,E)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const E=x+0,T=x+1,C=x+2;p.push(E,T,T,C,C,E)}}else return;const f=new(zh(p)?Xh:Wh)(p,1);f.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const p=r.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function z0(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){s.drawElements(n,d,r,p*a),e.update(d,n,1)}function l(p,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,p*a,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let f=0;for(let m=0;m<g;m++)f+=d[m];e.update(f,n,1)}function u(p,d,g,v){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)l(p[m]/a,d[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function B0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function H0(s,t,e){const n=new WeakMap,i=new de;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*E*4*u),C=new Bh(T,_,E,u);C.type=mn,C.needsUpdate=!0;const P=x*4;for(let w=0;w<u;w++){const L=f[w],B=m[w],O=M[w],H=_*E*4*w;for(let X=0;X<L.count;X++){const D=X*P;d===!0&&(i.fromBufferAttribute(L,X),T[H+D+0]=i.x,T[H+D+1]=i.y,T[H+D+2]=i.z,T[H+D+3]=0),g===!0&&(i.fromBufferAttribute(B,X),T[H+D+4]=i.x,T[H+D+5]=i.y,T[H+D+6]=i.z,T[H+D+7]=0),v===!0&&(i.fromBufferAttribute(O,X),T[H+D+8]=i.x,T[H+D+9]=i.y,T[H+D+10]=i.z,T[H+D+11]=O.itemSize===4?i.w:1)}}p={count:u,texture:C,size:new vt(_,E)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function V0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const G0={[Eh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function W0(s,t,e,n,i){const r=new kn(t,e,{type:s,depthBuffer:n,stencilBuffer:i}),a=new kn(t,e,{type:oi,depthBuffer:!1,stencilBuffer:!1}),o=new Te;o.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new xe([0,2,0,0,2,0],2));const c=new Ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Pe(o,c),h=new Nc(-1,1,1,-1,0,1);let u=null,p=null,d=!1,g,v=null,f=[],m=!1;this.setSize=function(M,x){r.setSize(M,x),a.setSize(M,x);for(let _=0;_<f.length;_++){const E=f[_];E.setSize&&E.setSize(M,x)}},this.setEffects=function(M){f=M,m=f.length>0&&f[0].isRenderPass===!0;const x=r.width,_=r.height;for(let E=0;E<f.length;E++){const T=f[E];T.setSize&&T.setSize(x,_)}},this.begin=function(M,x){if(d||M.toneMapping===En&&f.length===0)return!1;if(v=x,x!==null){const _=x.width,E=x.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return m===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=En,!0},this.hasRenderPass=function(){return m},this.end=function(M,x){M.toneMapping=g,d=!0;let _=r,E=a;for(let T=0;T<f.length;T++){const C=f[T];if(C.enabled!==!1&&(C.render(M,E,_,x),C.needsSwap!==!1)){const P=_;_=E,E=P}}if(u!==M.outputColorSpace||p!==M.toneMapping){u=M.outputColorSpace,p=M.toneMapping,c.defines={},oe.getTransfer(u)===ue&&(c.defines.SRGB_TRANSFER="");const T=G0[p];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(l,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const ff=new Xe,rc=new ar(1,1),uf=new Bh,df=new Au,pf=new $h,Vl=[],Gl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),ql=new Float32Array(4);function Ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Vl[i];if(r===void 0&&(r=new Float32Array(i),Vl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function pa(s,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function X0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function $0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ql.set(n),s.uniformMatrix2fv(this.addr,!1,ql),Ue(e,n)}}function Z0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Xl.set(n),s.uniformMatrix3fv(this.addr,!1,Xl),Ue(e,n)}}function J0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Wl.set(n),s.uniformMatrix4fv(this.addr,!1,Wl),Ue(e,n)}}function j0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function ng(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function ag(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(rc.compareFunction=e.isReversedDepthBuffer()?Sc:yc,r=rc):r=ff,e.setTexture2D(t||r,i)}function og(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||df,i)}function cg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pf,i)}function lg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||uf,i)}function hg(s){switch(s){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return K0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}function fg(s,t){s.uniform1fv(this.addr,t)}function ug(s,t){const e=Ls(t,this.size,2);s.uniform2fv(this.addr,e)}function dg(s,t){const e=Ls(t,this.size,3);s.uniform3fv(this.addr,e)}function pg(s,t){const e=Ls(t,this.size,4);s.uniform4fv(this.addr,e)}function mg(s,t){const e=Ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gg(s,t){const e=Ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vg(s,t){const e=Ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xg(s,t){s.uniform1iv(this.addr,t)}function _g(s,t){s.uniform2iv(this.addr,t)}function Mg(s,t){s.uniform3iv(this.addr,t)}function yg(s,t){s.uniform4iv(this.addr,t)}function Sg(s,t){s.uniform1uiv(this.addr,t)}function wg(s,t){s.uniform2uiv(this.addr,t)}function bg(s,t){s.uniform3uiv(this.addr,t)}function Eg(s,t){s.uniform4uiv(this.addr,t)}function Tg(s,t,e){const n=this.cache,i=t.length,r=pa(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=rc:a=ff;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Ag(s,t,e){const n=this.cache,i=t.length,r=pa(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||df,r[a])}function Rg(s,t,e){const n=this.cache,i=t.length,r=pa(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||pf,r[a])}function Cg(s,t,e){const n=this.cache,i=t.length,r=pa(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||uf,r[a])}function Pg(s){switch(s){case 5126:return fg;case 35664:return ug;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return wg;case 36295:return bg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}}class Dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Yl(s,t){s.seq.push(t),s.map[t.id]=t}function Ng(s,t,e){const n=s.name,i=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Yl(e,l===void 0?new Lg(o,s,t):new Ig(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Dg(o),Yl(e,u)),e=u}}}class ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ng(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Kl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ug=37297;let Fg=0;function Og(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const $l=new Kt;function kg(s){oe._getMatrix($l,oe.workingColorSpace,s);const t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case sa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Og(s.getShaderSource(t),o)}else return r}function zg(s,t){const e=kg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Bg={[Eh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Lh]:"Neutral",[Ch]:"Custom"};function Hg(s,t){const e=Bg[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new I;function Vg(){oe.getLuminanceCoefficients(kr);const s=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Wg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Js(s){return s!==""}function Jl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(qg,Kg)}const Yg=new Map;function Kg(s,t){let e=$t[t];if(e===void 0){const n=Yg.get(t);if(n!==void 0)e=$t[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(s){return s.replace($g,Zg)}function Zg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function th(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Jg={[js]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function jg(s){return Jg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qg={[Bi]:"ENVMAP_TYPE_CUBE",[bs]:"ENVMAP_TYPE_CUBE",[la]:"ENVMAP_TYPE_CUBE_UV"};function tv(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Qg[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const ev={[bs]:"ENVMAP_MODE_REFRACTION"};function nv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iv={[bh]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function sv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iv[s.combine]||"ENVMAP_BLENDING_NONE"}function rv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function av(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=jg(e),l=tv(e),h=nv(e),u=sv(e),p=rv(e),d=Gg(e),g=Wg(r),v=i.createProgram();let f,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(f=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?$t.tonemapping_pars_fragment:"",e.toneMapping!==En?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,zg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=ac(a),a=Jl(a,e),a=jl(a,e),o=ac(o),o=Jl(o,e),o=jl(o,e),a=Ql(a),o=Ql(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+f+a,_=M+m+o,E=Kl(i,i.VERTEX_SHADER,x),T=Kl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(E)||"",H=i.getShaderInfoLog(T)||"",X=B.trim(),D=O.trim(),W=H.trim();let k=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,T);else{const J=Zl(i,E,"vertex"),ct=Zl(i,T,"fragment");ae("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+J+`
`+ct)}else X!==""?Wt("WebGLProgram: Program Info Log:",X):(D===""||W==="")&&($=!1);$&&(L.diagnostics={runnable:k,programLog:X,vertexShader:{log:D,prefix:f},fragmentShader:{log:W,prefix:m}})}i.deleteShader(E),i.deleteShader(T),P=new ta(i,v),S=Xg(i,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,Ug)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}let ov=0;class cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lv(t),e.set(t,n)),n}}class lv{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}}function hv(s,t,e,n,i,r,a){const o=new Vh,c=new cv,l=new Set,h=[],u=new Map,p=i.logarithmicDepthBuffer;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function f(S,w,L,B,O){const H=B.fog,X=O.geometry,D=S.isMeshStandardMaterial?B.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),k=W&&W.mapping===la?W.image.height:null,$=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&Wt("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ct=J!==void 0?J.length:0;let Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let It,qt,Zt,Z;if($){const he=Nn[$];It=he.vertexShader,qt=he.fragmentShader}else It=S.vertexShader,qt=S.fragmentShader,c.update(S),Zt=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);const st=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),dt=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,Yt=!!S.map,se=!!S.matcap,Vt=!!W,et=!!S.aoMap,ot=!!S.lightMap,rt=!!S.bumpMap,_t=!!S.normalMap,b=!!S.displacementMap,nt=!!S.emissiveMap,j=!!S.metalnessMap,At=!!S.roughnessMap,Q=S.anisotropy>0,R=S.clearcoat>0,y=S.dispersion>0,N=S.iridescence>0,q=S.sheen>0,tt=S.transmission>0,V=Q&&!!S.anisotropyMap,wt=R&&!!S.clearcoatMap,mt=R&&!!S.clearcoatNormalMap,Dt=R&&!!S.clearcoatRoughnessMap,Ht=N&&!!S.iridescenceMap,lt=N&&!!S.iridescenceThicknessMap,Mt=q&&!!S.sheenColorMap,Nt=q&&!!S.sheenRoughnessMap,Ut=!!S.specularMap,xt=!!S.specularColorMap,Jt=!!S.specularIntensityMap,F=tt&&!!S.transmissionMap,Tt=tt&&!!S.thicknessMap,ut=!!S.gradientMap,Rt=!!S.alphaMap,ht=S.alphaTest>0,it=!!S.alphaHash,gt=!!S.extensions;let Xt=En;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Xt=s.toneMapping);const _e={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:qt,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:dt,instancingColor:dt&&O.instanceColor!==null,instancingMorph:dt&&O.morphTexture!==null,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:se,envMap:Vt,envMapMode:Vt&&W.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:ot,bumpMap:rt,normalMap:_t,displacementMap:b,emissiveMap:nt,normalMapObjectSpace:_t&&S.normalMapType===uu,normalMapTangentSpace:_t&&S.normalMapType===fu,metalnessMap:j,roughnessMap:At,anisotropy:Q,anisotropyMap:V,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Dt,dispersion:y,iridescence:N,iridescenceMap:Ht,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Nt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:Jt,transmission:tt,transmissionMap:F,thicknessMap:Tt,gradientMap:ut,opaque:S.transparent===!1&&S.blending===ys&&S.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ht,alphaHash:it,combine:S.combine,mapUv:Yt&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:ot&&v(S.lightMap.channel),bumpMapUv:rt&&v(S.bumpMap.channel),normalMapUv:_t&&v(S.normalMap.channel),displacementMapUv:b&&v(S.displacementMap.channel),emissiveMapUv:nt&&v(S.emissiveMap.channel),metalnessMapUv:j&&v(S.metalnessMap.channel),roughnessMapUv:At&&v(S.roughnessMap.channel),anisotropyMapUv:V&&v(S.anisotropyMap.channel),clearcoatMapUv:wt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ut&&v(S.specularMap.channel),specularColorMapUv:xt&&v(S.specularColorMap.channel),specularIntensityMapUv:Jt&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:Tt&&v(S.thicknessMap.channel),alphaMapUv:Rt&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||Q),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Yt||Rt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===De,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:gt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(M(w,S),x(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const w=g[S.type];let L;if(w){const B=Nn[w];L=Yh.clone(B.uniforms)}else L=S.uniforms;return L}function E(S,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new av(s,w,S,r),h.push(L),u.set(w,L)),L}function T(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),u.delete(S.cacheKey),S.destroy()}}function C(S){c.remove(S)}function P(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:P}}function fv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function uv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,p,d,g,v,f){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},s[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=f),t++,m}function o(u,p,d,g,v,f){const m=a(u,p,d,g,v,f);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,p,d,g,v,f){const m=a(u,p,d,g,v,f);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,p){e.length>1&&e.sort(u||uv),n.length>1&&n.sort(p||eh),i.length>1&&i.sort(p||eh)}function h(){for(let u=t,p=s.length;u<p;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function dv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new nh,s.set(n,[a])):i>=r.length?(a=new nh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function pv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new le};break;case"SpotLight":e={position:new I,direction:new I,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function mv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let gv=0;function vv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xv(s){const t=new pv,e=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new kt,a=new kt;function o(l){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,f=0,m=0,M=0,x=0,_=0,E=0,T=0,C=0;l.sort(vv);for(let S=0,w=l.length;S<w;S++){const L=l[S],B=L.color,O=L.intensity,H=L.distance;let X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*O,u+=B.g*O,p+=B.b*O;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],O);C++}else if(L.isDirectionalLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,k=e.get(L);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,M++}n.directional[d]=D,d++}else if(L.isSpotLight){const D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(B).multiplyScalar(O),D.distance=H,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[v]=D;const W=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,W.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=X,_++}v++}else if(L.isRectAreaLight){const D=t.get(L);D.color.copy(B).multiplyScalar(O),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=D,f++}else if(L.isPointLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const W=L.shadow,k=e.get(L);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=D,g++}else if(L.isHemisphereLight){const D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(O),D.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[m]=D,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==f||P.hemiLength!==m||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=f,P.hemiLength=m,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=C,n.version=gv++)}function c(l,h){let u=0,p=0,d=0,g=0,v=0;const f=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(f),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(f),v++}}}return{setup:o,setupView:c,state:n}}function ih(s){const t=new xv(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function _v(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ih(s),t.set(i,[o])):r>=a.length?(o=new ih(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`,Sv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],wv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],sh=new kt,Hs=new I,io=new I;function bv(s,t,e){let n=new Ac;const i=new vt,r=new vt,a=new de,o=new Id,c=new Dd,l={},h=e.maxTextureSize,u={[ai]:ze,[ze]:ai,[De]:De},p=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Mv,fragmentShader:yv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(T,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;T.type===Hf&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=js);const S=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),B=s.state;B.setBlending(si),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=m!==this.type;O&&C.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=T.length;H<X;H++){const D=T[H],W=D.shadow;if(W===void 0){Wt("WebGLShadowMap:",D,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const k=W.getFrameExtents();if(i.multiply(k),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,W.mapSize.y=r.y)),W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===$s){if(D.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new kn(i.x,i.y,{format:Es,type:oi,minFilter:We,magFilter:We,generateMipmaps:!1}),W.map.texture.name=D.name+".shadowMap",W.map.depthTexture=new ar(i.x,i.y,mn),W.map.depthTexture.name=D.name+".shadowMapDepth",W.map.depthTexture.format=ci,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke}else{D.isPointLight?(W.map=new Zh(i.x),W.map.depthTexture=new Ju(i.x,zn)):(W.map=new kn(i.x,i.y),W.map.depthTexture=new ar(i.x,i.y,zn)),W.map.depthTexture.name=D.name+".shadowMap",W.map.depthTexture.format=ci;const J=s.state.buffers.depth.getReversed();this.type===js?(W.map.depthTexture.compareFunction=J?Sc:yc,W.map.depthTexture.minFilter=We,W.map.depthTexture.magFilter=We):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke)}W.camera.updateProjectionMatrix()}const $=W.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<$;J++){if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,J),s.clear();else{J===0&&(s.setRenderTarget(W.map),s.clear());const ct=W.getViewport(J);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),B.viewport(a)}if(D.isPointLight){const ct=W.camera,Pt=W.matrix,It=D.distance||ct.far;It!==ct.far&&(ct.far=It,ct.updateProjectionMatrix()),Hs.setFromMatrixPosition(D.matrixWorld),ct.position.copy(Hs),io.copy(ct.position),io.add(Sv[J]),ct.up.copy(wv[J]),ct.lookAt(io),ct.updateMatrixWorld(),Pt.makeTranslation(-Hs.x,-Hs.y,-Hs.z),sh.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),W._frustum.setFromProjectionMatrix(sh,ct.coordinateSystem,ct.reversedDepth)}else W.updateMatrices(D);n=W.getFrustum(),_(C,P,W.camera,D,this.type)}W.isPointLightShadow!==!0&&this.type===$s&&M(W,P),W.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(S,w,L)};function M(T,C){const P=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kn(i.x,i.y,{format:Es,type:oi})),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,P,p,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,P,d,v,null)}function x(T,C,P,S){let w=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=P.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=w.uuid,O=C.uuid;let H=l[B];H===void 0&&(H={},l[B]=H);let X=H[O];X===void 0&&(X=w.clone(),H[O]=X,C.addEventListener("dispose",E)),w=X}if(w.visible=C.visible,w.wireframe=C.wireframe,S===$s?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=s.properties.get(w);B.light=P}return w}function _(T,C,P,S,w){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===$s)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const O=t.update(T),H=T.material;if(Array.isArray(H)){const X=O.groups;for(let D=0,W=X.length;D<W;D++){const k=X[D],$=H[k.materialIndex];if($&&$.visible){const J=x(T,$,S,w);T.onBeforeShadow(s,T,C,P,O,J,k),s.renderBufferDirect(P,null,O,J,T,k),T.onAfterShadow(s,T,C,P,O,J,k)}}}else if(H.visible){const X=x(T,H,S,w);T.onBeforeShadow(s,T,C,P,O,X,null),s.renderBufferDirect(P,null,O,X,T,null),T.onAfterShadow(s,T,C,P,O,X,null)}}const B=T.children;for(let O=0,H=B.length;O<H;O++)_(B[O],C,P,S,w)}function E(T){T.target.removeEventListener("dispose",E);for(const P in l){const S=l[P],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Ev={[ho]:fo,[uo]:go,[po]:vo,[ws]:mo,[fo]:ho,[go]:uo,[vo]:po,[mo]:ws};function Tv(s,t){function e(){let F=!1;const Tt=new de;let ut=null;const Rt=new de(0,0,0,0);return{setMask:function(ht){ut!==ht&&!F&&(s.colorMask(ht,ht,ht,ht),ut=ht)},setLocked:function(ht){F=ht},setClear:function(ht,it,gt,Xt,_e){_e===!0&&(ht*=Xt,it*=Xt,gt*=Xt),Tt.set(ht,it,gt,Xt),Rt.equals(Tt)===!1&&(s.clearColor(ht,it,gt,Xt),Rt.copy(Tt))},reset:function(){F=!1,ut=null,Rt.set(-1,0,0,0)}}}function n(){let F=!1,Tt=!1,ut=null,Rt=null,ht=null;return{setReversed:function(it){if(Tt!==it){const gt=t.get("EXT_clip_control");it?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),Tt=it;const Xt=ht;ht=null,this.setClear(Xt)}},getReversed:function(){return Tt},setTest:function(it){it?st(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(it){ut!==it&&!F&&(s.depthMask(it),ut=it)},setFunc:function(it){if(Tt&&(it=Ev[it]),Rt!==it){switch(it){case ho:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case po:s.depthFunc(s.EQUAL);break;case mo:s.depthFunc(s.GEQUAL);break;case go:s.depthFunc(s.GREATER);break;case vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=it}},setLocked:function(it){F=it},setClear:function(it){ht!==it&&(Tt&&(it=1-it),s.clearDepth(it),ht=it)},reset:function(){F=!1,ut=null,Rt=null,ht=null,Tt=!1}}}function i(){let F=!1,Tt=null,ut=null,Rt=null,ht=null,it=null,gt=null,Xt=null,_e=null;return{setTest:function(he){F||(he?st(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(he){Tt!==he&&!F&&(s.stencilMask(he),Tt=he)},setFunc:function(he,An,Gn){(ut!==he||Rt!==An||ht!==Gn)&&(s.stencilFunc(he,An,Gn),ut=he,Rt=An,ht=Gn)},setOp:function(he,An,Gn){(it!==he||gt!==An||Xt!==Gn)&&(s.stencilOp(he,An,Gn),it=he,gt=An,Xt=Gn)},setLocked:function(he){F=he},setClear:function(he){_e!==he&&(s.clearStencil(he),_e=he)},reset:function(){F=!1,Tt=null,ut=null,Rt=null,ht=null,it=null,gt=null,Xt=null,_e=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,d=[],g=null,v=!1,f=null,m=null,M=null,x=null,_=null,E=null,T=null,C=new le(0,0,0),P=0,S=!1,w=null,L=null,B=null,O=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,W=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=W>=2);let $=null,J={};const ct=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),It=new de().fromArray(ct),qt=new de().fromArray(Pt);function Zt(F,Tt,ut,Rt){const ht=new Uint8Array(4),it=s.createTexture();s.bindTexture(F,it),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let gt=0;gt<ut;gt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Tt,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(Tt+gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return it}const Z={};Z[s.TEXTURE_2D]=Zt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(ws),rt(!1),_t($c),st(s.CULL_FACE),et(si);function st(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function bt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function dt(F,Tt){return u[F]!==Tt?(s.bindFramebuffer(F,Tt),u[F]=Tt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Tt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Tt),!0):!1}function pt(F,Tt){let ut=d,Rt=!1;if(F){ut=p.get(Tt),ut===void 0&&(ut=[],p.set(Tt,ut));const ht=F.textures;if(ut.length!==ht.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let it=0,gt=ht.length;it<gt;it++)ut[it]=s.COLOR_ATTACHMENT0+it;ut.length=ht.length,Rt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(ut)}function Yt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const se={[Di]:s.FUNC_ADD,[Gf]:s.FUNC_SUBTRACT,[Wf]:s.FUNC_REVERSE_SUBTRACT};se[Xf]=s.MIN,se[qf]=s.MAX;const Vt={[Yf]:s.ZERO,[Kf]:s.ONE,[$f]:s.SRC_COLOR,[co]:s.SRC_ALPHA,[eu]:s.SRC_ALPHA_SATURATE,[Qf]:s.DST_COLOR,[Jf]:s.DST_ALPHA,[Zf]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[tu]:s.ONE_MINUS_DST_COLOR,[jf]:s.ONE_MINUS_DST_ALPHA,[nu]:s.CONSTANT_COLOR,[iu]:s.ONE_MINUS_CONSTANT_COLOR,[su]:s.CONSTANT_ALPHA,[ru]:s.ONE_MINUS_CONSTANT_ALPHA};function et(F,Tt,ut,Rt,ht,it,gt,Xt,_e,he){if(F===si){v===!0&&(bt(s.BLEND),v=!1);return}if(v===!1&&(st(s.BLEND),v=!0),F!==Vf){if(F!==f||he!==S){if((m!==Di||_!==Di)&&(s.blendEquation(s.FUNC_ADD),m=Di,_=Di),he)switch(F){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zc:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ae("WebGLState: Invalid blending: ",F);break}else switch(F){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jc:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",F);break}M=null,x=null,E=null,T=null,C.set(0,0,0),P=0,f=F,S=he}return}ht=ht||Tt,it=it||ut,gt=gt||Rt,(Tt!==m||ht!==_)&&(s.blendEquationSeparate(se[Tt],se[ht]),m=Tt,_=ht),(ut!==M||Rt!==x||it!==E||gt!==T)&&(s.blendFuncSeparate(Vt[ut],Vt[Rt],Vt[it],Vt[gt]),M=ut,x=Rt,E=it,T=gt),(Xt.equals(C)===!1||_e!==P)&&(s.blendColor(Xt.r,Xt.g,Xt.b,_e),C.copy(Xt),P=_e),f=F,S=!1}function ot(F,Tt){F.side===De?bt(s.CULL_FACE):st(s.CULL_FACE);let ut=F.side===ze;Tt&&(ut=!ut),rt(ut),F.blending===ys&&F.transparent===!1?et(si):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const Rt=F.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function _t(F){F!==zf?(st(s.CULL_FACE),F!==L&&(F===$c?s.cullFace(s.BACK):F===Bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),L=F}function b(F){F!==B&&(D&&s.lineWidth(F),B=F)}function nt(F,Tt,ut){F?(st(s.POLYGON_OFFSET_FILL),(O!==Tt||H!==ut)&&(s.polygonOffset(Tt,ut),O=Tt,H=ut)):bt(s.POLYGON_OFFSET_FILL)}function j(F){F?st(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function At(F){F===void 0&&(F=s.TEXTURE0+X-1),$!==F&&(s.activeTexture(F),$=F)}function Q(F,Tt,ut){ut===void 0&&($===null?ut=s.TEXTURE0+X-1:ut=$);let Rt=J[ut];Rt===void 0&&(Rt={type:void 0,texture:void 0},J[ut]=Rt),(Rt.type!==F||Rt.texture!==Tt)&&($!==ut&&(s.activeTexture(ut),$=ut),s.bindTexture(F,Tt||Z[F]),Rt.type=F,Rt.texture=Tt)}function R(){const F=J[$];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(F){ae("WebGLState:",F)}}function N(){try{s.compressedTexImage3D(...arguments)}catch(F){ae("WebGLState:",F)}}function q(){try{s.texSubImage2D(...arguments)}catch(F){ae("WebGLState:",F)}}function tt(){try{s.texSubImage3D(...arguments)}catch(F){ae("WebGLState:",F)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ae("WebGLState:",F)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ae("WebGLState:",F)}}function mt(){try{s.texStorage2D(...arguments)}catch(F){ae("WebGLState:",F)}}function Dt(){try{s.texStorage3D(...arguments)}catch(F){ae("WebGLState:",F)}}function Ht(){try{s.texImage2D(...arguments)}catch(F){ae("WebGLState:",F)}}function lt(){try{s.texImage3D(...arguments)}catch(F){ae("WebGLState:",F)}}function Mt(F){It.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),It.copy(F))}function Nt(F){qt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),qt.copy(F))}function Ut(F,Tt){let ut=l.get(Tt);ut===void 0&&(ut=new WeakMap,l.set(Tt,ut));let Rt=ut.get(F);Rt===void 0&&(Rt=s.getUniformBlockIndex(Tt,F.name),ut.set(F,Rt))}function xt(F,Tt){const Rt=l.get(Tt).get(F);c.get(Tt)!==Rt&&(s.uniformBlockBinding(Tt,Rt,F.__bindingPointIndex),c.set(Tt,Rt))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,J={},u={},p=new WeakMap,d=[],g=null,v=!1,f=null,m=null,M=null,x=null,_=null,E=null,T=null,C=new le(0,0,0),P=0,S=!1,w=null,L=null,B=null,O=null,H=null,It.set(0,0,s.canvas.width,s.canvas.height),qt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:bt,bindFramebuffer:dt,drawBuffers:pt,useProgram:Yt,setBlending:et,setMaterial:ot,setFlipSided:rt,setCullFace:_t,setLineWidth:b,setPolygonOffset:nt,setScissorTest:j,activeTexture:At,bindTexture:Q,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:Ht,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:mt,texStorage3D:Dt,texSubImage2D:q,texSubImage3D:tt,compressedTexSubImage2D:V,compressedTexSubImage3D:wt,scissor:Mt,viewport:Nt,reset:Jt}}function Av(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return d?new OffscreenCanvas(R,y):sr("canvas")}function v(R,y,N){let q=1;const tt=Q(R);if((tt.width>N||tt.height>N)&&(q=N/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const V=Math.floor(q*tt.width),wt=Math.floor(q*tt.height);u===void 0&&(u=g(V,wt));const mt=y?g(V,wt):u;return mt.width=V,mt.height=wt,mt.getContext("2d").drawImage(R,0,0,V,wt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+V+"x"+wt+")."),mt}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function f(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,y,N,q,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=y;if(y===s.RED&&(N===s.FLOAT&&(V=s.R32F),N===s.HALF_FLOAT&&(V=s.R16F),N===s.UNSIGNED_BYTE&&(V=s.R8)),y===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.R8UI),N===s.UNSIGNED_SHORT&&(V=s.R16UI),N===s.UNSIGNED_INT&&(V=s.R32UI),N===s.BYTE&&(V=s.R8I),N===s.SHORT&&(V=s.R16I),N===s.INT&&(V=s.R32I)),y===s.RG&&(N===s.FLOAT&&(V=s.RG32F),N===s.HALF_FLOAT&&(V=s.RG16F),N===s.UNSIGNED_BYTE&&(V=s.RG8)),y===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RG8UI),N===s.UNSIGNED_SHORT&&(V=s.RG16UI),N===s.UNSIGNED_INT&&(V=s.RG32UI),N===s.BYTE&&(V=s.RG8I),N===s.SHORT&&(V=s.RG16I),N===s.INT&&(V=s.RG32I)),y===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RGB8UI),N===s.UNSIGNED_SHORT&&(V=s.RGB16UI),N===s.UNSIGNED_INT&&(V=s.RGB32UI),N===s.BYTE&&(V=s.RGB8I),N===s.SHORT&&(V=s.RGB16I),N===s.INT&&(V=s.RGB32I)),y===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),N===s.UNSIGNED_INT&&(V=s.RGBA32UI),N===s.BYTE&&(V=s.RGBA8I),N===s.SHORT&&(V=s.RGBA16I),N===s.INT&&(V=s.RGBA32I)),y===s.RGB&&(N===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),y===s.RGBA){const wt=tt?sa:oe.getTransfer(q);N===s.FLOAT&&(V=s.RGBA32F),N===s.HALF_FLOAT&&(V=s.RGBA16F),N===s.UNSIGNED_BYTE&&(V=wt===ue?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function _(R,y){let N;return R?y===null||y===zn||y===ir?N=s.DEPTH24_STENCIL8:y===mn?N=s.DEPTH32F_STENCIL8:y===nr&&(N=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===ir?N=s.DEPTH_COMPONENT24:y===mn?N=s.DEPTH_COMPONENT32F:y===nr&&(N=s.DEPTH_COMPONENT16),N}function E(R,y){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==We?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),w(y)}function P(R){const y=n.get(R);if(y.__webglInit===void 0)return;const N=R.source,q=p.get(N);if(q){const tt=q[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(R),Object.keys(q).length===0&&p.delete(N)}n.remove(R)}function S(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const N=R.source,q=p.get(N);delete q[y.__cacheKey],a.memory.textures--}function w(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let tt=0;tt<y.__webglFramebuffer[q].length;tt++)s.deleteFramebuffer(y.__webglFramebuffer[q][tt]);else s.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)s.deleteFramebuffer(y.__webglFramebuffer[q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const N=R.textures;for(let q=0,tt=N.length;q<tt;q++){const V=n.get(N[q]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(N[q])}n.remove(R)}let L=0;function B(){L=0}function O(){const R=L;return R>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function H(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function X(R,y){const N=n.get(R);if(R.isVideoTexture&&j(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){const q=R.image;if(q===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,R,y);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+y)}function D(R,y){const N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){Z(N,R,y);return}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+y)}function W(R,y){const N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){Z(N,R,y);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+y)}function k(R,y){const N=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&N.__version!==R.version){st(N,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+y)}const $={[Mo]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[yo]:s.MIRRORED_REPEAT},J={[ke]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[pr]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Ma]:s.LINEAR_MIPMAP_NEAREST,[Oi]:s.LINEAR_MIPMAP_LINEAR},ct={[du]:s.NEVER,[xu]:s.ALWAYS,[pu]:s.LESS,[yc]:s.LEQUAL,[mu]:s.EQUAL,[Sc]:s.GEQUAL,[gu]:s.GREATER,[vu]:s.NOTEQUAL};function Pt(R,y){if(y.type===mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===We||y.magFilter===Ma||y.magFilter===pr||y.magFilter===Oi||y.minFilter===We||y.minFilter===Ma||y.minFilter===pr||y.minFilter===Oi)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,$[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,$[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,$[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,J[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,J[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ke||y.minFilter!==pr&&y.minFilter!==Oi||y.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function It(R,y){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const q=y.source;let tt=p.get(q);tt===void 0&&(tt={},p.set(q,tt));const V=H(y);if(V!==R.__cacheKey){tt[V]===void 0&&(tt[V]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),tt[V].usedTimes++;const wt=tt[R.__cacheKey];wt!==void 0&&(tt[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(y)),R.__cacheKey=V,R.__webglTexture=tt[V].texture}return N}function qt(R,y,N){return Math.floor(Math.floor(R/N)/y)}function Zt(R,y,N,q){const V=R.updateRanges;if(V.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,N,q,y.data);else{V.sort((lt,Mt)=>lt.start-Mt.start);let wt=0;for(let lt=1;lt<V.length;lt++){const Mt=V[wt],Nt=V[lt],Ut=Mt.start+Mt.count,xt=qt(Nt.start,y.width,4),Jt=qt(Mt.start,y.width,4);Nt.start<=Ut+1&&xt===Jt&&qt(Nt.start+Nt.count-1,y.width,4)===xt?Mt.count=Math.max(Mt.count,Nt.start+Nt.count-Mt.start):(++wt,V[wt]=Nt)}V.length=wt+1;const mt=s.getParameter(s.UNPACK_ROW_LENGTH),Dt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ht=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let lt=0,Mt=V.length;lt<Mt;lt++){const Nt=V[lt],Ut=Math.floor(Nt.start/4),xt=Math.ceil(Nt.count/4),Jt=Ut%y.width,F=Math.floor(Ut/y.width),Tt=xt,ut=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Jt,F,Tt,ut,N,q,y.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,mt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Dt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ht)}}function Z(R,y,N){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);const tt=It(R,y),V=y.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+N);const wt=n.get(V);if(V.version!==wt.__version||tt===!0){e.activeTexture(s.TEXTURE0+N);const mt=oe.getPrimaries(oe.workingColorSpace),Dt=y.colorSpace===Un?null:oe.getPrimaries(y.colorSpace),Ht=y.colorSpace===Un||mt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let lt=v(y.image,!1,i.maxTextureSize);lt=At(y,lt);const Mt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type);let Ut=x(y.internalFormat,Mt,Nt,y.colorSpace,y.isVideoTexture);Pt(q,y);let xt;const Jt=y.mipmaps,F=y.isVideoTexture!==!0,Tt=wt.__version===void 0||tt===!0,ut=V.dataReady,Rt=E(y,lt);if(y.isDepthTexture)Ut=_(y.format===ki,y.type),Tt&&(F?e.texStorage2D(s.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Ut,lt.width,lt.height,0,Mt,Nt,null));else if(y.isDataTexture)if(Jt.length>0){F&&Tt&&e.texStorage2D(s.TEXTURE_2D,Rt,Ut,Jt[0].width,Jt[0].height);for(let ht=0,it=Jt.length;ht<it;ht++)xt=Jt[ht],F?ut&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,Mt,Nt,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Ut,xt.width,xt.height,0,Mt,Nt,xt.data);y.generateMipmaps=!1}else F?(Tt&&e.texStorage2D(s.TEXTURE_2D,Rt,Ut,lt.width,lt.height),ut&&Zt(y,lt,Mt,Nt)):e.texImage2D(s.TEXTURE_2D,0,Ut,lt.width,lt.height,0,Mt,Nt,lt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ut,Jt[0].width,Jt[0].height,lt.depth);for(let ht=0,it=Jt.length;ht<it;ht++)if(xt=Jt[ht],y.format!==gn)if(Mt!==null)if(F){if(ut)if(y.layerUpdates.size>0){const gt=Ul(xt.width,xt.height,y.format,y.type);for(const Xt of y.layerUpdates){const _e=xt.data.subarray(Xt*gt/xt.data.BYTES_PER_ELEMENT,(Xt+1)*gt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,Xt,xt.width,xt.height,1,Mt,_e)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,lt.depth,Mt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,Ut,xt.width,xt.height,lt.depth,0,xt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,lt.depth,Mt,Nt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,Ut,xt.width,xt.height,lt.depth,0,Mt,Nt,xt.data)}else{F&&Tt&&e.texStorage2D(s.TEXTURE_2D,Rt,Ut,Jt[0].width,Jt[0].height);for(let ht=0,it=Jt.length;ht<it;ht++)xt=Jt[ht],y.format!==gn?Mt!==null?F?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,Ut,xt.width,xt.height,0,xt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ut&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,xt.width,xt.height,Mt,Nt,xt.data):e.texImage2D(s.TEXTURE_2D,ht,Ut,xt.width,xt.height,0,Mt,Nt,xt.data)}else if(y.isDataArrayTexture)if(F){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ut,lt.width,lt.height,lt.depth),ut)if(y.layerUpdates.size>0){const ht=Ul(lt.width,lt.height,y.format,y.type);for(const it of y.layerUpdates){const gt=lt.data.subarray(it*ht/lt.data.BYTES_PER_ELEMENT,(it+1)*ht/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,Mt,Nt,gt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Nt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,Mt,Nt,lt.data);else if(y.isData3DTexture)F?(Tt&&e.texStorage3D(s.TEXTURE_3D,Rt,Ut,lt.width,lt.height,lt.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Nt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,Mt,Nt,lt.data);else if(y.isFramebufferTexture){if(Tt)if(F)e.texStorage2D(s.TEXTURE_2D,Rt,Ut,lt.width,lt.height);else{let ht=lt.width,it=lt.height;for(let gt=0;gt<Rt;gt++)e.texImage2D(s.TEXTURE_2D,gt,Ut,ht,it,0,Mt,Nt,null),ht>>=1,it>>=1}}else if(Jt.length>0){if(F&&Tt){const ht=Q(Jt[0]);e.texStorage2D(s.TEXTURE_2D,Rt,Ut,ht.width,ht.height)}for(let ht=0,it=Jt.length;ht<it;ht++)xt=Jt[ht],F?ut&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,Mt,Nt,xt):e.texImage2D(s.TEXTURE_2D,ht,Ut,Mt,Nt,xt);y.generateMipmaps=!1}else if(F){if(Tt){const ht=Q(lt);e.texStorage2D(s.TEXTURE_2D,Rt,Ut,ht.width,ht.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Nt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Ut,Mt,Nt,lt);f(y)&&m(q),wt.__version=V.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function st(R,y,N){if(y.image.length!==6)return;const q=It(R,y),tt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+N);const V=n.get(tt);if(tt.version!==V.__version||q===!0){e.activeTexture(s.TEXTURE0+N);const wt=oe.getPrimaries(oe.workingColorSpace),mt=y.colorSpace===Un?null:oe.getPrimaries(y.colorSpace),Dt=y.colorSpace===Un||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Ht=y.isCompressedTexture||y.image[0].isCompressedTexture,lt=y.image[0]&&y.image[0].isDataTexture,Mt=[];for(let it=0;it<6;it++)!Ht&&!lt?Mt[it]=v(y.image[it],!0,i.maxCubemapSize):Mt[it]=lt?y.image[it].image:y.image[it],Mt[it]=At(y,Mt[it]);const Nt=Mt[0],Ut=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),Jt=x(y.internalFormat,Ut,xt,y.colorSpace),F=y.isVideoTexture!==!0,Tt=V.__version===void 0||q===!0,ut=tt.dataReady;let Rt=E(y,Nt);Pt(s.TEXTURE_CUBE_MAP,y);let ht;if(Ht){F&&Tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,Jt,Nt.width,Nt.height);for(let it=0;it<6;it++){ht=Mt[it].mipmaps;for(let gt=0;gt<ht.length;gt++){const Xt=ht[gt];y.format!==gn?Ut!==null?F?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,Xt.width,Xt.height,Ut,Xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,Jt,Xt.width,Xt.height,0,Xt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,Xt.width,Xt.height,Ut,xt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,Jt,Xt.width,Xt.height,0,Ut,xt,Xt.data)}}}else{if(ht=y.mipmaps,F&&Tt){ht.length>0&&Rt++;const it=Q(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,Jt,it.width,it.height)}for(let it=0;it<6;it++)if(lt){F?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Mt[it].width,Mt[it].height,Ut,xt,Mt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,Mt[it].width,Mt[it].height,0,Ut,xt,Mt[it].data);for(let gt=0;gt<ht.length;gt++){const _e=ht[gt].image[it].image;F?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,_e.width,_e.height,Ut,xt,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,Jt,_e.width,_e.height,0,Ut,xt,_e.data)}}else{F?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,xt,Mt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,Ut,xt,Mt[it]);for(let gt=0;gt<ht.length;gt++){const Xt=ht[gt];F?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,Ut,xt,Xt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,Jt,Ut,xt,Xt.image[it])}}}f(y)&&m(s.TEXTURE_CUBE_MAP),V.__version=tt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function bt(R,y,N,q,tt,V){const wt=r.convert(N.format,N.colorSpace),mt=r.convert(N.type),Dt=x(N.internalFormat,wt,mt,N.colorSpace),Ht=n.get(y),lt=n.get(N);if(lt.__renderTarget=y,!Ht.__hasExternalTextures){const Mt=Math.max(1,y.width>>V),Nt=Math.max(1,y.height>>V);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,V,Dt,Mt,Nt,y.depth,0,wt,mt,null):e.texImage2D(tt,V,Dt,Mt,Nt,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),nt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,tt,lt.__webglTexture,0,b(y)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,tt,lt.__webglTexture,V),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(R,y,N){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const q=y.depthTexture,tt=q&&q.isDepthTexture?q.type:null,V=_(y.stencilBuffer,tt),wt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;nt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,b(y),V,y.width,y.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,b(y),V,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,V,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{const q=y.textures;for(let tt=0;tt<q.length;tt++){const V=q[tt],wt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Dt=x(V.internalFormat,wt,mt,V.colorSpace);nt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,b(y),Dt,y.width,y.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,b(y),Dt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pt(R,y,N){const q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(y.depthTexture);if(tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,y.depthTexture.addEventListener("dispose",T)),tt.__webglTexture===void 0){tt.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,y.depthTexture);const Ht=r.convert(y.depthTexture.format),lt=r.convert(y.depthTexture.type);let Mt;y.depthTexture.format===ci?Mt=s.DEPTH_COMPONENT24:y.depthTexture.format===ki&&(Mt=s.DEPTH24_STENCIL8);for(let Nt=0;Nt<6;Nt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,y.width,y.height,0,Ht,lt,null)}}else X(y.depthTexture,0);const V=tt.__webglTexture,wt=b(y),mt=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+N:s.TEXTURE_2D,Dt=y.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ci)nt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Dt,mt,V,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,Dt,mt,V,0);else if(y.depthTexture.format===ki)nt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Dt,mt,V,0,wt):s.framebufferTexture2D(s.FRAMEBUFFER,Dt,mt,V,0);else throw new Error("Unknown depthTexture format")}function Yt(R){const y=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(N)for(let q=0;q<6;q++)pt(y.__webglFramebuffer[q],R,q);else{const q=R.texture.mipmaps;q&&q.length>0?pt(y.__webglFramebuffer[0],R,0):pt(y.__webglFramebuffer,R,0)}else if(N){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),dt(y.__webglDepthbuffer[q],R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,V)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),dt(y.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,V)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(R,y,N){const q=n.get(R);y!==void 0&&bt(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&Yt(R)}function Vt(R){const y=R.texture,N=n.get(R),q=n.get(y);R.addEventListener("dispose",C);const tt=R.textures,V=R.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,a.memory.textures++),V){N.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[mt]=[];for(let Dt=0;Dt<y.mipmaps.length;Dt++)N.__webglFramebuffer[mt][Dt]=s.createFramebuffer()}else N.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let mt=0;mt<y.mipmaps.length;mt++)N.__webglFramebuffer[mt]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(wt)for(let mt=0,Dt=tt.length;mt<Dt;mt++){const Ht=n.get(tt[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&nt(R)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const Dt=tt[mt];N.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[mt]);const Ht=r.convert(Dt.format,Dt.colorSpace),lt=r.convert(Dt.type),Mt=x(Dt.internalFormat,Ht,lt,Dt.colorSpace,R.isXRRenderTarget===!0),Nt=b(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Mt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,N.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,y);for(let mt=0;mt<6;mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)bt(N.__webglFramebuffer[mt][Dt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Dt);else bt(N.__webglFramebuffer[mt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);f(y)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,Dt=tt.length;mt<Dt;mt++){const Ht=tt[mt],lt=n.get(Ht);let Mt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),Pt(Mt,Ht),bt(N.__webglFramebuffer,R,Ht,s.COLOR_ATTACHMENT0+mt,Mt,0),f(Ht)&&m(Mt)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,q.__webglTexture),Pt(mt,y),y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)bt(N.__webglFramebuffer[Dt],R,y,s.COLOR_ATTACHMENT0,mt,Dt);else bt(N.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,mt,0);f(y)&&m(mt),e.unbindTexture()}R.depthBuffer&&Yt(R)}function et(R){const y=R.textures;for(let N=0,q=y.length;N<q;N++){const tt=y[N];if(f(tt)){const V=M(R),wt=n.get(tt).__webglTexture;e.bindTexture(V,wt),m(V),e.unbindTexture()}}}const ot=[],rt=[];function _t(R){if(R.samples>0){if(nt(R)===!1){const y=R.textures,N=R.width,q=R.height;let tt=s.COLOR_BUFFER_BIT;const V=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),mt=y.length>1;if(mt)for(let Ht=0;Ht<y.length;Ht++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Dt=R.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ht=0;Ht<y.length;Ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Ht]);const lt=n.get(y[Ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,N,q,0,0,N,q,tt,s.NEAREST),c===!0&&(ot.length=0,rt.length=0,ot.push(s.COLOR_ATTACHMENT0+Ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(V),rt.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,rt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Ht=0;Ht<y.length;Ht++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Ht]);const lt=n.get(y[Ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ht,s.TEXTURE_2D,lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function b(R){return Math.min(i.maxSamples,R.samples)}function nt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function j(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function At(R,y){const N=R.colorSpace,q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Ts&&N!==Un&&(oe.getTransfer(N)===ue?(q!==gn||tt!==ln)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",N)),y}function Q(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=se,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=nt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Rv(s,t){function e(n,i=Un){let r;const a=oe.getTransfer(i);if(n===ln)return s.UNSIGNED_BYTE;if(n===mc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return s.BYTE;if(n===Nh)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===oi)return s.HALF_FLOAT;if(n===Oh)return s.ALPHA;if(n===kh)return s.RGB;if(n===gn)return s.RGBA;if(n===ci)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===vc)return s.RED;if(n===xc)return s.RED_INTEGER;if(n===Es)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===Mc)return s.RGBA_INTEGER;if(n===Zr||n===Jr||n===jr||n===Qr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===wo||n===bo||n===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Oo||n===ko||n===zo||n===Bo||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Ko||n===$o)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qe({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends Ps{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",f=new Lv,m={},M=e.getContextAttributes();let x=null,_=null;const E=[],T=[],C=new vt;let P=null;const S=new pn;S.viewport=new de;const w=new pn;w.viewport=new de;const L=[S,w],B=new Vd;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=E[Z];return st===void 0&&(st=new Ga,E[Z]=st),st.getHandSpace()};function X(Z){const st=T.indexOf(Z.inputSource);if(st===-1)return;const bt=E[st];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",W);for(let Z=0;Z<E.length;Z++){const st=T[Z];st!==null&&(T[Z]=null,E[Z].disconnect(st))}O=null,H=null,f.reset();for(const Z in m)delete m[Z];t.setRenderTarget(x),d=null,p=null,u=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",D),i.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,dt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?ki:ci,dt=M.stencil?ir:zn);const Yt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Yt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new kn(p.textureWidth,p.textureHeight,{format:gn,type:ln,depthTexture:new ar(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new kn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(Z){for(let st=0;st<Z.removed.length;st++){const bt=Z.removed[st],dt=T.indexOf(bt);dt>=0&&(T[dt]=null,E[dt].disconnect(bt))}for(let st=0;st<Z.added.length;st++){const bt=Z.added[st];let dt=T.indexOf(bt);if(dt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=T.length){T.push(bt),dt=Yt;break}else if(T[Yt]===null){T[Yt]=bt,dt=Yt;break}if(dt===-1)break}const pt=E[dt];pt&&pt.connect(bt)}}const k=new I,$=new I;function J(Z,st,bt){k.setFromMatrixPosition(st.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);const dt=k.distanceTo($),pt=st.projectionMatrix.elements,Yt=bt.projectionMatrix.elements,se=pt[14]/(pt[10]-1),Vt=pt[14]/(pt[10]+1),et=(pt[9]+1)/pt[5],ot=(pt[9]-1)/pt[5],rt=(pt[8]-1)/pt[0],_t=(Yt[8]+1)/Yt[0],b=se*rt,nt=se*_t,j=dt/(-rt+_t),At=j*-rt;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(j),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),pt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Q=se+j,R=Vt+j,y=b-At,N=nt+(dt-At),q=et*Vt/R*Q,tt=ot*Vt/R*Q;Z.projectionMatrix.makePerspective(y,N,q,tt,Q,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ct(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,bt=Z.far;f.texture!==null&&(f.depthNear>0&&(st=f.depthNear),f.depthFar>0&&(bt=f.depthFar)),B.near=w.near=S.near=st,B.far=w.far=S.far=bt,(O!==B.near||H!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),O=B.near,H=B.far),B.layers.mask=Z.layers.mask|6,S.layers.mask=B.layers.mask&3,w.layers.mask=B.layers.mask&5;const dt=Z.parent,pt=B.cameras;ct(B,dt);for(let Yt=0;Yt<pt.length;Yt++)ct(pt[Yt],dt);pt.length===2?J(B,S,w):B.projectionMatrix.copy(S.projectionMatrix),Pt(Z,B,dt)};function Pt(Z,st,bt){bt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(Z){return m[Z]};let It=null;function qt(Z,st){if(h=st.getViewerPose(l||a),g=st,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let dt=!1;bt.length!==B.cameras.length&&(B.cameras.length=0,dt=!0);for(let Vt=0;Vt<bt.length;Vt++){const et=bt[Vt];let ot=null;if(d!==null)ot=d.getViewport(et);else{const _t=u.getViewSubImage(p,et);ot=_t.viewport,Vt===0&&(t.setRenderTargetTextures(_,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(_))}let rt=L[Vt];rt===void 0&&(rt=new pn,rt.layers.enable(Vt),rt.viewport=new de,L[Vt]=rt),rt.matrix.fromArray(et.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(et.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ot.x,ot.y,ot.width,ot.height),Vt===0&&(B.matrix.copy(rt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),dt===!0&&B.cameras.push(rt)}const pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Vt=u.getDepthInformation(bt[0]);Vt&&Vt.isValid&&Vt.texture&&f.init(Vt,i.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<bt.length;Vt++){const et=bt[Vt].camera;if(et){let ot=m[et];ot||(ot=new jh,m[et]=ot);const rt=u.getCameraImage(et);ot.sourceTexture=rt}}}}for(let bt=0;bt<E.length;bt++){const dt=T[bt],pt=E[bt];dt!==null&&pt!==void 0&&pt.update(dt,st,l||a)}It&&It(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Zt=new hf;Zt.setAnimationLoop(qt),this.setAnimationLoop=function(Z){It=Z},this.dispose=function(){}}}const Ci=new sn,Dv=new kt;function Nv(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,qh(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,M,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&d(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,M,x):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===ze&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===ze&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,_=M.envMapRotation;x&&(f.envMap.value=x,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),f.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(Ci)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,x){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=x*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uv(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=i[M.id];_===void 0&&(g(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",f));const E=x.program;n.updateUBOMapping(M,E);const T=t.render.frame;r[M.id]!==T&&(p(M),r[M.id]=T)}function h(M){const x=u();M.__bindingPointIndex=x;const _=s.createBuffer(),E=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const x=i[M.id],_=M.uniforms,E=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,C=_.length;T<C;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,w=P.length;S<w;S++){const L=P[S];if(d(L,T,S,E)===!0){const B=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let X=0;X<O.length;X++){const D=O[X],W=v(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,B+H,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,x,_,E){const T=M.value,C=x+"_"+_;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const P=E[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){const x=M.uniforms;let _=0;const E=16;for(let C=0,P=x.length;C<P;C++){const S=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,L=S.length;w<L;w++){const B=S[w],O=Array.isArray(B.value)?B.value:[B.value];for(let H=0,X=O.length;H<X;H++){const D=O[H],W=v(D),k=_%E,$=k%W.boundary,J=k+$;_+=$,J!==0&&E-J<W.storage&&(_+=E-J),B.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=W.storage}}}const T=_%E;return T>0&&(_+=E-T),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Wt("WebGLRenderer: Unsupported uniform value type.",M),x}function f(M){const x=M.target;x.removeEventListener("dispose",f);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:m}}const Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function Ov(){return Rn===null&&(Rn=new Tc(Fv,16,16,Es,oi),Rn.name="DFG_LUT",Rn.minFilter=We,Rn.magFilter=We,Rn.wrapS=ni,Rn.wrapT=ni,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class kv{constructor(t={}){const{canvas:e=_u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=d,f=new Set([Mc,_c,xc]),m=new Set([ln,zn,nr,ir,mc,gc]),M=new Uint32Array(4),x=new Int32Array(4);let _=null,E=null;const T=[],C=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let w=!1;this._outputColorSpace=dn;let L=0,B=0,O=null,H=-1,X=null;const D=new de,W=new de;let k=null;const $=new le(0);let J=0,ct=e.width,Pt=e.height,It=1,qt=null,Zt=null;const Z=new de(0,0,ct,Pt),st=new de(0,0,ct,Pt);let bt=!1;const dt=new Ac;let pt=!1,Yt=!1;const se=new kt,Vt=new I,et=new de,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function _t(){return O===null?It:1}let b=n;function nt(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dc}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",_e,!1),e.addEventListener("webglcontextcreationerror",he,!1),b===null){const z="webgl2";if(b=nt(z,A),b===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw ae("WebGLRenderer: "+A.message),A}let j,At,Q,R,y,N,q,tt,V,wt,mt,Dt,Ht,lt,Mt,Nt,Ut,xt,Jt,F,Tt,ut,Rt,ht;function it(){j=new O0(b),j.init(),ut=new Rv(b,j),At=new R0(b,j,t,ut),Q=new Tv(b,j),At.reversedDepthBuffer&&p&&Q.buffers.depth.setReversed(!0),R=new B0(b),y=new fv,N=new Av(b,j,Q,y,At,ut,R),q=new P0(S),tt=new F0(S),V=new Wd(b),Rt=new T0(b,V),wt=new k0(b,V,R,Rt),mt=new V0(b,wt,V,R),Jt=new H0(b,At,N),Nt=new C0(y),Dt=new hv(S,q,tt,j,At,Rt,Nt),Ht=new Nv(S,y),lt=new dv,Mt=new _v(j),xt=new E0(S,q,tt,Q,mt,g,c),Ut=new bv(S,mt,At),ht=new Uv(b,R,At,Q),F=new A0(b,j,R),Tt=new z0(b,j,R),R.programs=Dt.programs,S.capabilities=At,S.extensions=j,S.properties=y,S.renderLists=lt,S.shadowMap=Ut,S.state=Q,S.info=R}it(),v!==ln&&(P=new W0(v,e.width,e.height,i,r));const gt=new Iv(S,b);this.xr=gt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(A){A!==void 0&&(It=A,this.setSize(ct,Pt,!1))},this.getSize=function(A){return A.set(ct,Pt)},this.setSize=function(A,z,K=!0){if(gt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=A,Pt=z,e.width=Math.floor(A*It),e.height=Math.floor(z*It),K===!0&&(e.style.width=A+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ct*It,Pt*It).floor()},this.setDrawingBufferSize=function(A,z,K){ct=A,Pt=z,It=K,e.width=Math.floor(A*K),e.height=Math.floor(z*K),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===ln){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,z,K,Y){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,z,K,Y),Q.viewport(D.copy(Z).multiplyScalar(It).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,z,K,Y){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,z,K,Y),Q.scissor(W.copy(st).multiplyScalar(It).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(A){Q.setScissorTest(bt=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){Zt=A},this.getClearColor=function(A){return A.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let Y=0;if(A){let G=!1;if(O!==null){const yt=O.texture.format;G=f.has(yt)}if(G){const yt=O.texture.type,Ct=m.has(yt),Et=xt.getClearColor(),Lt=xt.getClearAlpha(),Ft=Et.r,Gt=Et.g,zt=Et.b;Ct?(M[0]=Ft,M[1]=Gt,M[2]=zt,M[3]=Lt,b.clearBufferuiv(b.COLOR,0,M)):(x[0]=Ft,x[1]=Gt,x[2]=zt,x[3]=Lt,b.clearBufferiv(b.COLOR,0,x))}else Y|=b.COLOR_BUFFER_BIT}z&&(Y|=b.DEPTH_BUFFER_BIT),K&&(Y|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",he,!1),xt.dispose(),lt.dispose(),Mt.dispose(),y.dispose(),q.dispose(),tt.dispose(),mt.dispose(),Rt.dispose(),ht.dispose(),Dt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Hc),gt.removeEventListener("sessionend",Vc),Si.stop()};function Xt(A){A.preventDefault(),sl("WebGLRenderer: Context Lost."),w=!0}function _e(){sl("WebGLRenderer: Context Restored."),w=!1;const A=R.autoReset,z=Ut.enabled,K=Ut.autoUpdate,Y=Ut.needsUpdate,G=Ut.type;it(),R.autoReset=A,Ut.enabled=z,Ut.autoUpdate=K,Ut.needsUpdate=Y,Ut.type=G}function he(A){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function An(A){const z=A.target;z.removeEventListener("dispose",An),Gn(z)}function Gn(A){Rf(A),y.remove(A)}function Rf(A){const z=y.get(A).programs;z!==void 0&&(z.forEach(function(K){Dt.releaseProgram(K)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,Y,G,yt){z===null&&(z=ot);const Ct=G.isMesh&&G.matrixWorld.determinant()<0,Et=Pf(A,z,K,Y,G);Q.setMaterial(Y,Ct);let Lt=K.index,Ft=1;if(Y.wireframe===!0){if(Lt=wt.getWireframeAttribute(K),Lt===void 0)return;Ft=2}const Gt=K.drawRange,zt=K.attributes.position;let jt=Gt.start*Ft,pe=(Gt.start+Gt.count)*Ft;yt!==null&&(jt=Math.max(jt,yt.start*Ft),pe=Math.min(pe,(yt.start+yt.count)*Ft)),Lt!==null?(jt=Math.max(jt,0),pe=Math.min(pe,Lt.count)):zt!=null&&(jt=Math.max(jt,0),pe=Math.min(pe,zt.count));const we=pe-jt;if(we<0||we===1/0)return;Rt.setup(G,Y,Et,K,Lt);let be,ve=F;if(Lt!==null&&(be=V.get(Lt),ve=Tt,ve.setIndex(be)),G.isMesh)Y.wireframe===!0?(Q.setLineWidth(Y.wireframeLinewidth*_t()),ve.setMode(b.LINES)):ve.setMode(b.TRIANGLES);else if(G.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),Q.setLineWidth(Bt*_t()),G.isLineSegments?ve.setMode(b.LINES):G.isLineLoop?ve.setMode(b.LINE_LOOP):ve.setMode(b.LINE_STRIP)}else G.isPoints?ve.setMode(b.POINTS):G.isSprite&&ve.setMode(b.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)rr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ve.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Bt=G._multiDrawStarts,fe=G._multiDrawCounts,ce=G._multiDrawCount,rn=Lt?V.get(Lt).bytesPerElement:1,Yi=y.get(Y).currentProgram.getUniforms();for(let an=0;an<ce;an++)Yi.setValue(b,"_gl_DrawID",an),ve.render(Bt[an]/rn,fe[an])}else if(G.isInstancedMesh)ve.renderInstances(jt,we,G.count);else if(K.isInstancedBufferGeometry){const Bt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,fe=Math.min(K.instanceCount,Bt);ve.renderInstances(jt,we,fe)}else ve.render(jt,we)};function Bc(A,z,K){A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=ze,A.needsUpdate=!0,dr(A,z,K),A.side=ai,A.needsUpdate=!0,dr(A,z,K),A.side=De):dr(A,z,K)}this.compile=function(A,z,K=null){K===null&&(K=A),E=Mt.get(K),E.init(z),C.push(E),K.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),A!==K&&A.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights();const Y=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const yt=G.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){const Et=yt[Ct];Bc(Et,K,G),Y.add(Et)}else Bc(yt,K,G),Y.add(yt)}),E=C.pop(),Y},this.compileAsync=function(A,z,K=null){const Y=this.compile(A,z,K);return new Promise(G=>{function yt(){if(Y.forEach(function(Ct){y.get(Ct).currentProgram.isReady()&&Y.delete(Ct)}),Y.size===0){G(A);return}setTimeout(yt,10)}j.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let va=null;function Cf(A){va&&va(A)}function Hc(){Si.stop()}function Vc(){Si.start()}const Si=new hf;Si.setAnimationLoop(Cf),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(A){va=A,gt.setAnimationLoop(A),A===null?Si.stop():Si.start()},gt.addEventListener("sessionstart",Hc),gt.addEventListener("sessionend",Vc),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;const K=gt.enabled===!0&&gt.isPresenting===!0,Y=P!==null&&(O===null||K)&&P.begin(S,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(z),z=gt.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,z,O),E=Mt.get(A,C.length),E.init(z),C.push(E),se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),dt.setFromProjectionMatrix(se,Fn,z.reversedDepth),Yt=this.localClippingEnabled,pt=Nt.init(this.clippingPlanes,Yt),_=lt.get(A,T.length),_.init(),T.push(_),gt.enabled===!0&&gt.isPresenting===!0){const Ct=S.xr.getDepthSensingMesh();Ct!==null&&xa(Ct,z,-1/0,S.sortObjects)}xa(A,z,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(qt,Zt),rt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,rt&&xt.addToRenderList(_,A),this.info.render.frame++,pt===!0&&Nt.beginShadows();const G=E.state.shadowsArray;if(Ut.render(G,A,z),pt===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Y&&P.hasRenderPass())===!1){const Ct=_.opaque,Et=_.transmissive;if(E.setupLights(),z.isArrayCamera){const Lt=z.cameras;if(Et.length>0)for(let Ft=0,Gt=Lt.length;Ft<Gt;Ft++){const zt=Lt[Ft];Wc(Ct,Et,A,zt)}rt&&xt.render(A);for(let Ft=0,Gt=Lt.length;Ft<Gt;Ft++){const zt=Lt[Ft];Gc(_,A,zt,zt.viewport)}}else Et.length>0&&Wc(Ct,Et,A,z),rt&&xt.render(A),Gc(_,A,z)}O!==null&&B===0&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),Y&&P.end(S),A.isScene===!0&&A.onAfterRender(S,A,z),Rt.resetDefaultState(),H=-1,X=null,C.pop(),C.length>0?(E=C[C.length-1],pt===!0&&Nt.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function xa(A,z,K,Y){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||dt.intersectsSprite(A)){Y&&et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);const Ct=mt.update(A),Et=A.material;Et.visible&&_.push(A,Ct,Et,K,et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||dt.intersectsObject(A))){const Ct=mt.update(A),Et=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),et.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),et.copy(Ct.boundingSphere.center)),et.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Et)){const Lt=Ct.groups;for(let Ft=0,Gt=Lt.length;Ft<Gt;Ft++){const zt=Lt[Ft],jt=Et[zt.materialIndex];jt&&jt.visible&&_.push(A,Ct,jt,K,et.z,zt)}}else Et.visible&&_.push(A,Ct,Et,K,et.z,null)}}const yt=A.children;for(let Ct=0,Et=yt.length;Ct<Et;Ct++)xa(yt[Ct],z,K,Y)}function Gc(A,z,K,Y){const{opaque:G,transmissive:yt,transparent:Ct}=A;E.setupLightsView(K),pt===!0&&Nt.setGlobalState(S.clippingPlanes,K),Y&&Q.viewport(D.copy(Y)),G.length>0&&ur(G,z,K),yt.length>0&&ur(yt,z,K),Ct.length>0&&ur(Ct,z,K),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Wc(A,z,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){const jt=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new kn(1,1,{generateMipmaps:!0,type:jt?oi:ln,minFilter:Oi,samples:At.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const yt=E.state.transmissionRenderTarget[Y.id],Ct=Y.viewport||D;yt.setSize(Ct.z*S.transmissionResolutionScale,Ct.w*S.transmissionResolutionScale);const Et=S.getRenderTarget(),Lt=S.getActiveCubeFace(),Ft=S.getActiveMipmapLevel();S.setRenderTarget(yt),S.getClearColor($),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),rt&&xt.render(K);const Gt=S.toneMapping;S.toneMapping=En;const zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),pt===!0&&Nt.setGlobalState(S.clippingPlanes,Y),ur(A,K,Y),N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt),j.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let pe=0,we=z.length;pe<we;pe++){const be=z[pe],{object:ve,geometry:Bt,material:fe,group:ce}=be;if(fe.side===De&&ve.layers.test(Y.layers)){const rn=fe.side;fe.side=ze,fe.needsUpdate=!0,Xc(ve,K,Y,Bt,fe,ce),fe.side=rn,fe.needsUpdate=!0,jt=!0}}jt===!0&&(N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt))}S.setRenderTarget(Et,Lt,Ft),S.setClearColor($,J),zt!==void 0&&(Y.viewport=zt),S.toneMapping=Gt}function ur(A,z,K){const Y=z.isScene===!0?z.overrideMaterial:null;for(let G=0,yt=A.length;G<yt;G++){const Ct=A[G],{object:Et,geometry:Lt,group:Ft}=Ct;let Gt=Ct.material;Gt.allowOverride===!0&&Y!==null&&(Gt=Y),Et.layers.test(K.layers)&&Xc(Et,z,K,Lt,Gt,Ft)}}function Xc(A,z,K,Y,G,yt){A.onBeforeRender(S,z,K,Y,G,yt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(S,z,K,Y,A,yt),G.transparent===!0&&G.side===De&&G.forceSinglePass===!1?(G.side=ze,G.needsUpdate=!0,S.renderBufferDirect(K,z,Y,G,A,yt),G.side=ai,G.needsUpdate=!0,S.renderBufferDirect(K,z,Y,G,A,yt),G.side=De):S.renderBufferDirect(K,z,Y,G,A,yt),A.onAfterRender(S,z,K,Y,G,yt)}function dr(A,z,K){z.isScene!==!0&&(z=ot);const Y=y.get(A),G=E.state.lights,yt=E.state.shadowsArray,Ct=G.state.version,Et=Dt.getParameters(A,G.state,yt,z,K),Lt=Dt.getProgramCacheKey(Et);let Ft=Y.programs;Y.environment=A.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(A.isMeshStandardMaterial?tt:q).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",An),Ft=new Map,Y.programs=Ft);let Gt=Ft.get(Lt);if(Gt!==void 0){if(Y.currentProgram===Gt&&Y.lightsStateVersion===Ct)return Yc(A,Et),Gt}else Et.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Et,S),Gt=Dt.acquireProgram(Et,Lt),Ft.set(Lt,Gt),Y.uniforms=Et.uniforms;const zt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=Nt.uniform),Yc(A,Et),Y.needsLights=If(A),Y.lightsStateVersion=Ct,Y.needsLights&&(zt.ambientLightColor.value=G.state.ambient,zt.lightProbe.value=G.state.probe,zt.directionalLights.value=G.state.directional,zt.directionalLightShadows.value=G.state.directionalShadow,zt.spotLights.value=G.state.spot,zt.spotLightShadows.value=G.state.spotShadow,zt.rectAreaLights.value=G.state.rectArea,zt.ltc_1.value=G.state.rectAreaLTC1,zt.ltc_2.value=G.state.rectAreaLTC2,zt.pointLights.value=G.state.point,zt.pointLightShadows.value=G.state.pointShadow,zt.hemisphereLights.value=G.state.hemi,zt.directionalShadowMap.value=G.state.directionalShadowMap,zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,zt.spotShadowMap.value=G.state.spotShadowMap,zt.spotLightMatrix.value=G.state.spotLightMatrix,zt.spotLightMap.value=G.state.spotLightMap,zt.pointShadowMap.value=G.state.pointShadowMap,zt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=Gt,Y.uniformsList=null,Gt}function qc(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=ta.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Yc(A,z){const K=y.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Pf(A,z,K,Y,G){z.isScene!==!0&&(z=ot),N.resetTextureUnits();const yt=z.fog,Ct=Y.isMeshStandardMaterial?z.environment:null,Et=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ts,Lt=(Y.isMeshStandardMaterial?tt:q).get(Y.envMap||Ct),Ft=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Gt=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!K.morphAttributes.position,jt=!!K.morphAttributes.normal,pe=!!K.morphAttributes.color;let we=En;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(we=S.toneMapping);const be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ve=be!==void 0?be.length:0,Bt=y.get(Y),fe=E.state.lights;if(pt===!0&&(Yt===!0||A!==X)){const Ye=A===X&&Y.id===H;Nt.setState(Y,A,Ye)}let ce=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==fe.state.version||Bt.outputColorSpace!==Et||G.isBatchedMesh&&Bt.batching===!1||!G.isBatchedMesh&&Bt.batching===!0||G.isBatchedMesh&&Bt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Bt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Bt.instancing===!1||!G.isInstancedMesh&&Bt.instancing===!0||G.isSkinnedMesh&&Bt.skinning===!1||!G.isSkinnedMesh&&Bt.skinning===!0||G.isInstancedMesh&&Bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Bt.instancingMorph===!1&&G.morphTexture!==null||Bt.envMap!==Lt||Y.fog===!0&&Bt.fog!==yt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Nt.numPlanes||Bt.numIntersection!==Nt.numIntersection)||Bt.vertexAlphas!==Ft||Bt.vertexTangents!==Gt||Bt.morphTargets!==zt||Bt.morphNormals!==jt||Bt.morphColors!==pe||Bt.toneMapping!==we||Bt.morphTargetsCount!==ve)&&(ce=!0):(ce=!0,Bt.__version=Y.version);let rn=Bt.currentProgram;ce===!0&&(rn=dr(Y,z,G));let Yi=!1,an=!1,Is=!1;const Me=rn.getUniforms(),Qe=Bt.uniforms;if(Q.useProgram(rn.program)&&(Yi=!0,an=!0,Is=!0),Y.id!==H&&(H=Y.id,an=!0),Yi||X!==A){Q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(b,"projectionMatrix",A.projectionMatrix),Me.setValue(b,"viewMatrix",A.matrixWorldInverse);const tn=Me.map.cameraPosition;tn!==void 0&&tn.setValue(b,Vt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&Me.setValue(b,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(b,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,an=!0,Is=!0)}if(Bt.needsLights&&(fe.state.directionalShadowMap.length>0&&Me.setValue(b,"directionalShadowMap",fe.state.directionalShadowMap,N),fe.state.spotShadowMap.length>0&&Me.setValue(b,"spotShadowMap",fe.state.spotShadowMap,N),fe.state.pointShadowMap.length>0&&Me.setValue(b,"pointShadowMap",fe.state.pointShadowMap,N)),G.isSkinnedMesh){Me.setOptional(b,G,"bindMatrix"),Me.setOptional(b,G,"bindMatrixInverse");const Ye=G.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Me.setValue(b,"boneTexture",Ye.boneTexture,N))}G.isBatchedMesh&&(Me.setOptional(b,G,"batchingTexture"),Me.setValue(b,"batchingTexture",G._matricesTexture,N),Me.setOptional(b,G,"batchingIdTexture"),Me.setValue(b,"batchingIdTexture",G._indirectTexture,N),Me.setOptional(b,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(b,"batchingColorTexture",G._colorsTexture,N));const hn=K.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Jt.update(G,K,rn),(an||Bt.receiveShadow!==G.receiveShadow)&&(Bt.receiveShadow=G.receiveShadow,Me.setValue(b,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qe.envMap.value=Lt,Qe.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Ov()),an&&(Me.setValue(b,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&Lf(Qe,Is),yt&&Y.fog===!0&&Ht.refreshFogUniforms(Qe,yt),Ht.refreshMaterialUniforms(Qe,Y,It,Pt,E.state.transmissionRenderTarget[A.id]),ta.upload(b,qc(Bt),Qe,N)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ta.upload(b,qc(Bt),Qe,N),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(b,"center",G.center),Me.setValue(b,"modelViewMatrix",G.modelViewMatrix),Me.setValue(b,"normalMatrix",G.normalMatrix),Me.setValue(b,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ye=Y.uniformsGroups;for(let tn=0,_a=Ye.length;tn<_a;tn++){const wi=Ye[tn];ht.update(wi,rn),ht.bind(wi,rn)}}return rn}function Lf(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function If(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,z,K){const Y=y.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),y.get(A.texture).__webglTexture=z,y.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const K=y.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0};const Df=b.createFramebuffer();this.setRenderTarget=function(A,z=0,K=0){O=A,L=z,B=K;let Y=null,G=!1,yt=!1;if(A){const Et=y.get(A);if(Et.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(b.FRAMEBUFFER,Et.__webglFramebuffer),D.copy(A.viewport),W.copy(A.scissor),k=A.scissorTest,Q.viewport(D),Q.scissor(W),Q.setScissorTest(k),H=-1;return}else if(Et.__webglFramebuffer===void 0)N.setupRenderTarget(A);else if(Et.__hasExternalTextures)N.rebindTextures(A,y.get(A.texture).__webglTexture,y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Gt=A.depthTexture;if(Et.__boundDepthTexture!==Gt){if(Gt!==null&&y.has(Gt)&&(A.width!==Gt.image.width||A.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(A)}}const Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(yt=!0);const Ft=y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?Y=Ft[z][K]:Y=Ft[z],G=!0):A.samples>0&&N.useMultisampledRTT(A)===!1?Y=y.get(A).__webglMultisampledFramebuffer:Array.isArray(Ft)?Y=Ft[K]:Y=Ft,D.copy(A.viewport),W.copy(A.scissor),k=A.scissorTest}else D.copy(Z).multiplyScalar(It).floor(),W.copy(st).multiplyScalar(It).floor(),k=bt;if(K!==0&&(Y=Df),Q.bindFramebuffer(b.FRAMEBUFFER,Y)&&Q.drawBuffers(A,Y),Q.viewport(D),Q.scissor(W),Q.setScissorTest(k),G){const Et=y.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,K)}else if(yt){const Et=z;for(let Lt=0;Lt<A.textures.length;Lt++){const Ft=y.get(A.textures[Lt]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,K,Et)}}else if(A!==null&&K!==0){const Et=y.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Et.__webglTexture,K)}H=-1},this.readRenderTargetPixels=function(A,z,K,Y,G,yt,Ct,Et=0){if(!(A&&A.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){Q.bindFramebuffer(b.FRAMEBUFFER,Lt);try{const Ft=A.textures[Et],Gt=Ft.format,zt=Ft.type;if(!At.textureFormatReadable(Gt)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(zt)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Y&&K>=0&&K<=A.height-G&&(A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Et),b.readPixels(z,K,Y,G,ut.convert(Gt),ut.convert(zt),yt))}finally{const Ft=O!==null?y.get(O).__webglFramebuffer:null;Q.bindFramebuffer(b.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,Y,G,yt,Ct,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(z>=0&&z<=A.width-Y&&K>=0&&K<=A.height-G){Q.bindFramebuffer(b.FRAMEBUFFER,Lt);const Ft=A.textures[Et],Gt=Ft.format,zt=Ft.type;if(!At.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,jt),b.bufferData(b.PIXEL_PACK_BUFFER,yt.byteLength,b.STREAM_READ),A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Et),b.readPixels(z,K,Y,G,ut.convert(Gt),ut.convert(zt),0);const pe=O!==null?y.get(O).__webglFramebuffer:null;Q.bindFramebuffer(b.FRAMEBUFFER,pe);const we=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Mu(b,we,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,jt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,yt),b.deleteBuffer(jt),b.deleteSync(we),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){const Y=Math.pow(2,-K),G=Math.floor(A.image.width*Y),yt=Math.floor(A.image.height*Y),Ct=z!==null?z.x:0,Et=z!==null?z.y:0;N.setTexture2D(A,0),b.copyTexSubImage2D(b.TEXTURE_2D,K,0,0,Ct,Et,G,yt),Q.unbindTexture()};const Nf=b.createFramebuffer(),Uf=b.createFramebuffer();this.copyTextureToTexture=function(A,z,K=null,Y=null,G=0,yt=null){yt===null&&(G!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=G,G=0):yt=0);let Ct,Et,Lt,Ft,Gt,zt,jt,pe,we;const be=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(K!==null)Ct=K.max.x-K.min.x,Et=K.max.y-K.min.y,Lt=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Gt=K.min.y,zt=K.isBox3?K.min.z:0;else{const hn=Math.pow(2,-G);Ct=Math.floor(be.width*hn),Et=Math.floor(be.height*hn),A.isDataArrayTexture?Lt=be.depth:A.isData3DTexture?Lt=Math.floor(be.depth*hn):Lt=1,Ft=0,Gt=0,zt=0}Y!==null?(jt=Y.x,pe=Y.y,we=Y.z):(jt=0,pe=0,we=0);const ve=ut.convert(z.format),Bt=ut.convert(z.type);let fe;z.isData3DTexture?(N.setTexture3D(z,0),fe=b.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(N.setTexture2DArray(z,0),fe=b.TEXTURE_2D_ARRAY):(N.setTexture2D(z,0),fe=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,z.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,z.unpackAlignment);const ce=b.getParameter(b.UNPACK_ROW_LENGTH),rn=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Yi=b.getParameter(b.UNPACK_SKIP_PIXELS),an=b.getParameter(b.UNPACK_SKIP_ROWS),Is=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,be.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,be.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ft),b.pixelStorei(b.UNPACK_SKIP_ROWS,Gt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,zt);const Me=A.isDataArrayTexture||A.isData3DTexture,Qe=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const hn=y.get(A),Ye=y.get(z),tn=y.get(hn.__renderTarget),_a=y.get(Ye.__renderTarget);Q.bindFramebuffer(b.READ_FRAMEBUFFER,tn.__webglFramebuffer),Q.bindFramebuffer(b.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let wi=0;wi<Lt;wi++)Me&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,y.get(A).__webglTexture,G,zt+wi),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,y.get(z).__webglTexture,yt,we+wi)),b.blitFramebuffer(Ft,Gt,Ct,Et,jt,pe,Ct,Et,b.DEPTH_BUFFER_BIT,b.NEAREST);Q.bindFramebuffer(b.READ_FRAMEBUFFER,null),Q.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||y.has(A)){const hn=y.get(A),Ye=y.get(z);Q.bindFramebuffer(b.READ_FRAMEBUFFER,Nf),Q.bindFramebuffer(b.DRAW_FRAMEBUFFER,Uf);for(let tn=0;tn<Lt;tn++)Me?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,hn.__webglTexture,G,zt+tn):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,hn.__webglTexture,G),Qe?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ye.__webglTexture,yt,we+tn):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ye.__webglTexture,yt),G!==0?b.blitFramebuffer(Ft,Gt,Ct,Et,jt,pe,Ct,Et,b.COLOR_BUFFER_BIT,b.NEAREST):Qe?b.copyTexSubImage3D(fe,yt,jt,pe,we+tn,Ft,Gt,Ct,Et):b.copyTexSubImage2D(fe,yt,jt,pe,Ft,Gt,Ct,Et);Q.bindFramebuffer(b.READ_FRAMEBUFFER,null),Q.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Qe?A.isDataTexture||A.isData3DTexture?b.texSubImage3D(fe,yt,jt,pe,we,Ct,Et,Lt,ve,Bt,be.data):z.isCompressedArrayTexture?b.compressedTexSubImage3D(fe,yt,jt,pe,we,Ct,Et,Lt,ve,be.data):b.texSubImage3D(fe,yt,jt,pe,we,Ct,Et,Lt,ve,Bt,be):A.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,yt,jt,pe,Ct,Et,ve,Bt,be.data):A.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,yt,jt,pe,be.width,be.height,ve,be.data):b.texSubImage2D(b.TEXTURE_2D,yt,jt,pe,Ct,Et,ve,Bt,be);b.pixelStorei(b.UNPACK_ROW_LENGTH,ce),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,rn),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Yi),b.pixelStorei(b.UNPACK_SKIP_ROWS,an),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Is),yt===0&&z.generateMipmaps&&b.generateMipmap(fe),Q.unbindTexture()},this.initRenderTarget=function(A){y.get(A).__webglFramebuffer===void 0&&N.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?N.setTextureCube(A,0):A.isData3DTexture?N.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?N.setTexture2DArray(A,0):N.setTexture2D(A,0),Q.unbindTexture()},this.resetState=function(){L=0,B=0,O=null,Q.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const ft=(s,t=0,e=1)=>s<t?t:s>e?e:s,ie=(s,t,e)=>s+(t-s)*e,Je=(s,t,e)=>{const n=ft((e-s)/(t-s));return n*n*(3-2*n)},ne=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),hr=Math.PI*2,Uc=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Qt=(s,t=Math.random)=>s[Math.floor(t()*s.length)],U=(s,t)=>s+Math.random()*(t-s),at=s=>{const t=parseInt(s.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},oc=s=>{const t=Math.sin(s*127.1)*43758.5453;return t-Math.floor(t)},mf=s=>{const t=Math.floor(s),e=s-t,n=e*e*(3-2*e);return ie(oc(t),oc(t+1),n)},zr=(s,t)=>oc(s*1.31+t*57.7),cc=(s,t)=>{const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return ie(ie(zr(e,n),zr(e+1,n),a),ie(zr(e,n+1),zr(e+1,n+1),a),o)},vs=s=>Object.fromEntries(Object.entries(s).map(([t,e])=>[t,typeof e=="string"?at(e):e])),xn={day:vs({top:"#58b0a4",mid:"#a8d8a8",low:"#f8f2b8",h1:"#8cc4a8",h2:"#5fa198",h3:"#3f7f86",water:"#3c9cb0",water2:"#9adcc8",g1:"#dcc37e",g2:"#b89c5c",gs:"#f0dc9c",road:"#8d7f9e",road2:"#7d6f92",line:"#fff0cc",lit:[1.03,1,.93],shade:[.5,.6,.74],tint:[.94,1,.92],tk:.04,rim:[1,.97,.74],sun1:"#ffc64a",sun2:"#fff0a8",cloud:"#cfe8c0",night:0,fogN:90,fogF:520}),peach:vs({top:"#ff9a58",mid:"#ffbf78",low:"#ffe8ac",h1:"#f0a878",h2:"#d9826a",h3:"#a85c68",water:"#38a4a8",water2:"#ffd9a0",g1:"#eeb072",g2:"#d8925c",gs:"#ffd49a",road:"#97788e",road2:"#876a84",line:"#fff0d0",lit:[1.08,.96,.82],shade:[.66,.48,.64],tint:[1.08,.84,.66],tk:.14,rim:[1,.86,.52],sun1:"#ffb83c",sun2:"#fff2a8",cloud:"#ffd8a0",night:0,fogN:80,fogF:500}),jungle:vs({top:"#4aa890",mid:"#98d49c",low:"#ecf0a0",h1:"#7cc09c",h2:"#3f9a7c",h3:"#1f6e62",water:"#2f98a0",water2:"#a8e0b8",g1:"#6fa648",g2:"#4c8440",gs:"#b4d45c",road:"#7d7894",road2:"#6d6886",line:"#fff0cc",lit:[1.04,1.05,.88],shade:[.4,.56,.66],tint:[.86,1.02,.8],tk:.08,rim:[.98,1,.6],sun1:"#ffc64a",sun2:"#fff6a0",cloud:"#c4e8b0",night:0,fogN:80,fogF:470}),mauve:vs({top:"#c77aa6",mid:"#eaa49a",low:"#fbe2a4",h1:"#cc90aa",h2:"#a873a0",h3:"#74528c",water:"#8a7ab8",water2:"#ffc4a0",g1:"#d09488",g2:"#b8747a",gs:"#f0b898",road:"#84648e",road2:"#755680",line:"#ffe8c8",lit:[1.06,.9,.84],shade:[.58,.4,.68],tint:[.98,.7,.78],tk:.2,rim:[1,.8,.5],sun1:"#ffc04a",sun2:"#fff0a4",cloud:"#f8c0b0",night:.25,fogN:80,fogF:500}),fire:vs({top:"#2c0f34",mid:"#702848",low:"#e8683c",h1:"#8a2f4c",h2:"#58204a",h3:"#33143c",water:"#5c2c58",water2:"#ff9a3c",g1:"#8f3a44",g2:"#6a2844",gs:"#c85a3c",road:"#573560",road2:"#4a2b54",line:"#ffcf8c",lit:[1.02,.7,.6],shade:[.42,.22,.52],tint:[.92,.34,.36],tk:.46,rim:[1,.62,.24],sun1:"#ff8a2c",sun2:"#ffd05c",cloud:"#a83c48",night:1,fogN:60,fogF:430})},ma=(s,t)=>({...s,...vs(t)});xn.dayS=ma(xn.day,{g1:"#fff4e4",g2:"#cfd8dc",gs:"#ffffff",h1:"#b8dcc8",h2:"#7fb8b0",h3:"#4c8c94",road:"#83789a",road2:"#746a8c",shade:[.56,.64,.84]});xn.peachS=ma(xn.peach,{g1:"#ffe9d0",g2:"#e8b8a8",gs:"#fff6e0",h1:"#f8c090",h2:"#de8e78",h3:"#a4607a",shade:[.72,.54,.74]});xn.mauveS=ma(xn.mauve,{g1:"#f8d0c4",g2:"#c898b8",gs:"#ffe8d4",h1:"#dca0b0",h2:"#ac78a8",h3:"#6c5090",shade:[.6,.46,.76]});xn.fireS=ma(xn.fire,{g1:"#c06a78",g2:"#8a4470",gs:"#f09a70",h1:"#9a3c58",h2:"#602850",h3:"#3a1844",shade:[.46,.28,.6]});const ea=(s,t,e,n={})=>{for(const i in s){const r=s[i],a=t[i];if(Array.isArray(r)){const o=n[i]||=[0,0,0];for(let c=0;c<3;c++)o[c]=ie(r[c],a[c],e)}else n[i]=ie(r,a,e)}return n},W1=Object.freeze(Object.defineProperty({__proto__:null,PAL:xn,TAU:hr,clamp:ft,damp:ne,hex:at,lerp:ie,mixPal:ea,noise1:mf,noise2:cc,pick:Qt,rand:U,rng:Uc,sstep:Je},Symbol.toStringTag,{value:"Module"})),Ze={};async function zv(s){const t="./assets/",e=await(await fetch(t+"models.json")).json();let n;if("DecompressionStream"in window)try{const o=await fetch(t+"models.bin.gz");o.ok&&(n=await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{n=void 0}const r=n?null:await fetch(t+"models.bin").catch(()=>null);if(!n)if(r?.ok&&!(r.headers.get("content-type")||"").includes("html"))n=await r.arrayBuffer();else{const o=await(await fetch(t+"models.parts.json")).json(),c=[];await Promise.all(o.map(async(p,d)=>{const g=await(await fetch(t+p)).json(),v=atob(g.b64),f=new Uint8Array(v.length);for(let m=0;m<v.length;m++)f[m]=v.charCodeAt(m);c[d]=f}));const l=c.reduce((p,d)=>p+d.length,0),h=new Uint8Array(l);let u=0;for(const p of c)h.set(p,u),u+=p.length;n=h.buffer}const a=o=>{const c=new Te,l=new Int16Array(n,o.p[0],o.p[1]),h=new Float32Array(o.v*3);for(let p=0;p<o.v;p++)for(let d=0;d<3;d++)h[p*3+d]=o.c[d]+l[p*4+d]/32767*o.h;c.setAttribute("position",new ge(h,3)),c.setAttribute("normal",new ge(new Int8Array(n,o.n[0],o.n[1]),4,!0)),c.setAttribute("aC",new ge(new Uint8Array(n,o.k[0],o.k[1]),4,!0)),c.setAttribute("aM",new ge(new Uint8Array(n,o.m[0],o.m[1]),4,!0)),o.j&&(c.setAttribute("skinIndex",new ge(new Uint8Array(n,o.j[0],o.j[1]),4)),c.setAttribute("skinWeight",new ge(new Uint8Array(n,o.w[0],o.w[1]),4,!0)));const u=p=>new ge(o.v>65535?new Uint32Array(n,p[0],p[1]):new Uint16Array(n,p[0],p[1]),1);if(c.setIndex(u(o.i)),c.boundingBox=new li(new I(...o.b[0]),new I(...o.b[1])),c.boundingSphere=c.boundingBox.getBoundingSphere(new Hn),o.l){const p=new Te;for(const d in c.attributes)p.setAttribute(d,c.attributes[d]);p.setIndex(u(o.l)),p.boundingBox=c.boundingBox,p.boundingSphere=c.boundingSphere,c.userData.far=p}return c.userData.o=o.o,c};for(const[o,c]of Object.entries(e))if(c.parts)Ze[o]=Object.fromEntries(Object.entries(c.parts).map(([l,h])=>[l,a(h)]));else{const l=Ze[o]=a(c);if(c.rig&&(l.userData.rig=c.rig),c.anim){l.userData.anim={};for(const[h,u]of Object.entries(c.anim))l.userData.anim[h]={T:u.T,fr:u.fr,hi:u.hi,q:new Int16Array(n,u.q[0],u.q[1]),hip:new Float32Array(n,u.hip[0],u.hip[1])}}}for(const o in Ze)o.endsWith("_f")&&(Ze[o.slice(0,-2)].userData.far=Ze[o]);return Ze}class Bv{constructor(t){this.app=t,this.steer=0,this.slide=this.brake=0,this.kick=this.hit=this.item=!1,this.dirKick=0,this.keys={},this.touch=matchMedia("(pointer: coarse)").matches,this.pt={},this.st=null,this.used=0,this.rot=!1,this.w=this.h=0,this.layout();const e={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowDown:"b",KeyS:"b",Space:"s",ShiftLeft:"s",ShiftRight:"s"},n={KeyJ:"kick",KeyX:"kick",KeyK:"hit",KeyC:"hit",KeyL:"item",KeyV:"item",ArrowUp:"item",KeyW:"item",Enter:"item"};addEventListener("keydown",r=>{r.repeat||((e[r.code]||n[r.code])&&this.keyMode(),e[r.code]&&(this.keys[e[r.code]]=1,r.preventDefault()),n[r.code]&&(this[n[r.code]]=!0,r.code!=="Enter"&&r.preventDefault()),(r.code==="Escape"||r.code==="KeyP")&&this.onPause?.())}),addEventListener("keyup",r=>{e[r.code]&&(this.keys[e[r.code]]=0)}),addEventListener("blur",()=>{this.keys={},this.drop()}),t.addEventListener("pointerdown",r=>{if(r.pointerType!=="touch"&&!this.force||(this.touchMode(),r.target.closest?.(".tap")))return;const a=this.map(r);if(this.live)if(r.preventDefault(),a.x<this.w*.46)this.st={id:r.pointerId,x0:a.x,x:a.x},this.used++;else{const o=this.btn(a);this.pt[r.pointerId]=o,o&&this.press(o)}},{passive:!1}),t.addEventListener("pointermove",r=>{const a=this.map(r);if(this.st?.id===r.pointerId){const o=this.h*.15;this.st.x=a.x,a.x-this.st.x0>o*1.15&&(this.st.x0=a.x-o*1.15),this.st.x0-a.x>o*1.15&&(this.st.x0=a.x+o*1.15)}else if(r.pointerId in this.pt){const o=this.btn(a);o&&o!==this.pt[r.pointerId]&&(this.pt[r.pointerId]=o,this.press(o))}});const i=r=>{this.st?.id===r.pointerId&&(this.st=null),delete this.pt[r.pointerId]};addEventListener("pointerup",i),addEventListener("pointercancel",i);for(const r of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])document.addEventListener(r,a=>{(this.live||r!=="touchstart")&&a.preventDefault()},{passive:!1});addEventListener("resize",()=>this.layout()),addEventListener("orientationchange",()=>setTimeout(()=>this.layout(),250))}keyMode(){this.touch&&(this.touch=!1,document.body.classList.remove("touch"))}touchMode(){this.touch||(this.touch=!0,document.body.classList.add("touch"))}drop(){this.st=null,this.pt={}}layout(){const t=innerWidth,e=innerHeight,n=this.rot=e>t*1.02,i=this.app.style;this.w=n?e:t,this.h=n?t:e,i.width=this.w+"px",i.height=this.h+"px",i.transform=n?`translateX(${t}px) rotate(90deg)`:"none";const r=this.probe||=Object.assign(document.body.appendChild(document.createElement("div")),{className:"probe"}),a=getComputedStyle(r),o=c=>parseFloat(a["padding"+c])||0;this.sr=o(n?"Bottom":"Right"),i.setProperty("--sr",this.sr+"px"),i.setProperty("--sl",o(n?"Top":"Left")+"px"),i.setProperty("--h",this.h/100+"px"),i.setProperty("--w",this.w/100+"px"),document.body.classList.toggle("touch",this.touch),this.drop?.(),this.onLayout?.(this.w,this.h)}map(t){return this.rot?{x:t.clientY,y:innerWidth-t.clientX}:{x:t.clientX,y:t.clientY}}btn(t){let e=null,n=1e9;for(const i in this.B){const r=this.B[i],a=Math.hypot(t.x-(this.w-this.sr-r[0]*this.h/100),t.y-(this.h-r[1]*this.h/100))-r[2]*this.h/100;a<n&&(n=a,e=i)}return n<this.h*.1?e:null}B={slide:[19,19,13.5],kick:[47,17,11.5],hit:[39,43,11.5],item:[14.5,47,11.5]};press(t){if(t!=="slide"){this[t]=!0;try{navigator.vibrate?.(8)}catch{}}}poll(t){let e=0,n=this.keys.s?1:0,i=this.keys.b?1:0;this.keys.l&&(e-=1),this.keys.r&&(e+=1);let r=!1;if(this.st){const c=ft((this.st.x-this.st.x0)/(this.h*.15),-1,1);e=Math.sign(c)*Math.abs(c)**1.25,r=!0}for(const c in this.pt)this.pt[c]==="slide"&&(n=1);let a=null;try{a=[...navigator.getGamepads?.()||[]].find(Boolean)}catch{}if(a){const c=a.axes[0]||0,l=u=>a.buttons[u]?.pressed;(Math.abs(c)>.4||a.buttons.some(u=>u.pressed))&&this.keyMode(),Math.abs(c)>.14&&(e=c,r=!0),l(14)&&(e=-1),l(15)&&(e=1),(l(7)||l(5))&&(n=1),(l(6)||l(13))&&(i=1);const h=this.gp||{};[[2,"kick"],[3,"hit"],[0,"item"],[1,"item"]].forEach(([u,p])=>{l(u)&&!h[u]&&(this[p]=!0),h[u]=l(u)}),l(9)&&!h[9]&&this.onPause?.(),h[9]=l(9),this.gp=h}const o=r?18:e===0?11:7.5;return this.steer+=(e-this.steer)*(1-Math.exp(-o*t)),Math.abs(this.steer)<.004&&(this.steer=0),this.slide=n,this.brake=i,this.dirKick=Math.abs(e)>.5?Math.sign(e):0,this}}const Pi=(s=1,t=1,e=1)=>({value:new I(s,t,e)}),Ee={uSun:Pi(.5,.7,.3),uGlow:Pi(0,.2,1),uLit:Pi(),uShade:Pi(),uRim:Pi(),uFog:Pi(),uFogR:{value:new vt(90,520)},uNight:{value:0},uTint:Pi(),uTk:{value:0},uDark:{value:0},uTime:{value:0},uWind:{value:1},uFlash:{value:0}},Hv=s=>{Ee.uLit.value.fromArray(s.lit),Ee.uShade.value.fromArray(s.shade),Ee.uRim.value.fromArray(s.rim),Ee.uFog.value.set(s.low[0]*.55+s.h1[0]*.45,s.low[1]*.55+s.h1[1]*.45,s.low[2]*.55+s.h1[2]*.45),Ee.uFogR.value.set(s.fogN,s.fogF),Ee.uNight.value=s.night,Ee.uTint.value.fromArray(s.tint),Ee.uTk.value=s.tk},Cs=`
uniform vec3 uSun, uGlow, uLit, uShade, uRim, uFog; uniform vec2 uFogR; uniform vec3 uTint; uniform float uNight, uTime, uWind, uFlash, uTk, uDark;
float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); } float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n21(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,gf=`#include <common>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>`,vf=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS]; varying vec4 vDirectionalShadowCoord[NUM_DIR_LIGHT_SHADOWS]; uniform bool receiveShadow;
float sunlight(){ if (!receiveShadow) return 1.; vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w; if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.; float e = max(abs(c.x - .5), abs(c.y - .5)); float s = texture(directionalShadowMap[0], vec3(c.xy, c.z - .0006)); return mix(smoothstep(.3, .7, s), 1., smoothstep(.44, .5, e)); }
#else
float sunlight(){ return 1.; }
#endif`,Fc=`
vec3 air(vec3 c, float d){ float f = clamp((d - uFogR.x) / (uFogR.y - uFogR.x), 0., 1.); return mix(c, uFog, f * (2. - f) * .92); }
vec3 grade(vec3 c){ float l = dot(c, vec3(.36, .50, .14)); c = mix(c, uTint * l * 1.22, uTk); return c * mix(vec3(1.), vec3(.76, .56, .78), uDark); }
vec3 cel(vec3 base, vec3 N, vec3 V, float spec, float sh, float rimK){
  float nl = dot(N, uSun), lit = smoothstep(.02, .07, nl) * sh, hi = smoothstep(.80, .84, nl) * sh; vec3 c = base * mix(uShade, uLit, lit); c += base * uLit * hi * .10;
  float nv = max(dot(N, V), 0.), r = smoothstep(.66, .72, (1. - nv) * (.55 + .45 * smoothstep(-.35, .55, dot(N, normalize(uSun + uGlow * 1.2))))); c = mix(c, uRim * (.72 + .28 * base), r * rimK);
  vec3 H = normalize(uSun + V); float g = pow(max(dot(N, H), 0.), 60.); c += spec * uLit * (smoothstep(.45, .55, g) * .75 * sh); vec3 R = reflect(-V, N); c += spec * uFog * smoothstep(.10, .16, R.y) * smoothstep(.62, .54, R.y) * .30; return grade(c); }`,Vv=`
attribute vec4 aC, aM; varying vec3 vN, vW, vC; varying vec4 vM; varying float vSeed, vSnow;
#ifdef USE_INSTANCING
attribute vec4 iA, iB;
#else
uniform vec4 iA, iB;
#endif
${Cs}
${gf}
void main(){
  vec3 transformed = position, objectNormal = normal;
  #include <skinbase_vertex>
  #ifdef USE_SKINNING
  { mat4 sm = boneMatX * skinWeight.x + boneMatY * skinWeight.y + boneMatZ * skinWeight.z + boneMatW * skinWeight.w; objectNormal = mat3(sm) * objectNormal; }
  #endif
  #include <skinning_vertex>
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 worldPosition = M * vec4(transformed, 1.); vec3 wn = normalize(mat3(M) * objectNormal);
  if (aM.w > 0.) { float t = uTime * 1.7 + worldPosition.x * .13 + worldPosition.z * .11; worldPosition.xyz += aM.w * aM.w * vec3(sin(t) * .30 + sin(t * 2.7 + 1.) * .10, sin(t * 1.9) * .05, cos(t * .8) * .22) * uWind; }
  if (iB.a > 1.5) worldPosition.y += abs(sin(uTime * (5. + iA.a * 2.5) + iA.a * 40.)) * .22; vSnow = iB.a > .5 && iB.a < 1.5 && aM.w <= 0. ? 1. : 0.;
  vec3 transformedNormal = mat3(viewMatrix) * wn;
  #include <shadowmap_vertex>
  float m = aC.a * 3.; vC = m > 1.5 ? iB.rgb * (aC.rgb / .8) : m > .5 ? iA.rgb * (aC.rgb / .8) : aC.rgb; vM = aM; vSeed = iA.a; vN = wn; vW = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,Gv=`
varying vec3 vN, vW, vC; varying vec4 vM; varying float vSeed, vSnow; uniform float uRimK, uHit; uniform vec3 uGhost;
${Cs}
${vf}
${Fc}
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW); if (!gl_FrontFacing) N = -N; float d = distance(cameraPosition, vW);
  vec3 B = vC; if (vM.z > .2 && vM.z < .45) { float y = N.y; vec3 k = vC * vec3(.36, .60, .74), hi = vC * 1.12 + vec3(.24, .20, .02); B = mix(k, mix(k, vC, .62), smoothstep(-.34, -.32, y)); B = mix(B, vC, smoothstep(.16, .18, y)); B = mix(B, hi, smoothstep(.66, .68, y)); }
  if (vSnow > .5) { float e = n21(vW.xz * 1.3 + vW.y) * .22; B = mix(B, vec3(1., .96, .92), smoothstep(.62, .66, N.y + e - .1)); }
  vec3 c = cel(B, N, V, vM.x, sunlight(), uRimK);
  float on = vM.y;
  if (vM.z > .5) { vec2 w = floor(vec2(vW.x + vW.z, vW.y) * .55 + vSeed * 17.); float lamp = step(.42, h21(w)); on = max(on * .3, uNight * lamp); c = mix(c, mix(vec3(1., .74, .30), vec3(1., .88, .54), h21(w + 3.)), clamp(uNight * lamp * 1.3, 0., 1.)); }
  else c = mix(c, B * 1.06, clamp(on * (1.1 + uNight), 0., 1.));
  c = mix(c, B * 1.08, uGhost.x); c = mix(c, vec3(1., .96, .86), uHit); c = air(c, d * (1. - .35 * on * uNight)); gl_FragColor = vec4(c, 1.); }`,xf=s=>{const t=Yh.merge([St.lights,s]);for(const e in Ee)t[e]=Ee[e];return t};function yi({rim:s=.55,side:t=ai}={}){return new qe({vertexShader:Vv,fragmentShader:Gv,lights:!0,side:t,uniforms:xf({iA:{value:new de(1,1,1,0)},iB:{value:new de(1,1,1,0)},uRimK:{value:s},uHit:{value:0},uGhost:{value:new I}})})}function Ui(s,t,e={},n={}){return new qe({lights:!0,...n,uniforms:xf(e),vertexShader:`${n.head||""}varying vec3 vN, vW; ${Cs}
${gf}
${s}`,fragmentShader:`varying vec3 vN, vW; ${Cs}
${vf}
${Fc}
${t}`})}const Vi=(s,t,e={},n={})=>{const i={...e};for(const r in Ee)i[r]=Ee[r];return new qe({uniforms:i,vertexShader:Cs+s,fragmentShader:Cs+Fc+t,transparent:!0,depthWrite:!1,...n})},Ot=9.6,_n=Ot-7,Qn=2,Wv=3.1,Dn=[7.25,8.6,11,15,21,30,44,66,100,155,240,380].map(s=>s+_n),Vs=[8.6,18,40,100,260].map(s=>s+_n),rh={street:{r:[.12,.14,.2,3,14],pave:1},flat:{r:[-.05,-.1,.3,2,12]},meadow:{r:[-.1,-.5,.8,7,34]},wood:{r:[.15,2.2,6,20,60]},rise:{r:[.3,3.4,11,34,95]},cliff:{r:[1.2,10,24,58,130]},drop:{r:[-.2,-4.5,-13,-20,-8]},wall:{r:[7.5,15,30,64,130]},beach:{r:[-.1,0,0,0,0],a:[null,1.3,-.9,-4,-6]},shore:{r:[-.3,0,0,0,0],a:[null,-.7,-3,-5,-6]},causeway:{r:[-1.6,0,0,0,0],a:[null,-2,-4,-5,-6]},lagoon:{r:[-.1,0,0,0,0],a:[null,.9,.5,-1.5,3]}},hs=45;class Xv{constructor(t){this.def=t,this.name=t.name;const e=this.zones=[];let n=0;const i=[],r=[];for(const g of t.zones){const v=n;for(const[f,m,M]of g.path){const x=Math.round(f/Qn),_=-m/180*Math.PI/f*-1;for(let E=0;E<x;E++){const T=(E+.5)/x,C=1-Math.cos(T*hr);i.push(_*C),r.push(M*C/x)}n+=x*Qn}e.push({...g,a:v,b:n,L:rh[g.left],R:rh[g.right]})}const a=e.find(g=>g.tunnel);this.tun=a?a.tunnel.map(g=>a.a+g):null,this.L=n;const o=this.N=i.length+260;this.fin=n-(t.after||60),this.px=new Float32Array(o+1),this.pz=new Float32Array(o+1),this.h=new Float32Array(o+1),this.th=new Float32Array(o+1),this.c=new Float32Array(o+1);let c=0,l=0,h=0,u=t.h0,p=0,d=0;for(let g=0;g<=o;g++){this.px[g]=c,this.pz[g]=l,this.th[g]=h,this.h[g]=u;const v=this.c[g]=i[g]||0;h-=v*Qn,c+=Math.sin(h)*Qn,l+=Math.cos(h)*Qn,u+=r[g]||0,p=Math.max(p,h),d=Math.min(d,h)}for(const[g,v,f]of t.humps||[])for(let m=0;m<=o;m++){const M=(m*Qn-g)/f;M>0&&M<1&&(this.h[m]+=v*(.5-.5*Math.cos(M*hr)))}this.turn=[d,p].map(g=>Math.round(g*57.3)),this.lim=[new Float32Array(o+1),new Float32Array(o+1)];for(let g=0;g<=o;g++)for(const v of[0,1]){let f=0;for(let m=Math.max(0,g-40);m<=Math.min(o,g+40);m+=4)f=Math.max(f,(v?1:-1)*this.c[m]*(1-Math.abs(m-g)/60));this.lim[v][g]=f>1e-4?Math.max(16+_n,.8/f):1e4}}f(t,e){const n=ft(e/Qn,0,this.N-1.001),i=n|0,r=n-i;return t[i]*(1-r)+t[i+1]*r}H(t){return this.f(this.h,t)}head(t){return this.f(this.th,t)}curve(t){return this.f(this.c,t)}slope(t){return(this.H(t+1.5)-this.H(t-1.5))/3}pos(t,e,n,i){const r=this.head(t);return i.x=this.f(this.px,t)-Math.cos(r)*e,i.z=this.f(this.pz,t)+Math.sin(r)*e,i.y=this.H(t)+n,t<0&&(i.x+=Math.sin(r)*t,i.z+=Math.cos(r)*t),i}zone(t){const e=this.zones;for(let n=e.length-1;n>0;n--)if(t>=e[n].a)return n;return 0}prof(t,e,n,i,r){const a=e?t.R:t.L;let o=0;for(;o<3&&n>Vs[o+1];)o++;const c=ft((n-Vs[o])/(Vs[o+1]-Vs[o])),l=g=>a.a&&a.a[g]!==null&&a.a[g]!==void 0?a.a[g]:i+a.r[g];let h=n<Vs[0]?ie(i-.06,l(0),ft((n-Ot-.2)/1.4)):ie(l(o),l(o+1),c);const u=n-_n-9,p=ft(u/40),d=e?11:47;return h+=(cc(r*.021+d,n*.03)-.5)*p*(a.a?1.2:3+n*.1)+(cc(r*.09+d,n*.09)-.5)*ft(u/8)*(a.pave?.1:.8),h}gy(t,e){const n=Math.abs(e);if(n<=Dn[0])return 0;const i=e>0?1:-1;let r=0;for(;r<Dn.length-2&&n>Dn[r+1];)r++;const a=this.land(t,i*Dn[r]),o=this.land(t,i*Dn[r+1]);return a+(o-a)*ft((n-Dn[r])/(Dn[r+1]-Dn[r]))-this.H(t)}land(t,e){const n=e>0,i=Math.abs(e),r=this.zone(t),a=this.zones[r],o=this.H(t);let c=this.prof(a,n,i,o,t);const l=this.zones[r+1],h=this.zones[r-1];return l&&t>a.b-hs?c=ie(c,this.prof(l,n,i,o,t),.5*Je(a.b-hs,a.b+hs,t)*2):h&&t<a.a+hs&&(c=ie(this.prof(h,n,i,o,t),c,Je(a.a-hs,a.a+hs,t))),this.tun&&i<14&&t>this.tun[0]-5&&t<this.tun[1]+5?o-.08:c}ground(t,e,n){const i=e>0?1:0,r=this.f(this.lim[i],t),a=Math.min(Math.abs(e),r);return this.pos(t,a*(e>0?1:-1),0,n),n.y=this.land(t,a*(e>0?1:-1)),n}pave(t,e){const n=this.zone(t),i=this.zones[n],r=this.zones[n+1],a=o=>(e?o.R:o.L).pave?1:0;return r&&t>i.b-10?ie(a(i),a(r),Je(i.b-10,i.b,t)):a(i)}palAt(t,e){const n=this.zones,i=170;let r=this.zone(t);const a=n[r],o=xn[a.pal];return n[r+1]&&t>a.b-i?ea(o,xn[n[r+1].pal],.5*Je(a.b-i,a.b,t),e):r&&t<a.a+i?ea(xn[n[r-1].pal],o,.5+.5*Je(a.a,a.a+i,t),e):ea(o,o,0,e)}}const qv=`attribute vec3 aR; varying vec3 vR; void main(){ vec4 worldPosition = modelMatrix * vec4(position, 1.); vec3 wn = normal; vec3 transformedNormal = mat3(viewMatrix) * wn;
#include <shadowmap_vertex>
vR = aR; vN = wn; vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,Yv=`varying vec3 vR; uniform vec3 uMe, uR1, uR2, uLine, uG1, uGs; uniform float uSnow, uUS; 
float dash(float x, float s, float w, float on, float per){ float a = fwidth(x) + .001; return smoothstep(w + a, w, abs(x)) * step(fract(s / per), on); }
void main(){ float x = vR.x, s = vR.y, ax = abs(x), d = distance(cameraPosition, vW); vec3 V = normalize(cameraPosition - vW), N = normalize(vN);
  vec2 q = vec2(x * .55, s * .055); vec2 id = floor(q); vec2 f = fract(q) - .5; float r = h21(id), lens = 1. - smoothstep(.0, .06, abs(f.x - (r - .5) * .5) - .16 * (1. - 4. * f.y * f.y) * step(.45, r)); vec3 c = mix(uR1, uR2, lens * .8);
  c = mix(c, uR2 * .92, smoothstep(.5, .2, abs(abs(ax - ${(Ot/2).toFixed(2)}) - ${(Ot/4+.1).toFixed(2)} + .75)) * .28); 
  float far = smoothstep(220., 60., d); c = mix(c, uLine, max(dash(ax - (${Ot.toFixed(1)} - .42), s, .085, 1., 1.), max(dash(ax - ${(Ot/2).toFixed(2)}, s, .085, .38, 12.), uUS < .5 ? dash(x, s, .08, .5, 9.) : 0.))); if (uUS > .5) c = mix(c, vec3(1., .77, .22), dash(ax - .16, s, .07, 1., 1.));
  float ed = n21(vec2(s * .35, x > 0. ? 3. : 9.)) * 1.5 + n21(vec2(s * 1.7, ax)) * .35, sn = uSnow * smoothstep(.0, .06, ax - (${Ot.toFixed(1)} - ed * .8)); sn = max(sn, uSnow * step(.80, n21(vec2(x * .9, s * .16))) * step(.55, n21(vec2(x * 3., s * .9))) * .85 ); sn = max(sn, step(${(Ot+.1).toFixed(2)}, ax)); vec3 g = mix(uG1, uGs, step(.62, n21(vec2(x, s * .3)))); c = mix(c, g, sn * (1. - vR.z)); if (vR.z > .5 && ax > ${Ot.toFixed(1)}) c = uR2 * .8;
  float sh = sunlight(); float bs = s - uMe.y, bx = abs(x - uMe.x), beam = step(1.4, bs) * (step(bx, .35 + bs * .17) * .5 + step(bx, .15 + bs * .10) * .5) * smoothstep(34., 14., bs) * uMe.z; vec3 cb = c; c = c * mix(uShade, uLit, sh * step(.02, dot(N, uSun))); c *= mix(vec3(1.), vec3(.74, .54, .76), uDark); c += (cb * vec3(1.1, .84, .56) + vec3(.10, .06, .02)) * beam * .62;
  gl_FragColor = vec4(air(c, d), 1.); }`,so=`attribute vec4 aT; varying vec4 vT; void main(){ vec4 worldPosition = modelMatrix * vec4(position, 1.); vec3 wn = normal; vec3 transformedNormal = mat3(viewMatrix) * wn;
#include <shadowmap_vertex>
vT = aT; vN = wn; vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,Kv=`varying vec4 vT; uniform vec3 uG1, uG2, uGs, uH2, uH3; uniform float uSnow;
float lens(vec2 p, float den){ vec2 i = floor(p), f = fract(p) - .5; float r = h21(i), q = h21(i + 7.); f.x += (q - .5) * .3; float L = .5 * (.5 + .5 * r); return step(1. - den, q) * smoothstep(.04, 0., abs(f.y - (r - .5) * .4) - .10 * (1. - (f.x * f.x) / (L * L))) * step(abs(f.x), L); }
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); float d = distance(cameraPosition, vW), off = vT.x, s = vT.y;
  vec2 w = vW.xz; float band = n21(w * .035) + .25 * n21(w * .16); vec3 c = mix(uG1, uG2, smoothstep(.60, .62, band)); vec2 p = vec2(s * .10, off * .75); float nr = smoothstep(150., 50., d); c = mix(c, uGs, lens(p, .34) * .75 * nr); c = mix(c, uG2 * .86, lens(p * vec2(1.3, 1.) + 11., .28) * .75 * nr);
  vec2 pb = floor(w * 1.6); vec2 pf = fract(w * 1.6) - .5; float pr = h21(pb); c = mix(c, pr > .97 ? uGs * 1.1 : uG2 * .7, step(.95, pr) * step(length(pf * vec2(1., 1.6)), .16) * nr);
  float steep = smoothstep(.74, .70, N.y + (n21(w * .22 + vW.y * .3) - .5) * .16) * mix(.35, 1., smoothstep(260., 130., d)); vec3 rock = mix(uH2, uH3, mix(.4, step(.5, n21(vec2(s * .16, vW.y * .55))), smoothstep(230., 110., d))); c = mix(c, rock * mix(vec3(1.), vec3(1.05, .92, .95), n21(w * .3)), steep * (1. - vT.z));
  if (vT.z > .01) { vec2 t = vec2(s, off) * .62; vec2 tf = abs(fract(t) - .5); float j = max(smoothstep(.46, .49, tf.x), smoothstep(.46, .49, tf.y)) * nr; vec3 pv = mix(vec3(.93, .80, .74), uG1, .35); pv = mix(pv, pv * .86, step(.6, h21(floor(t)))); pv = mix(pv, pv * .74, j * .7); if (off < ${(8.4+_n).toFixed(1)}) pv = mix(vec3(1., .90, .78), vec3(.86, .34, .30), step(.5, fract(s * .33))); float sn = uSnow * step(.52, n21(vec2(s * .4, off * .8))); pv = mix(pv, uG1, sn * step(${(8.4+_n).toFixed(1)}, off)); c = mix(c, pv, step(.5, vT.z) * step(off, ${(17.5+_n).toFixed(1)})); }
  float wet = smoothstep(.75, .55, vW.y) * vT.w; c = mix(c, c * vec3(.80, .74, .78), wet); 
  float sh = sunlight(), nl = dot(N, uSun); c *= mix(uShade, uLit, smoothstep(.02, .06, nl) * sh); gl_FragColor = vec4(air(c, d), 1.); }`,$v=`uniform vec3 uW1, uW2, uSun1; void main(){ float d = distance(cameraPosition, vW); vec3 V = normalize(vW - cameraPosition); vec2 w = vW.xz; float t = uTime;
  float n = n21(vec2(w.x * .012 + 5., w.y * .05) + t * .03); vec3 c = mix(uW1, uW1 * .90, smoothstep(.5, .52, n)); float k = clamp(d / 420., 0., 1.);
  for (int i = 0; i < 2; i++) { vec2 p = i == 0 ? vec2(w.x * .055 + t * .05, w.y * .34) : vec2(w.x * .018 - t * .02, w.y * .10); vec2 id = floor(p), f = fract(p) - .5; float r = h21(id + float(i) * 9.); float L = .16 + .3 * r; float l = step(.55, r) * step(abs(f.x), L) * smoothstep(.02, 0., abs(f.y - (h21(id + 3.) - .5) * .5) - .055 * (1. - f.x * f.x / (L * L))); c = mix(c, uW2, l * (i == 0 ? smoothstep(120., 30., d) : 1.) * .75); }
  vec2 a = normalize(V.xz), g = normalize(uGlow.xz); float az = acos(clamp(dot(a, g), -1., 1.)), wob = (n21(vec2(d * .10, t * .8)) - .5) * .10; float col = smoothstep(.15, .13, az + wob) * step(.42, fract(d * .03 * (1. + 60. / (d + 20.)) - t * .15)); c = mix(c, uSun1, col * .55);
  c = mix(c, uFog, smoothstep(.35, 1., k) * .8); gl_FragColor = vec4(c, 1.); }`,Zv=`varying vec3 vD; uniform vec3 uTop, uMid, uLow, uH1, uH2, uH3, uS1, uS2, uCloud, uG1; uniform float uRings, uPeaks, uLines; uniform vec2 uCam;
float tri(float x){ return abs(fract(x) - .5) * 2.; } float ridge(float a, float o){ return tri(a * 1.35 + o) * .5 + tri(a * 3.1 + o * 1.7 + .3) * .27 + tri(a * 7.7 + o * 2.3) * .12 + tri(a * 17. + o) * .05; }
float H1(float az, float par){ return mix(.050 + .040 * n21(vec2(az * 3.1 + par, 1.)) + .02 * n21(vec2(az * 9., 4.)), .085 + .30 * ridge(az * .75 + par, .2), uPeaks); }
float H2(float az, float par){ return .026 + .034 * n21(vec2(az * 4.7 + 9. + par * 2., 2.)) + .012 * n21(vec2(az * 17., 7.)) + uPeaks * .035 * ridge(az * 1.6 + par * 2., 1.1); }
float H3(float az, float par){ return .008 + .020 * n21(vec2(az * 7.3 + 21. + par * 4., 3.)); }
void main(){ vec3 D = normalize(vD); float el = asin(D.y), az = atan(D.x, D.z), sm = smoothstep(2.4416, 3.1416, az), aw = az - 6.28318; float e = el / .75; vec3 c = mix(uLow, uMid, smoothstep(.02, .36, e)); c = mix(c, uTop, smoothstep(.30, .95, e));
  vec3 gd = normalize(uGlow); float R = .150, a = acos(clamp(dot(D, gd), -1., 1.)) / R; vec3 halo = mix(c, uS2, .35); c = mix(c, halo, smoothstep(1.24, 1.22, a)); if (a < 1.02) { float n = uRings, k = a * (n + .5); float b = step(.5, fract(k + .5 * step(0., 1.) )); float w = fwidth(k); float tw = abs(fract(k) - .5); b = smoothstep(.25 - w, .25 + w, tw); vec3 sc = mix(uS1, uS2, b); if (a < .5 / (n + .5) * .92) sc = uS1; c = mix(c, sc, smoothstep(1.01, .995, a)); }
  for (int i = 0; i < 3; i++) { float fi = float(i); vec2 p = vec2(az * (1.6 + fi * .7) + uTime * .004 * (1. + fi) + fi * 3.1, el * (9. + fi * 4.)); vec2 id = floor(p), f = fract(p) - .5; float r = h21(id + fi * 13.); if (r > .66 && id.y > 1.) { float L = .22 + .26 * h21(id + 5.), y = f.y - (h21(id + 8.) - .5) * .3; float top = .16 * (1. - f.x * f.x / (L * L)) * (.7 + .5 * n21(vec2(p.x * 9., fi))); float m = step(abs(f.x), L) * smoothstep(.02, 0., y - top) * smoothstep(-.10, -.08, y); c = mix(c, uCloud, m * (.55 + .3 * r) * smoothstep(3.10, 2.75, abs(az))); } }
  if (uNight > .3) { vec2 p = vec2(az * 26., el * 30.); vec2 id = floor(p); float r = h21(id); c = mix(c, uS2, step(.93, r) * step(length(fract(p) - .5), .06 + .05 * r) * smoothstep(.15, .5, el) * uNight); }
  float par = uCam.x * .00022;
  float h1 = mix(H1(az, par), H1(aw, par), sm); if (el < h1) { c = uH1; if (uPeaks > .5) { float q = h1 - el, zz = tri(az * 21.) * .035 + tri(az * 47. + .3) * .018; float sl = ridge(az * .75 + par + .004 + q * .10, .2) - ridge(az * .75 + par - .004 + q * .10, .2); vec3 rk = mix(uH1, uH2, .35), sn = mix(uG1, uLow, .25); c = mix(rk, sn, step(q, .055 + zz)); if (sl < 0.) c *= mix(vec3(1.), uShade * 1.25, .55); c = mix(c, uFog, smoothstep(.12, 0., el) * .6); } }
  float h2 = mix(H2(az, par), H2(aw, par), sm); if (el < h2) { c = uH2; if (uPeaks > .5) { float t = tri(az * 90.) * .008 + tri(az * 57.) * .006; c = el > h2 - .010 + t ? uH2 : mix(uH2, uH3, .30); } }
  float h3 = mix(H3(az, par), H3(aw, par), sm); if (el < h3) c = mix(uH2, uH3, .6);
  c = mix(c, uFog, smoothstep(.012, -.012, el)); gl_FragColor = vec4(c + uFlash * .5, 1.); }`;class Jv{constructor(t,e){this.t=t,this.g=new ii,e.add(this.g);const n=()=>({value:new I});this.u={uR1:n(),uR2:n(),uLine:n(),uG1:n(),uG2:n(),uGs:n(),uH1:n(),uH2:n(),uH3:n(),uW1:n(),uW2:n(),uTop:n(),uMid:n(),uLow:n(),uS1:n(),uS2:n(),uCloud:n(),uSun1:n(),uSnow:{value:t.def.snow?1:0},uUS:{value:t.def.drive==="right"?1:0},uRings:{value:7},uPeaks:{value:t.def.peaks?1:0},uLines:{value:0},uCam:{value:new vt},uMe:{value:new I}};const i=p=>{for(const d in this.u)p.uniforms[d]=this.u[d];return p};this.road=i(Ui(qv,Yv)),this.landM=i(Ui(so,Kv,{},{side:De})),this.waterM=i(Ui("void main(){ vec4 worldPosition = modelMatrix * vec4(position, 1.); vN = vec3(0., 1., 0.); vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition; }",$v)),this.skyM=i(new qe({uniforms:Object.fromEntries(Object.entries(Ee)),vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:"uniform vec3 uSun, uGlow, uLit, uShade, uRim, uFog; uniform vec2 uFogR; uniform vec3 uTint; uniform float uNight, uTime, uWind, uFlash, uTk, uDark; float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); } float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float n21(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }"+Zv,side:ze,depthWrite:!1})),this.sky=new Pe(new Ic(10,24,16),this.skyM),this.sky.frustumCulled=!1,this.sky.renderOrder=5,this.g.add(this.sky),this.water=new Pe(new je(1600,1600).rotateX(-Math.PI/2),this.waterM),this.water.frustumCulled=!1,this.water.renderOrder=3,this.g.add(this.water),this.chunks=[];const r=60,a=new I,o=new I,c=new I,l=new I,h=new I,u=t.L+420;for(let p=-60;p<u;p+=r){const d=new ii;{const g=[],v=[],f=[],m=[],M=r/Qn,x=[-Ot-.5,-Ot,-Ot/2,0,Ot/2,Ot,Ot+.5];for(let _=0;_<=M;_++){const E=p+_*Qn,T=this.bridge(E);t.pos(E-1,0,0,o),t.pos(E+1,0,0,c),c.sub(o).normalize();const C=t.head(E);l.set(-Math.cos(C),0,Math.sin(C)),h.crossVectors(l,c).normalize();for(const P of x)t.pos(E,P,Math.abs(P)>Ot?-.02:0,a),g.push(a.x,a.y,a.z),v.push(h.x,h.y,h.z),f.push(P,E,T);if(_<M)for(let P=0;P<x.length-1;P++){const S=_*x.length+P;m.push(S,S+1,S+x.length,S+1,S+x.length+1,S+x.length)}}if(m.length){const _=this.mesh(g,v,m,this.road,{aR:[f,3]});d.add(_)}}for(const g of[0,1]){const f=r/4,m=[],M=[],x=[],_=[],E=g?1:-1,T=Dn.length,C=(P,S,w)=>t.ground(P,S*E,w);for(let P=0;P<=f;P++){const S=p+P*4,w=t.pave(S,g),L=t.zones[t.zone(S)],B=(g?L.R:L.L).a?1:0;for(let O=0;O<T;O++){const H=Dn[O],X=Math.max(.6,H*.06);if(C(S,H,a),C(S+2,H,o),C(S-2,H,c),C(S,H+X,l),C(S,H-X,h),o.sub(c),l.sub(h),l.lengthSq()<1e-5&&l.set(g?-1:1,0,0),h.crossVectors(l,o).normalize(),h.y<0&&h.negate(),isFinite(h.x)||h.set(0,1,0),m.push(a.x,a.y-(O?0:.03),a.z),M.push(h.x,h.y,h.z),x.push(H,S,w,B),P<f&&O<T-1){const D=P*T+O;g?_.push(D,D+T,D+1,D+1,D+T,D+T+1):_.push(D,D+1,D+T,D+1,D+T+1,D+T)}}}d.add(this.mesh(m,M,_,this.landM,{aT:[x,4]}))}d.visible=!1,this.g.add(d),this.chunks.push({a:p,b:p+r,g:d})}for(const p of t.zones)p.tunnel&&this.tunnel(p.a+p.tunnel[0],p.a+p.tunnel[1]);this.pal={}}tunnel(t,e){const n=this.t,i=new I,r=[],a=[],o=[],c=[],l=20,h=9.6+_n,u=8.6,p=S=>{const w=S/l*2-1,L=w*1.86;return[Math.sin(L)*h,Math.max(0,2.3+Math.cos(L)*u)]},d=Math.round((e-t)/4);for(let S=0;S<=d;S++){const w=t+(e-t)*S/d;for(let L=0;L<=l;L++){const[B,O]=p(L);n.pos(w,B,O,i),r.push(i.x,i.y,i.z);const H=n.head(w),X=B/h/h,D=(O-2.3)/u/u,W=Math.hypot(X,D)||1;if(a.push(Math.cos(H)*X/W,-D/W,-Math.sin(H)*X/W),o.push(L/l,w,O,B),S<d&&L<l){const k=S*(l+1)+L;c.push(k,k+l+1,k+1,k+1,k+l+1,k+l+2)}}}const g=this.tunM=Ui(so,"varying vec4 vT; void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); float u = vT.x, s = vT.y, y = vT.z, d = distance(cameraPosition, vW); vec3 c = mix(vec3(.60, .36, .50), vec3(.48, .27, .44), step(.5, fract(s / 8.))); c = mix(c, vec3(.92, .62, .50), step(y, 3.6)); c = mix(c, vec3(.70, .30, .32), step(y, 1.1)); c *= 1. - .35 * step(.94, fract(s / 8.)) ; float w = abs(abs(u - .5) - .16); float on = step(w, .016) * step(fract(s / 8.), .62); float halo = smoothstep(.13, 0., w) * .5; c = c * (.62 + halo) ; c = mix(c, vec3(1., .82, .46), on); vec3 a = mix(c, uFog, clamp((d - 120.) / 260., 0., 1.) * .8); gl_FragColor = vec4(a, 1.); }",{},{side:De}),v=this.mesh(r,a,c,g,{aT:[o,4]});v.receiveShadow=!1,this.g.add(v),this.tube={m:v,a:t,b:e};const f=new sf([[-37,-6],[37,-6],[37,13],[25,16.5],[-25,16.5],[-37,13]].map(S=>new vt(...S))),m=[];for(let S=0;S<=l;S++){const[w,L]=p(S);m.push(new vt(w,L-(L===0?.4:0)))}f.holes.push(new nc(m));const M=new Lc(f,{depth:3,bevelEnabled:!1}),x=[],_=M.attributes.position.count,E=new kt;n.pos(t,0,0,i),E.makeRotationY(n.head(t)).setPosition(i);const T=M.attributes.position.clone();for(let S=0;S<_;S++)x.push(T.getX(S),T.getY(S),0,0);M.applyMatrix4(E);const C=this.porM=Ui(so,`varying vec4 vT; void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec2 p = vT.xy; vec3 c = vec3(.86, .66, .62); float r = length(vec2(p.x / ${(9.6+_n).toFixed(2)}, (p.y - 2.3) / 8.6)); c = mix(c, vec3(.97, .84, .70), step(r, 1.19) * step(0., p.y)); c = mix(c, c * .86, step(.93, fract(p.y / 2.4)) + step(.95, fract(p.x / 6.))); c = mix(c, vec3(.55, .30, .46), step(15.6, p.y)); c = cel(c, N, V, 0., sunlight(), 0.); gl_FragColor = vec4(air(c, distance(cameraPosition, vW)), 1.); }`,{},{side:De});M.setAttribute("aT",new xe(x,4));const P=new Pe(M,C);P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,this.g.add(P),this.face=P}dark(t){return this.tube?Je(this.tube.a-2,this.tube.a+16,t)*(1-Je(this.tube.b-14,this.tube.b+4,t)):0}bridge(t){const e=this.t.zones[this.t.zone(t)];return e.bridge&&t>e.a+e.bridge[0]&&t<e.a+e.bridge[1]?1:0}mesh(t,e,n,i,r){const a=new Te;a.setAttribute("position",new xe(t,3)),a.setAttribute("normal",new xe(e,3));for(const c in r)a.setAttribute(c,new xe(r[c][0],r[c][1]));a.setIndex(n);const o=new Pe(a,i);return o.receiveShadow=!0,o.matrixAutoUpdate=!1,o}update(t,e){const n=this.t.palAt(t+40,this.pal),i=this.u,r={uR1:"road",uR2:"road2",uLine:"line",uG1:"g1",uG2:"g2",uGs:"gs",uH1:"h1",uH2:"h2",uH3:"h3",uW1:"water",uW2:"water2",uTop:"top",uMid:"mid",uLow:"low",uS1:"sun1",uS2:"sun2",uCloud:"cloud",uSun1:"sun2"};for(const a in r)i[a].value.fromArray(n[r[a]]);i.uCam.value.set(e.x,e.z),this.water.position.set(e.x,0,e.z),Ee.uDark.value=this.dark(t),this.tube&&(this.tube.m.visible=this.face.visible=t>this.tube.a-480&&t<this.tube.b+30);for(const a of this.chunks)a.g.visible=a.b>t-30&&a.a<t+500;return n}dispose(){this.g.traverse(t=>t.geometry?.dispose()),this.g.removeFromParent();for(const t of[this.road,this.landM,this.waterM,this.skyM])t.dispose()}}const jv=[73e-5,.89535,.24927,.99938,2],Qv=[.25073,.89535,.49927,.99938,2],tx=[.50073,.89535,.74927,.99938,2],ex=[.75073,.89535,.99927,.99938,2],nx=[73e-5,.79009,.24927,.89412,2],ix=[.25073,.79009,.49927,.89412,2],sx=[.50073,.79009,.74927,.89412,2],rx=[.75073,.79009,.99927,.89412,2],ax=[73e-5,.68483,.24927,.78886,2],ox=[.25073,.68483,.49927,.78886,2],cx=[.50073,.68483,.74927,.78886,2],lx=[.75073,.68483,.99927,.78886,2],hx=[73e-5,.57956,.24927,.68359,2],fx=[.25073,.57956,.49927,.68359,2],ux=[.50073,.57956,.74927,.68359,2],dx=[.75073,.57956,.99927,.68359,2],px=[73e-5,.4743,.24927,.57833,2],mx=[.25073,.4743,.49927,.57833,2],gx=[.50073,.4743,.74927,.57833,2],vx=[.75073,.4743,.99927,.57833,2],xx=[73e-5,.36904,.24927,.47307,2],_x=[.25073,.36904,.49927,.47307,2],Mx=[.50073,.36904,.62427,.47307,1],yx=[.62573,.36904,.74927,.47307,1],Sx=[.75073,.36904,.87427,.47307,1],wx=[.87573,.36904,.99927,.47307,1],bx=[73e-5,.31641,.49927,.3678,8],Ex=[.50073,.31641,.99927,.3678,8],Tx=[73e-5,.26377,.49927,.31517,8],Ax=[.50073,.26377,.99927,.31517,8],Rx=[73e-5,.21114,.49927,.26254,8],Cx=[.50073,.21114,.99927,.26254,8],Px=[73e-5,.17167,.18677,.20991,4],Lx=[.18823,.17167,.37427,.20991,4],Ix=[.37573,.17167,.56177,.20991,4],Dx=[.56323,.17167,.74927,.20991,4],Nx=[.75073,.17167,.93677,.20991,4],Ux=[73e-5,.1322,.18677,.17044,4],Fx=[.18823,.1322,.37427,.17044,4],Ox=[.37573,.1322,.56177,.17044,4],kx=[.56323,.1322,.74927,.17044,4],zx=[.75073,.1322,.93677,.17044,4],Bx=[73e-5,.09272,.18677,.13096,4],Hx=[.18823,.09272,.37427,.13096,4],Vx=[.37573,.09272,.56177,.13096,4],Gx=[.56323,.09272,.74927,.13096,4],Wx=[.75073,.09272,.93677,.13096,4],Xx=[73e-5,.05325,.18677,.09149,4],qx=[.18823,.05325,.37427,.09149,4],Yx=[.37573,.05325,.56177,.09149,4],Kx=[.56323,.05325,.74927,.09149,4],$x=[.75073,.05325,.93677,.09149,4],Zx=[73e-5,.01377,.18677,.05201,4],Jx=[.18823,.01377,.28052,.05201,2],jx={r_breck:jv,r_hwy9:Qv,r_frisco:tx,r_dam:ex,r_i70:nx,r_love:ix,r_truck:sx,r_chain:rx,r_marina:ax,r_chennai:ox,r_ecr:cx,r_mutt:lx,r_mahab:hx,r_pondy:fx,r_cud:ux,ad1:dx,ad2:px,ad3:mx,ad4:gx,ad5:vx,ad6:xx,ad7:_x,r_elk:Mx,r_slow:yx,r_cow:Sx,arrowpad:wx,r_tunnel:bx,r_toll:Ex,start_breck:Tx,finish_breck:Ax,start_chennai:Rx,finish_chennai:Cx,b1:Px,b2:Lx,b3:Ix,b4:Dx,b5:Nx,b6:Ux,b7:Fx,b8:Ox,b9:kx,c1:zx,c2:Bx,c3:Hx,c4:Vx,c5:Gx,c6:Wx,c7:Xx,c8:qx,c9:Yx,p1:Kx,p2:$x,p3:Zx,chev:Jx},Br=new kt,Hr=new Tn,Vr=new sn(0,0,0,"YXZ"),gi=new I,Gs=new I,aa=[1,1,1];function Oc(s){const t=s.userData.far;if(!t||t.attributes.position!==s.attributes.position)return null;const e=s.userData;if(!e.both){const n=s.index.array,i=t.index.array,r=new n.constructor(n.length+i.length);r.set(n),r.set(i,n.length),e.both=[new ge(r,1),n.length,i.length]}return e.both}function kc(s,t,e){e&&(t.setIndex(e[0]),t.setDrawRange(0,e[1]),s.onBeforeShadow=()=>{t.drawRange.start=e[1],t.drawRange.count=e[2]},s.onAfterShadow=()=>{t.drawRange.start=0,t.drawRange.count=e[1]})}class vn{constructor(t,e,n,i=!0){const r=new Te;for(const o in t.attributes)r.setAttribute(o,t.attributes[o]);r.setIndex(t.index),this.A=new Bn(new Float32Array(n*4),4),this.B=new Bn(new Float32Array(n*4),4),r.setAttribute("iA",this.A),r.setAttribute("iB",this.B);const a=this.mesh=new Mi(r,e,n);a.frustumCulled=!1,a.castShadow=i,a.receiveShadow=!0,a.count=0,i&&kc(a,r,Oc(t));for(const o of[this.A,this.B,a.instanceMatrix])o.setUsage(On);this.cap=n}begin(){this.n=0}put(t,e=aa,n=aa,i=0,r=0){if(this.n>=this.cap)return;const a=this.n++;t.toArray(this.mesh.instanceMatrix.array,a*16);const o=this.A.array,c=this.B.array,l=a*4;o[l]=e[0],o[l+1]=e[1],o[l+2]=e[2],o[l+3]=i,c[l]=n[0],c[l+1]=n[1],c[l+2]=n[2],c[l+3]=r}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(const t of[this.A,this.B,this.mesh.instanceMatrix])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}const Qx=["#e8685a","#3c9a94","#f0b03c","#a86a9c","#f4d8a8","#7ab08c","#5a86b8","#d8905c","#f08a8a"].map(at),Gr=["#fff0d4","#ffe0b0","#f8d8d0","#e8f0d8"].map(at),Le=["#e8503c","#3c7ad0","#ffc83c","#1f9a78","#f07a90"].map(at),t1=["#ffc84a","#ffd878","#f8b840","#fff0cc"].map(at);class _f{constructor(t,e,n=!1){this.t=t,this.scene=e,this.list={},this.signs=[],this.r=Uc(t.def.id==="breck"?11:23),this.low=n,this.g=new ii,e.add(this.g),this.snow=t.def.snow?1:0,this.mat=yi({rim:.34,side:De}),(t.def.snow?this.breck:this.chennai).call(this),this.chevrons(),this.rails(),this.build()}out(t){return Math.abs(t)>6.9?t+Math.sign(t)*_n:t}add(t,e,n,i={}){const r=this.t;if(i.raw||(n=this.out(n)),/^(pine\d|puff)/.test(t)&&r.pave(e,n>0?1:0)<.5){const o=11+_n+2.9*(Array.isArray(i.k)?i.k[0]:i.k||1);Math.abs(n)<o&&(n=Math.sign(n)*o)}i.air!==void 0?r.pos(e,n,i.air,gi):r.ground(e,n,gi),gi.y+=i.y||0,Vr.set(i.pitch||0,r.head(e)+(i.yaw||0),i.roll||0),Hr.setFromEuler(Vr);const a=i.k||1;return Array.isArray(a)?Gs.set(...a):Gs.setScalar(a),Br.compose(gi,Hr,Gs),(this.list[t]||=[]).push([e,Br.toArray(),i.a||aa,i.b||aa,i.seed??this.r(),i.snow??this.snow]),this}sign(t,e,n,i,r={}){const a=this.t,o=jx[t],c=r.h||1;if(r.raw||(n=this.out(n)),r.air!==void 0?a.pos(e,n,r.air,gi):(a.ground(e,n,gi),gi.y+=i),Vr.set(0,a.head(e)+Math.PI+(r.yaw||0),0),Hr.setFromEuler(Vr),Gs.set(c*o[4],c,1),Br.compose(gi,Hr,Gs),this.signs.push([e,Br.toArray(),o,r.flip?1:0]),r.posts)for(const l of r.posts===1?[0]:[-1,1])this.add("post",e+.06,n+l*c*o[4]*.36,{raw:1,k:[1.6,i+(r.air?0:c*.4),1.6],snow:0});return this}gantry(t,e,n=1.5){this.add("pole",e,Ot+3.4,{raw:1,k:[1.2,.9,1.2],snow:0}).add("pole",e,-Ot-3.4,{raw:1,k:[1.2,.9,1.2],snow:0});for(const i of[5.75,7.1])this.add("post",e,-Ot-3.4,{raw:1,air:i,roll:Math.PI/2,k:[1.7,2*Ot+6.8,1.7],snow:0});this.sign(t,e-.2,0,0,{air:6.4,h:n})}scatter(t,e,n,i,r,a,o={}){const c=this.r;for(let l=e;l<n;l+=a*(.6+c()*.8)){const h=t[Math.floor(c()*t.length)],u=ie(i,r,o.even?c():c()**1.35),p=(o.k||1)*(.78+c()*.5);this.add(h,l,u,{yaw:c()*6.28,k:p,y:-.12*p,...o.o})}return this}row(t,e,n,i,r={}){const a=this.r;let o=e,c="";for(;o<n;){let l=t[Math.floor(a()*t.length)];l===c&&(l=t[(t.indexOf(l)+1)%t.length]),c=l;const h=Ze[l].boundingBox,u=h.max.x-h.min.x,p=h.max.z-h.min.z,d=i*(r.x+h.max.z),g=o+u/2;if(g+u/2>n+4)break;const v=r.tint||Qx;if(this.add(l,g,d,{yaw:i*Math.PI/2,a:v[Math.floor(a()*v.length)],b:Gr[Math.floor(a()*Gr.length)],y:-.15}),r.shops&&a()<(r.often??.75)){const f=r.shops[this.shopN=((this.shopN||0)+1)%r.shops.length],m=Math.min(1.25,(u-1)/4.2);this.sign(f,g,i*(r.x-.22),3.5+(l.startsWith("city")?.3:0),{h:m,yaw:-i*Math.PI/2})}r.back&&a()<r.back&&this.add(r.backT[Math.floor(a()*r.backT.length)],g+a()*4,i*(r.x+p+9+a()*8),{yaw:i*Math.PI/2,a:v[Math.floor(a()*v.length)],b:Gr[Math.floor(a()*Gr.length)],k:1.1,y:-.4}),o+=u+(r.gap||.5)+(a()<(r.hole||0)?5:0)}return this}both(t){return t(1),t(-1),this}every(t,e,n,i){let r=0;for(let a=t;a<e;a+=n)i(a,r++);return this}breck(){const t=this.t.zones,e=["b_2Story_Balcony","b_2Story_GableRoof","b_2Story_Columns","b_2Story_Sign","b_1Story_Sign","b_3Story_Balcony","city_A","b_2Story_Wide"],n=["b1","b2","b3","b4","b5","b6","b7","b8","b9"],i=["pine1","pine2","pine3","pine5"],r=(g,v,f)=>{this.both(m=>{this.row(e,g,v,m,{x:12.4,shops:n,hole:.15}),this.every(g+6,v,24,(M,x)=>{this.add("lamp2",M,m*10.9,{yaw:m*Math.PI/2}),x%2?this.add("bench",M+8,m*11.2,{yaw:m*Math.PI/2}):this.add("snowpile",M+11,m*10.7,{yaw:1.57,k:.7}),x%5===2&&this.add("snowman",M+4,m*11.1,{yaw:Math.PI-m*.7,k:.8})}),this.scatter(i,g,v,m*26,m*60,7,{k:1.25})}),this.every(g+18,v,36,(m,M)=>this.add(M%3===2&&f?"bunting":"strings",m,0,{air:7.2,k:[1.6,1.1,1],snow:0}))},a=(g,v,f,m=11.5,M=1)=>{this.scatter(i,g,v,f*m,f*24,6/M),this.scatter(i,g,v,f*24,f*70,3.6/M,{k:1.3,even:1}),this.scatter(["rocks1","rocks3","rocks5","snowpile"],g,v,f*(m-.5),f*20,17,{k:1.1}),this.scatter(["birch"],g,v,f*m,f*26,26)};this.start=34,this.add("logarch",this.start,0,{k:[Ot/7*.99,1.04,1.1],air:0,yaw:Math.PI,a:at("#e8685a")}),this.sign("start_breck",this.start-.85,0,0,{air:5.98,h:1.25}),r(8,t[0].b-12,1),this.sign("r_breck",78,11.4,2.9,{h:1.7,posts:2}),this.sign("ad4",420,22,12.6,{h:6,yaw:-.35}),this.gond={s:300};for(const g of[-1,1])this.add("gondolatower",300,g*25,{yaw:Math.PI/2,k:1.1});const o=t[1];a(o.a,o.b-10,1),a(o.a,o.b-10,-1,12.5,.7),this.sign("r_hwy9",o.a+40,11.6,3,{h:2,posts:2}),this.sign("r_elk",o.a+300,10.9,2.6,{h:1.7,posts:1}),this.sign("ad6",o.a+520,-18,5.2,{h:6,yaw:.3,posts:2}),this.sign("r_chain",o.b-170,11.4,3,{h:2,posts:2});const c=t[2];r(c.a+6,c.b-10,0),this.sign("r_frisco",c.a+12,11.2,3,{h:1.9,posts:2});const l=t[3];a(l.a,l.b,1,12,.8),this.gantry("r_dam",l.a+60,2.4),this.scatter(i,l.a,l.b,-11.5,-13,34),this.scatter(["boat"],l.a+60,l.b,-26,-44,60,{o:{y:2.55,snow:0,a:Le[1]}});const h=t[4];this.both(g=>this.every(h.a+20,h.b,32,v=>this.add("lamp2",v,g*10.7,{yaw:g*Math.PI/2})));const u=t[5];a(u.a,u.b-30,-1,13,.55),this.scatter(i,u.a,u.b,15,60,6,{k:1.2}),this.scatter(["rocks1","rocks3","rocks5"],u.a,u.b,-11.8,-15,13,{k:1.7}),this.gantry("r_i70",u.a+40,2.6),this.sign("r_truck",3420,11.6,3,{h:2.2,posts:2}),this.sign("ad5",u.a+330,17,9,{h:7,yaw:-.3,posts:2});const p=t[6];this.sign("r_tunnel",p.a+5.6,0,0,{air:11.2,h:1.7}),this.scatter(i,p.a-20,p.b+20,24,60,6,{k:1.3}),this.scatter(i,p.a-20,p.b+20,-24,-60,6,{k:1.3});const d=t[7];a(d.a+10,d.b,-1,12,.8),this.scatter(i,d.a,d.b,13,60,5,{k:1.2}),this.gantry("r_love",d.a+130,2.6),this.every(d.a+30,this.t.L+20,30,(g,v)=>{this.both(f=>this.add("lamp2",g,f*10.8,{yaw:f*Math.PI/2})),g>this.t.fin-170&&this.add(v%2?"bunting":"strings",g+9,0,{air:7.2,k:[1.6,1.1,1],snow:0})}),this.row(["b_2Story_GableRoof","b_2Story_Balcony","b_2Story_Columns"],this.t.fin-60,this.t.fin+90,-1,{x:15,gap:5}),this.arch("logarch","finish_breck",5.98),this.crowdAt=[[12,74],[this.t.fin-60,this.t.fin+26]]}arch(t,e,n){const i=this.t.fin;this.add(t,i,0,{k:[Ot/7*.99,1.04,1.1],air:0,yaw:Math.PI,a:at("#ffc83c")}),this.sign(e,i-.85,0,0,{air:n,h:1.25})}chennai(){const t=this.t.zones,e=["city_A","city_C","city_D","city_E","city_G","b_3Story_Balcony","b_2Story_Sign","b_4Story","b_1Story_Sign","b_3Story_Slim"],n=["city_H","city_D","city_G","b_4Story"],i=["c1","c2","c3","c4","c5","c6","c7","c8","c9"],r=["palm1","palm2","palm3"],a=["puff0","puff1","puff2"],o=(m,M,x,_={})=>{this.row(e,m,M,x,{x:12.6,shops:i,hole:.12,back:.55,backT:n,..._}),this.every(m+5,M,30,(E,T)=>{this.add("lamp1",E,x*10.9,{yaw:x*Math.PI/2}),T%3===1?this.add("teastall",E+13,x*11.8,{yaw:x*Math.PI/2,a:Le[T%5]}):T%3===2&&this.add("auto",E+12,x*11.4,{yaw:e1(this.r)*.4,a:at("#ffc83c"),b:at("#1f8a58")}),T%2&&this.add(a[T%3],E+20,x*11.2,{k:.82})})},c=(m,M,x=-1)=>{this.scatter(r,m,M,x*11.4,x*16.5,15),this.scatter(["boat"],m,M,x*17,x*22,42,{o:{a:Le[Math.floor(this.r()*5)],b:Le[2]}}),this.scatter(["leaf1","tuft","tuft"],m,M,x*10.6,x*15,9),this.every(m+30,M,110,(_,E)=>this.add("teastall",_,x*12.6,{yaw:x*Math.PI/2,a:Le[E*2%5]})),this.scatter(["boat"],m,M,x*60,x*160,70,{k:1.5,o:{y:5.4,a:Le[0],b:Le[2]}})};this.start=34,this.add("trussarch",this.start,0,{k:[Ot/7*.99,1.04,1.1],air:0,yaw:Math.PI,a:Le[0]}),this.sign("start_chennai",this.start-.65,0,0,{air:6.34,h:1.25});const l=t[0];c(0,l.b-10),o(8,560,1),o(640,l.b,1),this.add("lighthouse",600,27,{k:1.15,snow:0}),this.sign("r_marina",74,11.4,3,{h:1.9,posts:2}),this.sign("ad1",300,24,15.5,{h:7,yaw:-.35});const h=t[1];this.both(m=>o(h.a+12,h.b-10,m,{hole:.06})),this.gantry("r_chennai",h.a+24,2.6),this.add("gopuram",h.a+452,30,{yaw:Math.PI/2+.25,k:1.35}),this.every(h.a+60,h.b,78,m=>this.add("bunting",m,0,{air:7.4,k:[1.6,1.3,1]})),this.both(m=>this.every(h.a+100,h.b,160,M=>this.add("traffic",M,m*10.9,{yaw:m>0?Math.PI:0}))),this.sign("ad2",h.a+190,-20,15,{h:7,yaw:.4}),this.sign("ad7",h.a+640,21,15.5,{h:7,yaw:-.4}),this.sign("r_slow",h.a+330,-11.2,2.7,{h:1.7,posts:1});const u=t[2],p=(m,M,x,_=1)=>{this.scatter([...a,"puff0"],m,M,x*12.2,x*22,8.5),_&&this.scatter([...a,"puff2"],m,M,x*24,x*62,5,{k:1.3,even:1}),this.scatter(["leaf0","leaf0","leaf1","bush","tuft"],m,M,x*10.7,x*15,3.4,{k:1.05}),this.scatter(["bamboo"],m,M,x*12,x*19,12,{k:.95}),this.scatter(r,m,M,x*11.8,x*20,19,{k:1.1})};this.add("tollgate",u.a+40,0,{k:[Ot/7*.99,1.04,1.1],air:0,yaw:Math.PI,a:Le[3]}),this.sign("r_toll",u.a+37.2,0,0,{air:6.14,h:1.3}),p(u.a+70,u.b,1),p(u.a+70,u.b-20,-1,0),this.gantry("r_ecr",u.a+120,2.6),this.sign("ad3",u.a+420,17,6,{h:6.5,yaw:-.3,posts:2}),this.sign("r_cow",u.a+560,-11,2.7,{h:1.7,posts:1}),this.scatter(["boat"],u.a+60,u.b,-56,-90,60,{k:1.2,o:{y:1.3,a:Le[4],b:Le[0]}});const d=t[3];this.gantry("r_mutt",d.a+16,2.4),this.both(m=>this.every(d.a+30,d.b,36,M=>this.add("lamp1",M,m*10.6,{yaw:m*Math.PI/2}))),this.scatter(["boat"],d.a,d.b,-20,-80,24,{k:1.2,o:{y:3.3,a:Le[0],b:Le[2]}}),this.scatter(["boat"],d.a,d.b,22,90,30,{k:1.2,o:{y:3.3,a:Le[3],b:Le[2]}});const g=t[4];c(g.a+10,g.a+300),c(g.a+420,g.b),this.add("shoretemple",g.a+362,-25,{yaw:-Math.PI/2-.3,k:1.3,y:-.3}),this.add("butterball",g.a+560,25,{k:1.05,y:-1}),this.scatter(["rock1","rock3","rock5"],g.a,g.b,12,34,9,{k:1.8}),this.scatter(r,g.a,g.b,12,40,9,{k:1.1}),this.scatter(["puff2","puff3"],g.a,g.b,16,60,9,{k:1.2}),this.scatter(["leaf1","tuft"],g.a,g.b,10.7,15,6),this.gantry("r_mahab",g.a+50,2.6),this.every(g.a+100,g.b,220,m=>this.add("milestone",m,10.6,{yaw:Math.PI,a:Le[2]}));const v=t[5];c(v.a,v.b),this.row(["b_2Story_Balcony","b_2Story_Columns","b_3Story_Balcony","b_2Story_Wide","b_2Story_GableRoof"],v.a+10,v.b-12,1,{x:12.8,tint:t1,shops:["p1","p2","p3","p1","c1"],often:.6}),this.every(v.a+14,v.b,26,(m,M)=>{this.add("lamp2",m,10.9,{yaw:Math.PI/2}),this.add("bougain",m+12,11.4,{k:.9+this.r()*.3})}),this.gantry("r_pondy",v.a+40,2.6);const f=t[6];o(f.a+6,this.t.L+60,1),p(f.a,f.b-260,-1,0),this.scatter(r,f.b-260,this.t.L+200,-11.6,-18,10),this.scatter(["boat"],f.a,this.t.L,-22,-34,40,{o:{a:Le[0],b:Le[2]}}),this.gantry("r_cud",f.a+50,2.6),this.every(f.b-230,this.t.L+20,26,(m,M)=>{this.add("lamp1",m,-10.8,{yaw:-Math.PI/2}),this.add(M%2?"strings":"bunting",m+9,0,{air:7.2,k:[1.6,1.1,1]}),M%2&&this.add("teastall",m+5,-12.4,{yaw:-Math.PI/2,a:Le[M%5]})}),this.arch("trussarch","finish_chennai",6.34),this.crowdAt=[[12,74],[this.t.fin-60,this.t.fin+26]]}chevrons(){const t=this.t;for(let e=60;e<t.fin;e+=13){const n=t.curve(e);if(Math.abs(n)<1/210)continue;const i=n>0?-1:1;t.zones[t.zone(e)].tunnel||this.sign("chev",e,i*(Ot+3),1.35,{raw:1,h:.95,yaw:i*.25,posts:1,flip:n>0?0:1})}}rails(){const t=this.t;for(let e=6;e<t.fin;e+=4){const n=t.zones[t.zone(e)];for(const[i,r]of[[-1,n.left],[1,n.right]])["drop","causeway","shore"].includes(r)&&this.add("rail",e,i*(Ot+3.3),{raw:1,air:0,yaw:i>0?0:Math.PI,pitch:(i>0?-1:1)*Math.atan(t.slope(e)),snow:0})}}build(){this.sets=[];const t=62,e=440;for(const[c,l]of Object.entries(this.list)){const h=Ze[c];if(!h){console.warn("[qa] no model",c);continue}l.sort((T,C)=>T[0]-C[0]);const u=l.length,p=new Float32Array(u),d=new Float32Array(u*16),g=new Float32Array(u*4),v=new Float32Array(u*4);l.forEach((T,C)=>{p[C]=T[0],d.set(T[1],C*16),g.set([...T[2],T[4]],C*4),v.set([...T[3],T[5]],C*4)});const f=h.boundingSphere.radius>3.2,m=f?e:c==="rail"?200:h.boundingSphere.radius>1.2?260:150,M=f?t+14:40,x=T=>{let C=0;for(let P=0,S=0;P<u;P++){for(;p[P]-p[S]>T;)S++;C=Math.max(C,P-S+1)}return C+1},_=new vn(h,this.mat,x(M+46),!0),E=new vn(h.userData.far||h,this.mat,x(m-M+24),!1);E.mesh.receiveShadow=!1,this.g.add(_.mesh,E.mesh),this.sets.push({S:p,M:d,A:g,B:v,n:u,hi:_,lo:E,N:M,F:m,type:c})}const n=this.signs.sort((c,l)=>c[0]-l[0]),i=n.length;this.sS=n.map(c=>c[0]);const r=new je(1,1);this.uv=new Bn(new Float32Array(i*4),4),r.setAttribute("iUV",this.uv);const a=this.tex=new lf().load("./assets/signs.webp");a.colorSpace=Un,a.anisotropy=8,this.signMat=Ui(`attribute vec4 iUV; varying vec2 vU; void main(){ vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.); vec3 wn = normalize(mat3(modelMatrix * instanceMatrix) * normal); vec3 transformedNormal = mat3(viewMatrix) * wn;
#include <shadowmap_vertex>
vU = mix(iUV.xy, iUV.zw, uv); vN = wn; vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,"varying vec2 vU; uniform sampler2D uT; void main(){ vec4 t = texture2D(uT, vU); if (t.a < .5) discard; vec3 N = normalize(vN); bool f = gl_FrontFacing; vec3 c = f ? t.rgb : vec3(.42, .34, .48); if (!f) N = -N; float l = max(step(.0, dot(N, uSun)), .0) * sunlight(); c *= mix(mix(uShade, vec3(1.), f ? .62 : .1), uLit, l); if (f) c = mix(c, t.rgb * 1.05, uNight * .75); gl_FragColor = vec4(air(c, distance(cameraPosition, vW) * (f ? .7 : 1.)), 1.); }",{uT:{value:a}},{side:De}),this.signMat.uniforms.uT.value=a;const o=this.sm=new Mi(r,this.signMat,i);o.frustumCulled=!1,o.castShadow=!1,n.forEach((c,l)=>{o.instanceMatrix.array.set(c[1],l*16);const h=c[2];this.uv.array.set(c[3]?[h[2],h[1],h[0],h[3]]:h.slice(0,4),l*4)}),this.sAll=o.instanceMatrix.array.slice(),this.uAll=this.uv.array.slice(),this.g.add(o),this.at=-999}lb(t,e){let n=0,i=t.length;for(;n<i;){const r=n+i>>1;t[r]<e?n=r+1:i=r}return n}update(t){if(Math.abs(t-this.at)<9)return;this.at=t;const e=(a,o,c,l)=>{const h=Math.min(l-c,a.cap);if(a.mesh.count=h,a.mesh.visible=h>0,!(h<=0)){l=c+h,a.mesh.instanceMatrix.array.set(o.M.subarray(c*16,l*16)),a.A.array.set(o.A.subarray(c*4,l*4)),a.B.array.set(o.B.subarray(c*4,l*4));for(const u of[a.A,a.B,a.mesh.instanceMatrix])u.clearUpdateRanges(),u.addUpdateRange(0,h*u.itemSize),u.needsUpdate=!0}};for(const a of this.sets){const o=this.lb(a.S,t-34),c=this.lb(a.S,t+a.N),l=this.lb(a.S,t+a.F*(this.low?.72:1));e(a.hi,a,o,c),e(a.lo,a,c,l)}const n=this.lb(this.sS,t-20),i=this.lb(this.sS,t+400),r=i-n;this.sm.count=r,r>0&&(this.sm.instanceMatrix.array.set(this.sAll.subarray(n*16,i*16)),this.uv.array.set(this.uAll.subarray(n*4,i*4)),this.sm.instanceMatrix.needsUpdate=this.uv.needsUpdate=!0)}dispose(){this.g.removeFromParent(),this.g.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.tex.dispose(),this.mat.dispose(),this.signMat.dispose()}}const e1=s=>s()-.5,X1=Object.freeze(Object.defineProperty({__proto__:null,Inst:vn,Scenery:_f,lightShadow:kc,lodIndex:Oc},Symbol.toStringTag,{value:"Module"})),ah={two:1,wr:.315,F:[0],R:[0],fork:[0,.545,-.22],tail:[.42,-.95,0],track:0,wp:[.27,.78,-.42],cam:[0,0],tr:3.9,foot:[.195,.455,-.27,.12,.22],knee:[.42,.35,1]},Oe={sport:{...ah,name:"SPORT BIKE",sub:"THE FASTEST ONE",top:48.2,acc:17,auth:13.6,chg:1,bst:1,hw:.42,hl:.95,mass:1,hurt:1,off:.66,roll:1,eng:1.06,hip:[0,.925,-.27],grip:[.29,.995,.4],ben:.86,h:{a:.72,b:.7,k2:.42,grip:37,resp:7.6,turn:.55,rate:9,yaw:9,drift:[6.6,7],angle:.36,scrub:.16,shift:.004,brake:27,gears:[11,19,27,35,43,60],susp:[13,.55],pitch:.0036,bump:.05}},classic:{...ah,name:"CRUISER",sub:"HEAVY AND HARD TO HURT",top:47,acc:16.2,auth:12.8,chg:1,bst:1.1,hw:.44,hl:1,mass:1.3,hurt:.75,off:.7,roll:1,eng:.8,hip:[0,.93,-.25],grip:[.29,1.08,.285],ben:.42,h:{a:.88,b:.8,k2:.72,grip:32,resp:5.8,turn:.5,rate:6.5,yaw:7,drift:[6.2,6.6],angle:.38,scrub:.15,shift:.004,brake:24,gears:[14,25,37,60],susp:[10,.42],pitch:.004,bump:.05}},kart:{name:"KART",sub:"SLIDES BEST, LONGEST BOOST",top:46.6,acc:20,auth:14.6,chg:1.45,bst:1.35,hw:.68,hl:.98,mass:1.15,hurt:.85,off:.6,roll:-.1,eng:1.32,wr:.2,F:[1,-1],R:[1,-1],tail:[.46,-.98,.25],track:.56,wp:[.4,.62,-.55],cam:[-.25,-.22],tr:4.4,hip:[0,.34,-.17],wheel:[0,.565,.115,.135,.72],ben:-.1,foot:[.17,.23,.55,-.95,0],knee:[.1,1,.2],h:{a:.6,b:.56,k2:.46,grip:38,resp:8.4,turn:.6,rate:10,yaw:10,drift:[7.6,7.6],angle:.43,scrub:.08,shift:.003,brake:30,gears:[14,26,37,59],susp:[22,.6],pitch:.0016,bump:.09}},jeep:{name:"4 X 4",sub:"TOUGH, KNOCKS CARS AWAY",top:46.2,acc:15.4,auth:12,chg:.85,bst:1,hw:.9,hl:1.55,mass:2.4,hurt:.5,off:1,roll:-.3,eng:.62,wr:.41,F:[1,-1],R:[1,-1],tail:[.42,-1.55,.42],track:.73,wp:[-.5,1.12,-.95],cam:[1.35,.62],tr:5.6,hip:[.29,.9,-.22],wheel:[.29,1.1,.15,.165,.62],ben:.02,foot:[.13,.66,.4,-.5,0],knee:[.12,1,.3],big:1,h:{a:1.22,b:1.28,k2:2.1,grip:28,resp:4.9,turn:.55,rate:5.5,yaw:6,drift:[6,6.6],angle:.4,scrub:.18,shift:.007,brake:23,gears:[11,19,28,38,58],susp:[7.5,.36],pitch:.005,bump:.11}},racer:{name:"AUTO RICKSHAW",sub:"LUCKY: BETTER POWER-UPS",top:46,acc:17.8,auth:12.6,chg:1.1,bst:1.15,hw:.72,hl:1.25,mass:1.35,hurt:.8,off:.78,roll:-.46,eng:.92,wr:.24,F:[0],R:[1,-1],fork:[0,.7,-.2],tail:[.55,-1.28,.23],track:.58,wp:[.72,1,-.62],cam:[1.15,.92],tr:5,hip:[0,.72,-.08],grip:[.37,1.095,.555],ben:.14,foot:[.21,.5,.38,-.1,.1],knee:[.35,.8,.6],roof:1,luck:1,h:{a:1.05,b:.76,k2:1,grip:30,resp:5.6,turn:.62,rate:7.5,yaw:6.5,drift:[6.6,7],angle:.4,scrub:.12,shift:.006,brake:23,gears:[12,22,33,58],susp:[8.5,.32],pitch:.0052,bump:.12}}},In=Object.keys(Oe),lc={punk:"sport",vex:"sport",farmer:"classic",beach:"kart",suit:"kart",worker:"jeep",sarge:"jeep",king:"classic",cop:"classic"},_i={easy:{name:"EASY",sub:"A SUNDAY RIDE",rival:.975,lead:.36,chase:.14,cars:4,gap:1.5,help:1.1,push:.05,hurt:.6,mean:.55,brick:.8,wall:.5,cop:.5,luck:1},normal:{name:"NORMAL",sub:"RUSH HOUR",rival:1.015,lead:.24,chase:.24,cars:6,gap:1,help:.8,push:.12,hurt:1,mean:1,brick:.68,wall:1,cop:1,luck:0},hard:{name:"HARD",sub:"NOBODY IS SORRY",rival:1.04,lead:.12,chase:.34,cars:9,gap:.65,help:.2,push:.19,hurt:1.35,mean:1.8,brick:.55,wall:1.5,cop:1.4,luck:0}},er={hit:{c:"#ff4f45",t:"ATTACK"},safe:{c:"#2fd6c4",t:"PROTECT"},go:{c:"#ffc02c",t:"SPEED"}},Ce={rocket:{f:"hit",w:[.6,3,2],t:"ROCKET",d:"HITS WHOEVER IS AHEAD"},rocket3:{f:"hit",w:[0,1.2,3],t:"3 ROCKETS",d:"THREE SHOTS, ONE EACH"},throw:{f:"hit",w:[2,3,1.5],t:"",d:"THROW IT AT THE NEXT ONE"},crackers:{f:"hit",w:[2.4,1.6,.8],t:"FIRECRACKERS",d:"A STRING OF BANGS NEAR YOU"},herd:{f:"hit",w:[0,1,2.4],t:"",d:"RUNS OVER EVERYONE AHEAD"},storm:{f:"hit",w:[0,.7,2.2],t:"",d:"SLOWS EVERYONE BUT YOU"},shield:{f:"safe",w:[3,2,1],t:"BUBBLE",d:"STOPS ONE HIT"},wall:{f:"safe",w:[3,1.4,.3],t:"",d:"BUILDS A WALL BEHIND YOU"},banana:{f:"safe",w:[2,.8,0],t:"BANANA",d:"DROP IT, SOMEONE WILL SLIP"},drink:{f:"safe",w:[1,1,1],t:"",d:"FULL HEALTH AND A PUSH"},nitro:{f:"go",w:[1,3,4],t:"NITRO",d:"VERY FAST, STRAIGHT AWAY"},giant:{f:"go",w:[.6,2,3],t:"GIANT",d:"HUGE: FLATTEN EVERYTHING"},spring:{f:"go",w:[1.6,2,2],t:"BIG SPRING",d:"JUMP, THEN A SHOCKWAVE"},magnet:{f:"go",w:[3,2,1],t:"COIN MAGNET",d:"PULLS IN COINS. COINS = SPEED"}};for(const s in Ce)Ce[s].c=er[Ce[s].f].c;const ga=(s,t)=>s==="throw"?t.throw==="snowball"?"3 SNOWBALLS":"3 COCONUTS":s==="herd"?t.herd==="elk"?"ELK STAMPEDE":"COW STAMPEDE":s==="drink"?t.drink:s==="storm"?t.storm:s==="wall"?t.snow?"SNOW WALL":"BRICK WALL":Ce[s].t,q1=Object.freeze(Object.defineProperty({__proto__:null,FAMILY:er,KINDS:In,LEVELS:_i,POWER:Ce,RIDES:Oe,RIVAL:lc,powerName:ga},Symbol.toStringTag,{value:"Module"})),ye=(s=0,t=0,e=0)=>new I(s,t,e),ti=()=>new Tn;ye(1,0,0);const n1=ye(0,1,0),i1=ye(0,0,1),Ge=ye(),ro=ye(),zi=ye(),Fi=ye(),fs=ye(),s1=ye(),$e=new kt,vi=new kt,oa=ti(),oh=ti(),Wr=new sn,Xr=(s,t,e)=>(zi.crossVectors(s,t).normalize(),Fi.crossVectors(zi,s).normalize(),$e.makeBasis(s,Fi,zi),e.setFromRotationMatrix($e)),Gi={punk:["punk","#e8503c","#ffc83c","sport"],vex:["vex","#8a3cc8","#38c0b0","sport"],farmer:["farmer","#1f8a58","#ffd878","classic"],beach:["beach","#38b0c0","#ff7a5a","sport"],worker:["worker","#ffb020","#3a2c5c","classic"],suit:["suit","#3a3f8a","#f4d8a8","classic"],sarge:["sarge","#5a8a3c","#e8a03c","sport"],king:["king","#c83c6c","#ffc83c","classic"],cop:["cop","#f8f4ea","#2c4aa8","classic"]};class zc{constructor(t,e){this.id=t;const n=Ze["r_"+Gi[t][0]],i=this.R=n.userData.rig,r=this.n=i.names.length,a=this.ix=Object.fromEntries(i.names.map((p,d)=>[p,d]));this.g=n,this.rest=i.pos.map(p=>ye(...p)),this.off=i.pos.map((p,d)=>i.parent[d]<0?ye(...p):ye(...p).sub(this.rest[i.parent[d]])),this.wq=i.pos.map(ti),this.wp=i.pos.map(()=>ye()),this.lq=i.pos.map(ti),this.ov=new Array(r).fill(null),this.oq=i.pos.map(ti),this.mat=yi({rim:.95});const o=i.pos.map(()=>new Ec),c=Oc(n),l=new Te;for(const p in n.attributes)l.setAttribute(p,n.attributes[p]);l.setIndex(n.index);const h=this.mesh=new Jh(l,this.mat);kc(h,l,c),this.both=c,h.bindMode="detached",this.sk=new fa(o,i.pos.map(()=>new kt)),this.sk.update=()=>{},h.bind(this.sk,new kt),this.sk.computeBoneTexture(),h.frustumCulled=!1,h.boundingSphere=new Hn(new I(0,1,0),3),h.castShadow=h.receiveShadow=!0,h.matrixAutoUpdate=!1,e.add(h),this.kind=Gi[t][3];const u=p=>{const d=a["UpperArm."+p],g=a["LowerArm."+p],v=a["Hand."+p],f=a["UpperLeg."+p],m=a["LowerLeg."+p],M=a["Foot."+p],x=p==="L"?1:-1,_=(E,T,C,P)=>{const S=this.rest[T].clone().sub(this.rest[E]),w=this.rest[C].clone().sub(this.rest[T]),L={a:E,b:T,c:C,l1:S.length(),l2:w.length()};return S.normalize(),w.normalize(),L.i1=Xr(S,ye().crossVectors(S,P).normalize(),ti()).invert(),L.i2=Xr(w,ye().crossVectors(w,P).normalize(),ti()).invert(),L};return{sg:x,arm:_(d,g,v,ye(0,0,1)),leg:_(f,m,M,ye(0,0,-1)),fing:i.names.map((E,T)=>new RegExp("^(Index|Middle|Ring|Pinky)[1-4]\\."+p).test(E)?T:-1).filter(E=>E>=0),th:i.names.map((E,T)=>new RegExp("^Thumb[2-3]\\."+p).test(E)?T:-1).filter(E=>E>=0)}};this.S={L:u("L"),R:u("R")},this.p=null,this.act=null,this.t=0,this.weapon=null,this.crouch=0,this.scale=1}reach(t,e,n){const i=this.wp[t.a];Ge.copy(e).sub(i);let r=Ge.length();r=ft(r,Math.abs(t.l1-t.l2)+.02,t.l1+t.l2-.002),Ge.normalize(),ro.copy(n).addScaledVector(Ge,-n.dot(Ge)).normalize();const a=ft((t.l1*t.l1+r*r-t.l2*t.l2)/(2*t.l1*r),-1,1),o=Math.sqrt(1-a*a);fs.copy(Ge).multiplyScalar(a).addScaledVector(ro,o);const c=s1.crossVectors(ro,Ge).normalize(),l=ye().copy(i).addScaledVector(fs,t.l1),h=ye().copy(i).addScaledVector(Ge,r).sub(l).normalize(),u=c.clone();Xr(fs.clone(),u,this.oq[t.a]).multiply(t.i1),Xr(h,u,this.oq[t.b]).multiply(t.i2),this.ov[t.a]=this.ov[t.b]=1}target(t,e,n=16){const i=this.p;if(!i){this.p={};for(const a in t)this.p[a]=Array.isArray(t[a])?[...t[a]]:t[a];return}const r=1-Math.exp(-n*e);for(const a in t){const o=t[a];if(Array.isArray(o)){const c=i[a]||=[...o];for(let l=0;l<o.length;l++)c[l]+=(o[l]-c[l])*r,Math.abs(c[l])<1e3||(c[l]=o[l]||0)}else i[a]=i[a]===void 0?o:i[a]+(o-i[a])*r,Math.abs(i[a])<1e3||(i[a]=o||0)}}solve(t){const{p:e,R:n,ix:i}=this,r=(d,g,v,f)=>this.lq[i[d]]?.setFromEuler(Wr.set(g,v,f,"YXZ"));for(let d=0;d<this.n;d++)this.lq[d].identity(),this.ov[d]=null;const[a,o,c]=e.spine;r("Hips",a*.34,0,c*.25),r("Abdomen",a*.24,o*.3,c*.25),r("Torso",a*.22,o*.35,c*.25),r("Chest",a*.2,o*.35,c*.25),r("Neck",e.head[0]*.45,e.head[1]*.4,e.head[2]*.4),r("Head",e.head[0]*.55,e.head[1]*.6,e.head[2]*.6);const l=(d,g)=>{const v=d.sg;for(const f of d.fing)this.lq[f].setFromAxisAngle(i1,-v*g*1.15);for(const f of d.th)this.lq[f].setFromAxisAngle(n1,-v*g*.5)};l(this.S.L,e.curl[0]),l(this.S.R,e.curl[1]);const h=i.Hips,u=ye(e.hip[0],e.hip[1],e.hip[2]);this.rootQ||=ti(),this.rootQ.setFromEuler(Wr.set(e.root[0],e.root[1],e.root[2],"YXZ"));for(let d=0;d<this.n;d++){const g=n.parent[d];if(g<0||d===h){this.wq[d].copy(this.rootQ),d===h?(this.wq[d].multiply(this.lq[d]),this.wp[d].copy(u)):this.wp[d].copy(this.rest[d]).sub(this.rest[h]).applyQuaternion(this.rootQ).add(u);continue}this.wp[d].copy(this.off[d]).applyQuaternion(this.wq[g]).add(this.wp[g]);for(const v of["L","R"]){const f=this.S[v],m=e["h"+v],M=e["f"+v];if(d===f.arm.a&&this.reach(f.arm,ch.set(m[0],m[1],m[2]),lh.set(e["e"+v][0],e["e"+v][1],e["e"+v][2])),d===f.leg.a&&this.reach(f.leg,ch.set(M[0],M[1],M[2]),lh.set(e["k"+v][0],e["k"+v][1],e["k"+v][2])),d===f.arm.c){const x=e["o"+v];Fi.set(x[0],x[1],x[2]).normalize();const _=Fi.clone(),E=ye(x[3],x[4],x[5]);E.addScaledVector(_,-E.dot(_)).normalize(),zi.crossVectors(_,E),$e.makeBasis(_,E,zi),oa.setFromRotationMatrix($e),Fi.set(f.sg,0,0),fs.set(0,-1,0),zi.crossVectors(Fi,fs),$e.makeBasis(Fi,fs,zi),oh.setFromRotationMatrix($e).invert(),this.oq[d].copy(oa).multiply(oh),this.ov[d]=1}d===f.leg.c&&(this.oq[d].setFromEuler(Wr.set(M[3],M[4],0,"YXZ")),this.ov[d]=1)}this.ov[d]?this.wq[d].copy(this.oq[d]):this.wq[d].multiplyQuaternions(this.wq[g],this.lq[d])}const p=this.sk.boneMatrices;for(let d=0;d<this.n;d++)$e.makeRotationFromQuaternion(this.wq[d]),Ge.copy(this.rest[d]).negate().applyMatrix4($e).add(this.wp[d]),$e.setPosition(Ge),$e.toArray(p,d*16);this.sk.boneTexture.needsUpdate=!0,this.mesh.matrix.copy(t),this.mesh.matrixWorldNeedsUpdate=!0,this.M=t}hold(t,e,n=.5){const i=this.S[t],r=i.arm.c;return vi.makeRotationFromQuaternion(this.wq[r]),vi.setPosition(this.wp[r]),$e.makeTranslation(i.sg*.085,-.032,n),e.multiplyMatrices(this.M,vi).multiply($e)}headPos(t){return t.copy(this.wp[this.ix.Head]).applyMatrix4(this.M)}far(t){const e=this.both,n=this.mesh.geometry.drawRange;if(!e||this.isFar===t)return;this.isFar=t;const i=t?e[1]:0,r=t?e[2]:e[1];n.start=i,n.count=r,this.mesh.onAfterShadow=()=>{n.start=i,n.count=r}}ride(t,e,n){const i=Oe[this.kind],r=i.two,a=i.grip,[o,c,l]=i.hip,h=this.t+=e,u=Math.sin(h*23)*.004*ft(t.v/30),p=t.boost?.22:0,d=t.lean||0,g=i.ben+(r?p:p*.3)-(t.brake?.16:0)+(t.air?-.18:0),v=o,f=c-.925,m=l+.27,M=(k,$,J)=>[k+v,$+f,J+m],x=k=>{const $=t.steer*.3,J=Math.cos($),ct=Math.sin($),Pt=k*a[0],It=a[2]-.515;return[Pt*J+It*ct,a[1]+u,.515+It*J-Pt*ct]},_={hip:[o-d*(r?.16:.05),c+u+(t.air?r?.1:.06:0)+(t.land||0)*(r?-.1:-.04),l+(r?p*.12:0)],root:[0,0,d*.12],spine:[g,t.steer*-.1,d*(r?.3:-.28)],head:[-g*.78-(t.air?.1:0),t.look||0,-d*.75],curl:[1,1]},[E,T,C,P,S]=i.foot,[w,L,B]=i.knee;for(const k of["L","R"]){const $=k==="L"?1:-1;if(_["f"+k]=[o+$*E,T,C,P,$*S],_["k"+k]=[$*(w+(r?Math.max(0,-d*$)*.8:0)),L,B],i.wheel){const[ct,Pt,It,qt,Zt]=i.wheel,Z=($>0?.3:Math.PI-.3)-t.steer*1.4;_["h"+k]=[ct+Math.cos(Z)*qt+$*.05,Pt+Math.sin(Z)*qt*Math.cos(Zt)+u,It+Math.sin(Z)*qt*Math.sin(Zt)-.085],_["e"+k]=[$*.9,-.55,-.3],_["o"+k]=[-$*.1,.05,.99,-$,-.25,0];continue}const J=x($);_["h"+k]=[J[0]+$*.005,J[1]+.055,J[2]-.085],_["e"+k]=[$*.75,-.55,-.35],_["o"+k]=[-$*.12,-.42,.92,0,-.92,-.4]}if(t.slide&&r){const k=-t.slide,$=k>0?"L":"R";_["f"+$]=[k*.62,.2,.28,-.15,k*.5],_["k"+$]=[k*.8,.6,.8],_.hip[0]+=k*.05}const O=t.act,H=t.at,X=t.side>0?"L":"R",D=t.side>0?1:-1;let W=16;if(O&&(W=34),O==="kick"){const k=H<.28?0:H<.62?1:0,$=H<.28;_["f"+X]=$?[D*.42,.86,.02,-.3,D*.9]:k?[D*1.06,.84,.1,-1,D*1.35]:[D*.4,.6,-.1,0,D*.3],_["k"+X]=[D*.3,1,.5],_.hip[0]-=D*(k?.16:.08),_.spine[2]+=D*(k?.55:.2),_.head[2]-=D*.3,_.head[1]=D*.7}if(O==="ram"){const k=Math.sin(ft(H)*Math.PI)*D;_.spine[2]+=k*.5,_.head[1]=k*.8,_.hip[0]+=k*.05}if(O==="swing"||O==="punch"){const k=H<.34,$=H>=.34&&H<.62,J=k?[D*.62,1.62,-.42]:$?[D*.9,1.12,.42]:[D*.1,1.05,.75];if(O==="punch"){const qt=k?[D*.42,1.25,-.18]:$?[D*1.05,1.3,.22]:[D*.5,1.15,.2];J.splice(0,3,...qt)}_["h"+X]=M(...J),_["e"+X]=k?[D*.9,.2,-.6]:[D*.5,-.6,-.4];const ct=k?[D*.25,.85,-.55]:$?[D*.88,-.08,.3]:[-D*.2,-.12,.95],Pt=k?[D*.5,.35,.75]:$?[D*-.25,-.25,.95]:[-D*.95,0,-.2],It=new I(...ct).cross(new I(...Pt)).multiplyScalar(D>0?-1:1);_["o"+X]=O==="punch"?[D*.9,0,.3,0,-1,0]:[...Pt,It.x,It.y,It.z],_.spine[1]+=k?D*.55:-D*.5,_.spine[2]+=D*-.12,_.head[1]=D*.75,_.hip[1]+=.05}if(O==="throw"){const k=H<.4,$=H>=.4&&H<.7;_["h"+X]=M(...k?[D*.48,1.72,-.48]:$?[D*.28,1.62,.62]:[D*.1,1.1,.62]),_["e"+X]=[D*.9,.1,-.4],_["o"+X]=k?[0,.9,-.4,0,.4,.9]:[0,.1,1,0,-1,.1],_.spine[0]-=k?.42:0,_.spine[1]+=k?D*.5:-D*.4,_.curl[D>0?0:1]=$?.1:.7,_.hip[1]+=.06}if(O==="win"){for(const k of["L","R"]){const $=k==="L"?1:-1;_["h"+k]=i.roof?M($*.95,1.45+Math.sin(h*9+$)*.12,.1):M($*.52,1.95+Math.sin(h*9+$)*.08,-.05),_["e"+k]=[$,-.2,-.3],_["o"+k]=[$*.2,.95,.1,0,.1,1]}_.spine=[.02,Math.sin(h*4)*.15,0],_.head=[-.2,Math.sin(h*3)*.4,0],W=9}if(t.hurt){_.spine[2]+=t.hurt*.75,_.head[2]+=t.hurt*.5;const k=t.hurt>0?"L":"R",$=t.hurt>0?1:-1;_["h"+k]=M($*.75,1.45,.1),W=26}this.target(_,e,W),this.solve(n)}tumble(t,e,n){const i=this.t+=e,r=Math.sin(i*17),a={hip:[0,0,0],root:[t,t*.35,Math.sin(t*.6)*.5],spine:[.5+r*.25,r*.3,r*.3],head:[.2,0,r*.4],curl:[.2,.2]};for(const o of["L","R"]){const c=o==="L"?1:-1,l=Math.sin(i*13+c*2);this.rq||=ti();const h=(p,d,g)=>(Ge.set(p,d,g).applyEuler(Wr.set(a.root[0],a.root[1],a.root[2],"YXZ")),[Ge.x,Ge.y,Ge.z]);a["h"+o]=h(c*(.55+l*.1),.55+l*.25,.15+l*.3),a["e"+o]=h(c,0,-.6),a["o"+o]=[...h(c,.3,0),...h(0,-1,0)];const u=h(c*.22,-.55+l*.2,.25-l*.4);a["f"+o]=[...u,a.root[0],0],a["k"+o]=h(c*.2,0,1)}this.target(a,e,40),this.solve(n)}onFoot(t,e,n,i,r){const a=this.t+=i,o={root:[0,0,0],curl:[.6,.6]};if(t==="run"){const c=a*(7+n*.8),l=Math.sin(c),h=u=>Math.max(0,u);o.hip=[0,.84+Math.abs(Math.cos(c))*.05,0],o.spine=[.3,l*.25,0],o.head=[-.2,-l*.15,0];for(const u of["L","R"]){const p=u==="L"?1:-1,d=l*p,g=Math.cos(c)*p;o["f"+u]=[p*.1,.09+h(g)*.38,d*.52-.04,h(g)*.9-.1,0],o["k"+u]=[p*.1,.2,1],o["h"+u]=[p*.3,1.1+h(-d)*.16,-d*.4+.1],o["e"+u]=[p*.5,-.5,-1],o["o"+u]=[0,.4,.9,-p,0,0]}this.target(o,i,24)}else{const c=t==="down"?.22:ie(.3,.86,Je(0,1,e));o.hip=[0,c,0],o.spine=[t==="down"?1:ie(1.1,.1,e),0,0],o.head=[t==="down"?-.2:-.3,Math.sin(a*8)*.3,0];for(const l of["L","R"]){const h=l==="L"?1:-1;o["f"+l]=[h*.16,.09,h*.12-.05,0,0],o["k"+l]=[h*.3,.2,1],o["h"+l]=[h*.28,Math.max(.1,c-.1),.42],o["e"+l]=[h,0,-.5],o["o"+l]=[0,-.3,.95,0,-1,-.2]}this.target(o,i,14)}this.solve(r)}dispose(){this.mesh.removeFromParent(),this.sk.dispose(),this.mat.dispose()}}const ch=ye(),lh=ye();class Mf{constructor(t,e=10){this.mat=yi({rim:.8}),this.I={};for(const n in Oe)for(const i of["","_lo"]){const r=Ze[n+i],a=this.I[n+i]={},o=Oe[n];for(const c of["body","front","wheelF","wheelR"]){const l=c==="wheelF"?o.F.length:c==="wheelR"?o.R.length:1;a[c]=new vn(r[c],this.mat,e*l,!0),a[c].o=ye(...r[c].userData.o),t.add(a[c].mesh)}o.fork?a.ax=ye(...o.fork).normalize():a.ax=ye(0,Math.sin(o.wheel[4]),-Math.cos(o.wheel[4]))}}begin(){for(const t in this.I)for(const e in this.I[t])this.I[t][e].begin?.()}end(){for(const t in this.I)for(const e in this.I[t])this.I[t][e].end?.()}wheel(t,e,n,i,r,a,o,c,l,h){$e.copy(e).multiply(vi.makeTranslation(n,i,r)).multiply(a1.makeRotationY(a+(o<0?Math.PI:0))).multiply(vi.makeRotationX(o<0?-c:c)),t.put($e,l,h)}put(t,e,n,i,r,a,o,c=e){const l=Oe[t],h=this.I[t+(o?"_lo":"")],u=i*.315/l.wr;h.body.put($e.copy(c).multiply(vi.makeTranslation(h.body.o)),r,a);const p=h.front.o,d=h.wheelF.o,g=h.wheelR.o;oa.setFromAxisAngle(h.ax,l.fork?n:n*4.4);const v=r1.copy(c).multiply(vi.makeTranslation(p)).multiply(vi.makeRotationFromQuaternion(oa));h.front.put(v,r,a);for(const f of l.F)l.fork?this.wheel(h.wheelF,v,d.x-p.x,d.y-p.y,d.z-p.z,0,1,u,r,a):this.wheel(h.wheelF,e,d.x*f,d.y,d.z,n*1.3,f,u,r,a);for(const f of l.R)this.wheel(h.wheelR,e,f?g.x*f:g.x,g.y,g.z,0,f||1,u,r,a)}dispose(){this.mat.dispose();for(const t in this.I)for(const e in this.I[t]){const n=this.I[t][e].mesh;n&&(n.removeFromParent(),n.dispose())}}}const r1=new kt,a1=new kt,yf={cricketbat:.52,hockey:.58,lathi:.52,ski:.62,shovel:.45};function Sf(s,t){const e=new ii,n=new zc(s,e),i={hip:[0,.88,0],root:[0,0,0],spine:[.04,.1,.05],head:[-.05,.1,0],curl:[.3,.3]};for(const f of["L","R"]){const m=f==="L"?1:-1;i["h"+f]=t===1?[m*.42,1.98,.08]:t===2&&m>0?[.45,2,.1]:[m*.2,1.25,.34],i["e"+f]=[m,-.4,-.2],i["o"+f]=t===1||t===2&&m>0?[m*.15,.95,.1,0,-.1,1]:[-m*.5,.5,.4,-m,0,0],i["f"+f]=[m*.13,.09,m*.06,0,m*.2],i["k"+f]=[m*.1,0,1]}n.target(i,1),n.solve(new kt);const r=n.g.userData.far||n.g,a=r.attributes.position,o=r.attributes.normal,c=r.attributes.skinIndex,l=r.attributes.skinWeight,h=n.sk.boneMatrices,u=new Float32Array(a.count*3),p=new Float32Array(a.count*3),d=new kt,g=d.elements;for(let f=0;f<a.count;f++){g.fill(0);for(let m=0;m<4;m++){const M=l.getComponent(f,m);if(M)for(let x=0;x<16;x++)g[x]+=h[c.getComponent(f,m)*16+x]*M}Ge.fromBufferAttribute(a,f).applyMatrix4(d).toArray(u,f*3),Ge.set(o.getX(f),o.getY(f),o.getZ(f)).transformDirection(d).toArray(p,f*3)}const v=new Te;return v.setAttribute("position",new ge(u,3)),v.setAttribute("normal",new ge(p,3)),v.setAttribute("aC",r.attributes.aC),v.setAttribute("aM",r.attributes.aM),v.setIndex(r.index),v.computeBoundingBox(),v.computeBoundingSphere(),n.dispose(),v}const Y1=Object.freeze(Object.defineProperty({__proto__:null,CAST:Gi,Fleet:Mf,GRIPZ:yf,Rider:zc,crowdGeo:Sf},Symbol.toStringTag,{value:"Module"})),wf=15,bf=1.4,ao=s=>Math.sin(bf*Math.atan(wf*s)),o1=s=>Math.tan(Math.asin(ft(s,-.985,.985))/bf)/wf;function c1(s,t,e,n){const i=s.V.h.gears;s.shift=Math.max(0,s.shift-e),s.gear<i.length-1&&t>i[s.gear]*.97?(s.gear++,s.shift=.13,n("gear",s,1)):s.gear>0&&t<i[s.gear-1]*.8&&(s.gear--,s.shift=.06,n("gear",s,-1));const r=s.gear?i[s.gear-1]*.72:0;return s.rev=ne(s.rev,ft((t-r)/(i[s.gear]-r),.06,1.08),s.shift?22:12,e),s.shift>0?.22:.8+.42*Math.sin(ft(s.rev)*2.5)}function l1(s,t,e,n,i){const r=s.V,a=r.h,o=e.cv*s.v/Math.max(.6,1-e.cv*s.x);let c=Math.cos(s.psi),l=Math.sin(s.psi),h=s.v*c+s.vx*l,u=s.vx*c-s.v*l,p=Math.hypot(h,u);const d=p,g=c1(s,p,n,i);e.brake?p=Math.max(Math.min(p,e.min),p-a.brake*n):p<e.vt?p=Math.min(e.vt,p+(s.boost>0?34:r.acc*g*(1-.72*(p/Math.max(e.vt,1))**2))*n):p-=(p-e.vt)*(e.off?2.6:1.3)*n;const v=ft((p-d)/n,-30,36);s.ax=ne(s.ax,v,14,n),d>.05?(h*=p/d,u*=p/d):(h=p,u=0);const f=Math.min(ie(3,r.auth,ft(s.v/30))*(s.wob>0?.5:1),s.v*.5+.4),m=(s.slide?s.slide*a.drift[0]+t.st*a.drift[1]:t.st*f)-o*s.v*e.push;if(s.air){s.vx=ne(s.vx,m,1.6,n),s.v=Math.max(0,Math.sqrt(Math.max(0,p*p-s.vx*s.vx))),s.r=o,s.Fr=0,s.ay=0,s.psi=ne(s.psi,Math.atan2(s.vx,Math.max(9,s.v)),3,n),s.dl=ne(s.dl,t.st*.3,6,n);return}const M=Math.max(9,h),x=a.a+a.b,_=a.grip*e.grip*(s.boost>0?1.12:1),E=_*(s.slide?1.12:.96),T=ft(o*s.v+(m-s.vx)*a.resp*(s.slide?.8:1),-E,E),C=ft(a.b/x-v*a.shift,.32,.68),P=_*C*1.04,S=_*(1-C)*(1-.34*s.loose);let w=T/M+e.shake*.9,L;if(s.slide){const J=Math.atan2(s.vx,M)+s.slide*(a.angle+.16*t.st*s.slide);w=ft(w+(J-s.psi)*6,-3.4,3.4),L=(a.k2*(w-s.r)*10+a.b*s.Fr)/a.a}else L=T*a.b/x+a.k2*(w-s.r)*a.yaw/a.a;const B=Math.atan2(u+a.a*s.r,M),O=Math.atan2(u-a.b*s.r,M),H=s.slide||s.loose>0?Math.max(a.turn,a.angle+.5):a.turn,X=a.rate*(s.slide?2:1);s.dl+=ft(ft(B+o1(L/P),-H,H)-s.dl,-X*n,X*n);const D=P*ao(s.dl-B);let W=-S*ao(O);if(s.slide){const J=-Math.sign(O)||1;W=J*ft((T-D)*J,.08*S,1.2*S*Math.min(1,Math.abs(ao(O))+.25))}s.Fr=W,s.slip=ne(s.slip,Math.abs(O),12,n),s.ay=ne(s.ay,D+W,18,n),s.loose=Math.max(0,s.loose-n*3);const k=(D+W)*u*n,$=s.r;if(s.r+=(a.a*D-a.b*W)/a.k2*n,s.slide?s.r+=(w-s.r)*5*n:Math.abs(s.psi)>.5&&(s.r-=(s.r-o+s.psi*4)*3*n),s.r=ft(s.r,-5,5),u+=(D+W-h*$)*n,h+=u*$*n,k<0){const J=Math.hypot(h,u),ct=Math.sqrt(J*J-2*k*(1-a.scrub));J>.1&&(h*=ct/J,u*=ct/J)}s.psi=ft(s.psi+(s.r-o)*n,-1.35,1.35),c=Math.cos(s.psi),l=Math.sin(s.psi),s.v=Math.max(0,h*c-u*l),s.vx=h*l+u*c}function h1(s,t,e,n){const i=s.V.h,[r,a]=i.susp,o=(l,h,u,p=r,d=a)=>(h+=((u-l)*p*p-2*d*p*h)*e,[l+h*e,h]),c=s.air?t.st*.3:ft(s.ay*(s.V.two?.029:.026)+t.st*.1*ft(s.v/26),-.8,.8);[s.lean,s.lv]=o(s.lean,s.lv,c,s.V.two?10:r,s.V.two?.8:a),s.lean=ft(s.lean,-1,1),[s.dive,s.dv]=o(s.dive,s.dv,s.air?0:ft(-s.ax*i.pitch,-.12,.12)),n&&s.v>8&&(s.hvv+=(Math.random()-.5)*s.v*i.bump*e*60),[s.hv,s.hvv]=o(s.hv,s.hvv,0,r*1.35,a),Math.abs(s.hv)>.2&&(s.hv=ft(s.hv,-.2,.2),s.hvv*=.4)}const f1=s=>{s.psi=s.r=s.dl=s.Fr=s.loose=s.slip=s.lv=s.dv=s.dive=0,s.gear=0},hh=Ot+.55,na=Ot+Wv+.07,fh=16,us=1.12,Ws=.5,u1={breck:{street:0,wood:1,meadow:1,rise:2,cliff:2},chennai:{street:3,beach:4,lagoon:5,meadow:5}};function Ef(s){if(s.edges)return s.edges;const t=[],e=Math.ceil((s.fin+200)/2),n=[new Float32Array(e).fill(na),new Float32Array(e).fill(na)],i=u1[s.def.id],r=(a,o)=>{const c=s.zones[s.zone(a)];return c.tunnel?null:o>0?c.right:c.left};for(const a of[-1,1]){let o=null;const c=[];for(let l=120;l<s.fin-80;l+=2){let h=0;for(let g=-16;g<=16;g+=8)h=Math.max(h,-a*s.curve(l+g));const u=(l-520)%840<78&&l>520,p=r(l,a),d=i[p]!==void 0&&(h>1/270||u);d&&o&&o.k===p&&l-o.b<44?o.b=l:d&&c.push(o={a:l,b:l,k:p})}for(const l of c)if(l.b-l.a>26){const h=s.zones[s.zone(l.a)].name==="PUDUCHERRY";t.push({a:l.a-10,b:l.b+10,sd:a,look:h?6:i[l.k]})}}for(const a of t)for(let o=Math.max(0,Math.floor(a.a/2));o<=Math.ceil(a.b/2)&&o<e;o++){const c=n[a.sd>0?1:0];c[o]=Math.min(c[o],hc(a,o*2))}return s.edges={list:t,at:(a,o)=>{const c=n[o>0?1:0],l=ft(a/2,0,e-1.001),h=l|0;return ie(c[h],c[h+1],l-h)},solid:(a,o)=>n[o>0?1:0][ft(Math.round(a/2),0,e-1)]<na-.3}}const hc=(s,t)=>hh+(na-.25-hh)*(1-Math.min(Je(s.a,s.a+fh,t),1-Je(s.b-fh,s.b,t))),d1=`attribute vec4 aT; varying vec4 vT; void main(){ vec4 worldPosition = modelMatrix * vec4(position, 1.); vec3 wn = normal; vec3 transformedNormal = mat3(viewMatrix) * wn;
#include <shadowmap_vertex>
vT = aT; vN = wn; vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition; }`,p1=`varying vec4 vT; uniform float uSnowy;
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); float s = vT.x, y = vT.y, k = vT.z, top = vT.w, d = distance(cameraPosition, vW), nr = smoothstep(110., 40., d); vec3 c;
 if (k < .5) { float b = fract(s / 3.), e = step(b, .025) + step(.975, b); c = mix(vec3(.93, .27, .22), vec3(1., .95, .85), step(.5, fract(s / 3. + y * .30))); c = mix(c, vec3(1., .95, .85), step(.90, y)); c *= 1. - .45 * e; }
 else if (k < 1.5) { float r = y / .375, id = floor(r), f = fract(r); c = mix(vec3(.72, .42, .26), vec3(.60, .33, .24), h11(id + floor(s / 7. + id * .37))); c *= .74 + .40 * smoothstep(.0, .5, f) * smoothstep(1.05, .55, f); float g = step(.93, n21(vec2(s * .5, r * 6.))); c *= 1. - .22 * g * nr; c = mix(c, vec3(.93, .72, .48), step(fract(s / 7. + id * .37), .02)); }
 else if (k < 2.5) { float r = y / .30, id = floor(r); vec2 q = vec2(s / .95 + h11(id) * 3.7, r), f = abs(fract(q) - .5); float j = max(smoothstep(.42, .47, f.x), smoothstep(.36, .44, f.y)); c = mix(vec3(.66, .58, .68), vec3(.52, .45, .60), h21(floor(q))); c = mix(c, c * .62, j * nr); }
 else if (k < 3.5) { c = mix(vec3(.90, .25, .20), vec3(1., .96, .88), step(.5, fract(s / 1.7))); c = mix(c, vec3(.96, .72, .24), step(.90, y)); c = mix(c, vec3(.62, .22, .22), step(y, .10)); }
 else if (k < 4.5) { c = mix(vec3(1., .96, .88), vec3(.20, .58, .78), step(.30, y) * step(y, .62)); c = mix(c, vec3(.96, .42, .30), step(.90, y)); float w = smoothstep(.03, .0, abs(y - .46 - .07 * sin(s * 2.2))); c = mix(c, vec3(1., .96, .88), w); }
 else if (k < 5.5) { float r = y / .19, id = floor(r); vec2 q = vec2(s / .52 + mod(id, 2.) * .5, r), f = abs(fract(q) - .5); float j = max(smoothstep(.43, .48, f.x), smoothstep(.34, .44, f.y)); c = mix(vec3(.84, .40, .28), vec3(.72, .30, .25), h21(floor(q))); c = mix(c, vec3(.96, .76, .62), j * .75 * nr); c = mix(c, vec3(.98, .90, .76), step(.93, y)); }
 else { c = vec3(1., .80, .32); float p = abs(fract(s / 4.2) - .5); c = mix(c, vec3(1., .97, .90), step(.46, p)); c = mix(c, vec3(1., .97, .90), step(.90, y)); c = mix(c, vec3(.92, .62, .24), step(y, .16)); }
 if (uSnowy > .5) c = mix(c, vec3(1., .97, .94), max(top, step(.99 + .05 * sin(s * 2.1) - .10 * n21(vec2(s * 1.7, 2.)), y)) * step(.5, k)); else c = mix(c, c * 1.06, top);
 c *= 1. - .16 * step(.5, fract(s * .017 + .2)) * step(y, .28); gl_FragColor = vec4(air(cel(c, N, V, 0., sunlight(), .25), d), 1.); }`;class ca{constructor(t,e){this.t=t,this.g=new ii,e.add(this.g),this.seg=[],this.mat=Ui(d1,p1,{uSnowy:{value:t.def.snow?1:0}});for(const o of Ef(t).list)for(let c=o.a;c<o.b-1;c+=90)this.piece(o,c,Math.min(o.b,c+90));const n=new qi(1,1,1),i=n.attributes.position.count,r=new Float32Array(i*4),a=new Float32Array(i*4);for(let o=0;o<i;o++)r.set([.8,.8,.8,1/3],o*4),a.set([.12,0,0,0],o*4);n.setAttribute("aC",new ge(r,4)),n.setAttribute("aM",new ge(a,4)),n.computeBoundingBox(),n.computeBoundingSphere(),this.cm=yi({rim:.5}),this.box=new vn(n,this.cm,200),e.add(this.box.mesh),this.bits=[],this.col=t.def.snow?["#eef8ff","#cfe6f4","#ffffff","#b8d8ee"].map(at):["#d9583c","#c24a38","#e8704a","#b8402f"].map(at)}piece(t,e,n){const i=this.t,r=[],a=[],o=[],c=[],l=new I,h=Math.max(2,Math.round((n-e)/2)),u=t.sd,p=[[0,0],[.05,.92],[.05,.92],[.12,us],[.12,us],[Ws,us],[Ws,us],[Ws,-.6]],d=[[-1,.05],[-1,.05],[-.8,.6],[-.8,.6],[0,1],[0,1],[1,0],[1,0]];for(let f=0;f<=h;f++){const m=e+(n-e)*f/h,M=hc(t,m),x=i.head(m),_=-Math.cos(x),E=Math.sin(x);if(p.forEach(([T,C],P)=>{i.pos(m,u*(M+T),C-(P===0?.5:0),l),r.push(l.x,l.y,l.z);const[S,w]=d[P],L=Math.hypot(S,w);a.push(_*u*S/L,w/L,E*u*S/L),o.push(m,P===0?-.5:C,t.look,P===4||P===5?1:0)}),f<h)for(const T of[0,2,4,6]){const C=f*8+T,P=C+8;u>0?c.push(C,P,C+1,C+1,P,P+1):c.push(C,C+1,P,C+1,P+1,P)}}for(const[f,m]of[[0,e===t.a],[h,n===t.b]])if(m){const M=e+(n-e)*f/h,x=hc(t,M),_=i.head(M),E=r.length/3,T=f?1:-1;for(const[C,P]of[[0,-.5],[0,us],[Ws,us],[Ws,-.5]])i.pos(M,u*(x+C),P,l),r.push(l.x,l.y,l.z),a.push(Math.sin(_)*T,0,Math.cos(_)*T),o.push(M,P,t.look,0);c.push(E,E+1,E+2,E,E+2,E+3,E,E+2,E+1,E,E+3,E+2)}const g=new Te;g.setAttribute("position",new xe(r,3)),g.setAttribute("normal",new xe(a,3)),g.setAttribute("aT",new xe(o,4)),g.setIndex(c);const v=new Pe(g,this.mat);v.castShadow=v.receiveShadow=!0,v.matrixAutoUpdate=!1,v.frustumCulled=!1,v.visible=!1,this.g.add(v),this.seg.push({a:e,b:n,m:v})}static blocks(t){if(t.bl)return t.bl;const e=Math.round(t.w/1.18),n=t.w/e,i=[];for(let r=0;r<3;r++)for(let a=0;a<e+r%2;a++){const o=r%2&&(a===0||a===e);i.push({x:r%2?o?(a?1:-1)*(t.w/2-n/4):(a-e/2)*n:(a-(e-1)/2)*n,y:.27+r*.53,w:o?n/2:n,c:Math.floor(Math.random()*4)})}return t.bl=i}smash(t,e,n,i=1){for(const r of ca.blocks(t)){const a=r.x+t.x-n,o=1/(1+Math.abs(a)*.5);this.bits.push({s:t.s,x:t.x+r.x,y:r.y,w:r.w,c:r.c,vs:e*U(.5,1.1)*(.35+.65*o),vx:a*U(1.5,4)+U(-2,2),vy:U(3,8.5)*(.5+.5*o)*i,r:[0,0,0],w0:[U(-9,9),U(-5,5),U(-9,9)],t:0})}for(;this.bits.length>90;)this.bits.shift()}draw(t,e,n,i){for(const h of this.seg)h.m.visible=h.b>e-25&&h.a<e+420;const r=this.box;r.begin();const a=this._m||=new kt,o=this._l||=new kt,c=this._e||=new sn,l=this._s||=new kt;for(const h of t.walls){if(h.hit||h.s<e-14||h.s>e+260)continue;const u=h.born===void 0?1:ft((t.clock-h.born)/.28),p=u>=1?1:1+2.7*(u-1)**3+1.7*(u-1)**2;i(h.s,h.x,0,0,null,0,1,a);for(const d of ca.blocks(h))o.makeTranslation(-d.x,d.y*p,0).multiply(l.makeScale(d.w*.965,.51*Math.max(.05,p),.62)),r.put(o.premultiply(a),this.col[d.c],this.col[d.c])}for(const h of this.bits){if(n){h.t+=n,h.vy-=21*n,h.s+=h.vs*n,h.x+=h.vx*n,h.y+=h.vy*n;const p=.22;if(h.y<p){h.y=p,h.vy=Math.abs(h.vy)*.42,h.vs*=.62,h.vx*=.7;for(let d=0;d<3;d++)h.w0[d]*=.6}for(let d=0;d<3;d++)h.r[d]+=h.w0[d]*n}const u=ft((2.6-h.t)/.5);i(h.s,h.x,h.y,0,null,0,1,a),o.makeRotationFromEuler(c.set(...h.r)).multiply(l.makeScale(h.w*.96*u+.001,.5*u+.001,.6*u+.001)),r.put(o.premultiply(a),this.col[h.c],this.col[h.c])}this.bits=this.bits.filter(h=>h.t<2.6),r.end()}clear(){this.bits.length=0}dispose(){this.g.removeFromParent();for(const t of this.seg)t.m.geometry.dispose();this.mat.dispose(),this.cm.dispose()}}const ia={punk:"ROOSTER",vex:"VEX",farmer:"OLD TRACTOR",beach:"SUNNY",worker:"FOREMAN",suit:"ACCOUNTANT",sarge:"SARGE",king:"KING KARL",cop:"THE LAW"},uh=Ot/4,dh=Ot-1.4,m1={car_sedan:[4.2,1.9,1.5],car_hatchback:[3.6,1.9,1.5],car_stationwagon:[4.2,1.9,1.5],car_taxi:[4.2,1.9,1.7],car_police:[4.2,1.9,1.7],bus:[9.4,2.7,3.1],lorry:[7.5,2.7,3],plow:[6.2,2.9,1.9],auto:[2.4,1.4,1.8]},g1={steer:0,slide:0,brake:0},v1=["#e8503c","#1f8a94","#ffc83c","#8a4a8c","#fff0d4","#3c6ad0","#f07a90"],x1={kick:.44,swing:.5,punch:.42,throw:.46,ram:.42},ph=21,_1=1.75;class M1{constructor(t,e,n,i,r="normal"){this.lvl=_i[r]?r:"normal",this.L=_i[this.lvl],this.edge=Ef(t),this.walls=[],this.t=t,this.d=t.def,this.on=n||(()=>{}),this.time=0,this.clock=0,this.state="grid",this.r=Uc(Date.now()&65535);const o=Object.keys(Gi).filter(h=>h!=="cop").filter(h=>h!==e);this.bikes=[];const c=[e,...o],l=34;c.forEach((h,u)=>{const p=u===0?6:u>6?7:u-1,d=p>>2;this.bikes.push(this.bike(h,l-3.4-d*7-p%4*.5,(p%4-1.5)*3.8,u,u===0?i:h==="farmer"&&!this.d.snow?"racer":lc[h]))}),this.me=this.bikes[0],this.me.human=1,this.me.weapon=this.d.stick,this.bikes.slice(1).forEach((h,u)=>{h.ai={sk:[1.012,.996,.984,.972,.96,.95,.94][u],lane:U(-7,7),seed:U(0,99),cool:U(2,6),itemT:U(8,20),mean:[.9,.5,.7,.35,.8,.45,1][u]},u%2===0&&(h.weapon=Qt(this.d.sticks))}),this.cars=[],this.shots=[],this.beasts=[],this.layout(),this.storm=0,this.cop=null,this.copAt=t.fin*U(.3,.4),this.next=0,this.finish=[],this.stats={ko:0,near:0,coins:0,best:0,falls:0,walls:0}}bike(t,e,n,i,r){r=Oe[r]?r:lc[t];const a=Oe[r];return{id:t,i,kind:r,V:a,K:1,W:a.hw,N:a.hl,fall:0,big:0,mag:0,slam:0,item2:null,n2:0,roll:0,name:ia[t],s:e,x:n,Y:this.t.H(e),y:0,gv:0,vy:0,air:0,v:0,vx:0,yaw:0,lean:0,steer:0,spin:0,psi:0,r:0,dl:0,Fr:0,loose:0,slip:0,gear:0,rev:0,shift:0,ax:0,ay:0,lv:0,dive:0,dv:0,hv:0,hvv:0,rub:0,tap:0,hp:100,st:"ride",act:null,at:0,side:1,boost:0,slide:0,charge:0,coins:0,item:null,n:0,weapon:null,hurt:0,wob:0,shield:0,inv:0,slow:0,land:0,look:0,place:i+1,last:0,scr:0}}layout(){const t=this.t,e=this.d,n=this.r;this.coins=[],this.crates=[],this.pads=[],this.ramps=(e.ramps||[]).map(([c,l])=>({s:c,x:l*1.15})),this.cones=[];const i=(c,l=26)=>!this.ramps.some(h=>c>h.s-l&&c<h.s+62)&&!(e.cones||[]).some(h=>c>h[0]-12&&c<h[0]+46),r=(c,l,h,u=0)=>this.crates.push({s:c,x:l,k:h,y:u,off:0,born:-1,w:n()*9}),a=["line","duo","zig","line","solo","zig","duo"];let o=Math.floor(n()*3);for(let c=150;c<t.fin-70;c+=185+n()*50){let l=c;for(;!i(l,40);)l+=14;c=l;const h=a[o++%a.length],u=()=>this.prize(1+(n()*2|0),n),p=()=>{const d=u();let g=u();for(;Ce[g].f===Ce[d].f;)g=u();return[d,g]};if(h==="line"){const[d,g]=p();["?",d,g].sort(()=>n()-.5).forEach((f,m)=>r(l,(m-1)*5.8,f))}else if(h==="duo"){const[d,g]=p();r(l,-4.2,d),r(l,4.2,g)}else if(h==="zig"){const d=n()<.5?1:-1;for(let g=0;g<3;g++)r(l+g*22,d*(g%2?1:-1)*4.4,g===1?"?":u())}else r(l,(n()-.5)*10,"giant")}for(let c=330;c<t.fin-160;c+=430+n()*90){let l=c;const h=()=>!i(l,60)||Math.abs(t.curve(l))>1/420||this.crates.some(d=>Math.abs(d.s-l)<34)||(e.beasts||[]).some(d=>Math.abs(d[0]-l)<60)||t.tun&&l>t.tun[0]-30&&l<t.tun[1]+30;let u=0;for(;h()&&u++<26;)l+=9;if(u>26||l>t.fin-120)continue;const p=Qt([-5.4,0,5.4],n);this.walls.push({s:l,x:p,w:4.7}),r(l+15,p,Qt(["nitro","giant","rocket3","?"],n))}for(const c of this.ramps)r(c.s+27,c.x,Qt(["giant","rocket3","nitro","magnet","spring"],n),2.7);for(let c=300;c<t.fin-80;c+=262)i(c,40)&&!this.walls.some(l=>Math.abs(l.s-c)<34)&&this.pads.push({s:c,x:Qt([-5.2,0,5.2],n)});for(let c=110;c<t.fin-40;c+=74+n()*40){const l=(n()-.5)*13,h=ft(l+(n()-.5)*9,-7.8,7.8),u=6;if(!(!i(c)||this.crates.some(p=>Math.abs(p.s-c-12)<22)||this.walls.some(p=>Math.abs(p.s-c-12)<30)))for(let p=0;p<u;p++)this.coins.push({s:c+p*4.4,x:ie(l,h,Je(0,1,p/(u-1))),y:.75,off:0})}for(const c of this.ramps)for(let l=0;l<6;l++){const h=l/5;this.coins.push({s:c.s+10+l*7,x:c.x,y:1.35+3.4*4*h*(1-h)*.8+.5,off:0})}for(const[c,l]of e.cones||[])for(let h=0;h<9;h++)this.cones.push({s:c+h*4,x:l>0?Ot-.3-Math.min(h,5)*.75:-Ot+.3+Math.min(h,5)*.75,vx:0,vs:0,y:0,vy:0,hit:0,rot:0});for(const[c,l,h]of e.beasts||[])for(let u=0;u<h;u++)this.beasts.push({kind:l,s:c+u*5+n()*3,x:(n()-.5)*15,dir:n()<.5?-1:1,v:.9+n()*.8,mode:"Walk",wait:n()*4});for(const c of["coins","crates","pads","ramps","cones"])this[c].sort((l,h)=>l.s-h.s)}prize(t,e=Math.random){const n=Object.entries(Ce);let i=e()*n.reduce((r,[,a])=>r+a.w[t],0);for(const[r,a]of n)if((i-=a.w[t])<0)return r;return"nitro"}rampH(t,e){for(const n of this.ramps){const i=t-n.s;if(i>-3.6&&i<3.6&&Math.abs(e-n.x)<2.65)return i<0?(i+3.6)/3.6*.48:i<2.6?.48+i/2.6*.64:1.12+(i-2.6)*.23}return 0}go(){this.state="race"}step(t,e){if(e||=g1,this.clock+=t,this.state==="grid"){for(const i of this.bikes)i.Y=this.t.H(i.s),i.look=Math.sin(this.clock*.9+i.i*2)*.4;this.rank();return}this.state==="race"&&(this.time+=t),this.storm=Math.max(0,this.storm-t);const n=this.me;for(const i of this.bikes)if(!i.gone){i.last+=t;for(const r of["boost","shield","inv","slow","wob","big","mag"])i[r]=Math.max(0,i[r]-t);if(i.K=ne(i.K,i.big>0?_1:1,7,t),i.W=i.V.hw*i.K,i.N=i.V.hl*i.K,i.roll>0&&(i.roll-=t)<=0&&this.give(i,i.next),i.hurt=ne(i.hurt,0,5,t),i.land=ne(i.land,0,7,t),i.scr=Math.max(0,i.scr-t),i.st==="crash")this.crashing(i,t),i.st!=="crash"&&(f1(i),i.vx=0);else{const r=i.human?i.done?this.auto(i,t):this.human(i,e,t):i.cop?this.police(i,t):this.auto(i,t);this.ride(i,r,t)}i.last>4&&i.hp<100&&(i.hp=Math.min(100,i.hp+t*5))}this.contact(t),this.traffic(t),this.bricks(t),this.pickups(t),this.fly(t),this.animals(t),this.rank(),!this.cop&&this.state==="race"&&n.s>this.copAt&&this.callCop()}rank(){this.bikes.filter(t=>!t.cop).sort((t,e)=>(e.done?1e6-e.done:e.s)-(t.done?1e6-t.done:t.s)).forEach((t,e)=>{t.place=e+1})}human(t,e,n){const i={st:e.steer,slide:e.slide,brake:e.brake};return e.kick&&this.attack(t,"kick",e.dirKick),e.hit&&this.attack(t,t.weapon?"swing":"punch",e.dirKick),e.item&&this.use(t,e.steer),t.look=ne(t.look,-e.steer*.25,6,n),this.help(t,i),i}hold(t){return this.t.curve(t.s+4)*t.v*t.v*(t.human?this.L.push:.05)/t.V.auth}help(t,e){const n=this.L.help;if(!(t.air||t.inv>0||t.big>0)){for(const i of this.beasts){const r=i.s-t.s,a=t.x+t.vx*.2-i.x,o=t.W+1.3;if(i.run!==void 0||r<0||r>t.v*.8||Math.abs(a)>o)continue;const c=i.shy===1?-i.dir:Math.sign(a)||1;e.st*c>-.45&&(e.st=ft(e.st+c*.6*n,-1,1));return}for(const i of this.cars){if(i.fl)continue;const r=i.s-t.s,a=t.v-i.v;if(r<0||a<8||r>a*1.35+i.l)continue;const o=t.x+t.vx*.25-i.x,c=i.w/2+t.W+.35;if(Math.abs(o)>=c)continue;let l=Math.sign(o)||1;Math.abs(i.x+l*c)>Ot+.6&&(l=-l),e.st*l>-.45&&(e.st=ft(e.st+l*.72*n*(1-.4*Math.abs(o)/c),-1,1));return}}}ride(t,e,n){const i=this.t,r=i.curve(t.s),a=t.V,o=(t.ai?t.ai.top:t.cop?t.top:a.top)+Math.min(10,t.coins)*.42+(t.big>0?3:0),c=Math.abs(t.x)>Ot+.25&&!t.air;let l=o*(t.boost>0?1.32:1)*(t.slow>0?.62:1);if(c&&t.boost<=0&&(l*=t.big>0?1:a.off),t.wob>0&&(l*=.86),this.state==="grid"&&(l=0),e.slide&&!t.air&&!t.slide&&Math.abs(e.st)>.22&&t.v>17&&(t.slide=Math.sign(e.st),t.charge=0,t.r+=t.slide*1.5,this.on("slide",t)),t.slide)if(!e.slide||t.v<13||t.wob>.45){const p=t.charge>2.3?3:t.charge>1.35?2:t.charge>.6?1:0;p&&t.wob<=.45&&(t.boost=Math.max(t.boost,[0,.75,1.3,2][p]*a.bst),this.on("boost",t,p)),t.slide=0,t.charge=0,t.loose=1}else{const p=t.charge;t.charge+=n*a.chg*(.55+.75*Math.max(0,e.st*t.slide)),l*=.96;for(const d of[.6,1.35,2.3])p<d&&t.charge>=d&&this.on("charge",t,d)}const h=e.brake||e.slide&&!t.slide&&Math.abs(e.st)<=.22;t.brk=h,l1(t,e,{cv:r,vt:l,off:c,brake:h,min:t.cop?0:8,grip:(c?ie(.62,1,a.off):1)*(this.storm>0&&!t.human?.8:1)*(t.wob>0?.85:1),push:t.human?this.L.push:.05,shake:t.wob>0?Math.sin(this.clock*19+t.i):0},n,this.on),t.x+=t.vx*n,t.s+=t.v*n/Math.max(.6,1-r*t.x),this.sides(t,n);const u=i.H(t.s)+this.rampH(t.s,t.x);if(!t.air){const p=(u-t.Y)/n,d=t.Y+t.gv*n-ph*n*n;t.v>14&&d>u+.015&&t.gv>p+.4?(t.air=.001,t.vy=Math.min(13,t.gv),t.Y=d,t.slide=0,this.on("air",t)):(t.gv=ft(p,-16,16),t.Y=u)}if(t.air&&(t.air+=n,t.vy-=ph*n,t.Y+=t.vy*n,t.Y<=u)){const p=t.vy;t.Y=u,t.gv=i.slope(t.s)*t.v,t.air>.75&&t.human&&!t.done&&(t.boost=Math.max(t.boost,.7),this.on("trick",t,t.air),this.stats.best=Math.max(this.stats.best,t.air)),t.land=ft(-p/11,0,1.4),t.hvv-=t.land*2.6,t.r+=(Math.random()-.5)*t.land*.5,this.on("land",t,t.land),t.air=0,t.slam&&this.slammed(t)}if(t.y=t.Y-i.H(t.s),h1(t,e,n,c),t.yaw=-t.psi,t.steer=ne(t.steer,ft(-(t.dl*2.4+e.st*.25),-1.5,1.5),14,n),t.spin+=(t.v+(t.v<16&&t.ax>6?14:0))/.315*n,t.act){t.at+=n/x1[t.act];const p=t.act==="throw"?.42:.36;!t.hitDone&&t.at>=p&&(t.hitDone=1,t.act==="throw"?this.release(t):this.strike(t)),t.at>=1&&(t.act=null)}!t.done&&t.s>=i.fin&&!t.cop&&(t.done=this.time,t.act="win",t.at=-1e9,this.finish.push(t),this.on("finish",t),t.human&&(this.state="over"))}sides(t,e){const n=Math.sign(t.x)||1,i=this.edge.at(t.s,n)-t.W*.96;if(t.tap=Math.max(0,t.tap-e),t.rub=0,Math.abs(t.x)<=i)return;const r=t.vx*n,a=t.human?this.L:_i.normal,o=t.human?a.wall:.6,c=this.edge.solid(t.s,n);if(t.x=n*i,t.rub=c?1:.6,r>1.2){const l=ft((r-1.2)/12);t.vx=-n*(.8+r*(t.V.two?.22:.32)),t.r-=n*l*2.2,t.psi*n>0&&(t.psi*=.35),t.v*=1-(.02+.2*l)*o,l>.5&&(t.slide=0),t.tap<=0&&(t.tap=.35,this.on("wall",t,n,l),l>.28&&t.inv<=0&&!(t.big>0)&&this.harm(t,l*13*(t.human?a.wall:.5),null,"edge"))}else t.vx=Math.min(0,r)*n,t.psi*n>0&&(t.psi*=Math.exp(-9*e)),t.v*=1-.12*o*e*(t.v>20?1:0)}bricks(t){for(const e of this.walls){if(e.hit){e.hit+=t;continue}e.t!==void 0&&(e.t+=t);for(const n of this.bikes)if(!(n.st!=="ride"||n.gone||e.by===n&&e.t<1.2||Math.abs(n.s-e.s)>n.N+.35||Math.abs(n.x-e.x)>e.w/2+n.W-.2||n.y>1.35)){this.breakWall(e,n);break}if(!e.hit){for(const n of this.cars)if(!n.fl&&Math.abs(n.s-e.s)<n.l/2+.3&&Math.abs(n.x-e.x)<e.w/2+n.w/2){this.breakWall(e,null,n);break}}}this.walls=this.walls.filter(e=>!(e.hit>3)&&!(e.by&&e.s<this.me.s-160&&e.t>25))}breakWall(t,e,n){if(t.hit=.001,!e){this.on("bricks",{s:t.s,x:t.x,v:n?.v||6},t,0);return}const i=e.big>0||e.boost>0||e.V.big||e.shield>0||e.act==="ram"||e.inv>0;if(this.on("bricks",e,t,i),t.by&&t.by!==e&&!(e.big>0)){if(e.shield>0){e.shield=0,this.on("block",e);return}e.v*=.55,this.hit(e,t.by,"wall",Math.sign(e.x-t.x)||1);return}if(i){e.v*=.97,e.human&&this.stats.walls++;return}e.v*=e.human?this.L.brick:.7,e.wob=Math.max(e.wob,.3),this.harm(e,e.human?9*this.L.hurt:4,null,"edge"),e.human&&this.stats.walls++}near(t,e=6,n=0){let i=null,r=1e9;for(const a of this.bikes){if(a===t||a.st!=="ride"||a.gone||a.done)continue;const o=a.s-t.s,c=a.x-t.x;if(Math.abs(o)>e||Math.abs(c)>3.6+t.W+a.W||n&&Math.sign(c)!==n)continue;const l=Math.abs(o)+Math.abs(c)*.6;l<r&&(r=l,i=a)}return i}attack(t,e,n){if(t.act||t.st!=="ride"||t.done)return;e==="kick"&&!t.V.two&&(e="ram");const i=this.near(t,5);t.side=i?i.x>t.x?-1:1:n?-n:-(Math.sign(t.vx)||1),t.act=e,t.at=0,t.hitDone=0,t.aim=i,e==="ram"&&(t.vx+=-t.side*11,t.r-=t.side*.9,t.slide=0),this.on(e,t)}strike(t){const e=-t.side,n=(t.act==="kick"?2.75:t.act==="swing"?3.1:t.act==="ram"?1.9:2.4)+t.W-.42;let i=0;for(const r of this.bikes){if(r===t||r.st!=="ride"||r.done||r.gone)continue;const a=r.s-t.s,o=(r.x-t.x)*e;Math.abs(a)<.8+t.N+r.N&&o>-.3&&o<n+r.W-.42&&Math.abs(r.Y-t.Y)<1.8&&(this.hit(r,t,t.act,e),i++)}if(!i){for(const r of this.cars)if(!r.fl&&Math.abs(r.s-t.s)<r.l/2+1&&Math.abs(r.x-t.x)<r.w/2+2){t.act==="ram"&&t.V.big&&r.w<2.5&&this.fling(r,t),this.on("clang",t);break}}}hit(t,e,n,i){if(t.inv>0||t.big>0)return;if(t.shield>0){t.shield=0,this.on("block",t);return}const r=t.V.mass,a=["rocket","herd","shock","squash"].includes(n),o=({kick:17,ram:17*Math.sqrt(e?.V.mass||1),swing:27,punch:13,throw:24,crackers:45,wall:34,rocket:100,herd:100,shock:100,squash:100}[n]||15)*(a?1:t.V.hurt)*(e?.human?1:.55)*(t.human?a?1:this.L.hurt:1),c=({kick:10.5,ram:11,swing:5.5,punch:4,throw:3}[n]||6)/r**.7;t.hurt=i,t.wob=Math.max(t.wob,n==="kick"||n==="ram"?.75:.55),t.vx+=i*c,t.r+=i*c*.1*(Math.random()-.3),t.v*=.95,t.last=0,t.slide&&(t.slide=0),t.cop&&e?.human&&(t.mad=1),t.ai&&e?.human&&(t.ai.cool=Math.min(t.ai.cool,.7),t.ai.grudge=6),this.on("hit",t,e,n),e?.human&&t.weapon&&!t.cop&&n!=="throw"&&Math.random()<.4&&(e.weapon=t.weapon,t.weapon=null,this.on("steal",e,e.weapon)),this.harm(t,o,e,n)}harm(t,e,n,i){t.big>0||(t.hp-=e,t.last=0,t.hp<=0&&this.crash(t,n,i||"worn"))}crash(t,e,n){if(t.st!=="ride"||t.done||t.inv>0||t.big>0)return;if(t.shield>0&&n!=="rocket"){t.shield=0,t.inv=1,this.on("block",t);return}t.st="crash",t.act=null,t.slide=0,t.boost=0;const i=ft(t.v*.62,7,32),r=Math.sign(t.vx)||1;t.c={t:0,roll:0,oq:0,dir:0,pt:0,T:.85+i*.013,s0:t.s,x0:t.x,D:i,x1:ft(t.x+U(-2.2,2.2),-Ot,Ot),h:U(1.3,2.2),bs0:t.s,bD:ft(i+U(-4.5,1.5),3,32),bx1:ft(t.x+U(-2,2)+t.vx*.3,-Ot,Ot),ph:0,sp:U(8,12),by:t.yaw,sd:r},t.rs=t.s,t.rx=t.x,t.ry=0,t.slam=0,t.V.two||Object.assign(t.c,{spin:1,T:1.15,D:ft(t.v*.55,6,24),flip:["oncoming","car","rocket","herd","shock","squash","cow","elk"].includes(n)&&!t.V.big?1:0,wait:0}),t.human&&this.stats.falls++,e?.human&&!t.human&&(this.stats.ko++,e.coins+=t.cop?5:2),this.on("crash",t,e,n),t.coins&&(t.coins=Math.max(0,t.coins-3))}spinout(t,e){const n=t.c;n.t+=e;const i=ft(n.t/n.T),r=1-(1-i)**2;t.s=n.s0+n.D*r,t.x=ft(ie(n.x0,n.x0+n.sd*1.6,r),-Ot-1,Ot+1),t.rs=t.s,t.rx=t.x,t.Y=this.t.H(t.s)+(n.flip?4*i*(1-i)*1.9:0),t.y=t.Y-this.t.H(t.s),t.v=n.D*2*(1-i)/n.T+6*i,t.vx=0,t.air=0,t.gv=0,t.lean=0,t.fall=n.flip?Je(0,1,i)*6.2832*n.sd:0,t.yaw=n.by*(1-i)+(n.flip?.5*Math.sin(i*3.14):Je(0,1,Math.min(1,i*1.08))*12.566)*n.sd,n.oq<1&&i>.86&&(n.oq=1,n.flip&&this.on("thump",t)),i>=1&&(n.wait-=e)<=0&&(t.st="ride",t.c=null,t.fall=0,t.yaw=0,t.v=14,t.hp=100,t.inv=2.4,t.boost=t.human?.5:0,t.land=n.flip?.8:0,this.on("mount",t))}crashing(t,e){if(t.c.spin)return this.spinout(t,e);const n=t.c;n.t+=e;const i=ft(n.t/n.T),r=1-(1-i)**2;if(n.ph===0){t.rs=n.s0+n.D*r,t.rx=ie(n.x0,n.x1,r);const c=i*2.6;t.ry=c<1?n.h*4*c*(1-c)+.5*(1-c):c<1.8?n.h*.28*4*(c-1)/.8*(1-(c-1)/.8):0,n.oq<1&&c>=1&&this.on("thump",t),n.oq=c,n.roll=n.sp*(i-i*i*.5)*1.55,i>=1&&(n.ph=1,n.pt=0)}const a=ft(n.t/(n.T*1.1)),o=1-(1-a)**2;if(t.s=n.bs0+n.bD*o,t.x=ie(n.x0,n.bx1,o),t.Y=this.t.H(t.s),t.y=0,t.v=n.bD*2*(1-a)/n.T,t.fall=ft(n.t*5)*1.32*n.sd,t.yaw=n.by+o*2.6*n.sd,t.air=0,t.vx=0,n.ph===1)n.pt+=e,n.pt>(t.human?.3:.5)&&(n.ph=2);else if(n.ph===2){const c=t.s-.2-t.rs,l=t.x+.75*(t.rx>t.x?1:-1)-t.rx,h=Math.hypot(c,l),u=11;n.dir=Math.atan2(-l,c),h<.35||n.t>n.T+2.6?(n.ph=3,n.pt=0):(t.rs+=c/h*Math.min(h,u*e),t.rx+=l/h*Math.min(h,u*e))}else if(n.ph===3){n.pt+=e;const c=ft(n.pt/.28);t.fall*=1-c,t.yaw=ie(t.yaw,0,c),c>=1&&(t.st="ride",t.c=null,t.fall=0,t.v=11,t.hp=100,t.inv=2.4,t.boost=t.human?.5:0,t.gv=0,this.on("mount",t))}}auto(t,e){const n=t.ai||(t.ai={sk:1,lane:0,seed:3,cool:99,itemT:99,mean:0}),i=this.me,r=t.s-i.s;n.top=52.4*n.sk*(t.human?1:this.L.rival)*(r>0?1-ft((r-25)/260)*this.L.lead:1+ft((-r-6)/130)*this.L.chase)*(this.storm>0&&!t.human?.6:1),t.done&&(n.top=24,n.lane=t.i*2-7),n.cool-=e*this.L.mean,n.itemT-=e*this.L.mean,n.grudge&&(n.grudge=Math.max(0,n.grudge-e));let a=n.lane+(mf(this.clock*.16+n.seed)-.5)*7;const o=this.t.curve(t.s+25);a+=ft(o*260,-2.6,2.6);const c=!t.done&&n.cool<.8?this.near(t,7):null;if(c&&(c.human||n.mean>.6)){const u=c.x-t.x;Math.abs(c.s-t.s)<6&&(a=c.x-Math.sign(u||1)*(.9+t.W+c.W),n.top*=c.s>t.s?1.05:.96,n.cool<=0&&Math.abs(u)<1.76+t.W+c.W&&Math.abs(c.s-t.s)<2.3&&(this.attack(t,t.weapon&&Math.random()<.6?"swing":Math.random()<.6?"kick":"punch"),n.cool=U(1.6,4.2)/(.6+n.mean)*(n.grudge?.6:1)))}if(a=this.avoid(t,ft(a,-dh,dh)),n.itemT<0&&!t.done){n.itemT=U(11,24);const u=n.got;if(n.got=null,u)t.item=u,t.n=1,this.use(t,0),t.item=null;else{const p=this.bikes.find(d=>d.st==="ride"&&!d.done&&d!==t&&d.s>t.s+8&&d.s<t.s+60);Math.random()<.22||!p?r>0&&r<60?this.drop(t):t.place>3&&(t.boost=1.3,this.on("boost",t,1)):(t.item="throw",t.n=1,this.use(t,0))}}const l=ft((a-t.x)*.32-t.vx*.055+this.hold(t),-1,1),h=Math.abs(o)>1/175&&!t.done&&t.v>30;return t.look=ne(t.look,c?c.x>t.x?-.9:.9:0,6,e),{st:l,slide:h&&Math.sign(l)===Math.sign(o)||t.slide&&h?1:0,brake:0}}avoid(t,e){let n=e;const i=t.v*1.7;if(t.big>0)return n;for(const r of this.cars){if(r.fl)continue;const a=r.s-t.s,o=t.v-r.v;if(a<-r.l/2-1.5||a>Math.max(16,o*1.75))continue;const c=r.w/2+t.W+.63;if(Math.abs(n-r.x)<c||Math.abs(t.x-r.x)<c&&a<18){const l=r.x-c-.2,h=r.x+c+.2;n=Math.abs(t.x-l)<Math.abs(t.x-h)&&l>-Ot+.3||h>Ot-.3?l:h}}for(const r of this.walls){if(r.hit||r.by===t||r.by&&(t.i+(r.n||0))%2)continue;const a=r.s-t.s,o=r.w/2+t.W+.4;if(a<0||a>(r.by?24:i)||Math.abs(n-r.x)>=o)continue;const c=r.x-o-.2,l=r.x+o+.2;n=Math.abs(t.x-c)<Math.abs(t.x-l)&&c>-Ot+.3||l>Ot-.3?c:l}for(const r of this.beasts){const a=r.s-t.s;a>-1&&a<i&&Math.abs(n-r.x)<1.9&&(n=r.x+(t.x>r.x?2.1:-2.1))}for(const r of this.shots)if(r.k==="banana"){const a=r.s-t.s;a>0&&a<22&&Math.abs(n-r.x)<1&&t.i%3&&(n+=1.7)}for(const r of this.cones){if(r.hit)continue;const a=r.s-t.s;a>0&&a<26&&Math.abs(n-r.x)<1&&(n=r.x+(r.x>0?-1.4:1.4))}return ft(n,-Ot+.4,Ot-.4)}callCop(){const t=this.cop=this.bike("cop",this.me.s-60,-this.me.x*.5,8);t.cop=1,t.v=this.me.v,t.top=52,t.cool=2,t.left=34*(.6+.4*this.L.cop),t.weapon="lathi",t.Y=this.t.H(t.s),this.bikes.push(t),this.on("cop",t)}police(t,e){const n=this.me,i=n.s-t.s;t.left-=e,t.cool-=e;const r=t.left<0||n.done;if(t.top=r?34:ft(47+i*.55,34,60),r&&i>70)return t.gone=1,{st:0};!r&&n.st==="crash"&&Math.abs(i)<14&&(n.c.ph>0||n.c.spin&&n.c.t>.5)&&!this.busted&&(this.busted=1,n.c.spin?n.c.wait=1.4:(n.c.t-=1.2,n.c.pt=-2.2,n.c.ph=1),n.coins=Math.max(0,n.coins-5),t.left=1,this.on("busted",n));let a=n.x+(t.x>n.x?1:-1)*(1+t.W+n.W);return n.st==="crash"&&(t.top=Math.max(6,i*1.2)),Math.abs(i)<2.4&&t.cool<=0&&n.st==="ride"&&!r&&(this.attack(t,"swing"),t.cool=U(2,3.4)/this.L.cop),a=this.avoid(t,a),t.look=ft((t.x-n.x)*.4,-.9,.9),{st:ft((a-t.x)*.32-t.vx*.055+this.hold(t),-1,1),slide:0,brake:0}}contact(t){const e=this.bikes;for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){const r=e[n],a=e[i];if(r.st!=="ride"||a.st!=="ride"||r.gone||a.gone)continue;const o=a.s-r.s,c=a.x-r.x,l=r.N+a.N,h=r.W+a.W+.1;if(Math.abs(o)<l&&Math.abs(c)<h&&Math.abs(r.Y-a.Y)<1.2){const u=Math.sign(c)||1;if(r.big>0!=a.big>0){const M=r.big>0?r:a,x=M===r?a:r;if(!x.inv&&!x.done){this.hit(x,M,"squash",M===r?u:-u);continue}}const p=r.V.mass*r.K**3,d=a.V.mass*a.K**3,g=d/(p+d),v=1-g,f=Math.min(h-Math.abs(c),t*9);r.x-=u*f*g,a.x+=u*f*v;const m=(r.vx-a.vx)*u;if(m>0){r.vx-=u*m*1.1*g,a.vx+=u*m*1.1*v;const M=-u*o*Math.min(m,9)*.11;if(r.r+=M*g/r.V.h.k2**.5,a.r+=M*v/a.V.h.k2**.5,m>5){const[x,_]=p<d?[r,a]:[a,r];Math.max(p,d)>Math.min(p,d)*1.6&&x.wob<=0&&x.scr<=0&&(x.wob=.35,x.scr=1,(!x.human||!_.ai)&&this.harm(x,6,_,"ram")),(r.human||a.human)&&this.on("bump",r,a)}}if(Math.abs(o)>l*.65){const M=o>0?r:a,x=o>0?a:r;M.v>x.v&&(M.v=ie(M.v,x.v,.12))}}}}traffic(t){const e=this.me,n=this.d.drive==="right"?1:-1,i=this.t.fin-40,r=this.d.id==="breck"?["car_sedan","car_hatchback","car_stationwagon","car_sedan","bus","plow","car_taxi","car_stationwagon"]:["auto","auto","auto","bus","lorry","car_hatchback","auto","car_sedan","lorry"];if(this.next-=t,this.cars.length<this.L.cars&&this.next<=0&&e.s>130){this.next=U(1.2,2.5)*this.L.gap;const a=Math.random()<.66?1:-1,o=e.s+(a>0?U(150,420):U(360,470)),c=Math.random()<.45?uh:uh*3,l=n*a*c;if(o<i&&!this.cars.some(h=>Math.abs(h.s-o)<46)&&!this.ramps.some(h=>Math.abs(h.s-o)<30&&Math.abs(h.x-l)<4)){const h=Qt(r),[u,p,d]=m1[h];this.cars.push({k:h,s:o,x:l,x0:l,v:a*(h==="auto"?U(13,17):h==="plow"?12:U(15,20)),dir:a,l:u,w:p,h:d,a:Qt(v1),b:"#fff0d4",wob:U(0,9),hit:0,sh:0})}}for(const a of this.cars){if(a.fl){a.fl+=t,a.s+=a.fv*t,a.x+=a.fx*t,a.fy-=22*t,a.y=Math.max(0,a.y+a.fy*t),a.y||(a.fy=Math.abs(a.fy)*.38,a.fv*=.82,a.fx*=.8),a.r1+=a.w1*t,a.r2+=a.w2*t;continue}a.s+=a.v*t,a.x=a.x0+Math.sin(this.clock*.7+a.wob)*(a.k==="auto"?.45:.12),a.sh=ne(a.sh,0,6,t);for(const o of this.cars)o!==a&&o.dir===a.dir&&Math.abs(o.x0-a.x0)<1&&(o.s-a.s)*a.dir>0&&Math.abs(o.s-a.s)<13&&(a.v=ie(a.v,o.v,.05));for(const o of this.walls)if(!o.hit&&Math.abs(o.x-a.x0)<o.w/2+a.w/2+.5&&Math.abs(o.s-a.s)<50&&(o.s-a.s)*a.dir>-4){const c=o.w/2+a.w/2+.9,l=o.x-c,h=o.x+c;a.x0=ne(a.x0,Math.abs(a.x0-l)<Math.abs(a.x0-h)&&l>-Ot+1||h>Ot-1?l:h,2.4,t)}for(const o of this.ramps)Math.abs(o.x-a.x0)<4.2&&Math.abs(o.s-a.s)<46&&(o.s-a.s)*a.dir>-6&&(a.x0=ne(a.x0,Math.sign(a.x0)*(Math.abs(o.x)>4&&o.x*a.x0>0?1.2:8.2),2.2,t));for(const o of this.bikes){if(o.st!=="ride"||o.gone)continue;const c=o.s-a.s,l=o.x-a.x,h=a.l/2+o.N-.1,u=a.w/2+o.W-.2;if(Math.abs(c)<h&&Math.abs(l)<u&&o.y<a.h){const p=u-Math.abs(l),d=h-Math.abs(c),g=Math.abs(o.v-a.v),v=p<(o.human?1:.7)&&p/Math.max(6,Math.abs(o.vx))<d/g+.12,f=Math.sign(l)||1;if(o.big>0){this.fling(a,o);break}if(o.inv>0||v)o.x=a.x+f*u,o.inv<=0&&(o.vx=f*4.5,o.r+=f*Math.sign(-c||1)*.7,o.v*=.97,o.scr<=0&&(o.scr=.5,this.on("scrape",o,-f),this.harm(o,o.human?7*this.L.hurt:3),a.sh=1));else if(g>12&&o.V.big&&a.w<2.5){this.fling(a,o),o.v*=.72,this.harm(o,16);break}else g>12?(a.sh=1.6,this.crash(o,null,a.dir<0?"oncoming":"car"),this.on("smash",o,a)):(o.v=Math.max(4,a.v*.85),o.s=a.s+Math.sign(c)*h,o.scr<=0&&(o.scr=.5,this.on("scrape",o,f)))}else o.human&&!a.nm&&!o.done&&Math.abs(c)<h&&Math.abs(l)<u+.75&&Math.abs(o.v-a.v)>24?(a.nm=1,this.stats.near++,o.boost=Math.max(o.boost,.45),this.on("near",o,a)):o.human&&!a.honk&&a.dir<0&&c<0&&c>-75&&Math.abs(l)<1.6&&(a.honk=1,this.on("honk",a))}}this.cars=this.cars.filter(a=>a.s>e.s-45&&a.s<e.s+520&&a.s>20&&!(a.fl>2.4))}fling(t,e){const n=Math.sign(t.x-e.x)||1;Object.assign(t,{fl:.001,y:0,fv:ft(e.v*.75,8,36),fx:n*U(7,12),fy:U(6,9),r1:0,r2:0,w1:U(-3,3),w2:-n*U(3,5.5)}),this.on("fling",e,t)}pickups(t){const e=this.me;for(const n of this.crates){if(n.off>0){n.off-=t,n.off<=0&&(n.born=this.clock);continue}n.born<0&&n.s-e.s<150&&(n.born=this.clock);for(const i of this.bikes)if(!i.cop&&i.st==="ride"&&!i.done&&Math.abs(i.s-n.s)<1.7&&Math.abs(i.x-n.x)<1.1+i.W&&i.y<n.y+2&&i.y>n.y-1.7){if(n.off=6,i.human)this.on("crate",i,n),i.item2||i.item&&i.roll>0?(i.coins=Math.min(99,i.coins+3),this.stats.coins+=3,this.on("spare",i,n)):n.k==="?"?(i.next=this.prize(ft((i.place<=2?0:i.place<=5?1:2)+(i.V.luck?1:0)+this.L.luck,0,2)),i.roll=.75,this.on("roll",i)):this.give(i,n.k);else if(i.ai){i.ai.itemT=Math.min(i.ai.itemT,U(1,5));const r=n.k==="?"?this.prize(1):n.k;i.ai.got=["nitro","shield","giant","spring","banana","crackers","rocket","wall"].includes(r)?r:null}break}}for(const n of this.coins)!n.off&&Math.abs(e.s-n.s)<1.9&&Math.abs(e.x-n.x)<.85+e.W&&Math.abs(e.y+.7-n.y)<1.6*e.K&&e.st==="ride"&&(n.off=1,e.coins=Math.min(99,e.coins+1),this.stats.coins++,this.on("coin",e,n));if(e.mag>0)for(const n of this.coins){const i=n.s-e.s;if(n.off||i<-2||i>34)continue;const r=1-Math.exp(-6.5*t);n.x+=(e.x-n.x)*r,n.y+=(e.y+.8-n.y)*r}for(const n of this.pads)for(const i of this.bikes)i.st==="ride"&&!i.air&&Math.abs(i.s-n.s)<3.2&&Math.abs(i.x-n.x)<1.3+i.W&&i.boost<.9&&(i.boost=1.25,i.human&&this.on("pad",i));for(const n of this.cones){if(n.hit){n.hit<3&&(n.hit+=t,n.s+=n.vs*t,n.x+=n.vx*t,n.vy-=20*t,n.y=Math.max(0,n.y+n.vy*t),n.y<=0&&(n.vy*=-.4,n.vs*=.8,n.vx*=.8),n.rot+=t*n.vs*.5);continue}for(const i of this.bikes)i.st==="ride"&&i.y<.8&&Math.abs(i.s-n.s)<1.2&&Math.abs(i.x-n.x)<.2+i.W&&(n.hit=.01,n.vs=i.v*.8,n.vx=U(-4,4),n.vy=5,i.big>0||(i.v*=.97),i.human&&this.on("cone",i))}}give(t,e){t.roll=0;const n=e==="throw"||e==="rocket3"?3:1;t.item?(t.item2=e,t.n2=n):(t.item=e,t.n=n),this.on("item",t,e)}spend(t){--t.n>0||(t.item=t.item2,t.n=t.n2,t.item2=null,t.n2=0)}use(t,e=0){if(!t.item||t.st!=="ride"||t.done)return;const n=t.item;if(n==="throw"){if(t.act)return;t.side=-1,t.act="throw",t.at=0,t.hitDone=0,this.on("throw",t),this.spend(t);return}if(this.spend(t),this.on("use",t,n),(n==="rocket"||n==="rocket3")&&this.shots.push({k:"rocket",by:t,s:t.s+t.N+.6,x:t.x,y:t.y+1,v:t.v+34,t:0,tgt:this.ahead(t)}),n==="banana"&&this.drop(t),n==="wall"&&this.walls.push({s:t.s-t.N-3,x:ft(t.x,-Ot+2.6,Ot-2.6),w:5.9,by:t,t:0,n:this.walls.length,born:this.clock}),n==="shield"&&(t.shield=9),n==="nitro"&&(t.boost=2.6*t.V.bst,this.on("boost",t,3)),n==="drink"&&(t.hp=100,t.boost=Math.max(t.boost,1.4),t.inv=Math.max(t.inv,1.2)),n==="storm"){this.storm=6,this.stormBy=t;for(const i of this.bikes)i!==t&&i.st==="ride"&&!i.gone&&!i.done&&Math.abs(i.s-t.s)<160&&(i.wob=Math.max(i.wob,.6),i.v*=.82,this.on("bolt",i))}if(n==="giant"&&(t.big=t.human?7:4.5,t.wob=0),n==="magnet"&&(t.mag=9),n==="spring"&&(t.vy=13,t.Y+=.1,t.air=.001,t.slide=0,t.slam=1,this.on("air",t)),n==="crackers"){const i=this.bikes.some(a=>a!==t&&!a.gone&&a.st==="ride"&&t.s-a.s>1&&t.s-a.s<45),r=i?-1:1;for(let a=0;a<6;a++)this.shots.push({k:"cracker",by:t,s:t.s+(r<0?-3-a*2.6:26+a*4.5),x:ft(t.x+(a%2?1:-1)*.7,-Ot,Ot),y:0,v:r<0?0:t.v*.55,t:0,T:.45+a*.16,rot:U(0,6)})}if(n==="herd")for(let i=0;i<6;i++)this.beasts.push({kind:this.d.herd,s:t.s+9+i%3*4.2+U(0,2),x:ft(t.x+(i-2.5)*2.1,-8.6,8.6),dir:0,v:60,mode:"Gallop",run:5.5,by:t})}slammed(t){t.slam=0,this.on("slam",t);for(const e of this.bikes)e!==t&&e.st==="ride"&&!e.done&&!e.gone&&Math.abs(e.s-t.s)<13&&Math.abs(e.x-t.x)<9&&e.y<1&&this.hit(e,t,"shock",Math.sign(e.x-t.x)||1);for(const e of this.cars)!e.fl&&Math.abs(e.s-t.s)<12&&Math.abs(e.x-t.x)<8&&this.fling(e,t);t.v=Math.max(t.v,30),t.inv=Math.max(t.inv,.6)}drop(t){this.shots.push({k:"banana",by:t,s:t.s-2,x:t.x,y:0,v:0,t:0}),this.on("drop",t)}ahead(t,e=150){let n=null,i=e;for(const r of this.bikes){const a=r.s-t.s;r!==t&&r.st==="ride"&&!r.done&&!r.gone&&a>2&&a<i&&(i=a,n=r)}return n}release(t){const e=this.ahead(t,75),n=e?e.s-t.s:30,i=ft(n/34,.25,1.25),r=(e?e.v:t.v)+(n-1)/i;this.shots.push({k:"throw",by:t,s:t.s+1,x:t.x+.3,y:t.y+1.75,v:r,vx:e?(e.x+e.vx*i*.5-t.x)/i:t.vx*.4,vy:9*i-.75/i,t:0,tgt:e,rot:0}),this.on("thrown",t)}fly(t){for(const e of this.shots){if(e.t+=t,e.k==="cracker"){if(e.s+=e.v*t*Math.max(0,1-e.t/e.T),e.t>e.T){e.dead=1,this.on("pop",e);for(const n of this.bikes)n!==e.by&&n.st==="ride"&&!n.done&&!n.gone&&n.y<1.5&&Math.abs(n.s-e.s)<3.4&&Math.abs(n.x-e.x)<2.2&&this.hit(n,e.by,"crackers",Math.sign(n.x-e.x)||1)}continue}if(e.k==="banana"){e.t>40&&(e.dead=1);for(const n of this.bikes)if(n.st==="ride"&&n.y<.7&&(n!==e.by||e.t>1.2)&&Math.abs(n.s-e.s)<1.3&&Math.abs(n.x-e.x)<.38+n.W){if(e.dead=1,n.big>0){this.on("splat",e);break}this.on("slip",n),n.inv<=0&&this.crash(n,e.by===n?null:e.by,"banana");break}continue}e.k==="throw"?(e.vy-=18*t,e.y+=e.vy*t,e.tgt?.st==="ride"&&(e.x=ne(e.x,e.tgt.x,3,t)),e.x+=(e.vx||0)*t,e.rot+=t*14,e.y<0&&(e.dead=1,this.on("splat",e))):(e.tgt&&e.tgt.st==="ride"&&(e.x=ne(e.x,e.tgt.x,5,t),e.v=Math.max(e.v,e.tgt.v+26)),e.y=ne(e.y,.95,3,t),(e.t>6||Math.abs(e.x)>Ot+5)&&(e.dead=1,this.on("boom",e))),e.s+=e.v*t;for(const n of this.bikes)e.dead||n===e.by||n.st!=="ride"||n.done||n.gone||Math.abs(n.s-e.s)<.55+n.N+Math.abs(e.v-n.v)*t&&Math.abs(n.x-e.x)<.53+n.W&&Math.abs(n.y+.9-e.y)<1.3*n.K&&(e.dead=1,this.on(e.k==="rocket"?"boom":"splat",e),this.hit(n,e.by,e.k,Math.sign(n.x-e.x)||1));for(const n of this.cars)!e.dead&&!n.fl&&e.t>.15&&Math.abs(n.s-e.s)<n.l/2&&Math.abs(n.x-e.x)<n.w/2&&e.y<n.h&&(e.dead=1,n.sh=1.5,this.on(e.k==="rocket"?"boom":"splat",e),e.k==="rocket"&&this.fling(n,e));if(e.k==="rocket")for(const n of this.walls)!e.dead&&!n.hit&&n.by!==e.by&&Math.abs(n.s-e.s)<.8&&Math.abs(n.x-e.x)<n.w/2&&(e.dead=1,this.on("boom",e),n.hit=.001,this.on("bricks",{s:n.s,x:e.x,v:24},n,1))}this.shots=this.shots.filter(e=>!e.dead)}animals(t){for(const e of this.beasts){if(e.run!==void 0){e.run-=t,e.s+=e.v*t,e.run<0&&(e.dead=1);for(const i of this.bikes)i!==e.by&&i.st==="ride"&&i.inv<=0&&!i.done&&Math.abs(i.s-e.s)<1.05+i.N&&Math.abs(i.x-e.x)<.7+i.W&&this.hit(i,e.by,"herd",Math.sign(i.x-e.x)||1);continue}if(Math.abs(e.s-this.me.s)>260)continue;const n=e.s-this.me.s;if(n>0&&n<42&&!e.shy){e.shy=1;const i=e.x-this.me.x;e.dir=Math.abs(i)<.3?e.dir:Math.sign(i),e.wait=0}e.shy===1?(e.mode="Gallop",e.x+=e.dir*5.2*t,(Math.abs(e.x)>Ot+2.4||n<-6)&&(e.shy=2,e.wait=5,e.dir*=-1)):e.wait>0?(e.wait-=t,e.mode="Idle"):(e.mode="Walk",e.x+=e.dir*e.v*t,Math.abs(e.x)>Ot+1&&(e.dir=-Math.sign(e.x),e.wait=U(1,5)));for(const i of this.bikes)i.st==="ride"&&i.inv<=0&&!(i.big>0)&&i.y<1.5&&Math.abs(i.s-e.s)<.4+i.N&&Math.abs(i.x-e.x)<.85+i.W&&(this.on("moo",i,e),this.crash(i,null,e.kind))}this.beasts=this.beasts.filter(e=>!e.dead)}}const y1=["rocket","rocket3","snowball","coconut","crackers","elk","cow","storm","shield","wallS","wallB","banana","drink","nitro","giant","spring","magnet","?"],S1=["ROCKET","3 ROCKETS","3 SNOWBALLS","3 COCONUTS","FIRECRACKERS","ELK STAMPEDE","COW STAMPEDE","WHITEOUT","POWER CUT","BUBBLE","SNOW WALL","BRICK WALL","BANANA","HOT COCOA","FILTER KAAPI","NITRO","GIANT","BIG SPRING","COIN MAGNET","SURPRISE"],mh=1536,gh=1440,w1=s=>[s%6*256,Math.floor(s/6)*256,256,256],b1=s=>[s%3*512,768+Math.floor(s/3)*96,512,96],Tf=([s,t,e,n])=>[(s+1)/mh,1-(t+n-1)/gh,(s+e-1)/mh,1-(t+1)/gh],Af=(s,t)=>s==="throw"?t.throw:s==="herd"?t.herd:s==="wall"?t.snow?"wallS":"wallB":s,E1=s=>Tf(w1(y1.indexOf(s))),T1=s=>Tf(b1(S1.indexOf(s))),Ae=(s,t="",e)=>{const n=document.createElement("div");return n.className=s,n.innerHTML=t,e?.append(n),n},A1=s=>s+`<i>${["","ST","ND","RD"][s]||"TH"}</i>`,fc=s=>`${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,"0")}`,me=(s,t="")=>`<svg viewBox="0 0 64 64" ${t}><g stroke="#241a38" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="none">${s}</g></svg>`,$n={kick:me('<path fill="#fff4dc" d="M9 13l14-5 9 17 17 6c6 2 8 7 6 12l-2 5-24-3-7-9z"/><path fill="#e8503c" d="M24 45l29 3-2 6-28-3z"/>'),snowball:me('<circle cx="32" cy="34" r="19" fill="#fff8ec"/><path d="M20 38c4 7 12 10 20 7" stroke="#b9a6cf"/><path d="M6 22h9M4 32h6" stroke="#fff4dc"/>'),coconut:me('<circle cx="32" cy="34" r="19" fill="#9a5c34"/><path fill="#6a3a24" d="M26 28h.1M36 26h.1M33 35h.1" stroke-width="6"/><path d="M20 40c5 6 12 8 19 5" stroke="#6a3a24"/>'),hockey:me('<path d="M50 8L27 44c-2 4-6 6-10 6h-7" stroke="#241a38" stroke-width="13"/><path d="M50 8L27 44c-2 4-6 6-10 6h-7" stroke="#ffc83c" stroke-width="6.5"/>'),cricketbat:me('<path fill="#f0cf94" d="M40 20l7 7-24 27c-2 2-5 2-7 0l-3-3c-2-2-2-5 0-7z"/><path d="M44 23L55 10" stroke-width="10"/><path d="M44 23L55 10" stroke="#e8503c" stroke-width="4"/>'),lathi:me('<path d="M10 54L54 10" stroke-width="11"/><path d="M10 54L54 10" stroke="#f0cf94" stroke-width="5"/>'),ski:me('<path d="M12 56L48 12c3-4 7-3 9 0" stroke-width="12"/><path d="M12 56L48 12c3-4 7-3 9 0" stroke="#38b0b0" stroke-width="6"/>'),shovel:me('<path d="M34 30L54 10" stroke-width="10"/><path d="M34 30L54 10" stroke="#a8643c" stroke-width="4"/><path fill="#dcd8ea" d="M24 26l14 14-9 11c-7 5-17 5-20 4-1-3-1-13 4-20z"/>'),punch:me('<path fill="#fff4dc" d="M16 24c0-5 6-5 7-1 0-6 8-6 9 0 1-5 8-5 9 0 2-4 8-3 8 2v13c0 9-6 15-16 15S16 46 16 38z"/>'),rocket:me('<path fill="#fff4dc" d="M22 40C22 22 34 10 52 10c0 18-12 30-30 32z"/><circle cx="39" cy="24" r="5" fill="#8fe0dc"/><path fill="#ffc83c" d="M22 32l-12 4 6 5 5 6 6 5 4-12z"/><path d="M12 54l5-6" stroke="#ff8a2c" stroke-width="5"/>'),banana:me('<path fill="#ffc83c" d="M14 14c2 22 14 32 36 32 2 5-3 9-10 9C22 55 8 40 9 16z"/><path fill="#6a4434" d="M8 10l7-2 1 7-7 2z"/>'),shield:me('<circle cx="32" cy="32" r="22" fill="#8af0dc" fill-opacity=".55"/><path d="M18 26c3-7 9-10 16-10" stroke="#fff"/>'),nitro:me('<path fill="#ff8a2c" d="M34 6c4 12 16 16 16 32 0 11-8 19-18 19S14 49 14 39c0-8 6-11 8-19 4 3 5 6 5 10 5-6 8-14 7-24z"/><path fill="#ffe08a" d="M32 34c2 6 7 7 7 13 0 5-3 8-7 8s-8-3-8-8c0-6 6-7 8-13z" stroke="none"/>'),elk:me('<path d="M22 28C8 26 8 14 10 8M16 24c-2-3-1-8 1-11M42 28c14-2 14-14 12-20M48 24c2-3 1-8-1-11" stroke="#f0d8b8" stroke-width="5"/><path fill="#b8743c" d="M20 27h24l-4 21c-1 7-15 7-16 0z"/><path d="M28 36h.1M36 36h.1" stroke-width="5"/>'),cow:me('<path d="M18 22C10 20 9 12 11 8M46 22c8-2 9-10 7-14" stroke="#ff9a3c" stroke-width="5"/><path fill="#fff0e0" d="M17 21h30l-3 21c-2 13-22 13-24 0z"/><path fill="#f09a90" d="M21 42h22c0 14-22 14-22 0z"/><path d="M26 31h.1M38 31h.1M28 46h.1M36 46h.1" stroke-width="5"/>'),drink:me('<path fill="#e8503c" d="M14 24h30l-3 30H17z"/><path d="M44 30c12-2 12 14-1 14" stroke="#e8503c" stroke-width="5"/><path fill="#fff4dc" d="M12 20h34v6H12z"/><path d="M22 14c-3-4 3-5 0-9M34 14c-3-4 3-5 0-9" stroke="#fff4dc"/>'),storm:me('<path fill="#cfe0f0" d="M16 38C4 36 6 20 18 22c2-14 24-14 26 0 14-2 14 16 2 16z"/><path d="M20 46l-3 9M32 46l-3 11M44 46l-3 9" stroke="#fff"/>'),magnet:me('<path fill="#ff4a62" d="M12 10h14v22c0 9 12 9 12 0V10h14v22c0 28-40 28-40 0z"/><path fill="#fff4dc" d="M12 10h14v10H12zM38 10h14v10H38z"/>'),spring:me('<path fill="#ffc83c" d="M14 10h36v8H14z"/><path fill="#e63c3c" d="M12 48h40v8H12z"/><path d="M18 18l28 7-28 7 28 7-28 8" stroke-width="9"/><path d="M18 18l28 7-28 7 28 7-28 8" stroke="#dcd8ea" stroke-width="4"/>'),giant:me('<path fill="#c07cff" d="M32 22l20 20H41v14H23V42H12z"/><path fill="#ffc83c" d="M32 6l20 18H40l-8-7-8 7H12z"/>'),rocket3:me('<g><path fill="#fff4dc" d="M8 52V24c0-6 3-10 6-14 3 4 6 8 6 14v28zM26 48V18c0-6 3-10 6-14 3 4 6 8 6 14v30zM44 52V24c0-6 3-10 6-14 3 4 6 8 6 14v28z"/><path d="M11 58v3M17 58v3M29 54v5M35 54v5M47 58v3M53 58v3" stroke="#ffc83c" stroke-width="4.5"/></g>'),crackers:me('<path fill="#ffd24c" d="M10 26h11v28H10zM26 26h11v28H26zM42 26h11v28H42z"/><path d="M10 40h43" stroke="#e8503c" stroke-width="6"/><path d="M15 26c2-10 14-4 17-14 6 6 14 4 16 14M32 12c0-4 3-6 7-6" stroke="#f0cf94"/><path d="M44 4l4 3-1-5" stroke="#ff8a2c" stroke-width="5"/>'),ram:me('<path fill="#ffc83c" d="M36 32L50 14l-1 12h11v12H49l1 12z"/><path fill="#fff4dc" d="M6 20h22c5 0 8 3 8 8v8c0 5-3 8-8 8H6z"/><path fill="#e8503c" d="M22 20h6v24h-6z"/>'),wallB:me('<path fill="#f4d8b8" d="M6 14h52v38H6z"/><path fill="#e0583c" d="M6 14h24v11H6zM34 14h24v11H34zM6 28h11v11H6zM21 28h23v11H21zM48 28h10v11H48zM6 42h24v10H6zM34 42h24v10H34z" stroke-width="2.6"/>'),wallS:me('<path fill="#9cc4dc" d="M6 14h52v38H6z"/><path fill="#ffffff" d="M6 14h24v11H6zM34 14h24v11H34zM6 28h11v11H6zM21 28h23v11H21zM48 28h10v11H48zM6 42h24v10H6zM34 42h24v10H34z" stroke-width="2.6"/>'),"?":me('<path d="M22 24c0-14 21-14 21 0 0 9-10 9-10 18M33 53v.1" stroke-width="15"/><path d="M22 24c0-14 21-14 21 0 0 9-10 9-10 18M33 53v.1" stroke="#fff4dc" stroke-width="8"/>'),slide:me('<path d="M8 50c22 2 40-10 44-34" stroke-width="13"/><path d="M8 50c22 2 40-10 44-34" stroke="#ffc83c" stroke-width="6"/><path fill="#ffc83c" d="M40 20L53 7l6 18z"/>'),none:me('<circle cx="32" cy="32" r="13" stroke="#fff4dc" stroke-opacity=".5" stroke-dasharray="5 7"/>')},Xs={big:["giant",s=>s.big],boost:["nitro",s=>s.boost>.25?s.boost:0],shield:["shield",s=>s.shield],mag:["magnet",s=>s.mag],storm:["storm",(s,t)=>t.stormBy===s?t.storm:0]};class R1{constructor(t){this.ui=t;const e=this.h=Ae("hud","",t);this.pos=Ae("pos","",e),this.hp=Ae("hp","<b></b>",e).firstChild,this.time=Ae("time","",e),this.coin=Ae("coins","",e),this.route=Ae("route","<u></u>",e),this.zoneE=Ae("zone","",e),this.msgs=Ae("msgs","",e),this.cd=Ae("cd","",e),this.spd=Ae("spd","",e),this.vig=Ae("vig","",e),this.btn={};const n=Ae("btns","",e);for(const r of["slide","kick","hit","item"])this.btn[r]=Ae("btn b-"+r,`<span></span><em>${{slide:"SLIDE",kick:"KICK",hit:"HIT",item:""}[r]}</em>`,n);this.stick=Ae("stick","<b></b>",e),this.dots={},this.c={},this.btn.slide.firstChild.innerHTML=$n.slide,this.btn.kick.firstChild.innerHTML=$n.kick,this.pauseB=Ae("pause tap","<b></b><b></b>",e),this.res=Ae("res","",this.btn.item),this.nm=Ae("iname t","",e),this.spd.innerHTML='<u><b></b></u><s class="t"></s><span></span><i>KM/H</i>',this.rev=this.spd.querySelector("b"),this.gear=this.spd.querySelector("s"),this.kmh=this.spd.querySelector("span");const i=Ae("fxs","",e);this.fxs={};for(const r in Xs){const a=this.fxs[r]=Ae("fx1",$n[Xs[r][0]],i);a.style.setProperty("--c",Ce[Xs[r][0]].c),a.mx=1}}icon(t,e=this.def){return $n[Af(t,e)]||$n.none}fly(t,e){const n=e.w,i=e.h,[r,a]=e.B.item,o=Ae("fly",this.icon(t),this.h),c=n-e.sr-r*i/100-n*.5,l=i-a*i/100-i*.6;o.animate([{transform:"translate(-50%,-50%) scale(.6)",opacity:1},{transform:"translate(-50%,-90%) scale(1.15)",opacity:1,offset:.35},{transform:`translate(calc(-50% + ${c}px), calc(-50% + ${l}px)) scale(.8)`,opacity:1}],{duration:460,easing:"cubic-bezier(.4,0,.5,1)"}).onfinish=()=>o.remove()}place(t){for(const e in t.B){const[n,i,r]=t.B[e],a=this.btn[e].style;a.right=`calc(var(--h) * ${n-r} + var(--sr))`,a.bottom=`calc(var(--h) * ${i-r})`,a.width=a.height=`calc(var(--h) * ${r*2})`}}set(t,e,n){this.c[t]!==e&&(this.c[t]=e,n(e))}begin(t,e){this.c={},this.route.querySelectorAll("s").forEach(n=>n.remove()),this.dots={};for(const n of[...t.bikes].reverse()){const i=document.createElement("s");i.style.background=Gi[n.id][1],n.human&&(i.className="me"),this.route.append(i),this.dots[n.id]=i}this.msgs.innerHTML="",this.def=e,this.h.classList.add("on")}update(t,e){const n=t.me;this.set("p",n.place,c=>{this.pos.innerHTML=A1(c)+"<small>/8</small>",this.pos.classList.remove("pop"),this.pos.offsetWidth,this.pos.classList.add("pop")}),this.set("hp",Math.ceil(Math.max(0,n.hp)),c=>{this.hp.style.transform=`scaleX(${c/100})`,this.hp.style.background=c>55?"#8fdc7c":c>28?"#ffc83c":"#ff5a4a"}),this.set("t",t.time*10|0,()=>{this.time.textContent=fc(t.time).slice(0,-1)}),this.set("c",n.coins,c=>{this.coin.innerHTML=`<b></b>${c}`}),this.set("s",Math.round(n.v*3.05),c=>{this.kmh.textContent=c}),this.set("g",n.gear+1,c=>{this.gear.textContent=c}),this.set("rv",Math.round(n.rev*24),c=>{this.rev.style.transform=`scaleX(${c/24})`,this.rev.style.background=c>20?"#ff4f45":c>15?"#ffc02c":"#fff4dc"});for(const c in Xs){const l=this.fxs[c],h=Xs[c][1](n,t);h>(l.t||0)+.05&&(l.mx=h),l.t=h,this.set("f"+c,h>0?Math.ceil(h/l.mx*60):0,u=>{l.classList.toggle("on",u>0),l.style.setProperty("--p",(u/60).toFixed(3))})}this.set("w",n.weapon||"punch",c=>{this.btn.hit.firstChild.innerHTML=$n[c]||$n.lathi}),this.set("kk",n.V.two?"kick":"ram",c=>{this.btn.kick.firstChild.innerHTML=$n[c],this.btn.kick.querySelector("em").textContent=c.toUpperCase()});const i=n.roll>0&&!n.item,r=Object.keys(Ce);this.set("i",i?"r"+(n.roll*14|0):n.item?n.item+n.n+(n.item2||""):"",()=>{const c=i?r[(n.roll*14|0)%r.length]:n.item,l=this.btn.item;l.firstChild.innerHTML=c?this.icon(c):$n.none,l.querySelector("em").textContent=!c||i?"":n.n>1?"×"+n.n:e.touch?"":"L",l.classList.toggle("full",!!c),l.style.setProperty("--c",c?Ce[c].c:"transparent"),this.nm.textContent=c&&!i?ga(c,this.def):i?". . .":"",this.nm.style.color=c?Ce[c].c:""});const a=n.roll>0&&n.item;this.set("i2",a?"r"+(n.roll*14|0):n.item2||"",()=>{const c=a?r[(n.roll*14|0)%r.length]:n.item2;this.res.innerHTML=c?this.icon(c):"",this.res.classList.toggle("on",!!c),this.nm.classList.toggle("up",!!c),c&&this.res.style.setProperty("--c",Ce[c].c)});for(const c of t.bikes)this.dots[c.id]&&(this.dots[c.id].style.left=Math.min(100,c.s/t.t.fin*100).toFixed(1)+"%");const o=n.slide?n.charge>2.3?3:n.charge>1.35?2:n.charge>.6?1:0:0;if(this.set("ch",o,c=>{this.btn.slide.dataset.c=c}),this.set("v",n.hp<28&&n.st==="ride"?1:0,c=>this.vig.classList.toggle("on",!!c)),e.touch){const c=e.st;this.set("st",c?1:0,l=>this.stick.classList.toggle("on",!!l)),c&&(this.stick.style.left=c.x0+"px",this.stick.firstChild.style.transform=`translate(-50%,-50%) translateX(${(c.x-c.x0).toFixed(0)}px)`);for(const l in this.btn)this.set("b"+l,Object.values(e.pt).includes(l),h=>this.btn[l].classList.toggle("dn",h))}}msg(t,e="",n=1300){const i=[...this.msgs.children].find(o=>o.t===t&&!o.classList.contains("out"));i&&i.remove(),e==="p"&&this.msgs.querySelectorAll(".p").forEach(o=>o.remove());const r=i?i.n+1:1,a=Ae("msg "+e,t+(r>1?` <i>×${r}</i>`:""),this.msgs);for(a.t=t,a.n=r;this.msgs.children.length>2;)this.msgs.firstChild.remove();return setTimeout(()=>a.classList.add("out"),n),setTimeout(()=>a.remove(),n+300),a}zone(t){this.zoneE.innerHTML=t,this.zoneE.classList.remove("go"),this.zoneE.offsetWidth,this.zoneE.classList.add("go")}count(t){this.cd.innerHTML=t,this.cd.classList.remove("go"),this.cd.offsetWidth,this.cd.classList.add("go")}hide(){this.h.classList.remove("on")}}const C1=["kick1","kick2","hit1","hit2","stick1","stick2","thud","clang","glass","rubble","crate","boom","crash","whoosh","heal","launch","splat","storm","slip"],P1=["1","2","3","go","ready","you_win","you_lose","power_up","war_look_out","congratulations"];class L1{constructor(){this.b={},this.raw={},this.on=!0,this.musicOn=!0;try{this.on=localStorage.rh_snd!=="0"}catch{}const t=(e,n)=>fetch("./assets/"+n).then(i=>i.ok?i.arrayBuffer():null).then(i=>{i&&(this.raw[e]=i),this.decode()}).catch(()=>{});C1.forEach(e=>t(e,`sfx/${e}.mp3`)),P1.forEach(e=>t("v_"+e,`vo/${e}.mp3`)),t("m_menu","music/menu.mp3"),t("m_race","music/race.mp3")}decode(){if(this.c)for(const t in this.raw){const e=this.raw[t];delete this.raw[t],this.c.decodeAudioData(e,n=>{this.b[t]=n,t===this.wantM&&this.music(t.slice(2))},()=>{})}}start(){if(this.c){this.c.state!=="running"&&this.c.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.c=new t,n=(f,m)=>{const M=e.createGain();return M.gain.value=f,M.connect(m),M},i=e.createDynamicsCompressor();i.threshold.value=-5,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.08;const r=n(.8,e.destination);i.connect(r),this.out=n(this.on?.9:0,i);const a=e.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=5,a.release.value=.16,a.connect(this.out),this.fx=n(.9,a),this.vo=n(1,a),this.mu=n(.2,this.out),this.eng=n(0,a);const o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let f=0;f<c.length;f++)c[f]=Math.random()*2-1;this.noise=o;const l=e.createWaveShaper(),h=new Float32Array(257);for(let f=0;f<257;f++){const m=f/128-1;h[f]=Math.tanh(m*2.6)}l.curve=h;const u=f=>{const m=[e.createOscillator(),e.createOscillator(),e.createOscillator()];m[0].type="sawtooth",m[1].type="square",m[2].type="triangle";const M=e.createGain();M.gain.value=.5;const x=[.5,.32,.7].map(L=>n(L,M));m.forEach((L,B)=>{L.connect(x[B]),L.start()});const _=e.createWaveShaper();_.curve=h,M.connect(_);const E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=500,E.Q.value=.8,_.connect(E);const T=e.createGain();T.gain.value=.72;const C=e.createOscillator();C.type="square";const P=e.createGain();P.gain.value=.22,C.connect(P),P.connect(T.gain),C.start(),E.connect(T);const S=e.createStereoPanner?e.createStereoPanner():null,w=n(0,f);return S?(T.connect(S),S.connect(w)):T.connect(w),{o:m,lp:E,lfo:C,pan:S,out:w}};this.e1=u(this.fx),this.e2=u(this.fx);const p=(f,m,M)=>{const x=e.createBufferSource();x.buffer=o,x.loop=!0;const _=e.createBiquadFilter();_.type=f,_.frequency.value=m,_.Q.value=M;const E=n(0,this.fx);return x.connect(_),_.connect(E),x.start(),{b:_,g:E}};this.wind=p("bandpass",700,.5),this.skid=p("bandpass",1250,3.2),this.dirt=p("lowpass",420,.7),this.rub=p("bandpass",2300,1.6);const d=this.sir={o:e.createOscillator(),l:e.createOscillator(),g:n(0,this.fx)};d.o.type="triangle",d.o.frequency.value=760,d.l.frequency.value=.55;const g=e.createGain();g.gain.value=190,d.l.connect(g),g.connect(d.o.frequency);const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=1500,d.o.connect(v),v.connect(d.g),d.o.start(),d.l.start(),this.decode()}set(t){this.on=t;try{localStorage.rh_snd=t?"1":"0"}catch{}this.out&&this.out.gain.setTargetAtTime(t?.9:0,this.c.currentTime,.05)}play(t,e=1,n=1,i=0,r=this.fx){const a=this.c,o=this.b[t];if(!a||!o||!this.on)return;const c=a.createBufferSource();c.buffer=o,c.playbackRate.value=n;const l=a.createGain();if(l.gain.value=e,c.connect(l),i&&a.createStereoPanner){const h=a.createStereoPanner();h.pan.value=ft(i,-.8,.8),l.connect(h),h.connect(r)}else l.connect(r);return c.start(),c}say(t){if(this.vs)try{this.vs.stop()}catch{}this.vs=this.play("v_"+t,1.05,1,0,this.vo)}tone(t,e,n,i=.2,r="sine",a=0){const o=this.c;if(!o||!this.on)return;const c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();l.type=r,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+n),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(i,c+.008),h.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(h),h.connect(this.fx),l.start(c),l.stop(c+n+.03)}horn(t,e){if(t==="auto")for(const n of[0,.17])this.tone(430,380,.13,.16,"square",n),this.tone(645,570,.13,.08,"sawtooth",n);else{const n=t==="bus"||t==="lorry"?.55:1;this.tone(415*n,412*n,.42,.13,"sawtooth"),this.tone(523*n,519*n,.42,.11,"sawtooth")}}moo(t){t==="cow"?(this.tone(150,92,.9,.32,"sawtooth"),this.tone(302,188,.8,.12,"triangle")):(this.tone(420,900,.28,.14,"triangle"),this.tone(900,520,.5,.14,"triangle",.26))}music(t){this.wantM="m_"+t;const e=this.c,n=this.b[this.wantM];if(!e||!n||this.now===t)return;if(this.now=t,this.ms){const a=this.ms;this.mg.gain.setTargetAtTime(0,e.currentTime,.25),setTimeout(()=>{try{a.stop()}catch{}},1200)}const i=this.ms=e.createBufferSource();i.buffer=n,i.loop=!0,i.loopStart=.05,i.loopEnd=n.duration-.06;const r=this.mg=e.createGain();r.gain.value=1,i.connect(r),r.connect(this.mu),i.start()}frame(t,e){const n=this.c;if(!n||n.state!=="running")return;const i=n.currentTime,r=(d,g,v=.05)=>d.setTargetAtTime(g,i,v),a=t?.me,o=(d,g,v,f)=>{const m=ft(g.rev),M=ie(g.gear?56:34,104,m)*Oe[g.kind].eng/(g.K||1)**.8*(g.boost>0?1.12:1)*(g.air?1.16:1);r(d.o[0].frequency,M,.04),r(d.o[1].frequency,M*.5,.04),r(d.o[2].frequency,M*1.502,.04),r(d.lfo.frequency,M*.5,.04),r(d.lp.frequency,320+m*900+(g.boost>0?700:0),.06),r(d.out.gain,g.shift>0?v*.45:v,g.shift>0?.02:.08),d.pan&&r(d.pan.pan,f,.05)};if(!e||!a){for(const d of[this.e1,this.e2])r(d.out.gain,0,.1);for(const d of[this.wind,this.skid,this.dirt,this.rub])r(d.g.gain,0,.1);r(this.sir.g.gain,0,.1);return}const c=a.st==="ride";o(this.e1,a,c?.17:.05,0);let l=null,h=40;for(const d of t.bikes)d!==a&&!d.gone&&d.st==="ride"&&Math.abs(d.s-a.s)<h&&(h=Math.abs(d.s-a.s),l=d);l?o(this.e2,l,.13*(1-h/40)**1.5,ft((l.x-a.x)/5,-.8,.8)):r(this.e2.out.gain,0,.1);const u=a.v/50;r(this.wind.g.gain,u*u*.16*(a.boost>0?1.6:1),.1),r(this.wind.b.frequency,420+u*700,.1),r(this.rub.g.gain,c&&a.rub&&!a.air&&a.v>6?.16:0,.03),r(this.rub.b.frequency,1500+u*1300,.05),r(this.skid.g.gain,c&&(a.slide||a.brk||a.slip>.12)&&!a.air&&a.v>9?.1:0,.04),r(this.skid.b.frequency,900+a.charge*160,.05),r(this.dirt.g.gain,c&&!a.air&&Math.abs(a.x)>Ot+.1?.3*u:0,.05);const p=t.cop&&!t.cop.gone&&t.cop.st==="ride"?Math.abs(t.cop.s-a.s):999;r(this.sir.g.gain,p<130?.085*(1-p/130):0,.1)}quiet(t){this.c&&(t?this.c.suspend():this.c.resume())}}const vh=760;class I1{constructor(t){const e=new Hd,n=new je(1,1);e.setIndex(n.index),e.setAttribute("position",n.attributes.position),this.a=["iP","iC","iD"].map(i=>{const r=new Bn(new Float32Array(vh*4),4).setUsage(On);return e.setAttribute(i,r),r}),e.instanceCount=0,this.g=e,this.p=[],this.m=new Pe(e,Vi("attribute vec4 iP, iC, iD; varying vec2 vQ; varying vec4 vK; varying float vD; void main(){ vec3 c = iP.xyz; vec3 V = normalize(cameraPosition - c); vec3 r, u; float dc = distance(cameraPosition, c), sz = min(iP.w, dc * .40) * smoothstep(.8, 3., dc); float L = length(iD.xyz); if (L > .001) { u = iD.xyz; r = normalize(cross(u, V)) * iP.w; vQ = position.xy * 2.; c += r * position.x + u * position.y; } else { r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); float s = sin(iD.w), k = cos(iD.w); vec2 q = position.xy; q = vec2(q.x * k - q.y * s, q.x * s + q.y * k); c += (r * q.x + u * q.y) * sz; vQ = position.xy * 2.; } vK = iC; vD = distance(cameraPosition, c); gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.); }",`varying vec2 vQ; varying vec4 vK; varying float vD; void main(){ float s = floor(vK.w + .01), al = clamp(fract(vK.w + .01) * 1.12, 0., 1.), r = length(vQ), a = atan(vQ.y, vQ.x); vec3 c = vK.rgb; float m = 0.;
 if (s < .5) { float e = .92 + .06 * sin(a * 5.); m = step(r, e); c *= 1. - .16 * step(e - .13, r); c *= mix(1., .80, step(.42, length(vQ - vec2(-.28, .30)) - .30)); } else if (s < 1.5) { float k = .55 + .42 * pow(abs(cos(a * 4.)), 2.); m = step(r, k); c = mix(c, vec3(1., .97, .82), step(r, k * .55)); } else if (s < 2.5) { m = smoothstep(1., .3, abs(vQ.x)) * smoothstep(1., .2, abs(vQ.y)); } else if (s < 3.5) { m = step(r, .98) * step(.74, r); } else if (s < 4.5) { m = step(abs(vQ.x), .5) * step(abs(vQ.y), .8); } else if (s < 5.5) { float f = .5 + .45 * abs(cos(a * 3.)); m = step(r, f); } else { vec2 q = vQ; m = step(abs(q.x) + q.y * .5, .5) * step(-.9, q.y); c = mix(c, vec3(1.), step(.12, q.x + q.y * .3) * .55); }
 if (m * al < .02) discard; gl_FragColor = vec4(air(c, vD * .6), m * al); }`)),this.m.frustumCulled=!1,this.m.renderOrder=9,t.add(this.m)}add(t){this.p.length>=vh&&this.p.shift(),this.p.push({vx:0,vy:0,vz:0,g:0,dr:0,s0:.3,s1:.6,t:0,T:.6,r:Math.random()*hr,vr:0,sh:0,al:1,c:[1,1,1],...t})}burst(t,e,n){for(let i=0;i<e;i++)this.add({x:t.x,y:t.y,z:t.z,...n(i)})}update(t){const[e,n,i]=this.a.map(a=>a.array);let r=0;this.p=this.p.filter(a=>(a.t+=t)<a.T);for(const a of this.p){a.vy-=a.g*t;const o=Math.exp(-a.dr*t);a.vx*=o,a.vy*=o,a.vz*=o,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.r+=a.vr*t,a.floor!==void 0&&a.y<a.floor&&(a.y=a.floor,a.vy*=-.35);const c=a.t/a.T,l=r++*4;if(e[l]=a.x,e[l+1]=a.y,e[l+2]=a.z,e[l+3]=a.s0+(a.s1-a.s0)*(1-(1-c)**2),n[l]=a.c[0],n[l+1]=a.c[1],n[l+2]=a.c[2],n[l+3]=a.sh+Math.min(.88,Math.max(0,a.al*(c>.55?(1-c)/.45:1))*.88),a.len){const h=Math.hypot(a.vx,a.vy,a.vz)||1;i[l]=(a.dx??a.vx/h)*a.len,i[l+1]=(a.dy??a.vy/h)*a.len,i[l+2]=(a.dz??a.vz/h)*a.len}else i[l]=i[l+1]=i[l+2]=0;i[l+3]=a.r}this.g.instanceCount=r;for(const a of this.a)a.clearUpdateRanges(),a.addUpdateRange(0,r*4),a.needsUpdate=!0;this.m.visible=r>0}dispose(){this.m.removeFromParent(),this.g.dispose(),this.m.material.dispose()}}const ds=34,un=new kt,ps=new Tn,nn=new I,Cn=new I,ms=new sn(0,0,0,"YXZ"),xh=Object.fromEntries(Object.entries(Ce).map(([s,t])=>[s,at(t.c)])),qr=["#ff4f45","#ffc02c","#2fd6c4","#a86cf0"].map(at),_h={nitro:["p_nitro",1.55],shield:["p_shield",1.55],magnet:["p_magnet",1.5],spring:["p_spring",1.55],giant:["p_giant",1.65],rocket:["rocket",2.2],rocket3:["rocket",1.6],banana:["banana",3.1],crackers:["p_crackers",1.7],herd:["p_bell",1.6],storm:["p_bolt",1.7],drink:["p_cup",1.55],throw:[null,3.5],"?":["crate",1.35]},uc=(s,t=0)=>{if(xh[s])return xh[s];const e=t*1.3%qr.length,n=e|0,i=ft((e-n)*2.2-.6),r=qr[n],a=qr[(n+1)%qr.length];return r.map((o,c)=>o+(a[c]-o)*i)},D1="attribute vec4 iC; varying vec4 vK; varying float vD; ",N1="vK = iC; vD = distance(cameraPosition, w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }";class U1{constructor(t,e){this.def=e,this.thr=e.throw;const n=(h,u,p,d,g={})=>{const v=h.clone(),f=new Bn(new Float32Array(ds*4),4).setUsage(On);v.setAttribute("iC",f);const m=new Mi(v,Vi(D1+u+N1,p,{},g),ds);return m.frustumCulled=!1,m.count=0,m.renderOrder=d,m.instanceMatrix.setUsage(On),t.add(m),{m,a:f,n:0}};this.ball=n(new fr(1.32,4),"varying vec3 vN2, vV2; void main(){ vec4 w = instanceMatrix * vec4(position, 1.); vN2 = normalize(mat3(instanceMatrix) * normal); vV2 = normalize(cameraPosition - w.xyz); ","varying vec4 vK; varying float vD; varying vec3 vN2, vV2; void main(){ float f = 1. - abs(dot(normalize(vN2), normalize(vV2))); vec3 c = vK.rgb; float a = .04 + smoothstep(.62, .66, f) * .20 + smoothstep(.76, .80, f) * .70; c = mix(c, vec3(1., .98, .88), smoothstep(.91, .93, f)); vec3 n = normalize(vN2); float g = smoothstep(.962, .972, dot(n, normalize(vV2 + vec3(0., 1.1, 0.) + cross(vV2, vec3(0., 1., 0.)) * .7))); c = mix(c, vec3(1.), g); a = max(a, g * .9); gl_FragColor = vec4(air(c, vD * .4), min(a, 1.) * min(1., vK.a * 1.4)); }",7),this.beam=n(new ua(.62,1.3,1,22,1,!0).translate(0,.5,0),"varying vec2 vQ; varying float vF; void main(){ vec4 w = instanceMatrix * vec4(position, 1.); vQ = uv; vec3 n = normalize(mat3(instanceMatrix) * vec3(normal.x, 0., normal.z)); vec3 v = normalize(cameraPosition - w.xyz); vF = abs(dot(n, normalize(vec3(v.x, 0., v.z)))); ","varying vec4 vK; varying float vD; varying vec2 vQ; varying float vF; void main(){ float y = vQ.y, up = fract(y * 2.6 - uTime * 1.25 + .06 * sin(vQ.x * 25.13)); float a = pow(1. - y, 1.25) * (.40 + .34 * smoothstep(.5, .56, up) * smoothstep(1., .94, up)) * smoothstep(.0, .5, vF); vec3 c = mix(vK.rgb, vec3(1., .97, .86), .28 * step(.5, up)); gl_FragColor = vec4(c, a * vK.a * 1.35); }",6,{side:ze}),this.ring=n(new je(4.9,4.9).rotateX(-Math.PI/2),"varying vec2 vQ; void main(){ vec4 w = instanceMatrix * vec4(position, 1.); vQ = uv * 2. - 1.; ","varying vec4 vK; varying float vD; varying vec2 vQ; void main(){ float r = length(vQ), an = atan(vQ.y, vQ.x) / 6.28318; float a = smoothstep(.60, .62, r) * smoothstep(.72, .70, r) * step(.30, fract(an * 6. + uTime * .55)) * .95; a = max(a, smoothstep(.44, .46, r) * smoothstep(.50, .48, r) * step(.45, fract(an * 10. - uTime * .8)) * .8); a = max(a, smoothstep(.58, .0, r) * .34); float w = fract(uTime * .8 + vK.a), rr = .5 + w * .5; a = max(a, smoothstep(.05, .03, abs(r - rr)) * (1. - w) * .8); vec3 c = mix(vK.rgb, vec3(1., .97, .85), smoothstep(.62, .64, r) * smoothstep(.70, .68, r) * .5); gl_FragColor = vec4(air(c, vD * .5), a * min(1., vK.a * 1.3)); }",2,{polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.all=[this.ball,this.beam,this.ring],this.mat=yi({rim:.55,side:De}),this.mat.uniforms.uGhost.value.set(.55,0,0),this.ink=new qe({side:ze,vertexShader:"void main(){ vec4 w = instanceMatrix * vec4(position, 1.); w.xyz += normalize(mat3(instanceMatrix) * normal) * .055; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"void main(){ gl_FragColor = vec4(.14, .10, .22, 1.); }"}),this.I={},this.O={};for(const[h]of Object.values(_h)){const u=h||this.thr;if(this.I[u])continue;const p=u==="rocket"?24:16;this.I[u]=new vn(Ze[u],this.mat,p),this.O[u]=new vn(Ze[u],this.ink,p,!1),t.add(this.I[u].mesh,this.O[u].mesh)}const i=new qi(1,1,1),r=i.attributes.position.count,a=new Float32Array(r*4),o=new Float32Array(r*4);for(let h=0;h<r;h++)a.set([.8,.8,.8,1/3],h*4);i.setAttribute("aC",new ge(a,4)),i.setAttribute("aM",new ge(o,4)),i.computeBoundingBox(),i.computeBoundingSphere(),this.I.wall=new vn(i,this.mat,60),this.O.wall=new vn(i,this.ink,60,!1),t.add(this.I.wall.mesh,this.O.wall.mesh),this.wc=e.snow?["#ffffff","#d4e8f4"].map(at):["#e0583c","#f07a50"].map(at);const c=new je(1,1),l=h=>{const u=new Bn(new Float32Array(ds*8),4).setUsage(On);return c.setAttribute(h,u),u};this.lU=l("iU"),this.lP=l("iP"),this.lS=l("iS"),this.tex=new lf().load("./assets/power.webp"),this.tex.colorSpace=Un,this.tex.anisotropy=4,this.lm=new Mi(c,new qe({transparent:!0,depthWrite:!1,uniforms:{uT:{value:this.tex}},vertexShader:"attribute vec4 iU, iP, iS; varying vec2 vU; varying float vA; void main(){ vU = mix(iU.xy, iU.zw, uv); vA = iS.z; vec4 o = viewMatrix * vec4(iP.xyz, 1.); gl_Position = projectionMatrix * (o + vec4(position.x * iS.x, (position.y + iS.w) * iS.y, 0., 0.)); }",fragmentShader:"uniform sampler2D uT; varying vec2 vU; varying float vA; void main(){ vec4 c = texture2D(uT, vU); if (c.a < .03) discard; gl_FragColor = vec4(c.rgb, c.a * vA); }"}),ds*2),this.lm.frustumCulled=!1,this.lm.renderOrder=10,t.add(this.lm),this.ln=0,this.uvP={},this.uvW={};for(const h of[...Object.keys(Ce),"?"])this.uvP[h]=E1(Af(h,e)),this.uvW[h]=T1(h==="?"?"SURPRISE":ga(h,e))}begin(){for(const t of this.all)t.n=0;this.ln=0;for(const t in this.I)this.I[t].begin(),this.O[t].begin()}add(t,e,n,i){if(t.n>=ds)return;const r=t.n++;e.toArray(t.m.instanceMatrix.array,r*16);const a=t.a.array,o=r*4;a[o]=n[0],a[o+1]=n[1],a[o+2]=n[2],a[o+3]=i}label(t,e,n,i,r,a,o,c){if(this.ln>=ds*2||o<.02)return;const l=this.ln++*4;this.lU.array.set(t,l),this.lP.array.set([e,n,i,0],l),this.lS.array.set([r,a,o,c],l)}thing(t,e,n){this.I[t].put(un,e==="?"?n:[.91,.33,.24],[1,.8,.3]),this.O[t].put(un)}put(t,e,n,i,r){const a=ft(n/.55),o=a>=1?1:1+2.7*(a-1)**3+1.7*(a-1)**2,c=uc(e.k,i+e.w),l=ft(1-(r-120)/60),h=t.H(e.s),u=Math.sin(i*2.6+e.w)*.1,p=t.head(e.s);t.pos(e.s,e.x,1.45+e.y+u,nn);const d=nn.x,g=nn.y,v=nn.z,f=e.k==="?";if(Cn.setScalar(Math.max(.001,o)),un.compose(nn,ps.identity(),Cn),this.add(this.ball,un,c,l),nn.set(d,h+.03,v),ms.set(-Math.atan(t.slope(e.s)),p,0),Cn.setScalar(.35+.65*a),un.compose(nn,ps.setFromEuler(ms),Cn),this.add(this.ring,un,c,l*.999),e.y||(Cn.set(1,6.5*(a<1?1.5-.5*a:1),1),un.compose(nn,ps.identity(),Cn),this.add(this.beam,un,c,l*(a<1?1.4-.4*a:1))),r<95){const m=i*2.1+e.w;if(e.k==="wall"){const M=Math.cos(m),x=Math.sin(m),_=Math.max(.001,o);ms.set(0,m,0),ps.setFromEuler(ms);for(let E=0;E<6;E++){const T=E/2|0,C=((E%2?1:-1)*.3+(T%2?.15:-.15))*_;nn.set(d+M*C,g+(T-1)*.37*_,v-x*C),Cn.set(.56*_,.33*_,.36*_),un.compose(nn,ps,Cn),this.I.wall.put(un,this.wc[(E+T)%2],this.wc[0]),this.O.wall.put(un)}}else{const[M,x]=_h[e.k],_=M||this.thr,E=e.k==="rocket3"?3:1;for(let T=0;T<E;T++){if(nn.set(d,g,v),E>1){const C=m+T*2.094;nn.x+=Math.cos(C)*.4,nn.z+=Math.sin(C)*.4}ms.set(_==="rocket"?-1.05:f?0:.12,f?m*.8:m,f?.12:0),Cn.setScalar(x*Math.max(.001,o)),un.compose(nn,ps.setFromEuler(ms),Cn),this.thing(_,e.k,c)}}}if(r>1){const m=ft(r*.125,2.5,5.5)*Math.max(.01,o),M=l*ft((r-3)/6),x=g+1.55;this.label(this.uvP[e.k],d,x,v,m,m,M,.5);const _=ft((56-r)/10)*M,E=ft(r*.36,3.4,5.7);_>0&&this.label(this.uvW[e.k],d,x+m*.95,v,E,E*.1875,_,.5)}}dispose(){this.mat.dispose(),this.ink.dispose(),this.tex.dispose(),this.lm.material.dispose(),this.lm.geometry.dispose();for(const t of this.all)t.m.material.dispose()}end(){for(const t in this.I)this.I[t].end(),this.O[t].end();for(const t of this.all)t.m.count=t.n,t.m.visible=t.n>0,t.n&&(t.m.instanceMatrix.clearUpdateRanges(),t.m.instanceMatrix.addUpdateRange(0,t.n*16),t.m.instanceMatrix.needsUpdate=!0,t.a.clearUpdateRanges(),t.a.addUpdateRange(0,t.n*4),t.a.needsUpdate=!0);if(this.lm.count=this.ln,this.lm.visible=this.ln>0,this.ln)for(const t of[this.lU,this.lP,this.lS])t.clearUpdateRanges(),t.addUpdateRange(0,this.ln*4),t.needsUpdate=!0}}const Pn=new kt,Mh=new Tn,Yr=new I,yh=new I,Sh=new I,wh=new I,Zn=new I,F1=at("#fff4dc"),Kr=14,Jn=26;class qs{constructor(t,e,n,i,r,a,o={}){const c=e.clone();this.C=new Bn(new Float32Array(r*4),4).setUsage(On),this.D=new Bn(new Float32Array(r*4),4).setUsage(On),c.setAttribute("iC",this.C),c.setAttribute("iD",this.D),this.m=new Mi(c,Vi("attribute vec4 iC, iD; varying vec4 vC, vK; varying vec2 vQ; varying vec3 vP; "+n,"varying vec4 vC, vK; varying vec2 vQ; varying vec3 vP; "+i,{},o),r),this.m.frustumCulled=!1,this.m.count=0,this.m.visible=!1,this.m.renderOrder=a,this.m.instanceMatrix.setUsage(On),t.add(this.m),this.cap=r,this.n=0}put(t,e,n,i){if(this.n>=this.cap)return;const r=this.n++;t.toArray(this.m.instanceMatrix.array,r*16),this.C.array.set([e[0],e[1],e[2],n],r*4),this.D.array.set(i,r*4)}end(){if(this.m.count=this.n,this.m.visible=this.n>0,this.n)for(const t of[this.C,this.D,this.m.instanceMatrix])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0;this.n=0}dispose(){this.m.removeFromParent(),this.m.geometry.dispose(),this.m.material.dispose(),this.m.dispose()}}const Ys="vC = iC; vK = iD; vQ = uv; vP = position; ";class O1{constructor(t,e){this.scene=t,this.low=e,this.fire=[],this.rings=[],this.bolts=[],this.fl=[1,1,1,0],this.edge=[1,.3,.2,0],this.speed=0;const n=new ua(.16,.02,1,9,6,!0).translate(0,-.5,0).rotateX(Math.PI/2);this.flames=new qs(t,n,`void main(){ ${Ys} vec3 p = position; float k = clamp(-p.z, 0., 1.); float w = sin(uTime * 46. + iD.x * 9. + k * 7.) * .06 + sin(uTime * 71. + iD.x * 5. + k * 11.) * .04; p.xy *= 1. + .9 * sin(k * 3.1) * (1. - k * .4); p.x += w * k; p.y += w * .6 * k + k * k * .10; p.z *= .82 + .28 * sin(uTime * 53. + iD.x * 13.); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(p, 1.); }`,"void main(){ float k = clamp(-vP.z, 0., 1.), a = atan(vP.y, vP.x), e = k + .10 * sin(a * 3. + uTime * 30. + vK.x) + .06 * sin(a * 5. - uTime * 44.); if (e > .96) discard; vec3 c = e < .26 ? vec3(1., .98, .86) : e < .56 ? mix(vC.rgb, vec3(1., .92, .45), .55) : vC.rgb; gl_FragColor = vec4(c, vC.a); }",26,9,{side:De}),this.balls=new qs(t,new fr(1,e?3:5),`varying float vN; void main(){ ${Ys} vec3 n = normalize(position); float t = iD.x, sd = iD.y; vN = n21(n.xy * 2.6 + sd + t * 1.4) * .55 + n21(n.yz * 4.7 + sd * 2. - t * 2.) * .30 + n21(n.zx * 9. + sd) * .15; vec4 w = instanceMatrix * vec4(position * (.72 + vN * .72), 1.); vP = normalize(mat3(instanceMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,"varying float vN; void main(){ float t = vK.x, h = vN * 1.15 + (1. - t) * .62 - .22; if (vN < (t - .42) * 1.15) discard; float up = vP.y * .10; vec3 c = h + up > .80 ? vec3(1., .98, .88) : h + up > .62 ? vec3(1., .84, .34) : h + up > .42 ? vC.rgb : h + up > .26 ? vec3(.66, .24, .30) : vec3(.36, .20, .38); gl_FragColor = vec4(c, 1.); }",12,8,{transparent:!1,depthWrite:!0}),this.ringP=new qs(t,new je(2,2).rotateX(-Math.PI/2),`void main(){ ${Ys} gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }`,"void main(){ vec2 q = vQ * 2. - 1.; float r = length(q), a = atan(q.y, q.x), t = vK.x, e = .90 + .05 * sin(a * 9. + vK.y) + .03 * sin(a * 17. - vK.y), th = .34 * (1. - t); float m = step(r, e) * step(e - th, r); m = max(m, step(r, e - th - .10) * step(e - th - .10 - th * .35, r) * .8); if (m < .02) discard; vec3 c = mix(vC.rgb, vec3(1., .98, .88), step(e - th * .35, r)); gl_FragColor = vec4(c, m * vC.a * (1. - t * t)); }",14,3,{polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),this.boltP=new qs(t,new je(1,1).translate(0,.5,0),`void main(){ ${Ys} vec3 o = instanceMatrix[3].xyz; vec3 r = normalize(cross(vec3(0., 1., 0.), cameraPosition - o)); vec3 w = o + r * position.x * 9. + vec3(0., position.y * 46., 0.); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,"float zig(float y, float s){ float a = 0., f = 5.; for (int i = 0; i < 3; i++) { float k = y * f, b = floor(k); a += (mix(h11(b + s), h11(b + 1. + s), fract(k)) - .5) / f * 1.7; f *= 2.3; } return a * (.25 + y) * 3.; } void main(){ float y = vQ.y, s = floor(vK.x * 9.) * 3.7 + vK.y, x = vQ.x - .5 - zig(y, s) * smoothstep(0., .08, y), w = .020 + .012 * (1. - y); float m = step(abs(x), w), g = smoothstep(w * 5., w, abs(x)) * .5; float b = step(abs(vQ.x - .5 - zig(y, s) - (y - .55) * .9 * step(y, .55) ), .008) * step(.3, y) * step(y, .55); m = max(m, b); if (m + g < .02) discard; gl_FragColor = vec4(mix(vC.rgb, vec3(1.), m), max(m, g) * step(h11(floor(vK.x * 22.) + vK.y), .78)); }",8,9,{side:De}),this.aimP=new qs(t,new je(1,1),`void main(){ ${Ys} vec4 o = viewMatrix * vec4(instanceMatrix[3].xyz, 1.); float sc = length(instanceMatrix[0].xyz) * max(1., -o.z / 16.); gl_Position = projectionMatrix * (o + vec4(position.xy * sc, 0., 0.)); }`,"void main(){ vec2 q = vQ * 2. - 1.; float t = vK.x, k = cos(t * 1.6), s = sin(t * 1.6); q = mat2(k, -s, s, k) * q; float r = length(q), a = abs(fract(atan(q.y, q.x) / 1.5708) - .5), pul = .05 * sin(t * 9.); float ink = step(r, .92 + pul) * step(.62 + pul, r) * step(a, .34), m = step(r, .87 + pul) * step(.67 + pul, r) * step(a, .30), d = step(r, .16), di = step(r, .22); if (max(ink, di) < .5) discard; gl_FragColor = vec4(mix(vec3(.14, .10, .22), mix(vC.rgb, vec3(1., .96, .86), d), max(m, d)), 1.); }",2,12,{depthTest:!1});const i=this.tg=new Te,r=Kr*Jn*2;this.tP=new ge(new Float32Array(r*3),3).setUsage(On),this.tC=new ge(new Float32Array(r*4),4).setUsage(On),this.tU=new ge(new Float32Array(r),1);const a=[];for(let o=0;o<Kr;o++)for(let c=0;c<Jn;c++){const l=(o*Jn+c)*2;this.tU.array[l]=-1,this.tU.array[l+1]=1,c<Jn-1&&a.push(l,l+1,l+2,l+1,l+3,l+2)}i.setAttribute("position",this.tP),i.setAttribute("aC",this.tC),i.setAttribute("aU",this.tU),i.setIndex(a),this.tm=new Pe(i,Vi("attribute vec4 aC; attribute float aU; varying vec4 vC; varying float vU; void main(){ vC = aC; vU = aU; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }","varying vec4 vC; varying float vU; void main(){ if (vC.a < .02) discard; float u = abs(vU); vec3 c = mix(vC.rgb, vec3(1., .97, .86), step(u, .42)); gl_FragColor = vec4(c, vC.a * smoothstep(1., .82, u)); }",{},{side:De})),this.tm.frustumCulled=!1,this.tm.renderOrder=7,t.add(this.tm),this.tr=Array.from({length:Kr},()=>({key:null,L:[],c:F1,w:.1,T:.3})),this.key=new Map,this.sm=new Pe(new je(2,2),Vi("varying vec2 vQ; void main(){ vQ = position.xy; gl_Position = vec4(position.xy, 0., 1.); }","varying vec2 vQ; uniform vec4 uFl, uEd; uniform float uSp, uAs; void main(){ vec2 q = vQ * vec2(uAs, 1.); float r = length(q) / length(vec2(uAs, 1.)), a = atan(q.y + .10, q.x) * 30., t = floor(uTime * 18.); float id = floor(a), f = abs(fract(a) - .5), h = h21(vec2(id, t)), st = .62 + .30 * h21(vec2(id, t + 5.)) - uSp * .10; float m = step(.62, h) * step(st, r) * step(f, .34 * smoothstep(st, st + .55, r)) * uSp; vec4 c = vec4(1., .97, .88, m * .72); float e = smoothstep(.50, 1.05, r) * uEd.a; c = mix(c, vec4(uEd.rgb, 1.), e * (1. - c.a) ); c.a = max(c.a, e * .8); c = mix(c, vec4(uFl.rgb, 1.), uFl.a); if (c.a < .01) discard; gl_FragColor = c; }",{uFl:{value:new de},uEd:{value:new de},uSp:{value:0},uAs:{value:2}},{depthTest:!1})),this.sm.frustumCulled=!1,this.sm.renderOrder=50,this.sm.visible=!1,t.add(this.sm)}flame(t,e,n,i,r,a,o,c){Pn.copy(t).multiply(k1.makeTranslation(e,n,i)).multiply(z1.makeScale(a,a,r)),this.flames.put(Pn,o,.96,[c,0,0,0])}blast(t,e=3,n="#ff7a2c",i=.62){this.fire.push({x:t.x,y:t.y,z:t.z,size:e,c:at(n),T:i,t:0,sd:U(0,40)}),this.fire.length>12&&this.fire.shift()}ring(t,e,n,i=.45,r=.95,a=0,o=0){this.rings.push({x:t.x,y:t.y,z:t.z,size:e,c:Array.isArray(n)?n:at(n),T:i,t:0,al:r,sd:U(0,6),vx:a,vz:o}),this.rings.length>14&&this.rings.shift()}bolt(t,e="#a8d0ff"){this.bolts.push({x:t.x,y:t.y,z:t.z,c:at(e),t:0,T:.42,sd:U(0,90)}),this.bolts.length>8&&this.bolts.shift()}flash(t,e){const n=Array.isArray(t)?t:at(t);e>=this.fl[3]&&(this.fl=[...n,e])}rim(t,e){const n=Array.isArray(t)?t:at(t);e>=this.edge[3]&&(this.edge=[...n,e])}aim(t,e,n){Pn.makeScale(2.5,2.5,2.5).setPosition(t.x,t.y,t.z),this.aimP.put(Pn,at(e),1,[n,0,0,0])}trail(t,e,n,i,r=.3){let a=this.key.get(t);if(!a){if(a=this.tr.find(o=>o.key===null),!a)return;a.key=t,a.L.length=0,this.key.set(t,a)}a.c=i,a.w=n,a.T=r,a.on=1,a.L.unshift([e.x,e.y,e.z,0]),a.L.length>Jn&&a.L.pop()}update(t,e,n){for(const c of this.fire){c.t+=t;const l=ft(c.t/c.T),h=Math.hypot(c.x-e.x,c.y-e.y,c.z-e.z),u=Math.min(c.size,h*.3)*(.35+.65*(1-(1-l)**3));h<2.4||(Yr.set(c.x,c.y+l*c.size*.5,c.z),Pn.compose(Yr,Mh.identity(),yh.setScalar(u)),this.balls.put(Pn,c.c,1,[l,c.sd,0,0]))}this.fire=this.fire.filter(c=>c.t<c.T);for(const c of this.rings){c.t+=t,c.x+=c.vx*t,c.z+=c.vz*t;const l=ft(c.t/c.T);Yr.set(c.x,c.y+.06,c.z),Pn.compose(Yr,Mh.identity(),yh.setScalar(c.size*(.15+.85*(1-(1-l)**2.4)))),this.ringP.put(Pn,c.c,c.al,[l,c.sd,0,0])}this.rings=this.rings.filter(c=>c.t<c.T);for(const c of this.bolts)c.t+=t,Pn.makeTranslation(c.x,c.y-.3,c.z),this.boltP.put(Pn,c.c,1,[c.t,c.sd,0,0]);this.bolts=this.bolts.filter(c=>c.t<c.T);for(const c of[this.flames,this.balls,this.ringP,this.boltP,this.aimP])c.end();const i=this.tP.array,r=this.tC.array;let a=0;for(let c=0;c<Kr;c++){const l=this.tr[c],h=l.L,u=c*Jn;if(!l.key){l.zero||(r.fill(0,u*8,(u+Jn)*8),l.zero=1);continue}l.zero=0,a++;for(const d of h)d[3]+=t;for(;h.length&&h[h.length-1][3]>l.T;)h.pop();if(!h.length){this.key.delete(l.key),l.key=null,r.fill(0,u*8,(u+Jn)*8);continue}const p=h.length;for(let d=0;d<Jn;d++){const g=h[Math.min(d,p-1)],v=h[Math.max(0,Math.min(d,p-1)-1)],f=h[Math.min(p-1,d+1)],m=g[3]/l.T,M=(u+d)*2;Sh.set(v[0]-f[0],v[1]-f[1],v[2]-f[2]),wh.set(e.x-g[0],e.y-g[1],e.z-g[2]),Zn.crossVectors(Sh,wh);const x=Zn.length();x>1e-6&&Zn.multiplyScalar(l.w*(1-m*.7)/x),i[M*3]=g[0]-Zn.x,i[M*3+1]=g[1]-Zn.y,i[M*3+2]=g[2]-Zn.z,i[M*3+3]=g[0]+Zn.x,i[M*3+4]=g[1]+Zn.y,i[M*3+5]=g[2]+Zn.z;const _=d<p?(1-m)*.9:0;for(let E=0;E<2;E++){const T=(M+E)*4;r[T]=l.c[0],r[T+1]=l.c[1],r[T+2]=l.c[2],r[T+3]=_}}}this.tm.visible=a>0,a&&(this.tP.needsUpdate=this.tC.needsUpdate=!0);const o=this.sm.material.uniforms;this.fl[3]*=Math.exp(-9*t),this.edge[3]*=Math.exp(-4.2*t),o.uFl.value.fromArray(this.fl),o.uEd.value.fromArray(this.edge),o.uSp.value+=(this.speed-o.uSp.value)*(1-Math.exp(-7*t)),o.uAs.value=n,this.fl[3]<.01&&(o.uFl.value.w=0),this.edge[3]<.01&&(o.uEd.value.w=0),this.sm.visible=this.fl[3]>.01||this.edge[3]>.01||o.uSp.value>.02}clear(){this.fire.length=this.rings.length=this.bolts.length=0,this.fl[3]=this.edge[3]=0,this.speed=0,this.sm.material.uniforms.uSp.value=0;for(const t of this.tr)t.L.length=0}dispose(){for(const t of[this.flames,this.balls,this.ringP,this.boltP,this.aimP])t.dispose();this.tm.removeFromParent(),this.tg.dispose(),this.tm.material.dispose(),this.sm.removeFromParent(),this.sm.geometry.dispose(),this.sm.material.dispose()}}const k1=new kt,z1=new kt,Wi=(s=0,t=0,e=0)=>new I(s,t,e),ei=()=>new kt,Ie=Wi(),Li=Wi(),ee=ei(),Ks=ei(),_s=new Tn,Ln=new sn(0,0,0,"YXZ"),B1=Wi(1,1,1),oo=[1,1,1],re=at("#fff4dc"),$r=[at("#ffc83c"),at("#ff8a2c"),at("#ff5a9c")];class H1{constructor(t,e){const n=Ze[t],i=this.R=n.userData.rig;i.names.length,this.an=n.userData.anim,this.rest=i.pos.map(r=>Wi(...r)),this.sk={},this.t=0;for(const r in this.an){const a=new fa(i.names.map(()=>new Ec),i.names.map(ei));a.update=()=>{},a.computeBoneTexture(),this.sk[r]=a}this.mat=yi({rim:.7}),this.pool=Array.from({length:11},()=>{const r=new Jh(n,this.mat);return r.bindMode="detached",r.bind(this.sk.Walk,ei()),r.frustumCulled=!1,r.boundingSphere=new Hn(new I(0,1,0),3),r.castShadow=r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.visible=!1,e.add(r),r}),this.P=i.pos.map(()=>Wi()),this.Q=i.pos.map(()=>new Tn)}update(t){this.t+=t;for(const e in this.an){const n=this.an[e],i=this.R.names.length,r=this.t/n.T%1*(n.fr-1),a=r|0,o=r-a,c=this.sk[e].boneMatrices;for(let l=0;l<i;l++){const h=(a*i+l)*4,u=(Math.min(a+1,n.fr-1)*i+l)*4,p=this.Q[l];p.set(n.q[h],n.q[h+1],n.q[h+2],n.q[h+3]).normalize(),_s.set(n.q[u],n.q[u+1],n.q[u+2],n.q[u+3]).normalize(),p.slerp(_s,o);const d=this.R.parent[l];l===n.hi?this.P[l].fromArray(n.hip,a*3):d<0?this.P[l].copy(this.rest[l]):this.P[l].copy(this.rest[l]).sub(this.rest[d]).applyQuaternion(this.Q[d]).add(this.P[d]),ee.makeRotationFromQuaternion(p),Ie.copy(this.rest[l]).negate().applyMatrix4(ee).add(this.P[l]),ee.setPosition(Ie),ee.toArray(c,l*16)}this.sk[e].boneTexture.needsUpdate=!0}this.n=0}put(t,e){const n=this.pool[this.n++];n&&(n.visible=!0,n.skeleton!==this.sk[e]&&(n.skeleton=this.sk[e]),n.matrix.copy(t),n.matrixWorldNeedsUpdate=!0)}end(){for(let t=this.n;t<this.pool.length;t++)this.pool[t].visible=!1}}const jn=(s,t)=>{const e=s.track.head(t);return[Math.sin(e),Math.cos(e)]};class V1{constructor(t,e,n,i,r,a){this.kind=r,this.lvl=a,this.R=t,this.def=e,this.hooks=i;const o=this.sc=new Wu;this.cam=new pn(62,2,.25,1400),this.track=new Xv(e),this.world=new Jv(this.track,o),this.scen=new _f(this.track,o,i.low);const c=e.glow;Ee.uGlow.value.set(Math.sin(c[0]),Math.sin(c[1]),Math.cos(c[0])).normalize(),Ee.uSun.value.set(...e.key).normalize();const l=this.L=new Bd;l.castShadow=!i.noShadow,l.shadow.mapSize.set(i.low?1024:2048,i.low?1024:2048),Object.assign(l.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),l.shadow.camera.updateProjectionMatrix(),o.add(l,l.target),this.cm=yi({rim:.7,side:De}),this.fleet=new Mf(o),this.I={};const h=(p,d,g=p)=>{const v=this.I[g]=new vn(Ze[p],this.cm,d);return o.add(v.mesh),v};this.far={};const u=e.id==="breck"?["car_sedan","car_hatchback","car_stationwagon","car_taxi","bus","plow"]:["auto","bus","lorry","car_hatchback","car_sedan"];for(const p of u){h(p,9);const d=this.I[p+"~"]=new vn(Ze[p].userData.far,this.cm,9,!1);o.add(d.mesh)}for(const[p,d]of[["coin",70],["ramp",6],["cone",24],["banana",18],["rocket",8],[e.throw,12],["p_crackers",20],["hockey",9],["cricketbat",9],["lathi",9],["ski",9],["shovel",9]])h(p,d);this.scen.gond&&h("gondola",10),this.beasts=new H1(e.herd,o),this.fx=new I1(o),this.riders={},this.meId=n,this.crowd(),this.padMesh(),this.orbs=new U1(o,e),this.walls=new ca(this.track,o),this.vfx=new O1(o,i.low),this.bubbles(),this.trails(),this.newRace(n),this.mode="title",[this.race.me.s,this.race.me.x]=this.def.hero,this.hs=this.race.me.s,this.shake=0,this.stop=0,this.fov=62,this.cx=0,this.cy=0,this.t=0,this.cs=0,this.pal={},this.mode="title",this.look=0,this.lastZone=-1}newRace(t,e=this.kind){this.meId=t,this.kind=e,this.race=new M1(this.track,t,(n,...i)=>this.event(n,...i),e,this.lvl),this.walls.clear(),this.vfx.clear(),this.cyaw=0;for(const n of this.race.bikes)this.rider(n.id);for(const n in this.riders)this.riders[n].mesh.visible=!1;if(this.cs=this.race.me.s,this.lastZone=-1,this.fx.p.length=0,this.skN=0,this.skid.count=0,this.stormK=0,this.finT=0,this.mode!=="race"){const n=this.race.me,i=this.race;i.coins=[],i.crates=[],i.cones=[],i.cars=[],i.beasts=[],i.pads=[],i.walls=[],[n.s,n.x]=this.def.hero,this.hs=n.s}}rider(t){return this.riders[t]||=new zc(t,this.sc)}crowd(){const t=this.track,e=this.def.id==="breck"?["worker","sarge","suit","farmer"]:["farmer","beach","suit","worker"];this.cr=[];let n=0;const i=e.map((o,c)=>Sf(o,[1,2,0,1][c])),r=this.crMat=yi({rim:.6}),a=i.map(()=>[]);for(const[o,c]of this.scen.crowdAt)for(let l=o;l<c;l+=5.4)for(const h of[-1,1]){if(Math.random()<.12)continue;const u=n++%4;t.ground(l+U(-1,1),h*(_n+U(10.7,11.9)),Ie),Ln.set(0,t.head(l)+h*Math.PI/2+U(-.5,.5),0);const p=U(.92,1.05);a[u].push([l,ei().compose(Ie,_s.setFromEuler(Ln),Li.set(p,p,p)),Math.random()])}this.cr=i.map((o,c)=>{const l=new vn(o,r,a[c].length||1,!1);this.sc.add(l.mesh),l.begin();for(const[,h,u]of a[c])l.put(h,oo,oo,u,2);return l.end(),l}),this.crRange=this.scen.crowdAt}padMesh(){const t=new je(3.8,6.6).rotateX(-Math.PI/2),e=this.padMat=Vi("varying vec2 vQ; varying float vD; void main(){ vec4 w = instanceMatrix * vec4(position, 1.); vQ = uv; vD = distance(cameraPosition, w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }","varying vec2 vQ; varying float vD; void main(){ vec2 q = vQ; float x = abs(q.x - .5) * 2.; float k = fract(q.y * 3. + x * .55 - uTime * 2.2); vec3 c = mix(vec3(1., .42, .16), vec3(1., .86, .32), step(.5, k)); if (x > .92) c = vec3(1., .95, .80); gl_FragColor = vec4(air(c, vD * .7), .96); }",{},{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.pad=new Mi(t,e,12),this.pad.frustumCulled=!1,this.pad.count=0,this.pad.renderOrder=2,this.sc.add(this.pad)}bubbles(){const t=new fr(1.25,3),e=this.bubM=Vi("varying vec3 vN2, vV2; void main(){ vec4 w = instanceMatrix * vec4(position, 1.); vN2 = normalize(mat3(instanceMatrix) * normal); vV2 = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }","varying vec3 vN2, vV2; void main(){ float f = 1. - abs(dot(vN2, vV2)); float r = step(.72, f) * .85 + step(.5, fract(f * 5. - uTime * 1.6)) * .16; gl_FragColor = vec4(mix(vec3(.45, .95, .85), vec3(1., .98, .75), step(.86, f)), r); }");this.bub=new Mi(t,e,9),this.bub.frustumCulled=!1,this.bub.count=0,this.bub.renderOrder=8,this.sc.add(this.bub)}trails(){const t=new je(.17,1).rotateX(-Math.PI/2),e=this.skM=new bc({color:new le(.03,.015,.05),transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.skid=new Mi(t,e,420),this.skid.frustumCulled=!1,this.skid.count=0,this.skid.renderOrder=1,this.skN=0,this.sc.add(this.skid)}skidAt(t,e,n){const i=this.track;i.pos(t,e,.025,Ie),Ln.set(-Math.atan(i.slope(t)),i.head(t),0),ee.compose(Ie,_s.setFromEuler(Ln),Li.set(1,1,n)),this.skid.setMatrixAt(this.skN%420,ee),this.skN++,this.skid.count=Math.min(420,this.skN),this.skid.instanceMatrix.needsUpdate=!0}at(t,e,n,i=0,r=null,a=0,o=1,c=ei()){const l=this.track;return l.pos(t,e,n,Ie),Ln.set(r===null?-Math.atan(l.slope(t)):r,l.head(t)+i,a),c.compose(Ie,_s.setFromEuler(Ln),Li.set(o,o,o))}P(t,e,n){return this.track.pos(t,e,n,Wi())}event(t,e,n,i){const r=this.race?.me,a=this.fx,o=e&&r&&Math.abs((e.s??r.s)-r.s)<90,c=e===r;if(!this.race)return;const l=(u,p=1)=>this.P(u.s,u.x,(u.y||0)+p),h=this.def.snow;if(t==="hit"&&o){const u=l(e,1.15);a.add({...u,sh:1,c:at("#ffc83c"),s0:.6,s1:c||n===r?3:2.1,T:.24,r:U(0,6)}),c&&this.vfx.rim("#ff4f45",.8),a.burst(u,8,()=>({sh:2,len:U(.4,.9),c:Qt([re,at("#ffb03c"),at("#ff6a4c")]),vx:U(-7,7),vy:U(1,8),vz:U(-7,7)+4,g:14,s0:.1,s1:.02,T:U(.25,.5)})),(c||n===r)&&(this.shake=Math.max(this.shake,c?.55:.3),this.stop=c?.03:.055)}if(t==="crash"&&o){const u=l(e,.5);a.burst(u,16,()=>({c:Qt(h?[re,at("#e8d4ec")]:[at("#e8c08c"),at("#c8966c")]),vx:U(-6,6),vy:U(1,7),vz:U(-4,8),dr:2.5,s0:.4,s1:U(1.1,2.3),T:U(.5,1.1),al:.95})),a.burst(u,7,()=>({sh:5,c:Qt([at("#ffc83c"),re]),vx:U(-5,5),vy:U(5,10),vz:U(-3,6),g:16,s0:.5,s1:.3,vr:8,T:1})),this.vfx.ring(this.P(e.s,e.x,0),4.5,h?"#fff4e4":"#e8c08c",.5,.8),c&&(this.shake=1,this.stop=.08,this.vfx.flash("#fff4dc",.35),this.vfx.rim("#ff4f45",.9))}if(t==="smash"&&a.burst(l(e,1),12,()=>({sh:2,len:U(.5,1.2),c:Qt([at("#ffd060"),re]),vx:U(-9,9),vy:U(1,9),vz:U(-9,9),g:14,s0:.12,s1:.02,T:U(.3,.7)})),t==="scrape"&&o){const u=n;a.burst(this.P(e.s,e.x+u*.5,.5),7,()=>({sh:2,len:U(.3,.7),c:Qt([at("#ffd060"),at("#ff8a3c")]),vx:U(-3,3),vy:U(1,5),vz:U(2,12),g:14,s0:.08,s1:.02,T:U(.2,.45)})),c&&(this.shake=Math.max(this.shake,.22))}if(t==="boom"&&o){const u=l(e,e.y||1),p=this.P(e.s,e.x,0);this.vfx.blast(u,3.4),this.vfx.blast({x:u.x+U(-1.6,1.6),y:u.y+1,z:u.z+U(-1.6,1.6)},2.1,"#ffb02c",.75),this.vfx.ring(p,8,"#ff8a2c",.5),a.add({...u,sh:1,c:re,s0:2,s1:8,T:.16}),a.burst(u,16,d=>d%3?{sh:2,len:U(.6,1.6),c:Qt([at("#ffc83c"),re,at("#ff6a3c")]),vx:U(-14,14),vy:U(3,14),vz:U(-14,14),g:18,s0:.16,s1:.03,T:U(.4,.8)}:{c:Qt([at("#6a3a5c"),at("#8a5070")]),vx:U(-5,5),vy:U(1,6),vz:U(-5,5),dr:2.4,s0:.8,s1:U(2,3.4),T:U(.7,1.2),al:.9}),this.shake=Math.max(this.shake,.6),Math.abs(e.s-r.s)<26&&this.vfx.flash("#ffd08a",.3)}if(t==="wall"&&o){const u=n,p=i,d=this.P(e.s,e.x+u*e.W,.6),g=jn(this,e.s);a.burst(d,6+p*16|0,()=>({sh:2,len:U(.4,1.1),c:Qt([at("#ffd060"),re,at("#ff8a3c")]),vx:g[0]*e.v*U(.4,1)+U(-4,4),vy:U(1,7),vz:g[1]*e.v*U(.4,1)+U(-4,4),g:16,s0:.11,s1:.02,T:U(.25,.6)})),p>.25&&(a.add({...d,sh:1,c:at("#ffc83c"),s0:.6,s1:1.4+p*3,T:.2,vx:g[0]*e.v,vz:g[1]*e.v}),a.burst(d,6,()=>({c:h?re:at("#e8c4a0"),vx:g[0]*e.v*.5+U(-2,2),vy:U(.5,3),vz:g[1]*e.v*.5+U(-2,2),dr:2,s0:.4,s1:1.7,T:U(.4,.8),al:.9}))),c&&(this.shake=Math.max(this.shake,.18+p*.6),p>.5&&(this.stop=.04))}if(t==="bricks"&&Math.abs(n.s-r.s)<170){const u=n,p=this.P(u.s,u.x,.8),d=jn(this,u.s),g=e.v||10;this.walls.smash(u,g,e.x,i?1.25:1),a.burst(p,16,v=>({c:Qt(h?[re,at("#d8ecf8")]:[at("#e8a884"),at("#f0c8a4"),at("#c87858")]),vx:d[0]*g*U(.1,.6)+U(-4,4),vy:U(1,6),vz:d[1]*g*U(.1,.6)+U(-4,4),dr:2,s0:.5,s1:U(1.4,3),T:U(.5,1.1),al:.92})),a.add({...p,sh:1,c:re,s0:.8,s1:2.6,T:.13,vx:d[0]*g,vz:d[1]*g}),this.vfx.ring(this.P(u.s,u.x,0),4.6,h?"#ffffff":"#f0c8a4",.34,.75,d[0]*g*.7,d[1]*g*.7),c&&(this.shake=Math.max(this.shake,i?.45:.8),this.stop=i?.035:.07,i||this.vfx.rim("#ff4f45",.6))}if(t==="gear"&&n>0&&o&&(e.pop=.11),t==="bolt"&&(this.vfx.bolt(l(e,1)),this.vfx.blast(l(e,.8),1.6,"#8ab8ff",.4),this.vfx.flash("#e8f0ff",.45),this.shake=Math.max(this.shake,.4)),t==="splat"&&o){const u=l(e,e.y||.5);a.burst(u,10,()=>({c:h?re:Qt([re,at("#8a5230")]),vx:U(-5,5),vy:U(1,6),vz:U(-5,5),g:12,s0:.25,s1:.12,T:U(.3,.6)}))}if(t==="crate"){const u=uc(n.k,this.t+n.w),p=l(n,1.3),d=jn(this,n.s),g=d[0]*e.v,v=d[1]*e.v;a.add({...p,sh:1,c:re,s0:1.2,s1:3.8,T:.16,vx:g,vz:v}),a.add({...p,sh:3,c:u,s0:.8,s1:4.4,T:.3,vx:g,vz:v}),this.vfx.ring(this.P(n.s,n.x,0),3.6,u,.38,.8,g*.8,v*.8),a.burst(p,26,f=>f%2?{sh:6,c:Qt([u,u,re]),vx:g*.92+U(-9,9),vy:U(1,10),vz:v*.92+U(-9,9),g:15,vr:U(-14,14),s0:U(.35,.75),s1:.1,T:U(.45,.95)}:{sh:f%4?5:2,len:U(.5,1.1),c:Qt([u,re]),vx:g*.95+U(-6,6),vy:U(1,7),vz:v*.95+U(-6,6),g:9,vr:U(-9,9),s0:.3,s1:.05,T:U(.4,.8)}),this.vfx.rim(u,.75)}if(t==="use"&&o){const u=uc(n),p=jn(this,e.s),d=this.P(e.s,e.x,0);this.vfx.ring(d,4.4,u,.4,.75,p[0]*e.v,p[1]*e.v),c&&(this.vfx.rim(u,.8),(n==="nitro"||n==="giant")&&this.vfx.flash(u,.35))}if(t==="use"){const u=["giant","magnet","shield","spring","drink"].includes(n)?"#fff4dc":null;if(u&&o)for(let p=0;p<3;p++)a.add({...l(e,.3+p*.6),sh:3,c:at(u),al:.75,s0:.5+p*.2,s1:2.3+p*.5,T:.32+p*.07,vx:jn(this,e.s)[0]*e.v,vz:jn(this,e.s)[1]*e.v})}if(t==="pop"&&o){const u=l(e,.5);this.vfx.blast(u,1.3,Qt(["#ff5a3c","#ffb02c","#ff5a9c"]),.32),a.add({...u,sh:1,c:Qt([at("#ffc83c"),at("#ff5a3c"),at("#ff5a9c")]),s0:.5,s1:3.4,T:.22}),a.burst(u,9,()=>({sh:Qt([2,5]),len:U(.4,.9),c:Qt([at("#ffd84c"),at("#ff5a3c"),at("#ff7ab0"),re]),vx:U(-7,7),vy:U(2,9),vz:U(-7,7),g:13,s0:.22,s1:.04,T:U(.3,.6)})),a.add({...u,c:at("#e8c8d4"),vy:1.6,s0:.6,s1:2,T:.7,al:.7})}if(t==="fling"&&o){const u=this.P(n.s,n.x,1);a.add({...u,sh:1,c:at("#ffc83c"),s0:1,s1:4.6,T:.28}),a.burst(u,12,()=>({sh:2,len:U(.5,1.1),c:Qt([at("#ffd060"),re]),vx:U(-9,9),vy:U(2,9),vz:U(-9,9),g:14,s0:.12,s1:.02,T:U(.3,.7)})),c&&(this.shake=Math.max(this.shake,.6),this.stop=.05)}if(t==="slam"&&o){const u=this.P(e.s,e.x,.3);this.vfx.ring(u,17,"#ffc02c",.6),this.vfx.ring(u,11,"#fff4dc",.42);for(let p=0;p<3;p++)a.add({...u,y:u.y+p*.2,sh:3,c:p?at("#a4e04c"):re,s0:1,s1:9+p*5,T:.35+p*.12});a.burst(u,22,p=>({c:h?re:at("#e0b48c"),vx:Math.cos(p*.286)*13,vz:Math.sin(p*.286)*13,vy:U(1,4),dr:2.6,s0:.5,s1:1.8,T:U(.5,.8),al:.9})),c&&(this.shake=1,this.stop=.05)}if(t==="coin"&&a.burst(l(n,n.y),3,()=>({sh:5,c:at("#ffd84c"),vx:U(-2,2),vy:U(1,4),vz:e.v*.7,s0:.35,s1:.05,T:.35})),t==="near"&&a.add({...l(e,1),sh:3,c:re,s0:.6,s1:3,T:.25,vz:e.v}),t==="land"&&o&&n>.3&&a.burst(l(e,.1),8,()=>({c:h?re:at("#e0b48c"),vx:U(-5,5),vy:U(.5,2.5),vz:e.v*.5,dr:3,s0:.3,s1:1.2,T:.5,al:.9})),t==="land"&&o&&n>.5&&this.vfx.ring(this.P(e.s,e.x,0),2.5+n*2.5,h?"#fff8ec":"#e8c8a8",.4,.85,jn(this,e.s)[0]*e.v*.6,jn(this,e.s)[1]*e.v*.6),t==="land"&&c&&(this.shake=Math.max(this.shake,n*.3)),t==="boost"&&o){const u=jn(this,e.s),p=(n||1)-1;this.vfx.ring(this.P(e.s,e.x,0),3+p*1.2,$r[p],.35,.9,u[0]*e.v*.8,u[1]*e.v*.8),c&&this.vfx.rim($r[p],.35+p*.2)}t==="block"&&a.add({...l(e,.9),sh:3,c:at("#8af0dc"),s0:1.5,s1:4,T:.35}),t==="moo"&&(this.shake=.8),t==="finish"&&c&&(this.finT=this.t),this.hooks.event?.(t,e,n,i,c,o)}update(t,e){this.t+=t,Ee.uTime.value=this.t%1e3;const n=this.race;if(this.mode!=="pause"){this.stop>0&&(this.stop-=t,t*=.12);const i=Math.max(1,Math.ceil(t/.0125));for(let r=0;r<i;r++)n.step(t/i,e),e&&(e.kick=e.hit=e.item=!1)}else t=0;this.draw(t)}draw(t){const e=this.race,n=e.me,i=this.track,r=this.fx,a=this.I;for(const f in a)a[f].begin();this.fleet.begin();let o=0;const c=n.st==="crash",l=c?ie(n.rs,n.s,c&&n.c.ph>1?Je(0,1,1-Math.abs(n.rs-n.s)/8):0):n.s;this.focus=l;for(const f of e.bikes){const m=this.rider(f.id),M=(this.mode!=="title"||f===n)&&!f.gone&&f.s>l-30&&f.s<l+330;if(m.mesh.visible=M,!M)continue;const x=Math.abs(f.s-l)>34,_=f.inv>0&&f.st==="ride"&&!f.shield&&!f.done&&Math.sin(this.t*34)>.35;m.kind=f.kind;const[,E,T]=Gi[f.id],C=f.M||=ei(),P=Oe[f.kind],S=(P.two?1:.35)*f.boost>.2&&!f.air?-.1*Math.min(1,f.boost*2):0,w=f.air?-ft(f.vy/Math.max(20,f.v),-.4,.4)*.7:-Math.atan(i.slope(f.s))+S;f.pit=ne(f.pit??w,w,f.air?5:14,t||.001);const L=i.gy(f.s,f.x);f.gy=ne(f.gy??L,L,18,t||.001);const B=f.st==="crash"&&f.c.spin,O=(P.two?f.lean:0)+(f.fall||0),H=P.two?f.fall?Math.abs(Math.sin(f.fall))*.2:0:B&&f.c.flip?(1-Math.cos(f.fall))*.55:Math.abs(Math.sin(O))*f.W*.55,X=f.Wm||=ei();if(this.at(f.s,f.x,(f.y||0)+f.gy+H,f.yaw,f.pit,O,f.K,X),C.copy(X).multiply(ee.makeRotationFromEuler(Ln.set(f.dive,0,P.two||f.fall?0:f.lean*P.roll)).setPosition(0,f.hv*(P.two?.5:1),0)),m.far(x),m.mat.uniforms.uHit.value=_?.55:Math.max(0,m.fl=(m.fl||0)-(t||0)*7),this.fleet.put(f.kind,X,f.steer*.32,f.spin,at(E),at(T),Math.abs(f.s-l)>(this.hooks.low?6:15),C),f.st==="crash"&&!B){const dt=f.c,pt=f.RM||=ei();dt.ph===0?(this.at(f.rs,f.rx,f.ry+.32+i.gy(f.rs,f.rx),0,0,0,1,pt),m.tumble(dt.roll,t||.001,pt)):dt.ph===1?(this.at(f.rs,f.rx,i.gy(f.rs,f.rx),0,0,0,1,pt),m.onFoot(dt.pt>.1?"up":"down",ft(dt.pt/.3),0,t||.001,pt)):(this.at(f.rs,f.rx,i.gy(f.rs,f.rx),dt.dir||0,0,0,1,pt),m.onFoot(dt.ph===2?"run":"up",1,8,t||.001,pt))}else m.ride({steer:f.steer,lean:f.lean,v:f.v,boost:f.boost>.3,air:f.air>.12,land:f.land,brake:f.brk,slide:f.slide,look:f.look,act:f.act,at:f.at,side:f.side,hurt:B?Math.sin(this.t*14)*.8:Math.abs(f.hurt)>.08?f.hurt:0},t||.001,C);if(f.weapon&&a[f.weapon]){const dt=yf[f.weapon];f.act==="swing"&&f.st==="ride"?m.hold(f.side>0?"L":"R",Ks,dt):Ks.copy(C).multiply(ee.makeRotationFromEuler(Ln.set(-.42,.05,0)).setPosition(...P.wp)),a[f.weapon].put(Ks,at("#e8503c"),at("#ffc83c"))}if(f.act==="throw"&&f.at<.42&&(m.hold("R",Ks,.02),a[this.def.throw].put(Ks)),f.shield>0&&(this.at(f.s,f.x,f.y+f.gy+.85*f.K,0,0,0,(f.shield<1.5&&Math.sin(this.t*20)>0?.9:1.05)*(1+(f.N-.95)*.75)*f.K,ee),this.bub.setMatrixAt(o++,ee)),!t||f.s>l+120)continue;const D=!f.air&&f.st==="ride",W=i.head(f.s),k=Wi(Math.sin(W),0,Math.cos(W)),$=(dt,pt,Yt=0)=>(Ie.set(Yt,dt,pt).applyMatrix4(C),{x:Ie.x,y:Ie.y,z:Ie.z}),J=P.two?-.75:-P.hl*.62,ct=()=>P.track*(Math.random()<.5?-1:1);f.big>0&&Math.random()<t*26&&r.add({...$(U(.1,1.4),U(-1,1),U(-.8,.8)),sh:5,c:Qt([at("#c07cff"),re,at("#ff9ad0")]),vx:k.x*f.v,vy:U(1,3),vz:k.z*f.v,vr:6,s0:.5,s1:.05,T:.5}),f.mag>0&&Math.random()<t*8&&r.add({...$(.5,9),sh:3,c:at(Math.random()<.5?"#ff4a62":"#fff4dc"),vx:k.x*(f.v-22),vz:k.z*(f.v-22),s0:2.2,s1:.5,T:.36,al:.6});const Pt=this.vfx,It=this.hooks.low,[qt,Zt,Z]=P.tail,st=[1,-1];if(f.pop=Math.max(0,(f.pop||0)-t),f.fk=ne(f.fk||0,f.boost>0&&f.st==="ride"?1:0,12,t),f.fk>.06||f.pop>0){const dt=f.boost>1.4?at("#ff5a9c"):at("#ff7a2c"),pt=Math.max(f.fk,f.pop*5);for(const Yt of Z?st:[1])Pt.flame(C,Z*Yt,qt,Zt,(.45+1.05*f.fk+f.pop*2)*(P.big?1.25:1),(.55+.65*pt)*(P.big?1.3:1),dt,f.i*3+Yt)}if(f.boost>0&&f.st==="ride"&&(Math.random()<t*30&&r.add({...$(qt,Zt-1.1,Z*Qt(st)),sh:2,len:U(.3,.8),c:Qt([at("#ffd84c"),at("#ff8a2c"),re]),vx:k.x*f.v*.5+U(-3,3),vy:U(0,4),vz:k.z*f.v*.5+U(-3,3),g:9,s0:.1,s1:.02,T:U(.2,.45)}),Math.abs(f.s-l)<60))for(const dt of st)Pt.trail(f.i*4+(dt>0?0:1),$(qt,Zt-.2,Z*dt||.16*dt),.07+.03*(P.big||0),f.boost>1.4?at("#ff8ac0"):at("#ffb84c"),.3);const bt=this.def.snow?re:at("#e0cbc4");if(f.slide&&D){const dt=f.charge>2.3?2:f.charge>1.35?1:f.charge>.6?0:-1;if(dt>=0&&(Math.random()<t*80&&r.add({...$(.08,J,ct()),sh:2,len:U(.3,.8),c:Math.random()<.3?re:$r[dt],vx:k.x*f.v*.55+U(-4,4),vy:U(1,6),vz:k.z*f.v*.55+U(-4,4),g:14,s0:.12,s1:.03,T:U(.2,.45)}),Math.abs(f.s-l)<60))for(const pt of P.track?st:[1])Pt.trail(f.i*4+(pt>0?2:3),$(.1,J,P.track*pt),.1+dt*.035,$r[dt],.26+dt*.08);Math.random()<t*(It?34:70)&&r.add({...$(.16,J-.2,ct()),c:Math.random()<.25?[bt[0]*.88,bt[1]*.86,bt[2]*.92]:bt,vx:k.x*f.v*.42-k.z*f.slide*U(1,4),vy:U(.4,1.9),vz:k.z*f.v*.42+k.x*f.slide*U(1,4),dr:1.2,s0:.35,s1:U(1.3,2.3),T:U(.45,.8),al:.88})}else D&&(f.slip>.1||f.brk&&f.v>12||f.v<17&&f.ax>7)&&Math.random()<t*34&&r.add({...$(.12,J,ct()),c:bt,vx:k.x*f.v*.5,vy:U(.3,1.2),vz:k.z*f.v*.5,s0:.28,s1:1.1,T:.45,al:.75});if(f.rub&&D&&f.v>9){const dt=Math.sign(f.x);Math.random()<t*75&&r.add({...this.P(f.s+U(-f.N,f.N)*.7,f.x+dt*f.W,U(.25,.75)),sh:2,len:U(.4,1.2),c:Qt([at("#ffd060"),re,at("#ff8a3c")]),vx:k.x*f.v*U(.3,.9)+U(-2,2),vy:U(1,5),vz:k.z*f.v*U(.3,.9)+U(-2,2),g:15,s0:.1,s1:.02,T:U(.2,.5)}),f===n&&(this.shake=Math.max(this.shake,.1))}if(this.def.snow&&D&&f.v>24&&!It&&Math.random()<t*16&&r.add({...$(.08,J,ct()),c:re,vx:k.x*f.v*.6+U(-1,1),vy:U(.6,2),vz:k.z*f.v*.6+U(-1,1),g:4,s0:.12,s1:.45,T:.4,al:.7}),(f.slide||f.brk)&&D&&f.v>9&&f.s-(f.sk||0)>.9){const dt=f.x+(f.slide?-f.slide*.32:0);P.track?(this.skidAt(f.s+J,dt-P.track,1.1),this.skidAt(f.s+J,dt+P.track,1.1)):this.skidAt(f.s-.7,dt,1.1),f.sk=f.s}D&&Math.abs(f.x)>Ot-.2&&f.v>12&&Math.random()<t*46&&r.add({...$(.1,J,ct()),c:this.def.snow?re:Qt([at("#e8c08c"),at("#c8a06c")]),vx:k.x*f.v*.35+U(-1.5,1.5),vy:U(1,3),vz:k.z*f.v*.35+U(-1.5,1.5),g:5,s0:.3,s1:1.2,T:.55,al:.9}),f.hp<30&&f.st==="ride"&&Math.random()<t*12&&r.add({...$(P.tail[0]+.15,P.tail[1]*.8),c:at("#6a5478"),vx:k.x*f.v*.62,vy:1.5,vz:k.z*f.v*.62,s0:.16,s1:.6,T:.5,al:.55})}this.bub.count=o,o&&(this.bub.instanceMatrix.needsUpdate=!0);for(const f of e.cars){if(f.fl){this.at(f.s,f.x,f.y+(1-Math.cos(f.r2))*f.h*.5+i.gy(f.s,f.x),(f.dir<0?Math.PI:0)+f.r1,0,f.r2,1,ee),a[f.k]?.put(ee,at(f.a),at(f.b),f.wob);continue}this.at(f.s,f.x,0,f.dir<0?Math.PI:0,(f.dir<0?1:-1)*Math.atan(i.slope(f.s)),Math.sin(this.t*40)*.05*f.sh+Math.sin(this.t*3+f.wob)*.012,1,ee),a[f.k+(f.s-l>62?"~":"")]?.put(ee,at(f.a),at(f.b),f.wob)}const h=this.orbs;h.begin();for(const f of e.crates)!(f.off>0)&&f.born>=0&&f.s>l-8&&f.s<l+180&&h.put(i,f,e.clock-f.born,this.t,f.s-l);h.end();for(const f of e.coins)!f.off&&f.s>l-6&&f.s<l+150&&(this.at(f.s,f.x,f.y,this.t*3.2+f.s*.2,0,0,1.05,ee),a.coin.put(ee));for(const f of e.ramps)f.s>l-20&&f.s<l+330&&(this.at(f.s,f.x,0,0,null,0,1,ee),ee.scale(Li.set(1.3,1,1)),a.ramp.put(ee));for(const f of e.cones)f.s>l-10&&f.s<l+130&&f.hit<3&&(this.at(f.s,f.x,f.y,0,f.rot,f.rot*.6,1.15,ee),a.cone.put(ee));let u=0;for(const f of e.pads)f.s>l-10&&f.s<l+220&&u<12&&(this.at(f.s,f.x,.045,0,null,0,1,ee),this.pad.setMatrixAt(u++,ee));this.pad.count=u,u&&(this.pad.instanceMatrix.needsUpdate=!0);for(const f of e.shots)if(!(f.s<l-40||f.s>l+260))if(f.k==="banana")this.at(f.s,f.x,.02,f.s,null,0,1.7,ee),a.banana.put(ee);else if(f.k==="cracker")this.at(f.s,f.x,.16+Math.abs(Math.sin(f.t*16))*.3,f.rot,f.t*9,0,.5,ee),a.p_crackers.put(ee),t&&Math.random()<t*30&&r.add({...this.P(f.s,f.x,.6),sh:2,len:.4,c:at("#ffd84c"),vx:U(-3,3),vy:U(1,4),vz:U(-3,3),s0:.1,s1:.02,T:.25});else if(f.k==="rocket"){if(this.at(f.s,f.x,f.y,0,0,this.t*9,1.5,ee),a.rocket.put(ee),t&&(f.id||="r"+(this.rid=(this.rid||0)+1),this.vfx.trail(f.id,this.P(f.s-.7,f.x,f.y),.2,at("#ff9a5c"),.5),this.vfx.flame(ee,0,0,-.55,1.1,.9,at("#ff7a2c"),f.s)),t&&Math.random()<t*70){const m=this.P(f.s-.6,f.x,f.y);r.add({...m,c:Qt([at("#ffd84c"),at("#ff7a3c"),at("#e8d4dc")]),vy:.6,s0:.35,s1:.9,T:.4})}}else this.at(f.s,f.x,f.y,0,f.rot,0,1.6,ee),a[this.def.throw].put(ee);if(this.walls.draw(e,l,t,this.at.bind(this)),n.st==="ride"&&!n.done&&this.mode==="race"&&["rocket","rocket3","throw"].includes(n.item)){const f=e.ahead(n,n.item==="throw"?75:150);f&&this.vfx.aim(this.P(f.s,f.x,f.y+1.2*f.K+(f.gy||0)),"#ff4f45",this.t)}if(t){this.beasts.update(t);for(const f of e.beasts)Math.abs(f.s-l)<230&&(this.at(f.s,f.x,i.gy(f.s,f.x),f.run!==void 0?0:f.dir>0?-Math.PI/2:Math.PI/2,0,0,1,ee),this.beasts.put(ee,f.mode),f.run!==void 0&&Math.random()<t*13&&r.add({...this.P(f.s-1,f.x,.2),c:this.def.snow?re:at("#d8b090"),vy:1,s0:.4,s1:1.1,T:.4,al:.9}));this.beasts.end()}if(a.gondola){const f=this.scen.gond;i.H(f.s);for(let m=0;m<7;m++){const M=(this.t*.018+m/7)%1*2,x=M<1?ie(-70,70,M):ie(70,-70,M-1);i.pos(f.s+(M<1?2.6:-2.6),x,12.4+Math.abs(x)*.05,Ie),Ln.set(0,i.head(f.s)+Math.PI/2,Math.sin(this.t*1.3+m)*.05),ee.compose(Ie,_s.setFromEuler(Ln),Li.set(1,1,1)),a.gondola.put(ee,at(["#e8503c","#38b0b0","#ffc83c"][m%3]),oo,0,1)}}for(const f in a)a[f].end();this.fleet.end();const p=this.crRange.some(([f,m])=>l>f-140&&l<m+12);for(const f of this.cr)f.mesh.visible=p;this.weather(t),this.camera(t);const d=this.world.update(l,this.cam.position);Hv(d),this.scen.update(this.camS??l);const g=n.done?1:n.place;if(this.world.u.uRings.value=ne(this.world.u.uRings.value,g,3,t||.001),this.stormK>0){const f=this.stormK;Ee.uFogR.value.set(ie(d.fogN,14,f),ie(d.fogF,150,f))}this.world.u.uMe.value.set(n.x,n.s,n.st==="ride"?Math.max(d.night,Ee.uDark.value):0);const v=i.zone(l);if(v!==this.lastZone&&this.mode==="race"&&(this.lastZone>=0||e.time>2.6)){const f=i.zones[v].name;(this.lastZone<0||i.zones[this.lastZone].name!==f)&&this.hooks.zone?.(f),this.lastZone=v}this.vfx.speed=n.st!=="ride"||this.mode!=="race"?0:ft((n.boost>0?.75:0)+(n.v-47)/30,0,1),this.fx.update(t),this.vfx.update(t,this.cam.position,this.cam.aspect),this.R.render(this.sc,this.cam)}weather(t){if(!t)return;const e=this.race,n=this.cam.position,i=this.track.head(this.focus),r=e.me.v,a=Ee.uNight.value;if(!this.hooks.low&&Math.random()<t*(a>.5?22:9)){const c=U(8,40),l=U(-13,13),h={x:n.x+Math.sin(i)*c-Math.cos(i)*l,z:n.z+Math.cos(i)*c+Math.sin(i)*l};a>.5?this.fx.add({...h,y:n.y+U(-1.6,3),sh:5,c:Qt([at("#ffb03c"),at("#ffdc7c"),at("#ff7a3c")]),vx:U(-1,1),vy:U(.6,2.2),vz:U(-1,1),s0:.16,s1:.02,T:U(1,1.8)}):this.def.snow||this.fx.add({...h,y:n.y+U(0,6),sh:4,c:Qt([at("#ff8a4c"),at("#ffc83c"),at("#ff7ab0")]),vx:U(-2,2),vy:U(-1.6,-.4),vz:U(-2,2),vr:U(-6,6),s0:.16,s1:.14,T:1.8})}this.stormK=ne(this.stormK,e.storm>0?1:0,3,t);const o=this.def.snow?26+this.stormK*160:this.stormK*30;for(let c=0;c<6;c++)if(Math.random()<t*o/6){const l=U(8,34),h=U(-14,14);this.fx.add({x:n.x+Math.sin(i)*l-Math.cos(i)*h,y:n.y+U(0,8),z:n.z+Math.cos(i)*l+Math.sin(i)*h,c:re,vx:U(-1,1),vy:U(-2.4,-.8),vz:U(-1,1),s0:.1,s1:.1,T:1.4,al:.9})}if(e.me.boost>0||r>50){for(let c=0;c<3;c++)if(Math.random()<t*24){const l=U(18,46),h=Math.random()<.5?-1:1,u=h*U(3.4,9);this.fx.add({x:n.x+Math.sin(i)*l-Math.cos(i)*u,y:n.y+U(-1.6,3.6),z:n.z+Math.cos(i)*l+Math.sin(i)*u,sh:2,c:re,len:U(5,10),dx:Math.sin(i),dy:this.track.slope(this.focus+20),dz:Math.cos(i),s0:.07,s1:.05,T:.5,al:.75})}}if(this.finT&&this.t-this.finT<6&&Math.random()<t*2.6){const c=this.P(this.focus+U(22,46),U(-18,18),U(10,19)),l=at(Qt(["#ff4f45","#ffc02c","#2fd6c4","#ff8ac0","#a86cf0"]));this.fx.add({...c,sh:1,c:re,s0:1,s1:5,T:.2}),this.fx.burst(c,26,h=>{const u=h/26*hr,p=U(-.7,.9),d=U(8,11);return{sh:2,len:U(.9,1.6),c:h%4?l:re,vx:Math.cos(u)*d*Math.cos(p),vy:Math.sin(p)*d+2,vz:Math.sin(u)*d*Math.cos(p),g:7,dr:1.2,s0:.22,s1:.04,T:U(.8,1.3)}}),this.hooks.event?.("firework")}if(this.finT&&this.t-this.finT<5&&Math.random()<t*50){const c=this.P(this.focus+U(4,16),U(-8,8),U(6,9));this.fx.add({...c,sh:4,c:Qt(["#e8503c","#ffc83c","#38b0b0","#fff4dc","#f07a90"].map(at)),vx:U(-1,1),vy:U(-2.5,-1),vz:U(-1,1),vr:U(-9,9),s0:.34,s1:.3,T:2.6})}}camera(t){const e=this.race,n=e.me,i=this.track,r=this.cam,a=t||.001;if(this.mode==="title"){const P=this.t*.22+2.5,S=this.hero||{r:Oe[n.kind].tr,h:Oe[n.kind].tr>4.5?.75:.35};i.pos(n.s,n.x,.86,Ie);const w=i.head(n.s),L=Math.sin(P*.7)*.45-.72;r.position.set(Ie.x+Math.sin(w+L)*S.r,Ie.y+S.h-.2,Ie.z+Math.cos(w+L)*S.r),r.fov=40,r.lookAt(Ie),r.setViewOffset(1e3,1e3/r.aspect,-120,0,1e3,1e3/r.aspect),r.updateProjectionMatrix(),this.camS=n.s,this.light(n.s);return}r.view&&r.clearViewOffset();const o=n.st==="crash",c=ft(n.v/50,0,1.4),l=this.focus;this.cs=(Math.abs(l-this.cs)>60,l);const h=o&&!n.c.spin?ie(n.rx,n.x,n.c.ph>1?.6:0):n.x;this.cx=ne(this.cx,h*.86,o?4:7.5,a),this.cy=ne(this.cy,o?0:n.y*.72+(n.gy||0)*.8,6,a);const[u,p]=Oe[n.kind].cam,d=(n.K-1)*1.9,g=this.mode==="over"?6.8:ie(3.9,4.6,ft(c))+u+d+(n.boost>0?.55:0)+(o?1.2:0),v=this.mode==="over"?1.9:1.98+p+d*1.05+(o?.8:0),f=this.up=ne(this.up??v,v,5,a);this.bk=ne(this.bk??g,g,4,a);let m=l-this.bk,M=0;this.mode==="over"&&(this.oa=ne(this.oa||0,1,.9,a),M=this.oa*2.35);const x=this.P(m,this.cx,0),_=Math.max(i.H(m),i.H(l)-1.2);x.y=_+f+this.cy,this.cyaw=ne(this.cyaw||0,o||M?0:ft(n.psi,-.7,.7),4.5,a);const E=this.P(l+8,ie(this.cx,h,.5)*.9+this.cyaw*2.6,1.05+this.cy*.9+n.hv*.5);if(x.y+=n.hv*.4,M){const P=this.P(l,n.x,1),S=i.head(l)+Math.PI+M,w=Oe[n.kind].tr+.7;x.set(P.x+Math.sin(S)*w,P.y+.7,P.z+Math.cos(S)*w),E.lerp(P,ft(this.oa*1.3))}this.shake=ne(this.shake,0,7,a);const T=this.shake*.35;x.x+=Math.sin(this.t*71)*T,x.y+=Math.sin(this.t*83+1)*T,r.position.copy(x),r.up.set(0,1,0),r.lookAt(E),this.rl=ne(this.rl||0,o||M?0:n.lean*(Oe[n.kind].two?.2:.12),5,a),r.rotateZ(-this.rl);const C=this.mode==="over"?46:56+c*8+(n.boost>0?10:0);this.fov=ne(this.fov,C,5,a),r.fov=this.fov,r.updateProjectionMatrix(),this.camS=m+4,this.light(l)}light(t){const e=this.mode==="title"||this.mode==="over"?1:0;this.kf=ne(this.kf??e,e,2.5,.016);const n=this.def.key,i=e||this.kf>.01?this.track.head(t):0;Li.set(-.62,.5,.6).normalize().applyAxisAngle(B1.set(0,1,0),i),Ee.uSun.value.set(...n).normalize().lerp(Li,this.kf).normalize(),this.L.shadow.camera.updateProjectionMatrix();const r=this.P(t+24,0,0),a=96/this.L.shadow.mapSize.x*4;r.x=Math.round(r.x/a)*a,r.z=Math.round(r.z/a)*a,this.L.target.position.copy(r),this.L.position.copy(r).addScaledVector(Ee.uSun.value,95),this.L.target.updateMatrixWorld()}warm(){const t=[];this.sc.traverse(e=>{const n=e.geometry;t.push([e,e.visible,e.count,n?.instanceCount,e.frustumCulled]),e.visible=!0,e.isMesh&&(e.frustumCulled=!1,e.isInstancedMesh&&!e.count&&(e.count=1),n.isInstancedBufferGeometry&&!n.instanceCount&&(n.instanceCount=1))}),this.R.render(this.sc,this.cam);for(const[e,n,i,r,a]of t)e.visible=n,e.isMesh&&(e.frustumCulled=a,e.isInstancedMesh&&(e.count=i),e.geometry.isInstancedBufferGeometry&&(e.geometry.instanceCount=r))}resize(t,e){this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}dispose(){this.sc.traverse(t=>{t.geometry?.dispose(),t.skeleton?.dispose(),t.isInstancedMesh&&t.dispose()}),this.world.dispose(),this.scen.dispose(),this.fx.dispose(),this.fleet.dispose(),this.orbs.dispose(),this.walls.dispose(),this.vfx.dispose();for(const t in this.riders)this.riders[t].dispose();this.sc.traverse(t=>{t.isInstancedMesh&&t.dispose()}),this.L.shadow.map?.dispose(),this.R.renderLists.dispose()}}const gs=[{id:"breck",hero:[330,0],name:"BRECKENRIDGE",sub:"MAIN STREET TO LOVELAND",place:"COLORADO",snow:1,peaks:1,drive:"right",h0:46,glow:[.1,.2],key:[.55,.62,-.42],after:90,zones:[{name:"MAIN STREET",pal:"dayS",left:"street",right:"street",path:[[240,0,-1],[150,12,-2],[150,-18,-3],[120,8,-1]]},{name:"BLUE RIVER",pal:"dayS",left:"meadow",right:"wood",path:[[160,28,-4],[200,-46,-7],[180,32,-2],[180,28,-8],[160,-38,-5]]},{name:"FRISCO",pal:"peachS",left:"street",right:"street",path:[[140,12,-3],[120,-20,-1],[120,14,-3]]},{name:"DILLON DAM ROAD",pal:"peachS",left:"shore",right:"meadow",path:[[180,26,-2.5],[240,-34,0],[140,14,0]]},{name:"DILLON DAM ROAD",pal:"mauveS",left:"causeway",right:"causeway",bridge:[10,330],path:[[180,20,.6],[160,-16,0]]},{name:"I-70 EAST",pal:"mauveS",left:"cliff",right:"drop",path:[[200,42,13],[220,-62,15],[200,60,14],[220,-58,15],[180,30,11],[130,0,4]]},{name:"EISENHOWER TUNNEL",pal:"fireS",left:"wall",right:"wall",path:[[260,0,1]],tunnel:[6,250]},{name:"LOVELAND",pal:"fireS",left:"rise",right:"drop",path:[[200,-34,-12],[220,46,-15],[180,-24,-9],[240,0,-4]]}],humps:[[1010,3,70],[1370,3.2,72],[3560,3.6,80],[4640,4.2,90]],ramps:[[1130,3.2],[1840,-2],[2700,0],[3470,4.4],[4420,1.5],[4800,-2.5]],beasts:[[960,"elk",3],[1420,"elk",2],[3250,"elk",2]],cones:[[470,3.4],[2300,-3.4],[3700,3.4]],throw:"snowball",stick:"hockey",sticks:["ski","hockey","shovel"],drink:"HOT COCOA",storm:"WHITEOUT",herd:"elk"},{id:"chennai",hero:[260,1.6],name:"CHENNAI",sub:"MARINA BEACH TO CUDDALORE",place:"TAMIL NADU",snow:0,peaks:0,drive:"left",h0:3.2,glow:[.22,.17],key:[.55,.64,-.36],after:90,zones:[{name:"MARINA BEACH",pal:"peach",left:"beach",right:"street",path:[[260,0,0],[180,-14,0],[180,18,.8],[140,-8,0]]},{name:"CHENNAI",pal:"day",left:"street",right:"street",path:[[160,28,1],[180,-42,0],[200,36,1.4],[180,-36,0],[180,18,-1]]},{name:"EAST COAST ROAD",pal:"jungle",left:"lagoon",right:"meadow",path:[[220,-20,0],[200,42,1],[220,-52,0],[200,46,0],[220,-24,-1]]},{name:"MUTTUKADU BRIDGE",pal:"jungle",left:"causeway",right:"causeway",bridge:[14,346],path:[[180,10,1.4],[180,-12,-1]]},{name:"MAHABALIPURAM",pal:"mauve",left:"beach",right:"meadow",path:[[200,-26,0],[220,44,.8],[220,-46,0],[220,28,-.6]]},{name:"PUDUCHERRY",pal:"mauve",left:"beach",right:"street",path:[[220,12,0],[200,-22,0],[220,16,0]]},{name:"CUDDALORE",pal:"fire",left:"lagoon",right:"street",path:[[200,-24,0],[200,34,1],[180,-12,0],[260,0,0]]}],humps:[[960,3.6,80],[1290,3.6,80],[2180,3.2,72],[3560,3.2,76]],ramps:[[620,3],[1520,-3],[2020,2.5],[2900,0],[3760,3],[4460,-3],[5040,2]],beasts:[[1120,"cow",2],[2240,"cow",3],[3300,"cow",2],[4760,"cow",2]],cones:[[420,-3.4],[1390,3.4],[2560,-3.4],[4200,3.4]],throw:"coconut",stick:"cricketbat",sticks:["cricketbat","lathi","cricketbat"],drink:"FILTER KAAPI",storm:"POWER CUT",herd:"cow"}],wn={get:s=>{try{return localStorage[s]}catch{return}},set:(s,t)=>{try{localStorage[s]=t}catch{}}},Ms=new URLSearchParams(location.search);Ms.get("view")?kf(()=>import("./view-DaDEnPoy.js"),[],import.meta.url).then(s=>Ms.get("view")==="poses"?s.poses(Ms):s.view(Ms)).catch(s=>console.error(s.stack)):G1().catch(s=>{console.error(s.stack||s),document.querySelector(".load")?.replaceChildren(document.createTextNode("This phone could not start the 3D view. Try Chrome or Safari, up to date."))});async function G1(){const s=document.getElementById("app"),t=document.getElementById("ui"),e=document.getElementById("c"),n=(b,nt,j=t)=>{const At=document.createElement("div");return At.className=b,At.innerHTML=nt,j.append(At),At},i=n("load","<div></div>",s),r=new Bv(s),a=new L1,o=new kv({canvas:e,antialias:!0,powerPreference:"high-performance"});o.toneMapping=En,o.shadowMap.enabled=!0,o.shadowMap.type=js;const c=r.touch,l=navigator.deviceMemory||4,h=c&&l<=3;let u=Math.min(devicePixelRatio||1,2),p=h?.7:1,d=null;const g=()=>{o.setPixelRatio(u*p),o.setSize(r.w,r.h,!1),d?.resize(r.w,r.h)};r.onLayout=g,g();const v=new R1(t);v.place(r);let f=+(wn.get("rh_track")||0)%gs.length,m=Object.keys(Gi).filter(b=>b!=="cop"),M=Math.max(0,m.indexOf(wn.get("rh_who")||"punk")),x="title",_=Math.max(0,In.indexOf(wn.get("rh_kind")||"sport"));const E=Object.keys(_i);let T=Math.max(0,E.indexOf(Ms.get("level")||wn.get("rh_lvl")||"normal"));const C=(b,nt)=>`<div class="pick p${b}"><div class="ar tap" data-a="${nt}-1"></div><div class="t tap" data-a="${nt}1"></div><div class="ar r tap" data-a="${nt}1"></div></div>`,P=n("scr title",`<div class="logo t"><span>RASH</span><span>HOUR</span></div>${C(1,"t")}${C(2,"w")}${C(3,"k")}${C(4,"l")}<div class="ride t tap" data-a="ride">RIDE</div><div class="corner"><div class="t tap" data-a="home">ALL GAMES</div><div class="t tap" data-a="guide">POWER-UPS</div><div class="t tap" data-a="snd"></div></div><div class="keys t">ARROWS STEER &nbsp;·&nbsp; SPACE SLIDE &nbsp;·&nbsp; J KICK OR RAM &nbsp;·&nbsp; K HIT &nbsp;·&nbsp; L POWER-UP</div>`),S=n("scr over",""),w=n("scr paus",'<div class="t y tap" data-a="resume">KEEP RIDING</div><div class="t tap" data-a="guide">POWER-UPS</div><div class="t tap" data-a="again">START AGAIN</div><div class="t tap" data-a="menu">CHANGE RIDE, CITY OR LEVEL</div>'),L=n("scr guide tap",""),B=n("how","<p>SLIDE YOUR THUMB<br>TO STEER</p><p>HOLD SLIDE IN BENDS<br>LET GO TO BOOST</p>"),O=b=>{x=b,P.classList.toggle("on",b==="title"),S.classList.toggle("on",b==="over"),w.classList.toggle("on",b==="pause"),L.classList.remove("on"),r.live=b==="race"||b==="count",r.live||B.classList.remove("on")},H=()=>{const b=gs[f];P.querySelector(".p1 .t").innerHTML=`${b.name}<small>${b.sub}</small>`,P.querySelector(".p2 .t").innerHTML=`${ia[m[M]]}<small>${X[m[M]]}</small>`,P.querySelector(".p3 .t").innerHTML=`${Oe[In[_]].name}<small>${Oe[In[_]].sub}</small>`,P.querySelector(".p4 .t").innerHTML=`${_i[E[T]].name}<small>${_i[E[T]].sub}</small>`,P.querySelector(".p4").dataset.l=E[T],P.querySelector("[data-a=snd]").textContent=a.on?"SOUND ON":"SOUND OFF"},X={punk:"LEFT HOME AT NOON",vex:"NEVER LOST A STARING CONTEST",farmer:"HAS A FIELD TO GET BACK TO",beach:"FORGOT HIS SHOES",worker:"ON HIS LUNCH BREAK",suit:"HAS A MEETING AT SIX",sarge:"DOES NOT DO SECOND PLACE",king:"KING OF WHAT, HE WON’T SAY"},D=b=>ga(b,Pt()),W=()=>{L.dataset.a="shut",L.innerHTML=Object.keys(er).map(b=>`<div class="col" style="--c:${er[b].c}"><h3 class="t">${er[b].t}</h3>${Object.keys(Ce).filter(nt=>Ce[nt].f===b).map(nt=>`<div class="it">${v.icon(nt,Pt())}<p class="t">${D(nt)}<small>${Ce[nt].d}</small></p></div>`).join("")}</div>`).join("")+'<div class="ok t">OK</div>',P.classList.remove("on"),w.classList.remove("on"),L.classList.add("on")},k={};let $=0;const J=[988,1319],ct={low:h,zone:b=>v.zone(b),event(b,nt,j,At,Q,R){const y=d.race.me,N=nt&&y?ft(((nt.x??0)-y.x)/6,-.8,.8):0,q=.93+Math.random()*.14,tt=V=>ia[V.id];if(b==="hit"&&R){const V=j,wt=At;if(a.play(wt==="kick"?"kick"+(1+(Math.random()*2|0)):wt==="swing"?"stick"+(1+(Math.random()*2|0)):wt==="throw"?"splat":wt==="ram"?"clang":wt==="squash"||wt==="shock"?"thud":"hit"+(1+(Math.random()*2|0)),Q||V===y?.9:.45,q,N),Q)try{navigator.vibrate?.(35)}catch{}}if((b==="kick"||b==="swing"||b==="punch"||b==="throw"||b==="ram")&&R&&a.play("whoosh",Q?.4:.15,1.35*q,N),b==="crash"&&R)if(a.play("crash",Q?.9:.5,q,N),Q){a.play("rubble",.5,1,0),v.msg({oncoming:"WRONG LANE",car:"MIND THE TRAFFIC",banana:"BANANA",cow:"SORRY, COW",elk:"SORRY, ELK",herd:"TRAMPLED",crackers:"FIRECRACKERS",shock:"FLATTENED",squash:"SQUASHED",edge:"THE WALL WON",wall:j?"INTO THE WALL":0}[At]||(j?tt(j)+" GOT YOU":nt.V.two?"OFF THE BIKE":"SPUN OUT"),"r");try{navigator.vibrate?.(90)}catch{}}else j===y&&(v.msg(nt.cop?"THE LAW IS DOWN":tt(nt)+(At==="squash"||At==="shock"?" IS FLAT":nt.V.two?" IS OFF":" SPUN OUT"),"g"),Math.random()<.3&&a.say("war_look_out"));if(b==="thump"&&R&&a.play("thud",Q?.8:.4,q,N),b==="smash"&&R&&a.play("glass",.5,q,N),b==="clang"&&Q&&a.play("clang",.5,q),b==="scrape"&&R&&a.play("clang",Q?.45:.2,1.25*q,N),b==="bump"&&a.play("clang",.3,.9*q),b==="boom"&&R&&a.play("boom",.8,q,N),b==="splat"&&R&&a.play("splat",.4,1.2*q,N),b==="slip"&&R&&a.play("slip",.7,1.2,N),b==="cone"&&a.play("hit1",.35,1.5),b==="moo"&&a.moo(j.kind),b==="honk"&&a.horn(nt.k,ft((nt.x-y.x)/6,-.8,.8)),b==="land"&&Q&&j>.3&&a.play("thud",.4*j,1.2),b==="coin"){const V=performance.now();J[2]=V-$<700?Math.min(5,(J[2]||0)+1):0,$=V;const wt=2**(J[2]/12);a.tone(J[0]*wt,J[0]*wt,.07,.1,"triangle"),a.tone(J[1]*wt,J[1]*wt,.22,.1,"triangle",.06)}if(b==="crate"&&(a.play("crate",.6,q),j.k!=="?"&&!y.item2&&v.fly(j.k,r)),b==="spare"&&v.msg("+3 COINS","s",700),b==="roll")for(let V=0;V<8;V++)a.tone(620+V*45,620+V*45,.04,.07,"triangle",V*.085);if(b==="charge"&&Q){const V={.6:1,1.35:1.26,2.3:1.5}[j];a.tone(330*V,495*V,.14,.12,"triangle")}if((b==="boost"||b==="pad")&&Q&&a.play("launch",.6,.7+(j||1)*.08),b==="item"&&Q&&(a.tone(523,523,.08,.12,"triangle"),a.tone(784,784,.16,.12,"triangle",.08),(k[j]=(k[j]||0)+1)<3)){const V=v.msg(`${D(j)}<small>${Ce[j].d}</small>`,"p",1700);V.style.color=Ce[j].c}if(b==="gear"&&Q&&j>0&&a.tone(170,62,.07,.1,"square"),b==="firework"&&a.play("boom",.22,1.5*q,Math.random()-.5),b==="bolt"&&a.play("boom",.4,1.7*q,N),b==="wall"&&R){const V=At;if(a.play(V>.4?"crash":"clang",Q?.3+V*.5:.15+V*.2,(V>.4?1.25:1.1)*q,N),Q)try{navigator.vibrate?.(20+V*50|0)}catch{}}if(b==="bricks"&&Math.abs(j.s-y.s)<90){const V=Q?1:.5;if(a.play("rubble",.9*V,1.1*q,N),a.play(Pt().snow?"splat":"crash",.7*V,.8*q,N),Q){At&&v.msg("STRAIGHT THROUGH","g",800);try{navigator.vibrate?.(60)}catch{}}else j.by===y&&nt.i!==void 0&&v.msg(tt(nt)+" HIT YOUR WALL","g")}b==="use"&&Q&&((j==="rocket"||j==="rocket3")&&a.play("launch",.8,1),j==="giant"&&(a.tone(120,480,.5,.22,"sawtooth"),a.say("power_up"),v.msg("GIANT!","g")),j==="magnet"&&(a.tone(300,900,.35,.14,"triangle"),a.tone(450,1300,.35,.08,"triangle",.1)),j==="spring"&&a.tone(180,760,.32,.22,"triangle"),j==="crackers"&&a.play("slip",.4,1.7),j==="shield"&&a.tone(260,620,.3,.16,"triangle"),j==="drink"&&a.play("heal",.7),j==="storm"&&(a.play("storm",.9),v.msg(Pt().storm+"!","g")),j==="herd"&&(a.moo(Pt().herd),a.play("rubble",.6,.8)),j==="nitro"&&a.say("power_up")),b==="drop"&&Q&&a.play("slip",.4,1.5),b==="pop"&&R&&a.play("hit"+(1+(Math.random()*2|0)),.5,1.6+Math.random()*.6,N),b==="fling"&&(a.play("crash",.55,1.15*q,N),Q&&v.msg("OUT OF THE WAY","g",800)),b==="slam"&&R&&(a.play("boom",Q?.8:.4,.8,N),a.play("thud",.8,.8,N),Q&&v.msg("SHOCKWAVE","g",900)),b==="steal"&&v.msg("NICE "+{hockey:"HOCKEY STICK",cricketbat:"CRICKET BAT",lathi:"LATHI",ski:"SKI",shovel:"SHOVEL"}[j],"g"),b==="near"&&(v.msg("CLOSE ONE","s",700),a.play("whoosh",.6,.8)),b==="trick"&&v.msg(j>1.5?"HUGE AIR":"NICE AIR","g",900),b==="cop"&&v.msg("POLICE BEHIND YOU","r",1900),b==="busted"&&(v.msg("BUSTED","r",2e3),a.play("clang",.8,.7)),b==="block"&&Q&&(v.msg("BLOCKED","s",700),a.tone(620,260,.22,.16,"triangle")),b==="finish"&&Q&&bt(nt)}},Pt=()=>gs[f];async function It(){d?.dispose(),d=new V1(o,gs[f],m[M],ct,In[_],E[T]),g(),d.mode="title",d.update(.016,null),d.warm(),d.update(.016,null),window.__g=d}function qt(){a.start(),a.music("race"),d.mode="race",d.lvl=E[T],d.newRace(m[M],In[_]),d.oa=0,v.begin(d.race,Pt()),O("count"),r.used<3&&B.classList.add("on"),Z=0,Zt=Ms.get("fast")?9:3.6,st()}let Zt=0,Z=0;function st(){if(!(!c||document.fullscreenElement))try{document.documentElement.requestFullscreen?.({navigationUI:"hide"})?.then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}catch{}}function bt(b){v.msgs.innerHTML="";const nt=b.place,j=d.race.lvl,At="rh_best_"+Pt().id+(j==="normal"?"":"_"+j),Q=+(wn.get(At)||1e9),R=b.done<Q;R&&wn.set(At,b.done),a.say(nt<=3?"you_win":"you_lose"),a.play("heal",.6),setTimeout(()=>{if(x!=="race")return;d.mode="over",v.hide();const y=d.race.stats,N=nt===1?"FIRST. NOBODY SAW THAT COMING.":nt<=3?"ON THE PODIUM, SOMEHOW.":nt<=6?"LATE, BUT IN ONE PIECE.":"THE SNOWMAN WAS FASTER.",q=nt>6&&!Pt().snow?"THE COW WAS FASTER.":N,tt=()=>[...d.race.bikes].filter(V=>!V.cop).sort((V,wt)=>V.place-wt.place).map(V=>`<div class="${V.human?"me":""}">${ia[V.id]} <b>${V.place}</b></div>`).join("");S.innerHTML=`<div class="big">${nt}<i>${["","ST","ND","RD"][nt]||"TH"}</i></div><div class="say t">${q}</div><div class="st t">${_i[j].name} &nbsp; TIME <b>${fc(b.done)}</b>${R?" &nbsp;NEW BEST":` &nbsp;BEST <b>${fc(Q)}</b>`}<br>RIDERS KNOCKED OFF <b>${y.ko}</b><br>CLOSE ONES <b>${y.near}</b> &nbsp; COINS <b>${y.coins}</b> &nbsp; WALLS <b>${y.walls}</b></div><div class="board t">${tt()}</div><div class="again"><div class="t tap" data-a="menu">MENU</div><div class="t tap y" data-a="again">AGAIN</div></div>`,O("over")},1900)}const dt=()=>{x==="race"||x==="count"?(pt=x,O("pause"),a.quiet(!0)):x==="pause"&&Yt()};let pt="race";const Yt=()=>{O(pt),a.quiet(!1),Vt=performance.now()};r.onPause=dt,v.pauseB.addEventListener("pointerdown",b=>{b.stopPropagation(),dt()}),document.addEventListener("visibilitychange",()=>{document.hidden?x==="race"||x==="count"?dt():a.quiet(!0):x!=="pause"&&a.quiet(!1)});let se=!1;s.addEventListener("click",async b=>{const nt=b.target.closest?.("[data-a]")?.dataset.a;if(!(!nt||se)){if(a.start(),x==="title"&&nt!=="ride"&&a.music("menu"),a.tone(440,560,.07,.1,"triangle"),nt==="home"){location.href="../";return}if(nt==="guide")return W();if(nt==="shut"){L.classList.remove("on"),(x==="pause"?w:P).classList.add("on");return}nt==="snd"&&(a.set(!a.on),H()),x==="title"&&nt[0]==="t"&&(f=(f+ +nt.slice(1)+gs.length)%gs.length,wn.set("rh_track",f),H(),se=!0,i.classList.remove("off"),await new Promise(j=>setTimeout(j,60)),await It(),i.classList.add("off"),se=!1),x==="title"&&nt[0]==="w"&&(M=(M+ +nt.slice(1)+m.length)%m.length,wn.set("rh_who",m[M]),d.newRace(m[M]),H()),x==="title"&&nt[0]==="k"&&(_=(_+ +nt.slice(1)+In.length)%In.length,wn.set("rh_kind",In[_]),d.newRace(m[M],In[_]),H()),x==="title"&&nt[0]==="l"&&(T=(T+ +nt.slice(1)+E.length)%E.length,wn.set("rh_lvl",E[T]),d.lvl=E[T],H()),nt==="ride"&&x==="title"&&qt(),nt==="resume"&&Yt(),nt==="again"&&(a.quiet(!1),qt()),nt==="menu"&&(a.quiet(!1),v.hide(),d.mode="title",d.newRace(m[M]),d.oa=0,O("title"),a.music("menu"))}}),addEventListener("keydown",b=>{if(L.classList.contains("on")){["Enter","Space","Escape"].includes(b.code)&&L.click();return}x==="title"&&/^Digit[123]$/.test(b.code)&&(T=+b.code[5]-1,wn.set("rh_lvl",E[T]),d.lvl=E[T],H()),(b.code==="Enter"||b.code==="Space")&&(x==="title"?P.querySelector("[data-a=ride]").click():x==="over"&&b.code==="Enter"&&S.querySelector("[data-a=again]")?.click()),x==="title"&&(b.code==="ArrowLeft"||b.code==="ArrowRight")&&P.querySelector(`[data-a="w${b.code==="ArrowLeft"?-1:1}"]`).click(),x==="title"&&(b.code==="ArrowUp"||b.code==="ArrowDown")&&P.querySelector(b.code==="ArrowUp"?".p1 .r":".p3 .r").click()}),await zv(),await document.fonts.load("40px Anton").catch(()=>{}),H(),await It(),O("title"),i.classList.add("off");let Vt=performance.now(),et=0,ot=16;window.__stats=()=>({avg:+ot.toFixed(2),scale:p,calls:o.info.render.calls,tris:o.info.render.triangles}),o.info.autoReset=!1;const rt=(b,nt)=>{const j=b-Vt;Vt=b;let At=Math.min(.05,j/1e3);if(At<=0||(ot+=(Math.min(j,100)-ot)*.04,j<200&&x==="race"&&!nt&&(ot>21?++et>50&&p>.56&&(p=Math.max(.55,p-.12),et=0,ot=17,g()):et=Math.max(0,et-1)),o.info.reset(),x==="pause"||se||!d))return;r.poll(At);const Q=x==="race";if(x==="count"){Zt-=At;const R=Math.ceil(Zt);R!==Z&&R<=3&&(Z=R,R>0?(v.count(R),a.say(String(R)),a.tone(392,392,.18,.14,"triangle")):(v.count("GO"),a.say("go"),a.tone(784,784,.4,.16,"triangle"),d.race.go(),O("race"),setTimeout(()=>B.classList.remove("on"),4200)))}Q||(r.kick=r.hit=r.item=!1),d.update(At,Q?window.__bot?window.__bot(d,r):r:null),(x==="race"||x==="count")&&v.update(d.race,r),a.frame(d.race,x==="race"||x==="count")},_t=b=>{window.__manual||rt(b),requestAnimationFrame(_t)};requestAnimationFrame(_t),window.__tick=(b,nt=1/60)=>{for(let j=0;j<b;j++)rt(Vt+nt*1e3,!0)},window.__start=qt,window.__show=O,window.__ready=!0}export{li as B,le as C,Bd as D,ii as G,Ze as L,kt as M,En as N,Nc as O,xn as P,Wu as S,Xv as T,Ee as U,I as V,kv as W,kf as _,Hv as a,pn as b,yi as c,Pe as d,gs as e,Jv as f,_f as g,W1 as h,zv as l,Y1 as r,X1 as s,q1 as v};
