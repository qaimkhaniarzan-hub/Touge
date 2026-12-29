var a0=0,vf=1,o0=2;var Bl=1,l0=2,Ni=3,mi=0,on=1,ut=2;var Jt=0,Xn=1,mn=2,xf=3,yf=4,Oh=5,Wn=100,c0=101,h0=102,_f=103,Mf=104,Yr=200,u0=201,f0=202,d0=203,lh=204,ch=205,Ol=206,p0=207,zl=208,m0=209,g0=210,v0=211,x0=212,y0=213,_0=214,M0=0,b0=1,S0=2,al=3,w0=4,E0=5,T0=6,A0=7,rp=0,R0=1,C0=2,hs=0,zh=1,Hh=2,kh=3,ja=4,P0=5,Gh=6,bf="attached",L0="detached",ap=300,Ir=301,Nr=302,Fa=303,hh=304,Hl=306,qt=1e3,dn=1001,Ba=1002,Ct=1003,ol=1004;var La=1005;var xt=1006,Vh=1007;var Oi=1008;var pi=1009,D0=1010,I0=1011,Wh=1012,op=1013,ls=1014,Bn=1015,At=1016,lp=1017,cp=1018,Bi=1020,N0=1021,an=1023,U0=1024,F0=1025,Gs=1026,us=1027,B0=1028,hp=1029,O0=1030,up=1031,fp=1033,Rc=33776,Cc=33777,Pc=33778,Lc=33779,Sf=35840,wf=35841,Ef=35842,Tf=35843,dp=36196,Af=37492,Rf=37496,Cf=37808,Pf=37809,Lf=37810,Df=37811,If=37812,Nf=37813,Uf=37814,Ff=37815,Bf=37816,Of=37817,zf=37818,Hf=37819,kf=37820,Gf=37821,Dc=36492,Vf=36494,Wf=36495,z0=36283,Xf=36284,qf=36285,Yf=36286;var Ur=2300,Ws=2301,Ic=2302,jf=2400,Kf=2401,Zf=2402,H0=2500;var pp=0,kl=1,Ka=2,mp=3e3,Vs=3001,Xh=3200,k0=3201,qh=0,G0=1,pn="",mt="srgb",Gt="srgb-linear",Yh="display-p3",Gl="display-p3-linear",ll="linear",wt="srgb",cl="rec709",hl="p3";var lr=7680;var Jf=519,V0=512,W0=513,X0=514,gp=515,q0=516,Y0=517,j0=518,K0=519,uh=35044,si=35048;var Qf="300 es",fh=1035,Fi=2e3,ul=2001,fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,Da=Math.PI/180,Fr=180/Math.PI;function ni(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function fn(s,e,t){return Math.max(e,Math.min(t,s))}function jh(s,e){return(s%e+e)%e}function Z0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function J0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ia(s,e,t){return(1-t)*s+t*e}function Q0(s,e,t,n){return Ia(s,e,1-Math.exp(-t*n))}function $0(s,e=1){return e-Math.abs(jh(s,e*2)-e)}function eg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function tg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ng(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ig(s,e){return s+Math.random()*(e-s)}function sg(s){return s*(.5-Math.random())}function rg(s){s!==void 0&&($f=s);let e=$f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ag(s){return s*Da}function og(s){return s*Fr}function dh(s){return(s&s-1)===0&&s!==0}function lg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var vp={DEG2RAD:Da,RAD2DEG:Fr,generateUUID:ni,clamp:fn,euclideanModulo:jh,mapLinear:Z0,inverseLerp:J0,lerp:Ia,damp:Q0,pingpong:$0,smoothstep:eg,smootherstep:tg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:ag,radToDeg:og,isPowerOfTwo:dh,ceilPowerOfTwo:lg,floorPowerOfTwo:fl,setQuaternionFromProperEuler:cg,normalize:bt,denormalize:di},fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],b=i[7],A=i[2],w=i[5],E=i[8];return r[0]=a*v+o*y+l*A,r[3]=a*m+o*x+l*w,r[6]=a*p+o*b+l*E,r[1]=c*v+h*y+u*A,r[4]=c*m+h*x+u*w,r[7]=c*p+h*b+u*E,r[2]=d*v+f*y+g*A,r[5]=d*m+f*x+g*w,r[8]=d*p+f*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Je;function xp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hg(){let s=Oa("canvas");return s.style.display="block",s}var ed={};function Na(s){s in ed||(ed[s]=!0,console.warn(s))}var td=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nd=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Co={[Gt]:{transfer:ll,primaries:cl,toReference:s=>s,fromReference:s=>s},[mt]:{transfer:wt,primaries:cl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Gl]:{transfer:ll,primaries:hl,toReference:s=>s.applyMatrix3(nd),fromReference:s=>s.applyMatrix3(td)},[Yh]:{transfer:wt,primaries:hl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(nd),fromReference:s=>s.applyMatrix3(td).convertLinearToSRGB()}},ug=new Set([Gt,Gl]),ft={enabled:!0,_workingColorSpace:Gt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ug.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Co[e].toReference,i=Co[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Co[s].primaries},getTransfer:function(s){return s===pn?ll:Co[s].transfer}};function Lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Uc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cr,dl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=Oa("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Lr(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Lr(t[n]/255)*255):t[n]=Lr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fg=0,pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ni(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fc(i[a].image)):r.push(Fc(i[a]))}else r=Fc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dg=0,Yt=class s extends fs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=dn,i=dn,r=xt,a=Oi,o=an,l=pi,c=s.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ni(),this.name="",this.source=new pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Vs?mt:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?Vs:mp}set encoding(e){Na("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Vs?mt:pn}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ap;Yt.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,b=(f+1)/2,A=(p+1)/2,w=(h+d)/4,E=(u+v)/4,S=(g+m)/4;return x>b&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ph=class extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Na("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Vs?mt:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends ph{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ml=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mh=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),w=Math.atan2(A,p*y);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let b=o*y;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+v*b,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new L,id=new Rn,qn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Lo.subVectors(this.max,Ma),hr.subVectors(e.a,Ma),ur.subVectors(e.b,Ma),fr.subVectors(e.c,Ma),is.subVectors(ur,hr),ss.subVectors(fr,ur),Us.subVectors(hr,fr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Us.z,Us.y,is.z,0,-is.x,ss.z,0,-ss.x,Us.z,0,-Us.x,-is.y,is.x,0,-ss.y,ss.x,0,-Us.y,Us.x,0];return!Oc(t,hr,ur,fr,Lo)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,hr,ur,fr,Lo))?!1:(Do.crossVectors(is,ss),t=[Do.x,Do.y,Do.z],Oc(t,hr,ur,fr,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Po=new qn,hr=new L,ur=new L,fr=new L,is=new L,ss=new L,Us=new L,Ma=new L,Lo=new L,Do=new L,Fs=new L;function Oc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Fs.fromArray(s,r);let o=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pg=new qn,ba=new L,zc=new L,Vt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ba,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(zc)),this.expandByPoint(ba.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new L,Hc=new L,Io=new L,rs=new L,kc=new L,No=new L,Gc=new L,Br=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=rs.dot(this.direction),l=-rs.dot(Io),c=rs.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hc).addScaledVector(Io,d),f}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,i,r){kc.subVectors(t,e),No.subVectors(n,e),Gc.crossVectors(kc,No);let a=this.direction.dot(Gc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rs.subVectors(this.origin,e);let l=o*this.direction.dot(No.crossVectors(rs,No));if(l<0)return null;let c=o*this.direction.dot(kc.cross(rs));if(c<0||l+c>a)return null;let h=-o*rs.dot(Gc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mg,e,gg)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),as.crossVectors(n,Un),as.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),as.crossVectors(n,Un)),as.normalize(),Uo.crossVectors(Un,as),i[0]=as.x,i[4]=Uo.x,i[8]=Un.x,i[1]=as.y,i[5]=Uo.y,i[9]=Un.y,i[2]=as.z,i[6]=Uo.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],b=n[11],A=n[15],w=i[0],E=i[4],S=i[8],_=i[12],M=i[1],R=i[5],U=i[9],z=i[13],T=i[2],P=i[6],D=i[10],F=i[14],H=i[3],B=i[7],V=i[11],Y=i[15];return r[0]=a*w+o*M+l*T+c*H,r[4]=a*E+o*R+l*P+c*B,r[8]=a*S+o*U+l*D+c*V,r[12]=a*_+o*z+l*F+c*Y,r[1]=h*w+u*M+d*T+f*H,r[5]=h*E+u*R+d*P+f*B,r[9]=h*S+u*U+d*D+f*V,r[13]=h*_+u*z+d*F+f*Y,r[2]=g*w+v*M+m*T+p*H,r[6]=g*E+v*R+m*P+p*B,r[10]=g*S+v*U+m*D+p*V,r[14]=g*_+v*z+m*F+p*Y,r[3]=y*w+x*M+b*T+A*H,r[7]=y*E+x*R+b*P+A*B,r[11]=y*S+x*U+b*D+A*V,r[15]=y*_+x*z+b*F+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+v*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,x=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,b=h*v*c-g*u*c+g*o*f-a*v*f-h*o*p+a*u*p,A=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,w=t*y+n*x+i*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(v*d*r-u*m*r-v*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*p+n*l*p)*E,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*E,e[4]=x*E,e[5]=(h*m*r-g*d*r+g*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*p-t*l*p)*E,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*E,e[8]=b*E,e[9]=(g*u*r-h*v*r-g*n*f+t*v*f+h*n*p-t*u*p)*E,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=A*E,e[13]=(h*v*i-g*u*i+g*n*d-t*v*d-h*n*m+t*u*m)*E,e[14]=(g*o*i-a*v*i-g*n*l+t*v*l+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,v=a*h,m=a*u,p=o*u,y=l*c,x=l*h,b=l*u,A=n.x,w=n.y,E=n.z;return i[0]=(1-(v+p))*A,i[1]=(f+b)*A,i[2]=(g-x)*A,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-y)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=dr.set(i[0],i[1],i[2]).length(),a=dr.set(i[4],i[5],i[6]).length(),o=dr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let c=1/r,h=1/a,u=1/o;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Fi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===Fi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ul)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Fi){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h,g,v;if(o===Fi)g=(a+r)*u,v=-2*u;else if(o===ul)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new L,$n=new ge,mg=new L(0,0,0),gg=new L(1,1,1),as=new L,Uo=new L,Un=new L,sd=new ge,rd=new Rn,Xs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vg=0,ad=new L,pr=new Rn,Pi=new ge,Fo=new L,Sa=new L,xg=new L,yg=new Rn,od=new L(1,0,0),ld=new L(0,1,0),cd=new L(0,0,1),_g={type:"added"},Mg={type:"removed"},Nt=class s extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Xs,n=new Rn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Je}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Sa,Fo,this.up):Pi.lookAt(Fo,Sa,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(Pi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_g)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Li=new L,Vc=new L,Di=new L,mr=new L,gr=new L,hd=new L,Wc=new L,Xc=new L,qc=new L,Bo=!1,ks=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ei.subVectors(i,t),Li.subVectors(n,t),Vc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Li),l=ei.dot(Vc),c=Li.dot(Li),h=Li.dot(Vc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getUV(e,t,n,i,r,a,o,l){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),this.getInterpolation(e,t,n,i,r,a,o,l)}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),Li.subVectors(e,t),ei.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Bo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Bo=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;mr.subVectors(i,n),gr.subVectors(r,n),Wc.subVectors(e,n);let l=mr.dot(Wc),c=gr.dot(Wc);if(l<=0&&c<=0)return t.copy(n);Xc.subVectors(e,i);let h=mr.dot(Xc),u=gr.dot(Xc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(mr,a);qc.subVectors(e,r);let f=mr.dot(qc),g=gr.dot(qc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(gr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return hd.subVectors(r,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(hd,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Yc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=jh(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yc(a,r,e+1/3),this.g=Yc(a,r,e),this.b=Yc(a,r,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=Uc(e.r),this.g=Uc(e.g),this.b=Uc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ft.fromWorkingColorSpace(Sn.copy(this),e),Math.round(fn(Sn.r*255,0,255))*65536+Math.round(fn(Sn.g*255,0,255))*256+Math.round(fn(Sn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Sn.copy(this),t);let n=Sn.r,i=Sn.g,r=Sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=mt){ft.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,i=Sn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Oo);let n=Ia(os.h,Oo.h,t),i=Ia(os.s,Oo.s,t),r=Ia(os.l,Oo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new pe;pe.NAMES=yp;var bg=0,wn=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Xn,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lh&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==al&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ui=Sg();function Sg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function wg(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=fn(s,-65504,65504),Ui.floatView[0]=s;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Eg(s){let e=s>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(s&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var Za={toHalfFloat:wg,fromHalfFloat:Eg},Xt=new L,zo=new fe,Fe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}};var vl=class extends Fe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xl=class extends Fe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Fe{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Tg=0,Vn=new ge,jc=new Nt,vr=new L,Fn=new qn,wa=new qn,rn=new L,Xe=class s extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?xl:vl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ye(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Fn.min,wa.min),Fn.expandByPoint(rn),rn.addVectors(Fn.max,wa.max),Fn.expandByPoint(rn)):(Fn.expandByPoint(wa.min),Fn.expandByPoint(wa.max))}Fn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),rn.add(vr)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<o;M++)c[M]=new L,h[M]=new L;let u=new L,d=new L,f=new L,g=new fe,v=new fe,m=new fe,p=new L,y=new L;function x(M,R,U){u.fromArray(i,M*3),d.fromArray(i,R*3),f.fromArray(i,U*3),g.fromArray(a,M*2),v.fromArray(a,R*2),m.fromArray(a,U*2),d.sub(u),f.sub(u),v.sub(g),m.sub(g);let z=1/(v.x*m.y-m.x*v.y);isFinite(z)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(z),y.copy(f).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(z),c[M].add(p),c[R].add(p),c[U].add(p),h[M].add(y),h[R].add(y),h[U].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,R=b.length;M<R;++M){let U=b[M],z=U.start,T=U.count;for(let P=z,D=z+T;P<D;P+=3)x(n[P+0],n[P+1],n[P+2])}let A=new L,w=new L,E=new L,S=new L;function _(M){E.fromArray(r,M*3),S.copy(E);let R=c[M];A.copy(R),A.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(S,R);let z=w.dot(h[M])<0?-1:1;l[M*4]=A.x,l[M*4+1]=A.y,l[M*4+2]=A.z,l[M*4+3]=z}for(let M=0,R=b.length;M<R;++M){let U=b[M],z=U.start,T=U.count;for(let P=z,D=z+T;P<D;P+=3)_(n[P+0]),_(n[P+1]),_(n[P+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ud=new ge,Bs=new Br,Ho=new Vt,fd=new L,xr=new L,yr=new L,_r=new L,Kc=new L,ko=new L,Go=new fe,Vo=new fe,Wo=new fe,dd=new L,pd=new L,md=new L,Xo=new L,qo=new L,Ce=class extends Nt{constructor(e=new Xe,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Kc.fromBufferAttribute(u,e),a?ko.addScaledVector(Kc,h):ko.addScaledVector(Kc.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ho.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ho,fd)===null||Bs.origin.distanceToSquared(fd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=x;b<A;b+=3){let w=o.getX(b),E=o.getX(b+1),S=o.getX(b+2);i=Yo(this,p,e,n,c,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);i=Yo(this,a,e,n,c,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=x;b<A;b+=3){let w=b,E=b+1,S=b+2;i=Yo(this,p,e,n,c,h,u,w,E,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,x=m+1,b=m+2;i=Yo(this,a,e,n,c,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Ag(s,e,t,n,i,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===mi,o),l===null)return null;qo.copy(o),qo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:s}}function Yo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,xr),s.getVertexPosition(l,yr),s.getVertexPosition(c,_r);let h=Ag(s,e,t,n,xr,yr,_r,Xo);if(h){i&&(Go.fromBufferAttribute(i,o),Vo.fromBufferAttribute(i,l),Wo.fromBufferAttribute(i,c),h.uv=ks.getInterpolation(Xo,xr,yr,_r,Go,Vo,Wo,new fe)),r&&(Go.fromBufferAttribute(r,o),Vo.fromBufferAttribute(r,l),Wo.fromBufferAttribute(r,c),h.uv1=ks.getInterpolation(Xo,xr,yr,_r,Go,Vo,Wo,new fe),h.uv2=h.uv1),a&&(dd.fromBufferAttribute(a,o),pd.fromBufferAttribute(a,l),md.fromBufferAttribute(a,c),h.normal=ks.getInterpolation(Xo,xr,yr,_r,dd,pd,md,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ks.getNormal(xr,yr,_r,u.normal),h.face=u}return h}var ii=class s extends Xe{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(v,m,p,y,x,b,A,w,E,S,_){let M=b/E,R=A/S,U=b/2,z=A/2,T=w/2,P=E+1,D=S+1,F=0,H=0,B=new L;for(let V=0;V<D;V++){let Y=V*R-z;for(let W=0;W<P;W++){let O=W*M-U;B[v]=O*y,B[m]=Y*x,B[p]=T,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),u.push(W/E),u.push(1-V/S),F+=1}}for(let V=0;V<S;V++)for(let Y=0;Y<E;Y++){let W=d+Y+P*V,O=d+Y+P*(V+1),q=d+(Y+1)+P*(V+1),Z=d+(Y+1)+P*V;l.push(W,O,Z),l.push(O,q,Z),H+=6}o.addGroup(f,H,_),f+=H,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(s){let e={};for(let t=0;t<s.length;t++){let n=Or(s[t]);for(let i in n)e[i]=n[i]}return e}function Rg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _p(s){return s.getRenderTarget()===null?s.outputColorSpace:ft.workingColorSpace}var hn={clone:Or,merge:An},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=Rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},yl=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends yl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=-90,br=1,za=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Mr,br,e,t);i.layers=this.layers,this.add(i);let r=new zt(Mr,br,e,t);r.layers=this.layers,this.add(r);let a=new zt(Mr,br,e,t);a.layers=this.layers,this.add(a);let o=new zt(Mr,br,e,t);o.layers=this.layers,this.add(o);let l=new zt(Mr,br,e,t);l.layers=this.layers,this.add(l);let c=new zt(Mr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_l=class extends Yt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ir,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Na("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Vs?mt:pn),this.texture=new _l(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),r=new tt({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Jt});r.uniforms.tEquirect.value=t;let a=new Ce(i,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=xt),new za(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Zc=new L,Lg=new L,Dg=new Je,ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zc.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dg.getNormalMatrix(e),i=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Vt,jo=new L,ka=class{constructor(e=new ti,t=new ti,n=new ti,i=new ti,r=new ti,a=new ti){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,m-f,b-p).normalize(),n[1].setComponents(l+r,d+c,m+f,b+p).normalize(),n[2].setComponents(l+a,d+h,m+g,b+y).normalize(),n[3].setComponents(l-a,d-h,m-g,b-y).normalize(),n[4].setComponents(l-o,d-u,m-v,b-x).normalize(),t===Fi)n[5].setComponents(l+o,d+u,m+v,b+x).normalize();else if(t===ul)n[5].setComponents(o,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jo.x=i.normal.x>0?e.max.x:e.min.x,jo.y=i.normal.y>0?e.max.y:e.min.y,jo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mp(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ig(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];t?s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var jt=class s extends Xe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let x=0;x<c;x++){let b=x*u-r;g.push(b,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let x=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),w=y+1+c*p;f.push(x,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,iv=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,fv=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,bv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Av=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Iv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Nv=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,kx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$x=`#define NORMAL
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
}`,ey=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ty=`#define PHONG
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
}`,ny=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ry=`#define TOON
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
}`,ay=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,oy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,fy=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,et={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Fg,alphamap_pars_fragment:Bg,alphatest_fragment:Og,alphatest_pars_fragment:zg,aomap_fragment:Hg,aomap_pars_fragment:kg,batching_pars_vertex:Gg,batching_vertex:Vg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Qg,color_fragment:$g,color_pars_fragment:ev,color_pars_vertex:tv,color_vertex:nv,common:iv,cube_uv_reflection_fragment:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:fv,envmap_common_pars_fragment:dv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Av,envmap_vertex:gv,fog_vertex:vv,fog_pars_vertex:xv,fog_fragment:yv,fog_pars_fragment:_v,gradientmap_pars_fragment:Mv,lightmap_fragment:bv,lightmap_pars_fragment:Sv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Iv,lights_fragment_begin:Nv,lights_fragment_maps:Uv,lights_fragment_end:Fv,logdepthbuf_fragment:Bv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Hv,map_fragment:kv,map_pars_fragment:Gv,map_particle_fragment:Vv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphcolor_vertex:Yv,morphnormal_vertex:jv,morphtarget_pars_vertex:Kv,morphtarget_vertex:Zv,normal_fragment_begin:Jv,normal_fragment_maps:Qv,normal_pars_fragment:$v,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ax,opaque_fragment:ox,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:xx,skinbase_vertex:yx,skinning_pars_vertex:_x,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Ix,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Bx,cube_frag:Ox,depth_vert:zx,depth_frag:Hx,distanceRGBA_vert:kx,distanceRGBA_frag:Gx,equirect_vert:Vx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:jx,meshlambert_vert:Kx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Qx,meshnormal_vert:$x,meshnormal_frag:ey,meshphong_vert:ty,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:ay,points_vert:oy,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},xe={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},fi={basic:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:An([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:An([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new pe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:An([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:An([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:An([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:An([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:An([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:An([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:An([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:An([xe.lights,xe.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};fi.physical={uniforms:An([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ko={r:0,b:0,g:0};function dy(s,e,t,n,i,r,a){let o=new pe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(o,l):x&&x.isColor&&(v(x,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Hl)?(h===void 0&&(h=new Ce(new ii(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:Or(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ce(new jt(2,2),new tt({name:"BackgroundMaterial",uniforms:Or(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,p){m.getRGB(Ko,_p(s)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(o,l)},render:g}}function py(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(T,P,D,F,H){let B=!1;if(a){let V=v(F,D,P);c!==V&&(c=V,f(c.object)),B=p(T,F,D,H),B&&y(T,F,D,H)}else{let V=P.wireframe===!0;(c.geometry!==F.id||c.program!==D.id||c.wireframe!==V)&&(c.geometry=F.id,c.program=D.id,c.wireframe=V,B=!0)}H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,S(T,P,D,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(T){return n.isWebGL2?s.bindVertexArray(T):r.bindVertexArrayOES(T)}function g(T){return n.isWebGL2?s.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function v(T,P,D){let F=D.wireframe===!0,H=o[T.id];H===void 0&&(H={},o[T.id]=H);let B=H[P.id];B===void 0&&(B={},H[P.id]=B);let V=B[F];return V===void 0&&(V=m(d()),B[F]=V),V}function m(T){let P=[],D=[],F=[];for(let H=0;H<i;H++)P[H]=0,D[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:T,attributes:{},index:null}}function p(T,P,D,F){let H=c.attributes,B=P.attributes,V=0,Y=D.getAttributes();for(let W in Y)if(Y[W].location>=0){let q=H[W],Z=B[W];if(Z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return!0;V++}return c.attributesNum!==V||c.index!==F}function y(T,P,D,F){let H={},B=P.attributes,V=0,Y=D.getAttributes();for(let W in Y)if(Y[W].location>=0){let q=B[W];q===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),H[W]=Z,V++}c.attributes=H,c.attributesNum=V,c.index=F}function x(){let T=c.newAttributes;for(let P=0,D=T.length;P<D;P++)T[P]=0}function b(T){A(T,0)}function A(T,P){let D=c.newAttributes,F=c.enabledAttributes,H=c.attributeDivisors;D[T]=1,F[T]===0&&(s.enableVertexAttribArray(T),F[T]=1),H[T]!==P&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,P),H[T]=P)}function w(){let T=c.newAttributes,P=c.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==T[D]&&(s.disableVertexAttribArray(D),P[D]=0)}function E(T,P,D,F,H,B,V){V===!0?s.vertexAttribIPointer(T,P,D,H,B):s.vertexAttribPointer(T,P,D,F,H,B)}function S(T,P,D,F){if(n.isWebGL2===!1&&(T.isInstancedMesh||F.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let H=F.attributes,B=D.getAttributes(),V=P.defaultAttributeValues;for(let Y in B){let W=B[Y];if(W.location>=0){let O=H[Y];if(O===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let q=O.normalized,Z=O.itemSize,te=t.get(O);if(te===void 0)continue;let J=te.buffer,ce=te.type,ne=te.bytesPerElement,se=n.isWebGL2===!0&&(ce===s.INT||ce===s.UNSIGNED_INT||O.gpuType===op);if(O.isInterleavedBufferAttribute){let Ee=O.data,k=Ee.stride,be=O.offset;if(Ee.isInstancedInterleavedBuffer){for(let re=0;re<W.locationSize;re++)A(W.location+re,Ee.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let re=0;re<W.locationSize;re++)b(W.location+re);s.bindBuffer(s.ARRAY_BUFFER,J);for(let re=0;re<W.locationSize;re++)E(W.location+re,Z/W.locationSize,ce,q,k*ne,(be+Z/W.locationSize*re)*ne,se)}else{if(O.isInstancedBufferAttribute){for(let Ee=0;Ee<W.locationSize;Ee++)A(W.location+Ee,O.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Ee=0;Ee<W.locationSize;Ee++)b(W.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ee=0;Ee<W.locationSize;Ee++)E(W.location+Ee,Z/W.locationSize,ce,q,Z*ne,Z/W.locationSize*Ee*ne,se)}}else if(V!==void 0){let q=V[Y];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(W.location,q);break;case 3:s.vertexAttrib3fv(W.location,q);break;case 4:s.vertexAttrib4fv(W.location,q);break;default:s.vertexAttrib1fv(W.location,q)}}}}w()}function _(){U();for(let T in o){let P=o[T];for(let D in P){let F=P[D];for(let H in F)g(F[H].object),delete F[H];delete P[D]}delete o[T]}}function M(T){if(o[T.id]===void 0)return;let P=o[T.id];for(let D in P){let F=P[D];for(let H in F)g(F[H].object),delete F[H];delete P[D]}delete o[T.id]}function R(T){for(let P in o){let D=o[P];if(D[T.id]===void 0)continue;let F=D[T.id];for(let H in F)g(F[H].object),delete F[H];delete D[T.id]}}function U(){z(),h=!0,c!==l&&(c=l,f(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:U,resetDefaultState:z,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:b,disableUnusedAttributes:w}}function my(s,e,t,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function gy(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=a||e.has("OES_texture_float"),A=x&&b,w=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:w}}function vy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ti,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,b=p.clippingState||null;l.value=b,b=h(g,d,x,f);for(let A=0;A!==x;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=f;x!==v;++x,b+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function xy(s){let e=new WeakMap;function t(a,o){return o===Fa?a.mapping=Ir:o===hh&&(a.mapping=Nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fa||o===hh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ha(l.height/2);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ds=class extends yl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cr=4,gd=[.125,.215,.35,.446,.526,.582],Hs=20,Jc=new ds,vd=new pe,Qc=null,$c=0,eh=0,zs=(1+Math.sqrt(5))/2,Sr=1/zs,xd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,zs,Sr),new L(0,zs,-Sr),new L(Sr,0,zs),new L(-Sr,0,zs),new L(zs,Sr,0),new L(-zs,Sr,0)],zi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qc,$c,eh),e.scissorTest=!1,Zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:At,format:an,colorSpace:Gt,depthBuffer:!1},i=yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yy(r)),this._blurMaterial=_y(r,e,t)}return i}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Jc)}_sceneToCubeUV(e,t,n,i){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vd),h.toneMapping=hs,h.autoClear=!1;let f=new Ut({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Ce(new ii,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(vd),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;Zo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ir||e.mapping===Nr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Zo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Jc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=xd[(i-1)%xd.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],y=0;for(let E=0;E<Hs;++E){let S=E/v,_=Math.exp(-S*S/2);p.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let b=this._sizeLods[i],A=3*b*(i>x-Cr?i-x+Cr:0),w=4*(this._cubeSize-b);Zo(t,A,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Jc)}};function yy(s){let e=[],t=[],n=[],i=s,r=s-Cr+1+gd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Cr?l=gd[a-s+Cr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,S=w>2?0:-1,_=[E,S,0,E+2/3,S,0,E+2/3,S+1,0,E,S,0,E+2/3,S+1,0,E,S+1,0];y.set(_,v*g*w),x.set(d,m*g*w);let M=[w,w,w,w,w,w];b.set(M,p*g*w)}let A=new Xe;A.setAttribute("position",new Fe(y,v)),A.setAttribute("uv",new Fe(x,m)),A.setAttribute("faceIndex",new Fe(b,p)),e.push(A),i>Cr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yd(s,e,t){let n=new It(s,e,t);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function _y(s,e,t){let n=new Float32Array(Hs),i=new L(0,1,0);return new tt({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function _d(){return new tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Md(){return new tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function My(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fa||l===hh,h=l===Ir||l===Nr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new zi(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new zi(s));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function by(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,b=y.length;x<b;x+=3){let A=y[x+0],w=y[x+1],E=y[x+2];d.push(A,w,w,E,E,A)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let A=x+0,w=x+1,E=x+2;d.push(A,w,w,E,E,A)}}else return;let m=new(xp(d)?xl:vl)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wy(s,e,t,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){s.drawElements(r,g,o,f*l),t.update(g,r,1)}function u(f,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,v),t.update(g,r,v)}function d(f,g,v){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,v);let p=0;for(let y=0;y<v;y++)p+=g[y];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Ey(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ty(s,e){return s[0]-e[0]}function Ay(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Ry(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new gt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,v=r.get(h);if(v===void 0||v.count!==g){let T=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",T)};v!==void 0&&v.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],S=0;y===!0&&(S=1),x===!0&&(S=2),b===!0&&(S=3);let _=h.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*M*4*g),U=new ml(R,_,M,g);U.type=Bn,U.needsUpdate=!0;let z=S*4;for(let P=0;P<g;P++){let D=A[P],F=w[P],H=E[P],B=_*M*4*P;for(let V=0;V<D.count;V++){let Y=V*z;y===!0&&(a.fromBufferAttribute(D,V),R[B+Y+0]=a.x,R[B+Y+1]=a.y,R[B+Y+2]=a.z,R[B+Y+3]=0),x===!0&&(a.fromBufferAttribute(F,V),R[B+Y+4]=a.x,R[B+Y+5]=a.y,R[B+Y+6]=a.z,R[B+Y+7]=0),b===!0&&(a.fromBufferAttribute(H,V),R[B+Y+8]=a.x,R[B+Y+9]=a.y,R[B+Y+10]=a.z,R[B+Y+11]=H.itemSize===4?a.w:1)}}v={count:g,texture:U,size:new fe(_,M)},r.set(h,v),h.addEventListener("dispose",T)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let b=g[x];b[0]=x,b[1]=d[x]}g.sort(Ay);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Ty);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=o[x],A=b[0],w=b[1];A!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+x)!==v[A]&&h.setAttribute("morphTarget"+x,v[A]),m&&h.getAttribute("morphNormal"+x)!==m[A]&&h.setAttribute("morphNormal"+x,m[A]),i[x]=w,p+=w):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Cy(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var zr=class extends Yt{constructor(e,t,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Gs,h!==Gs&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=ls),n===void 0&&h===us&&(n=Bi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ct,this.minFilter=l!==void 0?l:Ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bp=new Yt,Sp=new zr(1,1);Sp.compareFunction=gp;var wp=new ml,Ep=new mh,Tp=new _l,bd=[],Sd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function jr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=bd[i];if(r===void 0&&(r=new Float32Array(i),bd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vl(s,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Py(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function Iy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function Ny(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;Td.set(n),s.uniformMatrix2fv(this.addr,!1,Td),$t(t,n)}}function Uy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;Ed.set(n),s.uniformMatrix3fv(this.addr,!1,Ed),$t(t,n)}}function Fy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;wd.set(n),s.uniformMatrix4fv(this.addr,!1,wd),$t(t,n)}}function By(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function ky(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Xy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Sp:bp;t.setTexture2D(e||r,i)}function qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ep,i)}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Tp,i)}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wp,i)}function Ky(s){switch(s){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Iy;case 35674:return Ny;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return By;case 35667:case 35671:return Oy;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return ky;case 36294:return Gy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return jy}}function Zy(s,e){s.uniform1fv(this.addr,e)}function Jy(s,e){let t=jr(e,this.size,2);s.uniform2fv(this.addr,t)}function Qy(s,e){let t=jr(e,this.size,3);s.uniform3fv(this.addr,t)}function $y(s,e){let t=jr(e,this.size,4);s.uniform4fv(this.addr,t)}function e_(s,e){let t=jr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function t_(s,e){let t=jr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function n_(s,e){let t=jr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function i_(s,e){s.uniform1iv(this.addr,e)}function s_(s,e){s.uniform2iv(this.addr,e)}function r_(s,e){s.uniform3iv(this.addr,e)}function a_(s,e){s.uniform4iv(this.addr,e)}function o_(s,e){s.uniform1uiv(this.addr,e)}function l_(s,e){s.uniform2uiv(this.addr,e)}function c_(s,e){s.uniform3uiv(this.addr,e)}function h_(s,e){s.uniform4uiv(this.addr,e)}function u_(s,e,t){let n=this.cache,i=e.length,r=Vl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||bp,r[a])}function f_(s,e,t){let n=this.cache,i=e.length,r=Vl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ep,r[a])}function d_(s,e,t){let n=this.cache,i=e.length,r=Vl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Tp,r[a])}function p_(s,e,t){let n=this.cache,i=e.length,r=Vl(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wp,r[a])}function m_(s){switch(s){case 5126:return Zy;case 35664:return Jy;case 35665:return Qy;case 35666:return $y;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function Ad(s,e){s.seq.push(e),s.map[e.id]=e}function g_(s,e,t){let n=s.name,i=n.length;for(th.lastIndex=0;;){let r=th.exec(n),a=th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ad(t,c===void 0?new gh(o,s,e):new vh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new xh(o),Ad(t,u)),t=u}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);g_(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Rd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var v_=37297,x_=0;function y_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function __(s){let e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(s),n;switch(e===t?n="":e===hl&&t===cl?n="LinearDisplayP3ToLinearSRGB":e===cl&&t===hl&&(n="LinearSRGBToLinearDisplayP3"),s){case Gt:case Gl:return[n,"LinearTransferOETF"];case mt:case Yh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Cd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+y_(s.getShaderSource(e),a)}else return i}function M_(s,e){let t=__(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function b_(s,e){let t;switch(e){case zh:t="Linear";break;case Hh:t="Reinhard";break;case kh:t="OptimizedCineon";break;case ja:t="ACESFilmic";break;case Gh:t="AgX";break;case P0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function S_(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Pr).join(`
`)}function w_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Pr).join(`
`)}function E_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Pr(s){return s!==""}function Pd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(s){return s.replace(A_,C_)}var R_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function C_(s,e){let t=et[e];if(t===void 0){let n=R_.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(s){return s.replace(P_,L_)}function L_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Id(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ir:case Nr:e="ENVMAP_TYPE_CUBE";break;case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Nr&&(e="ENVMAP_MODE_REFRACTION"),e}function U_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rp:e="ENVMAP_BLENDING_MULTIPLY";break;case R0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function F_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function B_(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=D_(t),c=I_(t),h=N_(t),u=U_(t),d=F_(t),f=t.isWebGL2?"":S_(t),g=w_(t),v=E_(r),m=i.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),y.length>0&&(y+=`
`)):(p=[Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),y=[f,Id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?et.tonemapping_pars_fragment:"",t.toneMapping!==hs?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=yh(a),a=Pd(a,t),a=Ld(a,t),o=yh(o),o=Pd(o,t),o=Ld(o,t),a=Dd(a),o=Dd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=x+p+a,A=x+y+o,w=Rd(i,i.VERTEX_SHADER,b),E=Rd(i,i.FRAGMENT_SHADER,A);i.attachShader(m,w),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(U){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m).trim(),T=i.getShaderInfoLog(w).trim(),P=i.getShaderInfoLog(E).trim(),D=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let H=Cd(i,w,"vertex"),B=Cd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+H+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(T===""||P==="")&&(F=!1);F&&(U.diagnostics={runnable:D,programLog:z,vertexShader:{log:T,prefix:p},fragmentShader:{log:P,prefix:y}})}i.deleteShader(w),i.deleteShader(E),_=new Dr(i,m),M=T_(i,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,v_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var O_=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mh(e),t.set(e,n)),n}},Mh=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function z_(s,e,t,n,i,r,a){let o=new gl,l=new _h,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return _===0?"uv":`uv${_}`}function m(_,M,R,U,z){let T=U.fog,P=z.geometry,D=_.isMeshStandardMaterial?U.environment:null,F=(_.isMeshStandardMaterial?t:e).get(_.envMap||D),H=F&&F.mapping===Hl?F.image.height:null,B=g[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=V!==void 0?V.length:0,W=0;P.morphAttributes.position!==void 0&&(W=1),P.morphAttributes.normal!==void 0&&(W=2),P.morphAttributes.color!==void 0&&(W=3);let O,q,Z,te;if(B){let Kt=fi[B];O=Kt.vertexShader,q=Kt.fragmentShader}else O=_.vertexShader,q=_.fragmentShader,l.update(_),Z=l.getVertexShaderID(_),te=l.getFragmentShaderID(_);let J=s.getRenderTarget(),ce=z.isInstancedMesh===!0,ne=z.isBatchedMesh===!0,se=!!_.map,Ee=!!_.matcap,k=!!F,be=!!_.aoMap,re=!!_.lightMap,Se=!!_.bumpMap,he=!!_.normalMap,Be=!!_.displacementMap,Ne=!!_.emissiveMap,I=!!_.metalnessMap,C=!!_.roughnessMap,j=_.anisotropy>0,le=_.clearcoat>0,ie=_.iridescence>0,ae=_.sheen>0,Te=_.transmission>0,me=j&&!!_.anisotropyMap,we=le&&!!_.clearcoatMap,Pe=le&&!!_.clearcoatNormalMap,ze=le&&!!_.clearcoatRoughnessMap,oe=ie&&!!_.iridescenceMap,lt=ie&&!!_.iridescenceThicknessMap,Qe=ae&&!!_.sheenColorMap,Ve=ae&&!!_.sheenRoughnessMap,De=!!_.specularMap,Re=!!_.specularColorMap,qe=!!_.specularIntensityMap,ot=Te&&!!_.transmissionMap,vt=Te&&!!_.thicknessMap,He=!!_.gradientMap,ue=!!_.alphaMap,G=_.alphaTest>0,_e=!!_.alphaHash,Me=!!_.extensions,ke=!!P.attributes.uv1,Ue=!!P.attributes.uv2,st=!!P.attributes.uv3,_t=hs;return _.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=s.toneMapping),{isWebGL2:h,shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:O,fragmentShader:q,defines:_.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:ne,instancing:ce,instancingColor:ce&&z.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Gt,map:se,matcap:Ee,envMap:k,envMapMode:k&&F.mapping,envMapCubeUVHeight:H,aoMap:be,lightMap:re,bumpMap:Se,normalMap:he,displacementMap:d&&Be,emissiveMap:Ne,normalMapObjectSpace:he&&_.normalMapType===G0,normalMapTangentSpace:he&&_.normalMapType===qh,metalnessMap:I,roughnessMap:C,anisotropy:j,anisotropyMap:me,clearcoat:le,clearcoatMap:we,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ze,iridescence:ie,iridescenceMap:oe,iridescenceThicknessMap:lt,sheen:ae,sheenColorMap:Qe,sheenRoughnessMap:Ve,specularMap:De,specularColorMap:Re,specularIntensityMap:qe,transmission:Te,transmissionMap:ot,thicknessMap:vt,gradientMap:He,opaque:_.transparent===!1&&_.blending===Xn,alphaMap:ue,alphaTest:G,alphaHash:_e,combine:_.combine,mapUv:se&&v(_.map.channel),aoMapUv:be&&v(_.aoMap.channel),lightMapUv:re&&v(_.lightMap.channel),bumpMapUv:Se&&v(_.bumpMap.channel),normalMapUv:he&&v(_.normalMap.channel),displacementMapUv:Be&&v(_.displacementMap.channel),emissiveMapUv:Ne&&v(_.emissiveMap.channel),metalnessMapUv:I&&v(_.metalnessMap.channel),roughnessMapUv:C&&v(_.roughnessMap.channel),anisotropyMapUv:me&&v(_.anisotropyMap.channel),clearcoatMapUv:we&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(_.sheenRoughnessMap.channel),specularMapUv:De&&v(_.specularMap.channel),specularColorMapUv:Re&&v(_.specularColorMap.channel),specularIntensityMapUv:qe&&v(_.specularIntensityMap.channel),transmissionMapUv:ot&&v(_.transmissionMap.channel),thicknessMapUv:vt&&v(_.thicknessMap.channel),alphaMapUv:ue&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(he||j),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:Ue,vertexUv3s:st,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(se||ue),fog:!!T,useFog:_.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,useLegacyLights:s._useLegacyLights,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ut,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Me&&_.extensions.derivatives===!0,extensionFragDepth:Me&&_.extensions.fragDepth===!0,extensionDrawBuffers:Me&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(M,_),x(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function b(_){let M=g[_.type],R;if(M){let U=fi[M];R=hn.clone(U.uniforms)}else R=_.uniforms;return R}function A(_,M){let R;for(let U=0,z=c.length;U<z;U++){let T=c[U];if(T.cacheKey===M){R=T,++R.usedTimes;break}}return R===void 0&&(R=new B_(s,M,_,r),c.push(R)),R}function w(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function E(_){l.remove(_)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function H_(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function k_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ud(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||k_),n.length>1&&n.sort(d||Nd),i.length>1&&i.sort(d||Nd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function G_(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Ud,s.set(n,[a])):i>=r.length?(a=new Ud,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function V_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new pe};break;case"SpotLight":t={position:new L,direction:new L,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function W_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var X_=0;function q_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Y_(s,e){let t=new V_,n=W_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,a=new ge,o=new ge;function l(h,u){let d=0,f=0,g=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let v=0,m=0,p=0,y=0,x=0,b=0,A=0,w=0,E=0,S=0,_=0;h.sort(q_);let M=u===!0?Math.PI:1;for(let U=0,z=h.length;U<z;U++){let T=h[U],P=T.color,D=T.intensity,F=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=P.r*D*M,f+=P.g*D*M,g+=P.b*D*M;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],D);_++}else if(T.isDirectionalLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity*M),T.castShadow){let V=T.shadow,Y=n.get(T);Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.directionalShadow[v]=Y,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=T.shadow.matrix,b++}i.directional[v]=B,v++}else if(T.isSpotLight){let B=t.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(P).multiplyScalar(D*M),B.distance=F,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[p]=B;let V=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,V.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[p]=V.matrix,T.castShadow){let Y=n.get(T);Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=H,w++}p++}else if(T.isRectAreaLight){let B=t.get(T);B.color.copy(P).multiplyScalar(D),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[y]=B,y++}else if(T.isPointLight){let B=t.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity*M),B.distance=T.distance,B.decay=T.decay,T.castShadow){let V=T.shadow,Y=n.get(T);Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=T.shadow.matrix,A++}i.point[m]=B,m++}else if(T.isHemisphereLight){let B=t.get(T);B.skyColor.copy(T.color).multiplyScalar(D*M),B.groundColor.copy(T.groundColor).multiplyScalar(D*M),i.hemi[x]=B,x++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let R=i.hash;(R.directionalLength!==v||R.pointLength!==m||R.spotLength!==p||R.rectAreaLength!==y||R.hemiLength!==x||R.numDirectionalShadows!==b||R.numPointShadows!==A||R.numSpotShadows!==w||R.numSpotMaps!==E||R.numLightProbes!==_)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=_,R.directionalLength=v,R.pointLength=m,R.spotLength=p,R.rectAreaLength=y,R.hemiLength=x,R.numDirectionalShadows=b,R.numPointShadows=A,R.numSpotShadows=w,R.numSpotMaps=E,R.numLightProbes=_,i.version=X_++)}function c(h,u){let d=0,f=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),d++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function Fd(s,e){let t=new Y_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Fd(s,e),t.set(r,[l])):a>=o.length?(l=new Fd(s,e),o.push(l)):l=o[a],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ga=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bh=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(s,e,t){let n=new ka,i=new fe,r=new fe,a=new gt,o=new Ga({depthPacking:k0}),l=new bh,c={},h=t.maxTextureSize,u={[mi]:on,[on]:mi,[ut]:ut},d=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:K_,fragmentShader:Z_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(w,E,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Jt),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=p!==Ni&&this.type===Ni,T=p===Ni&&this.type!==Ni;for(let P=0,D=w.length;P<D;P++){let F=w[P],H=F.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let B=H.getFrameExtents();if(i.multiply(B),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,H.mapSize.y=r.y)),H.map===null||z===!0||T===!0){let Y=this.type!==Ni?{minFilter:Ct,magFilter:Ct}:{};H.map!==null&&H.map.dispose(),H.map=new It(i.x,i.y,Y),H.map.texture.name=F.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let V=H.getViewportCount();for(let Y=0;Y<V;Y++){let W=H.getViewport(Y);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(a),H.updateMatrices(F,Y),n=H.getFrustum(),b(E,S,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===Ni&&y(H,S),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,M,R)};function y(w,E){let S=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new It(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,S,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,S,f,v,null)}function x(w,E,S,_){let M=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)M=R;else if(M=S.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=M.uuid,z=E.uuid,T=c[U];T===void 0&&(T={},c[U]=T);let P=T[z];P===void 0&&(P=M.clone(),T[z]=P,E.addEventListener("dispose",A)),M=P}if(M.visible=E.visible,M.wireframe=E.wireframe,_===Ni?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=s.properties.get(M);U.light=S}return M}function b(w,E,S,_,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let z=e.update(w),T=w.material;if(Array.isArray(T)){let P=z.groups;for(let D=0,F=P.length;D<F;D++){let H=P[D],B=T[H.materialIndex];if(B&&B.visible){let V=x(w,B,_,M);w.onBeforeShadow(s,w,E,S,z,V,H),s.renderBufferDirect(S,null,z,V,w,H),w.onAfterShadow(s,w,E,S,z,V,H)}}}else if(T.visible){let P=x(w,T,_,M);w.onBeforeShadow(s,w,E,S,z,P,null),s.renderBufferDirect(S,null,z,P,w,null),w.onAfterShadow(s,w,E,S,z,P,null)}}let U=w.children;for(let z=0,T=U.length;z<T;z++)b(U[z],E,S,_,M)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let _=c[S],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}function Q_(s,e,t){let n=t.isWebGL2;function i(){let G=!1,_e=new gt,Me=null,ke=new gt(0,0,0,0);return{setMask:function(Ue){Me!==Ue&&!G&&(s.colorMask(Ue,Ue,Ue,Ue),Me=Ue)},setLocked:function(Ue){G=Ue},setClear:function(Ue,st,_t,Wt,Kt){Kt===!0&&(Ue*=Wt,st*=Wt,_t*=Wt),_e.set(Ue,st,_t,Wt),ke.equals(_e)===!1&&(s.clearColor(Ue,st,_t,Wt),ke.copy(_e))},reset:function(){G=!1,Me=null,ke.set(-1,0,0,0)}}}function r(){let G=!1,_e=null,Me=null,ke=null;return{setTest:function(Ue){Ue?ne(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(Ue){_e!==Ue&&!G&&(s.depthMask(Ue),_e=Ue)},setFunc:function(Ue){if(Me!==Ue){switch(Ue){case M0:s.depthFunc(s.NEVER);break;case b0:s.depthFunc(s.ALWAYS);break;case S0:s.depthFunc(s.LESS);break;case al:s.depthFunc(s.LEQUAL);break;case w0:s.depthFunc(s.EQUAL);break;case E0:s.depthFunc(s.GEQUAL);break;case T0:s.depthFunc(s.GREATER);break;case A0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){ke!==Ue&&(s.clearDepth(Ue),ke=Ue)},reset:function(){G=!1,_e=null,Me=null,ke=null}}}function a(){let G=!1,_e=null,Me=null,ke=null,Ue=null,st=null,_t=null,Wt=null,Kt=null;return{setTest:function(yt){G||(yt?ne(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(yt){_e!==yt&&!G&&(s.stencilMask(yt),_e=yt)},setFunc:function(yt,Zt,In){(Me!==yt||ke!==Zt||Ue!==In)&&(s.stencilFunc(yt,Zt,In),Me=yt,ke=Zt,Ue=In)},setOp:function(yt,Zt,In){(st!==yt||_t!==Zt||Wt!==In)&&(s.stencilOp(yt,Zt,In),st=yt,_t=Zt,Wt=In)},setLocked:function(yt){G=yt},setClear:function(yt){Kt!==yt&&(s.clearStencil(yt),Kt=yt)},reset:function(){G=!1,_e=null,Me=null,ke=null,Ue=null,st=null,_t=null,Wt=null,Kt=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,b=null,A=null,w=null,E=null,S=null,_=new pe(0,0,0),M=0,R=!1,U=null,z=null,T=null,P=null,D=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,B=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=B>=2);let Y=null,W={},O=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Z=new gt().fromArray(O),te=new gt().fromArray(q);function J(G,_e,Me,ke){let Ue=new Uint8Array(4),st=s.createTexture();s.bindTexture(G,st),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<Me;_t++)n&&(G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY)?s.texImage3D(_e,0,s.RGBA,1,1,ke,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(_e+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return st}let ce={};ce[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ce[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ne(s.DEPTH_TEST),l.setFunc(al),Ne(!1),I(vf),ne(s.CULL_FACE),he(Jt);function ne(G){d[G]!==!0&&(s.enable(G),d[G]=!0)}function se(G){d[G]!==!1&&(s.disable(G),d[G]=!1)}function Ee(G,_e){return f[G]!==_e?(s.bindFramebuffer(G,_e),f[G]=_e,n&&(G===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=_e),G===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=_e)),!0):!1}function k(G,_e){let Me=v,ke=!1;if(G)if(Me=g.get(_e),Me===void 0&&(Me=[],g.set(_e,Me)),G.isWebGLMultipleRenderTargets){let Ue=G.texture;if(Me.length!==Ue.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let st=0,_t=Ue.length;st<_t;st++)Me[st]=s.COLOR_ATTACHMENT0+st;Me.length=Ue.length,ke=!0}}else Me[0]!==s.COLOR_ATTACHMENT0&&(Me[0]=s.COLOR_ATTACHMENT0,ke=!0);else Me[0]!==s.BACK&&(Me[0]=s.BACK,ke=!0);ke&&(t.isWebGL2?s.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function be(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let re={[Wn]:s.FUNC_ADD,[c0]:s.FUNC_SUBTRACT,[h0]:s.FUNC_REVERSE_SUBTRACT};if(n)re[_f]=s.MIN,re[Mf]=s.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(re[_f]=G.MIN_EXT,re[Mf]=G.MAX_EXT)}let Se={[Yr]:s.ZERO,[u0]:s.ONE,[f0]:s.SRC_COLOR,[lh]:s.SRC_ALPHA,[g0]:s.SRC_ALPHA_SATURATE,[zl]:s.DST_COLOR,[Ol]:s.DST_ALPHA,[d0]:s.ONE_MINUS_SRC_COLOR,[ch]:s.ONE_MINUS_SRC_ALPHA,[m0]:s.ONE_MINUS_DST_COLOR,[p0]:s.ONE_MINUS_DST_ALPHA,[v0]:s.CONSTANT_COLOR,[x0]:s.ONE_MINUS_CONSTANT_COLOR,[y0]:s.CONSTANT_ALPHA,[_0]:s.ONE_MINUS_CONSTANT_ALPHA};function he(G,_e,Me,ke,Ue,st,_t,Wt,Kt,yt){if(G===Jt){p===!0&&(se(s.BLEND),p=!1);return}if(p===!1&&(ne(s.BLEND),p=!0),G!==Oh){if(G!==y||yt!==R){if((x!==Wn||w!==Wn)&&(s.blendEquation(s.FUNC_ADD),x=Wn,w=Wn),yt)switch(G){case Xn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case xf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Xn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,A=null,E=null,S=null,_.set(0,0,0),M=0,y=G,R=yt}return}Ue=Ue||_e,st=st||Me,_t=_t||ke,(_e!==x||Ue!==w)&&(s.blendEquationSeparate(re[_e],re[Ue]),x=_e,w=Ue),(Me!==b||ke!==A||st!==E||_t!==S)&&(s.blendFuncSeparate(Se[Me],Se[ke],Se[st],Se[_t]),b=Me,A=ke,E=st,S=_t),(Wt.equals(_)===!1||Kt!==M)&&(s.blendColor(Wt.r,Wt.g,Wt.b,Kt),_.copy(Wt),M=Kt),y=G,R=!1}function Be(G,_e){G.side===ut?se(s.CULL_FACE):ne(s.CULL_FACE);let Me=G.side===on;_e&&(Me=!Me),Ne(Me),G.blending===Xn&&G.transparent===!1?he(Jt):he(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let ke=G.stencilWrite;c.setTest(ke),ke&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),j(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(G){U!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),U=G)}function I(G){G!==a0?(ne(s.CULL_FACE),G!==z&&(G===vf?s.cullFace(s.BACK):G===o0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),z=G}function C(G){G!==T&&(H&&s.lineWidth(G),T=G)}function j(G,_e,Me){G?(ne(s.POLYGON_OFFSET_FILL),(P!==_e||D!==Me)&&(s.polygonOffset(_e,Me),P=_e,D=Me)):se(s.POLYGON_OFFSET_FILL)}function le(G){G?ne(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function ie(G){G===void 0&&(G=s.TEXTURE0+F-1),Y!==G&&(s.activeTexture(G),Y=G)}function ae(G,_e,Me){Me===void 0&&(Y===null?Me=s.TEXTURE0+F-1:Me=Y);let ke=W[Me];ke===void 0&&(ke={type:void 0,texture:void 0},W[Me]=ke),(ke.type!==G||ke.texture!==_e)&&(Y!==Me&&(s.activeTexture(Me),Y=Me),s.bindTexture(G,_e||ce[G]),ke.type=G,ke.texture=_e)}function Te(){let G=W[Y];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function ot(G){te.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),te.copy(G))}function vt(G,_e){let Me=u.get(_e);Me===void 0&&(Me=new WeakMap,u.set(_e,Me));let ke=Me.get(G);ke===void 0&&(ke=s.getUniformBlockIndex(_e,G.name),Me.set(G,ke))}function He(G,_e){let ke=u.get(_e).get(G);h.get(_e)!==ke&&(s.uniformBlockBinding(_e,ke,G.__bindingPointIndex),h.set(_e,ke))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Y=null,W={},f={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,b=null,A=null,w=null,E=null,S=null,_=new pe(0,0,0),M=0,R=!1,U=null,z=null,T=null,P=null,D=null,Z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ne,disable:se,bindFramebuffer:Ee,drawBuffers:k,useProgram:be,setBlending:he,setMaterial:Be,setFlipSided:Ne,setCullFace:I,setLineWidth:C,setPolygonOffset:j,setScissorTest:le,activeTexture:ie,bindTexture:ae,unbindTexture:Te,compressedTexImage2D:me,compressedTexImage3D:we,texImage2D:De,texImage3D:Re,updateUBOMapping:vt,uniformBlockBinding:He,texStorage2D:Qe,texStorage3D:Ve,texSubImage2D:Pe,texSubImage3D:ze,compressedTexSubImage2D:oe,compressedTexSubImage3D:lt,scissor:qe,viewport:ot,reset:ue}}function $_(s,e,t,n,i,r,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,C){return f?new OffscreenCanvas(I,C):Oa("canvas")}function v(I,C,j,le){let ie=1;if((I.width>le||I.height>le)&&(ie=le/Math.max(I.width,I.height)),ie<1||C===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let ae=C?fl:Math.floor,Te=ae(ie*I.width),me=ae(ie*I.height);u===void 0&&(u=g(Te,me));let we=j?g(Te,me):u;return we.width=Te,we.height=me,we.getContext("2d").drawImage(I,0,0,Te,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Te+"x"+me+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function m(I){return dh(I.width)&&dh(I.height)}function p(I){return o?!1:I.wrapS!==dn||I.wrapT!==dn||I.minFilter!==Ct&&I.minFilter!==xt}function y(I,C){return I.generateMipmaps&&C&&I.minFilter!==Ct&&I.minFilter!==xt}function x(I){s.generateMipmap(I)}function b(I,C,j,le,ie=!1){if(o===!1)return C;if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=C;if(C===s.RED&&(j===s.FLOAT&&(ae=s.R32F),j===s.HALF_FLOAT&&(ae=s.R16F),j===s.UNSIGNED_BYTE&&(ae=s.R8)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(ae=s.R8UI),j===s.UNSIGNED_SHORT&&(ae=s.R16UI),j===s.UNSIGNED_INT&&(ae=s.R32UI),j===s.BYTE&&(ae=s.R8I),j===s.SHORT&&(ae=s.R16I),j===s.INT&&(ae=s.R32I)),C===s.RG&&(j===s.FLOAT&&(ae=s.RG32F),j===s.HALF_FLOAT&&(ae=s.RG16F),j===s.UNSIGNED_BYTE&&(ae=s.RG8)),C===s.RGBA){let Te=ie?ll:ft.getTransfer(le);j===s.FLOAT&&(ae=s.RGBA32F),j===s.HALF_FLOAT&&(ae=s.RGBA16F),j===s.UNSIGNED_BYTE&&(ae=Te===wt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function A(I,C,j){return y(I,j)===!0||I.isFramebufferTexture&&I.minFilter!==Ct&&I.minFilter!==xt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function w(I){return I===Ct||I===ol||I===La?s.NEAREST:s.LINEAR}function E(I){let C=I.target;C.removeEventListener("dispose",E),_(C),C.isVideoTexture&&h.delete(C)}function S(I){let C=I.target;C.removeEventListener("dispose",S),R(C)}function _(I){let C=n.get(I);if(C.__webglInit===void 0)return;let j=I.source,le=d.get(j);if(le){let ie=le[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(I),Object.keys(le).length===0&&d.delete(j)}n.remove(I)}function M(I){let C=n.get(I);s.deleteTexture(C.__webglTexture);let j=I.source,le=d.get(j);delete le[C.__cacheKey],a.memory.textures--}function R(I){let C=I.texture,j=n.get(I),le=n.get(C);if(le.__webglTexture!==void 0&&(s.deleteTexture(le.__webglTexture),a.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(j.__webglFramebuffer[ie]))for(let ae=0;ae<j.__webglFramebuffer[ie].length;ae++)s.deleteFramebuffer(j.__webglFramebuffer[ie][ae]);else s.deleteFramebuffer(j.__webglFramebuffer[ie]);j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer[ie])}else{if(Array.isArray(j.__webglFramebuffer))for(let ie=0;ie<j.__webglFramebuffer.length;ie++)s.deleteFramebuffer(j.__webglFramebuffer[ie]);else s.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&s.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&s.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let ie=0;ie<j.__webglColorRenderbuffer.length;ie++)j.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(j.__webglColorRenderbuffer[ie]);j.__webglDepthRenderbuffer&&s.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let ie=0,ae=C.length;ie<ae;ie++){let Te=n.get(C[ie]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(C[ie])}n.remove(C),n.remove(I)}let U=0;function z(){U=0}function T(){let I=U;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),U+=1,I}function P(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function D(I,C){let j=n.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){let le=I.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(j,I,C);return}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function F(I,C){let j=n.get(I);if(I.version>0&&j.__version!==I.version){Z(j,I,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function H(I,C){let j=n.get(I);if(I.version>0&&j.__version!==I.version){Z(j,I,C);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function B(I,C){let j=n.get(I);if(I.version>0&&j.__version!==I.version){te(j,I,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}let V={[qt]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},Y={[Ct]:s.NEAREST,[ol]:s.NEAREST_MIPMAP_NEAREST,[La]:s.NEAREST_MIPMAP_LINEAR,[xt]:s.LINEAR,[Vh]:s.LINEAR_MIPMAP_NEAREST,[Oi]:s.LINEAR_MIPMAP_LINEAR},W={[V0]:s.NEVER,[K0]:s.ALWAYS,[W0]:s.LESS,[gp]:s.LEQUAL,[X0]:s.EQUAL,[j0]:s.GEQUAL,[q0]:s.GREATER,[Y0]:s.NOTEQUAL};function O(I,C,j){if(j?(s.texParameteri(I,s.TEXTURE_WRAP_S,V[C.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,V[C.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,V[C.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Y[C.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Y[C.minFilter])):(s.texParameteri(I,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(I,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(C.wrapS!==dn||C.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(I,s.TEXTURE_MAG_FILTER,w(C.magFilter)),s.texParameteri(I,s.TEXTURE_MIN_FILTER,w(C.minFilter)),C.minFilter!==Ct&&C.minFilter!==xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,W[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Ct||C.minFilter!==La&&C.minFilter!==Oi||C.type===Bn&&e.has("OES_texture_float_linear")===!1||o===!1&&C.type===At&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(s.texParameterf(I,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function q(I,C){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",E));let le=C.source,ie=d.get(le);ie===void 0&&(ie={},d.set(le,ie));let ae=P(C);if(ae!==I.__cacheKey){ie[ae]===void 0&&(ie[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ie[ae].usedTimes++;let Te=ie[I.__cacheKey];Te!==void 0&&(ie[I.__cacheKey].usedTimes--,Te.usedTimes===0&&M(C)),I.__cacheKey=ae,I.__webglTexture=ie[ae].texture}return j}function Z(I,C,j){let le=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(le=s.TEXTURE_3D);let ie=q(I,C),ae=C.source;t.bindTexture(le,I.__webglTexture,s.TEXTURE0+j);let Te=n.get(ae);if(ae.version!==Te.__version||ie===!0){t.activeTexture(s.TEXTURE0+j);let me=ft.getPrimaries(ft.workingColorSpace),we=C.colorSpace===pn?null:ft.getPrimaries(C.colorSpace),Pe=C.colorSpace===pn||me===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ze=p(C)&&m(C.image)===!1,oe=v(C.image,ze,!1,i.maxTextureSize);oe=Ne(C,oe);let lt=m(oe)||o,Qe=r.convert(C.format,C.colorSpace),Ve=r.convert(C.type),De=b(C.internalFormat,Qe,Ve,C.colorSpace,C.isVideoTexture);O(le,C,lt);let Re,qe=C.mipmaps,ot=o&&C.isVideoTexture!==!0&&De!==dp,vt=Te.__version===void 0||ie===!0,He=A(C,oe,lt);if(C.isDepthTexture)De=s.DEPTH_COMPONENT,o?C.type===Bn?De=s.DEPTH_COMPONENT32F:C.type===ls?De=s.DEPTH_COMPONENT24:C.type===Bi?De=s.DEPTH24_STENCIL8:De=s.DEPTH_COMPONENT16:C.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===Gs&&De===s.DEPTH_COMPONENT&&C.type!==Wh&&C.type!==ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=ls,Ve=r.convert(C.type)),C.format===us&&De===s.DEPTH_COMPONENT&&(De=s.DEPTH_STENCIL,C.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=Bi,Ve=r.convert(C.type))),vt&&(ot?t.texStorage2D(s.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,De,oe.width,oe.height,0,Qe,Ve,null));else if(C.isDataTexture)if(qe.length>0&&lt){ot&&vt&&t.texStorage2D(s.TEXTURE_2D,He,De,qe[0].width,qe[0].height);for(let ue=0,G=qe.length;ue<G;ue++)Re=qe[ue],ot?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Re.width,Re.height,Qe,Ve,Re.data):t.texImage2D(s.TEXTURE_2D,ue,De,Re.width,Re.height,0,Qe,Ve,Re.data);C.generateMipmaps=!1}else ot?(vt&&t.texStorage2D(s.TEXTURE_2D,He,De,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe.width,oe.height,Qe,Ve,oe.data)):t.texImage2D(s.TEXTURE_2D,0,De,oe.width,oe.height,0,Qe,Ve,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ot&&vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,De,qe[0].width,qe[0].height,oe.depth);for(let ue=0,G=qe.length;ue<G;ue++)Re=qe[ue],C.format!==an?Qe!==null?ot?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Re.width,Re.height,oe.depth,Qe,Re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,De,Re.width,Re.height,oe.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Re.width,Re.height,oe.depth,Qe,Ve,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,De,Re.width,Re.height,oe.depth,0,Qe,Ve,Re.data)}else{ot&&vt&&t.texStorage2D(s.TEXTURE_2D,He,De,qe[0].width,qe[0].height);for(let ue=0,G=qe.length;ue<G;ue++)Re=qe[ue],C.format!==an?Qe!==null?ot?t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Re.width,Re.height,Qe,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,De,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Re.width,Re.height,Qe,Ve,Re.data):t.texImage2D(s.TEXTURE_2D,ue,De,Re.width,Re.height,0,Qe,Ve,Re.data)}else if(C.isDataArrayTexture)ot?(vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,De,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Qe,Ve,oe.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,Qe,Ve,oe.data);else if(C.isData3DTexture)ot?(vt&&t.texStorage3D(s.TEXTURE_3D,He,De,oe.width,oe.height,oe.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Qe,Ve,oe.data)):t.texImage3D(s.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,Qe,Ve,oe.data);else if(C.isFramebufferTexture){if(vt)if(ot)t.texStorage2D(s.TEXTURE_2D,He,De,oe.width,oe.height);else{let ue=oe.width,G=oe.height;for(let _e=0;_e<He;_e++)t.texImage2D(s.TEXTURE_2D,_e,De,ue,G,0,Qe,Ve,null),ue>>=1,G>>=1}}else if(qe.length>0&&lt){ot&&vt&&t.texStorage2D(s.TEXTURE_2D,He,De,qe[0].width,qe[0].height);for(let ue=0,G=qe.length;ue<G;ue++)Re=qe[ue],ot?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Qe,Ve,Re):t.texImage2D(s.TEXTURE_2D,ue,De,Qe,Ve,Re);C.generateMipmaps=!1}else ot?(vt&&t.texStorage2D(s.TEXTURE_2D,He,De,oe.width,oe.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Qe,Ve,oe)):t.texImage2D(s.TEXTURE_2D,0,De,Qe,Ve,oe);y(C,lt)&&x(le),Te.__version=ae.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function te(I,C,j){if(C.image.length!==6)return;let le=q(I,C),ie=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+j);let ae=n.get(ie);if(ie.version!==ae.__version||le===!0){t.activeTexture(s.TEXTURE0+j);let Te=ft.getPrimaries(ft.workingColorSpace),me=C.colorSpace===pn?null:ft.getPrimaries(C.colorSpace),we=C.colorSpace===pn||Te===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Pe=C.isCompressedTexture||C.image[0].isCompressedTexture,ze=C.image[0]&&C.image[0].isDataTexture,oe=[];for(let ue=0;ue<6;ue++)!Pe&&!ze?oe[ue]=v(C.image[ue],!1,!0,i.maxCubemapSize):oe[ue]=ze?C.image[ue].image:C.image[ue],oe[ue]=Ne(C,oe[ue]);let lt=oe[0],Qe=m(lt)||o,Ve=r.convert(C.format,C.colorSpace),De=r.convert(C.type),Re=b(C.internalFormat,Ve,De,C.colorSpace),qe=o&&C.isVideoTexture!==!0,ot=ae.__version===void 0||le===!0,vt=A(C,lt,Qe);O(s.TEXTURE_CUBE_MAP,C,Qe);let He;if(Pe){qe&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Re,lt.width,lt.height);for(let ue=0;ue<6;ue++){He=oe[ue].mipmaps;for(let G=0;G<He.length;G++){let _e=He[G];C.format!==an?Ve!==null?qe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G,0,0,_e.width,_e.height,Ve,De,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G,Re,_e.width,_e.height,0,Ve,De,_e.data)}}}else{He=C.mipmaps,qe&&ot&&(He.length>0&&vt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Re,oe[0].width,oe[0].height));for(let ue=0;ue<6;ue++)if(ze){qe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,oe[ue].width,oe[ue].height,Ve,De,oe[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,oe[ue].width,oe[ue].height,0,Ve,De,oe[ue].data);for(let G=0;G<He.length;G++){let Me=He[G].image[ue].image;qe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G+1,0,0,Me.width,Me.height,Ve,De,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G+1,Re,Me.width,Me.height,0,Ve,De,Me.data)}}else{qe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ve,De,oe[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,Ve,De,oe[ue]);for(let G=0;G<He.length;G++){let _e=He[G];qe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G+1,0,0,Ve,De,_e.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,G+1,Re,Ve,De,_e.image[ue])}}}y(C,Qe)&&x(s.TEXTURE_CUBE_MAP),ae.__version=ie.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function J(I,C,j,le,ie,ae){let Te=r.convert(j.format,j.colorSpace),me=r.convert(j.type),we=b(j.internalFormat,Te,me,j.colorSpace);if(!n.get(C).__hasExternalTextures){let ze=Math.max(1,C.width>>ae),oe=Math.max(1,C.height>>ae);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,ae,we,ze,oe,C.depth,0,Te,me,null):t.texImage2D(ie,ae,we,ze,oe,0,Te,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),he(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ie,n.get(j).__webglTexture,0,Se(C)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ie,n.get(j).__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(I,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,I),C.depthBuffer&&!C.stencilBuffer){let le=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(j||he(C)){let ie=C.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Bn?le=s.DEPTH_COMPONENT32F:ie.type===ls&&(le=s.DEPTH_COMPONENT24));let ae=Se(C);he(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,le,C.width,C.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,le,C.width,C.height)}else s.renderbufferStorage(s.RENDERBUFFER,le,C.width,C.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,I)}else if(C.depthBuffer&&C.stencilBuffer){let le=Se(C);j&&he(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,s.DEPTH24_STENCIL8,C.width,C.height):he(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,s.DEPTH24_STENCIL8,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,I)}else{let le=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ie=0;ie<le.length;ie++){let ae=le[ie],Te=r.convert(ae.format,ae.colorSpace),me=r.convert(ae.type),we=b(ae.internalFormat,Te,me,ae.colorSpace),Pe=Se(C);j&&he(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,we,C.width,C.height):he(C)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,we,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,we,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ne(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let le=n.get(C.depthTexture).__webglTexture,ie=Se(C);if(C.depthTexture.format===Gs)he(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(C.depthTexture.format===us)he(C)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function se(I){let C=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");ne(C.__webglFramebuffer,I)}else if(j){C.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[le]),C.__webglDepthbuffer[le]=s.createRenderbuffer(),ce(C.__webglDepthbuffer[le],I,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),ce(C.__webglDepthbuffer,I,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(I,C,j){let le=n.get(I);C!==void 0&&J(le.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&se(I)}function k(I){let C=I.texture,j=n.get(I),le=n.get(C);I.addEventListener("dispose",S),I.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=C.version,a.memory.textures++);let ie=I.isWebGLCubeRenderTarget===!0,ae=I.isWebGLMultipleRenderTargets===!0,Te=m(I)||o;if(ie){j.__webglFramebuffer=[];for(let me=0;me<6;me++)if(o&&C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[me]=[];for(let we=0;we<C.mipmaps.length;we++)j.__webglFramebuffer[me][we]=s.createFramebuffer()}else j.__webglFramebuffer[me]=s.createFramebuffer()}else{if(o&&C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)j.__webglFramebuffer[me]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(ae)if(i.drawBuffers){let me=I.texture;for(let we=0,Pe=me.length;we<Pe;we++){let ze=n.get(me[we]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&I.samples>0&&he(I)===!1){let me=ae?C:[C];j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let we=0;we<me.length;we++){let Pe=me[we];j.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[we]);let ze=r.convert(Pe.format,Pe.colorSpace),oe=r.convert(Pe.type),lt=b(Pe.internalFormat,ze,oe,Pe.colorSpace,I.isXRRenderTarget===!0),Qe=Se(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,lt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,j.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),O(s.TEXTURE_CUBE_MAP,C,Te);for(let me=0;me<6;me++)if(o&&C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)J(j.__webglFramebuffer[me][we],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else J(j.__webglFramebuffer[me],I,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);y(C,Te)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let me=I.texture;for(let we=0,Pe=me.length;we<Pe;we++){let ze=me[we],oe=n.get(ze);t.bindTexture(s.TEXTURE_2D,oe.__webglTexture),O(s.TEXTURE_2D,ze,Te),J(j.__webglFramebuffer,I,ze,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),y(ze,Te)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(o?me=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(me,le.__webglTexture),O(me,C,Te),o&&C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)J(j.__webglFramebuffer[we],I,C,s.COLOR_ATTACHMENT0,me,we);else J(j.__webglFramebuffer,I,C,s.COLOR_ATTACHMENT0,me,0);y(C,Te)&&x(me),t.unbindTexture()}I.depthBuffer&&se(I)}function be(I){let C=m(I)||o,j=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let le=0,ie=j.length;le<ie;le++){let ae=j[le];if(y(ae,C)){let Te=I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,me=n.get(ae).__webglTexture;t.bindTexture(Te,me),x(Te),t.unbindTexture()}}}function re(I){if(o&&I.samples>0&&he(I)===!1){let C=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],j=I.width,le=I.height,ie=s.COLOR_BUFFER_BIT,ae=[],Te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(I),we=I.isWebGLMultipleRenderTargets===!0;if(we)for(let Pe=0;Pe<C.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Pe=0;Pe<C.length;Pe++){ae.push(s.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&ae.push(Te);let ze=me.__ignoreDepthValues!==void 0?me.__ignoreDepthValues:!1;if(ze===!1&&(I.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),we&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[Pe]),ze===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Te]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Te])),we){let oe=n.get(C[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,j,le,0,0,j,le,ie,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let Pe=0;Pe<C.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,me.__webglColorRenderbuffer[Pe]);let ze=n.get(C[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}}function Se(I){return Math.min(i.maxSamples,I.samples)}function he(I){let C=n.get(I);return o&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Be(I){let C=a.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function Ne(I,C){let j=I.colorSpace,le=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===fh||j!==Gt&&j!==pn&&(ft.getTransfer(j)===wt?o===!1?e.has("EXT_sRGB")===!0&&le===an?(I.format=fh,I.minFilter=xt,I.generateMipmaps=!1):C=dl.sRGBToLinear(C):(le!==an||ie!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}this.allocateTextureUnit=T,this.resetTextureUnits=z,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=Ee,this.setupRenderTarget=k,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=J,this.useMultisampledRTT=he}function eM(s,e,t){let n=t.isWebGL2;function i(r,a=pn){let o,l=ft.getTransfer(a);if(r===pi)return s.UNSIGNED_BYTE;if(r===lp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===cp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===D0)return s.BYTE;if(r===I0)return s.SHORT;if(r===Wh)return s.UNSIGNED_SHORT;if(r===op)return s.INT;if(r===ls)return s.UNSIGNED_INT;if(r===Bn)return s.FLOAT;if(r===At)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===N0)return s.ALPHA;if(r===an)return s.RGBA;if(r===U0)return s.LUMINANCE;if(r===F0)return s.LUMINANCE_ALPHA;if(r===Gs)return s.DEPTH_COMPONENT;if(r===us)return s.DEPTH_STENCIL;if(r===fh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===B0)return s.RED;if(r===hp)return s.RED_INTEGER;if(r===O0)return s.RG;if(r===up)return s.RG_INTEGER;if(r===fp)return s.RGBA_INTEGER;if(r===Rc||r===Cc||r===Pc||r===Lc)if(l===wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Rc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Rc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sf||r===wf||r===Ef||r===Tf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Sf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===wf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ef)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Tf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Af||r===Rf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Af)return l===wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Rf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Cf||r===Pf||r===Lf||r===Df||r===If||r===Nf||r===Uf||r===Ff||r===Bf||r===Of||r===zf||r===Hf||r===kf||r===Gf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Cf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Df)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===If)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Uf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ff)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Of)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gf)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Dc||r===Vf||r===Wf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Dc)return l===wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===z0||r===Xf||r===qf||r===Yf)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Dc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Xf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===qf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bi?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Sh=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tM={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tM)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wh=class extends fs{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,v=t.getContextAttributes(),m=null,p=null,y=[],x=[],b=new fe,A=null,w=new zt;w.layers.enable(1),w.viewport=new gt;let E=new zt;E.layers.enable(2),E.viewport=new gt;let S=[w,E],_=new Sh;_.layers.enable(1),_.layers.enable(2);let M=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=y[O];return q===void 0&&(q=new Ua,y[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=y[O];return q===void 0&&(q=new Ua,y[O]=q),q.getGripSpace()},this.getHand=function(O){let q=y[O];return q===void 0&&(q=new Ua,y[O]=q),q.getHandSpace()};function U(O){let q=x.indexOf(O.inputSource);if(q===-1)return;let Z=y[q];Z!==void 0&&(Z.update(O.inputSource,O.frame,c||a),Z.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",T);for(let O=0;O<y.length;O++){let q=x[O];q!==null&&(x[O]=null,y[O].disconnect(q))}M=null,R=null,e.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",z),i.addEventListener("inputsourceschange",T),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new It(f.framebufferWidth,f.framebufferHeight,{format:an,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let q=null,Z=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=v.stencil?us:Gs,Z=v.stencil?Bi:ls);let J={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(J),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new It(d.textureWidth,d.textureHeight,{format:an,type:pi,depthTexture:new zr(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let ce=e.properties.get(p);ce.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function T(O){for(let q=0;q<O.removed.length;q++){let Z=O.removed[q],te=x.indexOf(Z);te>=0&&(x[te]=null,y[te].disconnect(Z))}for(let q=0;q<O.added.length;q++){let Z=O.added[q],te=x.indexOf(Z);if(te===-1){for(let ce=0;ce<y.length;ce++)if(ce>=x.length){x.push(Z),te=ce;break}else if(x[ce]===null){x[ce]=Z,te=ce;break}if(te===-1)break}let J=y[te];J&&J.connect(Z)}}let P=new L,D=new L;function F(O,q,Z){P.setFromMatrixPosition(q.matrixWorld),D.setFromMatrixPosition(Z.matrixWorld);let te=P.distanceTo(D),J=q.projectionMatrix.elements,ce=Z.projectionMatrix.elements,ne=J[14]/(J[10]-1),se=J[14]/(J[10]+1),Ee=(J[9]+1)/J[5],k=(J[9]-1)/J[5],be=(J[8]-1)/J[0],re=(ce[8]+1)/ce[0],Se=ne*be,he=ne*re,Be=te/(-be+re),Ne=Be*-be;q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ne),O.translateZ(Be),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let I=ne+Be,C=se+Be,j=Se-Ne,le=he+(te-Ne),ie=Ee*se/C*I,ae=k*se/C*I;O.projectionMatrix.makePerspective(j,le,ie,ae,I,C),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function H(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;_.near=E.near=w.near=O.near,_.far=E.far=w.far=O.far,(M!==_.near||R!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,R=_.far);let q=O.parent,Z=_.cameras;H(_,q);for(let te=0;te<Z.length;te++)H(Z[te],q);Z.length===2?F(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),B(O,_,q)};function B(O,q,Z){Z===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(Z.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Fr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)};let V=null;function Y(O,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let Z=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let te=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,te=!0);for(let J=0;J<Z.length;J++){let ce=Z[J],ne=null;if(f!==null)ne=f.getViewport(ce);else{let Ee=u.getViewSubImage(d,ce);ne=Ee.viewport,J===0&&(e.setRenderTargetTextures(p,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(p))}let se=S[J];se===void 0&&(se=new zt,se.layers.enable(J),se.viewport=new gt,S[J]=se),se.matrix.fromArray(ce.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ce.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ne.x,ne.y,ne.width,ne.height),J===0&&(_.matrix.copy(se.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),te===!0&&_.cameras.push(se)}}for(let Z=0;Z<y.length;Z++){let te=x[Z],J=y[Z];te!==null&&J!==void 0&&J.update(te,q,c||a)}V&&V(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let W=new Mp;W.setAnimationLoop(Y),this.setAnimationLoop=function(O){V=O},this.dispose=function(){}}};function nM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_p(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iM(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function c(y,x){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let b=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=b.length;w<E;w++){let S=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,M=S.length;_<M;_++){let R=S[_];if(f(R,w,_,A)===!0){let U=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],T=0;for(let P=0;P<z.length;P++){let D=z[P],F=v(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,U+T,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,b,A){let w=y.value,E=x+"_"+b;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let S=A[E];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return A[E]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let x=y.uniforms,b=0,A=16;for(let E=0,S=x.length;E<S;E++){let _=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,R=_.length;M<R;M++){let U=_[M],z=Array.isArray(U.value)?U.value:[U.value];for(let T=0,P=z.length;T<P;T++){let D=z[T],F=v(D),H=b%A;H!==0&&A-H<F.boundary&&(b+=A-H),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=F.storage}}}let w=b%A;return w>0&&(b+=A-w),y.__size=b,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Va=class{constructor(e={}){let{canvas:t=hg(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=hs,this.toneMappingExposure=1;let x=this,b=!1,A=0,w=0,E=null,S=-1,_=null,M=new gt,R=new gt,U=null,z=new pe(0),T=0,P=t.width,D=t.height,F=1,H=null,B=null,V=new gt(0,0,P,D),Y=new gt(0,0,P,D),W=!1,O=new ka,q=!1,Z=!1,te=null,J=new ge,ce=new fe,ne=new L,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ee(){return E===null?F:1}let k=n;function be(N,K){for(let $=0;$<N.length;$++){let ee=N[$],Q=t.getContext(ee,K);if(Q!==null)return Q}return null}try{let N={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let K=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&K.shift(),k=be(K,N),k===null)throw be(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let re,Se,he,Be,Ne,I,C,j,le,ie,ae,Te,me,we,Pe,ze,oe,lt,Qe,Ve,De,Re,qe,ot;function vt(){re=new by(k),Se=new gy(k,re,e),re.init(Se),Re=new eM(k,re,Se),he=new Q_(k,re,Se),Be=new Ey(k),Ne=new H_,I=new $_(k,re,he,Ne,Se,Re,Be),C=new xy(x),j=new My(x),le=new Ig(k,Se),qe=new py(k,re,le,Se),ie=new Sy(k,le,Be,qe),ae=new Cy(k,ie,le,Be),Qe=new Ry(k,Se,I),ze=new vy(Ne),Te=new z_(x,C,j,re,Se,qe,ze),me=new nM(x,Ne),we=new G_,Pe=new j_(re,Se),lt=new dy(x,C,j,he,ae,d,l),oe=new J_(x,ae,Se),ot=new iM(k,Be,Se,he),Ve=new my(k,re,Be,Se),De=new wy(k,re,Be,Se),Be.programs=Te.programs,x.capabilities=Se,x.extensions=re,x.properties=Ne,x.renderLists=we,x.shadowMap=oe,x.state=he,x.info=Be}vt();let He=new wh(x,k);this.xr=He,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let N=re.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=re.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(P,D,!1))},this.getSize=function(N){return N.set(P,D)},this.setSize=function(N,K,$=!0){if(He.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=N,D=K,t.width=Math.floor(N*F),t.height=Math.floor(K*F),$===!0&&(t.style.width=N+"px",t.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(P*F,D*F).floor()},this.setDrawingBufferSize=function(N,K,$){P=N,D=K,F=$,t.width=Math.floor(N*$),t.height=Math.floor(K*$),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(M)},this.getViewport=function(N){return N.copy(V)},this.setViewport=function(N,K,$,ee){N.isVector4?V.set(N.x,N.y,N.z,N.w):V.set(N,K,$,ee),he.viewport(M.copy(V).multiplyScalar(F).floor())},this.getScissor=function(N){return N.copy(Y)},this.setScissor=function(N,K,$,ee){N.isVector4?Y.set(N.x,N.y,N.z,N.w):Y.set(N,K,$,ee),he.scissor(R.copy(Y).multiplyScalar(F).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(N){he.setScissorTest(W=N)},this.setOpaqueSort=function(N){H=N},this.setTransparentSort=function(N){B=N},this.getClearColor=function(N){return N.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(N=!0,K=!0,$=!0){let ee=0;if(N){let Q=!1;if(E!==null){let Ae=E.texture.format;Q=Ae===fp||Ae===up||Ae===hp}if(Q){let Ae=E.texture.type,Le=Ae===pi||Ae===ls||Ae===Wh||Ae===Bi||Ae===lp||Ae===cp,Oe=lt.getClearColor(),We=lt.getClearAlpha(),Ze=Oe.r,Ke=Oe.g,Ye=Oe.b;Le?(f[0]=Ze,f[1]=Ke,f[2]=Ye,f[3]=We,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Ze,g[1]=Ke,g[2]=Ye,g[3]=We,k.clearBufferiv(k.COLOR,0,g))}else ee|=k.COLOR_BUFFER_BIT}K&&(ee|=k.DEPTH_BUFFER_BIT),$&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),we.dispose(),Pe.dispose(),Ne.dispose(),C.dispose(),j.dispose(),ae.dispose(),qe.dispose(),ot.dispose(),Te.dispose(),He.dispose(),He.removeEventListener("sessionstart",Kt),He.removeEventListener("sessionend",yt),te&&(te.dispose(),te=null),Zt.stop()};function ue(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=Be.autoReset,K=oe.enabled,$=oe.autoUpdate,ee=oe.needsUpdate,Q=oe.type;vt(),Be.autoReset=N,oe.enabled=K,oe.autoUpdate=$,oe.needsUpdate=ee,oe.type=Q}function _e(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Me(N){let K=N.target;K.removeEventListener("dispose",Me),ke(K)}function ke(N){Ue(N),Ne.remove(N)}function Ue(N){let K=Ne.get(N).programs;K!==void 0&&(K.forEach(function($){Te.releaseProgram($)}),N.isShaderMaterial&&Te.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,$,ee,Q,Ae){K===null&&(K=se);let Le=Q.isMesh&&Q.matrixWorld.determinant()<0,Oe=Sc(N,K,$,ee,Q);he.setMaterial(ee,Le);let We=$.index,Ze=1;if(ee.wireframe===!0){if(We=ie.getWireframeAttribute($),We===void 0)return;Ze=2}let Ke=$.drawRange,Ye=$.attributes.position,Mt=Ke.start*Ze,_n=(Ke.start+Ke.count)*Ze;Ae!==null&&(Mt=Math.max(Mt,Ae.start*Ze),_n=Math.min(_n,(Ae.start+Ae.count)*Ze)),We!==null?(Mt=Math.max(Mt,0),_n=Math.min(_n,We.count)):Ye!=null&&(Mt=Math.max(Mt,0),_n=Math.min(_n,Ye.count));let kt=_n-Mt;if(kt<0||kt===1/0)return;qe.setup(Q,ee,Oe,$,We);let Mn,Rt=Ve;if(We!==null&&(Mn=le.get(We),Rt=De,Rt.setIndex(Mn)),Q.isMesh)ee.wireframe===!0?(he.setLineWidth(ee.wireframeLinewidth*Ee()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(Q.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),he.setLineWidth($e*Ee()),Q.isLineSegments?Rt.setMode(k.LINES):Q.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else Q.isPoints?Rt.setMode(k.POINTS):Q.isSprite&&Rt.setMode(k.TRIANGLES);if(Q.isBatchedMesh)Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Rt.renderInstances(Mt,kt,Q.count);else if($.isInstancedBufferGeometry){let $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,da=Math.min($.instanceCount,$e);Rt.renderInstances(Mt,kt,da)}else Rt.render(Mt,kt)};function st(N,K,$){N.transparent===!0&&N.side===ut&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,Ei(N,K,$),N.side=mi,N.needsUpdate=!0,Ei(N,K,$),N.side=ut):Ei(N,K,$)}this.compile=function(N,K,$=null){$===null&&($=N),m=Pe.get($),m.init(),y.push(m),$.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),N!==$&&N.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights(x._useLegacyLights);let ee=new Set;return N.traverse(function(Q){let Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let Le=0;Le<Ae.length;Le++){let Oe=Ae[Le];st(Oe,$,Q),ee.add(Oe)}else st(Ae,$,Q),ee.add(Ae)}),y.pop(),m=null,ee},this.compileAsync=function(N,K,$=null){let ee=this.compile(N,K,$);return new Promise(Q=>{function Ae(){if(ee.forEach(function(Le){Ne.get(Le).currentProgram.isReady()&&ee.delete(Le)}),ee.size===0){Q(N);return}setTimeout(Ae,10)}re.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let _t=null;function Wt(N){_t&&_t(N)}function Kt(){Zt.stop()}function yt(){Zt.start()}let Zt=new Mp;Zt.setAnimationLoop(Wt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(N){_t=N,He.setAnimationLoop(N),N===null?Zt.stop():Zt.start()},He.addEventListener("sessionstart",Kt),He.addEventListener("sessionend",yt),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(K),K=He.getCamera()),N.isScene===!0&&N.onBeforeRender(x,N,K,E),m=Pe.get(N,y.length),m.init(),y.push(m),J.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O.setFromProjectionMatrix(J),Z=this.localClippingEnabled,q=ze.init(this.clippingPlanes,Z),v=we.get(N,p.length),v.init(),p.push(v),In(N,K,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(H,B),this.info.render.frame++,q===!0&&ze.beginShadows();let $=m.state.shadowsArray;if(oe.render($,N,K),q===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),lt.render(v,N),m.setupLights(x._useLegacyLights),K.isArrayCamera){let ee=K.cameras;for(let Q=0,Ae=ee.length;Q<Ae;Q++){let Le=ee[Q];ir(v,N,Le,Le.viewport)}}else ir(v,N,K);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(x,N,K),qe.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function In(N,K,$,ee){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)$=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||O.intersectsSprite(N)){ee&&ne.setFromMatrixPosition(N.matrixWorld).applyMatrix4(J);let Le=ae.update(N),Oe=N.material;Oe.visible&&v.push(N,Le,Oe,$,ne.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||O.intersectsObject(N))){let Le=ae.update(N),Oe=N.material;if(ee&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ne.copy(N.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ne.copy(Le.boundingSphere.center)),ne.applyMatrix4(N.matrixWorld).applyMatrix4(J)),Array.isArray(Oe)){let We=Le.groups;for(let Ze=0,Ke=We.length;Ze<Ke;Ze++){let Ye=We[Ze],Mt=Oe[Ye.materialIndex];Mt&&Mt.visible&&v.push(N,Le,Mt,$,ne.z,Ye)}}else Oe.visible&&v.push(N,Le,Oe,$,ne.z,null)}}let Ae=N.children;for(let Le=0,Oe=Ae.length;Le<Oe;Le++)In(Ae[Le],K,$,ee)}function ir(N,K,$,ee){let Q=N.opaque,Ae=N.transmissive,Le=N.transparent;m.setupLightsView($),q===!0&&ze.setGlobalState(x.clippingPlanes,$),Ae.length>0&&sr(Q,Ae,K,$),ee&&he.viewport(M.copy(ee)),Q.length>0&&ui(Q,K,$),Ae.length>0&&ui(Ae,K,$),Le.length>0&&ui(Le,K,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function sr(N,K,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Ae=Se.isWebGL2;te===null&&(te=new It(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?At:pi,minFilter:Oi,samples:Ae?4:0})),x.getDrawingBufferSize(ce),Ae?te.setSize(ce.x,ce.y):te.setSize(fl(ce.x),fl(ce.y));let Le=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(z),T=x.getClearAlpha(),T<1&&x.setClearColor(16777215,.5),x.clear();let Oe=x.toneMapping;x.toneMapping=hs,ui(N,$,ee),I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te);let We=!1;for(let Ze=0,Ke=K.length;Ze<Ke;Ze++){let Ye=K[Ze],Mt=Ye.object,_n=Ye.geometry,kt=Ye.material,Mn=Ye.group;if(kt.side===ut&&Mt.layers.test(ee.layers)){let Rt=kt.side;kt.side=on,kt.needsUpdate=!0,Ji(Mt,$,ee,_n,kt,Mn),kt.side=Rt,kt.needsUpdate=!0,We=!0}}We===!0&&(I.updateMultisampleRenderTarget(te),I.updateRenderTargetMipmap(te)),x.setRenderTarget(Le),x.setClearColor(z,T),x.toneMapping=Oe}function ui(N,K,$){let ee=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Ae=N.length;Q<Ae;Q++){let Le=N[Q],Oe=Le.object,We=Le.geometry,Ze=ee===null?Le.material:ee,Ke=Le.group;Oe.layers.test($.layers)&&Ji(Oe,K,$,We,Ze,Ke)}}function Ji(N,K,$,ee,Q,Ae){N.onBeforeRender(x,K,$,ee,Q,Ae),N.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Q.onBeforeRender(x,K,$,ee,N,Ae),Q.transparent===!0&&Q.side===ut&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,x.renderBufferDirect($,K,ee,Q,N,Ae),Q.side=mi,Q.needsUpdate=!0,x.renderBufferDirect($,K,ee,Q,N,Ae),Q.side=ut):x.renderBufferDirect($,K,ee,Q,N,Ae),N.onAfterRender(x,K,$,ee,Q,Ae)}function Ei(N,K,$){K.isScene!==!0&&(K=se);let ee=Ne.get(N),Q=m.state.lights,Ae=m.state.shadowsArray,Le=Q.state.version,Oe=Te.getParameters(N,Q.state,Ae,K,$),We=Te.getProgramCacheKey(Oe),Ze=ee.programs;ee.environment=N.isMeshStandardMaterial?K.environment:null,ee.fog=K.fog,ee.envMap=(N.isMeshStandardMaterial?j:C).get(N.envMap||ee.environment),Ze===void 0&&(N.addEventListener("dispose",Me),Ze=new Map,ee.programs=Ze);let Ke=Ze.get(We);if(Ke!==void 0){if(ee.currentProgram===Ke&&ee.lightsStateVersion===Le)return ua(N,Oe),Ke}else Oe.uniforms=Te.getUniforms(N),N.onBuild($,Oe,x),N.onBeforeCompile(Oe,x),Ke=Te.acquireProgram(Oe,We),Ze.set(We,Ke),ee.uniforms=Oe.uniforms;let Ye=ee.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ye.clippingPlanes=ze.uniform),ua(N,Oe),ee.needsLights=fa(N),ee.lightsStateVersion=Le,ee.needsLights&&(Ye.ambientLightColor.value=Q.state.ambient,Ye.lightProbe.value=Q.state.probe,Ye.directionalLights.value=Q.state.directional,Ye.directionalLightShadows.value=Q.state.directionalShadow,Ye.spotLights.value=Q.state.spot,Ye.spotLightShadows.value=Q.state.spotShadow,Ye.rectAreaLights.value=Q.state.rectArea,Ye.ltc_1.value=Q.state.rectAreaLTC1,Ye.ltc_2.value=Q.state.rectAreaLTC2,Ye.pointLights.value=Q.state.point,Ye.pointLightShadows.value=Q.state.pointShadow,Ye.hemisphereLights.value=Q.state.hemi,Ye.directionalShadowMap.value=Q.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ye.spotShadowMap.value=Q.state.spotShadowMap,Ye.spotLightMatrix.value=Q.state.spotLightMatrix,Ye.spotLightMap.value=Q.state.spotLightMap,Ye.pointShadowMap.value=Q.state.pointShadowMap,Ye.pointShadowMatrix.value=Q.state.pointShadowMatrix),ee.currentProgram=Ke,ee.uniformsList=null,Ke}function ha(N){if(N.uniformsList===null){let K=N.currentProgram.getUniforms();N.uniformsList=Dr.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function ua(N,K){let $=Ne.get(N);$.outputColorSpace=K.outputColorSpace,$.batching=K.batching,$.instancing=K.instancing,$.instancingColor=K.instancingColor,$.skinning=K.skinning,$.morphTargets=K.morphTargets,$.morphNormals=K.morphNormals,$.morphColors=K.morphColors,$.morphTargetsCount=K.morphTargetsCount,$.numClippingPlanes=K.numClippingPlanes,$.numIntersection=K.numClipIntersection,$.vertexAlphas=K.vertexAlphas,$.vertexTangents=K.vertexTangents,$.toneMapping=K.toneMapping}function Sc(N,K,$,ee,Q){K.isScene!==!0&&(K=se),I.resetTextureUnits();let Ae=K.fog,Le=ee.isMeshStandardMaterial?K.environment:null,Oe=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Gt,We=(ee.isMeshStandardMaterial?j:C).get(ee.envMap||Le),Ze=ee.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!$.morphAttributes.position,Mt=!!$.morphAttributes.normal,_n=!!$.morphAttributes.color,kt=hs;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(kt=x.toneMapping);let Mn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rt=Mn!==void 0?Mn.length:0,$e=Ne.get(ee),da=m.state.lights;if(q===!0&&(Z===!0||N!==_)){let Pn=N===_&&ee.id===S;ze.setState(ee,N,Pn)}let Lt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==da.state.version||$e.outputColorSpace!==Oe||Q.isBatchedMesh&&$e.batching===!1||!Q.isBatchedMesh&&$e.batching===!0||Q.isInstancedMesh&&$e.instancing===!1||!Q.isInstancedMesh&&$e.instancing===!0||Q.isSkinnedMesh&&$e.skinning===!1||!Q.isSkinnedMesh&&$e.skinning===!0||Q.isInstancedMesh&&$e.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&$e.instancingColor===!1&&Q.instanceColor!==null||$e.envMap!==We||ee.fog===!0&&$e.fog!==Ae||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ze.numPlanes||$e.numIntersection!==ze.numIntersection)||$e.vertexAlphas!==Ze||$e.vertexTangents!==Ke||$e.morphTargets!==Ye||$e.morphNormals!==Mt||$e.morphColors!==_n||$e.toneMapping!==kt||Se.isWebGL2===!0&&$e.morphTargetsCount!==Rt)&&(Lt=!0):(Lt=!0,$e.__version=ee.version);let Gn=$e.currentProgram;Lt===!0&&(Gn=Ei(ee,K,Q));let pa=!1,Qi=!1,rr=!1,rt=Gn.getUniforms(),Ti=$e.uniforms;if(he.useProgram(Gn.program)&&(pa=!0,Qi=!0,rr=!0),ee.id!==S&&(S=ee.id,Qi=!0),pa||_!==N){rt.setValue(k,"projectionMatrix",N.projectionMatrix),rt.setValue(k,"viewMatrix",N.matrixWorldInverse);let Pn=rt.map.cameraPosition;Pn!==void 0&&Pn.setValue(k,ne.setFromMatrixPosition(N.matrixWorld)),Se.logarithmicDepthBuffer&&rt.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&rt.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,Qi=!0,rr=!0)}if(Q.isSkinnedMesh){rt.setOptional(k,Q,"bindMatrix"),rt.setOptional(k,Q,"bindMatrixInverse");let Pn=Q.skeleton;Pn&&(Se.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),rt.setValue(k,"boneTexture",Pn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(rt.setOptional(k,Q,"batchingTexture"),rt.setValue(k,"batchingTexture",Q._matricesTexture,I));let ma=$.morphAttributes;if((ma.position!==void 0||ma.normal!==void 0||ma.color!==void 0&&Se.isWebGL2===!0)&&Qe.update(Q,$,Gn),(Qi||$e.receiveShadow!==Q.receiveShadow)&&($e.receiveShadow=Q.receiveShadow,rt.setValue(k,"receiveShadow",Q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ti.envMap.value=We,Ti.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Qi&&(rt.setValue(k,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&wc(Ti,rr),Ae&&ee.fog===!0&&me.refreshFogUniforms(Ti,Ae),me.refreshMaterialUniforms(Ti,ee,F,D,te),Dr.upload(k,ha($e),Ti,I)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Dr.upload(k,ha($e),Ti,I),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&rt.setValue(k,"center",Q.center),rt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),rt.setValue(k,"normalMatrix",Q.normalMatrix),rt.setValue(k,"modelMatrix",Q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Pn=ee.uniformsGroups;for(let ga=0,yo=Pn.length;ga<yo;ga++)if(Se.isWebGL2){let va=Pn[ga];ot.update(va,Gn),ot.bind(va,Gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Gn}function wc(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function fa(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,K,$){Ne.get(N.texture).__webglTexture=K,Ne.get(N.depthTexture).__webglTexture=$;let ee=Ne.get(N);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=$===void 0,ee.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,K){let $=Ne.get(N);$.__webglFramebuffer=K,$.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(N,K=0,$=0){E=N,A=K,w=$;let ee=!0,Q=null,Ae=!1,Le=!1;if(N){let We=Ne.get(N);We.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1):We.__webglFramebuffer===void 0?I.setupRenderTarget(N):We.__hasExternalTextures&&I.rebindTextures(N,Ne.get(N.texture).__webglTexture,Ne.get(N.depthTexture).__webglTexture);let Ze=N.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Le=!0);let Ke=Ne.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?Q=Ke[K][$]:Q=Ke[K],Ae=!0):Se.isWebGL2&&N.samples>0&&I.useMultisampledRTT(N)===!1?Q=Ne.get(N).__webglMultisampledFramebuffer:Array.isArray(Ke)?Q=Ke[$]:Q=Ke,M.copy(N.viewport),R.copy(N.scissor),U=N.scissorTest}else M.copy(V).multiplyScalar(F).floor(),R.copy(Y).multiplyScalar(F).floor(),U=W;if(he.bindFramebuffer(k.FRAMEBUFFER,Q)&&Se.drawBuffers&&ee&&he.drawBuffers(N,Q),he.viewport(M),he.scissor(R),he.setScissorTest(U),Ae){let We=Ne.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,We.__webglTexture,$)}else if(Le){let We=Ne.get(N.texture),Ze=K||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,$||0,Ze)}S=-1},this.readRenderTargetPixels=function(N,K,$,ee,Q,Ae,Le){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ne.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Le!==void 0&&(Oe=Oe[Le]),Oe){he.bindFramebuffer(k.FRAMEBUFFER,Oe);try{let We=N.texture,Ze=We.format,Ke=We.type;if(Ze!==an&&Re.convert(Ze)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=Ke===At&&(re.has("EXT_color_buffer_half_float")||Se.isWebGL2&&re.has("EXT_color_buffer_float"));if(Ke!==pi&&Re.convert(Ke)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ke===Bn&&(Se.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ee&&$>=0&&$<=N.height-Q&&k.readPixels(K,$,ee,Q,Re.convert(Ze),Re.convert(Ke),Ae)}finally{let We=E!==null?Ne.get(E).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(N,K,$=0){let ee=Math.pow(2,-$),Q=Math.floor(K.image.width*ee),Ae=Math.floor(K.image.height*ee);I.setTexture2D(K,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,N.x,N.y,Q,Ae),he.unbindTexture()},this.copyTextureToTexture=function(N,K,$,ee=0){let Q=K.image.width,Ae=K.image.height,Le=Re.convert($.format),Oe=Re.convert($.type);I.setTexture2D($,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment),K.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ee,N.x,N.y,Q,Ae,Le,Oe,K.image.data):K.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ee,N.x,N.y,K.mipmaps[0].width,K.mipmaps[0].height,Le,K.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,ee,N.x,N.y,Le,Oe,K.image),ee===0&&$.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(N,K,$,ee,Q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ae=N.max.x-N.min.x+1,Le=N.max.y-N.min.y+1,Oe=N.max.z-N.min.z+1,We=Re.convert(ee.format),Ze=Re.convert(ee.type),Ke;if(ee.isData3DTexture)I.setTexture3D(ee,0),Ke=k.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)I.setTexture2DArray(ee,0),Ke=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);let Ye=k.getParameter(k.UNPACK_ROW_LENGTH),Mt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),_n=k.getParameter(k.UNPACK_SKIP_PIXELS),kt=k.getParameter(k.UNPACK_SKIP_ROWS),Mn=k.getParameter(k.UNPACK_SKIP_IMAGES),Rt=$.isCompressedTexture?$.mipmaps[Q]:$.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Rt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,N.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,N.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,N.min.z),$.isDataTexture||$.isData3DTexture?k.texSubImage3D(Ke,Q,K.x,K.y,K.z,Ae,Le,Oe,We,Ze,Rt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Ke,Q,K.x,K.y,K.z,Ae,Le,Oe,We,Rt.data)):k.texSubImage3D(Ke,Q,K.x,K.y,K.z,Ae,Le,Oe,We,Ze,Rt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Ye),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,_n),k.pixelStorei(k.UNPACK_SKIP_ROWS,kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Mn),Q===0&&ee.generateMipmaps&&k.generateMipmap(Ke),he.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?I.setTextureCube(N,0):N.isData3DTexture?I.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?I.setTexture2DArray(N,0):I.setTexture2D(N,0),he.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,he.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Yh?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Gl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?Vs:mp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Vs?mt:Gt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Eh=class extends Va{};Eh.prototype.isWebGL1Renderer=!0;var Ml=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new L,qs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Fe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hi=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Ea=new L,Er=new L,Tr=new L,Ar=new fe,Ta=new fe,Ap=new ge,Jo=new L,Aa=new L,Qo=new L,Bd=new fe,nh=new fe,Od=new fe,ms=class extends Nt{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hr(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new qs(n,3,0,!1)),wr.setAttribute("uv",new qs(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Ap.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;$o(Jo.set(-.5,-.5,0),Tr,a,Er,i,r),$o(Aa.set(.5,-.5,0),Tr,a,Er,i,r),$o(Qo.set(.5,.5,0),Tr,a,Er,i,r),Bd.set(0,0),nh.set(1,0),Od.set(1,1);let o=e.ray.intersectTriangle(Jo,Aa,Qo,!1,Ea);if(o===null&&($o(Aa.set(-.5,.5,0),Tr,a,Er,i,r),nh.set(0,1),o=e.ray.intersectTriangle(Jo,Qo,Aa,!1,Ea),o===null))return;let l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||t.push({distance:l,point:Ea.clone(),uv:ks.getInterpolation(Ea,Jo,Aa,Qo,Bd,nh,Od,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $o(s,e,t,n,i,r){Ar.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ta.x=r*Ar.x-i*Ar.y,Ta.y=i*Ar.x+r*Ar.y):Ta.copy(Ar),s.copy(e),s.x+=Ta.x,s.y+=Ta.y,s.applyMatrix4(Ap)}var zd=new L,Hd=new gt,kd=new gt,sM=new L,Gd=new ge,el=new L,ih=new Vt,Vd=new ge,sh=new Br,bl=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(i),e.ray.intersectsSphere(ih)!==!1&&(Vd.copy(i).invert(),sh.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===L0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Hd.fromBufferAttribute(i.attributes.skinIndex,e),kd.fromBufferAttribute(i.attributes.skinWeight,e),zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=kd.getComponent(r);if(a!==0){let o=Hd.getComponent(r);Gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(sM.copy(zd).applyMatrix4(Gd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Wa=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},gs=class extends Yt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new ge,rM=new ge,Sl=class s{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:rM;Wd.multiplyMatrices(o,t[r]),Wd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gs(t,e,e,an,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Wa),this.bones.push(a),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},en=class extends Fe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new ge,Xd=new ge,tl=[],qd=new qn,aM=new ge,Ra=new Ce,Ca=new Vt,vs=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new en(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,aM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),qd.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Ca.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rr),Xd.multiplyMatrices(n,Rr),Ra.matrixWorld=Xd,Ra.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new en(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xa=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yd=new L,jd=new L,Kd=new ge,rh=new Br,nl=new Vt,kr=class extends Nt{constructor(e=new Xe,t=new Xa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yd.fromBufferAttribute(t,i-1),jd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yd.distanceTo(jd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Kd.copy(i).invert(),rh.copy(e.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new L,h=new L,u=new L,d=new L,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let x=p,b=y-1;x<b;x+=f){let A=g.getX(x),w=g.getX(x+1);if(c.fromBufferAttribute(m,A),h.fromBufferAttribute(m,w),rh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let x=p,b=y-1;x<b;x+=f){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),rh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Zd=new L,Jd=new L,wl=class extends kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zd.fromBufferAttribute(t,i),Jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zd.distanceTo(Jd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},El=class extends kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ys=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qd=new ge,Th=new Br,il=new Vt,sl=new L,Gr=class extends Nt{constructor(e=new Xe,t=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Qd.copy(i).invert(),Th.copy(e.ray).applyMatrix4(Qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);sl.fromBufferAttribute(u,m),$d(sl,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)sl.fromBufferAttribute(u,g),$d(sl,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $d(s,e,t,n,i,r,a){let o=Th.distanceSqToPoint(s);if(o<t){let l=new L;Th.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ln=class extends Yt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tl=class s extends Xe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ki=class s extends Xe{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function y(){let b=new L,A=new L,w=0,E=(t-e)/n;for(let S=0;S<=r;S++){let _=[],M=S/r,R=M*(t-e)+e;for(let U=0;U<=i;U++){let z=U/i,T=z*l+o,P=Math.sin(T),D=Math.cos(T);A.x=R*P,A.y=-M*n+m,A.z=R*D,u.push(A.x,A.y,A.z),b.set(P,E,D).normalize(),d.push(b.x,b.y,b.z),f.push(z,1-M),_.push(g++)}v.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){let M=v[_][S],R=v[_+1][S],U=v[_+1][S+1],z=v[_][S+1];h.push(M,R,z),h.push(R,U,z),w+=6}c.addGroup(p,w,0),p+=w}function x(b){let A=g,w=new fe,E=new L,S=0,_=b===!0?e:t,M=b===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let R=g;for(let U=0;U<=i;U++){let T=U/i*l+o,P=Math.cos(T),D=Math.sin(T);E.x=_*D,E.y=m*M,E.z=_*P,u.push(E.x,E.y,E.z),d.push(0,M,0),w.x=P*.5+.5,w.y=D*.5*M+.5,f.push(w.x,w.y),g++}for(let U=0;U<i;U++){let z=A+U,T=R+U;b===!0?h.push(T,T+1,z):h.push(T+1,T,z),S+=3}c.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ah=class s extends Xe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new L,b=new L,A=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],b),f(t[w+2],A),l(x,b,A,y)}function l(y,x,b,A){let w=A+1,E=[];for(let S=0;S<=w;S++){E[S]=[];let _=y.clone().lerp(b,S/w),M=x.clone().lerp(b,S/w),R=w-S;for(let U=0;U<=R;U++)U===0&&S===w?E[S][U]=_:E[S][U]=_.clone().lerp(M,U/R)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let M=Math.floor(_/2);_%2===0?(d(E[S][M+1]),d(E[S+1][M]),d(E[S][M])):(d(E[S][M+1]),d(E[S+1][M+1]),d(E[S+1][M]))}}function c(y){let x=new L;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new L;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(b,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],b=a[y+2],A=a[y+4],w=Math.max(x,b,A),E=Math.min(x,b,A);w>.9&&E<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let b=y*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){let y=new L,x=new L,b=new L,A=new L,w=new fe,E=new fe,S=new fe;for(let _=0,M=0;_<r.length;_+=9,M+=6){y.set(r[_+0],r[_+1],r[_+2]),x.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),S.set(a[M+4],a[M+5]),A.copy(y).add(x).add(b).divideScalar(3);let R=m(A);v(w,M+0,y,R),v(E,M+2,x,R),v(S,M+4,b,R)}}function v(y,x,b,A){A<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Al=class s extends Ah{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Rl=class s extends Xe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(i+w*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+b,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],b=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(x,b,w),(p!==n-1||l<Math.PI)&&f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cl=class extends wn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Pl=class extends tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cn=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ll=class extends wn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};function rl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function oM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lM(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ep(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Rp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var xs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends xs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:r=e,o=2*t-n;break;case Zf:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=e,l=2*n-t;break;case Zf:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+x*a[l+A]+b*a[u+A];return r}},Ch=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ph=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&oM(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ic,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ws;var ys=class extends Yn{};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ur;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Yn{};Dl.prototype.ValueTypeName="color";var Gi=class extends Yn{};Gi.prototype.ValueTypeName="number";var Lh=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gi=class extends Yn{InterpolantFactoryMethodLinear(e){return new Lh(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.DefaultInterpolation=Ws;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Yn{};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ur;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Yn{};Vi.prototype.ValueTypeName="vector";var Il=class{constructor(e,t=-1,n,i=H0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ni(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(hM(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=lM(l);l=ep(l,1,h),c=ep(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,v){if(f.length!==0){let m=[],p=[];Rp(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Gi(".morphTargetInfluence["+v+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Vi,f+".position",d,"pos",i),n(gi,f+".quaternion",d,"rot",i),n(Vi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function cM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return Dl;case"quaternion":return gi;case"bool":case"boolean":return ys;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function hM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cM(s.type);if(s.times===void 0){let t=[],n=[];Rp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var cs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},qa=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},uM=new qa,vi=class{constructor(e){this.manager=e!==void 0?e:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Dh=class extends Error{constructor(e,t){super(e),this.response=t}},Vr=class extends vi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=cs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:b})=>{if(x)p.close();else{v+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,E=h.length;w<E;w++){let S=h[w];S.onProgress&&S.onProgress(A)}p.enqueue(b),y()}})}}});return new Response(m)}else throw new Dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{cs.add(e,c);let h=Ii[e];delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ih=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=cs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Oa("img");function l(){h(),cs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Nl=class extends vi{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new gs,o=new Vr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:dn,a.wrapT=c.wrapT!==void 0?c.wrapT:dn,a.magFilter=c.magFilter!==void 0?c.magFilter:xt,a.minFilter=c.minFilter!==void 0?c.minFilter:xt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Oi),c.mipmapCount===1&&(a.minFilter=xt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}},xi=class extends vi{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,a=new Ih(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Wr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xr=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new ge,tp=new L,np=new L,Ya=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nh=class extends Ya{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Fr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ms=class extends Wr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ip=new ge,Pa=new L,oh=new L,Uh=class extends Ya{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pa),oh.copy(n.position),oh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oh),n.updateMatrixWorld(),i.makeTranslation(-Pa.x,-Pa.y,-Pa.z),ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip)}},qr=class extends Wr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fh=class extends Ya{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bs=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ss=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ul=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=cs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return cs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),cs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});cs.add(e,l),r.manager.itemStart(e)}};var Fl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=sp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function sp(){return(typeof performance>"u"?Date:performance).now()}var Zh="\\[\\]\\.:\\/",fM=new RegExp("["+Zh+"]","g"),Jh="[^"+Zh+"]",dM="[^"+Zh.replace("\\.","")+"]",pM=/((?:WC+[\/:])*)/.source.replace("WC",Jh),mM=/(WCOD+)?/.source.replace("WCOD",dM),gM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),vM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),xM=new RegExp("^"+pM+mM+gM+vM+"$"),yM=["material","materials","bones","map"],Bh=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fM,"")}static parseTrackName(e){let t=xM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Bh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Wl=class extends Nl{constructor(e){super(e),this.type=At}parse(e){let a=function(S,_){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},u=function(S,_,M){_=_||1024;let U=S.pos,z=-1,T=0,P="",D=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));for(;0>(z=D.indexOf(`
`))&&T<_&&U<S.byteLength;)P+=D,T+=D.length,U+=128,D+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));return-1<z?(M!==!1&&(S.pos+=T+z+1),P+D.slice(0,z)):!1},d=function(S){let _=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},P,D;for((S.pos>=S.byteLength||!(P=u(S)))&&a(1,"no header found"),(D=P.match(_))||a(3,"bad initial token"),T.valid|=1,T.programtype=D[1],T.string+=P+`
`;P=u(S),P!==!1;){if(T.string+=P+`
`,P.charAt(0)==="#"){T.comments+=P+`
`;continue}if((D=P.match(M))&&(T.gamma=parseFloat(D[1])),(D=P.match(R))&&(T.exposure=parseFloat(D[1])),(D=P.match(U))&&(T.valid|=2,T.format=D[1]),(D=P.match(z))&&(T.valid|=4,T.height=parseInt(D[1],10),T.width=parseInt(D[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||a(3,"missing format specifier"),T.valid&4||a(3,"missing image size specifier"),T},f=function(S,_,M){let R=_;if(R<8||R>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);R!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let U=new Uint8Array(4*_*M);U.length||a(4,"unable to allocate buffer space");let z=0,T=0,P=4*R,D=new Uint8Array(4),F=new Uint8Array(P),H=M;for(;H>0&&T<S.byteLength;){T+4>S.byteLength&&a(1),D[0]=S[T++],D[1]=S[T++],D[2]=S[T++],D[3]=S[T++],(D[0]!=2||D[1]!=2||(D[2]<<8|D[3])!=R)&&a(3,"bad rgbe scanline format");let B=0,V;for(;B<P&&T<S.byteLength;){V=S[T++];let W=V>128;if(W&&(V-=128),(V===0||B+V>P)&&a(3,"bad scanline data"),W){let O=S[T++];for(let q=0;q<V;q++)F[B++]=O}else F.set(S.subarray(T,T+V),B),B+=V,T+=V}let Y=R;for(let W=0;W<Y;W++){let O=0;U[z]=F[W+O],O+=R,U[z+1]=F[W+O],O+=R,U[z+2]=F[W+O],O+=R,U[z+3]=F[W+O],z+=4}H--}return U},g=function(S,_,M,R){let U=S[_+3],z=Math.pow(2,U-128)/255;M[R+0]=S[_+0]*z,M[R+1]=S[_+1]*z,M[R+2]=S[_+2]*z,M[R+3]=1},v=function(S,_,M,R){let U=S[_+3],z=Math.pow(2,U-128)/255;M[R+0]=Za.toHalfFloat(Math.min(S[_+0]*z,65504)),M[R+1]=Za.toHalfFloat(Math.min(S[_+1]*z,65504)),M[R+2]=Za.toHalfFloat(Math.min(S[_+2]*z,65504)),M[R+3]=Za.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),y=p.width,x=p.height,b=f(m.subarray(m.pos),y,x),A,w,E;switch(this.type){case Bn:E=b.length/4;let S=new Float32Array(E*4);for(let M=0;M<E;M++)g(b,M*4,S,M*4);A=S,w=Bn;break;case At:E=b.length/4;let _=new Uint16Array(E*4);for(let M=0;M<E;M++)v(b,M*4,_,M*4);A=_,w=At;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:x,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(a,o){switch(a.type){case Bn:case At:a.colorSpace=Gt,a.minFilter=xt,a.magFilter=xt,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,r,n,i)}};var ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_M=new ds(-1,1,1,-1,0,1),Qh=class extends Xe{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}},MM=new Qh,Zn=class{constructor(e){this._mesh=new Ce(MM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_M)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Es=class extends gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hn.clone(e.uniforms),this.material=new tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Zn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ja=class extends gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Xl=class extends gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ql=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:At}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Es(ws),this.copyPass.material.blending=Jt,this.clock=new Fl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ja!==void 0&&(a instanceof Ja?n=!0:a instanceof Xl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yl=class extends gn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Cp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Kr=class s extends gn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new It(r,a,{type:At}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new It(r,a,{type:At});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new It(r,a,{type:At});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Cp;this.highPassUniforms=hn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ws;this.copyUniforms=hn.clone(h.uniforms),this.blendMaterial=new tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new Zn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Kr.BlurDirectionX=new fe(1,0);Kr.BlurDirectionY=new fe(0,1);var Pp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var jl=class extends gn{constructor(){super();let e=Pp;this.uniforms=hn.clone(e.uniforms),this.material=new Pl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Zn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qa={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},$a={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Kl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new fe(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Zl=class extends gn{constructor(e,t){super(),this.edgesRT=new It(e,t,{depthBuffer:!1,type:At}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new It(e,t,{depthBuffer:!1,type:At}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,i=new Image;i.src=this.getAreaTexture(),i.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Yt,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=i,this.areaTexture.minFilter=xt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Yt,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=Ct,this.searchTexture.minFilter=Ct,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=hn.clone(Qa.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new tt({defines:Object.assign({},Qa.defines),uniforms:this.uniformsEdges,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this.uniformsWeights=hn.clone($a.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new tt({defines:Object.assign({},$a.defines),uniforms:this.uniformsWeights,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader}),this.uniformsBlend=hn.clone(Kl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new tt({uniforms:this.uniformsBlend,vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader}),this.fsQuad=new Zn(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var eo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ge},cameraProjectionMatrixInverse:{value:new ge},cameraWorldMatrix:{value:new ge},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0, totalWeight = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},to={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Jl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Lp(s=5){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=bM(e),n=t.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();i[a*4]=(c.x*.5+.5)*255,i[a*4+1]=(c.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}let r=new gs(i,e,e);return r.wrapS=qt,r.wrapT=qt,r.needsUpdate=!0,r}function bM(s){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=a++;r++,i--}return n}var no={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:$h(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraProjectionMatrixInverse:{value:new ge},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function $h(s,e,t){let n=SM(s,e,t),i="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=n[r];i+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return i}function SM(s,e,t){let n=[];for(let i=0;i<s;i++){let r=2*Math.PI*e*i/s,a=Math.pow(i/(s-1),t);n.push(new L(Math.cos(r),Math.sin(r),a))}return n}var Ql=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=e-d,v=t-f,m,p;g>v?(m=1,p=0):(m=0,p=1);let y=g-m+h,x=v-p+h,b=g-1+2*h,A=v-1+2*h,w=l&255,E=c&255,S=this.perm[w+this.perm[E]]%12,_=this.perm[w+m+this.perm[E+p]]%12,M=this.perm[w+1+this.perm[E+1]]%12,R=.5-g*g-v*v;R<0?n=0:(R*=R,n=R*R*this.dot(this.grad3[S],g,v));let U=.5-y*y-x*x;U<0?i=0:(U*=U,i=U*U*this.dot(this.grad3[_],y,x));let z=.5-b*b-A*A;return z<0?r=0:(z*=z,r=z*z*this.dot(this.grad3[M],b,A)),70*(n+i+r)}noise3d(e,t,n){let i,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,g=(h+u+d)*f,v=h-g,m=u-g,p=d-g,y=e-v,x=t-m,b=n-p,A,w,E,S,_,M;y>=x?x>=b?(A=1,w=0,E=0,S=1,_=1,M=0):y>=b?(A=1,w=0,E=0,S=1,_=0,M=1):(A=0,w=0,E=1,S=1,_=0,M=1):x<b?(A=0,w=0,E=1,S=0,_=1,M=1):y<b?(A=0,w=1,E=0,S=0,_=1,M=1):(A=0,w=1,E=0,S=1,_=1,M=0);let R=y-A+f,U=x-w+f,z=b-E+f,T=y-S+2*f,P=x-_+2*f,D=b-M+2*f,F=y-1+3*f,H=x-1+3*f,B=b-1+3*f,V=h&255,Y=u&255,W=d&255,O=this.perm[V+this.perm[Y+this.perm[W]]]%12,q=this.perm[V+A+this.perm[Y+w+this.perm[W+E]]]%12,Z=this.perm[V+S+this.perm[Y+_+this.perm[W+M]]]%12,te=this.perm[V+1+this.perm[Y+1+this.perm[W+1]]]%12,J=.6-y*y-x*x-b*b;J<0?i=0:(J*=J,i=J*J*this.dot3(this.grad3[O],y,x,b));let ce=.6-R*R-U*U-z*z;ce<0?r=0:(ce*=ce,r=ce*ce*this.dot3(this.grad3[q],R,U,z));let ne=.6-T*T-P*P-D*D;ne<0?a=0:(ne*=ne,a=ne*ne*this.dot3(this.grad3[Z],T,P,D));let se=.6-F*F-H*H-B*B;return se<0?o=0:(se*=se,o=se*se*this.dot3(this.grad3[te],F,H,B)),32*(i+r+a+o)}noise4d(e,t,n,i){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,g,v=(e+t+n+i)*l,m=Math.floor(e+v),p=Math.floor(t+v),y=Math.floor(n+v),x=Math.floor(i+v),b=(m+p+y+x)*c,A=m-b,w=p-b,E=y-b,S=x-b,_=e-A,M=t-w,R=n-E,U=i-S,z=_>M?32:0,T=_>R?16:0,P=M>R?8:0,D=_>U?4:0,F=M>U?2:0,H=R>U?1:0,B=z+T+P+D+F+H,V=a[B][0]>=3?1:0,Y=a[B][1]>=3?1:0,W=a[B][2]>=3?1:0,O=a[B][3]>=3?1:0,q=a[B][0]>=2?1:0,Z=a[B][1]>=2?1:0,te=a[B][2]>=2?1:0,J=a[B][3]>=2?1:0,ce=a[B][0]>=1?1:0,ne=a[B][1]>=1?1:0,se=a[B][2]>=1?1:0,Ee=a[B][3]>=1?1:0,k=_-V+c,be=M-Y+c,re=R-W+c,Se=U-O+c,he=_-q+2*c,Be=M-Z+2*c,Ne=R-te+2*c,I=U-J+2*c,C=_-ce+3*c,j=M-ne+3*c,le=R-se+3*c,ie=U-Ee+3*c,ae=_-1+4*c,Te=M-1+4*c,me=R-1+4*c,we=U-1+4*c,Pe=m&255,ze=p&255,oe=y&255,lt=x&255,Qe=o[Pe+o[ze+o[oe+o[lt]]]]%32,Ve=o[Pe+V+o[ze+Y+o[oe+W+o[lt+O]]]]%32,De=o[Pe+q+o[ze+Z+o[oe+te+o[lt+J]]]]%32,Re=o[Pe+ce+o[ze+ne+o[oe+se+o[lt+Ee]]]]%32,qe=o[Pe+1+o[ze+1+o[oe+1+o[lt+1]]]]%32,ot=.6-_*_-M*M-R*R-U*U;ot<0?h=0:(ot*=ot,h=ot*ot*this.dot4(r[Qe],_,M,R,U));let vt=.6-k*k-be*be-re*re-Se*Se;vt<0?u=0:(vt*=vt,u=vt*vt*this.dot4(r[Ve],k,be,re,Se));let He=.6-he*he-Be*Be-Ne*Ne-I*I;He<0?d=0:(He*=He,d=He*He*this.dot4(r[De],he,Be,Ne,I));let ue=.6-C*C-j*j-le*le-ie*ie;ue<0?f=0:(ue*=ue,f=ue*ue*this.dot4(r[Re],C,j,le,ie));let G=.6-ae*ae-Te*Te-me*me-we*we;return G<0?g=0:(G*=G,g=G*G*this.dot4(r[qe],ae,Te,me,we)),27*(h+u+d+f+g)}};var io=class s extends gn{constructor(e,t,n,i,r,a,o){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Lp(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new It(this.width,this.height,{type:At}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new tt({defines:Object.assign({},eo.defines),uniforms:hn.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,blending:Jt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.definesPERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ll,this.normalMaterial.blending=Jt,this.pdMaterial=new tt({defines:Object.assign({},no.defines),uniforms:hn.clone(no.uniforms),vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new tt({defines:Object.assign({},to.defines),uniforms:hn.clone(to.uniforms),vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,blending:Jt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new tt({uniforms:hn.clone(ws.uniforms),vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zl,blendDst:Yr,blendEquation:Wn,blendSrcAlpha:Ol,blendDstAlpha:Yr,blendEquationAlpha:Wn}),this.blendMaterial=new tt({uniforms:hn.clone(Jl.uniforms),vertexShader:Jl.vertexShader,fragmentShader:Jl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Oh,blendSrc:zl,blendDst:Yr,blendEquation:Wn,blendSrcAlpha:Ol,blendDstAlpha:Yr,blendEquationAlpha:Wn}),this.fsQuad=new Zn(null),this.originalClearColor=new pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new zr,this.depthTexture.format=us,this.depthTexture.type=Bi,this.normalRenderTarget=new It(this.width,this.height,{minFilter:Ct,magFilter:Ct,type:At,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$h(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Jt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Jt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Jt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Jt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Jt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,i,r){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,i,r){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let i=t.get(n);n.visible=i}),t.clear()}generateNoise(e=64){let t=new Ql,n=e*e*4,i=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;i[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,i[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new gs(i,e,e,an,pi);return r.wrapS=qt,r.wrapT=qt,r.needsUpdate=!0,r}};io.OUTPUT={Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var On="assets/touge/textures/",yi="assets/touge/fuji/",eu="assets/touge/models_opt/",Dp="assets/touge/1985_toyota_sprinter_trueno_ae86_project_d.glb",Ip="assets/touge/sky/kloofendal_misty_morning_puresky_4k.hdr",Np=`
vec2 hash22(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453123); }
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(12.0, 1.0)), d = hash21(i + vec2(13.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; }
  return s;
}

float petalLayer(vec2 p, float sc) {
  vec2 q = p * sc;
  vec2 id = floor(q); vec2 f = fract(q) - 0.5;
  vec2 h = hash22(id);
  vec2 c = (h - 0.5) * 0.54;
  float r = 0.10 + 0.13 * h.x;
  float ang = h.y * 6.2831853;
  vec2 dv = f - c;
  dv = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * dv;
  float d = length(dv * vec2(1.0, 2.35)) / r;

  return 1.0 - smoothstep(0.52, 1.0, d);
}
`,dt={uTime:{value:0},uRain:{value:1},uWet:{value:1},uPetal:{value:0},uGrassTint:{value:new pe(1,1,1)},uBright:{value:0},uHeadlights:{value:1},uReflMap:{value:null},uReflMatrix:{value:new ge},uReflOrigin:{value:new L},uReflParams:{value:new gt(0,1,1,0)},uReflBoost:{value:0}};function Ft(s,e,t=!1,n=!0,i=8){let r=new xi(s).load(e);return r.colorSpace=t?mt:pn,n&&(r.wrapS=r.wrapT=qt),r.anisotropy=i,r}function Up(s){let e=Ft(s,On+"asphalt_03_Diffuse_2k.jpg",!0),t=Ft(s,On+"asphalt_03_nor_gl_2k.jpg",!1),n=Ft(s,On+"asphalt_03_arm_2k.jpg",!1),i=Ft(s,yi+"patches.webp",!0);i.anisotropy=4;let r=new it({map:e,normalMap:t,roughnessMap:n,color:7832207,roughness:1,metalness:0,envMapIntensity:1,normalScale:new fe(1.3,1.3)}),a={uTime:dt.uTime,uRain:dt.uRain,uWet:dt.uWet,uPetal:dt.uPetal,uBright:dt.uBright,uReflMap:dt.uReflMap,uReflMatrix:dt.uReflMatrix,uReflOrigin:dt.uReflOrigin,uReflParams:dt.uReflParams,uReflBoost:dt.uReflBoost,uPatches:{value:i}};return r.userData.uniforms=a,r.onBeforeCompile=o=>{for(let l of Object.keys(a))o.uniforms[l]=a[l];o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRoad;
varying vec2 vRoad;
varying vec3 vReflW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRoad = aRoad;
vReflW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uRain, uWet, uPetal, uBright; uniform sampler2D uPatches;
uniform sampler2D uReflMap; uniform mat4 uReflMatrix; uniform vec3 uReflOrigin; uniform vec4 uReflParams; uniform float uReflBoost;
varying vec2 vRoad; varying vec3 vReflW;
float g_puddle, g_wet, g_paint, g_rut, g_edge, g_trk, g_halo, g_petal, g_tar;
${Np}`).replace("#include <map_fragment>",`#include <map_fragment>
{
  float lat = vRoad.x, sd = vRoad.y;
  float al = abs(lat);
  float wetAmt = clamp(uWet, 0.0, 1.0);

  float wn1 = fbm(vec2(lat * 0.38 + 4.0, sd * 0.046));
  float wn2 = fbm(vec2(lat * 1.7 + 1.3, sd * 0.23) + 31.7);
  float wn = wn1 * 0.68 + wn2 * 0.32;
  float rut = exp(-pow((al - 1.55) / 0.5, 2.0)) * (0.45 + 0.55 * smoothstep(0.3, 0.62, fbm(vec2(lat * 1.8, sd * 0.1) + 5.0)));

  float pn = fbm(vec2(lat * 0.92 + 2.0, sd * 0.075) + 11.0);
  float pool = wn * 0.55 + pn * 0.45 + 0.04 * (1.0 - smoothstep(0.0, 2.0, 3.9 - al)) + 0.075 * rut;

  float pThr = mix(0.775, 0.635, smoothstep(0.50, 1.0, wetAmt));
  float puddle = smoothstep(pThr, pThr + 0.06, pool) * smoothstep(0.36, 0.6, wn2 + 0.18);
  puddle *= smoothstep(0.40, 0.95, wetAmt);
  float halo = smoothstep(pThr - 0.05, pThr, pool) * (1.0 - smoothstep(pThr, pThr + 0.06, pool));
  float wet = clamp(wetAmt * (0.74 + 0.2 * rut + 0.12 * wn2), 0.0, 1.0);

  float aa = fwidth(lat) * 1.15 + 0.004;
  float mC = 1.0 - smoothstep(0.048, 0.048 + aa, abs(abs(lat) - 0.15));
  float mE = 1.0 - smoothstep(0.062, 0.062 + aa, abs(abs(lat) - 3.72));
  float wear = fbm(vec2(lat * 2.3, sd * 0.45) + 9.0);
  float chip = vnoise(vec2(lat * 13.0, sd * 2.8));
  float grain = vnoise(vec2(lat * 27.0, sd * 24.0));
  float paint = clamp(mC + mE, 0.0, 1.0) * smoothstep(0.16, 0.42, wear + 0.34) * (0.72 + 0.28 * chip);

  vec3 asph = diffuseColor.rgb;
  float lum = dot(asph, vec3(0.30, 0.52, 0.18));
  asph = mix(asph, vec3(lum), 0.62) * vec3(0.59, 0.67, 0.78);
  asph *= 0.87 + 0.26 * grain;

  vec2 puv = abs(fract(vec2(lat * 0.078 + 0.21, sd * 0.047 + 0.37)) - 0.5) * 2.0;
  vec3 pt = texture2D(uPatches, puv).rgb;
  float ptL = dot(pt, vec3(0.30, 0.52, 0.18));

  float tarZone = smoothstep(0.46, 0.64, fbm(vec2(lat * 0.36 + 1.0, sd * 0.055) + 2.0));
  float tar = smoothstep(0.055, 0.018, ptL) * tarZone;
  float rep = smoothstep(0.16, 0.34, ptL) * smoothstep(0.50, 0.72, fbm(vec2(lat * 0.29 + 4.0, sd * 0.041) + 9.0));
  asph *= 0.76 + 0.42 * smoothstep(0.02, 0.30, ptL);
  asph = mix(asph, asph * 0.42 + vec3(0.004, 0.005, 0.006), tar * 0.82);
  asph = mix(asph, asph * 1.15 + vec3(0.006, 0.007, 0.008), rep * 0.46);

  float trk = exp(-pow((al - 1.55) / 0.42, 2.0));
  asph *= mix(1.0, 0.86, trk * (0.45 + 0.55 * wn2));

  asph *= mix(1.0, 1.14, (1.0 - wet) * 0.62);
  asph *= mix(1.0, 0.44, wet);
  asph *= mix(1.0, 0.40, puddle);
  asph *= mix(1.0, 0.87, halo * 0.75);

  float cn = fbm(vec2(lat * 1.05 + 9.0, sd * 0.12));
  float crack = 1.0 - smoothstep(0.0, 0.02, abs(cn - 0.5));
  crack *= smoothstep(0.44, 0.62, fbm(vec2(lat * 0.3 + 2.0, sd * 0.028) + 4.0));
  asph *= 1.0 - crack * 0.46;

  float edge = smoothstep(3.52, 4.26, al);
  float en = fbm(vec2(lat * 2.4, sd * 0.55) + 3.0);
  float eg = smoothstep(0.24, 0.62, en + (al - 3.52) * 0.62);
  vec3 grit = mix(vec3(0.050, 0.048, 0.041), vec3(0.105, 0.098, 0.082), grain);
  grit = mix(grit, grit * vec3(0.74, 0.88, 0.62), smoothstep(0.5, 0.8, en) * 0.5);
  float edgeMix = edge * clamp(eg * 0.85 + 0.25, 0.0, 1.0);
  asph = mix(asph, grit * mix(1.0, 1.7, uBright * 0.6), edgeMix);
  vec3 paintCol = vec3(0.86, 0.50, 0.02) * (0.66 + 0.34 * wear) * mix(1.0, 0.72, edge * 0.6);
  asph = mix(asph, paintCol, paint * 0.96);

  float driftN = fbm(vec2(lat * 0.40 + 3.0, sd * 0.085) + 17.0);
  float gutter = smoothstep(2.50, 4.20, al) * (0.40 + 0.60 * fbm(vec2(lat * 0.85, sd * 0.21) + 2.0));
  float drift = smoothstep(0.54, 0.80, driftN + gutter * 0.34 + puddle * 0.07) * uPetal;

  vec2 rA = vec2(lat * 0.86 - sd * 0.51, lat * 0.51 + sd * 0.86);
  vec2 rB = vec2(lat * 0.94 + sd * 0.34, -lat * 0.34 + sd * 0.94);
  float pA = petalLayer(rA, 3.3);
  float pB = petalLayer(rB + 11.0, 6.6);
  float pC = petalLayer(rA.yx * vec2(-0.7, 1.0) + 23.0, 12.5);
  float fleck = clamp(pA * 0.85 + pB * 0.62 + pC * 0.42, 0.0, 1.0);
  float petalMask = clamp(drift * (0.16 + 0.84 * fleck), 0.0, 0.88);
  vec3 petalCol = mix(vec3(0.82, 0.50, 0.62), vec3(0.99, 0.84, 0.90), vnoise(vec2(lat * 8.5, sd * 6.2)));
  petalCol *= mix(1.0, 0.78, wet);
  float petalFade = petalMask * (1.0 - puddle * 0.5);
  asph = mix(asph, petalCol, petalFade);
  diffuseColor.rgb = asph;
  g_puddle = puddle * (1.0 - petalFade * 0.6); g_wet = wet; g_paint = paint * (1.0 - petalFade); g_rut = rut;
  g_edge = edge; g_trk = trk; g_halo = halo; g_petal = petalFade; g_tar = tar;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{
  float base = roughnessFactor;
  float wetDrive = smoothstep(0.30, 0.95, clamp(uWet, 0.0, 1.0));
  float rough = base * 0.74 + 0.04;
  float streak = vnoise(vec2(vRoad.x * 0.9 + 3.0, vRoad.y * 0.17));
  rough = mix(rough, 0.25 + 0.2 * streak, g_wet * (0.45 + 0.55 * wetDrive));
  rough = mix(rough, rough * 0.72, g_trk * g_wet * 0.5);
  rough = mix(rough, 0.085 + 0.05 * (1.0 - wetDrive), g_puddle);
  rough = mix(rough, 0.24 + 0.10 * (1.0 - wetDrive), g_tar * 0.65);
  rough = mix(rough, 0.20, g_paint * 0.85);
  rough = mix(rough, 0.86, g_edge * 0.55);
  rough = mix(rough, 0.56, g_petal * 0.82);
  roughnessFactor = clamp(rough, 0.035, 1.0);
}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  vec3 gn = normalize(vNormal);
  normal = normalize(mix(normal, gn, clamp(g_puddle * 0.9 + g_wet * 0.22, 0.0, 0.95)));

  vec2 rp = vRoad;
  vec2 rgrad = vec2(0.0);
  float t = uTime;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 q = rp * vec2(2.1, 1.85) + vec2(fi * 17.3, fi * 9.7);
    vec2 id = floor(q); vec2 f = fract(q) - 0.5;
    vec2 h = hash22(id + fi * 3.1);
    vec2 c = (h - 0.5) * 0.55;
    float ph = fract(t * (0.55 + 0.45 * h.x) + h.y * 7.0);
    vec2 dv = f - c; float dl = length(dv) + 1e-4;
    float rad = ph * 0.44;
    float ring = sin((dl - rad) * 62.0) * smoothstep(0.07, 0.0, abs(dl - rad)) * (1.0 - ph) * step(0.45, h.y);
    rgrad += (dv / dl) * ring;
  }
  vec2 wsh = vec2(vnoise(vec2(rp.x * 2.6 + t * 0.22, rp.y * 2.2)) - 0.5,
                  vnoise(vec2(rp.x * 2.6 + 7.0, rp.y * 2.2 - t * 0.18)) - 0.5);
  float calm = 1.0 - g_petal * 0.65;
  vec3 pw = vec3(rgrad.x * 0.085 + wsh.x * 0.02, 0.0, rgrad.y * 0.085 + wsh.y * 0.02) * uRain * calm;
  normal = normalize(normal + (viewMatrix * vec4(pw, 0.0)).xyz * (g_puddle * 1.0 + g_wet * 0.08));
}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>

  {
    vec3 Vw = normalize(vViewPosition);
    float NdotV = clamp(dot(Vw, normal), 0.0, 1.0);
    float grazing = pow(1.0 - NdotV, 3.0);
    float gloss = g_puddle * (0.95 + 0.55 * uWet) + g_wet * 0.18 + g_tar * g_wet * 0.45 + g_paint * 0.32;
    reflectedLight.indirectSpecular *= max(0.0, 1.0 + gloss * (0.50 + grazing * 0.80) - g_halo * 0.14 - g_edge * 0.42 - g_petal * 0.30);
    reflectedLight.indirectSpecular += vec3(0.80, 0.90, 1.0) * grazing * (g_puddle * 0.06 + g_wet * 0.02) * (0.45 + 0.55 * uWet);
    if (uReflParams.x > 0.001 && uReflParams.y > 0.0 && uReflParams.z > 0.0) {
      vec4 rc = uReflMatrix * vec4(vReflW, 1.0);
      vec2 ruv = rc.xy / max(rc.w, 0.0001);
      float dc = length(vReflW.xz - uReflOrigin.xz);
      float dy = abs(vReflW.y - uReflParams.w);
      float rFade = (1.0 - smoothstep(19.0, 46.0, dc)) * (1.0 - smoothstep(0.10, 1.15, dy));
      float wetN = g_puddle * 1.0 + g_wet * 0.50 + g_tar * g_wet * 0.55 + g_paint * g_wet * 0.28 + g_trk * g_wet * 0.20;
      wetN *= (1.0 - g_edge * 0.85) * (1.0 - g_petal * 0.72) * (1.0 - g_halo * 0.2);
      float boost = clamp(uReflBoost, 0.0, 1.0);
      float Fw = 0.035 + 0.965 * pow(1.0 - NdotV, mix(3.4, 2.55, boost));
      float wScale = mix(0.30 + 0.82 * Fw, 0.50 + 1.45 * Fw, boost);
      float rW = clamp(wetN * rFade * uReflParams.x * wScale, 0.0, mix(0.93, 0.985, boost));
      if (rW > 0.002 && rc.w > 0.0) {
        vec2 rdist = normal.xy * vec2(0.024, 0.044) * (g_wet * 0.55 + g_puddle * 0.85) * mix(1.0, 0.55, boost);
        float roughF = 1.0 - clamp(g_puddle * 1.3, 0.0, 1.0);
        float rBlur = mix(0.0032, 0.0240, roughF) * (1.15 - 0.30 * clamp(g_wet, 0.0, 1.0)) * mix(1.0, 0.50, boost);
        vec2 ruv0 = ruv + rdist;
        vec2 rt = uReflParams.yz;
        float rad = clamp(max(rBlur, rt.y * 1.35), 0.0, 0.045) * (1.0 - 0.74 * boost);
        vec2 jit = vec2(hash22(gl_FragCoord.xy).x, hash22(gl_FragCoord.yx + 7.3).y) - 0.5;
        vec2 rbase = ruv0 + jit * rt * mix(1.5, 0.30, boost);
        vec2 oxa = vec2(0.78, 1.32) * rad, oxb = vec2(-0.78, 1.32) * rad;
        vec3 refl = texture2D(uReflMap, clamp(rbase, vec2(0.0), vec2(1.0))).rgb * 0.30;
        float wsum = 0.30;
        for (int i = 0; i < 4; i++) {
          vec2 suv = rbase + (i == 0 ? oxa : (i == 1 ? -oxa : (i == 2 ? oxb : -oxb)));
          float inb = smoothstep(0.0, 0.03, suv.x) * smoothstep(0.0, 0.03, 1.0 - suv.x)
                    * smoothstep(0.0, 0.03, suv.y) * smoothstep(0.0, 0.03, 1.0 - suv.y);
          refl += texture2D(uReflMap, clamp(suv, vec2(0.0), vec2(1.0))).rgb * (0.175 * inb);
          wsum += 0.175 * inb;
        }
        refl /= max(wsum, 0.001);
        if (boost > 0.01) {
          float smear = (rad * 6.0 + rt.y * 1.6) * (0.35 + 0.65 * grazing);
          vec3 sm1 = texture2D(uReflMap, clamp(rbase + vec2(0.0, smear), vec2(0.0), vec2(1.0))).rgb;
          vec3 sm2 = texture2D(uReflMap, clamp(rbase - vec2(0.0, smear * 0.55), vec2(0.0), vec2(1.0))).rgb;
          vec3 sm3 = texture2D(uReflMap, clamp(rbase + vec2(smear * 0.22, smear * 1.9), vec2(0.0), vec2(1.0))).rgb;
          vec3 sharp = texture2D(uReflMap, clamp(ruv + rdist * 0.3, vec2(0.0), vec2(1.0))).rgb;
          vec3 wetFilm = refl * 0.72 + sm1 * 0.20 + sm2 * 0.13 + sm3 * 0.08;
          refl = mix(wetFilm, sharp, boost * (0.22 + 0.42 * grazing) * (1.0 - roughF * 0.5));
          refl *= 1.0 + boost * (0.10 + 0.30 * grazing);
        }
        refl *= mix(vec3(0.80, 0.89, 1.0), vec3(0.96, 0.98, 1.0), clamp(g_puddle, 0.0, 1.0));
        reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, refl, rW);
      }
    }
  }`)},r.customProgramCacheKey=()=>"touge-road-v15",r}function Fp(s){let e=Ft(s,On+"grass_ground_Diffuse_2k.jpg",!0),t=Ft(s,On+"grass_ground_nor_gl_2k.jpg",!1),n=Ft(s,On+"grass_ground_arm_2k.jpg",!1),i=Ft(s,On+"mossy_rock_Diffuse_2k.jpg",!0),r=Ft(s,On+"mossy_rock_nor_gl_2k.jpg",!1),a=Ft(s,On+"mossy_rock_arm_2k.jpg",!1),o=Ft(s,On+"forest_floor_Diffuse_2k.jpg",!0),l=Ft(s,yi+"turf.webp",!0),c=Ft(s,yi+"duff.webp",!0),h=Ft(s,yi+"ochiba.webp",!0),u=Ft(s,yi+"scree.webp",!0);for(let g of[l,c,h,u])g.anisotropy=4;let d=new it({map:e,normalMap:t,roughnessMap:n,roughness:1,metalness:0,envMapIntensity:.38,normalScale:new fe(1.45,1.45)}),f={uRockMap:{value:i},uRockNor:{value:r},uRockArm:{value:a},uFloorMap:{value:o},uTurf:{value:l},uDuff:{value:c},uOchiba:{value:h},uScree:{value:u},uTime:dt.uTime,uPetal:dt.uPetal,uGrassTint:dt.uGrassTint,uBright:dt.uBright,uWet:dt.uWet};return d.onBeforeCompile=g=>{for(let v of Object.keys(f))g.uniforms[v]=f[v];g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMix;
varying vec3 vMix;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uRockMap; uniform sampler2D uRockNor; uniform sampler2D uRockArm; uniform sampler2D uFloorMap;
uniform sampler2D uTurf; uniform sampler2D uDuff; uniform sampler2D uOchiba; uniform sampler2D uScree;
uniform float uTime, uPetal, uBright, uWet; uniform vec3 uGrassTint; varying vec3 vMix;
float g_rm, g_floorMix, g_toe, g_roughRock, g_petal;
${Np}`).replace("#include <map_fragment>",`#include <map_fragment>
{

  vec2 uv = vMapUv;
  float d = vMix.z;
  float t = abs(d) - 4.5;
  float macro = fbm(uv * 0.33 + vec2(4.1, 1.7));
  float blotch = fbm(uv * 1.7 + 3.0);
  float midn = fbm(uv * 2.9 + 7.4);
  float tuft = fbm(uv * 7.5 + 19.0);

  vec3 grass = diffuseColor.rgb;
  float gl = dot(grass, vec3(0.3, 0.55, 0.15));
  grass = mix(grass, vec3(gl), 0.38);
  grass *= vec3(0.31, 0.46, 0.28);

  grass *= mix(vec3(0.54, 0.70, 0.60), vec3(1.16, 1.08, 0.82), smoothstep(0.30, 0.70, macro));
  grass *= mix(0.82, 1.15, smoothstep(0.34, 0.70, blotch));

  vec3 gd = texture2D(map, uv * 2.7 + vec2(0.37, 0.19)).rgb;
  float gdl = dot(gd, vec3(0.3, 0.55, 0.15));
  grass *= mix(1.0, clamp(gdl / max(gl, 0.03), 0.55, 1.55), 0.40);

  vec3 turfA = texture2D(uTurf, uv * 0.78 + vec2(0.13, 0.41)).rgb;
  vec3 turfB = texture2D(uTurf, uv * 1.93 + vec2(0.57, 0.09)).rgb;
  float tA = dot(turfA, vec3(0.3, 0.55, 0.15)), tB = dot(turfB, vec3(0.3, 0.55, 0.15));
  vec3 lush = turfA * vec3(0.27, 0.40, 0.26) * (0.75 + 0.55 * clamp(tB / max(tA, 0.04), 0.5, 1.6));
  float lushM = smoothstep(0.34, 0.66, fbm(uv * 0.9 + vec2(2.7, 5.1))) * 0.58 + 0.16;
  grass = mix(grass, lush, clamp(lushM, 0.0, 0.68));

  grass *= mix(0.78, 1.16, tuft);
  grass = mix(grass, grass * vec3(1.10, 0.97, 0.62), smoothstep(0.58, 0.92, blotch) * 0.40 * (1.0 - vMix.x));

  vec3 floorC = texture2D(uFloorMap, uv * 1.35 + vec2(0.21, 0.47)).rgb;
  float fl = dot(floorC, vec3(0.3, 0.55, 0.15));
  floorC = mix(floorC, vec3(fl), 0.28) * vec3(0.44, 0.52, 0.40);
  floorC *= 0.72 + 0.56 * midn;
  vec3 duffT = texture2D(uDuff, uv * 1.55 + vec2(0.31, 0.63)).rgb;
  vec3 ochT = texture2D(uOchiba, uv * 1.12 + vec2(0.71, 0.14)).rgb;
  floorC = mix(floorC, duffT * vec3(0.46, 0.60, 0.44) * (0.78 + 0.4 * midn), 0.48);
  floorC = mix(floorC, ochT * vec3(0.56, 0.50, 0.42) * (0.8 + 0.35 * tuft), smoothstep(0.34, 0.70, blotch) * 0.56);
  float floorMix = smoothstep(3.2, 16.0, t) * (0.36 + 0.46 * smoothstep(0.38, 0.72, midn + 0.28 * macro));
  floorMix = clamp(floorMix + clamp(vMix.y, 0.0, 1.0) * 0.95, 0.0, 0.9);

  vec2 ruv = uv * 1.9 + vec2(0.13, 0.57);
  vec3 rock = texture2D(uRockMap, ruv).rgb;
  float rl = dot(rock, vec3(0.3, 0.5, 0.2));
  rock = mix(rock, vec3(rl), 0.34) * vec3(0.40, 0.43, 0.41) * (0.64 + 0.66 * fbm(uv * 4.1));
  float mossM = smoothstep(0.46, 0.72, fbm(uv * 3.2 + 23.0));
  rock = mix(rock, rock * vec3(0.62, 0.86, 0.52) + vec3(0.006, 0.016, 0.004), mossM * 0.55);
  float rm = smoothstep(0.54, 0.88, vMix.x + 0.30 * (midn - 0.5) + 0.16 * (tuft - 0.5));

  vec3 scr = texture2D(uScree, uv * 2.05 + vec2(0.41, 0.23)).rgb;
  vec3 scrB = texture2D(uScree, uv * 0.83 + vec2(0.17, 0.71)).rgb;
  vec3 screeC = scr * vec3(0.44, 0.42, 0.40) * (0.72 + 0.52 * dot(scrB, vec3(0.33))) * (0.78 + 0.5 * midn);
  float screeM = smoothstep(0.42, 0.70, fbm(uv * 1.35 + 12.0) + 0.38 * (rm - 0.3));
  vec3 rockMix = mix(rock, screeC, screeM * 0.62);

  float toe = d > 0.0 ? 1.0 - smoothstep(-0.2, 2.8, t + (midn - 0.5) * 2.0)
                      : 1.0 - smoothstep(-0.25, 1.5, t + (blotch - 0.5) * 1.6);
  toe = clamp(toe, 0.0, 1.0);
  vec3 earth = mix(vec3(0.088, 0.074, 0.054), vec3(0.050, 0.058, 0.036), midn) * (0.66 + 0.72 * tuft);
  earth *= 0.86 + 0.5 * (macro - 0.5);

  vec3 col = mix(grass, floorC, floorMix);
  col = mix(col, rockMix, rm);
  col = mix(col, earth, toe * (1.0 - rm * 0.75) * 0.78);
  col *= mix(1.0, 0.52, clamp(vMix.y, 0.0, 1.0));

  float pd = fbm(uv * 0.85 + vec2(3.3, 8.1));
  float nearRoad = 1.0 - smoothstep(1.0, 22.0, t + (blotch - 0.5) * 12.0);
  float hollowBoost = clamp(vMix.y, 0.0, 1.0) * 0.22;
  float petalDrift = smoothstep(0.56, 0.76, pd + 0.22 * nearRoad + hollowBoost) * uPetal;
  float petalSpeck = smoothstep(0.44, 0.72, fbm(uv * 5.5 + vec2(4.0, 1.0))) * 0.72
                   + smoothstep(0.58, 0.82, fbm(uv * 15.0 + 2.0)) * 0.38;
  petalDrift = clamp(petalDrift * (0.30 + 0.72 * petalSpeck) * (1.0 - vMix.x * 0.55), 0.0, 0.70);
  vec3 petalC = mix(vec3(0.80, 0.54, 0.64), vec3(0.98, 0.84, 0.89), fbm(uv * 7.5 + 1.0)) * 0.84;
  float petalApply = petalDrift * (1.0 - rm * 0.82);
  col = mix(col, petalC, petalApply);

  col *= uGrassTint * (1.0 + 0.42 * uBright);
  diffuseColor.rgb = col;
  g_rm = rm; g_floorMix = clamp(floorMix * (1.0 - rm), 0.0, 1.0); g_toe = toe * (1.0 - rm * 0.75); g_roughRock = rm; g_petal = petalApply;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{
  float rg = roughnessFactor;
  float rr = texture2D(uRockArm, vMapUv * 1.9 + vec2(0.13, 0.57)).g;
  float rough = mix(rg * 0.94, 0.58 + rr * 0.40, g_roughRock);
  rough = mix(rough, 0.92, g_floorMix * 0.5 + g_toe * 0.35);
  rough = mix(rough, 0.62, g_petal * 0.7);
  roughnessFactor = clamp(rough, 0.45, 1.0);
}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  #ifdef USE_NORMALMAP_TANGENTSPACE
    vec2 ruvN = vMapUv * 1.9 + vec2(0.13, 0.57);
    vec3 gy = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
    gy.xy *= normalScale;
    vec3 rn = texture2D(uRockNor, ruvN).xyz * 2.0 - 1.0;
    rn.xy *= 1.2;

    float gk = (1.0 - g_rm) * (1.0 - 0.55 * g_toe);
    vec3 mapN = normalize(mix(vec3(rn.xy, max(rn.z, 0.35)), vec3(gy.xy, 1.0), gk));
    normal = normalize(tbn * mapN);
  #endif
}`)},d.customProgramCacheKey=()=>"touge-terrain-v8",d}function Bp(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=90210,a=()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>8&16777215)/16777215),o=f=>Math.max(0,Math.min(255,f|0));t.fillStyle="#1d1c18",t.fillRect(0,0,256,256),i.fillStyle="#3c3c3c",i.fillRect(0,0,256,256);let l=[[0,0],[256,0],[-256,0],[0,256],[0,-256]];for(let f=0;f<1500;f++){let g=a()*256,v=a()*256,m=1.3+a()*a()*6.6,p=40+a()*76,y=a()*12,x=[o(p+62+y),o(p+57+y*.4),o(p+48)],b=[o(p+24+y),o(p+22+y*.4),o(p+18)],A=[o(p*.52),o(p*.5),o(p*.46)];for(let[w,E]of l){let S=t.createRadialGradient(g+w-m*.32,v+E-m*.36,m*.08,g+w,v+E,m);S.addColorStop(0,`rgb(${x[0]},${x[1]},${x[2]})`),S.addColorStop(.62,`rgb(${b[0]},${b[1]},${b[2]})`),S.addColorStop(1,`rgb(${A[0]},${A[1]},${A[2]})`),t.fillStyle=S,t.beginPath(),t.arc(g+w,v+E,m,0,6.2832),t.fill();let _=i.createRadialGradient(g+w,v+E,0,g+w,v+E,m);_.addColorStop(0,"#e6e6e6"),_.addColorStop(.68,"#8e8e8e"),_.addColorStop(1,"#343434"),i.fillStyle=_,i.beginPath(),i.arc(g+w,v+E,m,0,6.2832),i.fill()}}let c=t.getImageData(0,0,256,256);for(let f=0;f<c.data.length;f+=4){let g=(a()-.5)*30;c.data[f]=o(c.data[f]+g),c.data[f+1]=o(c.data[f+1]+g),c.data[f+2]=o(c.data[f+2]+g)}t.putImageData(c,0,0);let h=new ln(e);h.colorSpace=mt,h.wrapS=h.wrapT=qt,h.anisotropy=4;let u=new ln(n);u.colorSpace=pn,u.wrapS=u.wrapT=qt;let d=new it({map:h,bumpMap:u,bumpScale:.045,color:10133660,roughness:.82,metalness:0,envMapIntensity:.42});return d.userData.owned=!0,d}function Op(s){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),n=t.createImageData(128,128),i=1234567,r=()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>8&65535)/65535);for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=(l*128+c)*4,u=(Math.sin(l*.9+Math.sin(c*.11)*3)*.5+.5)*.25,d=Math.max(0,Math.min(1,.62+u+(r()-.5)*.35));n.data[h]=255,n.data[h+1]=Math.round(d*255),n.data[h+2]=255,n.data[h+3]=255}t.putImageData(n,0,0);let a=new ln(e);a.wrapS=a.wrapT=qt,a.repeat.set(1,3);let o=new it({color:8358801,metalness:.82,roughness:.62,roughnessMap:a,envMapIntensity:1,side:ut});return o.userData.owned=!0,o}function zp(s){let e=On+"foliage/",t=Ft(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=Ft(s,e+"fir_tree_01_twig_nor_gl_2k.jpg",!1,!1),i=Ft(s,e+"fir_tree_01_twig_alpha_2k.jpg",!1,!1),r=new it({map:t,normalMap:n,alphaMap:i,alphaTest:.42,side:ut,roughness:.9,metalness:0,color:9282958,envMapIntensity:.36,normalScale:new fe(.7,.7)});return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.56, 0.84, 0.55), 0.44);
    diffuseColor.rgb *= mix(0.68, 1.24, vShade);
  }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>

  totalEmissiveRadiance += diffuseColor.rgb * (0.07 + 0.12 * clamp(vShade, 0.0, 1.0));`)},r.customProgramCacheKey=()=>"touge-foliage-v5",r}function Hp(s){let e=On+"foliage/",t=Ft(s,e+"fir_tree_01_bark_diff_2k.jpg",!0),n=Ft(s,e+"fir_tree_01_bark_nor_gl_2k.jpg",!1);return new it({map:t,normalMap:n,roughness:.9,metalness:0,color:7629407,envMapIntensity:.4})}function kp(s){let e=Ft(s,yi+"somei.webp",!0,!1),t=new it({map:e,alphaTest:.36,side:ut,roughness:.86,metalness:0,color:16777215,envMapIntensity:.34,emissive:3286058,emissiveIntensity:.42});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aShade;
varying float vShade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShade = aShade;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vShade;`).replace("#include <map_fragment>",`#include <map_fragment>
  {

    float l = dot(diffuseColor.rgb, vec3(0.32, 0.5, 0.18));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(1.06, 0.82, 0.88), 0.22);
    diffuseColor.rgb *= mix(0.62, 1.10, clamp(vShade, 0.0, 1.2));

    diffuseColor.rgb += vec3(0.055, 0.036, 0.042);
  }`)},t.customProgramCacheKey=()=>"touge-blossom-v1",t}function Gp(s){let e=Ft(s,yi+"yamazakura.webp",!0);return e.repeat.set(1.4,1.4),new it({map:e,roughness:.88,metalness:0,color:15786196,envMapIntensity:.3,emissive:1708560,emissiveIntensity:1})}function Vp(){let s=new it({vertexColors:!0,roughness:.92,metalness:0,color:16777215,envMapIntensity:.26,side:ut,emissive:2759970,emissiveIntensity:.35});return s.customProgramCacheKey=()=>"touge-farblossom-v1",s}function Wp(s){let e=Ft(s,yi+"tufts.webp",!0,!1),t=new it({map:e,alphaTest:.42,side:ut,roughness:.92,metalness:0,color:13226690,envMapIntensity:.3});return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.62, 0.86, 0.56), 0.30);
      }`)},t.customProgramCacheKey=()=>"touge-tuft-v1",t}function Xp(s){let e=On+"foliage/",t=Ft(s,e+"fir_tree_01_twig_diff_2k.jpg",!0,!1),n=new it({map:t,roughness:.95,metalness:0,color:5005651,envMapIntensity:.3,vertexColors:!0,side:ut});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        float l = dot(diffuseColor.rgb, vec3(0.25, 0.55, 0.2));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l) * vec3(0.46, 0.76, 0.50), 0.5);
      }`),i.fragmentShader=i.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
      float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
      fogFactor *= 0.78;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
    #endif`)},n.customProgramCacheKey=()=>"touge-farconifer-v6",n}function qp(){return new it({vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.5})}function Yp(s){return s.envMapIntensity=.5,s.map&&(s.map.anisotropy=8),s.roughness=.88,s.metalness=0,s.color.multiply(new pe(.72,.75,.72)),s}var su=8885914,ru=.0058,Zr=new L,$l=new L(0,1,0),tu=new L,jp=new L,Kp=new L,Zp=new L,nu=new ge,so=new ti,Wi=new gt,ro=new gt,Jr=new L,wM={uniforms:{uTime:{value:0},uTop:{value:new pe(3359309)},uMid:{value:new pe(6583421)},uHorizon:{value:new pe(10464686)},uSunDir:{value:new L(-.42,.52,.74).normalize()},uClear:{value:0},uGlow:{value:1},uGlowTint:{value:new pe(.95,.88,.76)}},vertexShader:`
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_Position.z = gl_Position.w;
    }
  `,fragmentShader:`
    uniform float uTime, uClear, uGlow; uniform vec3 uTop, uMid, uHorizon, uSunDir, uGlowTint;
    varying vec3 vDir;
    float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; } return s; }
    void main() {
      vec3 d = normalize(vDir);
      float h = clamp(d.y, -0.08, 1.0);

      vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
      col = mix(col, uTop, smoothstep(0.16, 0.82, h));

      float cov = 1.0 - smoothstep(0.10, 0.95, uClear);
      vec2 cuv = d.xz / (max(d.y, 0.02) + 0.24);
      float c1 = fbm(cuv * 1.35 + vec2(uTime * 0.006, uTime * 0.003));
      float c2 = fbm(cuv * 2.9 - vec2(uTime * 0.009, 1.7));
      float cloud = smoothstep(0.34, 0.78, c1 * 0.72 + c2 * 0.28);
      vec3 cloudDark = uTop * 0.82;
      vec3 cloudLit = mix(uHorizon, vec3(0.92, 0.94, 0.93), 0.55);
      vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.3, 0.85, c2 * 0.55 + c1 * 0.45));
      float cloudAmt = cloud * smoothstep(0.0, 0.18, h) * 0.82 * cov;
      col = mix(col, cloudCol, cloudAmt);

      float wisp = smoothstep(0.54, 0.86, fbm(cuv * 1.15 + vec2(uTime * 0.004 + 3.2, 1.1)));
      wisp *= smoothstep(0.03, 0.24, h) * (1.0 - 0.55 * smoothstep(0.45, 0.9, h));
      col = mix(col, mix(uHorizon, vec3(1.0), 0.5), wisp * 0.34 * uClear);

      float sd = max(dot(d, uSunDir), 0.0);
      col += uGlowTint * (pow(sd, 6.0) * 0.14 + pow(sd, 48.0) * 0.20) * uGlow * (0.55 + 0.45 * (1.0 - cloud * cov));
      col += uGlowTint * pow(sd, 220.0) * 0.45 * uClear;
      col += vec3(1.0, 0.97, 0.90) * pow(sd, 1400.0) * 2.2 * uClear;

      col = mix(col, uHorizon, smoothstep(0.10, -0.06, d.y) * mix(0.9, 0.78, uClear));

      col = mix(col, uHorizon * mix(0.72, 0.90, uClear), smoothstep(0.0, -0.08, d.y));
      gl_FragColor = vec4(col, 1.0);
    }
  `},EM={uniforms:{tDiffuse:{value:null},uSun:{value:new fe(.5,.5)},uStrength:{value:0},uMist:{value:.6},uTime:{value:0},uAspect:{value:16/9}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uStrength, uMist, uTime, uAspect;
    varying vec2 vUv;
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    float h12(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uStrength <= 0.001) { gl_FragColor = vec4(base, 1.0); return; }
      vec2 delta = vUv - uSun;
      float dist = length(delta);
      const int N = 24;
      float jit = h12(gl_FragCoord.xy + fract(uTime * 3.17) * 61.0) - 0.5;
      vec3 acc = vec3(0.0); float wsum = 0.0;
      for (int i = 1; i <= N; i++) {
        float fi = (float(i) + jit) / float(N);
        vec2 uv = vUv - delta * fi * 0.88;
        vec3 s = texture2D(tDiffuse, clamp(uv, vec2(0.0), vec2(1.0))).rgb;
        float m = smoothstep(0.92, 1.9, lum(s));
        float w = 1.0 - fi; w *= w;
        acc += s * m * w; wsum += w;
      }
      acc /= max(wsum, 1e-4);

      float ang = atan(delta.y * uAspect, delta.x);
      float streak = 0.58 + 0.42 * sin(ang * 27.0 + uTime * 0.11) * sin(ang * 9.0 - uTime * 0.17 + 1.3);
      float mask = 1.0 - smoothstep(0.72, 1.45, dist);
      vec3 rays = acc * vec3(1.0, 0.965, 0.90) * streak * mask * uStrength * (0.35 + 0.75 * uMist);
      gl_FragColor = vec4(base + rays, 1.0);
    }
  `},TM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uClarity:{value:0},uGrain:{value:.022},uVignette:{value:1},uAspect:{value:16/9},uSat:{value:1.1},uShadowTint:{value:new L(.9,.985,1.075)},uHighTint:{value:new L(1.045,1.012,.955)},uLift:{value:new L(.004,.008,.01)},uContrast:{value:1.045},uVig:{value:.76},uBloom:{value:0},uAberration:{value:.55},uStreak:{value:0},uRes:{value:new fe(1280,720)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uGrain, uVignette, uAspect, uSat, uContrast, uVig;
    uniform float uAberration, uStreak, uBloom, uClarity;
    uniform vec2 uRes;
    uniform vec3 uShadowTint, uHighTint, uLift;
    varying vec2 vUv;
    float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec2 uv = clamp(vUv, vec2(0.001), vec2(0.999));
      vec2 c = uv - 0.5;
      float r = length(c * vec2(1.0, 0.82));

      vec2 ca = c * (uAberration * 0.0034) * (0.25 + r * r * 3.0);

      float blur = uSpeed * smoothstep(0.22, 0.72, r) * 0.028;
      vec3 col = vec3(0.0);
      if (blur > 0.0004) {
        float tot = 0.0;
        for (int i = 0; i < 6; i++) {
          float t = float(i) / 5.0;
          float w = 1.0 - 0.55 * t;
          vec2 o = uv - c * blur * t;
          col.r += texture2D(tDiffuse, o + ca + c * blur * t * 0.02).r * w;
          col.g += texture2D(tDiffuse, o).g * w;
          col.b += texture2D(tDiffuse, o - ca - c * blur * t * 0.02).b * w;
          tot += w;
        }
        col /= tot;
      } else {
        col.r = texture2D(tDiffuse, uv + ca).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv - ca).b;
      }

      if (uStreak > 0.001) {
        vec3 st = vec3(0.0); float ws = 0.0;
        for (int i = 1; i <= 8; i++) {
          float fi = float(i);
          float w = exp(-fi * 0.34);
          float o = fi * fi * 0.0021 * (1.0 + uStreak * 0.6);
          vec3 a = texture2D(tDiffuse, uv + vec2(o, 0.0)).rgb;
          vec3 b = texture2D(tDiffuse, uv - vec2(o, 0.0)).rgb;
          st += (max(a - 0.72, 0.0) + max(b - 0.72, 0.0)) * w;
          ws += w;
        }
        st /= ws;
        col += st * vec3(0.55, 0.72, 1.0) * uStreak * 0.42;
      }

      if (uClarity > 0.001) {
        vec2 tx = 1.0 / max(uRes, vec2(1.0));
        vec3 nb = texture2D(tDiffuse, uv + vec2(tx.x, 0.0)).rgb
                + texture2D(tDiffuse, uv - vec2(tx.x, 0.0)).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, tx.y)).rgb
                + texture2D(tDiffuse, uv - vec2(0.0, tx.y)).rgb;
        vec3 wide = (nb * 0.25 + texture2D(tDiffuse, uv + tx * vec2(2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv - tx * vec2(2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv + tx * vec2(-2.0, 2.0)).rgb
                + texture2D(tDiffuse, uv - tx * vec2(-2.0, 2.0)).rgb) / 5.0;
        vec3 hi = col - wide;
        float lc = lum(col);
        col += hi * uClarity * (0.55 + 0.45 * smoothstep(0.04, 0.45, lc)) * (1.0 - 0.55 * smoothstep(0.72, 0.98, lc));
      }

      float l = lum(col);

      col *= mix(uShadowTint, uHighTint, smoothstep(0.08, 0.72, l));

      float l2 = lum(col);
      col = mix(vec3(l2), col, uSat);

      col = max(col, 0.0);
      col = col * (1.0 + col * 0.16) / (1.0 + col * 0.86);
      col = (col - 0.5) * uContrast + 0.5;
      col = max(col, vec3(0.006));
      col += uLift;

      float vd = length(c * vec2(1.04, 1.0));
      float vig = smoothstep(0.86, 0.24, vd);
      col *= mix(1.0, uVig, (1.0 - vig) * uVignette);

      float g = hash12(floor(uv * uRes * 0.5) + fract(uTime * 5.31) * 91.7) - 0.5;
      col += g * uGrain * (1.0 - 0.45 * l);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},AM={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uTexel:{value:new fe(1/1280,1/720)},uNear:{value:.12},uFar:{value:1900},uStart:{value:18},uEnd:{value:108},uMaxBlur:{value:2.8}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse, tDepth;
    uniform vec2 uTexel;
    uniform float uNear, uFar, uStart, uEnd, uMaxBlur;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float d = texture2D(tDepth, vUv).x;
      float dist = (uNear * uFar) / max(uFar - d * (uFar - uNear), 1e-4);
      float k = smoothstep(uStart, uEnd, dist);
      if (k > 0.004) {
        float radius = uMaxBlur * k;
        vec3 sum = col * 0.20;
        float ws = 0.20;
        for (int i = 0; i < 10; i++) {
          float fi = float(i) + 0.5;
          float a = fi * 2.399963;
          float r = sqrt(fi / 10.0) * radius;
          vec2 off = vec2(cos(a), sin(a)) * r * uTexel;
          sum += texture2D(tDiffuse, clamp(vUv + off, vec2(0.0), vec2(1.0))).rgb * 0.08;
          ws += 0.08;
        }
        col = sum / ws;
      }
      gl_FragColor = vec4(col, 1.0);
    }
  `},iu=class extends io{constructor(e,t,n,i){super(e,t,n,i),this._depthMats=new Map,this._foliage=[],this._hidden=[]}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(n=>{if(t.set(n,n.visible),!n.visible)return;if(n.isPoints||n.isLine||n.isSprite){n.visible=!1;return}if(!n.isMesh)return;let i=Array.isArray(n.material)?n.material:[n.material];for(let r=0;r<i.length;r++){let a=i[r];if(!a||a.transparent||a.alphaTest>0||a.depthWrite===!1||a.isShaderMaterial){n.visible=!1;return}}})}_depthMatFor(e){let t=this._depthMats.get(e);if(t)return t;let n=!!e.alphaMap;return t=new Ga({depthPacking:Xh,map:n?null:e.map||null,alphaMap:n?e.alphaMap:null,alphaTest:e.alphaTest||.5,side:e.side}),t.colorWrite=!1,this._depthMats.set(e,t),t}_renderFoliageDepth(e){let t=this._foliage,n=this._hidden;if(t.length=0,n.length=0,this.scene.traverse(c=>{if(!c.visible||c.isSprite||c.isPoints||c.isLine||!c.isMesh)return;let h=Array.isArray(c.material)?c.material[0]:c.material;h&&(h.alphaTest>0&&!h.transparent&&h.isMeshStandardMaterial?t.push(c):n.push(c))}),!t.length)return;let i=[],r=!1;for(let c of n)c.visible&&(c.visible=!1,r=!0);for(let c of t){if(c===this.scene.sky)continue;let h=c.material,u=Array.isArray(h)?h:[h],d=!1,f=Array.isArray(h)?u.slice():null;for(let g=0;g<u.length;g++)if(u[g].alphaTest>0){let v=this._depthMatFor(u[g]);f?f[g]=v:(i.push([c,h]),c.material=v,d=!0)}if(f){let g=!1;for(let v=0;v<f.length;v++)f[v]!==u[v]&&(g=!0);g&&(i.push([c,h]),c.material=f,d=!0)}d&&(r=!0)}if(!r){for(let c of n)c.visible=!0;return}let a=e.shadowMap.autoUpdate,o=e.autoClear;e.shadowMap.autoUpdate=!1,e.autoClear=!1;let l=e.getRenderTarget();e.setRenderTarget(this.normalRenderTarget),e.render(this.scene,this.camera),e.setRenderTarget(l),e.autoClear=o,e.shadowMap.autoUpdate=a;for(let c=i.length-1;c>=0;c--)i[c][0].material=i[c][1];for(let c of n)c.visible=!0}render(e,t,n,i,r){super.render(e,t,n,i,r),this._renderFoliageDepth(e)}dispose(){for(let e of this._depthMats.values())e.dispose();this._depthMats.clear(),this.gtaoMaterial.dispose(),this.blendMaterial.dispose(),super.dispose()}},ec=class{constructor(e){this.container=e;let t=this.renderer=new Va({antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});t.outputColorSpace=mt,t.toneMapping=ja,t.toneMappingExposure=.8,t.shadowMap.enabled=!0,t.shadowMap.type=Bl,t.info.autoReset=!1,t.debug.checkShaderErrors=!1,e.appendChild(t.domElement),this.pixelRatio=Math.min(window.devicePixelRatio||1,1),this.quality=1,this.width=1,this.height=1,this._msaa=null,this._shadowSize=0,this.scene=new ps,this.scene.fog=new Ml(su,ru),this.camera=new zt(57,16/9,.12,1900),this.camera.position.set(0,3,8),this.sky=new Ce(new Rl(1200,48,24),new tt({...wM,side:on,depthWrite:!1,depthTest:!0,fog:!1})),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,this.sky.name="sky",this.scene.add(this.sky);let n=this.hemi=new Xr(13031648,2897447,1.22);this.scene.add(n);let i=this.sun=new jn(15134448,.58);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let r=i.shadow.camera;r.near=1,r.far=112,r.left=-26,r.right=26,r.top=26,r.bottom=-26,i.shadow.bias=-7e-4,i.shadow.normalBias=.09,i.shadow.radius=2.2,this.scene.add(i),this.scene.add(i.target),this.rim=new jn(9678268,.3),this.rim.position.set(18,10,-24),this.scene.add(this.rim),this.sunOffset=new L(-17,52,15),this.hemi=n,this.grade=new Es(TM),this.volPass=null,this.composer=null,this.bloomPass=null,this.smaaPass=null,this.aoPass=null,this.dofPass=null,this._volBoost=1,this._mist=.6,this._sunDirW=new L(-.42,.52,.74).normalize(),this.envRT=null,this.envTexture=null,this.reflection={enabled:!1,rt:null,w:0,h:0,scale:.42,every:1,frame:0,updates:0,cam:new zt(57,16/9,.12,250),matrix:new ge,planeY:0,ox:0,oz:0,strength:1,far:250,hide:[],onHide:null,lastMs:0},this.probe={ready:!1,cubeRT:null,cam:null,pmrem:null,rt:null,texture:null,size:64,interval:.65,timer:0,lastX:1e9,lastY:1e9,lastZ:1e9,hide:[],onHide:null,updates:0,lastMs:0,enabled:!1}}async loadEnvironment(e,t){let n=await new Promise((a,o)=>new Wl(t).load(e,a,void 0,o));n.mapping=Fa;let i=new zi(this.renderer);i.compileEquirectangularShader();let r=i.fromEquirectangular(n);return this.envRT=r,this.envTexture=r.texture,this.scene.environment=r.texture,this.scene.background=null,n.dispose(),i.dispose(),r.texture}_buildComposer(){let e=this.renderer,t=this.width,n=this.height,i=this.quality,r=i>=2;if(this.composer){for(let u of this.composer.passes)if(!(u===this.grade||!u.dispose))try{u.dispose()}catch{}this.composer.dispose(),this.composer=null}this.aoPass=null,this.dofPass=null,this.bloomPass=null,this.smaaPass=null,this.volPass=null,this._msaa=r;let a=Math.max(1,Math.round(t*this.pixelRatio)),o=Math.max(1,Math.round(n*this.pixelRatio)),l;r&&(l=new It(a,o,{type:At,format:an,samples:4,minFilter:xt,magFilter:xt,depthBuffer:!0,stencilBuffer:!1}),l.texture.name="composerMsaa");let c=this.composer=new ql(e,l);if(c.setSize(t,n),c.addPass(new Yl(this.scene,this.camera)),r){let u=this.aoPass=new iu(this.scene,this.camera,a,o);u.output=0,u.blendIntensity=.88,u.updateGtaoMaterial({radius:1.1,distanceExponent:1.35,thickness:1.25,distanceFallOff:.9,scale:1,samples:16,screenSpaceRadius:!1}),u.updatePdMaterial({lumaPhi:8,depthPhi:2.2,normalPhi:2.6,radius:5,radiusExponent:2,rings:2,samples:16}),c.addPass(u)}this.volPass=new Es(EM),c.addPass(this.volPass);let h=this.bloomPass=new Kr(new fe(t,n),.34,.62,1);c.addPass(h),r&&(this.dofPass=new Es(AM),c.addPass(this.dofPass)),c.addPass(new jl),this.grade.uniforms.uAspect.value=t/Math.max(1,n),this.grade.uniforms.uRes.value.set(a,o),this.volPass.uniforms.uAspect.value=t/Math.max(1,n),c.addPass(this.grade);try{let u=this.smaaPass=new Zl(t,n);c.addPass(u)}catch(u){console.warn("SMAA unavailable",u),this.smaaPass=null}this._applyQuality()}_applyQuality(){let e=this.quality,t=e>=2,n=this.reflection;if(this.width>2&&this.composer&&this._msaa!==t){this._buildComposer();return}if(this.bloomPass&&(this.bloomPass.threshold=t?.88:1,this.bloomPass.strength=(t?.5:e===1?.34:0)*(this.bloomBase??1),this.bloomPass.radius=t?.85:.62,this.bloomPass.enabled=e>=1,this.bloomPass.visible=e>=1),this.smaaPass&&(this.smaaPass.enabled=e>=1),this.grade){let i=this.grade.uniforms,r=this.mode;if(this.grade.enabled=e>=1,i.uGrain.value=t?.026:.02,i.uAberration.value=t?.85:.38,i.uStreak.value=t?1.35:.7,i.uClarity.value=t?.42:0,r){let a=r.grade;i.uSat.value=a.sat*(t?1.07:1),i.uContrast.value=(a.contrast??1.045)+(t?.045:0),i.uVig.value=Math.max(.5,(a.vig??.76)-(t?.07:0))}}if(this.volPass&&(this.volPass.enabled=e>=1,this.volPass.uniforms.uMist.value=(this._mist??.6)*(t?1.45:1)),this._volBoost=t?1.55:1,this.renderer.shadowMap.enabled=!0,this.sun){this.sun.castShadow=!0;let i=t?2048:e===1?1024:512;this._shadowSize!==i&&(this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this._shadowSize=i),this.sun.shadow.mapSize.set(i,i),this.sun.shadow.radius=t?2.6:2.2,this.sun.shadow.normalBias=t?.065:.09}dt.uReflBoost.value=t?1:0,n&&(n.scale=t?1:e===1?.4:.3,n.every=t?1:e===1?2:4,this.width>2&&this._sizeReflection())}setQuality(e){this.quality=Math.max(0,Math.min(2,e)),this._applyQuality()}setMode(e){if(!e)return;this.mode=e;let t=this.sky.material.uniforms;t.uTop.value.set(e.sky.top),t.uMid.value.set(e.sky.mid),t.uHorizon.value.set(e.sky.horizon),t.uClear.value=e.sky.clear,t.uGlow.value=e.sky.glow,t.uGlowTint.value.setRGB(e.sky.glowTint[0],e.sky.glowTint[1],e.sky.glowTint[2]),t.uSunDir.value.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this.scene.fog.color.set(e.fog),this.scene.fog.density=e.fogDensity,this.renderer.toneMappingExposure=e.exposure,this.hemi.color.set(e.hemi.sky),this.hemi.groundColor.set(e.hemi.ground),this.hemi.intensity=e.hemi.intensity,this.sun.color.set(e.sun.color),this.sun.intensity=e.sun.intensity,this.sunOffset.set(e.sun.offset[0],e.sun.offset[1],e.sun.offset[2]),this.rim.color.set(e.rim.color),this.rim.intensity=e.rim.intensity,this.rim.position.set(-e.sun.offset[0]*.9,12,-24);let n=this.grade.uniforms;n.uShadowTint.value.set(e.grade.shadow[0],e.grade.shadow[1],e.grade.shadow[2]),n.uHighTint.value.set(e.grade.high[0],e.grade.high[1],e.grade.high[2]);let i=e.grade.lift||[.004,.008,.01];n.uLift.value.set(i[0],i[1],i[2]),this.bloomBase=e.bloom??1,this._mist=e.mistScale!=null?e.mistScale:.6,this._sunDirW.set(e.sky.sunDir[0],e.sky.sunDir[1],e.sky.sunDir[2]).normalize(),this._applyQuality()}_sizeReflection(){let e=this.reflection;if(!e)return;let t=this.renderer.getDrawingBufferSize(new fe),n=Math.max(96,Math.round(t.x*e.scale)),i=Math.max(64,Math.round(t.y*e.scale));e.rt&&e.w===n&&e.h===i||(e.rt&&e.rt.dispose(),e.rt=new It(n,i,{type:At,format:an,minFilter:xt,magFilter:xt,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),e.rt.texture.name="planarReflection",e.w=n,e.h=i,dt.uReflMap.value=e.rt.texture)}_renderReflection(){let e=this.reflection,t=this.camera,n=e.cam,i=this.renderer;if(e.rt||this._sizeReflection(),!e.rt)return;t.updateMatrixWorld(),Zr.set(e.ox,e.planeY,e.oz),t.getWorldPosition(tu),nu.extractRotation(t.matrixWorld),Zp.subVectors(Zr,tu).reflect($l).negate().add(Zr),jp.set(0,0,-1).applyMatrix4(nu).add(tu),Kp.subVectors(Zr,jp).reflect($l).negate().add(Zr),n.position.copy(Zp),n.up.set(0,1,0).applyMatrix4(nu).reflect($l),n.lookAt(Kp),n.near=t.near,n.far=e.far,n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(t.projectionMatrix),so.setFromNormalAndCoplanarPoint($l,Zr).applyMatrix4(n.matrixWorldInverse),Wi.set(so.normal.x,so.normal.y,so.normal.z,so.constant);let r=n.projectionMatrix.elements;ro.x=(Math.sign(Wi.x)+r[8])/r[0],ro.y=(Math.sign(Wi.y)+r[9])/r[5],ro.z=-1,ro.w=(1+r[10])/r[14],Wi.multiplyScalar(2/Wi.dot(ro)),r[2]=Wi.x,r[6]=Wi.y,r[10]=Wi.z+1-.003,r[14]=Wi.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let a=[];for(let c of e.hide)c&&c.visible&&(c.visible=!1,a.push(c));e.onHide&&e.onHide(!0);let o=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1;let l=performance.now();i.setRenderTarget(e.rt),i.render(this.scene,n),i.setRenderTarget(null),i.shadowMap.autoUpdate=o,e.onHide&&e.onHide(!1);for(let c of a)c.visible=!0;e.lastMs=performance.now()-l,e.updates++,e.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.matrix.multiply(n.projectionMatrix),e.matrix.multiply(n.matrixWorldInverse),dt.uReflMatrix.value.copy(e.matrix),dt.uReflOrigin.value.set(e.ox,e.planeY,e.oz),dt.uReflParams.value.set(e.enabled?e.strength:0,1/e.w,1/e.h,e.planeY)}initProbe(){let e=this.probe;if(e.ready)return e.texture;let t=this.renderer,n=e.size;e.cubeRT=new Ha(n,{type:At,format:an,generateMipmaps:!1,minFilter:xt,magFilter:xt}),e.cubeRT.texture.name="probeCube",e.cam=new za(.35,320,e.cubeRT),e.pmrem=new zi(t);let i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(e.cubeRT,r),t.clear(!0,!0,!0);return t.setRenderTarget(i),e.rt=e.pmrem.fromCubemap(e.cubeRT.texture),e.texture=e.rt.texture,e.texture.name="probePMREM",e.ready=!0,e.texture}updateProbe(e,t,n,i){let r=this.probe,a=this.renderer;if(!r.ready)return!1;let o=performance.now();r.cam.position.set(t,n,i),r.cam.updateMatrixWorld(!0);let l=[];for(let d of r.hide)d&&d.visible&&(d.visible=!1,l.push(d));r.onHide&&r.onHide(!0);let c=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1;let h=this.sky.position.x,u=this.sky.position.z;this.sky.position.set(t,0,i),r.cam.update(a,e),this.sky.position.set(h,0,u),a.shadowMap.autoUpdate=c,r.onHide&&r.onHide(!1);for(let d of l)d.visible=!0;return r.rt=r.pmrem.fromCubemap(r.cubeRT.texture,r.rt),r.texture=r.rt.texture,r.lastX=t,r.lastY=n,r.lastZ=i,r.updates++,r.lastMs=performance.now()-o,!0}resize(e,t){this.width=e,this.height=t,this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(e,t,!1),this.composer?(this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(e,t),this.grade.uniforms.uAspect.value=e/Math.max(1,t)):this._buildComposer();let n=Math.max(1,Math.round(e*this.pixelRatio)),i=Math.max(1,Math.round(t*this.pixelRatio));this.grade.uniforms.uRes.value.set(n,i),this.volPass&&(this.volPass.uniforms.uAspect.value=e/Math.max(1,t)),this._sizeReflection()}setPixelRatio(e){this.pixelRatio=e,this.resize(this.width,this.height)}updateShadow(e){let t=this.sun,n=this.sunOffset;t.target.position.set(e.x,e.y,e.z),t.position.set(e.x+n.x,e.y+n.y,e.z+n.z),t.target.updateMatrixWorld()}render(e){this.composer||this._buildComposer();let t=performance.now()*.001;if(this.sky.material.uniforms.uTime.value=t,this.sky.position.set(this.camera.position.x,0,this.camera.position.z),this.volPass){this.volPass.uniforms.uTime.value=t;let i=this.camera;i.updateMatrixWorld(),Jr.copy(this._sunDirW).transformDirection(i.matrixWorldInverse);let r=this.volPass.uniforms;if(Jr.z<-.05){let a=1/Math.max(.35,-Jr.z);r.uSun.value.set(Jr.x*a*.5+.5,Jr.y*a*.5+.5);let o=Math.min(1,Math.max(0,-Jr.z*2.2));r.uStrength.value=.34*o*(.35+.65*(this._mist??.6))*this._volBoost}else r.uStrength.value=0}if(this.dofPass&&this.aoPass){let i=this.dofPass.uniforms,r=Math.max(1,this.width*this.pixelRatio),a=Math.max(1,this.height*this.pixelRatio);i.tDepth.value=this.aoPass.depthTexture,i.uTexel.value.set(1/r,1/a),i.uNear.value=this.camera.near,i.uFar.value=this.camera.far,i.uEnd.value=108,i.uStart.value=18,i.uMaxBlur.value=2.8*Math.max(.5,a/720)}this.renderer.info.reset(),this.composer.render(e);let n=this.reflection;if(n&&n.enabled&&n.rt){let i=this.renderer.info.render,r=i.calls,a=i.triangles,o=i.points,l=i.lines;(n.every<=1||n.frame%n.every===0)&&this._renderReflection(),n.frame++,i.calls=r,i.triangles=a,i.points=o,i.lines=l}}};function Qp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Xe,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let g=Jp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Jp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<s.length;++c)a.set(s[c].array,o),o+=s[c].array.length;let l=new Fe(a,t,n);return i!==void 0&&(l.gpuType=i),l}function au(s,e){if(e===pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ka||e===kl){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ka)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Rs=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new du(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Tu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=bs.extractUrlBase(e);a=bs.resolveURL(c,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===im){try{a[ct.KHR_BINARY_GLTF]=new Au(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new uu;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ru(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new Cu;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new Pu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function RM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new jn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qr(h),c.distance=u;break;case"spot":c=new Ms(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,As(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},uu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},fu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(o,o)}return Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,mt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(o[0],o[1],o[2],Gt),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(o[0],o[1],o[2],Gt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,mt)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Su=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Eu=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Tu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let v=new ge,m=new L,p=new Rn,y=new L(1,1,1),x=new vs(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),x.setMatrixAt(b,v.compose(m,p,y));for(let b in l)if(b==="_COLOR_0"){let A=l[b];x.instanceColor=new en(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Nt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},im="glTF",ao=12,$p={JSON:1313821514,BIN:5130562},Au=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ao,r=new DataView(e,ao),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===$p.JSON){let c=new Uint8Array(e,ao+a,o);this.content=n.decode(c)}else if(l===$p.BIN){let c=ao+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Du[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Du[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Qr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,Gt,d)})})}},Cu=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},tc=class extends xs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let b=0;b!==o;b++){let A=a[v+b+o],w=a[v+b+l]*h,E=a[g+b+o],S=a[g+b]*h;r[b]=y*A+x*w+m*E+p*S}return r}},CM=new Rn,Lu=class extends tc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return CM.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},em={9728:Ct,9729:xt,9984:ol,9985:Vh,9986:La,9987:Oi},tm={33071:dn,33648:Ba,10497:qt},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},PM={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Ur},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function LM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new it({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),s.DefaultMaterial}function js(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function DM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function IM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function NM(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=s.indices+":"+cu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cu(s.targets[n]);return e}function cu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Iu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var FM=new ge,Nu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new RM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new xi(this.options.manager):this.textureLoader=new Ul(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return js(r,o,i),As(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ou[i.type],o=Qr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Fe(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ou[i.type],c=Qr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(v=new c(o,p*f,i.count*f/h),x=new Hr(v,f/h),t.cache.add(y,x)),m=new qs(x,l,d%f/h,g)}else o===null?v=new c(i.count*l):v=new c(o,d,i.count*l),m=new Fe(v,l,g);if(i.sparse!==void 0){let p=ou.SCALAR,y=Qr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new y(a[1],x,i.sparse.count*p),w=new c(a[2],b,i.sparse.count*l);o!==null&&(m=new Fe(m.array.slice(),m.itemSize,m.normalized));for(let E=0,S=A.length;E<S;E++){let _=A[E];if(m.setX(_,w[E*l]),l>=2&&m.setY(_,w[E*l+1]),l>=3&&m.setZ(_,w[E*l+2]),l>=4&&m.setW(_,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=em[d.magFilter]||xt,h.minFilter=em[d.minFilter]||Oi,h.wrapS=tm[d.wrapS]||qt,h.wrapT=tm[d.wrapT]||qt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Yt(v);m.needsUpdate=!0,d(m)}),t.load(bs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),u.userData.mimeType=a.mimeType||UM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ys,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Xa,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return it}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Gt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,mt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ut);let h=r.alphaMode||lu.OPAQUE;if(h===lu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===lu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new pe().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),As(u,r),t.associations.set(u,{materials:e}),r.extensions&&js(i,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return nm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=NM(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=nm(new Xe,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?LM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let v=h[f],m=a[f],p,y=c[f];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new bl(v,y):new Ce(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Jn.TRIANGLE_STRIP?p.geometry=au(p.geometry,kl):m.mode===Jn.TRIANGLE_FAN&&(p.geometry=au(p.geometry,Ka));else if(m.mode===Jn.LINES)p=new wl(v,y);else if(m.mode===Jn.LINE_STRIP)p=new kr(v,y);else if(m.mode===Jn.LINE_LOOP)p=new El(v,y);else if(m.mode===Jn.POINTS)p=new Gr(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),As(p,r),m.extensions&&js(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&js(i,u[0],r),u[0];let d=new Tt;r.extensions&&js(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(vp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ds(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sl(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let b=d[y],A=f[y],w=g[y],E=v[y],S=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let _=n._createAnimationTracks(b,A,w,E,S);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Il(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,FM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Wa:c.length>1?h=new Tt:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),As(h,r),r.extensions&&js(n,h,r),r.matrix!==void 0){let u=new ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Tt;n.name&&(r.name=i.createUniqueName(n.name)),As(r,n),n.extensions&&js(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof wn||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ts[r.path]===Ts.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ts[r.path]){case Ts.weights:c=Gi;break;case Ts.rotation:c=gi;break;case Ts.position:case Ts.scale:c=Vi;break;default:n.itemSize===1?c=Gi:c=Vi;break}let h=i.interpolation!==void 0?PM[i.interpolation]:Ws,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ts[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Iu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof gi?Lu:tc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BM(s,e,t){let n=e.attributes,i=new qn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=Iu(Qr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=Iu(Qr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Vt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function nm(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Du[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ft.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),As(s,e),BM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?DM(s,e.targets,t):s})}function OM(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Fu=Math.PI/180,oo=(s,e,t)=>s<e?e:s>t?t:s,zM=(s,e,t)=>{let n=oo((t-s)/(e-s),0,1);return n*n*(3-2*n)},HM={ds:.5,leadIn:46,startGrade:.1,minGrade:.08,maxGrade:.14,firstLeg:132,maxHeading:1.38,sweepRMin:34,sweepRMax:82,sweepAMin:.28,sweepAMax:.92,bendRMin:15,bendRMax:36,bendAMin:.1,bendAMax:.5,sRMin:18,sRMax:42,sAMin:.22,sAMax:.58,hairpinRMin:9.6,hairpinRMax:14.2,legDeltaMin:24*Fu,legDeltaMax:32*Fu,approachRMin:28,approachRMax:34,cutSlope:.68,fillSlope:.76,slope:.15,tilt:.018},Uu={lead:0,approach:1,leg:2,hairpin:3,sweeper:4,bend:5,s:6},nc=30,kM=2,lo=5.2,sm=.18;var _i={lo:0,hi:0},GM={},rm=lo+24.4,VM=rm*rm,ic=class{constructor(e=19860708,t={}){this.seed=e>>>0,this.opt=Object.assign({},HM,t),this.ds=this.opt.ds,this.rng=OM(this.seed),this._nx=this.rng()*200-100,this._nz=this.rng()*200-100,this.x=[0],this.z=[0],this.y=[0],this.h=[0],this.k=[0],this.g=[this.opt.startGrade],this.kind=[Uu.lead],this.vscore=[0],this.vside=[1],this._vs=1,this._h=0,this._x=0,this._z=0,this._y=0,this._s=0,this._k=0,this._count=0,this._plan=[],this._planH=0,this._deltaCur=28*Fu,this._planned=!1,this._sinceHairpin=0,this._afterHairpin=!1,this._needStraight=!1,this._firstTurn=!0,this._planLog=[],this._target=this.opt.startGrade,this._segFrom=this.opt.startGrade,this._easeT=0,this._easeLen=1,this._segLeft=0,this._curKind=0,this._grid=new Map,this._parts=new Map,this._gridAdd(0),this._planInitial(),this._beginNext(),this.ensure(260)}get length(){return this._s}_pushPiece(e,t,n,i,r){let a=this.opt,o,l;Math.abs(t)<1e-9?(o=Math.sin(i),l=Math.cos(i)):(o=(Math.cos(i)-Math.cos(r))/(t*n),l=(Math.sin(r)-Math.sin(i))/(t*n));let c=oo(a.slope*l-a.tilt*o,.03,.22),h;e==="lead"?h=-.022:e==="approach"?h=-.012:e==="hairpin"?h=(this.rng()-.55)*.03:e==="sweeper"?h=(this.rng()-.5)*.022+.006:e==="bend"||e==="s"?h=(this.rng()-.5)*.028+.007:h=(this.rng()-.5)*.034+.004;let u=oo(c+h,a.minGrade,a.maxGrade),d=this._plannedS||0;this._plan.push({kind:Uu[e],k:t,len:n,grade:u}),this._plannedS=d+n,this._planLog.push({kind:e,s0:d,s1:d+n,h0:i,h1:r,R:Math.abs(t)>1e-9?1/Math.abs(t):0}),this._planH=r}_planInitial(){let e=this.opt,t=this.rng;this._pushPiece("lead",0,e.leadIn,0,0),this._deltaCur=e.legDeltaMin+t()*(e.legDeltaMax-e.legDeltaMin);let n=Math.PI/2-this._deltaCur,i=e.approachRMin+t()*(e.approachRMax-e.approachRMin);this._pushPiece("approach",-1/i,n*i,0,-n),this._pushPiece("leg",0,e.firstLeg,-n,-n),this._planned=!0,this._sinceHairpin=0,this._needStraight=!1}_planNext(){let e=this.opt,t=this.rng,n=e.maxHeading,i=this._planH,r=Math.abs(i),a=n-i,o=n+i,l=i>1e-6?-1:i<-1e-6||t()<.5?1:-1;if(this._needStraight){let T;if(this._afterHairpin)T=26+t()*42,this._afterHairpin=!1;else{let P=t();T=P<.2?5+t()*14:P<.62?24+t()*36:64+t()*48}this._pushPiece("leg",0,T,i,i),this._sinceHairpin+=T}this._needStraight=!0;let c=Math.min(n,Math.PI-.85-r),h=r>=.62&&c>=.85&&(l>0?a:o)>=.62+.85,u=.26*oo(.26+this._sinceHairpin/62,.26,1.75),d=this._firstTurn?h:h&&this._sinceHairpin>165;this._firstTurn=!1;let f=()=>{let T=l,P=.85+t()*Math.min(.3,c-.85),D=r+P,F=e.hairpinRMin+t()*(e.hairpinRMax-e.hairpinRMin),H=i+T*D;this._pushPiece("hairpin",T/F,D*F,i,H),this._sinceHairpin=0,this._afterHairpin=!0};if(d){f();return}let g=h?u:0,v=.25,m=.23,p=.25;Math.max(a,o)<.62&&(v*=.5,m*=1.25,p*=.8);let y=g+v+m+p,x=t()*y;if(x<g){f();return}x-=g;let b=t()<.74?l:-l,A=T=>b>0&&a>=T?1:b<0&&o>=T?-1:-b>0&&a>=T?1:-b<0&&o>=T?-1:0;if(x<v){let T=A(.2);if(!T){this._planNextFallback(i);return}let P=T>0?a:o,D=Math.min(P-.04,e.sweepAMin+t()*(e.sweepAMax-e.sweepAMin));if(D<.16){this._planNextFallback(i);return}let F=oo(D*78+t()*14,e.sweepRMin,e.sweepRMax);this._pushPiece("sweeper",T/F,D*F,i,i+T*D),this._sinceHairpin+=D*F;return}if(x-=v,x<m){let T=A(.07);if(!T){this._planNextFallback(i);return}let P=T>0?a:o,D=t()<.34,F,H;if(D?(F=24+t()*20,H=.07+t()*.1):(F=e.bendRMin+t()*(e.bendRMax-e.bendRMin),H=e.bendAMin+Math.pow(t(),1.3)*(e.bendAMax-e.bendAMin)),H=Math.min(P-.03,H),H<.05){this._planNextFallback(i);return}this._pushPiece("bend",T/F,H*F,i,i+T*H),this._sinceHairpin+=H*F;return}let w=A(.2);if(!w){this._planNextFallback(i);return}let E=w>0?a:o,S=Math.min(E-.05,e.sAMin+t()*(e.sAMax-e.sAMin));if(S<.14){this._planNextFallback(i);return}let _=e.sRMin+t()*(e.sRMax-e.sRMin),M=i+w*S;this._pushPiece("s",w/_,S*_,i,M);let R=w>0?n+M:n-M,U=Math.min(R-.04,.24+t()*.36),z=e.sRMin+t()*(e.sRMax-e.sRMin);this._pushPiece("s",-w/z,U*z,M,M-w*U),this._sinceHairpin+=S*_+U*z,t()<.45&&this._pushPiece("leg",0,8+t()*20,M-w*U,M-w*U)}_planNextFallback(e){let t=this.rng,n=18+t()*26;this._pushPiece("leg",0,n,e,e),this._sinceHairpin+=n;let i=this.opt.maxHeading-e,r=this.opt.maxHeading+e,a=i>r?1:-1,o=Math.max(i,r),l=Math.min(o-.04,.3+t()*.34),c=22+t()*16;l>.06&&(this._pushPiece("bend",a/c,l*c,e,e+a*l),this._sinceHairpin+=l*c)}_beginNext(){this._plan.length||this._planNext();let e=this._plan.shift();this._k=e.k,this._segLeft=e.len,this._curKind=e.kind,this._segFrom=this._target,this._target=e.grade,this._easeT=0,this._easeLen=Math.min(14,e.len*.5),e.kind===Uu.lead&&(this.g[0]=this._segFrom)}ensure(e){for(;this._s<e;)this._segLeft<=1e-9&&this._beginNext(),this._advance()}_advance(){let t=this.ds,n=this._target;for(;t>1e-9;){this._segLeft<=1e-9&&this._beginNext();let c=Math.min(t,this._segLeft),h=this._k,u=this._h+h*c*.5;this._x+=Math.sin(u)*c,this._z+=Math.cos(u)*c;let d=this._target;if(this._easeT<this._easeLen){let f=Math.min(1,(this._easeT+c)/this._easeLen);d=this._segFrom+(this._target-this._segFrom)*(f*f*(3-2*f)),this._easeT+=c,f>=1&&(d=this._target)}this._y-=d*c,this._h+=h*c,this._s+=c,this._segLeft-=c,t-=c,n=d}this._count++,this.x.push(this._x),this.z.push(this._z),this.y.push(this._y),this.h.push(this._h),this.k.push(this._k),this.g.push(n),this.kind.push(this._curKind);let i=this._count,r=-Math.cos(this._h),a=Math.sin(this._h),o=this.naturalHeight(this._x+r*9,this._z+a*9)-this.naturalHeight(this._x-r*9,this._z-a*9),l=this.vscore[i-1]+.07*(o-this.vscore[i-1]);l>1.1?this._vs=-1:l<-1.1&&(this._vs=1),this.vscore.push(l),this.vside.push(this._vs),i%kM===0&&this._gridAdd(i)}valleySide(e){this.ensure(e+1);let t=Math.round(e/this.ds);return t<0?t=0:t>=this.vside.length&&(t=this.vside.length-1),this.vside[t]}_gridAdd(e){let t=this._cellKey(Math.floor(this.x[e]/nc),Math.floor(this.z[e]/nc)),n=this._grid.get(t);n||(n=[],this._grid.set(t,n)),n.push(e)}_cellKey(e,t){return(e+4096)*16384+(t+4096)}frameAt(e,t={}){let n=this.ds;if(e<0){let l=this.g[0],c=Math.sin(0),h=Math.cos(0);t.x=this.x[0]+c*e,t.z=this.z[0]+h*e,t.y=this.y[0]-l*e,t.h=0,t.k=0,t.grade=l}else{this.ensure(e+n*2);let o=e/n,l=Math.floor(o);l>=this.x.length-1&&(l=this.x.length-2);let c=(e-l*n)/n;t.x=this.x[l]+(this.x[l+1]-this.x[l])*c,t.z=this.z[l]+(this.z[l+1]-this.z[l])*c,t.y=this.y[l]+(this.y[l+1]-this.y[l])*c,t.h=this.h[l]+(this.h[l+1]-this.h[l])*c,t.k=this.k[l]+(this.k[l+1]-this.k[l])*c,t.grade=this.g[l]+(this.g[l+1]-this.g[l])*c}let i=Math.cos(t.h),r=Math.sin(t.h),a=1/Math.hypot(1,t.grade);return t.tx=r*a,t.ty=-t.grade*a,t.tz=i*a,t.rx=-i,t.rz=r,t.yaw=t.h,t}locate(e,t,n=0,i={}){let r=n,a=i.frame||(i.frame={});for(let o=0;o<4;o++){this.frameAt(r,a);let l=e-a.x,c=t-a.z,h=l*Math.sin(a.h)+c*Math.cos(a.h);if(Math.abs(h)<.02)break;if(r+=Math.max(-14,Math.min(14,h)),r<0){r=0;break}}return this.frameAt(r,a),i.s=r,i.d=(e-a.x)*a.rx+(t-a.z)*a.rz,i.x=a.x,i.z=a.z,i.y=a.y,i.h=a.h,i}_vn2(e,t){let n=Math.floor(e),i=Math.floor(t),r=e-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(g,v)=>{let m=Math.imul(g,374761393)+Math.imul(v,668265263)+Math.imul(this.seed|1,1442695041);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},h=c(n,i),u=c(n+1,i),d=c(n,i+1),f=c(n+1,i+1);return h+(u-h)*o+(d-h)*l+(h-u-d+f)*o*l}naturalHeight(e,t){let n=this.opt,i=e+this._nx,r=t+this._nz,a=-n.slope*t+n.tilt*e;return a+=(this._vn2(i*.011+11.3,r*.011+4.7)-.5)*13,a+=(this._vn2(i*.031+3.3,r*.031+8.1)-.5)*4.2,a+=(this._vn2(i*.09+1.7,r*.09+2.2)-.5)*.85,a}_locateAt(e,t,n,i){let r=this.h[e],a=Math.sin(r),o=Math.cos(r),l=t-this.x[e],c=n-this.z[e],h=l*a+c*o;return i.s=e*this.ds,i.x=this.x[e],i.z=this.z[e],i.y=this.y[e]-this.g[e]*h,i.h=r,i.k=this.k[e],i.d=l*-o+c*a,i.dist=Math.sqrt(l*l+c*c),i}_boundsAt(e,t,n,i,r,a,o){let l=t-this.x[e],c=n-this.z[e],h=Math.sqrt(l*l+c*c),u=this.y[e]-this.g[e]*(l*r+c*a)-sm;if(h<=lo){o.lo=u,o.hi=u;return}let d=h-lo,f=this.opt,g=f.cutSlope*(d-1.15+(d<6?1.15*Math.exp(-d/1.15):0)),v=f.fillSlope*(d-1.25+(d<6?1.25*Math.exp(-d/1.25):0)),m=u+g,p=u-v,y=m<i?m:i,x=p>i?p:i,b=zM(12.4,24.4,d);o.hi=y+(i-y)*b,o.lo=x+(i-x)*b}terrainAt(e,t,n={}){let i=this.naturalHeight(e,t);n.hn=i;let r=Math.floor(e/nc),a=Math.floor(t/nc),o=-1,l=1e18;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){let b=this._grid.get(this._cellKey(r+x,a+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;_<l&&(l=_,o=w)}}if(o<0)return n.y=i,n.near=!1,n.s=-1,n.d=1e6,n.dist=1e6,n.roadY=i,n.dy=0,n.k=0,n.h=0,n.legs=0,n.seam=0,n;let c=this._locateAt(o,e,t,GM),h=Math.sin(this.h[o]),u=Math.cos(this.h[o]),d=c.y-sm,f=-1e9,g=1e9,v=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){let b=this._grid.get(this._cellKey(r+x,a+y));if(b)for(let A=0;A<b.length;A++){let w=b[A],E=this.x[w]-e,S=this.z[w]-t,_=E*E+S*S;if(_>VM)continue;Math.sqrt(_)<=lo?(d>f&&(f=d),d<g&&(g=d)):(this._boundsAt(w,e,t,i,h,u,_i),_i.lo>f&&(f=_i.lo),_i.hi<g&&(g=_i.hi)),v++}}n.near=!0,n.s=c.s,n.d=c.d,n.dist=c.dist,n.roadY=c.y,n.dy=i-c.y,n.k=c.k,n.h=c.h;let m=g<i?g:f>i?f:i;this._boundsAt(o,e,t,i,h,u,_i);let p=c.dist<=lo?d:_i.hi<i?_i.hi:_i.lo>i?_i.lo:i;return n.seam=Math.abs(m-p)>.05?1:0,n.legs=v,n.y=m,n}};var ri={pine:{id:"pine",idx:0,num:"01",name:"RAINY PINES",fog:8885914,fogDensity:.0058,exposure:.8,sky:{top:3359309,mid:6583421,horizon:10464686,clear:0,glow:1,glowTint:[.95,.88,.76],sunDir:[-.42,.52,.74]},hemi:{sky:13031648,ground:2897447,intensity:1.22},sun:{color:15134448,intensity:.58,offset:[-17,52,15]},rim:{color:9678268,intensity:.3},rain:1,wet:1,refl:1,petals:0,petalFloor:0,sakura:0,fuji:!1,mist:14673380,mistScale:1,floor:6453114,ridgeTint:[1,1,1],ridgeScale:1,terrainTint:[.64,.72,.62],bright:0,bloom:1,grade:{sat:1.1,shadow:[.9,.985,1.075],high:[1.045,1.012,.955],lift:[.004,.008,.01],contrast:1.045,vig:.76}},sakura:{id:"sakura",idx:1,num:"02",name:"CHERRY BLOSSOM",fog:11773099,fogDensity:.0051,exposure:.85,sky:{top:4674415,mid:9079204,horizon:14994384,clear:.22,glow:.82,glowTint:[1,.86,.8],sunDir:[-.3,.46,.83]},hemi:{sky:14932196,ground:3813432,intensity:1.3},sun:{color:16770274,intensity:.78,offset:[-20,48,18]},rim:{color:13216710,intensity:.34},rain:.3,wet:.86,refl:.92,petals:1,petalFloor:1,sakura:1,fuji:!1,mist:15785956,mistScale:.72,floor:9142153,ridgeTint:[1.06,.94,1.02],ridgeScale:.94,terrainTint:[1,.95,.97],bright:.14,bloom:1.25,grade:{sat:1.08,shadow:[.95,.965,1.055],high:[1.06,1,.965],lift:[.008,.007,.01],contrast:1.02,vig:.72}},fuji:{id:"fuji",idx:2,num:"03",name:"FUJI VISTA",fog:10336719,fogDensity:.0029,exposure:.9,sky:{top:1728446,mid:5609693,horizon:13821684,clear:1,glow:.72,glowTint:[1,.95,.84],sunDir:[.34,.52,.78]},hemi:{sky:14084351,ground:4016694,intensity:1.34},sun:{color:16773596,intensity:1.04,offset:[22,58,14]},rim:{color:10471167,intensity:.26},rain:0,wet:.62,refl:.74,petals:.24,petalFloor:.3,sakura:0,fuji:!0,mist:15397624,mistScale:.42,floor:10468048,ridgeTint:[2.15,2.42,2.85],ridgeScale:.78,terrainTint:[1.04,1.03,.94],bright:.42,bloom:.9,grade:{sat:1.12,shadow:[.94,.985,1.07],high:[1.03,1.015,.97],lift:[.006,.01,.014],contrast:1.035,vig:.66}}},Bu=["pine","sakura","fuji"];function Ou(s,e=!0){let t=s.geometry,n=t.attributes.position,i=t.attributes.normal,r=t.attributes.uv;if(!n)return null;let a;e&&e.isMatrix4?a=e:e?(s.updateWorldMatrix(!0,!1),a=s.matrixWorld):a=new ge;let o=e===!0||e&&e.isMatrix4,l=new Float32Array(n.count*3),c=new Float32Array(n.count*3),h=new L,u=new Je().getNormalMatrix(a);for(let f=0;f<n.count;f++)h.fromBufferAttribute(n,f),o&&h.applyMatrix4(a),l[f*3]=h.x,l[f*3+1]=h.y,l[f*3+2]=h.z,i?(h.fromBufferAttribute(i,f),o&&h.applyMatrix3(u),h.normalize(),c[f*3]=h.x,c[f*3+1]=h.y,c[f*3+2]=h.z):c[f*3+1]=1;let d=new Xe;if(d.setAttribute("position",new Fe(l,3)),d.setAttribute("normal",new Fe(c,3)),r){let f=new Float32Array(n.count*2);for(let g=0;g<n.count;g++)f[g*2]=r.getX(g),f[g*2+1]=r.getY(g);d.setAttribute("uv",new Fe(f,2))}if(t.index){let f=t.index.array;d.setIndex(new Fe(f.slice(),1))}else{let f=n.count>65535?new Uint32Array(n.count):new Uint16Array(n.count);for(let g=0;g<n.count;g++)f[g]=g;d.setIndex(new Fe(f,1))}return d.index.array.length>65535&&!(d.index.array instanceof Uint32Array)&&d.setIndex(new Fe(new Uint32Array(d.index.array),1)),d}function WM(s){if(s.index)return s;let e=s.attributes.position.count,t=e>65535?new Uint32Array(e):new Uint16Array(e);for(let n=0;n<e;n++)t[n]=n;return s.setIndex(new Fe(t,1)),s}function Ks(s){if(!s.length)return null;let e=s.map(n=>WM(n));for(let n of e){let i=n.index.array;i instanceof Uint32Array||n.setIndex(new Fe(new Uint32Array(i),1))}let t=Qp(e,!1);return t&&t.index&&!(t.index.array instanceof Uint32Array)&&t.attributes.position.count>65535&&t.setIndex(new Fe(new Uint32Array(t.index.array),1)),t}function zu(s){s.computeBoundingBox();let e=s.boundingBox,t=new L;e.getSize(t);let n=new L;e.getCenter(n);let i=1/Math.max(t.x,t.y,t.z,1e-6),r=new ge().makeScale(i,i,i).multiply(new ge().makeTranslation(-n.x,-e.min.y,-n.z));return s.applyMatrix4(r),{sx:t.x*i,sy:t.y*i,sz:t.z*i}}function Hu(s,{dropNames:e=null}={}){s.updateMatrixWorld(!0);let t=new Map,n=[];s.traverse(r=>{if(!r.isMesh||e&&e(r))return;let a=Ou(r,!0);if(!a)return;n.push({name:r.name,geo:a,mat:r.material});let o=r.material.uuid;t.has(o)||t.set(o,{mat:r.material,list:[]}),t.get(o).list.push(a)});let i=[];for(let{mat:r,list:a}of t.values()){let o=a.length===1?a[0]:Ks(a);o&&i.push({geo:o,mat:r})}return{merged:i,meshes:n}}function un(s){let e=(s|0)>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Xi(s,e){let t=Math.imul(s|0,374761393)^Math.imul(e|0,668265263);return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function ai(s,e,t){let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)}function zn(s,e,t){return s+(e-s)*t}function je(s,e,t){return Math.min(t,Math.max(e,s))}var rc={u0:.298,u1:.648,vBot:.192,vTop:.603},ku={u0:.612,u1:.966,vBot:.192,vTop:.603},am={u0:.528,u1:.594,vBot:.754,vTop:.918};function co(s,e,t,n,i,r,a,o,l,c){let h=s.length/3,u=new L;for(let d=0;d<4;d++)u.copy(r[d]).applyMatrix4(a),s.push(u.x,u.y,u.z),e.push(o.x,o.y,o.z),n.push(c);t.push(l.u0,l.vBot,l.u1,l.vBot,l.u1,l.vTop,l.u0,l.vTop),i.push(h,h+1,h+2,h,h+2,h+3)}function om(s=7){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[],u=new ge,d=new ge,f=new ge,g=new ge,v=new ge,m=[new L,new L,new L,new L],p=new L;function y(M,R,U,z,T,P,D){let F=U*1.22;m[0].set(0,-F*.5,0),m[1].set(0,F*.5,0),m[2].set(U,F*.5,0),m[3].set(U,-F*.5,0),u.makeTranslation(0,M,0),d.makeRotationY(R),f.makeRotationZ(-z),g.makeRotationX(T),v.copy(u).multiply(d).multiply(f).multiply(g),p.set(.16,.86,.28).applyMatrix4(g),p.applyMatrix4(f),p.applyMatrix4(d).normalize(),co(t,n,i,r,a,m,v,p,P,D)}let x=11;for(let M=0;M<x;M++){let R=M/(x-1),U=.06+.92*Math.pow(R,.97),z=.2*Math.pow(1-R*.93,.82)*(.88+.12*(1-R)),T=M<2?7:M<6?6:M<9?5:4,P=M*1.17+e()*.7;for(let D=0;D<T;D++){let F=P+D/T*Math.PI*2+(e()-.5)*.36,H=z*(.94+.32*e()),B=.1+.18*e()+.25*R+(M===0?.1:0),V=.68+.36*e(),Y=e()<.5?rc:ku,W=.52+.42*Math.min(1,R*1.55)+(e()-.5)*.16;y(U+(e()-.5)*.022,F,H,B,V,Y,W),y(U+(e()-.5)*.022,F+.11,H*(.86+.18*e()),B+.09,-V,Y,W*.9)}}for(let M=0;M<2;M++){let R=M*Math.PI*.5+.3;m[0].set(0,0,-.06),m[1].set(0,0,.06),m[2].set(.005,.26,.052),m[3].set(.005,.26,-.052),u.makeTranslation(0,.755,0),d.makeRotationY(R),v.copy(u).multiply(d),p.set(0,.72,.69).applyMatrix4(d).normalize(),co(t,n,i,r,a,m,v,p,am,1.05)}let b=7,A=6,w=[.046,.032,.023,.016,.011,.006,.0035],E=[0,.14,.34,.55,.74,.9,1];for(let M=0;M<=A;M++){let R=E[M],U=w[M],z=Math.sin(R*2.1)*.008,T=Math.cos(R*1.7)*.006;for(let P=0;P<=b;P++){let D=P/b*Math.PI*2,F=Math.cos(D),H=Math.sin(D);o.push(F*U+z,R,H*U+T),l.push(F,.15,H),c.push(P/b*2,R*3.2)}}for(let M=0;M<A;M++)for(let R=0;R<b;R++){let U=M*(b+1)+R,z=U+b+1;h.push(U,z,U+1,U+1,z,z+1)}let S=new Xe;S.setAttribute("position",new ye(t,3)),S.setAttribute("normal",new ye(n,3)),S.setAttribute("uv",new ye(i,2)),S.setAttribute("aShade",new ye(r,1)),S.setIndex(a),S.computeBoundingSphere();let _=new Xe;return _.setAttribute("position",new ye(o,3)),_.setAttribute("normal",new ye(l,3)),_.setAttribute("uv",new ye(c,2)),_.setIndex(h),_.normalizeNormals(),_.computeBoundingSphere(),{foliage:S,trunk:_}}function lm(s=9){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=new ge,l=new ge,c=new ge,h=new ge,u=new ge,d=[new L,new L,new L,new L],f=new L;function g(p,y,x,b,A,w,E){let S=x*1.42;d[0].set(0,-S*.5,0),d[1].set(0,S*.5,0),d[2].set(x,S*.5,0),d[3].set(x,-S*.5,0),o.makeTranslation(0,p,0),l.makeRotationY(y),c.makeRotationZ(-b),h.makeRotationX(A),u.copy(o).multiply(l).multiply(c).multiply(h),f.set(.16,.86,.28).applyMatrix4(h),f.applyMatrix4(c),f.applyMatrix4(l).normalize(),co(t,n,i,r,a,d,u,f,w,E)}let v=7;for(let p=0;p<v;p++){let y=p/(v-1),x=.065+.905*Math.pow(y,.97),b=.232*Math.pow(1-y*.93,.82)*(.9+.12*(1-y)),A=p<3?4:3,w=p*1.37+e()*.7;for(let E=0;E<A;E++){let S=w+E/A*Math.PI*2+(e()-.5)*.4,_=b*(.98+.3*e()),M=.1+.16*e()+.25*y+(p===0?.1:0),R=.66+.34*e(),U=e()<.5?rc:ku,z=.5+.44*Math.min(1,y*1.55)+(e()-.5)*.16;g(x+(e()-.5)*.02,S,_,M,R,U,z)}}for(let p=0;p<2;p++){let y=p*Math.PI*.5+.3;d[0].set(0,0,-.07),d[1].set(0,0,.07),d[2].set(.005,.27,.06),d[3].set(.005,.27,-.06),o.makeTranslation(0,.755,0),l.makeRotationY(y),u.copy(o).multiply(l),f.set(0,.72,.69).applyMatrix4(l).normalize(),co(t,n,i,r,a,d,u,f,am,1.05)}let m=new Xe;return m.setAttribute("position",new ye(t,3)),m.setAttribute("normal",new ye(n,3)),m.setAttribute("uv",new ye(i,2)),m.setAttribute("aShade",new ye(r,1)),m.setIndex(a),m.computeBoundingSphere(),{foliage:m}}function cm(s=11){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=6,l=6;for(let h=0;h<l;h++){let u=h/(l-1),d=.06+.86*u,f=d+.235,g=.205*Math.pow(1-.9*u,.92)*(.9+.16*(1-u)),v=g*.22,m=t.length/3,p=.42+.34*u,y=.68+.32*u;for(let b=0;b<=o;b++){let A=(h*.52+b/o)*Math.PI*2,w=Math.cos(A),E=Math.sin(A),S=g*(.86+.24*e()),_=.02+.04*e();t.push(w*S,d-_,E*S),n.push(w*.85,.5,E*.85),i.push(b/o*1.6+h*.37,.25+u*.55),r.push(p*.86,p*.98,p*.82),t.push(w*v,f-_*.3,E*v),n.push(w*.55,.85,E*.55),i.push(b/o*1.1+h*.37,.5+u*.5),r.push(y,y*1.04,y*.88)}for(let b=0;b<o;b++){let A=m+b*2,w=A+1,E=A+2,S=A+3;a.push(A,E,w,w,E,S)}let x=t.length/3;t.push(0,f+(h===l-1?.045:0),0),n.push(0,1,0),i.push(.5,.9+u*.3),r.push(y,y*1.04,y*.88);for(let b=0;b<o;b++)a.push(m+b*2+1,m+(b+1)*2+1,x)}let c=new Xe;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(n,3)),c.setAttribute("uv",new ye(i,2)),c.setAttribute("color",new ye(r,3)),c.setIndex(a),c.normalizeNormals(),c.computeBoundingSphere(),c}var sc=[{vBot:.505,vTop:.995},{vBot:.005,vTop:.495}];function XM(s,e,t,n,i,r,a,o,l,c,h,u){let d=s.length/3,f=new L,g=[0,.5,1];for(let v=0;v<3;v++){let m=g[v],p=o*r*Math.sin(Math.PI*m*.85);for(let y=0;y<2;y++){let x=y===0?-a*.24:a*.76;f.set(m*r,x+p,0).applyMatrix4(l),s.push(f.x,f.y,f.z),e.push(c.x,c.y,c.z),n.push(u)}}t.push(0,h.vBot,0,h.vTop,.5,h.vBot,.5,h.vTop,1,h.vBot,1,h.vTop);for(let v=0;v<2;v++){let m=d+v*2,p=m+1,y=m+2,x=m+3;i.push(m,y,p,p,y,x)}}function hm(s,e,t,n,i,r,a,o,l){let c=new ge,h=new ge,u=new ge,d=new ge,f=new ge,g=new L,v=(p,y,x,b,A,w,E)=>{c.makeTranslation(0,p,0),h.makeRotationY(y),u.makeRotationZ(-b),d.makeRotationX(A),f.copy(c).multiply(h).multiply(u).multiply(d),g.set(.12,.8,.38).applyMatrix4(d),g.applyMatrix4(u),g.applyMatrix4(h).normalize();let S=x*(.86+.24*s());XM(e,t,n,i,r,x,S,.2+l*.18,f,g,w,E)};for(let p=0;p<a;p++){let y=p/(a-1),x=.4+.44*Math.pow(y,.92)+(s()-.5)*.035,b=o*(.34+.66*(1-y))*(.86+.22*(1-y)),A=p*2.39996+s()*.5,w=b*(.84+.34*s()),E=.02+.2*s()+.12*(y-.42),S=(s()<.5?-1:1)*(.42+.46*s()),_=p%3===0?sc[1]:sc[0],M=.52+.46*y+(s()-.5)*.16;v(x,A,w,E,S,_,M)}let m=Math.max(3,Math.round(a*.22));for(let p=0;p<m;p++){let y=p*2.1+.4+s()*.5,x=o*(.34+.16*s());v(.8+.09*s(),y,x,-.52-.2*s(),(s()-.5)*.5,p%2?sc[1]:sc[0],1.02+.12*s())}}function um(s,e,t,n,i,r,a,o,l){let c=i.length-1;for(let h=0;h<=c;h++){let u=i[h],d=r[h],f=Math.sin(u*3.3)*o,g=Math.cos(u*2.4)*l;for(let v=0;v<=a;v++){let m=v/a*Math.PI*2,p=Math.cos(m),y=Math.sin(m),x=h===0?1+.22*Math.sin(m*5+.7):1;s.push(p*d*x+f,u,y*d*x+g),e.push(p,.12,y),t.push(v/a*2.2,u*3.8)}}for(let h=0;h<c;h++)for(let u=0;u<a;u++){let d=h*(a+1)+u,f=d+a+1;n.push(d,f,d+1,d+1,f,f+1)}}function fm(s=21){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[];hm(e,t,n,i,r,a,20,.43,0),um(o,l,c,h,[0,.09,.2,.31,.42,.52,.6],[.074,.06,.051,.044,.037,.031,.024],8,.032,.02);let u=new Xe;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(a),u.computeBoundingSphere();let d=new Xe;return d.setAttribute("position",new ye(o,3)),d.setAttribute("normal",new ye(l,3)),d.setAttribute("uv",new ye(c,2)),d.setIndex(h),d.normalizeNormals(),d.computeBoundingSphere(),{foliage:u,trunk:d}}function dm(s=23){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=[];hm(e,t,n,i,r,a,11,.46,1),um(o,l,c,h,[0,.2,.42,.56],[.07,.05,.038,.028],5,.03,.02);let u=new Xe;u.setAttribute("position",new ye(t,3)),u.setAttribute("normal",new ye(n,3)),u.setAttribute("uv",new ye(i,2)),u.setAttribute("aShade",new ye(r,1)),u.setIndex(a),u.computeBoundingSphere();let d=new Xe;return d.setAttribute("position",new ye(o,3)),d.setAttribute("normal",new ye(l,3)),d.setAttribute("uv",new ye(c,2)),d.setIndex(h),d.normalizeNormals(),d.computeBoundingSphere(),{foliage:u,trunk:d}}function pm(s=27){let e=un(s),t=[],n=[],i=[],r=[],a=[],o=10,l=5;for(let h=0;h<l;h++){let u=h/(l-1),d=.43+.5*u,f=.5*Math.pow(1-.82*u,.62),g=d-.055,v=d+.085,m=t.length/3;for(let y=0;y<=o;y++){let x=(h*.57+y/o)*Math.PI*2,b=Math.cos(x),A=Math.sin(x),w=f*(.82+.3*e()),E=w*.72;t.push(b*w,g-.025*e(),A*w),n.push(b*.86,-.32,A*.86),i.push(y/o*1.4+h*.31,.2+u*.5);let S=.56+.34*u+(e()-.5)*.14;r.push(.62*S,.42*S,.5*S),t.push(b*E,v+.022*e(),A*E),n.push(b*.46,.88,A*.46),i.push(y/o*1+h*.31,.5+u*.5),r.push(.97*S,.82*S,.89*S)}for(let y=0;y<o;y++){let x=m+y*2,b=x+1,A=x+2,w=x+3;a.push(x,A,b,b,A,w)}let p=t.length/3;t.push(0,d+.135,0),n.push(0,1,0),i.push(.5,.8+u*.2),r.push(.92,.74,.82);for(let y=0;y<o;y++)a.push(m+y*2+1,m+(y+1)*2+1,p)}for(let h=0;h<=o;h++){let u=h/o*Math.PI*2,d=Math.cos(u),f=Math.sin(u);t.push(d*.3,.46,f*.3),n.push(d*.2,-1,f*.2),i.push(h/o,.1),r.push(.3,.17,.22)}{let h=t.length/3-(o+1),u=h;t.push(0,.415,0),n.push(0,-1,0),i.push(.5,.1),r.push(.26,.14,.19);for(let d=0;d<o;d++)a.push(u+o+1,h+d+1,h+d)}let c=new Xe;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(n,3)),c.setAttribute("uv",new ye(i,2)),c.setAttribute("color",new ye(r,3)),c.setIndex(a),c.normalizeNormals(),c.computeBoundingSphere(),c}function mm(){let s=[],e=[],t=[],n=[],i=[],r=[new L,new L,new L,new L],a=new ge,o=new ge,l=new ge,c=new L(.1,.92,.35).normalize(),h=[[.2,.55,.95,.16,rc],[.2+Math.PI/2,.55,.9,.14,ku],[-.7,.42,.78,.1,rc]];for(let[d,f,g,v,m]of h){r[0].set(-f,0,0),r[1].set(f,0,0),r[2].set(f*.9,g,.05),r[3].set(-f*.9,g,.05),l.makeTranslation(0,0,0),o.makeRotationY(d),a.copy(l).multiply(o);let p=new ge().makeRotationZ(v*(d>.5?-1:1));a.multiply(p),co(s,e,t,n,i,r,a,c,m,.95)}let u=new Xe;return u.setAttribute("position",new ye(s,3)),u.setAttribute("normal",new ye(e,3)),u.setAttribute("uv",new ye(t,2)),u.setAttribute("aShade",new ye(n,1)),u.setIndex(i),u.computeBoundingSphere(),u}var li=4.3,Ht=4.5,nt=32,ho=8*nt;var ta=48,Mi=64,oi=2,$r=54,Ln=128,vn=8,ea=384,Js=(s,e)=>(s+4096)*16384+(e+4096),Sm=s=>Math.floor(s/16384)-4096,wm=s=>s%16384-4096,qM=(s,e)=>-Js(s,e)-1,gm=s=>Sm(-(s+1)),vm=s=>wm(-(s+1)),xm=(s,e,t)=>{let n=0;for(let i=0;i<4;i++){let r=s*2+(i&1),a=e*2+(i>>1);t.has(Js(r,a))&&(n|=1<<i)}return n};function ym(s,e,t,n,i){let r=n<s?s-n:n>s+t?n-s-t:0,a=i<e?e-i:i>e+t?i-e-t:0;return r*r+a*a}function bi(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,a=i*i*(3-2*i),o=r*r*(3-2*r),l=Xi(t,n),c=Xi(t+1,n),h=Xi(t,n+1),u=Xi(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}async function Em(s){let e=new Rs(s),t=i=>new Promise((r,a)=>e.load(i,r,void 0,a)),n={rockSets:[],fern:null,grass:null};for(let[i,r]of[["rock_moss_set_01.glb","set01"],["rock_moss_set_02.glb","set02"],["rock_face_01.glb","face"]]){let a=await t(eu+i),o=Hu(a.scene),l=[],c=null;for(let h of o.meshes){c=h.mat;let u=h.geo;zu(u),l.push(u)}c&&Yp(c),n.rockSets.push({kind:r,mat:c,variants:l})}for(let[i,r]of[["fern_02.glb","fern"],["grass_medium_01.glb","grass"]]){let a=await t(eu+i),o=Hu(a.scene),l=[],c=null;for(let h of o.meshes){c=h.mat;let u=h.geo;u.computeBoundingBox();let d=new L;u.boundingBox.getSize(d),!(Math.max(d.x,d.y,d.z)<.006)&&(zu(u),l.push(u))}c&&(c.side=ut,c.envMapIntensity=.55,c.color.multiplyScalar(.8),c.map&&(c.map.anisotropy=8)),n[r]={mat:c,variants:l}}return n}function Gu(s,e,t,n,i,r,a=192){let o=[],l=[],c=[],h=new pe(n),u=new pe(i),d=[0,.36,.72,1];for(let p=0;p<=a;p++){let y=p%a,x=y/a*Math.PI*2,b=.52+.3*Math.sin(x*2+r*1.3)+.22*Math.sin(x*5+r*.71)+.34*(bi(Math.cos(x)*2.6+r*3.1+10,Math.sin(x)*2.6+r*1.7+5)-.5)+.1*(bi(x*9+r,r*2.3)-.5);b=je(b,.14,1.34);let A=(bi(y*1.37+r*7,3.7)-.5)*.045+(bi(y*3.9+r*2,8.3)-.5)*.055,w=e+t*b+A*s*.15,E=Math.sin(x)*s,S=Math.cos(x)*s;for(let _=0;_<d.length;_++){let M=d[_],R=_===0?-170:w*M;o.push(E,R,S);let U;_===0?U=h.clone().lerp(u,.12):_===1?U=h.clone().lerp(u,.52):_===2?U=u.clone():U=u.clone().lerp(h,.3);let z=.88+.22*bi(y*2.3+r,M*9+1);U.multiplyScalar(z),l.push(U.r,U.g,U.b)}}let f=d.length;for(let p=0;p<a;p++)for(let y=0;y<f-1;y++){let x=p*f+y,b=x+1,A=x+f,w=A+1;c.push(x,b,A,b,w,A)}let g=new Xe;g.setAttribute("position",new ye(o,3)),g.setAttribute("color",new ye(l,3)),g.setIndex(c);let v=new Ut({vertexColors:!0,fog:!1,side:ut,depthWrite:!0}),m=new Ce(g,v);return m.frustumCulled=!1,m.renderOrder=-4,m}function YM(s){return new tt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,side:ut,uniforms:{uMap:{value:s},uHaze:{value:new pe(13821684)}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform sampler2D uMap; uniform vec3 uHaze; varying vec2 vUv;
      void main() {

        vec2 uv = vec2(0.12 + vUv.x * 0.76, 0.02 + vUv.y * 0.96);
        vec3 c = texture2D(uMap, uv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 0.94);

        float foot = smoothstep(0.66, 0.0, vUv.y);
        c = mix(c, uHaze * 0.86, clamp(0.08 + foot * 0.55, 0.0, 0.74));
        c *= vec3(0.97, 0.98, 1.0);
        float ex = smoothstep(0.0, 0.13, vUv.x) * smoothstep(1.0, 0.87, vUv.x);
        float ey = smoothstep(1.0, 0.78, vUv.y);
        gl_FragColor = vec4(c * 0.96, ex * ey * 0.98);
      }
    `})}var _m=new ii(1,1,1),jM=[0,1,2].map(s=>{let e=un(9001+s*77),t=new Al(1,0),n=t.attributes.position,i=new Map;for(let r=0;r<n.count;r++){let a=`${n.getX(r).toFixed(2)},${n.getY(r).toFixed(2)},${n.getZ(r).toFixed(2)}`,o=i.get(a);o||(o=[.78+e()*.42,.62+e()*.42,.78+e()*.42],i.set(a,o)),n.setXYZ(r,n.getX(r)*o[0],n.getY(r)*o[1],n.getZ(r)*o[2])}return t.computeVertexNormals(),t}),Mm=new ki(.5,.5,1,7,1,!1),KM=new ki(.36,.5,1,6,1,!1),ZM=new ki(.44,.5,1,7,1,!1),bm=new ki(.5,.5,1,16,1,!1),Zs=34;function JM(s,e,t){let n=t*Zs+11+(Xi(e&65535,t*7+3)-.5)*5,i=s.frameAt(n,{}),r=-s.valleySide(n)||1,a=r*(6.35+Xi(e&65535,t*13+1)*.9),o=i.x+i.rx*a,l=i.z+i.rz*a,c=s.terrainAt(o,l,{});return c.near&&c.dist<6||Math.abs(c.y-i.y)>4.2?null:{s:n,x:o,z:l,y:c.y,f:i,side:r,h:8.1+Xi(e&65535,t*5+9)*1.2}}var QM=new L;function ac(s,e,t,n,i,r){let a=e.attributes.position,o=e.attributes.normal,l=new Je().getNormalMatrix(t),c=s.pos.length/3,h=new L;for(let u=0;u<a.count;u++)h.fromBufferAttribute(a,u).applyMatrix4(t),s.pos.push(h.x,h.y,h.z),h.fromBufferAttribute(o,u).applyMatrix3(l).normalize(),s.nor.push(h.x,h.y,h.z),s.col.push(n,i,r);if(e.index){let u=e.index.array;for(let d=0;d<u.length;d++)s.idx.push(c+u[d])}else for(let u=0;u<a.count;u++)s.idx.push(c+u)}var Hn=[{u0:0,u1:.5,v0:.75,v1:1},{u0:.5,u1:1,v0:.75,v1:1},{u0:.5,u1:1,v0:.5,v1:.75},{u0:0,u1:.5,v0:.25,v1:.5},{u0:.5,u1:1,v0:.25,v1:.5},{u0:.5,u1:1,v0:0,v1:.25}];function $M(s,e,t,n,i,r,a,o,l){let c=s.length/3,h=new L,u=[[-r*.5,0,0],[r*.5,0,0],[r*.5,a,0],[-r*.5,a,0]];for(let d=0;d<4;d++)h.set(u[d][0]+(d>=2?r*.06:0),u[d][1],u[d][2]).applyMatrix4(i),s.push(h.x,h.y,h.z),e.push(l.x,l.y,l.z);t.push(o.u0,o.v0,o.u1,o.v0,o.u1,o.v1,o.u0,o.v1),n.push(c,c+1,c+2,c,c+2,c+3)}function e1(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/li))*.035}function Tm(s,e){let t=new xi(s).load(yi+"fuji.webp");t.colorSpace=mt,t.wrapS=t.wrapT=dn,t.anisotropy=4;let n={roadMat:Up(s),terrainMat:Fp(s),gravelMat:Bp(),metalMat:Op(s),foliageMat:zp(s),barkMat:Hp(s),farMat:Xp(s),blossomMat:kp(s),sakuraBarkMat:Gp(s),farBlossomMat:Vp(),tuftMat:Wp(s),propsMat:qp(),fujiTex:t,near:om(7),mid:lm(9),far:cm(11),shrub:mm(),sakuraNear:fm(21),sakuraMid:dm(23),sakuraFar:pm(27)};return n.metalDS=n.metalMat.clone(),n.metalDS.side=ut,n.metalDS.envMap=n.metalMat.envMap,n.reflMat=new it({color:14278112,roughness:.35,metalness:.2,emissive:2237478}),n.near.foliage.userData.owned=!1,n.near.trunk.userData.owned=!1,n.mid.foliage.userData.owned=!1,n.far.userData.owned=!1,n.shrub.userData.owned=!1,n.sakuraNear.foliage.userData.owned=!1,n.sakuraNear.trunk.userData.owned=!1,n.sakuraMid.foliage.userData.owned=!1,n.sakuraMid.trunk.userData.owned=!1,n.sakuraFar.userData.owned=!1,n._baseGravel=n.gravelMat.color.clone(),n._baseFoliage=n.foliageMat.color.clone(),n._baseFar=n.farMat.color.clone(),n._baseBark=n.barkMat.color.clone(),n._baseBlossom=n.blossomMat.color.clone(),n}var oc=class{constructor(e,t,n){this.scene=e,this.kit=t,this.assets=n,this.mode="pine",this.group=new Tt,this.group.name="world",e.add(this.group),this.chunks=new Map,this.queue=[],this.roadMeshes=new Set,this.seed=0,this.road=null,this._rf={},this._rf2={},this._m=new ge,this._q=new Rn,this._v=new L,this._s=new L,this._e=new Xs,this.lodNearS=50,this.quality={treeChance:1,fernChance:1},this.buildCount=0,this.buildMs=0,this._tileMs=0,this._initTerrain(),this.ridges=new Tt,this.ridges.name="ridges",e.add(this.ridges);let i=Gu(520,44,58,7440010,2900291,3,224),r=Gu(820,88,98,8492439,4018773,7,192),a=Gu(1160,152,150,9676198,5663342,13,160);this.ridgeMats=[i.material,r.material,a.material],this.ridges.add(i,r,a);let o=new Ce(new Tl(1500,40),new Ut({color:6453114,fog:!1,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=-150,o.renderOrder=-5,this.ridges.add(o),this.floor=o,this.fuji=new Ce(new jt(1780,800),YM(t.fujiTex)),this.fuji.position.set(180,262,1230),this.fuji.frustumCulled=!1,this.fuji.renderOrder=-6,this.fuji.visible=!1,this.fuji.name="fujiVista",this.ridges.add(this.fuji),this._applyBackdrop("pine")}updateBackdrop(e){this.ridges&&this.ridges.position.set(e.position.x,e.position.y-12,e.position.z)}_applyBackdrop(e){let t=ri[e]||ri.pine,n=this.kit,i=t.ridgeTint||[1,1,1];for(let l of this.ridgeMats)l.color.setRGB(i[0],i[1],i[2]);this.ridges.scale.set(1,t.ridgeScale??1,1),this.floor.material.color.set(t.floor??6453114),this.fuji&&(this.fuji.visible=!!t.fuji,this.fuji.material.uniforms.uHaze.value.set(t.fog));let r=t.terrainTint||[1,1,1],a=t.bright||0;n.gravelMat.color.copy(n._baseGravel).multiply(new pe(r[0],r[1],r[2])).multiplyScalar(1+.42*a);let o=1+.2*a;n.foliageMat.color.copy(n._baseFoliage).multiplyScalar(o),n.farMat.color.copy(n._baseFar).multiplyScalar(o),n.barkMat.color.copy(n._baseBark).multiplyScalar(1+.25*a),n.blossomMat.color.copy(n._baseBlossom)}setMode(e,t=ta){if(!ri[e])return;let n=this.mode!==e;if(this.mode=e,this._applyBackdrop(e),!n||!this.road)return;for(let r of this.chunks.values())this._disposeChunk(r);this.chunks.clear(),this.queue.length=0;let i=Math.floor(t/nt);for(let r=Math.max(0,i-2);r<=i+Math.ceil(ho/nt)+1;r++)this._buildChunk(r);this.updateLOD(t,!0)}setSeed(e,t=ta){this.seed=e>>>0,this.road=new ic(this.seed),this.road.ensure(ho+t+420);for(let a of this.chunks.values())this._disposeChunk(a);this.chunks.clear(),this.queue.length=0,this._clearTerrain(),this._tileMs=0;let n=Math.floor(t/nt),i=Math.max(0,n-2),r=n+Math.ceil(ho/nt)+1;for(let a=i;a<=r;a++)this._buildChunk(a);this._syncTiles(Math.max(0,i*nt-16),(r+1)*nt+16,!1),this._terrainRange=[Math.floor((t-82)/nt),Math.floor((t+ho)/nt)+1],this.updateLOD(t,!0)}update(e,t){if(!this.road)return;let n=!1,i=Math.floor((e+ho)/nt)+1;for(let o=Math.max(0,Math.floor(e/nt));o<=i;o++)!this.chunks.has(o)&&!this.queue.includes(o)&&this.queue.push(o);if(this.queue.length){let o=this.queue.shift();this.chunks.has(o)||(this._buildChunk(o),n=!0)}let r=Math.floor((e-82)/nt);for(let[o,l]of this.chunks)(o<r||o>i+2)&&(this._disposeChunk(l),this.chunks.delete(o),n=!0);let a=this._terrainRange;(n||!a||a[0]!==r||a[1]!==i)&&(this._terrainRange=[r,i],this.road.ensure((i+3)*nt+240),this._syncTiles(Math.max(0,r*nt-16),(i+2)*nt+16,!1));for(let o=0;o<2&&this._pumpTile();o++);this.updateLOD(e,!1)}updateLOD(e){for(let[t,n]of this.chunks){let i=n.c1>e-22&&n.c0<e+52,r=n.c1>e-60&&n.c0<e+136,a=n.c1>e-26&&n.c0<e+38;if(n.lods)for(let o of n.lods){for(let l of o.near)l.im.visible=i,l.cast&&(l.im.castShadow=a);for(let l of o.mid)l.im.visible=!i&&r;for(let l of o.far)l.im.visible=!i&&!r}for(let o of n.nearOnly)o.visible=i;n.nearFlag=i,n.midFlag=r}}_applyAuxLods(e){for(let[,t]of this.chunks){for(let n of t.nearOnly)n.visible=e?!1:!!t.nearFlag;if(t.lods)for(let n of t.lods){for(let i of n.near)i.im.visible=e?!1:!!t.nearFlag;for(let i of n.mid)i.im.visible=(e||!t.nearFlag)&&!!t.midFlag;for(let i of n.far)i.im.visible=(e||!t.nearFlag)&&!t.midFlag}}}_initTerrain(){this.terrainGroup=new Tt,this.terrainGroup.name="terrainTiles",this.group.add(this.terrainGroup),this.tiles=new Map,this._farQueue=[],this._terrainRange=null}_disposeTile(e){let t=this.tiles.get(e);t&&(this.terrainGroup.remove(t.mesh),t.mesh.geometry.dispose(),this.tiles.delete(e))}_clearTerrain(){for(let e of[...this.tiles.keys()])this._disposeTile(e);this._farQueue.length=0}_snapFor(e,t,n){return{l:!n.has(Js(e-1,t)),r:!n.has(Js(e+1,t)),b:!n.has(Js(e,t-1)),t:!n.has(Js(e,t+1))}}_buildNearTile(e,t,n){let i=performance.now(),r=this.road,a={},o=Mi/oi,l=o+3,c=e*Mi,h=t*Mi,u=new Float32Array(l*l),d=new Float32Array(l*l),f=new Float32Array(l*l),g=new Float32Array(l*l);for(let w=0;w<l;w++){let E=h+(w-1)*oi;for(let S=0;S<l;S++){let _=c+(S-1)*oi,M=r.terrainAt(_,E,a),R=w*l+S;if(u[R]=M.y,M.near){g[R]=M.dy>=0?M.dist:-M.dist;let U=M.dist-5.2;U>0&&(M.dy>0?d[R]=(1-ai(.6,4.6,U))*.4:f[R]=ai(.4,2.6,-M.dy)*(1-ai(.8,7.5,U))*.5)}else g[R]=1e3}}if(n.b||n.t){let w=n.b?1:o+1,E=h+(w-1)*oi;for(let S=1;S<=o+1;S++){let _=c+(S-1)*oi,M=Math.floor(_/vn)*vn,R=(_-M)/vn;R>1e-9&&R<1-1e-9&&(u[w*l+S]=r.naturalHeight(M,E)*(1-R)+r.naturalHeight(M+vn,E)*R)}}if(n.l||n.r){let w=n.l?1:o+1,E=c+(w-1)*oi;for(let S=1;S<=o+1;S++){let _=h+(S-1)*oi,M=Math.floor(_/vn)*vn,R=(_-M)/vn;R>1e-9&&R<1-1e-9&&(u[S*l+w]=r.naturalHeight(E,M)*(1-R)+r.naturalHeight(E,M+vn)*R)}}let v=new Float32Array(l*l*3),m=new Float32Array(l*l*2),p=new Float32Array(l*l*3);for(let w=0;w<l;w++){let E=h+(w-1)*oi;for(let S=0;S<l;S++){let _=c+(S-1)*oi,M=w*l+S;v[M*3]=_,v[M*3+1]=u[M],v[M*3+2]=E,m[M*2]=_*.3,m[M*2+1]=E*.3;let R=w>0?w-1:w,U=w<l-1?w+1:w,z=S>0?S-1:S,T=S<l-1?S+1:S,P=(u[w*l+T]-u[w*l+z])/((T-z)*oi),D=(u[U*l+S]-u[R*l+S])/((U-R)*oi),F=Math.hypot(P,D),H=je((F-.85)/1.2,0,1)*.34+ai(.62,.9,bi(_*.075+31,E*.075+7))*.44,B=w<1?1:w>o+1?o+1:w,V=S<1?1:S>o+1?o+1:S,Y=B*l+V;p[M*3]=je(H+d[Y],0,1),p[M*3+1]=f[Y],p[M*3+2]=g[Y]}}let y=new Uint16Array(o*o*6),x=0;for(let w=1;w<=o;w++)for(let E=1;E<=o;E++){let S=w*l+E,_=S+1,M=S+l,R=M+1;y[x++]=S,y[x++]=M,y[x++]=_,y[x++]=_,y[x++]=M,y[x++]=R}let b=new Xe;b.setAttribute("position",new Fe(v,3)),b.setAttribute("uv",new Fe(m,2)),b.setAttribute("aMix",new Fe(p,3)),b.setIndex(new Fe(y,1)),b.computeVertexNormals(),b.computeBoundingSphere();let A=new Ce(b,this.kit.terrainMat);return A.receiveShadow=!0,A.matrixAutoUpdate=!1,A.name="terrain",this.terrainGroup.add(A),this._tileMs+=performance.now()-i,{kind:"near",tx:e,tz:t,mesh:A,snap:n}}_buildFarTile(e,t,n=0){let i=performance.now(),r=this.road,a=Ln/vn,o=a+3,l=e*Ln,c=t*Ln,h=new Float32Array(o*o);for(let y=0;y<o;y++){let x=c+(y-1)*vn;for(let b=0;b<o;b++)h[y*o+b]=r.naturalHeight(l+(b-1)*vn,x)}let u=new Float32Array(o*o*3),d=new Float32Array(o*o*2),f=new Float32Array(o*o*3);for(let y=0;y<o;y++){let x=c+(y-1)*vn;for(let b=0;b<o;b++){let A=l+(b-1)*vn,w=y*o+b;u[w*3]=A,u[w*3+1]=h[w],u[w*3+2]=x,d[w*2]=A*.3,d[w*2+1]=x*.3;let E=y>0?y-1:y,S=y<o-1?y+1:y,_=b>0?b-1:b,M=b<o-1?b+1:b,R=(h[y*o+M]-h[y*o+_])/((M-_)*vn),U=(h[S*o+b]-h[E*o+b])/((S-E)*vn),z=Math.hypot(R,U),T=je((z-.8)/1.2,0,1)*.42+ai(.6,.9,bi(A*.075+31,x*.075+7))*.5;f[w*3]=je(T,0,1),f[w*3+1]=0,f[w*3+2]=1e3}}let g=n?[]:new Uint16Array(a*a*6),v=0;for(let y=1;y<=a;y++)for(let x=1;x<=a;x++){if(n){let S=(x-.5)*vn,M=((y-.5)*vn>=Ln/2?2:0)+(S>=Ln/2?1:0);if(n&1<<M)continue}let b=y*o+x,A=b+1,w=b+o,E=w+1;n?g.push(b,w,A,A,w,E):(g[v++]=b,g[v++]=w,g[v++]=A,g[v++]=A,g[v++]=w,g[v++]=E)}let m=new Xe;m.setAttribute("position",new Fe(u,3)),m.setAttribute("uv",new Fe(d,2)),m.setAttribute("aMix",new Fe(f,3)),m.setIndex(new Fe(n?new Uint16Array(g):g,1)),m.computeVertexNormals(),m.computeBoundingSphere();let p=new Ce(m,this.kit.terrainMat);return p.receiveShadow=!0,p.matrixAutoUpdate=!1,p.name="terrainFar",this.terrainGroup.add(p),this._tileMs+=performance.now()-i,{kind:"far",tx:e,tz:t,mesh:p,mask:n}}_syncTiles(e,t,n){let i=this.road,r=new Set,a=new Set,o={};for(let f=e;f<=t+.01;f+=3){i.frameAt(f,o);let g=Math.floor((o.x-ea)/Ln),v=Math.floor((o.x+ea)/Ln),m=Math.floor((o.z-ea)/Ln),p=Math.floor((o.z+ea)/Ln);for(let y=m;y<=p;y++)for(let x=g;x<=v;x++){let b=qM(x,y);a.has(b)||ym(x*Ln,y*Ln,Ln,o.x,o.z)<=ea*ea&&a.add(b)}g=Math.floor((o.x-$r)/Mi),v=Math.floor((o.x+$r)/Mi),m=Math.floor((o.z-$r)/Mi),p=Math.floor((o.z+$r)/Mi);for(let y=m;y<=p;y++)for(let x=g;x<=v;x++){let b=Js(x,y);r.has(b)||ym(x*Mi,y*Mi,Mi,o.x,o.z)<=$r*$r&&r.add(b)}}this._nearKeys=r;for(let[f,g]of[...this.tiles])if(g.kind==="near"){if(!r.has(f)){this._disposeTile(f);continue}let v=this._snapFor(g.tx,g.tz,r);(v.l!==g.snap.l||v.r!==g.snap.r||v.b!==g.snap.b||v.t!==g.snap.t)&&this._disposeTile(f)}else(!a.has(f)||g.mask!==xm(g.tx,g.tz,r))&&this._disposeTile(f);for(let f of r){if(this.tiles.has(f))continue;let g=Sm(f),v=wm(f);this.tiles.set(f,this._buildNearTile(g,v,this._snapFor(g,v,r)))}let l=this._farQueue;l.length=0;let c=(e+t)*.5;i.frameAt(c,o);for(let f of a)this.tiles.has(f)||l.push(f);let h=o.x,u=o.z,d=f=>{let g=(gm(f)+.5)*Ln-h,v=(vm(f)+.5)*Ln-u;return g*g+v*v};if(l.sort((f,g)=>d(g)-d(f)),n)for(;this._pumpTile(););}_farMaskNow(e,t){return xm(e,t,this._nearKeys||new Set)}_pumpTile(){let e=this._farQueue;for(;e.length;){let t=e.pop();if(this.tiles.has(t))continue;let n=gm(t),i=vm(t);return this.tiles.set(t,this._buildFarTile(n,i,this._farMaskNow(n,i))),!0}return!1}_disposeChunk(e){this.group.remove(e.group),e.group.traverse(t=>{t.name==="road"&&this.roadMeshes.delete(t),t.isInstancedMesh&&t.dispose(),t.isMesh&&t.geometry&&t.geometry.userData&&t.geometry.userData.owned!==!1&&!t.geometry.userData.shared&&t.geometry.dispose()})}setReflectionPass(e){this._applyAuxLods(e);for(let t of this.roadMeshes)t.visible=!e;this.auxRefl=e}setProbePass(e){if(this._applyAuxLods(e),!this.auxRefl)for(let t of this.roadMeshes)t.visible=!0}_addTreeSet(e,t,n){let i=t.length;if(!i)return null;let r=this._m,a=this._q,o=this._e,l=this._v,c=this._s,h=(v,m,p)=>{let y=new vs(v,m,i);return y.castShadow=!!p,y.receiveShadow=!1,y},u=(n.near||[]).map(v=>({im:h(v.geo,v.mat,n.castShadow&&v.cast!==!1),cast:!!(n.castShadow&&v.cast!==!1)})),d=(n.mid||[]).map(v=>({im:h(v.geo,v.mat,!1)})),f=n.far?[{im:h(n.far.geo,n.far.mat,!1)}]:[],g=[...u,...d,...f];for(let v=0;v<i;v++){let m=t[v];a.setFromEuler(o.set(m.tx,m.rot,m.tz,"YXZ")),l.set(m.x,m.y,m.z),c.set(m.h*m.w,m.h,m.h*m.w),r.compose(l,a,c);for(let p of g)p.im.setMatrixAt(v,r)}for(let v of g)v.im.instanceMatrix.needsUpdate=!0,v.im.computeBoundingSphere?.(),v.im.visible=!1,e.add(v.im);return{near:u,mid:d,far:f}}_buildChunk(e){let t=performance.now(),n=t,i=this.timing||(this.timing={}),r=E=>{let S=performance.now();i[E]=(i[E]||0)+(S-n),n=S},a=this.road,o=this.kit,l=e*nt,c=l+nt,h=new Tt;h.name="chunk"+e;let u=[],d=[],f=un((this.seed^2654435769)+Math.imul(e+1,2246822507)>>>0);a.ensure(c+240);let g=this.mode,v=g==="sakura",m=g==="fuji",p={},y={x:0,y:0,z:0,dist:0,dy:0,near:!1},x=(E,S)=>{let _=S.x+S.rx*E,M=S.z+S.rz*E,R=a.terrainAt(_,M,p);return y.x=_,y.z=M,y.y=R.y,y.dist=R.near?R.dist:1e9,y.dy=R.dy,y.near=R.near,y},b=E=>-a.valleySide(E),A={},w=(E,S)=>{let M=a.terrainAt(E+.9,S,A).y-a.terrainAt(E-.9,S,A).y,R=a.terrainAt(E,S+.9,A).y-a.terrainAt(E,S-.9,A).y;return Math.hypot(M,R)/(2*.9)};{let S=Math.ceil(nt/1.6),_=[-li,-li*.74,-li*.38,0,li*.38,li*.74,li],M=_.length,R=S+1,U=new Float32Array(R*M*3),z=new Float32Array(R*M*2),T=new Float32Array(R*M*2),P=[],D={};for(let B=0;B<R;B++){let V=l+B/S*nt;a.frameAt(V,D);for(let Y=0;Y<M;Y++){let W=_[Y],O=B*M+Y;U[O*3]=D.x+D.rx*W,U[O*3+1]=D.y+.012-Math.abs(W)*.006,U[O*3+2]=D.z+D.rz*W,U[O*3+1]+=(1-Math.abs(W)/li)*.035,z[O*2]=W/4.6+.5,z[O*2+1]=V/4.6,T[O*2]=W,T[O*2+1]=V}}for(let B=0;B<S;B++)for(let V=0;V<M-1;V++){let Y=B*M+V,W=Y+1,O=Y+M,q=O+1;P.push(Y,W,O,W,q,O)}let F=new Xe;F.setAttribute("position",new Fe(U,3)),F.setAttribute("uv",new Fe(z,2)),F.setAttribute("aRoad",new Fe(T,2)),F.setIndex(P),F.computeVertexNormals();let H=new Ce(F,o.roadMat);H.receiveShadow=!0,H.name="road",h.add(H),this.roadMeshes.add(H)}r("road");{let S=Math.ceil(nt/1.6),_=S+3,M={};for(let R of[-1,1]){let U=[],z=[],T=[];for(let F=0;F<_;F++){let H=l+(F-1)*1.6;a.frameAt(H,M);let B=(bi(H*.37+R*7.1,3.3)-.5)*.3,V=(bi(H*.23+R*2.9,8.7)-.5)*.5,Y=[li-.02,li+.15,5.02+B,5.66+V+B*.6],W=[0,.17,.42,.86];for(let O=0;O<4;O++){let q=R*Y[O],Z,te,J;if(O===0)Z=M.x+M.rx*q,J=M.z+M.rz*q,te=M.y+.012-Math.abs(q)*.006-.002;else if(O===1)Z=M.x+M.rx*q,J=M.z+M.rz*q,te=M.y-.028+(bi(H*1.1,R*4.4)-.5)*.02;else{let ce=x(q,M);Z=ce.x,J=ce.z,te=Math.max(ce.y+.045,M.y-.15)}U.push(Z,te,J),z.push(W[O]*1.25,H*.95)}}for(let F=0;F<_-1;F++)for(let H=0;H<3;H++){let B=F*4+H,V=B+1,Y=B+4,W=Y+1;R>0?T.push(B,Y,V,V,Y,W):T.push(B,V,Y,V,W,Y)}let P=new Xe;P.setAttribute("position",new ye(U,3)),P.setAttribute("uv",new ye(z,2)),P.setIndex(T),P.computeVertexNormals();let D=new Ce(P,o.gravelMat);D.receiveShadow=!0,D.name="shoulder",h.add(D)}}r("shoulder");{let S=[[0,0],[.08,.05],[.22,.082],[.36,.058],[.5,.014],[.64,.058],[.78,.082],[.92,.05],[1,0]],_=1,M=4,R=Math.ceil(nt/_),U=-M-2,z=R+M+2,T=z-U+1,P=ne=>ne-U,D=new Array(T),F=new Int8Array(T),H=new Int8Array(T),B=new Int16Array(T),V=new Int16Array(T);for(let ne=0;ne<T;ne++){let se=l+(U+ne)*_;D[ne]=se,F[ne]=a.valleySide(se)>0?1:-1}let Y=S.length,W=[],O=[],q=[],Z=[],te=[],J={},ce=(ne,se,Ee)=>{a.frameAt(se,J);for(let k=0;k<Y;k++){let be=S[k][0],re=S[k][1]*(Ee?.5:1),Se=ne*(4.27-re),he=Ee?.045+be*.07:.4+be*.33;W.push(J.x+J.rx*Se,J.y+he,J.z+J.rz*Se),O.push(se*.4,be*(Ee?.22:1))}};for(let ne of[-1,1]){let se=-1e9;for(let k=0;k<T;k++)F[k]===ne&&(se=k),B[k]=se;se=1e9;for(let k=T-1;k>=0;k--)F[k]===ne&&(se=k),V[k]=se;for(let k=0;k<T;k++)H[k]=k-B[k]<=M||V[k]-k<=M?1:0;let Ee=0;for(;Ee<T;){if(!H[Ee]){Ee++;continue}let k=Ee;for(;k+1<T&&H[k+1];)k++;let be=Math.max(Ee,P(-1)),re=Math.min(k,P(R+1));if(re-be>=1){let Se=W.length/3,he=[],Be=Ee>=P(2),Ne=k<=P(R-2);Be&&he.push([D[be]-_,!0]);for(let j=be;j<=re;j++)he.push([D[j],!1]);Ne&&he.push([D[re]+_,!0]);for(let j=0;j<he.length;j++)ce(ne,he[j][0],he[j][1]);for(let j=0;j<he.length-1;j++)for(let le=0;le<Y-1;le++){let ie=Se+j*Y+le,ae=ie+1,Te=ie+Y,me=Te+1;ne<0?q.push(ie,ae,Te,ae,me,Te):q.push(ie,Te,ae,ae,Te,me)}let I=D[be],C=D[re];for(let j=I+.35;j<=C-.05;j+=4)a.frameAt(j,J),Z.push(J.x+J.rx*ne*(4.27+.075),J.y+.27,J.z+J.rz*ne*(4.27+.075),J.h);for(let j=I+1.2;j<=C-.4;j+=16)a.frameAt(j,J),te.push(J.x+J.rx*ne*(4.27-.085),J.y+.62,J.z+J.rz*ne*(4.27-.085),J.h)}Ee=k+1}}if(W.length){let ne=new Xe;ne.setAttribute("position",new ye(W,3)),ne.setAttribute("uv",new ye(O,2)),ne.setIndex(q),ne.computeVertexNormals();let se=new Ce(ne,o.metalDS);se.castShadow=!0,se.receiveShadow=!0,se.name="guardrail",h.add(se);let Ee=new ii(.085,.86,.15),k=new vs(Ee,o.metalMat,Z.length),be=this._m;for(let he=0;he<Z.length;he++){let Be=Z[he];this._q.setFromEuler(this._e.set(0,Be[3],0)),be.compose(this._v.set(Be[0],Be[1],Be[2]),this._q,this._s.set(1,1,1)),k.setMatrixAt(he,be)}k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,k.computeBoundingSphere?.(),k.name="railPosts",h.add(k);let re=new ii(.06,.09,.03),Se=new vs(re,o.reflMat,te.length);for(let he=0;he<te.length;he++){let Be=te[he];this._q.setFromEuler(this._e.set(0,Be[3],0)),be.compose(this._v.set(Be[0],Be[1],Be[2]),this._q,this._s.set(1,1,1)),Se.setMatrixAt(he,be)}Se.instanceMatrix.needsUpdate=!0,Se.computeBoundingSphere?.(),h.add(Se)}}r("rail");{let E={pos:[],nor:[],col:[],idx:[]},S={},_=new ge,M=new ge,R=new ge,U=new L,z=new L(0,1,0),T=new L,P=new L,D=new Rn,F=new L(1,1,1),H=W=>(U.set(W.rx,0,W.rz),T.set(-Math.sin(W.h),0,-Math.cos(W.h)),_.makeBasis(U,z,T),_),B=(W,O,q,Z,te,J,ce,ne,se,Ee,k,be,re=_m,Se=0,he=0)=>{H(W),P.set(O,q,Z),_.setPosition(P),M.compose(new L(te,J,ce),new Rn().setFromEuler(new Xs(he||0,Se||0,k||0,"YXZ")),new L(ne,se,Ee)),R.multiplyMatrices(_,M),ac(E,re,R,be[0],be[1],be[2])},V=(W,O,q,Z,te,J,ce,ne)=>{let se=Z-W,Ee=te-O,k=J-q,be=Math.hypot(se,Ee,k);if(be<1e-4)return;U.set(se/be,Ee/be,k/be),T.crossVectors(U,z),T.lengthSq()<1e-8&&T.set(1,0,0),T.normalize();let re=QM.crossVectors(T,U).normalize();_.makeBasis(U,re,T),_.setPosition((W+Z)*.5,(O+te)*.5,(q+J)*.5),M.makeScale(be,ce,ce),R.multiplyMatrices(_,M),ac(E,_m,R,ne[0],ne[1],ne[2])},Y=-1e9;for(let W=l-3;W<=c+3;W+=1.5){if(a.frameAt(W,S),Math.abs(S.k)<.044||W-Y<5.6)continue;Y=W;let O=S.k>0,Z=(O?1:-1)*5.45,te=x(Z,S),J=te.x,ce=te.z,ne=Math.max(te.y,S.y-.09)+1.16;B(S,J,ne,ce,0,0,0,.98,.52,.05,0,[.78,.78,.74]),B(S,J,ne,ce,-.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),B(S,J,ne,ce,.33,-.55,-.02,.06,1.35,.06,0,[.3,.31,.32]),B(S,J,ne,ce,0,.245,.028,.96,.035,.012,0,[.06,.06,.06]),B(S,J,ne,ce,0,-.245,.028,.96,.035,.012,0,[.06,.06,.06]);let se=O?1:-1;for(let Ee=0;Ee<3;Ee++){let k=-.29+Ee*.29;B(S,J,ne,ce,k-se*.045,.072,.034,.25,.062,.014,.86*se,[1.05,.36,.02]),B(S,J,ne,ce,k-se*.045,-.072,.034,.25,.062,.014,-.86*se,[1.05,.36,.02])}}for(let W=0;W<Math.ceil(nt/16);W++){let O=l+6+W*16;a.frameAt(O,S);let q=b(O)*4.86,Z=x(q,S),te=Math.max(Z.y,S.y-.09),J=Z.x,ce=Z.z;B(S,J,te+.33,ce,0,0,0,.075,.86,.075,0,[.8,.81,.78]),B(S,J,te+.6,ce,0,0,.04,.078,.1,.012,0,[1,.3,.02]),B(S,J,te+.6,ce,0,0,0,.08,.03,.082,0,[.1,.1,.1])}for(let W=0;W<4;W++){let O=l+3.2+W*9+(f()-.5)*1.5;a.frameAt(O,S);let q=b(O)*3.94,Z=S.x+S.rx*q,te=S.z+S.rz*q,J=e1(S,q)+.008;B(S,Z,J,te,0,0,0,.46,.016,.32,0,[.16,.165,.175]);for(let ce=0;ce<4;ce++)B(S,Z,J,te,0,.01,-.105+ce*.07,.36,.01,.032,0,[.025,.027,.03])}for(let W=0;W<15;W++){let O=l+f()*nt,q=f()<.64?b(O):-b(O),Z=.14+f()*f()*1.15,te=q*(li+Z*.55);a.frameAt(O,S);let J=x(te,S),ce=Math.max(J.y,S.y-.1)-.005+(Z<.35?.03:0),ne=.045+f()*f()*.13;this._q.setFromEuler(this._e.set(f()*6.28,f()*6.28,f()*6.28)),this._m.compose(this._v.set(J.x,ce,J.z),this._q,this._s.set(ne,ne*(.55+f()*.35),ne*(.8+f()*.4)));let se=.2+f()*.26;ac(E,jM[W%3],this._m,se*1.06,se,se*.9)}{let W=[.21,.185,.155],O=[.18,.165,.15],q=[.6,.61,.58],Z=[.032,.036,.044],te=new Map,J=be=>{if(te.has(be))return te.get(be);let re=JM(a,this.seed,be),Se=re?Object.assign(re,{fr:re.f,top:re.y+re.h}):null;return te.set(be,Se),Se},ce=(be,re)=>({x:be.x+be.fr.rx*re,y:be.top-.62,z:be.z+be.fr.rz*re}),ne=Math.ceil((l-14)/Zs),se=Math.floor((c+14)/Zs);for(let be=ne;be<=se;be++){let re=J(be),Se=re&&re.fr;if(!(!re||re.s<l||re.s>=c)){B(Se,re.x,re.y-.3,re.z,0,(re.h+.3)*.5,0,.26,re.h+.3,.26,0,W,KM),B(Se,re.x,re.y,re.z,0,re.h-.72,0,2.04,.11,.1,0,O);for(let he of[-.86,-.3,.3,.86])B(Se,re.x,re.y,re.z,he,re.h-.65,0,.09,.18,.09,0,q,Mm)}}let Ee=Math.floor((l-Zs-40)/Zs),k=Math.ceil((c+40)/Zs);for(let be=Ee;be<k;be++){let re=(be+.5)*Zs+11;if(re<l||re>=c)continue;let Se=J(be),he=J(be+1);if(!(!Se||!he))for(let Be=0;Be<4;Be++){let Ne=[-.86,-.3,.3,.86][Be],I=ce(Se,Ne),C=ce(he,Ne),j=.5+Xi(be*11+7+Be*3,Be*13+2)*.4,le=7,ie=I.x,ae=I.y,Te=I.z;for(let me=1;me<=le;me++){let we=me/le,Pe=I.x+(C.x-I.x)*we,ze=I.z+(C.z-I.z)*we,oe=I.y+(C.y-I.y)*we-4*j*we*(1-we);V(ie,ae,Te,Pe,oe,ze,.024,Z),ie=Pe,ae=oe,Te=ze}}}}if(a._planLog)for(let W of a._planLog){if(W.kind!=="hairpin")continue;let O=(W.s0+W.s1)*.5;if(O<l||O>=c)continue;a.frameAt(Math.max(4,W.s0-3.5),S);let q=W.h1>W.h0?1:-1,Z=x(q*5.5,S);if(Z.dist<5.2||Math.abs(Z.y-S.y)>2.4)continue;let te=Math.max(Z.y,S.y-.1),J=Z.x,ce=Z.z;B(S,J,te,ce,0,1.42,0,.085,2.95,.085,0,[.5,.52,.52],Mm);let ne=-q*.58;B(S,J,te,ce,0,2.3,.03,.84,.84,.05,0,[.86,.3,.05],bm,ne,Math.PI/2),B(S,J,te,ce,0,2.3,.058,.65,.65,.04,0,[.66,.72,.78],bm,ne,Math.PI/2)}for(let W=Math.ceil((l-60)/100);W<=Math.floor((c-60)/100);W++){let O=60+W*100;if(O<l||O>=c)continue;a.frameAt(O,S);let q=x(b(O)*5.02,S);if(q.dist<4.9||Math.abs(q.y-S.y)>1.2)continue;let Z=Math.min(Math.max(q.y,S.y-.1),S.y+1.1),te=q.x,J=q.z;B(S,te,Z,J,0,.36,0,.17,.8,.13,0,[.74,.75,.71]),B(S,te,Z,J,0,.8,0,.19,.1,.15,0,[.62,.14,.06]),B(S,te,Z,J,0,.42,.068,.11,.34,.012,0,[.15,.16,.17])}for(let W=0;W<3;W++){let O=l+f()*nt;a.frameAt(O,S);let q=f()<.6?b(O):-b(O),Z=x(q*(Ht+1.5+f()*6.2),S);if(Z.dist<5.9||Math.abs(Z.y-S.y)>5||w(Z.x,Z.z)>.86)continue;let te=.9,J=(a.terrainAt(Z.x+te,Z.z,A).y-a.terrainAt(Z.x-te,Z.z,A).y)/(2*te),ce=(a.terrainAt(Z.x,Z.z+te,A).y-a.terrainAt(Z.x,Z.z-te,A).y)/(2*te),ne=Math.atan2(J,ce)+(f()-.5)*.55,se=2.1+f()*2.7,Ee=.17+f()*.13,k=.2+f()*.1;this._q.setFromEuler(this._e.set((f()-.5)*.12,ne,Math.PI/2,"YXZ")),this._m.compose(this._v.set(Z.x,Z.y+Ee*.52,Z.z),this._q,this._s.set(Ee*2,se,Ee*2)),ac(E,ZM,this._m,k*1.12,k*.98,k*.84)}if(E.idx.length){let W=new Xe;W.setAttribute("position",new ye(E.pos,3)),W.setAttribute("normal",new ye(E.nor,3)),W.setAttribute("color",new ye(E.col,3)),W.setIndex(E.idx);let O=new Ce(W,o.propsMat);O.castShadow=!1,O.receiveShadow=!0,O.name="props",h.add(O)}}r("props");{let E=new Map,S={},_=(U,z,T,P,D,F,H,B,V,Y,W,O)=>{a.frameAt(T,S);let q=x(P,S);if(q.dist<Y||W!==void 0&&q.dy<W||O!==void 0&&w(q.x,q.z)>O)return!1;let Z=this.assets.rockSets[U],te=Z.variants[z%Z.variants.length];this._q.setFromEuler(this._e.set(H,F,B,"YXZ")),this._m.compose(this._v.set(q.x,q.y-V,q.z),this._q,this._s.set(D,D*(.85+.3*f()),D));let J=te.clone().applyMatrix4(this._m);return J.userData={},E.has(Z.mat)||E.set(Z.mat,[]),E.get(Z.mat).push(J),!0},M=f()<.72?1:2;for(let U=0;U<M;U++){let z=l+2+f()*(nt-4),T=b(z),P=1.4+f()*5.4,D=f()<.6?0:1,F=D===0?f()<.62?2:1:f()<.5?1:3,H=2+f()*2.8;_(D,F,z,T*(Ht+P),H,f()*6.28,(f()-.5)*.4,(f()-.5)*.4,.55+H*.12,5.7,.2)}if(f()<.22){let U=l+8+f()*(nt-16),T=this.assets.rockSets[2];a.frameAt(U,S);let D=b(U)*(Ht+4.2),F=x(D,S);if(F.dist>7.2&&F.dy>1.4&&F.dy<5.5&&w(F.x,F.z)<.95){let H=2.2+f()*1.2;this._q.setFromEuler(this._e.set((f()-.5)*.2,-S.h+Math.PI*.5+(f()-.5)*.5,0,"YXZ")),this._m.compose(this._v.set(F.x,F.y-H*.46,F.z),this._q,this._s.set(H*1.2,H*.72,H*.8));let B=T.variants[0].clone().applyMatrix4(this._m);E.has(T.mat)||E.set(T.mat,[]),E.get(T.mat).push(B)}}let R=3+Math.floor(f()*2);for(let U=0;U<R;U++){let z=l+f()*nt,T=b(z),P=f()<.7,D=P?.45+f()*7.5:.8+f()*4.5,F=P?T*(Ht+D):-T*(Ht+D),H=.5+f()*f()*1.9,B=f()<.55?0:1,V=B===0?2:f()<.5?1:3;_(B,V,z,F,H,f()*6.28,(f()-.5)*.5,(f()-.5)*.5,H*.22+.08,5.4,void 0,1.02)}for(let[U,z]of E){let T=Ks(z);if(z.forEach(D=>D.dispose()),!T)continue;let P=new Ce(T,U);P.castShadow=!1,P.receiveShadow=!0,P.name="rocks",h.add(P)}}r("rocks");{let E={},S=(z,T,P,D,F,H)=>{if(!z||!z.variants.length||T<=0)return;let B=z.variants.filter(q=>(q.index?q.index.count:q.attributes.position.count)/3<360),V=B.length?B:z.variants,Y=[];for(let q=0;q<T;q++){let Z=l+f()*nt,te=P[Math.floor(f()*P.length)],J=b(Z),ce=f()<.62?J:-J,ne=(f()-.5)*2.6,se=Math.max(.25,te+ne*.5+.2),Ee=ce>0?Ht+se:-(Ht+se*.92);a.frameAt(Z,E);let k=x(Ee,E),be=F*(.7+f()*.7)*H,re=V[Math.floor(f()*V.length)],Se=f()*6.28,he=ce===J?-.25-f()*.25:.18+f()*.25;k.dist<5.35||Math.abs(k.y-E.y)>7||w(k.x,k.z)>.86||(this._q.setFromEuler(this._e.set(he*.8,Se,he*.5,"YXZ")),this._m.compose(this._v.set(k.x,k.y-.04,k.z),this._q,this._s.set(be,be,be)),Y.push(re.clone().applyMatrix4(this._m)))}let W=Ks(Y);if(Y.forEach(q=>q.dispose()),!W)return;let O=new Ce(W,z.mat);O.castShadow=!1,O.receiveShadow=!0,O.name="veg",O.visible=!1,h.add(O),u.push(O)},_=this.quality.fernChance*(v?.75:1);S(this.assets.fern,Math.round((10+Math.floor(f()*5))*_),[.35,1.2,2.4,3.8,5.4,7.2],0,1,1),S(this.assets.grass,Math.round((18+Math.floor(f()*7))*_),[.15,.6,1.3,2.2,3.5,5.2],0,.66,1);let M=v?3:7,R=[];for(let z=0;z<M;z++){let T=l+f()*nt,P=b(T),D=f()<.66?P:-P,F=.3+f()*1.8,H=D>0?Ht+F:-(Ht+F);a.frameAt(T,E);let B=x(H,E),V=.8+f()*1.1,Y=f()*6.28,W=(f()-.5)*.3;B.dist<5.25||w(B.x,B.z)>.88||(this._q.setFromEuler(this._e.set(0,Y,W,"YXZ")),this._m.compose(this._v.set(B.x,B.y-.06,B.z),this._q,this._s.set(V,V,V)),R.push(o.shrub.clone().applyMatrix4(this._m)))}let U=Ks(R);if(R.forEach(z=>z.dispose()),U){let z=new Ce(U,o.foliageMat);z.visible=!1,z.name="shrubs",h.add(z),u.push(z)}{let z=[],T=[],P=[],D=[],F=new ge,H=new ge,B=new L,V=v||m?[Hn[0],Hn[1],Hn[2],Hn[3],Hn[4],Hn[4],Hn[5]]:[Hn[0],Hn[1],Hn[1],Hn[2],Hn[2],Hn[4]],Y=v?16:m?Math.round(9+f()*4):7;for(let q=0;q<Y;q++){let Z=l+f()*nt,te=f()<.7?b(Z):-b(Z),J=.35+f()*f()*4.4,ce=te>0?Ht+J:-(Ht+J*.9);a.frameAt(Z,E);let ne=x(ce,E),se=ne.y-.03,Ee=.55+f()*.5,k=V[Math.floor(f()*V.length)],be=f()*6.28;if(ne.dist<5.3||w(ne.x,ne.z)>.86)continue;let re=ne.x,Se=ne.z;for(let he=0;he<2;he++){let Be=be+he*1.5708;F.makeTranslation(re,se,Se),H.makeRotationY(Be),F.multiply(H),B.set(Math.sin(Be)*.25,.92,Math.cos(Be)*.25).normalize(),$M(z,T,P,D,F,Ee*1.15,Ee,k,B)}}let W=new Xe;W.setAttribute("position",new ye(z,3)),W.setAttribute("normal",new ye(T,3)),W.setAttribute("uv",new ye(P,2)),W.setIndex(D);let O=new Ce(W,o.tuftMat);O.castShadow=!1,O.receiveShadow=!0,O.name="tufts",O.visible=!1,h.add(O),u.push(O)}}r("veg");{let E={},S=[],_=(z,T,P,D=1)=>{let F=.3*P*D,H=T<0?-1:1,B=Math.max(Math.abs(T),5+F);a.frameAt(z,E);let V=x(H*B,E);return V.dist<4.85+F*.9||w(V.x,V.z)>.86?!1:(S.push({x:V.x,y:V.y-.28,z:V.z,h:P,w:D,rot:f()*6.28,tx:(f()-.5)*.07,tz:(f()-.5)*.07}),!0)},M=this.quality.treeChance;if(v){let z=Math.round(8*M),T=Math.round(7*M);for(let P=0;P<z;P++){let D=l+f()*nt,F=6.5+Math.pow(f(),1.3)*62;_(D,b(D)*(Ht+F),12+f()*9,1+f()*.24)}for(let P=0;P<T;P++){let D=l+f()*nt,F=9+Math.pow(f(),1.35)*104;_(D,-b(D)*(Ht+F),16+f()*11+ai(10,46,F)*6,1+f()*.24)}}else{let z=Math.round((m?22:25)*M);for(let P=0;P<z;P++){let D=l+f()*nt,F=b(D),H=3.1+Math.pow(f(),1.5)*68,B=11.5+f()*10+ai(14,55,H)*2.5;_(D,F*(Ht+H),B,1+f()*.28)}let T=Math.round((m?20:27)*M);for(let P=0;P<T;P++){let D=l+f()*nt,F=b(D),H=3+Math.pow(f(),1.42)*112,B=ai(8,46,H),V=15+f()*11+B*8;_(D,-F*(Ht+H),V,1+f()*.28)}for(let P=0;P<3;P++){let D=l+f()*nt,F=b(D),H=P<2?F:-F,B=2.8+f()*4.2;_(D,H*(Ht+B),13+f()*8,1.05+f()*.25)}}let R=this._addTreeSet(h,S,{near:[{geo:o.near.foliage,mat:o.foliageMat},{geo:o.near.trunk,mat:o.barkMat}],castShadow:!0,mid:[{geo:o.mid.foliage,mat:o.foliageMat}],far:{geo:o.far,mat:o.farMat}});if(R&&d.push(R),v||m){let z=[],T=(D,F,H,B=1)=>{let V=.58*H*B,Y=F<0?-1:1,W=Math.max(Math.abs(F),5.5+V*.62);a.frameAt(D,E);let O=x(Y*W,E);return O.dist<5.2+V*.55||w(O.x,O.z)>.86?!1:(z.push({x:O.x,y:O.y-.14,z:O.z,h:H,w:B,rot:f()*6.28,tx:(f()-.5)*.08,tz:(f()-.5)*.08}),!0)};if(v){let D=Math.round(21*M),F=Math.round(23*M);for(let H=0;H<D;H++){let B=l+f()*nt,V=b(B),Y=2.5+Math.pow(f(),1.45)*54;T(B,V*(Ht+Y),7.2+f()*4.2+ai(12,50,Y)*1.8,.92+f()*.32)}for(let H=0;H<F;H++){let B=l+f()*nt,V=b(B),Y=2.3+Math.pow(f(),1.4)*92;T(B,-V*(Ht+Y),8.4+f()*4.6+ai(8,46,Y)*3.4,.92+f()*.32)}for(let H=0;H<4;H++){let B=l+(H+.22+f()*.6)*(nt/4.2),V=b(B),Y=H<3?-V:V,W=1.75+f()*2.1;T(B,Y*(Ht+W),8.6+f()*2.6,1.02+f()*.24)}}else{for(let D=0;D<6;D++){let F=l+f()*nt,H=b(F),B=D<4,V=2.4+f()*(B?24:42);T(F,B?H*(Ht+V):-H*(Ht+V),6.8+f()*3.6,.9+f()*.28)}for(let D=0;D<2;D++){let F=l+f()*nt,H=b(F),B=D===0?H:-H,V=2+f()*2.2;T(F,B*(Ht+V),7.6+f()*2.4,1+f()*.22)}}let P=this._addTreeSet(h,z,{near:[{geo:o.sakuraNear.foliage,mat:o.blossomMat},{geo:o.sakuraNear.trunk,mat:o.sakuraBarkMat}],castShadow:!0,mid:[{geo:o.sakuraMid.foliage,mat:o.blossomMat},{geo:o.sakuraMid.trunk,mat:o.sakuraBarkMat}],far:{geo:o.sakuraFar,mat:o.farBlossomMat}});P&&d.push(P)}let U={ci:e,c0:l,c1:c,group:h,nearOnly:u,lods:d};this.chunks.set(e,U)}r("trees"),this.group.add(h),this.buildCount++,this.buildMs+=performance.now()-t}};var lc=null;function Vu(){if(lc)return lc;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.16,"rgba(255,255,255,0.92)"),t.addColorStop(.34,"rgba(255,255,255,0.44)"),t.addColorStop(.62,"rgba(255,255,255,0.11)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),lc=new ln(s),lc}function t1(s,e,t){let n=new Hi({map:Vu(),color:s,blending:mn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ms(n);return i.scale.set(e,e,1),i}function Wu(s=16771524){let t=new ki(.09,2.35,17,22,6,!0);t.translate(0,-17/2,0),t.rotateX(-Math.PI/2);let n=t.attributes.position,i=new Float32Array(n.count*3),r=new pe(s);for(let l=0;l<n.count;l++){let c=n.getZ(l),h=Math.min(1,Math.max(0,c/17)),u=Math.pow(1-h,1.6)*Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*.9;i[l*3]=r.r*u,i[l*3+1]=r.g*u,i[l*3+2]=r.b*u}t.setAttribute("color",new Fe(i,3));let a=new Ut({vertexColors:!0,transparent:!0,opacity:.1,blending:mn,depthWrite:!1,side:ut,fog:!1}),o=new Ce(t,a);return o.renderOrder=6,o.frustumCulled=!1,o}function Xu(s,e,t){let n=t.x-e.x,i=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,i,r)||1;s.position.copy(e),s.rotation.order="YXZ",s.rotation.y=Math.atan2(n,r),s.rotation.x=-Math.asin(i/a)}var cc={FL:new L(.68,.305,1.275),FR:new L(-.68,.305,1.275),RL:new L(.695,.305,-1.135),RR:new L(-.695,.305,-1.135)};function Rm(s){return(s||"").replace(/^(sprinterMAT_|truenoMAT_|tireMAT_)/,"")}function n1(s){return/Tyre_0014|Tire_Brake_265|Tire_Disk_089|Tire_Hub_07/.test(s)}function Am(s,e){let t=e.map||null;switch(s){case"paint":return new cn({map:t,normalMap:e.normalMap||null,color:t?12829115:12368565,metalness:.06,roughness:.38,clearcoat:.85,clearcoatRoughness:.07,envMapIntensity:.5,normalScale:e.normalScale?e.normalScale.clone():new fe(1,1)});case"trim":return new it({map:t,color:11842221,roughness:.62,metalness:.1,envMapIntensity:.46});case"carbon":return new it({map:t,color:9079434,roughness:.36,metalness:.25,envMapIntensity:1.1});case"glass":return new cn({color:726040,roughness:.03,metalness:0,transparent:!0,opacity:.58,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:ut});case"glassClear":return new cn({map:t,color:7306372,roughness:.06,metalness:0,transparent:!0,opacity:.42,envMapIntensity:2,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1,side:ut});case"frontLamp":return new it({map:t,color:16052970,emissive:16773590,emissiveMap:t,emissiveIntensity:1.6,roughness:.16,metalness:.15,envMapIntensity:1.4});case"frontAmber":return new it({map:t,color:16758088,emissive:16747034,emissiveMap:t,emissiveIntensity:.85,roughness:.2,metalness:0,envMapIntensity:1.2});case"frontFog":return new it({map:t,color:16766596,emissive:16757818,emissiveMap:t,emissiveIntensity:1.5,roughness:.22,metalness:0,envMapIntensity:1.1});case"tailLamp":return new it({map:t,color:3802373,emissive:16718864,emissiveIntensity:.65,roughness:.18,metalness:0,envMapIntensity:1.3});case"tailAmber":return new it({map:t,color:4856836,emissive:16734740,emissiveIntensity:.15,roughness:.2,metalness:0,envMapIntensity:1.2});case"tire":return new it({map:t,color:8026746,roughness:.93,metalness:0,envMapIntensity:.32});case"rim":return new it({map:t,color:11843772,metalness:.72,roughness:.34,envMapIntensity:1.6});case"brake":return new it({map:t,color:8290950,metalness:.65,roughness:.46,envMapIntensity:1.2});case"interior":return new it({map:t,color:4867650,roughness:.85,metalness:0,envMapIntensity:.35});default:return new it({map:t,color:16777215,roughness:.5,metalness:.25,envMapIntensity:1})}}function i1(s,e){let t=s,n=Rm(e);return/Lights_093/.test(n)?/RearKit/.test(t)?"tailLamp":"frontLamp":n==="orange_glass"?/RearKit/.test(t)?"tailAmber":"frontAmber":n==="yellow"?"frontFog":n==="phong3"?"tailLamp":/Carpaint_004/.test(n)?/SM_Interior/.test(t)?"interior":"paint":/Glass_203/.test(n)?"glassClear":/Glass_056/.test(n)?"glass":/Carbon1/.test(n)?"carbon":"trim"}function s1(s){return/Tyre_0014/.test(s)?"tire":/Tire_Hub_07/.test(s)?"rim":(/Tire_Brake_265/.test(s),"brake")}async function Cm(s){let e=await new Promise((R,U)=>new Rs(s).load(Dp,R,void 0,U));e.scene.updateMatrixWorld(!0);let t=new ge().makeScale(100,100,100),n=new Map,i=(R,U,z)=>{let T=R+"|"+(U?U.uuid:"x");if(!n.has(T)){let P=z(R,U||{});P.name=R,n.set(T,P)}return n.get(T)},r=new Map,a={FL:new Map,FR:new Map,RL:new Map,RR:new Map},o=new L;e.scene.traverse(R=>{if(!R.isMesh)return;let U=new ge().multiplyMatrices(t,R.matrixWorld),z=R.material&&R.material.name||"",T=Ou(R,U);if(T.computeBoundingBox(),n1(z)){o.setFromMatrixPosition(U);let P="FL",D=1e9;for(let Y of["FL","FR","RL","RR"]){let W=Math.abs(o.x-cc[Y].x)+Math.abs(o.z-cc[Y].z);W<D&&(D=W,P=Y)}z.includes("Tyre")&&T.boundingBox.max.z-T.boundingBox.min.z>.9;let F=cc[P];T.translate(-F.x,-F.y,-F.z),T.computeBoundingBox();let H=s1(Rm(z)),B=i(H,R.material,Am),V=a[P];V.has(B)||V.set(B,[]),V.get(B).push(T)}else{let P=(R.name||"")+"|"+(R.parent&&R.parent.name||""),D=i1(P,z),F=i(D,R.material,Am);r.has(F)||r.set(F,[]),r.get(F).push(T)}});let l=new Tt;l.name="ae86";let c=new Tt;c.name="bodyModel",l.add(c);let h=0,u=(R,U)=>{for(let[z,T]of R){let P=Ks(T);if(T.forEach(F=>F.dispose()),!P)continue;let D=new Ce(P,z);D.castShadow=!0,D.receiveShadow=!0,(z.name==="glass"||z.name==="glassClear")&&(D.renderOrder=4,D.castShadow=!1,D.receiveShadow=!1),U.add(D),h+=P.index.count/3}};u(r,c);let d={};for(let R of["FL","FR","RL","RR"]){let U=cc[R].clone(),z=new Tt;z.position.copy(U),z.name="steer_"+R,c.add(z);let T=new Tt;T.name="spin_"+R,z.add(T),u(a[R],T),d[R]={steer:z,spin:T,center:U,isFront:R[0]==="F"}}let f={};for(let R of n.values())(R.name==="frontLamp"||R.name==="frontAmber"||R.name==="frontFog"||R.name==="tailLamp")&&(f[R.name]=R);c.updateMatrixWorld(!0);let g=[new L(.49,.555,1.955),new L(-.49,.555,1.955)],v=[new L(.305,.262,2.07),new L(-.305,.262,2.07)],m=[new L(.66,.45,2.035),new L(-.66,.45,2.035)],p=[new L(.6,.705,-2.02),new L(-.6,.705,-2.02)],y={head:[],fog:[],ind:[],tail:[]},x=(R,U,z,T,P)=>{let D=t1(z,T,P);return D.position.copy(U),c.add(D),R.push(D),D};for(let R of g)x(y.head,R,16773850,.78,.95),x(y.head,R,16775920,.3,1);for(let R of v)x(y.fog,R,16756800,.36,.85);for(let R of m)x(y.ind,R,16752688,.22,.5);for(let R of p)x(y.tail,R,16722452,.36,.5);let b=[];for(let R=0;R<2;R++){let U=R===0?1:-1,z=new L(U*.49,.56,1.98),T=new L(U*.74,.02,16),P=new Ms(16773334,26,42,.52,.85,1.4);P.position.copy(z),P.target.position.copy(T),c.add(P),c.add(P.target);let D=Wu(16771528);Xu(D,z,T),c.add(D),b.push({spot:P,beam:D})}let A=document.createElement("canvas");A.width=A.height=128;let w=A.getContext("2d"),E=w.createRadialGradient(64,64,8,64,64,64);E.addColorStop(0,"rgba(0,0,0,0.85)"),E.addColorStop(.55,"rgba(0,0,0,0.55)"),E.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=E,w.fillRect(0,0,128,128);let S=new Ce(new jt(3.2,5.6),new Ut({map:new ln(A),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));S.rotation.x=-Math.PI/2,S.position.y=.028,S.renderOrder=1,l.add(S);let _=[...n.values()];return{root:l,model:c,wheels:d,headlights:b,blob:S,triCount:h,mats:_,tailMats:_.filter(R=>R.name==="tailLamp"||R.name==="tailAmber"),headMats:_.filter(R=>R.name==="frontLamp"||R.name==="frontAmber"||R.name==="frontFog"),sprites:y,paintMat:_.find(R=>R.name==="paint")||null,steerVis:0,wheelSpin:0,lampPositions:{headPos:g,fogPos:v,indPos:m,tailPos:p}}}function qu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/.29*e;for(let r of["FL","FR","RL","RR"]){let a=s.wheels[r];a.isFront&&(a.steer.rotation.y=-s.steerVis),a.spin.rotation.x=s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let r of s.tailMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(.85+n*3.6)*1.7;for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.75+n*1.1);let a=.78+n*.35;r.scale.set(a,a,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.sprites.fog)r.visible=i;for(let r of s.headMats)r.name!=="frontAmber"&&(r.visible=!0)}var Pm="./assets/touge/r34/",r1=.3266;function a1(s,e,t){let n=new Hi({map:Vu(),color:s,blending:mn,depthWrite:!1,transparent:!0,opacity:t,fog:!1}),i=new ms(n);return i.scale.set(e,e,1),i}function hc(s,e,t){let n=new xi(s).load(Pm+e);return n.colorSpace=pn,n.anisotropy=4,t&&(n.wrapS=n.wrapT=qt),n}function o1(s,e){let t=new Map,n=[],i=[],r=new Set,a=(o,l)=>{let c=!!l.vertexColors,h=l.map||null,u=f=>new it(Object.assign({name:o},f)),d=f=>new cn(Object.assign({name:o},f));switch(o){case"TV2 \u2022 Bayside blue":case"TV2 \u2022 shoulder":return d({name:"r34_paint",vertexColors:c,color:new pe(.022,.105,.44),metalness:1,roughness:1,metalnessMap:e.metallic,roughnessMap:e.metallic,clearcoat:1,clearcoatRoughness:.105,clearcoatNormalMap:e.lacquer,clearcoatNormalScale:new fe(.014,.014),envMapIntensity:.86});case"Smoked glass":return d({name:o,color:1452092,roughness:.055,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:ut,envMapIntensity:2.1,clearcoat:1,clearcoatRoughness:.03});case"Headlamp glass":return u({name:o,color:1778994,roughness:.07,metalness:.2,transparent:!0,opacity:.3,depthWrite:!1,envMapIntensity:2.6});case"Reflector bowls":{let f=u({name:o,color:15002095,metalness:.95,roughness:.15,envMapIntensity:1.6,emissive:16773592,emissiveIntensity:.45});return i.push(f),f}case"Clear optics":{let f=u({name:o,map:h,vertexColors:c,color:16777215,roughness:.13,metalness:.15,envMapIntensity:1.4,emissive:16774110,emissiveMap:h,emissiveIntensity:.62});return i.push(f),f}case"Stop \u2022 lens":{let f=u({name:o,map:h,vertexColors:c,color:16777215,roughness:.17,metalness:0,envMapIntensity:1.3,emissive:16716296,emissiveMap:h,emissiveIntensity:.3});return n.push([f,.3]),f}case"Brake optics":case"Ruby optics":{let f=u({name:o,map:h,vertexColors:c,color:16777215,roughness:.16,metalness:0,envMapIntensity:1.3,emissive:16717320,emissiveMap:h,emissiveIntensity:.34});return n.push([f,.34]),f}case"High stop":{let f=u({name:o,color:8127752,roughness:.2,metalness:0,envMapIntensity:1.1,emissive:16716808,emissiveIntensity:.22});return n.push([f,.22]),f}case"Indicator":return u({name:o,map:h,color:16777215,roughness:.2,metalness:0,envMapIntensity:1.2,emissive:16747034,emissiveMap:h,emissiveIntensity:.2});case"Mirror silver":return u({name:o,color:14411500,metalness:1,roughness:.06,envMapIntensity:1.8});case"Badge chrome":return u({name:o,color:16184818,metalness:.96,roughness:.125,envMapIntensity:1.8});case"Machined alloy":return u({name:o,color:13027787,metalness:.9,roughness:.2,envMapIntensity:1.6,normalMap:e.lacquer,normalScale:new fe(.015,.015)});case"Gunmetal":return u({name:o,color:9407879,metalness:.8,roughness:.3,envMapIntensity:1.4});case"Stainless exhaust":return u({name:o,color:12893358,metalness:.9,roughness:.22,envMapIntensity:1.5});case"Exhaust liner":return u({name:o,color:2630430,metalness:.37,roughness:.51,envMapIntensity:.8});case"Brembo \u2022 gold":return u({name:o,color:15111973,emissive:3283456,emissiveIntensity:.6,metalness:.52,roughness:.3,envMapIntensity:1.2});case"Brake disc":return u({name:o,color:9276294,metalness:.8,roughness:.42,envMapIntensity:1.3});case"Carbon twill":return d({name:o,vertexColors:c,color:3488066,metalness:.5,roughness:.34,normalMap:e.twill,normalScale:new fe(.3,.3),clearcoat:.76,clearcoatRoughness:.17,envMapIntensity:1});case"Sidewalls":return u({name:o,map:h,vertexColors:c,bumpMap:h,bumpScale:.0016,roughness:.72,metalness:0,color:10263708,envMapIntensity:.42});case"Rubber \u2022 tread":return u({name:o,color:2763049,roughness:.82,metalness:0,vertexColors:c,normalMap:e.tread,normalScale:new fe(.85,.85),envMapIntensity:.36});case"Graphite \u2022 aero":return u({name:o,color:2631722,roughness:.36,metalness:.15,vertexColors:c,envMapIntensity:.95});case"Rubber \u2022 seals":return u({name:o,color:1052948,roughness:.68,metalness:0,envMapIntensity:.5});case"Window frames":return u({name:o,color:1119516,roughness:.2,metalness:.2,envMapIntensity:1.25});case"Intake \u2022 shadow":return u({name:o,color:329223,roughness:.9,metalness:0,envMapIntensity:.3});case"Seat cloth":return u({name:o,color:1842465,roughness:.9,metalness:0,envMapIntensity:.35});case"Plate \u2022 porcelain":case"Plate \u2022 enamel":return u({name:o,map:h,color:16777215,roughness:.45,metalness:0,emissive:16777215,emissiveMap:h,emissiveIntensity:.08,envMapIntensity:.7});default:return"envMapIntensity"in l&&(l.envMapIntensity=1),l}};return s.traverse(o=>{if(!o.isMesh)return;let l=o.material;if(!l)return;let c=l.name||"";r.add(c);let h=t.get(c);h||(h=a(c,l),t.set(c,h)),o.material=h,o.castShadow=!0,o.receiveShadow=!0,(c==="Smoked glass"||c==="Headlamp glass")&&(o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=4)}),{tailMats:n,headMats:i,usedNames:r}}async function Lm(s){let t=await new Rs(s).loadAsync(Pm+"r34.glb"),n={lacquer:hc(s,"lacquer.webp",!0),metallic:hc(s,"metallic.webp",!0),twill:hc(s,"twill.webp",!0),tread:hc(s,"tread.webp",!0)},i=new Tt;i.name="r34";let r=new Tt;r.name="r34Flip",r.rotation.y=Math.PI,i.add(r);let a=new Tt;a.name="r34Model",r.add(a),t.scene.updateMatrixWorld(!0),a.add(t.scene);let{tailMats:o,headMats:l}=o1(t.scene,n),c=A=>t.scene.getObjectByName(A)||t.scene.getObjectByName(A.replace(/\./g,"")),h={};for(let A of["FL","FR","RL","RR"]){let w=c("Upright."+A),E=c("Wheel."+A);(!w||!E)&&console.warn("r34 rig: missing node",A),h[A]={steer:w,spin:E,isFront:A[0]==="F"}}let u=0;t.scene.traverse(A=>{A.isMesh&&A.geometry.index&&(u+=A.geometry.index.count/3)});let d=[new L(.6,.7,2.19),new L(-.6,.7,2.19)],f=[new L(.63,.82,-2.26),new L(-.63,.82,-2.26)],g={head:[],tail:[]},v=(A,w,E,S,_)=>{let M=a1(E,S,_);return M.position.copy(w),i.add(M),A.push(M),M};for(let A of d)v(g.head,A,16773850,.54,.72),v(g.head,A,16775920,.22,.92);for(let A of f)v(g.tail,A,16720912,.34,.42);let m=[];for(let A=0;A<2;A++){let w=A===0?1:-1,E=new L(w*.6,.7,2.16),S=new L(w*.88,.02,17),_=new Ms(16773334,26,42,.52,.85,1.4);_.position.copy(E),_.target.position.copy(S),i.add(_),i.add(_.target);let M=Wu(16771528);Xu(M,E,S),i.add(M),m.push({spot:_,beam:M})}let p=document.createElement("canvas");p.width=p.height=128;let y=p.getContext("2d"),x=y.createRadialGradient(64,64,8,64,64,64);x.addColorStop(0,"rgba(0,0,0,0.85)"),x.addColorStop(.55,"rgba(0,0,0,0.55)"),x.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=x,y.fillRect(0,0,128,128);let b=new Ce(new jt(3.4,6),new Ut({map:new ln(p),transparent:!0,depthWrite:!1,opacity:.62,fog:!1}));return b.rotation.x=-Math.PI/2,b.position.y=.028,b.renderOrder=1,i.add(b),{kind:"r34",root:i,model:a,wheels:h,headlights:m,blob:b,triCount:u,tailMats:o,headMats:l,sprites:g,steerVis:0,wheelSpin:0,rearSpin:0,rollS:0,pitchS:0}}function Yu(s,e,t){s.steerVis+=((t.steer||0)-s.steerVis)*Math.min(1,e*20),s.wheelSpin+=(t.vLong||0)/r1*e;for(let r of["FL","FR","RL","RR"]){let a=s.wheels[r];!a||!a.steer||!a.spin||(a.isFront&&(a.steer.rotation.y=-s.steerVis),a.spin.rotation.x=-(s.wheelSpin+((r==="RL"||r==="RR")&&s.rearSpin||0)))}let n=Math.max(t.brake||0,(t.hand||0)*.85);for(let[r,a]of s.tailMats)r.emissiveIntensity=a*(.9+n*4.6);for(let r of s.sprites.tail){r.userData.baseOp===void 0&&(r.userData.baseOp=r.material.opacity),r.material.opacity=r.userData.baseOp*(.8+n*1.5);let a=.8+n*.4;r.scale.set(a,a,1)}let i=t.headlights!==!1;for(let r of s.headlights)r.spot.visible=i,r.beam.visible=i;for(let r of s.sprites.head)r.visible=i;for(let r of s.headMats)r.userData.baseEm===void 0&&(r.userData.baseEm=r.emissiveIntensity),r.emissiveIntensity=r.userData.baseEm*(i?1:.12)}var Ge=(s,e,t)=>s<e?e:s>t?t:s,Qs=(s,e,t)=>s+(e-s)*t,l1=[[900,84],[1500,98],[2500,114],[3800,132],[4800,149],[5600,154],[6400,142],[7200,120],[7800,92],[8200,58]],c1=[[900,210],[1800,300],[2600,372],[3200,404],[4400,410],[5600,398],[6500,360],[7200,300],[7800,215],[8e3,140]],ju={ae86:{id:"ae86",name:"AE86",mass:940,A:1.17,B:1.23,hcg:.5,Izz:1480,wheelR:.29,gears:[3.587,2.022,1.384,1,.861],final:4.3,eff:.88,torque:l1,idle:950,redline:8200,launchRpm:4700,upRpmLow:5900,upRpm:7450,downRpm:3050,shiftUp:.155,shiftDown:.085,maxSteer:.62,steerGain:1.22,ayRef:10.2,steerRate:5.4,steerReturn:7.6,counterRate:8.8,muF:1.14,muR:1.05,BF:7.9,CF:1.46,EF:.4,BR:7.2,CR:1.4,ER:.52,relaxF:.52,relaxR:.44,longGrip:.9,awdBase:0,awdMax:0,awdRate:0,brakeBias:.64,brakeForce:12400,handForce:.98,handGrip:.93,CdA:.68,Crr:.014,engBrake:620,rearSteer:0,yawDamp:.35,relief:1},r34:{id:"r34",name:"R34",mass:1570,A:1.4,B:1.265,hcg:.49,Izz:2520,wheelR:.325,gears:[3.827,2.36,1.685,1.312,1,.793],final:3.545,eff:.86,torque:c1,idle:900,redline:8e3,launchRpm:4300,upRpmLow:5600,upRpm:7500,downRpm:2900,shiftUp:.125,shiftDown:.075,maxSteer:.56,steerGain:1.2,ayRef:11.2,steerRate:5.1,steerReturn:7.8,counterRate:8.8,muF:1.24,muR:1.2,BF:8.4,CF:1.44,EF:.36,BR:8.2,CR:1.42,ER:.4,relaxF:.48,relaxR:.4,longGrip:.94,awdBase:.16,awdMax:.5,awdRate:9,brakeBias:.62,brakeForce:19500,handForce:.92,handGrip:.86,CdA:.72,Crr:.013,engBrake:900,rearSteer:.028,yawDamp:.45,relief:.86}};function h1(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=(e-s[t-1][0])/(s[t][0]-s[t-1][0]);return Qs(s[t-1][1],s[t][1],n)}return s[s.length-1][1]*.6}function Dm(s,e,t,n){let i=e*s;return Math.sin(t*Math.atan(i-n*(i-Math.atan(i))))}function Ku(s,e,t){let n=Ge((t-s)/(e-s),0,1);return n*n*(3-2*n)}var Im={wallLeft:-4.03,wallRight:4.3},Nm=4,uc=class{constructor(e="ae86"){this.profile=ju[e]||ju.ae86,this.events=[],this.telemetry={},this.assist=1,this._loc={frame:{}},this._loc2={frame:{}},this.resetOnRoad({x:0,y:0,z:0,h:0,grade:0},0)}setProfile(e){let t=ju[e];!t||t===this.profile||(this.profile=t,this.gear=Math.min(this.gear,t.gears.length),this.shiftTimer=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.crashCooldown=0)}resetOnRoad(e,t=0){let n=-Math.cos(e.h),i=Math.sin(e.h);this.x=e.x+n*t,this.z=e.z+i*t,this.yaw=e.h,this.vx=0,this.vz=0,this.omega=0,this.steer=0,this.steerIn=0,this.steerTarget=0,this.steerLimit=this.profile.maxSteer,this.gear=1,this.rpm=this.profile.idle,this.shiftTimer=0,this.reverse=!1,this.reverseHold=0,this.s=0,this.d=t,this.roadY=e.y,this.roadHeading=e.h,this.grade=e.grade||0,this.vLong=0,this.vLat=0,this.speed=0,this.beta=0,this.alphaF=0,this.alphaR=0,this.alphaFLag=0,this.alphaRLag=0,this.axFilt=0,this.ayFilt=0,this.wheelSpin=0,this.ax=0,this.ay=0,this.driveF=0,this.Dr=0,this.Df=0,this.fx=e,this.crashCooldown=0,this.lastCollision=0,this.scrape=0,this.contactX=this.x,this.contactZ=this.z,this.contactSide=-1,this.shifting=0,this.revCut=0,this.awd=this.profile.awdBase,this.susp={heave:0,heaveV:0,heaveT:0,pitch:0,pitchV:0,roll:0,rollV:0},this.heave=0,this.pitch=0,this.roll=0,this.bump=0,this._dbg={omegaCmd:null,bT:0,into:0,Fy:0,FyF:0,FyR:0,Dr:0,Df:0,sliding:0}}step(e,t,n,i=this.s){this.events.length=0;let r=Math.min(Math.max(e,1e-4),.05)/Nm;for(let a=0;a<Nm;a++)this._sub(r,t,n,i)}_relief(e,t){return .0052*Math.sin(1.13*e+.29*t+1.6*Math.sin(.28*e))+.0034*Math.cos(1.97*e+.93*t+.86*Math.sin(.72*t))+.0042*Math.sin(.64*e-.81*t)*Math.sin(.19*e+1.13*t)+.0016*Math.sin(4.31*e+1.7*t)}_sub(e,t,n,i){let r=this.profile,a=r.mass,o=r.A+r.B,l=r.wheelR,c=this.yaw,h=Math.sin(c),u=Math.cos(c),d=-Math.cos(c),f=Math.sin(c),g=this.vx*h+this.vz*u,v=this.vx*d+this.vz*f,m=Math.hypot(this.vx,this.vz),p=Ge(g/2.2,-1,1),y=Math.abs(g)>1.2?Math.atan2(v,Math.abs(g)):0,x=Ge((Math.abs(y)-.05)/.22,0,1),b=Ku(1,4.2,m),A=Ge(t.steer||0,-1,1),w=Math.abs(g),E=r.steerGain*r.ayRef*o/(w*w+1.2),S=1/Math.sqrt(1/(r.maxSteer*r.maxSteer)+1/(E*E)),_=Ge((Math.abs(y)-.05)/.2,0,1),M=Math.max(0,Math.sign(A)*Math.sign(y))*_*Ge(m/6,0,1);S=Math.min(r.maxSteer,S*(1+1.9*M)+.02*M);let R=A===0?r.steerReturn:A*this.steerIn<0?r.counterRate:Math.abs(A)>Math.abs(this.steerIn)?r.steerRate:r.steerRate*1.3;R*=Qs(1,.78,Ge(m/38,0,1));let U=A-this.steerIn,z=R*e;this.steerIn+=Ge(U,-z,z),this.steerLimit=S;let T=S*this.steerIn;this.steer=T,this.steerTarget=A*S;let P=Ge(t.throttle||0,0,1),D=Ge(t.brake||0,0,1),F=Ge(t.hand||0,0,1),H=Math.abs(g)/(2*Math.PI*l),B=r.gears.length;if(this.shiftTimer>0&&(this.shiftTimer=Math.max(0,this.shiftTimer-e)),this.reverse?P>.05&&g>-1.4&&(this.reverse=!1,this.reverseHold=0):D>.1&&P<.05&&g<=.45&&m<1.2?(this.reverseHold+=e,this.reverseHold>.22&&(this.reverse=!0,this.gear=1,this.shiftTimer=0)):this.reverseHold=0,!this.reverse&&this.shiftTimer<=0){let Dt=r.gears[this.gear-1]*r.final,ht=H*60*Dt;if(ht>7600&&this.gear<B&&P>.2&&x<.75)this.gear++,this.shiftTimer=r.shiftUp;else{let Ai=Qs(r.upRpmLow,r.upRpm,Math.pow(P,.8));ht>Ai&&this.gear<B&&x<.6?(this.gear++,this.shiftTimer=r.shiftUp):this.gear>1&&(ht<r.downRpm||P>.82&&ht<3350)&&H*60*r.gears[this.gear-2]*r.final<r.redline-900&&(this.gear--,this.shiftTimer=r.shiftDown)}}let V=r.gears[this.gear-1]*r.final,Y=H*60*V,W,O=this.shiftTimer>0,q=!this.reverse&&this.gear===1&&P>.05&&Y<r.launchRpm*(.55+.45*P),Z=O&&this.shiftTimer>r.shiftUp*.45;this.reverse?W=r.idle+260+Math.min(2200,Math.abs(g)*240)+P*600:q?(W=r.idle+(r.launchRpm-r.idle)*(.55+.45*P),W=Math.max(W,Y+500*P)):(W=Y,O&&(W=Math.min(Y,r.redline))),W=Ge(W,r.idle,r.redline+60),this.rpm+=(W-this.rpm)*Math.min(1,e*(O?20:16)),!this.reverse&&Y>=r.redline&&(this._limT=(this._limT||0)+e,this.rpm=r.redline-130+80*Math.sin(this._limT*62)),this.shifting=O?1:0;let te=0;if(!this.reverse&&!Z){let Dt=h1(r.torque,Math.min(r.redline,this.rpm)),ht=1;Y>=r.redline?ht=.12:Y>r.redline-180&&(ht=Qs(1,.35,(Y-(r.redline-180))/180)),O&&(ht*=.06),te=P*Dt*V*r.eff/l*ht,q&&(te=Math.min(te,Dt*V*r.eff/l*ht))}let J=0,ce=0;if(this.reverse)D>.04&&(J=-D*.55*(r.mass*4.2)),P>.04&&g<-.05&&(ce+=P*r.brakeForce);else if(P>.02&&(J=te),D>.02&&g>-.2&&(ce+=D*r.brakeForce),P<.05&&g>.8){let Dt=r.engBrake*(.35+.65*Ge(this.rpm/r.redline,0,1))*r.gears[this.gear-1];J-=Dt}let se=F>.05&&Math.abs(g)>1.2?Ge((F-.05)/.95,0,1):0,Ee=Ge(J/a,-12,12),k=Ge(a*this.axFilt*r.hcg/o,-.3*a*9.81,.3*a*9.81),be=Math.max(500,a*9.81*(r.B/o)-k),re=Math.max(500,a*9.81*(r.A/o)+k),Se=a*9.81*.5,he=Ge(1.04-.15*(be/Se-1),.82,1.14),Be=Ge(1.04-.15*(re/Se-1),.82,1.14),Ne=r.muF*he*be,I=r.muR*Be*re,C=Math.max(Math.abs(g),2.6),j=v-this.omega*r.A,le=v+this.omega*r.B,ie=Math.atan2(j,C)-T*p,ae=Math.atan2(le,C),Te=1-Math.exp(-e*(Math.abs(g)/r.relaxF+3)),me=1-Math.exp(-e*(Math.abs(g)/r.relaxR+3));this.alphaFLag+=(ie-this.alphaFLag)*Te,this.alphaRLag+=(ae-this.alphaRLag)*me;let we=Qs(ie,this.alphaFLag,.78),Pe=Qs(ae,this.alphaRLag,.78),ze=Math.max(0,J)*(1-this.awd),oe=Ge((ze-I*.86)/Math.max(I*.3,1),0,1),lt=Math.max(x*.75,Math.max(0,-ae)*1.1,oe),Qe=this.reverse?0:Ge(r.awdBase+r.awdMax*Ge(lt,0,1),0,r.awdMax);this.awd+=(Qe-this.awd)*(1-Math.exp(-e*r.awdRate));let Ve=Math.max(0,J)*this.awd,De=J-Ve,Re=g>=0?1:-1,qe=Math.abs(g)*a/Math.max(e,1e-4),ot=Math.min(ce*r.brakeBias,qe*r.brakeBias*.96),vt=Math.min(ce*(1-r.brakeBias),qe*(1-r.brakeBias)*.96),He,ue=I;if(se>0){let Dt=se*r.handForce*ue;He=-Re*Math.min(Dt+vt,qe*.92),De>0&&se<.5&&(He+=Math.min(De,ue*.35))}else He=Ge(De-Re*vt,-ue,ue);let G=Ne,_e=Ge(Ve-Re*ot,-G,G),Me=Ge(Math.abs(He)/Math.max(ue,1),0,1),ke=Ge(Math.abs(_e)/Math.max(G,1),0,1),Ue=Math.sqrt(Math.max(.015,1-r.longGrip*Me*Me));Ue*=1-r.handGrip*se;let st=Ge((D-.06)/.74,0,1)*Ku(.25,.9,Math.abs(A))*Ge((Math.abs(g)-5.5)/5,0,1);Ue*=1-.26*st;let _t=Math.sqrt(Math.max(.02,1-.86*ke*ke)),Wt=r.rearSteer?-Ge(this.omega*Math.abs(g)*.0022,-1,1)*r.rearSteer*p:0,Kt=-Dm(we,r.BF,r.CF,r.EF)*Ne*_t,yt=-Dm(Pe+Wt,r.BR,r.CR,r.ER)*I*Ue,Zt=Math.cos(T),In=Math.sin(T),ir=He+_e*Zt-Kt*In,sr=yt+_e*In+Kt*Zt;ir-=.5*1.2*r.CdA*Math.abs(g)*g,ir-=Re*(Math.abs(g)>.05?r.Crr*a*9.81:0),sr-=v*(3+Math.abs(v)*2.2);let ui=n.locate(this.x,this.z,i,this._loc),Ji=ui.frame;i=ui.s,this.s=ui.s,this.d=ui.d,this.roadY=Ji.y,this.roadHeading=Ji.h,this.grade=Ji.grade;let Ei=Ji.grade||0,ha=1/(1+Ei*Ei),ua=this.yaw-Ji.h,Sc=9.81*Ei*ha*Math.cos(ua),wc=9.81*Ei*ha*Math.sin(ua)*-1,fa=ir/a+Sc,N=sr/a+wc,K=fa*h+N*d,$=fa*u+N*f;if(m<1.4){let Dt=this.vx*d+this.vz*f,ht=Math.exp(-e*10*(1.4-m));K-=d*Dt*(1-ht)/e,$-=f*Dt*(1-ht)/e}let Q=(-r.A*Kt*Zt+r.B*yt)/r.Izz;Q-=this.omega*(r.yawDamp+x*.95+(1-b)*1.8);let Ae=-g*Math.tan(T)/o,Le=Qs(Ae,this.omega+Q*e,b),Oe=null,We=0,Ze=0;if(this.assist>0&&!this.reverse&&Math.abs(g)>4&&m>5&&(Math.abs(y)>.075||st>.2)){let Dt=Math.abs(y)>.02?Math.sign(y):-Math.sign(A),ht=-A*Dt,Ai=Ge((P-.12)/.55,0,1),Is=Ai>.02,En;Is?(ht>=0?En=(.16+.26*ht)*(.5+.5*Ai):En=Math.max(.015,.16*(1-Math.abs(ht))*(.4+.6*Ai)),st>.02&&ht>0&&(En+=.12*st*ht)):st>.02&&ht>0?En=.07+.28*st*(.45+.55*ht):ht>=0?En=.07+.05*ht:En=.03,se>.05&&(En+=.12*se*(ht>=0?1:-.6)),En=Math.max(0,En);let Ns=Dt*En,ts=y-Ns,ns=Ge(-(sr/a)/Math.max(g,4)-ts*(5+1.8*st),-2.4,2.4),ar=this.assist*(Is?1:.72)*(ht<0?1.55:1)*(1+.3*st),or=st>0?Ge((st-.2)/.25,0,1)*Ge((Math.abs(y)-.004)/.03,0,1)*Ge(ht,0,1):0,_o=Math.max(Ge((Math.abs(y)-.075)/.07,0,1),or),Mo=(1-Math.exp(-e*(4.4+3.2*x)*ar))*_o;Le+=(ns-Le)*Mo,Oe=ns,We=Ns,Ze=ht}if(this.omega=Ge(Le,-4.6,4.6),this.yaw+=this.omega*e,this.vx+=K*e,this.vz+=$*e,!this.reverse&&P<.04&&D<.04&&Math.abs(g)<.95&&m<1.3){let Dt=Math.exp(-e*18);this.vx*=Dt,this.vz*=Dt,Math.hypot(this.vx,this.vz)<.32&&(this.vx=0,this.vz=0)}this.x+=this.vx*e,this.z+=this.vz*e;let Ye=n.locate(this.x,this.z,ui.s,this._loc2);this.s=Ye.s,this.d=Ye.d,this.roadY=Ye.frame.y;let Mt=Ye.frame,_n=n.wallLeft!==void 0?n.wallLeft:Im.wallLeft,kt=n.wallRight!==void 0?n.wallRight:Im.wallRight;this.crashCooldown>0&&(this.crashCooldown-=e),this.scrape=Math.max(0,this.scrape-e*3.2);{let Dt=Math.sin(Mt.h),ht=Math.cos(Mt.h),Ai=-ht,Is=Dt,En=this.vx*Dt+this.vz*ht,Ns=this.vx*Ai+this.vz*Is,ts=0,ns=0,ar=0,or=0,_o=!1,Mo=2.06,cf=.86;for(let hf=0;hf<2;hf++){let uf=this.yaw-Mt.h,ff=Math.cos(uf),df=Math.sin(uf),pf=!1;for(let bo=0;bo<4;bo++){let So=bo<2?Mo:-Mo,wo=bo&1?-cf:cf,Eo=So*ff+wo*df,xa=-So*df+wo*ff,To=this.d+xa,Nn=0,ya=0;if(To<_n?(Nn=1,ya=_n-To):To>kt&&(Nn=-1,ya=To-kt),!Nn)continue;pf=!0,_o=!0,this.x+=Ai*Nn*ya,this.z+=Is*Nn*ya,this.d+=Nn*ya;let i0=Ns-this.omega*Eo,_a=-Nn*i0,Ec=this.x+Math.sin(this.yaw)*So-Math.cos(this.yaw)*wo,Tc=this.z+Math.cos(this.yaw)*So+Math.sin(this.yaw)*wo;if(this.contactSide=Nn>0?-1:1,this.contactX=Ec,this.contactZ=Tc,_a>.02){let Ac=Nn>0,s0=(Ac?.26:.1)*Ku(.5,5,_a),mf=Ac?.18:.32,Ao=r.Izz*(Ac?2.6:3),Ro=(1+s0)*_a/(1/a+Eo*Eo/Ao);Ns+=Nn*Ro/a,this.omega-=Eo*Nn*Ro/Ao;let r0=En+this.omega*xa,gf=Ge(-r0/(1/a+xa*xa/Ao),-mf*Ro,mf*Ro);En+=gf/a,this.omega+=xa*gf/Ao,_a>ts&&(ts=_a,ns=Nn>0?-1:1,ar=Ec,or=Tc)}ns||(ns=Nn>0?-1:1,ar=Ec,or=Tc)}if(!pf)break}this.vx=Dt*En+Ai*Ns,this.vz=ht*En+Is*Ns,this.omega=Ge(this.omega,-4.6,4.6),_o&&(this.scrape=Math.max(this.scrape,Ge(.34+ts*.16,.34,1)),this.contactX=ar,this.contactZ=or),ns&&ts>.8&&this.crashCooldown<=0&&(this.events.push({type:"impact",strength:ts,side:ns,x:ar,z:or}),this.lastCollision=ts,this.crashCooldown=.22)}let Mn=this.yaw,Rt=Math.sin(Mn),$e=Math.cos(Mn),da=-Math.cos(Mn),Lt=Math.sin(Mn),Gn=this.vx*Rt+this.vz*$e,pa=this.vx*da+this.vz*Lt,Qi=fa,rr=N;this.axFilt+=(Ge(Qi,-14,14)-this.axFilt)*Math.min(1,e*11),this.ayFilt+=(Ge(rr,-16,16)-this.ayFilt)*Math.min(1,e*9);let rt=this.susp,Ti=Ge(-this.axFilt*.0048,-.046,.04),ma=Ge(-this.ayFilt*.0048,-.072,.072),Pn=this.s,ga=this.d,yo=Math.cos(Mn-Mt.h),va=Math.sin(Mn-Mt.h),Ym=r.A+r.B,$i=.8,es=(Dt,ht)=>this._relief(Pn+Dt*yo-ht*va,ga+Dt*va+ht*yo),jm=(es(r.A*.9,-$i)+es(r.A*.9,$i)+es(-r.B*.9,-$i)+es(-r.B*.9,$i))*.25*this.profile.relief,Km=(es(r.A*.9,-$i)+es(r.A*.9,$i)-(es(-r.B*.9,-$i)+es(-r.B*.9,$i)))/(2*Ym)*this.profile.relief,of=Ge(m/16,0,1);rt.heaveT=jm*of;let Zm=168,Jm=20,Qm=190,$m=21,e0=205,t0=22;rt.heaveV+=(Zm*(rt.heaveT-rt.heave)-Jm*rt.heaveV)*e,rt.heave+=rt.heaveV*e,rt.pitchV+=(Qm*(Ti-rt.pitch)-$m*rt.pitchV)*e,rt.pitch+=rt.pitchV*e,rt.rollV+=(e0*(ma-rt.roll)-t0*rt.rollV)*e,rt.roll+=rt.rollV*e,this.heave=rt.heave,this.pitch=Ge(rt.pitch,-.09,.09),this.roll=Ge(rt.roll,-.11,.11),this.bump=Ge(Km*of*60+rt.heaveV*.35,-1,1),this.vLong=Gn,this.vLat=pa,this.speed=Math.hypot(this.vx,this.vz),this.beta=Math.abs(Gn)>1.5?Math.atan2(pa,Math.abs(Gn)):0,this.alphaF=we,this.alphaR=Pe;let n0=Math.max(0,De-ue)/(ue+1);this.wheelSpin=Ge(n0*2.2+(q?P*.55*(1-this.awd):0)+(Math.abs(Gn)<2.5&&P>.6?P*.35*(1-this.awd):0),-1,3),this.ax=Ge(Qi,-14,14),this.ay=Ge(rr,-16,16),this.driveF=J,this.Dr=ue,this.Df=Ne,this.fx=Mt;let lf=Math.abs(le);this.telemetry={speed:this.speed,vLong:this.vLong,vLat:this.vLat,beta:this.beta,alphaR:Pe,alphaF:we,steer:this.steer,wheelAngle:T,steerInput:this.steerIn,steerLimit:S,rpm:this.rpm,gear:this.gear,reverse:this.reverse,throttle:P,brake:D,hand:F,rearSlipSpeed:lf,wheelSpin:this.wheelSpin,shifting:O,drifting:this.speed>6.5&&Math.abs(this.beta)>.16&&!this.reverse,sliding:lf>2.2||Math.abs(this.beta)>.14,omegaCmd:Oe,bT:We,into:Ze,Fy:sr,Dr:ue,Df:Ne,frontLoad:be,rearLoad:re,awd:this.awd,scrape:this.scrape,heave:this.heave,pitch:this.pitch,roll:this.roll,brakeDrift:st}}};function u1(s=2800){let e=un(4242),t=new jt(1,1),n=new Ss;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s),a=new Float32Array(s);for(let c=0;c<s;c++)i[c*3]=e()*36,i[c*3+1]=e()*20,i[c*3+2]=e()*40,r[c]=e(),a[c]=.2+e()*e()*.72;n.setAttribute("aOffset",new en(i,3)),n.setAttribute("aSpeed",new en(r,1)),n.setAttribute("aLen",new en(a,1)),n.instanceCount=s,n.boundingSphere=new Vt(new L,1e6);let o=new tt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Xn,uniforms:{uTime:{value:0},uCam:{value:new L},uWind:{value:new L(2.6,0,1.1)},uOpacity:{value:.26},uColor:{value:new pe(12372690)}},vertexShader:`
      attribute vec3 aOffset; attribute float aSpeed; attribute float aLen;
      uniform float uTime; uniform vec3 uCam; uniform vec3 uWind;
      varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv;
        float fall = 19.0 + aSpeed * 13.0;
        vec3 vel = vec3(uWind.x, -fall, uWind.z);
        vec3 p = aOffset + vel * uTime;
        p.x = mod(p.x, 36.0) - 18.0;
        p.z = mod(p.z, 40.0) - 20.0;
        p.y = mod(p.y, 20.0) - 6.0;
        vec3 world = uCam + p;
        vec4 vc = viewMatrix * vec4(world, 1.0);
        vec3 vdir = normalize((viewMatrix * vec4(vel, 0.0)).xyz);
        vec3 side = normalize(cross(vdir, vec3(0.0, 0.0, 1.0)) + vec3(1e-5, 0.0, 0.0));
        float len = aLen * (0.6 + aSpeed * 0.62);
        float wid = 0.008 + aLen * 0.0085;
        vec3 vp = vc.xyz + side * position.x * wid + vdir * (position.y - 0.5) * len;
        float d = length(vc.xyz);

        vFade = smoothstep(0.7, 2.4, d) * (1.0 - smoothstep(24.0, 36.0, d) * 0.55);
        gl_Position = projectionMatrix * vec4(vp, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity; uniform vec3 uColor;
      varying vec2 vUv; varying float vFade;
      void main() {

        float a = smoothstep(0.0, 0.34, vUv.y) * smoothstep(1.0, 0.58, vUv.y);
        float across = 1.0 - abs(vUv.x - 0.5) * 2.0;
        a *= across * across;
        vec3 col = uColor * (0.82 + 0.34 * vUv.y);
        gl_FragColor = vec4(col, a * uOpacity * vFade);
      }
    `}),l=new Ce(n,o);return l.frustumCulled=!1,l.renderOrder=9,l.name="rain",l}var Zu=class{constructor(e,t=90){this.N=t,this.rng=un(771);let n=new jt(1,1),i=this.geo=new Ss;i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("uv",n.attributes.uv),this.aPos=new en(new Float32Array(t*3),3),this.aData=new en(new Float32Array(t*3),3),this.aPos.setUsage(si),this.aData.setUsage(si),i.setAttribute("iPos",this.aPos),i.setAttribute("iData",this.aData),i.instanceCount=0,i.boundingSphere=new Vt(new L,1e6);let r=new tt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:mn,side:ut,uniforms:{},vertexShader:`
        attribute vec3 iPos; attribute vec3 iData;
        varying vec2 vUv; varying float vAge; varying float vAlpha;
        void main() {
          vUv = uv; vAge = iData.y; vAlpha = iData.z;

          vec3 wp = iPos + vec3(position.x, 0.0, position.y) * iData.x;
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv; varying float vAge; varying float vAlpha;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float k = vAge;
          float rad = mix(0.10, 0.84, sqrt(k));

          float ring = smoothstep(0.24, 0.0, abs(d - rad)) * (1.0 - smoothstep(0.78, 1.0, rad));
          float core = (1.0 - smoothstep(0.0, rad + 0.02, d)) * (1.0 - smoothstep(0.0, 0.42, k));
          float fade = (1.0 - k) * (1.0 - k);
          float a = (ring * 0.9 + core * 0.55) * fade * vAlpha;
          gl_FragColor = vec4(vec3(0.70, 0.80, 0.86), a);
        }
      `});this.mesh=new Ce(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.name="rainSplash",e.add(this.mesh),this.list=[];for(let a=0;a<t;a++)this.list.push({alive:!1,x:0,y:0,z:0,age:0,life:.4,size:.2,alpha:.7});this.cursor=0}spawn(e,t,n){let i=this.rng,r=null;for(let a=0;a<this.N;a++){let o=this.list[this.cursor];if(this.cursor=(this.cursor+1)%this.N,!o.alive){r=o;break}}r&&(r.alive=!0,r.x=e,r.y=t,r.z=n,r.age=0,r.life=.24+i()*.24,r.size=.11+i()*.15,r.alpha=.34+i()*.28)}update(e){let t=0,n=this.aPos.array,i=this.aData.array;for(let r=0;r<this.N;r++){let a=this.list[r];if(a.alive){if(a.age+=e,a.age>=a.life){a.alive=!1;continue}n[t*3]=a.x,n[t*3+1]=a.y,n[t*3+2]=a.z,i[t*3]=a.size,i[t*3+1]=a.age/a.life,i[t*3+2]=a.alpha,t++}}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0}};function f1(s=520){let e=un(31337),t=new jt(1,1),n=new Ss;n.index=t.index,n.setAttribute("position",t.attributes.position),n.setAttribute("uv",t.attributes.uv);let i=new Float32Array(s*3),r=new Float32Array(s*4);for(let l=0;l<s;l++)i[l*3]=e()*32,i[l*3+1]=e()*14,i[l*3+2]=e()*32,r[l*4]=e(),r[l*4+1]=.055+e()*.075,r[l*4+2]=e(),r[l*4+3]=e();n.setAttribute("aOff",new en(i,3)),n.setAttribute("aSeed",new en(r,4)),n.instanceCount=s,n.boundingSphere=new Vt(new L,1e6);let a=new tt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Xn,side:ut,uniforms:{uTime:{value:0},uCam:{value:new L},uAmount:{value:0},uTint:{value:new pe(1,.82,.88)}},vertexShader:`
      attribute vec3 aOff; attribute vec4 aSeed;
      uniform float uTime, uAmount; uniform vec3 uCam;
      varying vec2 vUv; varying float vShade; varying float vAlpha;
      void main() {
        vUv = uv;
        float ph = aSeed.x * 6.283;
        float sz = aSeed.y;
        float fall = 0.55 + aSeed.x * 0.75;
        vec3 p = aOff;

        p.x += sin(uTime * (0.7 + aSeed.w * 0.5) + ph) * 0.85 + uTime * 0.55;
        p.z += cos(uTime * (0.55 + aSeed.x * 0.4) + ph * 1.7) * 0.7 + uTime * 0.28;
        p.y -= uTime * fall;
        p.x = mod(p.x, 32.0) - 16.0;
        p.z = mod(p.z, 32.0) - 16.0;
        p.y = mod(p.y, 14.0) - 3.5;
        vec3 world = uCam + p;
        vec4 vc = viewMatrix * vec4(world, 1.0);

        float sp = uTime * (1.6 + aSeed.z * 2.6) + aSeed.z * 6.283;
        vec3 lp = vec3(position.x, position.y, 0.0);
        lp.y *= 0.62 + 0.25 * sin(sp * 0.7);
        lp = vec3(lp.x * cos(sp) - lp.y * sin(sp) * 0.75, lp.x * sin(sp) * 0.45 + lp.y * cos(sp), lp.x * sin(sp * 0.9) * 0.35);
        vc.xyz += lp * sz * 1.5;
        float d = length(vc.xyz);
        float vis = step(aSeed.x, max(uAmount, 0.001) + 0.02);
        vAlpha = vis * smoothstep(0.7, 1.9, d) * (1.0 - smoothstep(12.0, 18.0, d)) * (0.62 + 0.34 * aSeed.w);
        vShade = 0.72 + 0.28 * sin(sp * 1.3 + ph);
        gl_Position = projectionMatrix * vc;
      }
    `,fragmentShader:`
      uniform vec3 uTint;
      varying vec2 vUv; varying float vShade; varying float vAlpha;
      void main() {

        vec2 q = (vUv - 0.5) * 2.0;
        float r = length(q * vec2(1.0, 0.86));
        float notch = smoothstep(0.10, 0.0, length(q - vec2(0.0, 0.62))) * 0.35;
        float a = smoothstep(0.86, 0.34, r + notch);
        vec3 col = mix(vec3(0.86, 0.60, 0.70), vec3(1.0, 0.93, 0.95), smoothstep(-0.4, 0.6, q.y)) * uTint;
        col *= 0.76 + 0.34 * vShade;
        gl_FragColor = vec4(col, a * vAlpha);
      }
    `}),o=new Ce(n,a);return o.frustumCulled=!1,o.renderOrder=8,o.name="petals",o}var fc=null;function d1(){if(fc)return fc;let s=document.createElement("canvas");s.width=256,s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(128,64,4,128,64,124);return t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.45,"rgba(255,255,255,0.26)"),t.addColorStop(.8,"rgba(255,255,255,0.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.save(),e.translate(128,64),e.scale(1,.5),e.translate(-128,-64),e.fillRect(0,0,256,128),e.restore(),fc=new ln(s),fc}var dc=class{constructor(e){this.scene=e,this.group=new Tt,this.group.name="weather",e.add(this.group),this.rain=u1(2800),this.group.add(this.rain),this.petals=f1(520),this.group.add(this.petals),this.splashes=new Zu(e,90),this.rainAmt=1,this.petalAmt=0,this.mistScale=1,this.time=0,this.spawnAcc=0,this._f={};let t=un(909);this.mists=[];let n=d1();for(let i=0;i<18;i++){let r=new Hi({map:n,color:14673380,transparent:!0,opacity:.05+t()*.065,depthWrite:!1,depthTest:!0,fog:!1,blending:Xn,rotation:(t()-.5)*.5}),a=new ms(r),o=16+t()*22,l=o*(.32+t()*.16);a.scale.set(o,l,1),a.renderOrder=5,this.group.add(a),this.mists.push({s:a,x:(t()-.5)*46,y:-1.5+t()*9,z:-40+t()*62,vx:.5+t()*1.1,vz:-.25-t()*.5,base:a.material.opacity,ph:t()*6.28})}}setRainAmount(e){this.rainAmt=Math.max(0,Math.min(1,e)),this.rain.material.uniforms.uOpacity.value=.26*this.rainAmt,this.rain.visible=this.rainAmt>.01}setMode(e){if(!e)return;this.setRainAmount(e.rain),this.petalAmt=e.petals||0;let t=this.petals.material.uniforms;t.uAmount.value=this.petalAmt,this.petals.visible=this.petalAmt>.01,e.id==="fuji"?t.uTint.value.setRGB(1,.86,.9):e.id==="sakura"?t.uTint.value.setRGB(1,.8,.87):t.uTint.value.setRGB(1,.82,.88),this.mistScale=e.mistScale??1;for(let n of this.mists)n.s.material.color.set(e.mist??14673380),n.s.material.opacity=n.base*this.mistScale}update(e,t,n,i){this.time+=e;let r=this.rain.material.uniforms;r.uTime.value=this.time,r.uCam.value.copy(t.position);let a=this.petals.material.uniforms;a.uTime.value=this.time,a.uCam.value.copy(t.position);let o=t.position.x,l=t.position.y,c=t.position.z;for(let h of this.mists){h.x+=h.vx*e,h.z+=h.vz*e,h.x>26&&(h.x-=52),h.z<-46&&(h.z+=72);let u=h.s;u.position.set(o+h.x,l+h.y+Math.sin(this.time*.21+h.ph)*.6,c+h.z),u.material.opacity=h.base*this.mistScale*(.8+.2*Math.sin(this.time*.33+h.ph))}if(n&&i!==void 0){this.spawnAcc+=e*78*this.rainAmt;let h=0,u=this.splashes.rng,d=this._f;for(;this.spawnAcc>=1&&h++<5;){this.spawnAcc-=1;let f=i-3+u()*u()*34,g=-4.15+u()*8.3;n.frameAt(f,d);let v=g,m=d.y+.012-Math.abs(v)*.006+(1-Math.abs(v)/4.3)*.035+.012;this.splashes.spawn(d.x+d.rx*v,m,d.z+d.rz*v)}}this.splashes.update(e)}};var Cs=340;function p1(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=un(1337);t.globalCompositeOperation="lighter";for(let i=0;i<96;i++){let r=n()*Math.PI*2,a=Math.sqrt(n())*256*.235,o=256*.5+Math.cos(r)*a,l=256*.5+Math.sin(r)*a*.94,c=256*(.09+n()*.16),h=t.createRadialGradient(o,l,0,o,l,c),u=.05+n()*.085;h.addColorStop(0,`rgba(255,255,255,${u})`),h.addColorStop(.55,`rgba(255,255,255,${u*.55})`),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");r.globalCompositeOperation="lighter";for(let o=0;o<46;o++){let l=n()*Math.PI*2,c=Math.sqrt(n())*256*.2,h=256*.5+Math.cos(l)*c,u=256*.5+Math.sin(l)*c*.92,d=256*(.17+n()*.15),f=r.createRadialGradient(h,u,d*.2,h,u,d);f.addColorStop(0,"rgba(255,255,255,0.95)"),f.addColorStop(.62,"rgba(255,255,255,0.72)"),f.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=f,r.beginPath(),r.arc(h,u,d,0,Math.PI*2),r.fill()}t.globalCompositeOperation="destination-in",t.drawImage(i,0,0);let a=t.createRadialGradient(256*.5,256*.5,256*.27,256*.5,256*.5,256*.495);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,256,256),t.globalCompositeOperation="source-over"}{let i=t.getImageData(0,0,256,256);for(let r=0;r<i.data.length;r+=4)i.data[r+3]=Math.min(255,Math.round(255*Math.pow(i.data[r+3]/255,.7)*1.3));t.putImageData(i,0,0)}return new ln(e)}function m1(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,244,210,0.95)"),t.addColorStop(.42,"rgba(255,170,70,0.42)"),t.addColorStop(1,"rgba(255,110,20,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new ln(s)}var pc=class{constructor(e,t,n){this.scene=e,this.rng=un(2024),this.floorY=.03;let i=new jt(1,1),r=this.geo=new Ss;r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv),this.aPos=new en(new Float32Array(Cs*3),3),this.aData=new en(new Float32Array(Cs*4),4),this.aTint=new en(new Float32Array(Cs*3),3),this.aPos.setUsage(si),this.aData.setUsage(si),this.aTint.setUsage(si),r.setAttribute("iPos",this.aPos),r.setAttribute("iData",this.aData),r.setAttribute("iTint",this.aTint),r.instanceCount=0,r.boundingSphere=new Vt(new L,1e6);let a=new tt({transparent:!0,depthWrite:!1,depthTest:!0,fog:!1,blending:Xn,uniforms:{uMap:{value:p1()},uFogColor:{value:new pe(t)},uFogDensity:{value:n}},vertexShader:`
        attribute vec3 iPos; attribute vec4 iData; attribute vec3 iTint;
        uniform float uFogDensity;
        varying vec2 vUv; varying float vAlpha; varying vec3 vTint; varying float vFog; varying float vNear;
        void main() {

          vUv = vec2(mix(uv.x, 1.0 - uv.x, step(0.5, iData.w)), mix(uv.y, 1.0 - uv.y, step(0.5, fract(iData.w * 7.31))));
          vAlpha = iData.z; vTint = iTint;
          vec4 mv = viewMatrix * vec4(iPos, 1.0);
          float c = cos(iData.y), s = sin(iData.y);
          vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
          mv.xy += q * iData.x;
          gl_Position = projectionMatrix * mv;
          float d = length(mv.xyz);
          vFog = 1.0 - exp(-uFogDensity * uFogDensity * d * d);
          vNear = smoothstep(0.45, 2.2, d);
        }
      `,fragmentShader:`
        uniform sampler2D uMap; uniform vec3 uFogColor;
        varying vec2 vUv; varying float vAlpha; varying vec3 vTint; varying float vFog; varying float vNear;
        void main() {
          float shape = texture2D(uMap, vUv).a;
          if (shape < 0.004) discard;

          float up = smoothstep(0.06, 0.94, vUv.y);
          float shade = texture2D(uMap, vUv + vec2(0.0, 0.055)).a;
          float lit = clamp(0.42 + 0.46 * up + 0.30 * (shade - shape), 0.22, 1.15);
          vec3 albedo = vTint * mix(vec3(0.72, 0.80, 0.88), vec3(1.10, 1.09, 1.06), lit);

          vec3 col = mix(uFogColor, albedo, clamp(0.86 - vFog * 0.35, 0.0, 1.0));
          float a = shape * vAlpha * vNear * (1.0 - vFog * 0.5);
          gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        }
      `});this.mesh=new Ce(r,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.name="smoke",e.add(this.mesh),this.P=[];for(let c=0;c<Cs;c++)this.P.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,s0:.5,s1:2,a0:.4,rot:0,rotV:0,drag:1.8,rise:.4,r:1,g:1,b:1,grow:.7,fadeIn:.12,seed:0});this.cursor=0;let o=150;this.sparks={N:o,list:[],cursor:0};let l=new Xe;this.spPos=new Float32Array(o*3).fill(-9999),this.spCol=new Float32Array(o*3),l.setAttribute("position",new Fe(this.spPos,3)),l.setAttribute("color",new Fe(this.spCol,3)),this.sparkPoints=new Gr(l,new Ys({map:m1(),color:16777215,vertexColors:!0,size:.13,sizeAttenuation:!0,transparent:!0,opacity:1,blending:mn,depthWrite:!1,fog:!1})),this.sparkPoints.frustumCulled=!1,this.sparkPoints.renderOrder=8,e.add(this.sparkPoints);for(let c=0;c<o;c++)this.sparks.list.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:.5,heat:1})}setFog(e,t){this.mesh.material.uniforms.uFogColor.value.set(e),this.mesh.material.uniforms.uFogDensity.value=t}clear(){for(let t of this.P)t.alive=!1;this.cursor=0,this.geo.instanceCount=0;for(let t of this.sparks.list)t.alive=!1;let e=this.spPos;for(let t=0;t<e.length;t++)e[t]=-9999;this.spCol.fill(0),this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}_emit(e,t,n,i,r,a,o){let l=null;for(let h=0;h<Cs;h++){let u=this.P[this.cursor];if(this.cursor=(this.cursor+1)%Cs,!u.alive){l=u;break}}l||(l=this.P[this.cursor],this.cursor=(this.cursor+1)%Cs),l.alive=!0,l.x=e,l.y=t,l.z=n,l.vx=i,l.vy=r,l.vz=a,l.age=0,l.life=o.life,l.s0=o.s0,l.s1=o.s1,l.a0=o.a0,l.rot=o.rot??this.rng()*6.28,l.rotV=o.rotV??(this.rng()-.5)*.8,l.drag=o.drag??1.9,l.rise=o.rise??.55,l.grow=o.grow??.72,l.fadeIn=o.fadeIn??.1,l.seed=this.rng();let c=o.tint||[1,1,1];return l.r=c[0],l.g=c[1],l.b=c[2],l}tyreSmoke(e,t,n,i,r,a,o,l=1){let c=this.rng,h=l>.9?2:1;for(let u=0;u<h;u++){let d=.55+c()*1.4;this._emit(e+(c()-.5)*.42,t+.08+c()*.14,n+(c()-.5)*.48,i*.52+a*d*.8+(c()-.5)*.8,.34+c()*.74,r*.52+o*d*.8+(c()-.5)*.8,{life:1.15+c()*1.1,s0:.34+c()*.22,s1:1.9+c()*1.55,a0:(.44+c()*.18)*(.6+.4*l),tint:[.95+c()*.04,.96+c()*.03,.98+c()*.02],drag:1.85+c()*.5,rise:.4+c()*.36,grow:.68,fadeIn:.04,rotV:(c()-.5)*1})}}tyreMist(e,t,n,i,r,a,o,l=1){let c=this.rng;this._emit(e+(c()-.5)*.6,t+.05+c()*.08,n+(c()-.5)*.6,i*.46+a*(.5+c()*1),.08+c()*.24,r*.46+o*(.5+c()*1),{life:1.5+c()*1.15,s0:.3+c()*.2,s1:2.5+c()*1.8,a0:(.17+c()*.12)*(.5+.5*l),tint:[.9+c()*.04,.92+c()*.03,.95+c()*.02],drag:1.5+c()*.4,rise:.08+c()*.14,grow:.86,fadeIn:.12,rotV:(c()-.5)*.5})}spray(e,t,n,i,r,a=1){let o=this.rng;this._emit(e+(o()-.5)*.3,t+.06,n+(o()-.5)*.3,i*.36+(o()-.5)*.9,.6+o()*.9*a,r*.36+(o()-.5)*.9,{life:.55+o()*.62,s0:.22+o()*.18,s1:1.25+o()*1.05,a0:.13+o()*.09,tint:[.86,.9,.95],drag:2.3,rise:.25,grow:.8,fadeIn:.08,rotV:(o()-.5)*.6})}burst(e,t,n,i,r,a=1){let o=this.rng,l=Math.min(10,3+Math.floor(a*1.6));for(let c=0;c<l;c++){let h=(.8+o()*2.6)*(.5+a);this._emit(e,t+.1+o()*.3,n,i*h+(o()-.5)*2.2,.6+o()*1.8,r*h+(o()-.5)*2.2,{life:.75+o()*.75,s0:.3+o()*.25,s1:1.5+o()*1.35,a0:.22+o()*.15,tint:[.88,.88,.86],drag:2.4,rise:.15,grow:.74,fadeIn:.03,rotV:(o()-.5)*1.8})}}sparkBurst(e,t,n,i,r,a=1){let o=this.rng,l=this.sparks,c=Math.min(28,7+Math.floor(a*8));for(let h=0;h<c;h++){let u=l.list[l.cursor];l.cursor=(l.cursor+1)%l.N,u.alive=!0,u.age=0,u.life=.28+o()*.55,u.x=e,u.y=t+o()*.15,u.z=n;let d=1.2+o()*4.8*Math.min(2.4,.6+a);u.vx=(i+(o()-.5)*1.3)*d,u.vy=.8+o()*2.9,u.vz=(r+(o()-.5)*1.3)*d,u.heat=.75+o()*.35}}update(e){let t=0,n=this.aPos.array,i=this.aData.array,r=this.aTint.array;for(let c=0;c<Cs;c++){let h=this.P[c];if(!h.alive)continue;if(h.age+=e,h.age>=h.life){h.alive=!1;continue}let u=Math.exp(-h.drag*e);h.vx*=u,h.vz*=u,h.vy=h.vy*u+h.rise*e,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e,h.rot+=h.rotV*e;let d=h.age/h.life,f=1-Math.pow(1-d,1.9),g=h.s0+(h.s1-h.s0)*f*(.6+.4*h.grow+(1-h.grow)*.5),v=Math.min(1,d/Math.max(.001,h.fadeIn)),m=Math.pow(Math.max(0,1-d),1.55),p=h.a0*v*m;p<.003||(n[t*3]=h.x,n[t*3+1]=h.y,n[t*3+2]=h.z,i[t*4]=g,i[t*4+1]=h.rot,i[t*4+2]=p,i[t*4+3]=h.seed,r[t*3]=h.r,r[t*3+1]=h.g,r[t*3+2]=h.b,t++)}this.geo.instanceCount=t,this.aPos.needsUpdate=!0,this.aData.needsUpdate=!0,this.aTint.needsUpdate=!0,this.aPos.addUpdateRange?.(0,t*3);let a=this.sparks,o=this.spPos,l=this.spCol;for(let c=0;c<a.N;c++){let h=a.list[c];if(!h.alive){o[c*3+1]=-9999;continue}if(h.age+=e,h.age>=h.life){h.alive=!1,o[c*3+1]=-9999,l[c*3]=l[c*3+1]=l[c*3+2]=0;continue}h.vy-=12.5*e,h.vx*=.985,h.vz*=.985,h.x+=h.vx*e,h.y+=h.vy*e,h.z+=h.vz*e;let u=this.floorY!==void 0?this.floorY:.03;h.y<u&&(h.y=u,h.vy=Math.abs(h.vy)*.35,h.vx*=.6,h.vz*=.6),o[c*3]=h.x,o[c*3+1]=h.y,o[c*3+2]=h.z;let d=1-h.age/h.life,f=d*d*h.heat;l[c*3]=Math.min(1.6,1.55*f+.08*d),l[c*3+1]=Math.min(1.2,.95*f*d+.16*f),l[c*3+2]=Math.min(1,.5*f*f*d)}this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.geometry.attributes.color.needsUpdate=!0}};var Ju={ae86:{lz:-2.3,lx:.6,half:.25,life:.78,power:.46},r34:{lz:-2.48,lx:.62,half:.21,life:.62,power:.26}},na=96,$s=2,g1=4.3,v1=.045;function Um(s,e){return s.y+.012-Math.abs(e)*.006+(1-Math.min(1,Math.abs(e)/g1))*.035+.034}var x1=`
  attribute vec3 aData;
  uniform float uTime;
  uniform vec2 uHead;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  void main() {
    vUv = uv;
    float age = max(0.0, uTime - aData.x);
    float life = max(0.05, aData.z);
    float k = clamp(1.0 - age / life, 0.0, 1.0);

    float rise = smoothstep(0.0, 0.05, age);
    float head = mix(uHead.x, uHead.y, step(0.5, uv.x));
    float lead = smoothstep(0.0, 1.15, head - uv.y);
    vFade = (0.55 + 0.45 * rise) * k * k * k * lead;
    vInt = aData.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,y1=`
  uniform vec3 uColor;
  uniform float uTime;
  varying vec2 vUv;
  varying float vFade;
  varying float vInt;
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
               mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    float x = vUv.x * 2.0 - 1.0;
    float across = clamp(1.0 - abs(x), 0.0, 1.0);
    float body = smoothstep(0.0, 0.94, across);
    float core = body * body * body;
    float halo = across * across * 0.34;

    float n = vnoise(vec2(vUv.x * 6.0 + 2.3, vUv.y * 2.2 - uTime * 0.45));
    float n2 = vnoise(vec2(vUv.x * 17.0 + 5.1, vUv.y * 5.5 - uTime * 0.8));
    float streak = 0.66 + 0.26 * n + 0.14 * n2;
    float a = (core * 0.86 + halo * 0.56) * streak * vFade * vInt;
    vec3 col = mix(uColor, vec3(1.0, 0.25, 0.085), core * 0.45);
    gl_FragColor = vec4(col, a);
  }
`,mc=class{constructor(e){this.time=0,this.gain=1,this.carGain=1,this.carId="ae86",this.pts=[[],[]],this.travel=[0,0],this.intensity=0,this.boostVis=0;let t=$s*na*2;this.pos=new Float32Array(t*3),this.uv=new Float32Array(t*2),this.data=new Float32Array(t*3);for(let a=0;a<t;a++)this.data[a*3]=-1e3;let n=new Uint16Array((na-1)*$s*6),i=0;for(let a=0;a<na-1;a++)for(let o=0;o<$s;o++){let l=o*na*2+a*2;n[i++]=l,n[i++]=l+2,n[i++]=l+1,n[i++]=l+1,n[i++]=l+2,n[i++]=l+3}let r=this.geometry=new Xe;r.setAttribute("position",new Fe(this.pos,3).setUsage(si)),r.setAttribute("uv",new Fe(this.uv,2).setUsage(si)),r.setAttribute("aData",new Fe(this.data,3).setUsage(si)),r.setIndex(new Fe(n,1)),r.setDrawRange(0,0),r.boundingSphere=new Vt(new L,1e6),this.material=new tt({uniforms:{uTime:{value:0},uColor:{value:new pe(.86,.045,.02)},uHead:{value:new fe(0,0)}},vertexShader:x1,fragmentShader:y1,transparent:!0,depthWrite:!1,depthTest:!0,blending:mn,side:ut,fog:!1,toneMapped:!0}),this.mesh=new Ce(r,this.material),this.mesh.name="tailTrail",this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh),this._loc={}}setCar(e){Ju[e]&&(this.carId=e,this.clear())}clear(){for(let e=0;e<$s;e++)this.pts[e].length=0,this.travel[e]=0;this.intensity=0,this.geometry.setDrawRange(0,0)}update(e,t){this.time+=e,t&&this._emit(e,t),this._flush(),this.material.uniforms.uTime.value=this.time}_emit(e,t){let n=Ju[t.car]||Ju.ae86,i=Math.max(0,t.speed||0),r=Math.max(0,t.brake||0),a=Math.max(0,t.hand||0),o=1+Math.min(1.5,r*.85+a*.6);this.boostVis=o;let l=Math.min(1,i/6.5),c=this.gain*this.carGain*n.power*l*l*(.42+.36*o+.16*l);if(this.intensity=c,l<=.001)return;let h=t.road,u=t.s-1.8,d=t.yaw,f=Math.sin(d),g=Math.cos(d),v=-Math.cos(d),m=Math.sin(d),p=n.half*(.82+.14*o+.1*Math.min(1,i/26)),y=t.x+f*n.lz,x=t.z+g*n.lz,b=this._loc,A=!1;for(let w=0;w<$s;w++){let E=w===0?-1:1,S=y+v*(n.lx*E),_=x+m*(n.lx*E);h.locate(S,_,u,b);let M=b.frame,R=b.d,U=Math.max(-4.26,Math.min(4.26,R-p)),z=Math.max(-4.26,Math.min(4.26,R+p)),T=M.x+M.rx*R,P=M.z+M.rz*R,D=this.pts[w],F=D[D.length-1],H=F?Math.hypot(T-F.cx,P-F.cz):1e9;F&&(H>5.5||this.time-F.t>.7)&&(D.length=0);let B=D[D.length-1];if(!(B&&H<v1)){for(B&&(this.travel[w]+=H),D.push({cx:T,cz:P,xl:M.x+M.rx*U,zl:M.z+M.rz*U,yl:Um(M,U),xr:M.x+M.rx*z,zr:M.z+M.rz*z,yr:Um(M,z),t:this.time,inten:c,life:n.life,v:this.travel[w]*.55});D.length>na;)D.shift();A=!0}}A&&(this._dirty=!0)}_flush(){let e=Math.min(this.pts[0].length,this.pts[1].length);if(e<2){this.geometry.setDrawRange(0,0);return}let t=this.pos,n=this.uv,i=this.data;for(let a=0;a<$s;a++){let o=this.pts[a],l=a*na*2,c=o.length-e;for(let h=0;h<e;h++){let u=o[c+h],d=(l+h*2)*3,f=(l+h*2)*2;t[d]=u.xl,t[d+1]=u.yl,t[d+2]=u.zl,t[d+3]=u.xr,t[d+4]=u.yr,t[d+5]=u.zr,n[f]=0,n[f+1]=u.v,n[f+2]=1,n[f+3]=u.v,i[d]=u.t,i[d+1]=u.inten,i[d+2]=u.life,i[d+3]=u.t,i[d+4]=u.inten,i[d+5]=u.life}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.uv.needsUpdate=!0,this.geometry.attributes.aData.needsUpdate=!0,this.geometry.setDrawRange(0,(e-1)*$s*6);let r=this.material.uniforms.uHead.value;r.x=this.travel[0]*.55,r.y=this.travel[1]*.55}};var gc=class{constructor(){this.ctx=null,this.started=!1,this.volume=.62,this.muted=!1,this.ready=!1,this.levels={engine:0,screech:0,wind:0}}ensure(){if(this.ctx)return!0;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e,n=this.master=t.createGain();n.gain.value=this.volume;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=4,i.attack.value=.006,i.release.value=.22,n.connect(i),i.connect(t.destination);let r=Math.floor(t.sampleRate*2.1),a=t.createBuffer(1,r,t.sampleRate),o=a.getChannelData(0),l=12345;for(let F=0;F<r;F++)l=Math.imul(l,1664525)+1013904223|0,o[F]=(l>>>9&32767)/16384-1;this.noiseBuf=a;let c=()=>{let F=t.createBufferSource();return F.buffer=a,F.loop=!0,F.start(),F};this.synthBus=t.createGain(),this.synthBus.gain.value=1,this.synthBus.connect(n);let h=t.createGain();h.gain.value=.55;let u=t.createWaveShaper(),d=new Float32Array(1024);for(let F=0;F<1024;F++){let H=F/512-1;d[F]=Math.tanh(H*2.3)*.86}u.curve=d,u.oversample="2x";let f=t.createBiquadFilter();f.type="lowpass",f.frequency.value=900,f.Q.value=.9;let g=this.engOut=t.createGain();g.gain.value=1e-4,h.connect(u),u.connect(f),f.connect(g),g.connect(this.synthBus),this.engFilter=f,this.oscs=[];let v=(F,H,B)=>{let V=t.createOscillator();V.type=F,V.frequency.value=60*H;let Y=t.createGain();return Y.gain.value=B,V.connect(Y),Y.connect(h),V.start(),this.oscs.push({o:V,mult:H,g:Y,base:B}),V};v("sawtooth",1,.42),v("square",.5,.34),v("sawtooth",2,.16),v("triangle",.25,.42);let m=c(),p=t.createBiquadFilter();p.type="bandpass",p.frequency.value=150,p.Q.value=.8;let y=t.createGain();y.gain.value=.35,m.connect(p),p.connect(y),y.connect(h),this.exhBp=p;let x=c(),b=t.createBiquadFilter();b.type="bandpass",b.frequency.value=1250,b.Q.value=1.6;let A=t.createBiquadFilter();A.type="peaking",A.frequency.value=2300,A.gain.value=5,A.Q.value=1.2;let w=this.scG=t.createGain();w.gain.value=1e-4,x.connect(b),b.connect(A),A.connect(w),w.connect(this.synthBus),this.scBp=b;let E=c(),S=t.createBiquadFilter();S.type="lowpass",S.frequency.value=420,S.Q.value=.4;let _=this.wG=t.createGain();_.gain.value=1e-4,E.connect(S),S.connect(_),_.connect(this.synthBus);let M=c(),R=t.createBiquadFilter();R.type="highpass",R.frequency.value=1800;let U=t.createBiquadFilter();U.type="lowpass",U.frequency.value=6800;let z=this.rG=t.createGain();z.gain.value=.05,M.connect(R),R.connect(U),U.connect(z),z.connect(this.synthBus);let T=c(),P=t.createBiquadFilter();P.type="bandpass",P.frequency.value=950,P.Q.value=.6;let D=this.sG=t.createGain();return D.gain.value=1e-4,T.connect(P),P.connect(D),D.connect(this.synthBus),this.ready=!0,!0}catch(e){return console.warn("audio init failed",e),!1}}start(){this.ensure()&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started=!0)}setMuted(e){this.muted=!!e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.03)}update(e,t){if(!this.ready||!this.started||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i=je(e.rpm||900,700,8600),r=je(e.throttle||0,0,1),a=je(e.speed||0,0,80),o=je(e.slip||0,0,1.4),l=i/30,c=1+Math.sin(n*7)*.004;for(let d of this.oscs)d.o.frequency.setTargetAtTime(l*d.mult*c,n,.035);let h=.055+r*.085+i/8200*.06+Math.min(.05,o*.05);this.engOut.gain.setTargetAtTime(h*(e.reverse?.8:1),n,.045),this.engFilter.frequency.setTargetAtTime(420+i*.36+r*1500+o*600,n,.05),this.exhBp.frequency.setTargetAtTime(120+i*.045,n,.06);let u=je(o,0,1.25);this.scG.gain.setTargetAtTime(u*.16*(.7+.3*Math.sin(n*31)*.2+.15),n,.05),this.scBp.frequency.setTargetAtTime(1050+a*22+u*420,n,.08),this.wG.gain.setTargetAtTime(je(a/42,0,1.2)*.11,n,.08),this.sG.gain.setTargetAtTime(je(a/30,0,1.1)*.075+u*.04,n,.06),this.levels={engine:h,screech:u,wind:a}}};var Fm=s=>document.getElementById(s);function uo(s,e){return String(Math.floor(s)).padStart(e,"0")}function Bm(s){s=Math.max(0,s);let e=Math.floor(s/60),t=Math.floor(s%60),n=Math.floor(s*100%100);return`${uo(e,2)}:${uo(t,2)}:${uo(n,2)}`}var vc=class{constructor(){this.el={};for(let n of["hud","rpmBars","gearHud","speedHud","rpmHud","timeHud","totalScoreHud","runFill","resetBtn","centerMessage","centerTitle","centerSub","toast","startScreen","resultsScreen","loadingScreen","loadStatus","startBtn","restartBtn","garagePanel","garageClose","carFileBtn","carFileInput","resultsGarageBtn","crashFlash","titleBackdrop","finalScore","finalBest","finalTime","finalSpeed","pauseScreen","pauseModes","pauseMuteBtn","studioTitle","specYear","specName","specEngine","specPower","specWeight","specZero","specTop","specTorque","specDrive","specGear","specBarPower","specBarGrip","specBarDrift","specBarWeight"])this.el[n]=Fm(n);let e=this.el.rpmBars;this.bars=[];let t=14;if(e){e.innerHTML="";for(let n=0;n<t;n++){let i=document.createElement("i");n>=9&&i.classList.add("red"),e.appendChild(i),this.bars.push(i)}}this.N=t,this._last={rpmLit:-1,gear:"",speed:"",rpm:"",time:"",score:"",runFill:-1},this._msgTimer=0,this._toastTimer=0}setLoading(e){this.el.loadStatus&&(this.el.loadStatus.textContent=e)}showHud(e){this.el.hud&&(this.el.hud.classList.toggle("is-hidden",!e),this.el.hud.setAttribute("aria-hidden",e?"false":"true"))}setTitleMode(e){document.body.classList.toggle("title-mode",e)}showScreen(e,t){let n=this.el[e]||Fm(e);n&&n.classList.toggle("is-hidden",!t)}setStudioSpecs(e,t){if(!t)return;let n=this.el,i=(o,l)=>{n[o]&&(n[o].textContent=l)};i("specYear",t.year),i("specName",t.name),i("specEngine",t.engine),i("specPower",t.power),i("specWeight",t.weight),i("specZero",t.zero.toFixed(2)),i("specTop",t.top),i("specTorque",t.torque),i("specDrive",t.drive),i("specGear",t.gearbox),i("studioTitle",t.title||t.code||"");let r=t.weights||{},a=o=>`${Math.round(Math.max(0,Math.min(1,o||0))*100)}%`;n.specBarPower&&(n.specBarPower.style.width=a(Math.max(r.power||0,(r.zero||0)*.82))),n.specBarGrip&&(n.specBarGrip.style.width=a(r.grip)),n.specBarDrift&&(n.specBarDrift.style.width=a(r.drift)),n.specBarWeight&&(n.specBarWeight.style.width=a(r.weight)),document.body.dataset.car=e}_setRpm(e,t){let n=Math.ceil(Math.min(1,Math.max(0,(e-800)/7300))*this.N),i=Math.max(0,Math.min(this.N,n));if(i===this._last.rpmLit)return;let r=this._last.rpmLit;this._last.rpmLit=i;for(let a=0;a<this.N;a++)this.bars[a].classList.toggle("on",a<i)}updateHud(e){if(!this.el.hud)return;this._setRpm(e.rpm,e.throttle);let t=e.reverse?"R":String(e.gear);t!==this._last.gear&&(this._last.gear=t,this.el.gearHud.textContent=t);let n=uo(Math.round(Math.abs(e.kmh)*1),3);n!==this._last.speed&&(this._last.speed=n,this.el.speedHud.textContent=n);let i=uo(Math.round(e.rpm),4);i!==this._last.rpm&&(this._last.rpm=i,this.el.rpmHud.textContent=i);let r=Bm(e.time);r!==this._last.time&&(this._last.time=r,this.el.timeHud.textContent=r);let a=String(Math.round(e.score));a!==this._last.score&&(this._last.score=a,this.el.totalScoreHud.textContent=a);let o=Math.round(Math.min(1,Math.max(0,e.runFill))*100)/100;o!==this._last.runFill&&(this._last.runFill=o,this.el.runFill.style.transform=`scaleX(${o})`)}showMessage(e,t="",n="",i=1.8){let r=this.el.centerMessage;r&&(clearTimeout(this._msgTimer),this.el.centerTitle.textContent=e,this.el.centerSub.textContent=t,r.className="show "+n,this._msgTimer=setTimeout(()=>{r.className=n},i*1e3))}toast(e,t=!1,n=2.2){let i=this.el.toast;i&&(i.textContent=e,i.className="show"+(t?" gold":""),clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{i.className=t?"gold":""},n*1e3))}flash(e=1){let t=this.el.crashFlash;t&&(t.style.transition="none",t.style.opacity=String(Math.min(.85,.5*e)),requestAnimationFrame(()=>{t.style.transition="opacity 0.45s ease-out",t.style.opacity="0"}))}openGarage(e){this.el.garagePanel&&(this.el.garagePanel.classList.toggle("open",e),this.el.garagePanel.setAttribute("aria-hidden",e?"false":"true"))}showResults(e){this.el.resultsScreen&&(this.el.finalScore.textContent=String(Math.round(e.score)),this.el.finalBest.textContent=String(Math.round(e.best)),this.el.finalTime.textContent=Bm(e.time).replace(/:/g,"."),this.el.finalSpeed.innerHTML=`${String(Math.round(e.topSpeed))} <small>KM/H</small>`,this.showScreen("resultsScreen",!0))}};var xc=class extends ps{constructor(e=null){super();let t=new ii;t.deleteAttribute("uv");let n=new it({side:on}),i=new it,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new qr(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Ce(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Ce(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Ce(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Ce(t,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ce(t,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Ce(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Ce(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Ce(t,ia(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let v=new Ce(t,ia(50));v.position.set(-16.109,18.021,-8.207),v.scale.set(.1,2.425,2.751),this.add(v);let m=new Ce(t,ia(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ce(t,ia(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Ce(t,ia(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let x=new Ce(t,ia(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ia(s){let e=new Ut;return e.color.setScalar(s),e}var sa={ae86:{name:"SPRINTER TRUENO AE86",title:"TRUENO AE86",year:"1985",code:"AE86",power:128,torque:149,weight:940,zero:6.57,top:198,drive:"RWD",gearbox:"5MT",engine:"4A-GE 1.6L NA \xB7 16V DOHC",weights:{power:.42,zero:.5,grip:.72,drift:.94,weight:1}},r34:{name:"SKYLINE GT-R R34 V\xB7spec II",title:"SKYLINE GT-R R34",year:"2001",code:"BNR34",power:328,torque:392,weight:1570,zero:4.02,top:256,drive:"AWD ATTESA E-TS",gearbox:"6MT",engine:"RB26DETT 2.6L Twin-Turbo I6",weights:{power:.92,zero:.88,grip:.86,drift:.66,weight:.56}}};function _1(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d"),t=e.createRadialGradient(128,128,10,128,128,128);t.addColorStop(0,"rgba(10, 12, 16, 0.62)"),t.addColorStop(.42,"rgba(10, 12, 16, 0.42)"),t.addColorStop(.74,"rgba(10, 12, 16, 0.13)"),t.addColorStop(1,"rgba(10, 12, 16, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new ln(s);return n.colorSpace=mt,n}var yc=class{constructor(e,t,n){this.renderer=e,this.stageScene=t,this.dom=n,this.active=!1,this.car=null,this.kind="ae86",this.scene=new ps,this.camera=new zt(29,16/9,.1,160),this.scene.add(this.camera);let i=new zi(e),r=new xc;this.envRT=i.fromScene(r,.035),this.envTex=this.envRT.texture,this.envTex.name="studioEnv",i.dispose(),r.traverse?.(c=>{c.geometry&&c.geometry.dispose?.(),c.material&&c.material.dispose?.()}),this.hemi=new Xr(16777215,13618116,.62),this.scene.add(this.hemi),this.key=new jn(16775407,2.35),this.key.position.set(4.2,6.4,5.2),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024);let a=this.key.shadow.camera;a.near=1,a.far=26,a.left=-5.2,a.right=5.2,a.top=5.2,a.bottom=-5.2,this.key.shadow.bias=-9e-4,this.key.shadow.normalBias=.03,this.key.shadow.radius=5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new jn(14674431,.85),this.fill.position.set(-6,3.8,3.2),this.scene.add(this.fill),this.rim=new jn(16777215,2.9),this.rim.position.set(-2.4,4.6,-6.2),this.scene.add(this.rim),this.low=new jn(16774114,.42),this.low.position.set(3.2,.7,2),this.scene.add(this.low);let o=new Ce(new jt(40,40),new Cl({opacity:.17}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,o.name="studioFloor",this.scene.add(o),this.contact=new Ce(new jt(3.6,6.2),new Ut({map:_1(),transparent:!0,depthWrite:!1,opacity:.72,fog:!1,toneMapped:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.003,this.contact.renderOrder=1,this.scene.add(this.contact),this.orbit={yaw:.62,pitch:.215,zoom:1,idle:0,dragging:!1,lx:0,ly:0},this.view={dist:10.9,ty:.52,phone:0},this.autoRotate=.17,this.resetView(!0),this.dom.addEventListener("pointerdown",c=>{if(!(!this.active||c.button!==0)){this.orbit.dragging=!0,this.orbit.lx=c.clientX,this.orbit.ly=c.clientY,this.orbit.idle=0,this.dom.style.cursor="grabbing";try{this.dom.setPointerCapture(c.pointerId)}catch{}}}),window.addEventListener("pointermove",c=>{if(!this.orbit.dragging)return;let h=c.clientX-this.orbit.lx,u=c.clientY-this.orbit.ly;this.orbit.lx=c.clientX,this.orbit.ly=c.clientY,this.orbit.idle=0,this.orbit.yaw-=h*.0062,this.orbit.pitch=je(this.orbit.pitch+u*.0032,.035,.62)});let l=()=>{this.orbit.dragging&&(this.orbit.dragging=!1,this.dom.style.cursor="")};window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),this.dom.addEventListener("wheel",c=>{this.active&&(c.preventDefault(),this.orbit.zoom=je(this.orbit.zoom*(1+c.deltaY*85e-5),.72,1.5),this.orbit.idle=0)},{passive:!1})}resetView(e=!1){let t=this.kind==="r34"?{dist:11.8,ty:.58}:{dist:10.9,ty:.52};this.view.dist=t.dist,this.view.ty=t.ty,this.orbit.yaw=.66,this.orbit.pitch=.215,this.orbit.zoom=1,this.orbit.idle=0,e&&(this.orbit.idle=1)}setView(e,t,n=1){e!==void 0&&(this.orbit.yaw=e),t!==void 0&&(this.orbit.pitch=t),this.orbit.zoom=n,this.orbit.idle=0}_studioize(e){this.car=e,this.kind=e.kind==="r34"?"r34":"ae86",this.envStates=[],this.hidden=[],e.root.getWorldPosition?.(new L),this.scene.add(e.root),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),e.root.visible=!0,e.model&&(e.model.rotation.set(0,0,0),e.model.position.set(0,0,0),e.model.rotation.y=0),e.blob&&(this.hidden.push([e.blob,e.blob.visible]),e.blob.visible=!1),e.root.traverse(t=>{if(t.isSprite||t.isLight){this.hidden.push([t,t.visible]),t.visible=!1;return}if(t.isMesh&&t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)if(i){if(i.blending===mn){this.hidden.push([t,t.visible]),t.visible=!1;continue}i.isMeshStandardMaterial&&!this.envStates.some(r=>r.m===i)&&(this.envStates.push({m:i,envMap:i.envMap,envMapIntensity:i.envMapIntensity}),i.envMap=this.envTex,i.envMapIntensity=(i.userData.baseEnvIntensity??i.envMapIntensity??1)*.86,i.needsUpdate=!0)}}});for(let t of["FL","FR","RL","RR"]){let n=e.wheels&&e.wheels[t];n&&(n.steer&&(n.steer.rotation.y=0),n.spin&&(n.spin.rotation.x=0))}this.contact.scale.set(this.kind==="r34"?1.1:1,this.kind==="r34"?1.08:1,1),this.resetView(!1)}_restore(){let e=this.car;if(e){for(let t of this.envStates||[])t.m.envMap=t.envMap,t.m.envMapIntensity=t.envMapIntensity,t.m.needsUpdate=!0;for(let[t,n]of this.hidden||[])t.visible=n;this.envStates=[],this.hidden=[],this.stageScene.add(e.root),e.root.visible=!1,e.blob&&(e.blob.visible=!0),this.car=null}}show(e){e&&(this.active&&this.car===e||(this.active&&this._restore(),this.active=!0,this._studioize(e)))}hide(){this.active&&(this._restore(),this.active=!1,this.orbit.dragging=!1,this.dom.style.cursor="")}switchCar(e){!this.active||!e||this.car!==e&&(this._restore(),this._studioize(e))}update(e){if(!this.active)return;let t=this.orbit;t.idle+=e,!t.dragging&&t.idle>2.6&&(t.yaw+=this.autoRotate*e)}render(){if(!this.active)return;let e=this.renderer,t=this.camera,n=this.orbit,i=e.getSize(new fe),r=Math.max(1,i.x),a=Math.max(1,i.y);t.aspect=r/a,t.fov=a<560?36:31,t.updateProjectionMatrix();let o=Math.min(410,r*.94),l=je(r>720?o/r:0,0,.5),c=this.view.dist*n.zoom*(r<760?1.32:1),h=Math.cos(n.pitch),u=Math.sin(n.pitch),d=Math.sin(n.yaw)*h*c,f=Math.cos(n.yaw)*h*c,g=this.view.ty+u*c;t.position.set(d,g,f);let v=Math.cos(n.yaw),m=-Math.sin(n.yaw),p=Math.tan(t.fov*Math.PI/180*.5)*t.aspect*c,y=l*p*1*v,x=l*p*1*m;t.lookAt(y,this.view.ty-.04,x),this.key.target.position.set(y*.35,this.view.ty*.6,x*.35);let b=e.getRenderTarget(),A=e.autoClear,w=e.shadowMap.autoUpdate;e.getClearColor(this._cc||(this._cc=new pe));let E=e.getClearAlpha();e.setRenderTarget(null),e.autoClear=!0,e.shadowMap.autoUpdate=!0,e.setClearColor(16777215,1),e.info.reset(),e.render(this.scene,t),e.setClearColor(this._cc,E),e.autoClear=A,e.shadowMap.autoUpdate=w,e.setRenderTarget(b)}};var Ie=new vc,M1=document.getElementById("stage"),ve=new ec(M1);ve.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",()=>ve.resize(window.innerWidth,window.innerHeight));var Ds=!1,nn="title",Cn=!1,Qu=!1,yn=!1,xn=null,tn=null,nr=0,at,Zi,sn,St,Pt,Ot,kn,Ls,X,Yi=null,wi="pine",b1={},Om={throttle:0,brake:0,hand:0,steer:0},Dn=Object.create(null),nf=[{back:3.55,height:1.5,look:4.2,lookUp:.84,fov:51,side:1,fovAdd:9},{back:3.15,height:1.16,look:3.4,lookUp:.74,fov:55,side:.72,fovAdd:9},{bumper:!0,fov:62,fovAdd:8}],pt={mode:0,pos:new L(0,3,-8),look:new L(0,1,0),camYaw:0,fov:57,shake:0,snap:!0,fovKick:0,pitchKick:0,rollCam:0,buzz:0},Bt={x:0,z:0,vx:0,vz:0,y:0,vy:0};function _c(s,e){return Math.atan2(Math.sin(s-e),Math.cos(s-e))}var qi={theta:.63,radius:7.05,height:1.42,lookAhead:.35,lookSide:.95,lookUp:.62,fov:38},zm={px:0,py:0,pz:0,lx:0,ly:0,lz:0,fov:qi.fov};function Hm(s,e){let t=X.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),a=Math.sin(t),o=X.roadY,l=Pt&&Pt.kind==="r34"?1:0,c=qi.theta+Math.sin(s*.23)*.14+Math.sin(s*.11+1.2)*.05,h=qi.radius+l*.5+Math.sin(s*.17+.4)*.22,u=qi.height+l*.06+Math.sin(s*.29)*.045,d=Math.cos(c)*h,f=Math.sin(c)*h;e.px=X.x+n*d+r*f,e.pz=X.z+i*d+a*f,e.py=o+u;let g=qi.lookSide+l*.08;return e.lx=X.x+n*qi.lookAhead+r*g,e.lz=X.z+i*qi.lookAhead+a*g,e.ly=o+qi.lookUp,e.fov=qi.fov,e}function ji(s){let e=Hm(s,zm),t=ve.camera;t.position.set(e.px,e.py,e.pz),t.lookAt(e.lx,e.ly,e.lz),Math.abs(t.fov-e.fov)>.01&&(t.fov=e.fov,t.updateProjectionMatrix())}function S1(s){nr+=s,af(s,Om),ji(nr);let e=ve.camera;at.update(X.s),Zi.update(s,e,at.road,X.s),at.updateBackdrop(e),sn.update(s*.5),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),xo(s),dt.uTime.value=performance.now()*.001;let t=ve.grade.uniforms;t.uSpeed.value=0,t.uTime.value=dt.uTime.value,St&&St.update(s,null),ve.render(s)}function w1(){let s=Hm(nr,zm),e=X.yaw,t=Math.sin(e),n=Math.cos(e),i=-Math.cos(e),r=Math.sin(e),a=s.px-X.x,o=s.pz-X.z,l=Math.atan2(a*i+o*r,a*t+o*n);l<0&&(l+=Math.PI*2),tn={t:0,dur:1.8,theta0:l,r0:Math.hypot(a,o),h0:s.py-X.roadY,fov0:s.fov},pt.snap=!0,pt.camYaw=X.yaw,pt.fov=s.fov}var de={seed:1,time:0,score:0,chain:0,chainTimer:0,chainMax:1.45,combo:0,comboTimer:0,wasDrifting:!1,smokeAcc:0,seedLabel:""};async function E1(){Ie.showScreen("loadingScreen",!0),Ie.setLoading("LOADING");let s=new qa,e=null,t=!1,n=new Promise(b=>{e=b});s.onLoad=()=>{t=!0,e&&e()},s.onProgress=(b,A,w)=>{let E=w>0?Math.round(A/w*100):0;E>0&&Ie.setLoading(`LOADING  ${Math.min(99,E)}%`)},s.onError=b=>console.warn("asset failed:",b);let i=performance.now(),r=window.__bootLog={},[a,o,l,c]=await Promise.all([ve.loadEnvironment(Ip,s),Em(s),Cm(s),Lm(s)]);r.models=Math.round(performance.now()-i),Ie.setLoading("LOADING");let h=Tm(s,o);r.kit=Math.round(performance.now()-i),t||await n,r.textures=Math.round(performance.now()-i);let u=ve.scene;at=new oc(u,h,o),Zi=new dc(u),sn=new pc(u,su,ru),St=new mc(u),Ot={ae86:l,r34:c},u.add(l.root,c.root),Ls=new gc,X=new uc;let d="ae86";try{d=localStorage.getItem("tougeCar")||"ae86"}catch{}go(Ot[d]?d:"ae86");let f=new URLSearchParams(location.search),g=f.get("seed"),v=g!==null&&g!==""?parseInt(g,10)>>>0:Math.random()*4294967295>>>0,m="pine";try{m=localStorage.getItem("tougeMode")||"pine"}catch{}let p=-1;try{let b=parseInt(localStorage.getItem("tougeQuality"),10);b>=0&&b<=2&&(p=b)}catch{}ci=p>=0?p:U1()?2:1;let y=(f.get("mode")||"").toLowerCase(),x=ri[y]?y:ri[m]?m:"pine";C1(),at.setMode(x),bc(v),mo(x,{rebuild:!1,silent:!0}),ji(0),I1(),R1(),xn=new yc(ve.renderer,ve.scene,ve.renderer.domElement),Ie.setStudioSpecs(kn,sa[kn]),r.world=Math.round(performance.now()-i),la(),Ie.setLoading("WARMING"),await T1(),ve.updateProbe(ve.scene,X.x,X.roadY+1.15,X.z),ve.probe.timer=0,ji(0);try{for(let b of["ae86","r34"])Ot[b]&&(xn.show(Ot[b]),xn.render());xn.hide()}catch(b){console.warn("studio warm",b);try{xn.hide()}catch{}}for(let b in Ot)Ot[b].root.visible=b===kn;r.warm=Math.round(performance.now()-i),window.Touge=oa,window.__touge=oa.debug,ve.resize(window.innerWidth,window.innerHeight),ji(0),nr=0,Ie.setLoading("READY"),Ie.showScreen("loadingScreen",!1),Ie.setTitleMode(!0),Ie.showScreen("startScreen",!0),Ie.showHud(!1),Ds=!0,oa.ready=!0,window.TOUGE_READY=!0,nn="title",Ps=performance.now()/1e3,requestAnimationFrame(qm)}async function T1(){let s=performance.now(),e=window.__warmLog=[],t=a=>e.push([a,Math.round(performance.now()-s),ve.renderer.info.programs.length]),n=ve.renderer,i=[],r=()=>{for(let a of i)a.parent&&a.parent.remove(a),a.geometry.dispose();i.length=0};try{ji(0),at.updateLOD(X.s,!0),ve.scene.traverse(d=>{d.isLight&&d.castShadow&&ve.updateShadow({x:X.x,y:X.roadY,z:X.z})});let a=new Set;for(let d of Object.values(at.kit))d&&d.isMaterial&&a.add(d);ve.scene.traverse(d=>{let f=d.material;if(f)for(let g of Array.isArray(f)?f:[f])g&&g.isMaterial&&a.add(g)});for(let d of a){let f=new Ce(new jt(.05,.05),d);f.name="warmKit",f.frustumCulled=!1,ve.scene.add(f),i.push(f)}ve.scene.updateMatrixWorld(!0),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),Zi.update(.008,ve.camera,at.road,X.s),ve.scene.updateMatrixWorld(!0),t("setup"),ve.composer||ve._buildComposer(),n.setRenderTarget(ve.composer.readBuffer);let o=n.compile(ve.scene,ve.camera),l=Math.max(1,o.size),c=!1,h=performance.now();for(;o.size;){for(let d of[...o]){let f=n.properties.get(d).currentProgram;if(!f||!f.program){o.delete(d);continue}let g=!1;try{g=f.isReady()}catch{g=!0}g&&o.delete(d)}if(c||(c=!0,t("queued"),e[e.length-1].push(l)),!o.size)break;if(performance.now()-h>45e3){e.push(["timeout",Math.round(performance.now()-s),o.size]);break}Ie.setLoading(`WARMING  ${Math.round((l-o.size)/l*100)}%`),await new Promise(d=>setTimeout(d,16))}r(),n.setRenderTarget(null),t("linked"),Ie.setLoading("WARMING"),ji(0),ve.setQuality(2);let u=wi;for(let d of[...Bu.filter(f=>f!==u),u]){wi!==d&&mo(d,{silent:!0});for(let f of["ae86","r34"]){for(let g in Ot){let v=Ot[g],m=g===f;v.root.visible=!0,v.root.position.set(X.x,X.roadY+.028,X.z),v.root.rotation.y=X.yaw;let p={steer:0,vLong:0,brake:0,hand:0,headlights:m};v.kind==="r34"?Yu(v,.016,p):qu(v,.016,p)}at.updateLOD(X.s,!0),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),ve.render(.016)}ve.updateProbe(ve.scene,X.x,X.roadY+1.15,X.z)}la();for(let d in Ot)Ot[d].root.visible=d===kn;af(.016,Om),at.updateLOD(X.s,!0),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),xo(0),ji(.4),document.body.classList.add("hero-live"),t("render1"),ve.render(.016),t("render2")}catch(a){console.warn("warmup",a);try{n.setRenderTarget(null),la()}catch{}}r(),at.updateLOD(X.s,!0),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),ji(0)}function A1(s){for(let e of["ae86","r34"]){let t=Ot[e];t&&t.root.traverse(n=>{if(!n.isMesh)return;let i=Array.isArray(n.material)?n.material:[n.material];for(let r of i)r&&r.isMeshStandardMaterial&&!r.userData.probeApplied&&(r.userData.probeApplied=!0,r.userData.baseEnvIntensity=r.envMapIntensity,r.envMap=s,r.envMapIntensity=r.envMapIntensity*1.18)})}}function R1(){let s=ve.reflection;s.enabled=!0,s.onHide=n=>{at.setReflectionPass(n),Zi.group.visible=!n,sn.mesh.visible=!n,sn.sparkPoints.visible=!n,St&&(St.mesh.visible=!n),Pt&&Pt.blob&&(Pt.blob.visible=!n)};let e=ve.probe,t=ve.initProbe();t&&A1(t),e.enabled=!0,e.hide=[Ot.ae86.root,Ot.r34.root,Zi.group,sn.mesh,sn.sparkPoints,St.mesh],e.onHide=n=>at.setProbePass(n),xo(0)}var $u=1;function xo(s){let e=ve.reflection,t=ve.probe,n=po(),i=n===2;if(e.planeY=X.roadY+.028,e.ox=X.x,e.oz=X.z,e.strength=(ri[wi].refl??1)*$u*(i?1.15:1),e.enabled=$u>0&&n>=1,dt.uReflParams.value.x=e.enabled?e.strength:0,dt.uReflBoost.value=i?1:0,t.enabled&&t.ready){t.timer+=s;let r=i?.4:.9,a=i?3:14,o=Math.hypot(X.x-t.lastX,X.z-t.lastZ);(t.timer>=r||o>a)&&ve.updateProbe(ve.scene,X.x,X.roadY+1.15,X.z)&&(t.timer=0)}}function C1(){for(let s of["modeSelect","pauseModes"]){let e=document.getElementById(s);if(e){e.innerHTML="";for(let t of Bu){let n=ri[t],i=document.createElement("button");i.className="mode-btn"+(t===wi?" is-active":""),i.dataset.mode=t,i.type="button",i.setAttribute("role","radio"),i.setAttribute("aria-checked",t===wi?"true":"false"),i.title=n.name,i.innerHTML=`<span class="mode-num">${n.num}</span><span class="mode-name">${n.name}</span>`,i.addEventListener("click",()=>{mo(t),i.blur()}),e.appendChild(i)}}}}function P1(){for(let s of document.querySelectorAll(".mode-btn")){let e=s.dataset.mode===wi;s.classList.toggle("is-active",e),s.setAttribute("aria-checked",e?"true":"false")}}function mo(s,e={}){if(!ri[s])return;let n=wi!==s;wi=s;let i=ri[s];ve&&ve.setMode(i),at&&at.setMode(s,X?X.s:void 0,{rebuild:e.rebuild!==!1}),Zi&&Zi.setMode(i),sn&&sn.setFog(i.fog,i.fogDensity),dt&&(dt.uRain.value=i.rain,dt.uWet.value=i.wet,dt.uPetal.value=i.petalFloor??0,dt.uGrassTint.value.setRGB(i.terrainTint[0],i.terrainTint[1],i.terrainTint[2]),dt.uBright.value=i.bright??0),P1(),ve&&ve.probe&&ve.probe.ready&&(ve.probe.timer=1e9);try{localStorage.setItem("tougeMode",s)}catch{}n&&nn!=="title"&&!e.silent&&Ie&&Ie.toast(i.name,!0,1.4)}function bc(s){de.seed=s>>>0||1,de.seedLabel=de.seed.toString(16).toUpperCase().padStart(8,"0"),de.time=0,de.score=0,de.chain=0,de.chainTimer=0,de.combo=0,de.comboTimer=0,de.wasDrifting=!1,de.smokeAcc=0,at.setSeed(de.seed,ta);let e=at.road.frameAt(ta,{});X.resetOnRoad(e,1.55),pt.camYaw=X.yaw,pt.snap=!0,pt.shake=0,pt.fov=nf[pt.mode].fov,pt.fovKick=0,pt.rollCam=0,pt._wasShifting=!1,sn&&sn.clear(),St&&St.clear(),Ie&&(Ie._last.score="",Ie._last.time="",Ie._last.runFill=-1,Ie._last.rpm="",Ie._last.speed="",Ie._last.gear="",Ie.updateHud({rpm:X.rpm,gear:X.gear,kmh:0,time:0,score:0,runFill:0,reverse:!1,throttle:0}))}function sf(){!Ds||nn==="playing"||(Ls.start(),nn==="title"&&(Cn&&Ki(!1),yn&&er(!1),w1(),Ie.setTitleMode(!1),Ie.showScreen("startScreen",!1),Ie.showHud(!0),nn="playing",ca(),Si=0,Ps=performance.now()/1e3,tr=16.7,aa=0,vo=0,Ie.showMessage("DESCENT",`SEED ${de.seedLabel}`,"",2)))}function er(s){Ds&&(s=!!s&&nn==="playing"&&!Cn,yn!==s&&(yn=s,document.body.classList.toggle("is-paused",s),Ie.showScreen("pauseScreen",s),ca(),Ps=performance.now()/1e3,s&&Ie.toast("PAUSED",!1,.9)))}function km(){Ds&&(Cn&&Ki(!1),yn=!1,document.body.classList.remove("is-paused"),Ie.showScreen("pauseScreen",!1),nn="title",bc(de.seed),tn=null,nr=0,Ie.setTitleMode(!0),Ie.showHud(!1),Ie.showScreen("startScreen",!0),ji(0),ca(),Ps=performance.now()/1e3)}function Gm(){Ls.start(),yn&&er(!1),Cn&&Ki(!1),bc(Math.random()*4294967295>>>0),Ie.showScreen("pauseScreen",!1),Ie.showHud(!0),nn="playing",ca(),tn&&(tn=null),pt.snap=!0,Si=0,Ps=performance.now()/1e3,tr=16.7,aa=0,vo=0,Ie.showMessage("RUN",`SEED ${de.seedLabel}`,"",1.8)}function rf(){if(nn!=="playing"||!Ds||yn)return;let s=je(X.s,ta-16,X.s+.01),e=at.road.frameAt(s,{});X.resetOnRoad(e,0),pt.camYaw=X.yaw,pt.snap=!0,pt.shake=0,de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1,Si=0,Ie.toast("RESET",!0,1.5)}function L1(){if(Yi)return{throttle:je(Yi.throttle||0,0,1),brake:je(Yi.brake||0,0,1),hand:je(Yi.hand||0,0,1),steer:je(Yi.steer||0,-1,1)};let s=Dn.KeyW||Dn.ArrowUp,e=Dn.KeyS||Dn.ArrowDown,t=Dn.KeyA||Dn.ArrowLeft,n=Dn.KeyD||Dn.ArrowRight;return{throttle:s?1:0,brake:e?1:0,hand:Dn.Space?1:0,steer:(n?1:0)-(t?1:0)}}function D1(s){if(!s)return!1;let e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}window.addEventListener("keydown",s=>{if(!D1(s.target)&&(Dn[s.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&(nn!=="title"||s.code==="Space")&&s.preventDefault(),!s.repeat)){if(s.code==="Enter"&&nn==="title"&&!Cn){sf();return}if(s.code==="Escape"){if(Cn){Ki(!1);return}if(yn){er(!1);return}if(nn==="playing"){er(!0);return}return}if(s.code==="KeyP"){if(Cn||nn!=="playing")return;er(!yn);return}if(!(nn!=="playing"||yn)){if(s.code==="KeyR"){rf();return}if(s.code==="KeyC"){pt.mode=(pt.mode+1)%nf.length,pt.snap=!0,Ie.toast(["CHASE CAM","LOW CHASE CAM","BUMPER CAM"][pt.mode],!1,1.1);return}if(s.code==="KeyM"){Xm();return}if(s.code==="KeyG"){Ki();return}}}});window.addEventListener("keyup",s=>{Dn[s.code]=!1});window.addEventListener("blur",()=>{for(let s in Dn)Dn[s]=!1});var Vm={ae86:1,r34:.55},ef={};function Wm(s){let e=ef[s];return typeof e=="number"?e:Vm[s]??.75}function go(s){if(!Ot||!Ot[s])return;kn=s,Pt=Ot[s],X&&X.setProfile(s);for(let n in Ot){let i=n===s;Ot[n].root.visible=i,i&&(Ot[n].steerVis=0,Ot[n].wheelSpin=0,Ot[n].rearSpin=0,Ot[n].rollS=0,Ot[n].pitchS=0)}xn&&Cn&&xn.switchCar(Pt),St&&(St.setCar(s),St.carGain=Wm(s));let e=document.getElementById("carAe86Btn"),t=document.getElementById("carR34Btn");e&&e.classList.toggle("on",s==="ae86"),t&&t.classList.toggle("on",s==="r34"),document.body.classList.toggle("car-r34",s==="r34"),Ie&&Ie.setStudioSpecs&&sa[s]&&Ie.setStudioSpecs(s,sa[s]),pt.snap=!0,ve.probe&&ve.probe.ready&&(ve.probe.timer=1e9);try{localStorage.setItem("tougeCar",s)}catch{}}var ra=!1;function ca(){let s=ra||Cn||yn||nn==="title";Ls&&Ls.setMuted(s);let e=ra?"UNMUTE AUDIO":"MUTE AUDIO",t=document.getElementById("pauseMuteBtn");t&&(t.textContent=ra?"AUDIO OFF":"AUDIO ON",t.title=e)}function Xm(){ra=!ra,ca(),Ie.toast(ra?"AUDIO MUTED":"AUDIO ON",!1,1.1)}function Ki(s){if(!Ds)return;let e=s===void 0?!Cn:!!s;Cn!==e&&(Cn=e,document.body.classList.toggle("garage-open",e),Ie.openGarage(e),e?(yn&&Ie.showScreen("pauseScreen",!1),xn&&xn.show(Pt),Ie.setStudioSpecs&&sa[kn]&&Ie.setStudioSpecs(kn,sa[kn])):(xn&&xn.hide(),Pt&&(Pt.root.visible=!0),pt.snap=!0,Si=0,nn==="playing"&&yn&&Ie.showScreen("pauseScreen",!0)),ca())}function I1(){let s=(e,t,n)=>{let i=document.getElementById(e);i&&i.addEventListener(t,n)};s("startBtn","click",()=>sf()),s("titleGarageBtn","click",()=>Ki(!0)),s("resetBtn","click",()=>rf()),s("pauseResumeBtn","click",()=>er(!1)),s("pauseGarageBtn","click",()=>{yn&&Ki(!0)}),s("pauseRestartBtn","click",()=>Gm()),s("pauseQuitBtn","click",()=>km()),s("pauseMuteBtn","click",()=>Xm()),s("garageClose","click",()=>Ki(!1)),s("carAe86Btn","click",()=>{go("ae86"),Ie.toast("AE86 SELECTED",!0,1.1)}),s("carR34Btn","click",()=>{go("r34"),Ie.toast("R34 SELECTED",!0,1.1)}),document.querySelectorAll(".q-chip").forEach(e=>{e.addEventListener("click",()=>{let t=je(parseInt(e.dataset.q,10)||0,0,2);oa.setQuality(t),Ie.toast(`QUALITY ${tf[t]}`,!1,.9)})}),document.querySelectorAll("button").forEach(e=>e.addEventListener("click",()=>e.blur()))}var Ps=performance.now()/1e3,Si=0,tr=16.7,aa=0,ci=1,hi=0,fo=!0,N1=[0,1,2],tf=["LOW","NORMAL","ULTRA"];function po(){let s=N1[ci];return s===2?2:Math.max(0,s-hi)}function U1(){try{let s=ve.renderer.getContext(),e=s.getExtension("WEBGL_debug_renderer_info"),t=String(e?s.getParameter(e.UNMASKED_RENDERER_WEBGL):s.getParameter(s.RENDERER)||"");return!t||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)?!1:/(rtx\s?\d|geforce\s?(gtx\s?)?(10[6-9]0|1[6-9]\d0|2\d{3}|3\d{3}|4\d{3})|radeon\s?(rx\s?)?(\d{3,4}|vii)|apple\s?m[1-9]|arc\s?a\d{3}|adreno\s?(7|8)\d\d)/i.test(t)}catch{return!1}}var vo=0,F1=0;function B1(){for(let s of X.events){if(s.type!=="impact")continue;let e=s.strength;pt.shake=Math.min(1.4,Math.max(pt.shake,.18+e*.075));let t=X.yaw,n=-Math.cos(t),i=Math.sin(t),r=s.side<0?n:-n,a=s.side<0?i:-i,o=Math.sin(t),l=Math.cos(t);sn.sparkBurst(s.x,X.roadY+.55,s.z,r*.7+o*.3,a*.7+l*.3,e),sn.burst(s.x,X.roadY+.3,s.z,r,a,e),e>3.2?(de.chain>25&&Ie.showMessage("CHAIN BROKEN","IMPACT","crash",1.5),de.chain=0,de.chainTimer=0,de.combo=0,de.wasDrifting=!1):e>1.5&&de.chain>30&&(de.chain*=.6)}}function O1(){if(de.chain<1){de.chain=0,de.chainTimer=0,de.wasDrifting=!1;return}let s=1+Math.min(5,de.combo)*.12,e=Math.round(de.chain*s);de.score+=e,Ie.showMessage("BANKED",`+${e} PTS${de.combo>0?`  \xB7  x${s.toFixed(2)} CHAIN`:""}`,"gold",1.55),de.chain=0,de.chainTimer=0,de.comboTimer=3.4,de.wasDrifting=!1}function z1(s){let e=X.telemetry,t=!!e.drifting&&e.vLong>3&&!e.reverse;if(t&&!de.wasDrifting&&(de.combo=de.comboTimer>0?de.combo+1:0),de.wasDrifting=t,t){let n=Math.min(1.05,Math.abs(e.beta)),i=je(e.speed,0,46);de.chain+=i*n*36*s,de.chainTimer=de.chainMax,de.comboTimer=0}else de.chain>.5?(de.chainTimer-=s,de.chainTimer<=0&&O1()):(de.chain=0,de.chainTimer=0);de.comboTimer>0&&(de.comboTimer-=s)}function H1(s){let e=X.telemetry,t=X.yaw,n=Math.sin(t),i=Math.cos(t),r=-Math.cos(t),a=Math.sin(t),o=X.roadY+.03,l=Math.abs(e.beta),c=e.throttle>.6&&e.wheelSpin>.22&&e.vLong>.4,h=e.hand>.1&&e.speed>3.2;if((e.sliding||c||h)&&e.speed>2.4&&e.vLong>.6){let d=je(l*1.75+Math.max(0,e.wheelSpin)*.55+(h?.4:0)+(c?.25:0),.22,1.2),f=je((e.speed-2.2)/7.5,.22,1),g=(14+25*d*(e.hand>.1?1.2:1))*f;de.smokeAcc+=g*s;let v=0;for(;de.smokeAcc>=1&&v++<6;){de.smokeAcc-=1;let m=Math.random()<.5?1:-1,p=X.x+n*-1.16+r*(m*.7),y=X.z+i*-1.16+a*(m*.7),x=(e.vLat>=0?1:-1)*(.35+.55*d)*(m*.35+.65),b=r*x-n*.25*m,A=a*x-i*.25*m;sn.tyreSmoke(p,o,y,X.vx,X.vz,b,A,d),Math.random()<.34&&sn.tyreMist(p,o,y,X.vx,X.vz,b*.6,A*.6,d)}}else de.smokeAcc=Math.min(de.smokeAcc,.5);if(e.speed>7.5&&e.vLong>4){let d=je((e.speed-6)*.11,0,1.05)*34;for(de.sprayAcc=(de.sprayAcc||0)+d*s;de.sprayAcc>=1;){de.sprayAcc-=1;let f=Math.random()<.5?1:-1,g=Math.random()<.3,v=g?1.27:-1.16,m=X.x+n*v+r*(f*.7),p=X.z+i*v+a*(f*.7);sn.spray(m,o,p,X.vx,X.vz,je(e.speed/26,.3,1.15)*(g?.72:1))}}if(e.scrape>.3&&X.speed>3.2&&X.contactSide){pt.shake=Math.max(pt.shake,.04+e.scrape*.09),de.scrapeAcc=(de.scrapeAcc||0)+s*(16+30*e.scrape);let d=X.contactSide;for(;de.scrapeAcc>=1;){de.scrapeAcc-=1;let f=(Math.random()-.35)*.6,g=-d*r+n*f,v=-d*a+i*f;sn.sparkBurst(X.contactX,X.roadY+.4,X.contactZ,g,v,.35+e.scrape*.85)}}else de.scrapeAcc=0}function af(s,e){let t=X.telemetry,n=X.roadY+.028;Pt.root.position.set(X.x,n,X.z),Pt.root.rotation.y=X.yaw;let i=je(X.heave||0,-.05,.05);Pt.rollS=X.roll||0,Pt.pitchS=X.pitch||0,Pt.model.rotation.z=Pt.rollS,Pt.model.rotation.x=Pt.pitchS,Pt.model.position.y=i+Math.sin(de.time*10.7)*.0022+Math.sin(de.time*17.3)*.001,Pt.rearSpin=(Pt.rearSpin||0)+je(X.wheelSpin,0,2.2)*22*s;let r={steer:X.steer,vLong:X.vLong,brake:t.brake,hand:t.hand,headlights:!0};Pt.kind==="r34"?Yu(Pt,s,r):qu(Pt,s,r)}function k1(s){let e=ve.camera,t=pt,n=nf[t.mode],i=X.telemetry||{},r=X.yaw,a=Math.sin(r),o=Math.cos(r),l=-Math.cos(r),c=Math.sin(r),h=X.speed,u=je(h/40,0,1),d=X.roadY,f=performance.now()*.001,g=je(i.beta||0,-1.05,1.05),v=je(Math.abs(g)/.45,0,1),m=r;i.vLong>2.2&&!X.reverse&&(m=Math.atan2(X.vx,X.vz));let p=je(v*1.15,0,1),y=r+_c(m,r)*(.16+.42*p);t.snap&&(t.camYaw=y);let x=t.mode===0?4.6:6.2;t.camYaw+=_c(y,t.camYaw)*(1-Math.exp(-s*x)),i.shifting&&!t._wasShifting&&(t.fovKick=-1.7,t.pitchKick=.0022),t._wasShifting=!!i.shifting,t.fovKick*=Math.exp(-s*9),t.pitchKick*=Math.exp(-s*7);let b=-Math.cos(t.camYaw),A=Math.sin(t.camYaw);if(n.bumper){let R=X.x+a*1.62,U=X.z+o*1.62,z=d+.92+G1()*.8+(X.heave||0)*0,T=t.camYaw+_c(r,t.camYaw)*.35,P=X.x+Math.sin(T)*18,D=X.z+Math.cos(T)*18,F=d+.62+(X.pitch||0)*4;if(t.snap)t.pos.set(R,z,U),t.look.set(P,F,D),t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let H=1-Math.exp(-s*30),B=1-Math.exp(-s*22);t.pos.x+=(R-t.pos.x)*H,t.pos.y+=(z-t.pos.y)*H,t.pos.z+=(U-t.pos.z)*H,t.look.x+=(P-t.look.x)*B,t.look.y+=(F-t.look.y)*B,t.look.z+=(D-t.look.z)*B}t.rollCam=zn(t.rollCam,je((X.roll||0)*1.35,-.075,.075),1-Math.exp(-s*8)),t.fov=zn(t.fov,n.fov+u*n.fovAdd*.85+p*3.2+t.fovKick,1-Math.exp(-s*3.4))}else{let R=je(g*1.25,-.62,.62),U=n.back+u*.95+p*.42,z=X.x-Math.sin(t.camYaw)*U+b*R*n.side*.72,T=X.z-Math.cos(t.camYaw)*U+A*R*n.side*.72,P=d;if(at&&at.road){let O=at.road.locate(z,T,X.s,b1);O&&O.frame&&(P=O.frame.y)}let D=je(P-d,-2.2,2.2),F=P+n.height+u*.1-D*.22+(X.heave||0)*.35+Math.sin(t.camYaw*3.1+de.time*.7)*.012,H=t.camYaw+_c(r,t.camYaw)*.55,B=n.look+u*2.6,V=X.x+Math.sin(H)*B+l*R*.55*n.side,Y=X.z+Math.cos(H)*B+c*R*.55*n.side,W=d+n.lookUp+u*.08+t.pitchKick;if(t.snap)t.pos.set(z,F,T),t.look.set(V,W,Y),Bt.x=z,Bt.z=T,Bt.y=F,Bt.vx=Bt.vz=Bt.vy=0,t.snap=!1,t.fov=n.fov,t.rollCam=0;else{let O=t.mode===0?10.5:12.5,q=.92,Z=O*O,te=2*q*O;Bt.vx+=(Z*(z-Bt.x)-te*Bt.vx)*s,Bt.vz+=(Z*(T-Bt.z)-te*Bt.vz)*s,Bt.vy+=(Z*.72*(F-Bt.y)-te*.85*Bt.vy)*s,Bt.x+=Bt.vx*s,Bt.z+=Bt.vz*s,Bt.y+=Bt.vy*s,t.pos.set(Bt.x,Bt.y,Bt.z);let J=1-Math.exp(-s*11.5),ce=1-Math.exp(-s*9);t.look.x+=(V-t.look.x)*J,t.look.z+=(Y-t.look.z)*J,t.look.y+=(W-t.look.y)*ce}t.rollCam=zn(t.rollCam,je((X.roll||0)*.42+g*.035,-.05,.05),1-Math.exp(-s*6)),t.fov=zn(t.fov,n.fov+u*n.fovAdd+p*4.4+t.fovKick,1-Math.exp(-s*3))}t.shake=Math.max(0,t.shake-s*2.4);let w=t.shake*t.shake,E=(.0016+.0052*u*u)*(t.mode===2?1.5:1),S=(Math.sin(f*61.3)+Math.sin(f*37.1))*.045*w+Math.sin(f*74)*E,_=(Math.sin(f*53.7)+Math.sin(f*29.3))*.05*w+Math.sin(f*91)*E*1.15;if(e.position.set(t.pos.x+b*S*.55,t.pos.y+_,t.pos.z+A*S*.55),e.lookAt(t.look.x+S*.55,t.look.y+_*.8,t.look.z),Math.abs(t.rollCam)>1e-4&&e.rotateZ(t.rollCam),tn){tn.t+=Math.min(s,.05);let R=je(tn.t/tn.dur,0,1),U=R*R*R*(R*(R*6-15)+10),z=X.yaw,T=Math.sin(z),P=Math.cos(z),D=-Math.cos(z),F=Math.sin(z),H=t.pos.x-X.x,B=t.pos.z-X.z,V=Math.atan2(H*D+B*F,H*T+B*P);V<0&&(V+=Math.PI*2),V<Math.PI*.6&&(V=Math.PI);let Y=Math.hypot(H,B),W=t.pos.y-X.roadY,O=Math.sin(Math.PI*U),q=zn(tn.theta0,V,U)+O*.32,Z=zn(tn.r0,Y,U)+O*.65,te=zn(tn.h0,W,U)+O*.28;e.position.set(X.x+T*Math.cos(q)*Z+D*Math.sin(q)*Z,X.roadY+te,X.z+P*Math.cos(q)*Z+F*Math.sin(q)*Z);let J=X.x+T*.5+D*.85,ce=X.z+P*.5+F*.85,ne=X.roadY+.56;e.lookAt(zn(J,t.look.x,U),zn(ne,t.look.y,U),zn(ce,t.look.z,U));let se=O*.055;se>1e-4&&e.rotateZ(se),t.fov=zn(tn.fov0,t.fov,U),R>=1&&(tn=null,t.snap=!1),e.fov=t.fov,e.updateProjectionMatrix()}t.freeCam&&(e.position.set(t.freeCam.px,t.freeCam.py,t.freeCam.pz),e.lookAt(t.freeCam.lx,t.freeCam.ly,t.freeCam.lz)),Math.abs(e.fov-t.fov)>.008&&(e.fov=t.fov,e.updateProjectionMatrix());let M=ve.grade.uniforms;M.uSpeed.value=je((h-12)/42,0,1)*.8,M.uTime.value=f}function G1(){return je(X.heave||0,-.05,.05)}var Mc=[];function qm(s){if(requestAnimationFrame(qm),!Ds)return;let e=s/1e3,t=Math.max(0,e-Ps)*1e3,n=e-Ps;Ps=e,n>0||(n=.016),n>.1&&(n=.1);let i=Math.min(n,.05);if(Cn){xn&&(xn.update(i),xn.render());return}if(nn==="title"){S1(i);return}let r=performance.now(),a=Qu||yn,o=a?{throttle:0,brake:0,hand:0,steer:0}:L1(),l=o;if(tn&&!a&&!Yi){let u=tn.t/tn.dur;u<.8&&(l={...o,throttle:Math.max(o.throttle,.42+.08*Math.sin(u*Math.PI))})}if(!a){Si+=i;let u=1/60,d=0;for(;Si>=u&&d<4;)X.step(u,l,at.road,X.s),B1(),Si-=u,d++;Si>u*4&&(Si=0),de.time+=i,z1(i),H1(i)}at.update(X.s),af(i,l),sn.floorY=X.roadY+.03,sn.update(a?i*.4:i),k1(a?1e-4:i*1),Zi.update(a?0:i,ve.camera,at.road,X.s),at.updateBackdrop(ve.camera),ve.updateShadow({x:X.x,y:X.roadY,z:X.z}),xo(a?0:i),dt.uTime.value=performance.now()*.001;let c=X.telemetry,h=1+Math.min(5,de.combo)*.12;if(Ie.updateHud({rpm:X.rpm,gear:X.gear,kmh:Math.max(0,X.reverse?0:X.vLong)*3.6,time:de.time,score:de.score+de.chain*h,runFill:de.chain>.5?de.chainTimer/de.chainMax:0,reverse:X.reverse,throttle:l.throttle}),Ls.update({rpm:X.rpm,throttle:l.throttle,speed:X.speed,slip:Math.abs(c.beta)*2.4+Math.max(0,c.wheelSpin)*.5+(c.hand>.1&&X.speed>2?.45:0),reverse:X.reverse},i),St&&!a&&(St.carGain=Wm(kn),St.update(i,{car:kn,road:at.road,s:X.s,x:X.x,z:X.z,yaw:X.yaw,speed:X.speed,brake:c.brake||0,hand:c.hand||0})),ve.render(i),Mc.push({gap:+t.toFixed(1),cpu:+(performance.now()-r).toFixed(1)}),Mc.length>60&&Mc.shift(),tr=zn(tr,n*1e3,.04),vo+=n,aa+=n,!a&&fo&&aa>3&&vo>3){aa=0;let u=ci===2?2:1;tr>23&&hi<u&&(hi++,la())}F1++}function la(){let s=window.devicePixelRatio||1,e=po(),t;e===2?t=hi<=0?Math.min(s,1.35):hi===1?Math.min(s,1)*.86:Math.min(s,1)*.72:e===1?t=Math.min(s,1):t=Math.min(s,1)*(hi>0?.72:.85),ve.setPixelRatio(t),ve.setQuality(e),ve.probe&&(ve.probe.enabled=e>=1,ve.probe.enabled&&(ve.probe.timer=1e9)),X&&xo(0),V1()}function V1(){document.querySelectorAll(".q-chip").forEach(s=>{let e=(parseInt(s.dataset.q,10)||0)===ci;s.classList.toggle("on",e),s.setAttribute("aria-pressed",e?"true":"false")})}function W1(){pt.camYaw=X.yaw,pt.snap=!0,pt.shake=0,tn=null}var oa={ready:!1,version:"2.0",get state(){return nn},get seed(){return de.seed},get physics(){return X},get world(){return at},get camera(){return ve.camera},get renderer(){return ve.renderer},get car(){return Pt},get cars(){return Ot},get activeCar(){return kn},get mode(){return wi},setMode:s=>mo(s),setCar:go,get audio(){return Ls},get scene(){return ve.scene},get ui(){return Ie},start:sf,restart:Gm,reset:rf,newRun:s=>bc(s),teleport(s,e=0,t=0,n=0){if(!Ds)return;let i=at.road.frameAt(s,{});X.resetOnRoad(i,e),X.yaw=i.h+t,X.vx=Math.sin(X.yaw)*n,X.vz=Math.cos(X.yaw)*n,X.s=s,X.d=e,W1(),St&&St.clear(),at.update(s),Si=0},setQuality(s){fo=!0,ci=je(Math.round(+s||0),0,2),hi=0,aa=0,vo=0,la();try{localStorage.setItem("tougeQuality",String(ci))}catch{}},getQuality(){return{preset:ci,name:tf[ci],tier:po(),auto:fo}},debug:{keys:Dn,drive(s){Yi=s},release(){Yi=null},pause(s){Qu=!!s},setPause(s){er(!!s)},quitToTitle(){km()},openGarage(s){Ki(s===void 0?!0:!!s)},setView(s,e,t){xn&&xn.setView(s,e,t)},setBurn(s){St&&(St.gain=Math.max(0,+s||0))},setCarGain(s,e){s in Vm&&(ef[s]=Math.max(0,+e||0),St&&kn===s&&(St.carGain=ef[s]))},setRefl(s){$u=+s||0},camera(s){pt.mode=je(s,0,2),pt.snap=!0},setCar(s){go(s)},setMode(s){mo(s)},freeCam(s){pt.freeCam=s||null},get run(){return de},get stage(){return ve},get camState(){return pt},get audioObj(){return Ls},get smoke(){return sn},get trail(){return St},get weatherObj(){return Zi},get input(){return Yi},get frameLog(){return Mc},get studio(){return xn},get pausedGame(){return yn},get camShift(){return tn},get titleTime(){return nr},setTitleTime(s){nr=+s||0},setAutoQuality(s){fo=!!s,fo&&hi>0&&(hi=0,la())},get quality(){return hi},get preset(){return ci},get tier(){return po()},stats(){return{fps:+(1e3/Math.max(.01,tr)).toFixed(1),ms:+tr.toFixed(1),calls:ve.renderer.info.render.calls,tris:ve.renderer.info.render.triangles,chunks:at.chunks.size,queue:at.queue.length,qLevel:hi,preset:ci,presetName:tf[ci],tier:po(),pixelRatio:ve.pixelRatio,tiles:at.tiles?at.tiles.size:0,farQ:at._farQueue?at._farQueue.length:0,buildMs:Math.round(at.buildMs),tileMs:Math.round(at._tileMs||0),builds:at.buildCount,state:nn,paused:Cn||yn||Qu,pauseMenu:yn,garage:Cn,car:kn,mode:wi,camShift:!!tn,trail:St?+(St.gain*St.carGain).toFixed(2):0,trailPts:St?St.pts[0].length:0,trailI:St?+St.intensity.toFixed(2):0,refl:`${ve.reflection.w}x${ve.reflection.h}@${ve.reflection.every} ${ve.reflection.lastMs.toFixed(1)}ms`,probe:`${ve.probe.lastMs.toFixed(1)}ms x${ve.probe.updates}`}},snapshot(){let s=X.telemetry;return{s:X.s,d:X.d,x:X.x,y:X.roadY,z:X.z,yaw:X.yaw,speed:X.speed,vLong:X.vLong,vLat:X.vLat,beta:s.beta,rpm:X.rpm,gear:X.gear,drifting:s.drifting,sliding:s.sliding,wheelSpin:s.wheelSpin,steer:X.steer,score:de.score,chain:de.chain,time:de.time,chainTimer:de.chainTimer,seed:de.seed}}}};window.Touge=oa;window.__touge=oa.debug;E1().catch(s=>{console.error("BOOT FAILED",s);let e=document.getElementById("loadStatus");e&&(e.textContent="BOOT FAILED: "+(s&&s.message?s.message:s))});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
